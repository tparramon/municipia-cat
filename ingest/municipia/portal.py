"""Transcripcio de les pagines del portal de transparencia i dels documents
que hi pengen.

Els datasets oberts de l'AOC cobreixen bona part dels documents (actes,
ordenances, convenis, taules economiques). Pero el portal tambe publica dues
coses que no son a cap dataset:

1. **Text propi de la pagina** (descripcions, competencies, inventaris...).
2. **Documents enllacats a ma** dins la pagina (decrets d'alcaldia, acords de
   junta de govern, convocatories de ple, ordenances fiscals...), que Liferay
   serveix com a PDF sense extensio a la URL.

Aquest modul baixa les 135 pagines del cataleg, n'extreu el contingut publicat
(blocs `journal-content-article`) i, dels enllacos que son documents, en
transcriu el text amb el mateix motor que la resta de la ingesta (text natiu i
OCR quan cal).

Sortida:

    dades/pagina-portal/<municipi>/
      _municipi.yaml      ine, nom, plataforma, revisat
      _index.json         resum + una entrada per pagina i per document
      documents/<id>.md   text en markdown amb frontmatter
"""

from __future__ import annotations

import concurrent.futures as futures
import hashlib
import json
import re
import os
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path

from . import cataleg, extraccio, ingesta
from .xarxa import context_ssl

ARREL = Path(__file__).resolve().parents[2]
DADES = ARREL / "dades"
AVUI = datetime.now(timezone.utc).date().isoformat()

MOTOR_PAGINA = "3"
UA = "MunicipIA/1.0 (transcripcio de portals de transparencia; +https://municipia.cat)"
MIN_MARKDOWN = 100  # caracters utils per considerar que la pagina diu alguna cosa

# Frases de la plantilla del portal que no son contingut de l'ens.
SOROLL = (
    re.compile(r"^Darrera actualitzaci[oó]:", re.I),
    re.compile(r"^La darrera vegada que", re.I),
    re.compile(r"^La data de darrera actualitzaci[oó]", re.I),
    re.compile(r"^Font:?$", re.I),
    re.compile(r"^Llei de Transpar[eè]ncia", re.I),
    re.compile(r"^Decret 8/2021:", re.I),
    re.compile(r"^Infoparticipa", re.I),
    re.compile(r"^Classificaci[oó] documental:?$", re.I),
    re.compile(r"^Freq[uü][eè]ncia actualitzaci[oó]", re.I),
    re.compile(r"^Apartat \d", re.I),
    re.compile(r"^Punt [a-z],?$", re.I),
    re.compile(r"^Si no saps quines s[oó]n les accions", re.I),
    re.compile(r"^Trobes [uú]til aquesta informaci[oó]\?", re.I),
    re.compile(r"^Veus algun error en aquesta p[aà]gina\?", re.I),
    re.compile(r"^Veure comentaris d'altres usuaris$", re.I),
    re.compile(r"^Gr[aà]cies per (participar|la seva ajuda)!?$", re.I),
    re.compile(r"^Loading\.\.\.$", re.I),
    re.compile(r"^S[ií]$|^No$"),
    re.compile(r"^-->$"),
    re.compile(r"^Comentaris anteriors$", re.I),
    re.compile(r"^Accedeix a les publicacions", re.I),
)

# Marques del peu de pagina (portlets de navegacio), que Liferay tambe deixa
# dins d'un bloc de contingut.
PEU = {
    "indicadors de transparència",
    "dades obertes",
    "atenció ciutadana",
    "dades que avaluen aspectes del teu ajuntament.",
    "catàleg amb dades de caràcter públic en format reutilitzable.",
    "les diverses formes de contactar amb el teu ajuntament.",
}

ACTUALITZACIO = re.compile(
    r"^Actualitzaci[oó]:\s*(\d{2}/\d{2}/\d{4})(?:\s*\|\s*Font:\s*(.+))?$", re.I
)

