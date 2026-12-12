"""Descàrrega i extracció de documents.

Dos passos:

1. Resoldre la URL oficial fins a un PDF. Al portal de l'AOC els documents
   poden ser un PDF directe (`seu-e.cat/documents/...`, `media.seu-e.cat/...`)
   o una fitxa del CIDO (`cido.diba.cat/normativa_local/123`) que enllaça el
   PDF del BOP o del DOGC.
2. Extreure text amb PyMuPDF. Si una pàgina no té capa de text, es rasteritza
   i es passa per Tesseract en català.

No es desa cap PDF al repositori: la descàrrega viu a `.cache/` i el que es
versiona és només el text i les metadades.
"""

from __future__ import annotations

from .xarxa import context_ssl

import hashlib
import io
import re
import ssl
import shutil
import subprocess
import tempfile
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
import zipfile
from dataclasses import dataclass
from pathlib import Path

import pymupdf
import pymupdf4llm

UA = "MunicipIA/0.1 (+https://github.com/tparramon/municipia-cat)"

# Versio del motor d'extraccio. Si canvia el parser (o el reflow), s'apuja perque
# la sincronitzacio torni a processar el que ja tenia text. No es toca si no
# canvia el resultat.
MOTOR = "3"
CACHE = Path(__file__).resolve().parents[1] / ".cache" / "pdfs"
MAX_BYTES = 120 * 1024 * 1024
# Topall de pagines amb OCR per document (els farcells escanejats en tenen
# centenars i el que importa es no perdre la resta de la ingesta).
MAX_OCR_PAGINES = 150

# Formats que sabem llegir. Els PDF son el cas normal; els altres son actes
# antigues penjades en Word o RTF, que tambe s'han de poder transcribir.
EXTENSIONS = ("pdf", "docx", "doc", "rtf", "odt")
EXT_RE = re.compile(r"\.(" + "|".join(EXTENSIONS) + r")\b", re.I)
LINK_RE = re.compile(
    r"https?://[^\"'<>\s]+?\.(?:" + "|".join(EXTENSIONS) + r")(?:\?[^\"'<>\s]*)?", re.I
)


@dataclass
class Extraccio:
    markdown: str
    pagines: int | None
    paraules: int
    metode: str  # "text-natiu" | "ocr" | "mixt" | "docx" | "doc" | "rtf" | "odt"
    pagines_ocr: int
    sha256: str = ""
    avisos: str | None = None
    format: str = "pdf"
    finestra: str | None = None
    pagines_text: int | None = None


def _sha(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def baixa(url: str) -> bytes:
    """Descarrega amb cache a disc, per URL."""

    CACHE.mkdir(parents=True, exist_ok=True)
    fitxer = CACHE / _sha(url)
    if fitxer.exists():
        dades = fitxer.read_bytes()
        # Una resposta buida no es guarda; si n'hi ha una de desada d'abans,
        # es torna a baixar en lloc de servir un fitxer de zero bytes.
        if dades:
            return dades

    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "*/*"})
    with urllib.request.urlopen(req, timeout=90, context=context_ssl()) as resposta:
        dades = resposta.read(MAX_BYTES + 1)
    if not dades:
        raise ValueError(f"El servidor ha respost buit: {url}")
    if len(dades) > MAX_BYTES:
        raise ValueError(f"El document supera {MAX_BYTES // 1024 // 1024} MB: {url}")
    fitxer.write_bytes(dades)
    return dades


ATTR_RE = re.compile(r"""(?:href|src)\s*=\s*["']([^"']+)["']""", re.I)


def _enllacos(url: str, text: str) -> list[str]:
    """Enllaços absoluts i relatius d'una pàgina, resolts contra la URL."""

    crus = ATTR_RE.findall(text) + LINK_RE.findall(text)
    enllacos = []
    for cru in crus:
        cru = cru.replace("&amp;", "&").strip()
        if cru.startswith(("#", "javascript:", "mailto:", "tel:")):
            continue
        absolut = urllib.parse.urljoin(url, cru)
        if urllib.parse.urlparse(absolut).scheme in ("http", "https"):
            enllacos.append(absolut)
    return enllacos


