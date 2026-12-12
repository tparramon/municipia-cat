# Ingesta

Converteix el que publiquen els ajuntaments en text que es pot cercar i que un
agent pot llegir.

## Què llegeix

El portal de transparència de l'AOC (`seu-e.cat`) es construeix amb Liferay i les
taules de documents es carreguen per JavaScript. Per això la ingesta no llegeix
l'HTML: llegeix l'**API de dades obertes** que alimenta el mateix portal,
`https://dadesobertes.seu-e.cat/api/3/action/`.

Cada municipi s'identifica pel `CODI_ENS` del portal (Balenyà: `801740003`), que
no es pot deduir del codi INE i es resol llegint el `dataLayer` del portal.

## Ordre

```bash
uv run python -m municipia.cli resum        # cens dels municipis
uv run python -m municipia.cli cataleg      # seccions i datasets que sap llegir
uv run python -m municipia.cli estat 08017  # que hi ha transcrit, ara mateix
uv run python -m municipia.cli sincronitza 08017 [--tipus actes-de-ple] \
       [--limit 10] [--forca] [--reintenta]
uv run python -m municipia.cli neteja       # buida la memoria cau de dades obertes
```

`--forca` ho torna a processar tot; `--reintenta` només el que va fallar. El que
ja té text no es torna a baixar si no ha canviat el motor d'extracció (`MOTOR` a
`municipia/extraccio.py`).

## Codi d'ens

El `CODI_ENS` de l'AOC no es dedueix de l'INE. Es llegeix del portal del
municipi la primera vegada i es desa a `dades/codis-ens.json`, que es versiona:
així la CI no depèn que el portal respongui ni que el runner pugui validar-ne el
certificat.

## Canonada

1. **Dataset → files.** `aoc.files()` consulta CKAN amb el `CODI_ENS` i retorna
   les files de la secció (actes, convocatòries, pressupostos...).
2. **Fila → document.** `ingesta._processa()` resol el títol, la data i la URL,
   i li assigna un `id` estable (`AP-2024-ab12cd`).
3. **URL → text.** `extraccio.extreu_url()` segueix la fitxa oficial (CIDO) fins
   al document, el baixa i n'extreu markdown per pàgines.
4. **Desat.** `dades/<tipus>/<municipi>/documents/<id>.md` amb frontmatter, i
   `_index.json` amb el resum i una entrada per document.

## Les pàgines del portal

```bash
uv run python -m municipia.cli pagines 08017 [--limit 5] [--forca]
```

L'API de dades obertes no ho té tot. Aquesta ordre baixa les 135 pàgines del
catàleg, n'extreu el contingut propi (blocs `journal-content-article`, sense la
plantilla del portal) i transcriu els documents que hi pengen: decrets
d'alcaldia, acords de junta de govern, convocatòries de ple, ordenances
fiscals... Els PDF de `seu-e.cat/documents/` no porten extensió a la URL, i per
això es reconeixen pel patró i no pel sufix.

El resultat va a `dades/pagina-portal/<municipi>/`, amb dos tipus de document:
`classe: pagina` (el text de la pàgina) i `classe: document` (el que hi enllacen).
Cada un declara la seva `seccio` del catàleg. Si el `sha256` del text ja
existeix per a aquell municipi, es marca `duplicat` i no es desa dues vegades.

## Formats

| Format | Com es llegeix |
|---|---|
| PDF amb text | PyMuPDF + `pymupdf4llm` |
| PDF escanejat | Tesseract (català, 300 dpi) només a les pàgines sense text |
| `.docx` | `zipfile` + `word/document.xml` (títols i taules) |
| `.odt` | `zipfile` + `content.xml` |
| `.rtf` | parser propi (grups, `\uN`, accents hex) |
| `.doc` | `catdoc`, `antiword`, `textutil` o LibreOffice, el primer que hi hagi |

Els PDFs que són el número sencer del BOP es retallen a les pàgines que parlen
del municipi abans d'extreure, amb un avís i conservant la numeració original.

## Regla que no es trenca

Aquí no es guarden PDFs. El hash serveix per detectar canvis; el text extret
serveix per cercar; l'original sempre s'enllaça al portal d'origen.

## Dependències

```bash
uv sync --extra extract     # pymupdf + pymupdf4llm
```

`docling` (extra `docling`) és molt pesat i no s'usa a la canonada normal.

Per als `.doc`, al Linux de la CI s'instal·len `catdoc` i `antiword`; al macOS
n'hi ha prou amb `textutil`, que ja ve de sèrie.

## Memòria cau

Tot el que es baixa viu a `ingest/.cache/` (documents i respostes de CKAN) i no
es versiona. Es pot esborrar sense por.
