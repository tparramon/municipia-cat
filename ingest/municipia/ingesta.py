"""Sincronitzacio d'un municipi: del portal de transparencia a `dades/`.

Per a cada seccio del cataleg que te dataset:
  - mode `documents`: cada fila es un document (acta, ordenanca, convocatoria).
    Es baixa el PDF, es calcula el hash i s'extreu el text.
  - mode `taula`: cada fila es una dada (pressupost, plantilla, carrecs).
    Es desa com a taula JSON, sense text.

Sortida, per tipus i municipi:

    dades/<tipus>/<municipi>/
      _municipi.yaml     ine, nom, seccio del portal, dataset d'origen
      _index.json        resum + una entrada per document
      documents/<id>.md  text amb frontmatter i marques de pagina
      _taula.json        (nomes en mode taula)
"""

from __future__ import annotations

import concurrent.futures as futures
import hashlib
import json
import re
import sys
import urllib.parse
from dataclasses import asdict, dataclass
from datetime import datetime, timezone
from pathlib import Path

from . import aoc, cataleg
from .directori import carrega_directori
from .extraccio import MOTOR, Extraccio, extreu_url

ARREL = Path(__file__).resolve().parents[2]
DADES = ARREL / "dades"
AVUI = datetime.now(timezone.utc).date().isoformat()

CAMPS_TITOL = ("RESUM", "TITOL", "TÍTOL", "TITOL_CONVENI", "DESCRIPCIO", "NOM", "ASSUNTE")
CAMPS_DATA = (
    "DATA_PUB",
    "DATA_ACORD",
    "DATA_NOMENAMENT",
    "DATA_SIGNATURA",
    "DATA",
    "ANY_EXERCICI",
)


def slug(text: str) -> str:
    text = text.lower()
    for a, b in (("à", "a"), ("è", "e"), ("é", "e"), ("í", "i"), ("ò", "o"), ("ó", "o"), ("ú", "u"), ("ü", "u"), ("ç", "c"), ("·", "-")):
        text = text.replace(a, b)
    text = re.sub(r"[^a-z0-9]+", "-", text)
    return text.strip("-")


def municipi(ine: str) -> dict:
    _, municipis = carrega_directori()
    for m in municipis:
        if m.ine == ine:
            return {"ine": m.ine, "nom": m.nom, "comarca": m.comarca, "provincia": m.provincia, "web": m.web}
    raise SystemExit(f"Municipi {ine} no trobat al directori")


def _primer(registre: dict, camps: tuple[str, ...]) -> str | None:
    for camp in camps:
        valor = registre.get(camp)
        if valor not in (None, ""):
            return str(valor)
    return None


CAMPS_URL = (
    "ENLLAÇ",
    "ENLLAC",
    "ENLLAÇ_ACTA",
    "ENLLAC_ACTA",
    "PDF_CONVENI",
    "URL",
    "ENLLAÇ_DOCUMENT",
    "DOCUMENT",
)


def _url_de(registre: dict) -> str | None:
    """La URL oficial del document, amb preferencia pels camps que ho son."""

    for camp in CAMPS_URL:
        valor = registre.get(camp)
        if isinstance(valor, str) and valor.startswith("http"):
            return valor
    for clau, valor in registre.items():
        if isinstance(valor, str) and valor.startswith("http") and clau not in ("LATITUD", "LONGITUD"):
            return valor
    return None


def _data_de(registre: dict) -> str | None:
    valor = _primer(registre, CAMPS_DATA)
    if not valor:
        return None
    return valor[:10]


MESOS = (
    "gener", "febrer", "març", "abril", "maig", "juny",
    "juliol", "agost", "setembre", "octubre", "novembre", "desembre",
)


def _data_llegible(data: str | None) -> str | None:
    if not data or len(data) < 10:
        return None
    try:
        any_, mes, dia = data[:10].split("-")
        return f"{int(dia)} de {MESOS[int(mes) - 1]} de {any_}"
    except (ValueError, IndexError):
        return None