# Enllacos que son un document i no una altra pagina del portal.
EXTENSIO = re.compile(r"\.(pdf|docx?|odt|rtf|xlsx?|csv)([/?#]|$)", re.I)
SEU_DOCUMENT = re.compile(r"^https?://(?:[a-z0-9-]+\.)*seu-e\.cat/documents/", re.I)
ENLLAC = re.compile(r"\[([^\]]+)\]\((https?://[^)\s]+)\)")
DATA_LLARGA = re.compile(r"\b(\d{2})(\d{2})(\d{4})\b")
DATA_CURTA = re.compile(r"\b(\d{2})[/-](\d{2})[/-](\d{4})\b")
PREFIXOS = re.compile(r"^(descarrega|descarregar|obre|obre el|consulta|document)\s+", re.I)


class _Extractor(HTMLParser):
    """Converteix els blocs de contingut de Liferay en markdown pla."""

    def __init__(self, base: str, ancestres: tuple[str, ...] = ()):
        super().__init__(convert_charrefs=True)
        self.base = base
        self.ancestres = ancestres
        self.dins = 0
        self.captura = False
        self.salt = 0
        self.linies: list[str] = []
        self.blocs: list[list[str]] = []
        self.buf: list[str] = []
        self.enllacos: list[str] = []
        self._href: str | None = None

    def _tanca(self):
        text = re.sub(r"[ \t\u00a0]+", " ", "".join(self.buf)).strip()
        if text:
            self.linies.append(text)
        self.buf = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "div" and "journal-content-article" in (a.get("class") or ""):
            self.dins += 1
            self.captura = True
            return
        if not self.captura:
            return
        if tag == "div":
            self.dins += 1
        if tag in ("script", "style"):
            self.salt += 1
            return
        if self.salt:
            return
        if tag in ("p", "div", "br", "tr", "li", "ul", "ol", "table", "h1", "h2", "h3", "h4", "h5", "h6"):
            self._tanca()
        if tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
            self.buf.append("#" * int(tag[1]) + " ")
        if tag == "li":
            self.buf.append("- ")
        if tag in ("td", "th"):
            self.buf.append("| ")
        if tag == "a":
            href = a.get("href")
            if href:
                href = urllib.parse.urljoin(self.base, href)
                self.enllacos.append(href)
                self._href = href
                self.buf.append("[")
        if tag == "img":
            alt = (a.get("alt") or "").strip()
            if alt:
                self.buf.append(f"{alt} ")

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag in ("br", "img"):
            return
        self.handle_endtag(tag)

    def handle_endtag(self, tag):
        if not self.captura:
            return
        if tag in ("script", "style"):
            self.salt = max(0, self.salt - 1)
            return
        if self.salt:
            return
        if tag == "a" and self._href:
            self.buf.append(f"]({self._href})")
            self._href = None
        if tag in ("td", "th"):
            self.buf.append(" |")
        if tag in ("p", "div", "tr", "li", "ul", "ol", "table", "h1", "h2", "h3", "h4", "h5", "h6"):
            self._tanca()
        if tag == "div":
            self.dins -= 1
            if self.dins <= 0:
                self.dins = 0
                self.captura = False
                self._tanca()
                if self.linies:
                    self.blocs.append(self.linies)
                self.linies = []

    def handle_data(self, data):
        if self.captura and not self.salt:
            self.buf.append(data)

    def resultat(self) -> tuple[str, list[str]]:
        self._tanca()
        if self.linies:
            self.blocs.append(self.linies)
            self.linies = []
        return neteja(self.blocs, self.ancestres), self.enllacos


def _sens_accents(text: str) -> str:
    import unicodedata

    return "".join(
        c
        for c in unicodedata.normalize("NFD", text)
        if unicodedata.category(c) != "Mn"
    )


def _es_engruna(linia: str) -> bool:
    text = linia.strip()
    return (
        text.startswith("- ")
        and "](" not in text
        and len(text) <= 60
        and not text.endswith(".")
    )


def _neta_linia(linia: str) -> str:
    """Treu marques de markdown per poder comparar amb la plantilla."""
    return linia.lstrip("#>-* ").strip()