def _pagina_html(url: str) -> str | None:
    """HTML d'una pàgina, seguint les redireccions per meta refresh."""

    text = None
    try:
        text = baixa(url).decode("utf-8", errors="replace")
    except (urllib.error.URLError, TimeoutError, ValueError):
        return None
    refresc = re.search(
        r"""http-equiv=["']refresh["'][^>]*content=["'][^"']*url=['"]?([^"'>\s]+)""",
        text,
        re.I,
    )
    if refresc and len(text) < 4000:
        desti = urllib.parse.urljoin(url, refresc.group(1).strip("'\""))
        if desti != url:
            try:
                return baixa(desti).decode("utf-8", errors="replace")
            except (urllib.error.URLError, TimeoutError, ValueError):
                return text
    return text


# Intermediaris coneguts: fitxes del CIDO i anuncis del BOP. Son pagines HTML
# que no porten el document, pero enllacen el PDF del butlleti.
INTERMEDIARIS = re.compile(
    r"^https?://(?:www\.)?(?:cido\.diba\.cat/(?:normativa_local|oposicions)/"
    r"|bop\.diba\.cat/anunci/)",
    re.I,
)

# Documents que no acaben en extensio: el proveidor de PDFs del DOGC i les
# descarregues del BOP.
DOC_SENSE_EXTENSIO = re.compile(
    r"(?:/descarrega-pdf/|PdfProviderServlet)", re.I
)


def es_document(url: str) -> bool:
    """Una URL és document si té extensió coneguda o és una descàrrega del BOP."""

    if EXT_RE.search(url) or DOC_SENSE_EXTENSIO.search(url):
        return True
    return "/descarrega" in urllib.parse.urlparse(url).path


def documents_de(url: str, profunditat: int = 2) -> list[str]:
    """Totes les URLs de documents que hi ha darrere d'una URL oficial.

    Ordre: el document directe, si en és un; si és una fitxa del CIDO o un
    anunci del BOP, els documents que enllaça. Es fa un segon salt perque
    moltes fitxes recents no enllacen el PDF directament, sinó l'anunci.
    Es deduplica mantenint l'ordre.
    """

    if es_document(url):
        return [url]

    vists: list[str] = []
    pendents = [url]
    salt = 0
    while pendents and salt < profunditat:
        seguents: list[str] = []
        for pagina in pendents:
            cos = _pagina_html(pagina)
            if cos is None:
                continue
            for doc in _enllacos(pagina, cos):
                if doc in vists:
                    continue
                if es_document(doc):
                    vists.append(doc)
                elif salt + 1 < profunditat and INTERMEDIARIS.match(doc):
                    seguents.append(doc)
        pendents = seguents
        salt += 1
    return vists


# Alias antic: hi ha codi que encara en diu PDF.
pdfs_de = documents_de


# --- Word, RTF i ODT -------------------------------------------------------
#
# No tots els documents oficials son PDF. Les actes dels anys 2010 i 2011 de
# Balenya estan penjades en .doc i .rtf. Els llegim perque el text es el
# mateix i l'alternativa es deixar forats a l'arxiu.

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
ODF = "{urn:oasis:names:tc:opendocument:xmlns:text:1.0}"


