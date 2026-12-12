"""Client minim del portal de dades obertes de l'AOC.

El portal de transparencia de la plantilla AOC publica cada seccio com un
dataset CKAN. Cada dataset te una taula (`datastore`) filtrable per CODI_ENS,
que es el codi INE amb un sufix de 3 xifres (08017 -> 801740003).

No fa servir cap llibreria externa: urllib i json. El resultat es cacheja a
disc per no repetir la mateixa consulta dins d'una mateixa execucio.
"""

from __future__ import annotations

import json
import os
import re
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

from .xarxa import context_ssl

BASE = "https://dadesobertes.seu-e.cat/api/3/action/"
UA = "MunicipIA/0.1 (+https://github.com/tparramon/municipia-cat)"
CACHE = Path(__file__).resolve().parents[1] / ".cache" / "aoc"
SUFIX_ENS = "0003"


class AocError(RuntimeError):
    pass


def _get(action: str, reintents: int = 3, **params) -> dict:
    url = BASE + action + "?" + urllib.parse.urlencode(params)
    ultim: Exception | None = None
    for intent in range(reintents):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=90, context=context_ssl()) as resposta:
                dades = json.load(resposta)
            if not dades.get("success", True):
                raise AocError(f"{action}: {dades.get('error')}")
            return dades["result"]
        except (urllib.error.URLError, TimeoutError, AocError) as error:
            ultim = error
            time.sleep(1.5 * (intent + 1))
    raise AocError(f"No s'ha pogut consultar {url}: {ultim}")


def _slug(text: str) -> str:
    import re
    import unicodedata

    text = unicodedata.normalize("NFD", text.lower())
    text = "".join(c for c in text if unicodedata.category(c) != "Mn")
    text = text.replace("·", "-").replace("ç", "c")
    return re.sub(r"[^a-z0-9]+", "-", text).strip("-")


# Els codis d'ens resolts es guarden al repositori perque la CI no depengui
# d'un portal que pot canviar o bloquejar la IP del runner. Es un fitxer de
# dades mes, revisable en un diff.
CODIS_ENS = Path(__file__).resolve().parents[2] / "dades" / "codis-ens.json"

# El portal no sempre serveix el dataLayer igual: pot venir com a objecte JS,
# com a input ocult o dins d'un JSON. Aquests patrons cobreixen els casos vistos.
PATRONS_CODI = (
    re.compile(r"CODI_?ENS'?\s*:\s*'?(\d{6,})", re.I),
    re.compile(r'name="[^"]*codi_?ens[^"]*"[^>]*value="(\d{6,})"', re.I),
    re.compile(r'value="(\d{6,})"[^>]*name="[^"]*codi_?ens', re.I),
)


def _codis_desats() -> dict[str, str]:
    try:
        return json.loads(CODIS_ENS.read_text(encoding="utf-8"))
    except (FileNotFoundError, json.JSONDecodeError):
        return {}


def _desa_codi(ine: str, codi: str) -> None:
    codis = _codis_desats()
    if codis.get(ine) == codi:
        return
    codis[ine] = codi
    CODIS_ENS.parent.mkdir(parents=True, exist_ok=True)
    CODIS_ENS.write_text(json.dumps(dict(sorted(codis.items())), indent=2) + "\n", encoding="utf-8")


def codi_ens(ine: str, nom: str | None = None) -> str:
    """Codi d'ens de l'AOC (9-10 xifres) a partir de l'INE.

    No es pot calcular: es un identificador propi de l'AOC. Es mira primer el
    fitxer versionat `dades/codis-ens.json`; si no hi es, es llegeix del portal
    del municipi (el `dataLayer` o el camp ocult del cercador) i es desa per a
    les properes execucions.
    """

    desat = _codis_desats().get(ine)
    if desat:
        return desat

    CACHE.mkdir(parents=True, exist_ok=True)
    fitxer = CACHE / f"codi-{ine}.json"
    if fitxer.exists():
        codi = json.loads(fitxer.read_text(encoding="utf-8"))["codi"]
        _desa_codi(ine, codi)
        return codi

    if not nom:
        raise AocError(f"Cal el nom del municipi per resoldre el codi d'ens de {ine}")

    candidats = [
        f"https://seu-e.cat/ca/web/{_slug(nom)}/govern-obert-i-transparencia",
        f"https://seu-e.cat/ca/web/{_slug(nom)}",
    ]
    problemes: list[str] = []
    proxy = os.environ.get("PAGINA_PROXY")
    for url in candidats:
        objectiu = f"{proxy}?url={urllib.parse.quote(url, safe='')}" if proxy else url
        try:
            req = urllib.request.Request(objectiu, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=45, context=context_ssl()) as resposta:
                html = resposta.read().decode("utf-8", errors="replace")
        except Exception as error:  # xarxa, TLS, HTTP
            problemes.append(f"{url}: {str(error)[:80]}")
            continue
        for patro in PATRONS_CODI:
            trobat = patro.search(html)
            if trobat:
                codi = trobat.group(1)
                fitxer.write_text(
                    json.dumps({"ine": ine, "nom": nom, "codi": codi}), encoding="utf-8"
                )
                _desa_codi(ine, codi)
                return codi
        problemes.append(f"{url}: sense CODIENS a l'HTML")

    raise AocError(
        f"No s'ha pogut resoldre el codi d'ens de {nom} ({ine}). "
        f"Prova: {problemes[0] if problemes else 'cap candidat'}. "
        "Indica'l a ma a dades/codis-ens.json."
    )