def neteja(blocs: list[list[str]], ancestres: tuple[str, ...] = ()) -> str:
    """Treu la plantilla del portal i talla el peu de navegacio.

    Cada bloc de contingut es mira sol: la plantilla (avisos, peu, navegacio)
    son blocs curts, i el contingut de l'ens sol ser un bloc llarg.
    """
    utils: list[str] = []
    for linies in blocs:
        utils.extend(_neteja_bloc(linies))

    # Les engrunes del portal van al començament del contingut: son elements de
    # llista curts, sense enllac ni punt final, que repeteixen l'arbre de
    # classificacio de la pagina. Els enllacos a documents no es toquen.
    while utils and _es_engruna(utils[0]):
        utils.pop(0)

    clau = {_sens_accents(n).lower() for n in ancestres}
    while utils and _sens_accents(utils[0]).lower().strip("·- ") in clau:
        utils.pop(0)

    # Les taules queden com a files de cel.les; s'ajunten les files seguides.
    sortida: list[str] = []
    for linia in utils:
        if linia.startswith("|") and sortida and sortida[-1].startswith("|"):
            sortida[-1] = f"{sortida[-1]}\n{linia}"
        else:
            sortida.append(linia)
    return "\n\n".join(sortida).strip()


def _neteja_bloc(linies: list[str]) -> list[str]:
    utils: list[str] = []
    for linia in linies:
        if ACTUALITZACIO.match(linia):
            if utils:
                break
            continue
        neta = _neta_linia(linia)
        if any(p.match(neta) for p in SOROLL):
            continue
        if neta.lower() in PEU:
            if utils:
                break
            continue
        if neta in {"|", "| |", "-", "- "}:
            continue
        utils.append(linia)

    # Un bloc de plantilla o de navegacio no arriba a 100 caracters utils.
    if len(" ".join(utils)) < 100:
        return []
    return utils


# El portal te un tallafoc davant. Amb la UA propia respon 200 des d'una IP
# residencial, pero des d'un runner de GitHub respon 403 a tot. Quan passa, es
# reintenta una vegada amb capçaleres de navegador: si tampoc, es tracta com un
# error de xarxa i la passada no es desa (vegeu sincronitza).
UA_NAVEGADOR = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)
CAPCALERES_NAVEGADOR = {
    "User-Agent": UA_NAVEGADOR,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "ca,es;q=0.9,en;q=0.8",
    "Upgrade-Insecure-Requests": "1",
}


# Quan la ingesta corre en un núvol (runner de GitHub), el portal respon 403 a
# la IP. `PAGINA_PROXY` apunta al nostre proxy de Pages, que llegeix la pàgina
# des de Cloudflare i la retorna. En local no cal i no s'usa.
def _amb_proxy(url: str) -> str:
    proxy = os.environ.get("PAGINA_PROXY")
    if not proxy:
        return url
    return f"{proxy}?url={urllib.parse.quote(url, safe='')}"


def baixa(url: str) -> str:
    url = _amb_proxy(url)
    capcaleres = {"User-Agent": UA, "Accept": "text/html", "Accept-Language": "ca"}
    for intent in range(2):
        peticio = urllib.request.Request(url, headers=capcaleres)
        try:
            with urllib.request.urlopen(
                peticio, timeout=60, context=context_ssl()
            ) as resposta:
                return resposta.read().decode("utf-8", "replace")
        except urllib.error.HTTPError as error:
            if intent == 0 and error.code in (403, 429):
                capcaleres = CAPCALERES_NAVEGADOR
                continue
            raise
    raise RuntimeError("no s'ha pogut baixar")  # inabastable


def transcriu(url: str, ancestres: tuple[str, ...] = ()) -> tuple[str, str | None]:
    """Retorna (markdown, data d'actualitzacio) d'una pagina del portal."""
    html = baixa(url)
    extractor = _Extractor(url, ancestres)
    extractor.feed(html)
    markdown, _ = extractor.resultat()
    data = None
    trobat = ACTUALITZACIO.search(html)
    if trobat:
        dia, mes, any_ = trobat.group(1).split("/")
        data = f"{any_}-{mes}-{dia}"
    return markdown, data


def slug_seccio(seccio_id: str) -> str:
    return "--".join(seccio_id.split("/"))


def _titol_enllac(text: str) -> str:
    net = PREFIXOS.sub("", text).strip()
    net = re.sub(r"\.(pdf|docx?|odt|rtf|xlsx?|csv)$", "", net, flags=re.I)
    return re.sub(r"\s+", " ", net).strip()


def _data_enllac(text: str) -> str | None:
    trobat = DATA_CURTA.search(text)
    if trobat:
        dia, mes, any_ = trobat.groups()
    else:
        trobat = DATA_LLARGA.search(text)
        if not trobat:
            return None
        dia, mes, any_ = trobat.groups()
    if not (1 <= int(dia) <= 31 and 1 <= int(mes) <= 12 and 1990 <= int(any_) <= 2100):
        return None
    return f"{any_}-{mes}-{dia}"