def _extreu_docx(dades: bytes) -> str:
    """Paragrafs i taules de word/document.xml, amb els titols com a markdown."""

    with zipfile.ZipFile(io.BytesIO(dades)) as paquet:
        arbre = ET.fromstring(paquet.read("word/document.xml"))
    cos = arbre.find(f"{W}body")
    if cos is None:
        return ""

    blocs: list[str] = []
    for element in cos:
        if element.tag == f"{W}p":
            text = "".join(t.text or "" for t in element.iter(f"{W}t")).strip()
            if not text:
                continue
            estil = element.find(f"{W}pPr/{W}pStyle")
            nom = (estil.get(f"{W}val") if estil is not None else "") or ""
            nivell = re.match(r"^(?:heading|t[ií]tol|titol)\s*(\d)", nom, re.I)
            if nivell:
                blocs.append("#" * min(int(nivell.group(1)) + 1, 4) + f" {text}")
            else:
                blocs.append(text)
        elif element.tag == f"{W}tbl":
            files: list[list[str]] = []
            for tr in element.iter(f"{W}tr"):
                cells = []
                for tc in tr.iter(f"{W}tc"):
                    paragrafs = [
                        "".join(t.text or "" for t in p.iter(f"{W}t")).strip()
                        for p in tc.iter(f"{W}p")
                    ]
                    cells.append(" ".join(x for x in paragrafs if x).replace("|", "\\|"))
                if any(cells):
                    files.append(cells)
            if len(files) >= 2:
                amplada = max(len(f) for f in files)
                files = [f + [""] * (amplada - len(f)) for f in files]
                taula = ["| " + " | ".join(files[0]) + " |", "|" + " --- |" * amplada]
                taula += ["| " + " | ".join(f) + " |" for f in files[1:]]
                blocs.append("\n".join(taula))
    return "\n\n".join(blocs)


def _extreu_odt(dades: bytes) -> str:
    """Paragrafs i titols de content.xml d'un ODT."""

    with zipfile.ZipFile(io.BytesIO(dades)) as paquet:
        arbre = ET.fromstring(paquet.read("content.xml"))
    blocs: list[str] = []
    for element in arbre.iter():
        if element.tag == f"{ODF}p" or element.tag == f"{ODF}h":
            text = "".join(element.itertext()).strip()
            if not text:
                continue
            if element.tag == f"{ODF}h":
                nivell = int(element.get(f"{ODF}outline-level") or 2)
                blocs.append("#" * min(nivell + 1, 4) + f" {text}")
            else:
                blocs.append(text)
    return "\n\n".join(blocs)


_OBRE = {"{", "}", "\\"}


def _extreu_rtf(dades: bytes) -> str:
    """RTF sense dependencies: grups que s'ignoren, salts i accents hex.

    Segueix les regles que importen per al text: `\\ucN` (quants caràcters de
    recanvi acompanyen cada `\\uN`), `\\*` (grup d'informacio que es descarta)
    i les taules de fonts, colors i estils, que tambe es descarten.
    """

    text = dades.decode("cp1252", "replace")
    ignorar = {
        "fonttbl", "colortbl", "stylesheet", "info", "pict", "object", "header",
        "footer", "footnote", "themedata", "datastore", "latentstyles",
        "listtable", "listoverridetable", "rsidtbl", "generator", "xmlnstbl",
        "panose", "falt", "fldinst", "shppict", "nonshppict", "pntext",
        "pntxta", "pntxtb", "listtext", "filetbl", "revtbl", "bkmkstart",
        "bkmkend", "sp", "sn", "sv",
    }
    sortida: list[str] = []
    profunditat = 0
    saltar: int | None = None
    estrella = False
    uc = 1
    i, n = 0, len(text)
    while i < n:
        c = text[i]
        if c == "{":
            profunditat += 1
            if estrella and saltar is None:
                saltar = profunditat
            estrella = False
            i += 1
            continue
        if c == "}":
            profunditat -= 1
            if saltar is not None and profunditat < saltar:
                saltar = None
            i += 1
            continue
        if c == "\\":
            ordre = re.match(r"\\([a-zA-Z]+)(-?\d+)?[ ]?", text[i:])
            if ordre:
                nom, numero = ordre.group(1), ordre.group(2)
                i += ordre.end()
                if (nom in ignorar or nom.startswith("xml") or nom.startswith("mmath")) and saltar is None:
                    saltar = profunditat
                    continue
                if saltar is not None:
                    continue
                if nom in ("par", "line", "sect", "page"):
                    sortida.append("\n")
                elif nom in ("tab", "cell", "row"):
                    sortida.append("\t")
                elif nom == "uc" and numero:
                    uc = int(numero)
                elif nom == "u" and numero:
                    codi = int(numero)
                    sortida.append(chr(codi + 65536 if codi < 0 else codi))
                    i += max(0, uc)
                continue
            hexa = re.match(r"\\'([0-9a-fA-F]{2})", text[i:])
            if hexa:
                if saltar is None:
                    sortida.append(bytes([int(hexa.group(1), 16)]).decode("cp1252", "replace"))
                i += hexa.end()
                continue
            simbol = re.match(r"\\([^a-zA-Z])", text[i:])
            if simbol:
                if simbol.group(1) == "*":
                    estrella = True
                elif saltar is None:
                    sortida.append(simbol.group(1))
                i += simbol.end()
                continue
            i += 1
            continue
        if saltar is None and c not in "\r\n":
            sortida.append(c)
        i += 1
    brut = "".join(sortida)
    brut = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f]", "", brut)
    paragrafs = [re.sub(r"[ \t]+", " ", p).strip() for p in brut.split("\n")]
    return "\n\n".join(p for p in paragrafs if p)