def _titol_de(registre: dict, prefix: str, data: str | None, url: str | None) -> str | None:
    """Titol llegible. Si la font no en porta, el componem."""

    titol = _primer(registre, CAMPS_TITOL)
    if titol:
        return titol
    llegible = _data_llegible(data)
    tipus = str(registre.get("TIPUS") or "").strip().lower()
    if prefix == "AP" and llegible:
        return f"Acta del Ple {tipus + ' ' if tipus else ''}del {llegible}"
    if prefix == "CT" and llegible:
        return f"Cartipàs del {llegible}"
    if url:
        nom = urllib.parse.unquote(url.rstrip("/").split("/")[-1])
        nom = re.sub(r"^ACTA%20|^ACTA\s", "", nom, flags=re.I)
        nom = re.sub(r"\.(pdf|docx?|rtf|odt)$", "", nom, flags=re.I)
        nom = re.sub(r"^\d+[._-]+", "", nom)  # "6-Acta..." -> "Acta..."
        return re.sub(r"[_]+", " ", nom).strip() or None
    return None


def _id(prefix: str, data: str | None, url: str | None, titol: str | None) -> str:
    base = f"{data or ''}|{url or ''}|{titol or ''}"
    curt = hashlib.sha1(base.encode("utf-8")).hexdigest()[:6]
    any_ = (data or "")[:4] or "s-d"
    return f"{prefix}-{any_}-{curt}"


def _frontmatter(registre: dict) -> str:
    def esc(v):
        return json.dumps(v, ensure_ascii=False)

    linies = ["---"]
    for clau, valor in registre.items():
        if isinstance(valor, dict):
            linies.append(f"{clau}:")
            for k, v in valor.items():
                linies.append(f"  {k}: {esc(v)}")
        else:
            linies.append(f"{clau}: {esc(valor)}")
    linies.append("---")
    return "\n".join(linies)


def _escriu_municipi(desti: Path, mun: dict, seccio: dict, datasets: list[str]) -> None:
    desti.mkdir(parents=True, exist_ok=True)
    seccio = {**seccio, "url": seccio["url"].replace("{slug}", slug(mun["nom"]))}
    (desti / "_municipi.yaml").write_text(
        "\n".join(
            [
                "---",
                f'ine: "{mun["ine"]}"',
                f'nom: "{mun["nom"]}"',
                f"comarca: {mun['comarca']}",
                f"provincia: {mun['provincia']}",
                f'seccio: "{seccio["id"]}"',
                f'portal: "{seccio["url"]}"',
                "plataforma: seu-e",
                'font: "aoc:' + ",".join(datasets) + '"',
                f"revisat: {AVUI}",
                "---",
                "",
            ]
        ),
        encoding="utf-8",
    )


@dataclass
class Resultat:
    id: str
    titol: str | None
    data: str | None
    url: str | None
    pdf: str | None
    fitxer: str | None
    pagines: int | None
    paraules: int
    sha256: str | None
    extraccio: str | None
    estat: str  # extret | sense-document | error | sense-text
    error: str | None = None
    format: str | None = "pdf"
    finestra: str | None = None
    pagines_text: int | None = None
    motor: str = MOTOR


def _processa(registre: dict, prefix: str, nom_municipi: str) -> tuple[Resultat, str | None]:
    data = _data_de(registre)
    url = _url_de(registre)
    titol = _titol_de(registre, prefix, data, url)
    doc_id = _id(prefix, data, url, titol)

    if not url:
        return Resultat(doc_id, titol, data, None, None, None, None, 0, None, None, "sense-document", "La fila no porta cap enllas."), None

    try:
        extraccio, oficial = extreu_url(url, doc_id, municipi=nom_municipi)
    except Exception as error:  # xarxa, format, etc.
        missatge = str(error)[:300]
        # Una fitxa oficial sense cap document enllaçat no és un error nostre:
        # és un document que només es pot llegir al portal. La URL es guarda.
        if missatge.startswith("Cap document"):
            return Resultat(doc_id, titol, data, url, None, None, None, 0, None, None, "sense-document", "El portal no enllaça cap document; la fitxa és en text al CIDO."), None
        return Resultat(doc_id, titol, data, url, None, None, None, 0, None, None, "error", missatge), None

    # El hash es del contingut del document, no de la URL: si el document
    # canvia de bytes, la fila canvia encara que la URL sigui la mateixa.
    resultat = Resultat(
        id=doc_id,
        titol=titol,
        data=data,
        url=url,
        pdf=oficial,
        fitxer=f"documents/{doc_id}.md",
        pagines=extraccio.pagines,
        paraules=extraccio.paraules,
        sha256=extraccio.sha256[:16],
        extraccio=extraccio.metode,
        estat="extret" if extraccio.paraules >= 20 else "sense-text",
        error=extraccio.avisos,
        format=extraccio.format,
        finestra=extraccio.finestra,
        pagines_text=extraccio.pagines_text,
    )
    return resultat, extraccio.markdown