def documents_de_pagina(markdown: str) -> list[dict]:
    """Enllacos de la pagina que son documents (PDF, Word, full de calcul...)."""
    vistos: set[str] = set()
    out = []
    for text, url in ENLLAC.findall(markdown):
        if not (EXTENSIO.search(url) or SEU_DOCUMENT.match(url)):
            continue
        if url in vistos:
            continue
        vistos.add(url)
        titol = _titol_enllac(text) or urllib.parse.unquote(url.rsplit("/", 2)[-2])
        out.append({"titol": titol, "url": url, "data": _data_enllac(text) or _data_enllac(url)})
    return out


def _escriu_municipi(desti: Path, mun: dict) -> None:
    desti.mkdir(parents=True, exist_ok=True)
    (desti / "documents").mkdir(exist_ok=True)
    (desti / "_municipi.yaml").write_text(
        "\n".join(
            [
                f'ine: "{mun["ine"]}"',
                f'nom: "{mun["nom"]}"',
                'seccio: ""',
                "plataforma: seu-e",
                "font: portal:pagina",
                f"revisat: {AVUI}",
                "",
            ]
        ),
        encoding="utf-8",
    )


def _frontmatter(doc: dict) -> str:
    files = [
        "---",
        f'id: "{doc["id"]}"',
        'tipus: "pagina-portal"',
        f'classe: "{doc["classe"]}"',
        f'seccio: "{doc["seccio"]}"',
        f'municipi: "{doc["ine"]}"',
        f'titol: "{doc["titol"]}"',
        f'url: "{doc["url"]}"',
    ]
    if doc.get("data"):
        files.append(f'data: "{doc["data"]}"')
    if doc.get("pdf"):
        files.append(f'pdf: "{doc["pdf"]}"')
    files.append(f"pagines: {doc.get('pagines') or 1}")
    files += [
        f'paraules: {doc["paraules"]}',
        f'extraccio: "{doc.get("extraccio") or "html"}"',
        f'motor: "{MOTOR_PAGINA}"',
        "---",
        "",
    ]
    return "\n".join(files)