def _text_de_comanda(dades: bytes, extensio: str) -> tuple[str | None, str | None]:
    """Converteix .doc provant les eines que hi hagi al sistema."""

    amb_fitxer = [
        ("antiword", lambda f: ["antiword", "-w", "0", str(f)]),
        ("catdoc", lambda f: ["catdoc", "-d", "utf-8", str(f)]),
        ("textutil", lambda f: ["textutil", "-convert", "txt", "-stdout", str(f)]),
    ]
    with tempfile.TemporaryDirectory() as tmp:
        font = Path(tmp) / f"entrada.{extensio}"
        font.write_bytes(dades)
        for eina, ordre in amb_fitxer:
            if shutil.which(eina) is None:
                continue
            try:
                resultat = subprocess.run(
                    ordre(font), capture_output=True, timeout=120, check=False
                )
            except (OSError, subprocess.TimeoutExpired):
                continue
            text = resultat.stdout.decode("utf-8", "replace").strip()
            if resultat.returncode == 0 and len(text) > 20:
                return text, eina
        if shutil.which("soffice") or shutil.which("libreoffice"):
            exe = shutil.which("soffice") or shutil.which("libreoffice")
            sortida = Path(tmp) / "out"
            sortida.mkdir()
            try:
                subprocess.run(
                    [exe, "--headless", "--convert-to", "txt:Text (encoded):UTF8",
                     "--outdir", str(sortida), str(font)],
                    capture_output=True, timeout=180, check=False,
                )
            except (OSError, subprocess.TimeoutExpired):
                pass
            fitxers = sorted(sortida.glob("*.txt"))
            if fitxers:
                text = fitxers[0].read_text(encoding="utf-8", errors="replace").strip()
                if len(text) > 20:
                    return text, "libreoffice"
    return None, None


def _text_a_markdown(text: str) -> str:
    """Text pla amb salts de línia dobles, sense retocar-ne cap paraula."""

    text = CONTROL.sub("", text)
    paragrafs = [re.sub(r"[ \t]+", " ", p).strip() for p in re.split(r"\n", text)]
    return "\n\n".join(p for p in paragrafs if p)


def _ocr_pagina(doc: pymupdf.Document, index: int, llengua: str = "cat") -> str:
    pagina = doc[index]
    with tempfile.TemporaryDirectory() as tmp:
        png = Path(tmp) / "p.png"
        pagina.get_pixmap(dpi=300).save(png)
        resultat = subprocess.run(
            ["tesseract", str(png), "stdout", "-l", llengua, "--psm", "3"],
            capture_output=True,
            text=True,
            timeout=180,
        )
    if resultat.returncode != 0:
        return ""
    return resultat.stdout


BUTLLETINS = ("bop.diba.cat", "dibaaps.diba.cat")
CONTROL = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")

TILDES = (("à", "a"), ("è", "e"), ("é", "e"), ("í", "i"), ("ï", "i"), ("ò", "o"),
          ("ó", "o"), ("ú", "u"), ("ü", "u"), ("ç", "c"), ("·", ""))


def _sens_accent(text: str) -> str:
    text = text.lower()
    for a, b in TILDES:
        text = text.replace(a, b)
    return text