def paquet(dataset: str) -> dict:
    """Metadades del dataset (titol, recursos)."""

    CACHE.mkdir(parents=True, exist_ok=True)
    fitxer = CACHE / f"paquet-{dataset}.json"
    if fitxer.exists():
        return json.loads(fitxer.read_text(encoding="utf-8"))
    dades = _get("package_show", id=dataset)
    fitxer.write_text(json.dumps(dades, ensure_ascii=False), encoding="utf-8")
    return dades


def recurs_taula(dataset: str) -> tuple[str, dict]:
    """Retorna (resource_id, recurs) del recurs amb datastore actiu."""

    for recurs in paquet(dataset).get("resources", []):
        if recurs.get("datastore_active"):
            return recurs["id"], recurs
    raise AocError(f"{dataset} no te cap recurs amb datastore actiu")


def files(
    dataset: str,
    ine: str,
    nom: str | None = None,
    filtres_extra: dict[str, str] | None = None,
    lot: int = 3200,
) -> list[dict]:
    """Totes les files del dataset per a un municipi.

    Es demana per lots: el datastore de CKAN té un maxim de files per peticio
    i respon 409 si se supera.

    `filtres_extra` serveix per partir un mateix dataset en dues seccions: el
    pressupost publica despeses per programa (TIPUS_CLASSIF=F) i despeses per
    classificacio economica (TIPUS_CLASSIF=E) a la mateixa taula.
    """

    resource_id, recurs = recurs_taula(dataset)
    CACHE.mkdir(parents=True, exist_ok=True)
    sufix = ""
    if filtres_extra:
        sufix = "-" + "-".join(f"{k}={v}" for k, v in sorted(filtres_extra.items()))
    fitxer = CACHE / f"files-{dataset}-{ine}{sufix}.json"
    if fitxer.exists():
        return json.loads(fitxer.read_text(encoding="utf-8"))

    # Cada recurs diu amb quin camp s'hi filtra. Els organismes, per exemple,
    # no pengen del CODI_ENS sino del CODI_ENS_PARE.
    camp = recurs.get("filtre_ens") or "CODI_ENS"
    filtres = {camp: codi_ens(ine, nom), **(filtres_extra or {})}
    filtres = json.dumps(filtres)
    registres: list[dict] = []
    desplacament = 0
    while True:
        resultat = _get(
            "datastore_search",
            resource_id=resource_id,
            limit=lot,
            offset=desplacament,
            filters=filtres,
        )
        lot_files = resultat.get("records", [])
        registres.extend(lot_files)
        if len(lot_files) < lot:
            break
        desplacament += lot
        if desplacament > 200000:  # fre de seguretat
            break
    fitxer.write_text(json.dumps(registres, ensure_ascii=False), encoding="utf-8")
    return registres


def total(dataset: str, ine: str, nom: str | None = None) -> int:
    """Nombre de files del municipi sense baixar-les totes."""

    resource_id, recurs = recurs_taula(dataset)
    camp = recurs.get("filtre_ens") or "CODI_ENS"
    resultat = _get(
        "datastore_search",
        resource_id=resource_id,
        limit=0,
        filters=json.dumps({camp: codi_ens(ine, nom)}),
    )
    return int(resultat.get("total", 0))


def neteja_cache() -> int:
    """Esborra la cache i retorna quants fitxers ha tret."""

    if not CACHE.exists():
        return 0
    total = 0
    for fitxer in CACHE.glob("*.json"):
        fitxer.unlink()
        total += 1
    return total