def hashes_existents(ine: str) -> dict[str, tuple[str, str]]:
    """sha256 -> (tipus, id) dels documents ja transcrits d'aquest municipi."""
    mapa: dict[str, tuple[str, str]] = {}
    for carpeta in DADES.glob("*/balenya/_index.json"):
        tipus = carpeta.parent.parent.name
        # El propi tipus no compta: un document no es duplicat d'ell mateix.
        if tipus == "pagina-portal":
            continue
        try:
            index = json.loads(carpeta.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            continue
        if index.get("municipi", {}).get("ine") != ine:
            continue
        for doc in index.get("documents", []):
            if doc.get("sha256"):
                mapa[doc["sha256"]] = (tipus, doc["id"])
    return mapa


def sincronitza(
    ine: str, forca: bool = False, limit: int | None = None, sense_documents: bool = False
) -> dict:
    mun = ingesta.municipi(ine)
    slug = ingesta.slug(mun["nom"])
    desti = DADES / "pagina-portal" / slug
    _escriu_municipi(desti, mun)

    seccions = cataleg.seccions()
    if limit:
        seccions = seccions[:limit]

    def feina(seccio):
        url = seccio["url"].replace("{slug}", slug)
        try:
            markdown, data = transcriu(
                url,
                (
                    seccio.get("familia_nom", ""),
                    seccio.get("bloc_nom", ""),
                    seccio["nom"],
                ),
            )
            return {"seccio": seccio, "url": url, "markdown": markdown, "data": data}
        except Exception as error:  # xarxa, 404, timeout
            return {"seccio": seccio, "url": url, "error": f"{type(error).__name__}: {error}"}

    resultats = []
    with futures.ThreadPoolExecutor(max_workers=6) as executor:
        resultats.extend(executor.map(feina, seccions))

    # Si no s'ha pogut llegir cap pagina, no es toca res: es prefereix el text
    # vell (correcte) a un index ple d'errors. Passa quan el portal bloqueja la
    # IP d'origen (per exemple, un runner de CI).
    fallades = [r for r in resultats if r.get("error")]
    if resultats and len(fallades) == len(resultats):
        raise RuntimeError(
            f"No s'ha pogut llegir cap de les {len(resultats)} pagines del portal "
            f"({fallades[0]['error']}). Es deixa l'index com estava."
        )

    previs = _index_previ(desti)

    documents: list[dict] = []
    candidats: list[dict] = []
    for resultat in resultats:
        seccio = resultat["seccio"]
        sid = slug_seccio(seccio["id"])
        markdown = resultat.get("markdown", "")
        paraules = len(markdown.split())
        base = {
            "classe": "pagina",
            "seccio": seccio["id"],
            "ine": ine,
            "url": resultat["url"],
        }
        if resultat.get("error"):
            # Una pagina que abans es llegia i ara falla no es perd: es queda
            # la versio anterior.
            previ = previs.get(f"pagina--{sid}")
            if previ and previ.get("estat") == "extret" and previ.get("fitxer"):
                documents.append(previ)
                continue
            documents.append(
                {
                    **base,
                    "id": f"pagina--{sid}",
                    "titol": seccio["nom"],
                    "estat": "error",
                    "paraules": 0,
                    "motiu": resultat["error"],
                }
            )
            continue

        doc = {
            **base,
            "id": f"pagina--{sid}",
            "titol": seccio["nom"],
            "data": resultat.get("data"),
            "paraules": paraules,
            # Una pagina es llegeix com un document d'una pagina; el format
            # diu a la web que l'original es una pagina i no un PDF.
            "pagines": 1,
            "format": "html",
            "extraccio": "html",
        }
        if len(markdown) >= MIN_MARKDOWN:
            doc["estat"] = "extret"
            doc["fitxer"] = f'documents/{doc["id"]}.md'
            (desti / "documents").mkdir(parents=True, exist_ok=True)
            (desti / "documents" / f'{doc["id"]}.md').write_text(
                _frontmatter(doc) + markdown + "\n", encoding="utf-8"
            )
        else:
            doc["estat"] = "buida"
            doc["motiu"] = "La pagina del portal no publica cap text propi."
        documents.append(doc)

        for enllac in documents_de_pagina(markdown):
            candidats.append({**enllac, "seccio": seccio["id"], "pagina": doc["id"]})

    # Un document pot sortir a mes d'una pagina: es transcriu una sola vegada.
    vistos: set[str] = set()
    unics = []
    for candidat in candidats:
        if candidat["url"] in vistos:
            continue
        vistos.add(candidat["url"])
        unics.append(candidat)

    if not sense_documents:
        documents.extend(
            _transcriu_documents(unics, ine, mun["nom"], desti, forca=forca)
        )

    resum = {
        "total": len(documents),
        "pagines": sum(1 for d in documents if d["classe"] == "pagina"),
        "pagines_text": sum(
            1 for d in documents if d["classe"] == "pagina" and d["estat"] == "extret"
        ),
        "documents": sum(1 for d in documents if d["classe"] == "document"),
        "documents_text": sum(
            1 for d in documents if d["classe"] == "document" and d["estat"] == "extret"
        ),
        "sense_text": sum(1 for d in documents if d["estat"] == "sense-text"),
        "errors": sum(1 for d in documents if d["estat"] == "error"),
        "paraules": sum(d["paraules"] for d in documents),
        "pagines_pdf": sum(d.get("pagines") or 0 for d in documents),
    }
    if limit is not None:
        # Passada parcial: la resta de seccions es conserven tal com estaven.
        fetes = {d["seccio"] for d in documents}
        for doc in _index_previ(desti).values():
            if doc.get("seccio") not in fetes:
                documents.append(doc)

    # Els .md que ja no referencia l'index son d'una passada anterior. Amb
    # `limit` no s'esborra res: la passada nomes mira un tros del cataleg.
    if limit is None:
        referenciats = {d["fitxer"] for d in documents if d.get("fitxer")}
        for cami in (desti / "documents").glob("*.md"):
            if f"documents/{cami.name}" not in referenciats:
                cami.unlink()

    index = {
        "municipi": mun,
        "font": {"plataforma": "seu-e", "tipus": "pagina-portal"},
        "revisat": AVUI,
        "motor": MOTOR_PAGINA,
        "resum": resum,
        "documents": documents,
    }
    (desti / "_index.json").write_text(
        json.dumps(index, ensure_ascii=False, indent=1) + "\n", encoding="utf-8"
    )
    return index


def _index_previ(desti: Path) -> dict[str, dict]:
    try:
        index = json.loads((desti / "_index.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}
    return {doc["id"]: doc for doc in index.get("documents", []) if doc.get("id")}


def _transcriu_documents(
    candidats: list[dict], ine: str, nom: str, desti: Path, forca: bool = False
) -> list[dict]:
    """Baixa i transcriu cada document enllacat a una pagina del portal.

    Programa la feina setmanal: si un document ja te el text desat i la URL no
    ha canviat, no es torna a baixar (els farcells de PDF son centenars de MB).
    Amb `--forca` es refa tot.
    """
    if not candidats:
        return []

    previs = _index_previ(desti)
    coneguts = hashes_existents(ine)
    # Els documents que es reaprofiten compten com a ja transcrits a l'hora de
    # detectar duplicats dins d'aquesta mateixa passada.
    for doc in previs.values():
        if doc.get("sha256") and doc.get("estat") == "extret":
            coneguts.setdefault(doc["sha256"], ("pagina-portal", doc["id"]))
    sortida: list[dict] = []

    def doc_id_de(candidat: dict) -> str:
        return (
            f'doc--{slug_seccio(candidat["seccio"])}--'
            f'{hashlib.sha256(candidat["url"].encode()).hexdigest()[:6]}'
        )

    def feina(candidat):
        doc_id = doc_id_de(candidat)
        previ = previs.get(doc_id)
        if (
            not forca
            and previ
            and previ.get("estat") == "extret"
            and previ.get("url") == candidat["url"]
            and (desti / (previ.get("fitxer") or "")).exists()
        ):
            return {**candidat, "id": doc_id, "previ": previ}
        try:
            dades = extraccio.baixa(candidat["url"])
            ext = extraccio.extreu_fitxer(dades, candidat["url"], municipi=nom)
            return {**candidat, "id": doc_id, "extraccio": ext, "pdf": candidat["url"]}
        except Exception as error:  # xarxa, TLS, PDF trencat
            return {**candidat, "id": doc_id, "error": f"{type(error).__name__}: {error}"}

    with futures.ThreadPoolExecutor(max_workers=4) as executor:
        for resultat in executor.map(feina, candidats):
            if resultat.get("previ"):
                sortida.append(resultat["previ"])
                continue

            base = {
                "id": resultat["id"],
                "classe": "document",
                "seccio": resultat["seccio"],
                "ine": ine,
                "titol": resultat["titol"],
                "url": resultat["url"],
                "data": resultat.get("data"),
                "pdf": resultat.get("pdf"),
                "dins_de": resultat.get("pagina"),
            }
            if resultat.get("error"):
                sortida.append(
                    {**base, "estat": "error", "paraules": 0, "motiu": resultat["error"]}
                )
                continue

            ext = resultat["extraccio"]
            doc = {
                **base,
                "paraules": ext.paraules,
                "pagines": ext.pagines,
                "extraccio": ext.metode,
                "sha256": ext.sha256,
                "format": ext.format,
            }
            if ext.avisos:
                doc["avisos"] = ext.avisos
            if ext.paraules < 20:
                sortida.append(
                    {
                        **doc,
                        "estat": "sense-text",
                        "motiu": "El document no te text llegible ni per OCR.",
                    }
                )
                continue
            if ext.sha256 in coneguts:
                tipus, altre = coneguts[ext.sha256]
                sortida.append(
                    {
                        **doc,
                        "estat": "duplicat",
                        "dins_de": altre,
                        "motiu": f'Ja transcrit a {tipus} ({altre}).',
                    }
                )
                continue

            coneguts[ext.sha256] = ("pagina-portal", doc["id"])
            doc["estat"] = "extret"
            doc["fitxer"] = f'documents/{doc["id"]}.md'
            (desti / "documents").mkdir(parents=True, exist_ok=True)
            (desti / "documents" / f'{doc["id"]}.md').write_text(
                _frontmatter(doc) + ext.markdown + "\n", encoding="utf-8"
            )
            sortida.append(doc)
    return sortida