def _rangs(numeros: list[int]) -> str:
    """[3,4,5,9] -> '3–5, 9'."""

    if not numeros:
        return ""
    trossos = []
    inici = anterior = numeros[0]
    for n in numeros[1:] + [None]:
        if n is not None and n == anterior + 1:
            anterior = n
            continue
        trossos.append(f"{inici}" if inici == anterior else f"{inici}–{anterior}")
        if n is not None:
            inici = anterior = n
    return ", ".join(trossos)



ENCAPCALAMENT_BOP = re.compile(r"^##\s*\*\*([^*#]+?)#?\*\*", re.M)


def _retalla_a_municipi(markdown: str, municipi: str | None) -> tuple[str, bool]:
    """Deixa només la secció del municipi dins d'un full del BOP.

    Un anunci del BOP pot compartir pàgina amb altres ajuntaments. Si el text
    és d'un butlletí i hi ha més d'un encapçalament de municipi, es talla el
    tros del nostre: el que no és de Balenyà no ha d'entrar a la cerca de
    Balenyà. Si no es reconeix l'encapçalament, no es toca res.
    """

    if not municipi or "BUTLLETÍ OFICIAL DE LA PROVÍNCIA" not in markdown[:2000]:
        return markdown, False
    clau = _sens_accent(municipi).split(",")[0].strip()
    encapcalaments = list(ENCAPCALAMENT_BOP.finditer(markdown))
    if len(encapcalaments) < 2:
        return markdown, False
    propi = next((m for m in encapcalaments if _sens_accent(m.group(1)).strip() == clau), None)
    if propi is None:
        return markdown, False
    seguent = next((m for m in encapcalaments if m.start() > propi.start()), None)
    if propi.start() == 0 and seguent is None:
        return markdown, False
    # Es conserva la marca de pagina del tros, perque el visor pugui enllacar
    # la pagina del PDF on és el text.
    marques = list(re.finditer(r"<!-- pàgina (\d+) -->", markdown[: propi.start()]))
    inici = marques[-1].start() if marques else propi.start()
    fi = seguent.start() if seguent else len(markdown)
    # Si la pagina comença abans i el retall deixa només un tros, es queda el
    # tros amb la seva marca al davant.
    tros = markdown[inici:fi]
    if inici != propi.start():
        tros = tros[tros.index(markdown[propi.start():propi.start()+20]) :]
        prefix = marques[-1].group(0) + "\n\n"
        tros = prefix + tros
    return tros.strip() + "\n", True