def _pagines_transcrites(resultat: "Resultat") -> int:
    """Pagines que tenim en text. Si el PDF era un butlleti, les de la finestra."""

    if resultat.pagines_text:
        return resultat.pagines_text
    if resultat.finestra:
        total = 0
        for tros in resultat.finestra.split(","):
            tros = tros.strip()
            if "–" in tros:
                inici, fi = tros.split("–")
                total += int(fi) - int(inici) + 1
            elif tros.isdigit():
                total += 1
        return total
    return resultat.pagines or 0


def cami_doc(desti: Path, doc_id: str) -> Path:
    return desti / "documents" / f"{doc_id}.md"


def _index_previ(desti: Path) -> dict[str, dict]:
    cami = desti / "_index.json"
    if not cami.exists():
        return {}
    try:
        dades = json.loads(cami.read_text(encoding="utf-8"))
        return {d["id"]: d for d in dades.get("documents", [])}
    except (json.JSONDecodeError, KeyError):
        return {}


def sincronitza_documents(
    mun: dict,
    seccio: dict,
    datasets: list[str],
    força: bool = False,
    limit: int | None = None,
    reintenta: bool = False,
) -> dict:
    tipus = cataleg.tipus_de(datasets[0], seccio["id"])
    if tipus is None:
        raise SystemExit(f"Dataset {datasets[0]} sense tipus definit a cataleg.TIPUS")

    desti = DADES / tipus.id / slug(mun["nom"])
    _escriu_municipi(desti, mun, seccio, datasets)
    (desti / "documents").mkdir(parents=True, exist_ok=True)

    files = []
    for dataset in datasets:
        for fila in aoc.files(dataset, mun["ine"], mun["nom"], tipus.filtres):
            files.append({**fila, "_dataset": dataset})
    if limit:
        files = files[:limit]
    previ = _index_previ(desti)

    resultats: list[Resultat] = []
    textos: dict[str, str] = {}

    # Una fila que ja te el text extret no es torna a baixar: la sincronitzacio
    # setmanal nomes ha de treballar amb el que es nou o el que va fallar.
    pendents: list[dict] = []
    for fila in files:
        data = _data_de(fila)
        url = _url_de(fila)
        titol = _titol_de(fila, tipus.prefix, data, url)
        doc_id = _id(tipus.prefix, data, url, titol)
        antic = previ.get(doc_id)
        if (
            antic
            and antic.get("motor") == MOTOR
            and not força
            and not (reintenta and antic.get("estat") in ("error", "sense-text"))
        ):
            if antic.get("estat") in ("extret", "sense-text") and cami_doc(desti, doc_id).exists():
                resultats.append(Resultat(**{**antic, "format": antic.get("format", "pdf")}))
                continue
        pendents.append(fila)

    with futures.ThreadPoolExecutor(max_workers=6) as ex:
        encerts = {
            ex.submit(_processa, fila, tipus.prefix, mun["nom"]): fila for fila in pendents
        }
        fetes = 0
        for tasca in futures.as_completed(encerts):
            resultat, markdown = tasca.result()
            if markdown:
                textos[resultat.id] = markdown
            fetes += 1
            antic = previ.get(resultat.id)
            if (
                antic
                and not força
                and antic.get("estat") == resultat.estat == "extret"
                and antic.get("sha256") == resultat.sha256
            ):
                resultat.fitxer = antic.get("fitxer")
                resultat.pagines = antic.get("pagines")
                resultat.paraules = antic.get("paraules", 0)
            resultats.append(resultat)
            if fetes % 20 == 0 or fetes == len(pendents):
                print(f"  {fetes}/{len(pendents)}", file=sys.stderr)

    # Escriure nomes els documents que canvien.
    for resultat in resultats:
        if resultat.estat != "extret" or not resultat.fitxer:
            continue
        cami = desti / resultat.fitxer
        if (
            cami.exists()
            and previ.get(resultat.id, {}).get("sha256") == resultat.sha256
            and previ.get(resultat.id, {}).get("motor") == MOTOR
            and not força
        ):
            continue
        markdown = textos.get(resultat.id)
        if not markdown:
            continue
        capcalera = _frontmatter(
            {
                "id": resultat.id,
                "tipus": tipus.id,
                "municipi": mun["ine"],
                "titol": resultat.titol,
                "data": resultat.data,
                "font": {
                    "url": resultat.url,
                    "pdf": resultat.pdf,
                    "format": resultat.format,
                    "finestra": resultat.finestra,
                    "pagines_text": resultat.pagines_text,
                    "pagines": resultat.pagines,
                    "sha256": resultat.sha256,
                    "extraccio": resultat.extraccio,
                },
            }
        )
        cami.write_text(f"{capcalera}\n\n{markdown}", encoding="utf-8")

    resultats.sort(key=lambda r: (r.data or "", r.titol or ""), reverse=True)
    amb_text = [r for r in resultats if r.estat == "extret"]
    index = {
        "municipi": mun,
        "font": {"datasets": datasets, "seccio": seccio["id"], "portal": seccio["url"].replace("{slug}", slug(mun["nom"]))},
        "revisat": AVUI,
        "resum": {
            "total": len(resultats),
            "amb_text": len(amb_text),
            "sense_document": sum(1 for r in resultats if r.estat == "sense-document"),
            "sense_text": sum(1 for r in resultats if r.estat == "sense-text"),
            "errors": sum(1 for r in resultats if r.estat == "error"),
            "pagines": sum(_pagines_transcrites(r) for r in resultats),
            "ocr": sum(1 for r in resultats if r.extraccio in ("ocr", "mixt")),
        },
        "documents": [asdict(r) for r in resultats],
    }
    (desti / "_index.json").write_text(json.dumps(index, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return index


def sincronitza_taula(
    mun: dict, seccio: dict, datasets: list[str], reintenta: bool = False
) -> dict:
    tipus = cataleg.tipus_de(datasets[0], seccio["id"])
    assert tipus is not None
    desti = DADES / tipus.id / slug(mun["nom"])
    _escriu_municipi(desti, mun, seccio, datasets)
    files = []
    for dataset in datasets:
        files.extend(aoc.files(dataset, mun["ine"], mun["nom"], tipus.filtres))
    columnes = sorted({c for fila in files for c in fila} - {"_id", "CODI_ENS", "NOM_ENS", "NOM_COMPLERT", "LATITUD", "LONGITUD"})
    taula = {
        "municipi": mun,
        "font": {"datasets": datasets, "seccio": seccio["id"], "portal": seccio["url"].replace("{slug}", slug(mun["nom"]))},
        "revisat": AVUI,
        "columnes": columnes,
        "total": len(files),
        "files": [
            {c: fila.get(c) for c in columnes if fila.get(c) not in (None, "")} for fila in files
        ],
    }
    taula["resum"] = {"total": len(files), "columnes": len(columnes)}
    (desti / "_taula.json").write_text(json.dumps(taula, ensure_ascii=False) + "\n", encoding="utf-8")
    (desti / "_index.json").write_text(
        json.dumps(
            {
                "municipi": mun,
                "font": taula["font"],
                "revisat": AVUI,
                "resum": {"total": len(files), "columnes": len(columnes)},
                "documents": [],
            },
            ensure_ascii=False,
            indent=1,
        )
        + "\n",
        encoding="utf-8",
    )
    return taula


def sincronitza(
    ine: str,
    nomes_tipus: str | None = None,
    força: bool = False,
    limit: int | None = None,
    reintenta: bool = False,
) -> dict:
    mun = municipi(ine)
    resums = {}
    for tipus_id, entrada in cataleg.per_tipus().items():
        if nomes_tipus and tipus_id != nomes_tipus:
            continue
        tipus = entrada["tipus"]
        print(f"· {tipus_id} ({','.join(entrada['datasets'])})", file=sys.stderr)
        # Un dataset trencat no ha de tombar la resta: es desa l'error i es
        # continua. La sincronitzacio es idempotent i el proper dia ho reintenta.
        try:
            if tipus.mode == "documents":
                resums[tipus_id] = sincronitza_documents(
                    mun,
                    entrada["seccio"],
                    entrada["datasets"],
                    força=força,
                    limit=limit,
                    reintenta=reintenta,
                )["resum"]
            else:
                resums[tipus_id] = sincronitza_taula(
                    mun, entrada["seccio"], entrada["datasets"], reintenta
                )["resum"]
        except Exception as error:  # xarxa, dades obertes, format inesperat
            print(f"  ERROR {tipus_id}: {error}", file=sys.stderr)
            resums[tipus_id] = {"error": str(error)[:200]}
    return resums