def extreu(
    dades: bytes,
    doc_id: str,
    força_ocr: bool = False,
    url: str | None = None,
    municipi: str | None = None,
) -> Extraccio:
    """Extreu text estructurat (markdown) d'un PDF en memoria.

    Si el PDF és el butlletí sencer del BOP i en sabem el municipi, es transcriu
    només les pàgines que en parlen (i la de davant, per no tallar l'anunci).
    Les marques de pàgina conserven la numeració original, així el text i el PDF
    continuen coincidint.
    """

    doc = pymupdf.open(stream=dades, filetype="pdf")
    pagines = doc.page_count

    # Marques de pagina que la web converteix en ancores: (numero original, text).
    finestra = None
    parelles: list[tuple[int, str]] = []

    if força_ocr:
        parelles = [(i + 1, _ocr_pagina(doc, i)) for i in range(pagines)]
        ocr = pagines
    else:
        numeros = list(range(1, pagines + 1))
        host = urllib.parse.urlparse(url or "").netloc.lower()
        es_butlleti = any(host == b or host.endswith("." + b) for b in BUTLLETINS)
        clau = _sens_accent(municipi or "").split(",")[0].strip()

        # Butlleti sencer del BOP: nomes les pagines que parlen del municipi (i
        # la de davant). Tallar abans d'extreure estalvia minuts per document.
        if not força_ocr and clau and es_butlleti and pagines > 30:
            utils = [i for i in range(pagines) if clau in _sens_accent(doc[i].get_text())]
            if utils:
                mantenir = sorted({i for i in utils} | {i - 1 for i in utils if i > 0})
                doc.select(mantenir)
                numeros = [i + 1 for i in mantenir]
                finestra = _rangs(numeros)

        chunks = pymupdf4llm.to_markdown(
            doc,
            page_chunks=True,
            use_ocr=False,
            show_progress=False,
        )
        parelles = [
            (numeros[k] if k < len(numeros) else k + 1, c["text"])
            for k, c in enumerate(chunks)
        ]
        ocr = 0
        saltades = 0
        for k, (numero, text) in enumerate(list(parelles)):
            # Pagina sense capa de text: es rasteritza i es passa per OCR. No
            # cal que tingui imatges: hi ha escaneigs amb el text com a vector.
            if len(re.sub(r"\s+", "", text)) < 40:
                # Els farcells de centenars de documents escanejats no poden
                # consumir la CI sencera: es fa OCR de les primeres pagines i
                # es diu quantes queden fora.
                if ocr >= MAX_OCR_PAGINES:
                    saltades += 1
                    continue
                alternatiu = _ocr_pagina(doc, k)
                if len(re.sub(r"\s+", "", alternatiu)) > 20:
                    parelles[k] = (numero, alternatiu)
                    ocr += 1

    parts = []
    pagines_text = 0
    for numero, text in parelles:
        text = text.strip()
        if not text:
            continue
        parts.append(f"<!-- pàgina {numero} -->\n\n{text}")
        pagines_text += 1
    markdown = "\n\n".join(parts)
    markdown = CONTROL.sub("", markdown)
    markdown, retallat = _retalla_a_municipi(markdown, municipi)
    markdown = re.sub(r"\n{4,}", "\n\n\n", markdown).strip() + "\n"

    paraules = len(re.findall(r"\w+", markdown))
    if ocr == 0:
        metode = "text-natiu"
    elif ocr >= pagines:
        metode = "ocr"
    else:
        metode = "mixt"

    avisos = None
    if paraules < 20:
        avisos = "El document no te text llegible ni per OCR."
    elif saltades:
        avisos = (
            f"S'ha fet OCR de {ocr} pagines i {saltades} mes queden fora "
            f"(topall de {MAX_OCR_PAGINES} pagines amb OCR per document)."
        )
    elif ocr:
        avisos = f"{ocr} de {pagines} pagines sense capa de text, llegides amb OCR."
    if finestra:
        avisos = (
            f"El PDF enllaçat és el butlletí sencer del BOP ({pagines} pàgines). "
            f"S'ha transcrit el que fa referència a {municipi} (pàg. {finestra}); "
            "la resta del número són altres anuncis."
        )
    elif retallat:
        avisos = (
            "El full del BOP comparteix pàgina amb altres ajuntaments; "
            f"s'ha transcrit només la secció de {municipi}."
        )

    return Extraccio(
        markdown=markdown,
        sha256=hashlib.sha256(dades).hexdigest(),
        pagines=pagines,
        paraules=paraules,
        metode=metode,
        pagines_ocr=ocr,
        avisos=avisos,
        format="pdf",
        finestra=finestra,
        pagines_text=pagines_text,
    )


REDIRECCIO_META = re.compile(
    rb"""content\s*=\s*["']?\s*\d+\s*;\s*url\s*=\s*["']?([^"'\s>]+)""", re.I
)


def _segueix_redireccio(dades: bytes, url: str) -> tuple[bytes, str] | None:
    """Alguns enllaços del BOP tornen una pàgina amb meta refresh.

    `dibaaps.diba.cat` respon un HTML de 300 bytes que només fa
    `meta http-equiv="refresh"` cap al PDF real. urllib no el segueix, així que
    el document quedava com a "sense text" quan el PDF sí que hi era.
    """

    encert = REDIRECCIO_META.search(dades[:2048])
    if not encert:
        return None
    desti = urllib.parse.urljoin(url, encert.group(1).decode("utf-8", "replace"))
    return baixa(desti), desti


def _format_de(dades: bytes, url: str) -> str:
    if dades.startswith(b"%PDF"):
        return "pdf"
    if dades.startswith(b"PK\x03\x04"):
        with zipfile.ZipFile(io.BytesIO(dades)) as paquet:
            noms = set(paquet.namelist())
        if "word/document.xml" in noms:
            return "docx"
        if "content.xml" in noms:
            return "odt"
        raise ValueError(f"ZIP que no sabem llegir a {url}")
    if dades.lstrip()[:5] == b"{\\rtf":
        return "rtf"
    if dades.startswith(b"\xd0\xcf\x11\xe0"):
        return "doc"
    extensio = EXT_RE.search(url)
    if extensio:
        return extensio.group(1).lower()
    raise ValueError(f"Format desconegut a {url}")


def extreu_fitxer(
    dades: bytes, url: str, municipi: str | None = None
) -> Extraccio:
    """Extreu text de qualsevol format que acceptem."""

    format_ = _format_de(dades, url)
    if format_ == "pdf":
        return extreu(dades, url, url=url, municipi=municipi)

    if format_ == "docx":
        text, metode = _extreu_docx(dades), "docx"
    elif format_ == "odt":
        text, metode = _extreu_odt(dades), "odt"
    elif format_ == "rtf":
        text, metode = _extreu_rtf(dades), "rtf"
    else:
        text, eina = _text_de_comanda(dades, "doc")
        metode = f"doc ({eina})" if eina else "doc"
        if not text:
            raise ValueError(
                "És un .doc antic i no hi ha cap convertidor instal·lat "
                "(antiword, catdoc o libreoffice)"
            )

    markdown = _text_a_markdown(text)
    paraules = len(re.findall(r"\w+", markdown))
    avisos = None
    if paraules < 20:
        avisos = "El document no te text llegible."
    elif format_ == "doc":
        avisos = "Document Word antic, convertit amb el millor convertidor disponible."
    return Extraccio(
        markdown=markdown,
        sha256=hashlib.sha256(dades).hexdigest(),
        pagines=None,
        paraules=paraules,
        metode=metode,
        pagines_ocr=0,
        avisos=avisos,
        format=format_,
        pagines_text=None,
    )


def extreu_url(url: str, doc_id: str, municipi: str | None = None) -> tuple[Extraccio, str]:
    """Resol la URL, baixa el primer document i l'extreu.

    Retorna (extraccio, url_del_document). Si la URL oficial enllaça diversos
    documents (BOP i DOGC), es fa servir el primer i es guarden tots a la fitxa.
    """

    candidats = documents_de(url)
    if not candidats:
        raise ValueError(f"Cap document a {url}")

    # Si el primer document no es pot llegir (SSL, 404, PDF trencat), es prova
    # el seguent: les fitxes del CIDO solen enllacar DOGC i BOP alhora.
    problemes: list[str] = []
    buit: tuple[Extraccio, str] | None = None
    for candidat in candidats[:6]:
        oficial = _https(candidat)
        try:
            dades = baixa(oficial)
            redirigit = _segueix_redireccio(dades, oficial)
            if redirigit:
                dades, oficial = redirigit
            extraccio = extreu_fitxer(dades, oficial, municipi=municipi)
        except Exception as error:  # xarxa, TLS, format
            problemes.append(f"{oficial}: {str(error)[:120]}")
            continue
        if extraccio.paraules < 20:
            # Document buit o stub: si n'hi ha mes, val la pena provar-los.
            buit = buit or (extraccio, oficial)
            problemes.append(f"{oficial}: sense text")
            continue
        return extraccio, oficial

    if buit:
        # Cap candidat no te contingut llegible: ho diem com a sense-text, que
        # es diferent de no haver pogut obrir-lo.
        return buit
    raise ValueError(f"No s'ha pogut llegir {url} ({problemes[0] if problemes else 'sense candidats'})")


def _https(url: str) -> str:
    """Els enllaços del BOP surten en http; el proxy només serveix https."""

    if url.startswith("http://") and urllib.parse.urlparse(url).netloc.lower().endswith("diba.cat"):
        return "https://" + url[len("http://"):]
    return url
