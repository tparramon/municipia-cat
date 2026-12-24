# Arquitectura

## Principi

Els ajuntaments publiquen en portals de transparència difícils de cercar i que
sovint no es poden llegir sense navegador. MunicipIA no els substitueix: en
llegeix el contingut, el converteix en text net i el deixa consultable per
persones i per agents, sempre enllaçant l'original.

## Peces

```
portal de transparència (seu-e / AOC)        RPUC (Generalitat)
        |                                          |
        |  API de dades obertes (CKAN)             |  API REST del portal
        v                                          v
   ingest (Python)  ────────────────────────>  rpuc.mjs (Node)
        |                                          |
        v                                          v
   dades/<tipus>/<municipi>/                 dades/planejament-rpuc/
   text + metadades, versionat                expedients + text (_compartits
        |                                     per als plans que afecten
        |                                     molts municipis)
        +------------------+-----------------------+
                           |
        +------------------+------------------+
        |                  |                  |
        v                  v                  v
 scripts/indexa-web  scripts/publica   scripts/indexa-cerca(-global)
        |                  |                  |
        v                  v                  v
   web (Vue 3) en Cloudflare Pages
        |
        +--> Functions: proxy /api/pdf, /api/pagina, /text/, SEO de /municipi/:ine
             (HTML amb JSON-LD i fitxa en markdown a /municipi/<ine>.md)
        |
        +--> robots.txt, llms.txt, /text/<ine>/llms.txt,
             /.well-known/municipia.json (per a cercadors i models de llenguatge,
             decisió 75)
```

No hi ha base de dades en calent. El repositori és la font de veritat: cada
canvi de transcripció és un diff revisable, i la web i el text pla són índexs derivats
que es poden reconstruir sempre. `supabase/schema.sql` queda com a pla per quan
calgui cerca compartida entre municipis, no com a dependència.

## Per què l'API i no l'HTML

El portal de transparència de l'AOC és Liferay amb portlets, i les taules de
documents es carreguen per JavaScript: l'HTML inicial no porta cap enllaç. En
canvi, cada secció del portal correspon a un *dataset* del catàleg de dades
obertes de la Diputació (`dadesobertes.seu-e.cat/api/3/action/`), amb un codi
d'ens (`CODI_ENS`) que identifica el municipi.

Aquesta via és estable, estructurada, dóna el títol i la data de cada fila i és
la mateixa que fa servir el portal. No cal un scraper per municipi ni per
secció: n'hi ha prou de saber el `CODI_ENS`.

El `CODI_ENS` **no** es dedueix del codi INE (Balenyà, INE `08017`, és
`801740003`). Es llegeix del `dataLayer` del portal i es desa a la memòria cau.

## Què no és a l'API: les pàgines

L'API cobreix els documents que el portal publica com a *dataset*. Però una part
del portal només existeix com a pàgina: descripcions, competències, inventaris,
memòries... i **documents enllaçats a mà** dins del contingut (decrets
d'alcaldia, acords de junta de govern, convocatòries de ple, ordenances
fiscals), que Liferay serveix com a PDF sense extensió
(`seu-e.cat/documents/…`).

Per això hi ha una segona canonada, `ingest/municipia/portal.py` (al repositori
d'operació), que baixa les
135 pàgines del catàleg, n'extreu el contingut (`journal-content-article`, sense
la plantilla del portal) i en transcriu els documents enllaçats amb el mateix
motor d'extracció (text natiu, mixt o OCR). El resultat viu a
`dades/pagina-portal/<municipi>/` amb un document per pàgina (`classe: pagina`)
i un per document (`classe: document`), cadascun amb la seva `seccio`.

La deduplicació és per `sha256` del text: si un PDF ja s'havia transcrit per
l'API, no es desa dues vegades.

Dins del contingut hi ha dues coses que no són text de l'ens i que el parser
descarta abans de decidir si la pàgina diu res: el peu de navegació
(`#prefooter`, el mapa web amb els enllaços destacats) i el bloc de contacte que
el portal repeteix a totes les pàgines (`accessdirecte_element`: adreça,
telèfon, horari). Amb ells a dins, una secció sense res semblava plena.

Les taules també són contingut. Una graella del portal (el calendari de
conservació, els ajuts atorgats, l'ordre del dia d'un ple) es desa com a **taula
markdown** —capçalera, fila de guions i files—, no com una cel·la per paràgraf.
Els títols de secció que l'ens escriu dins de la graella (`colspan` de tota
l'amplada) surten com a paràgraf, i una taula d'una sola columna es tracta com a
maquetació. `MOTOR_PAGINA` (a `portal.py`) diu amb quin parser es va transcriure
cada pàgina: quan canvia el parser, `scripts/refes-pagines.sh` les torna a
llegir. Vegeu les decisions 40 i 41.

Un document pot ser enllaçat des de més d'una pàgina del mateix municipi (els
PDFs de patrimoni surten a l'inventari general, al de béns mobles i al de
vehicles). Es transcriu una vegada i la seva entrada porta `seccions` amb totes
les que l'enllacen, perquè cada secció el pugui ensenyar.

## El planejament: el RPUC

L'urbanisme no el publica l'ajuntament: el registra la Generalitat. El
**Registre de Planejament Urbanístic de Catalunya** té una API REST pública (la
que fa servir el seu propi portal Angular, sense autenticació) amb els
expedients per municipi, l'arbre de documents de cada expedient i el PDF de cada
document.

Això és el que fa possible que els 947 municipis tinguin el mateix bloc de
planejament, tant si el portal municipal l'ha publicat com si no (avui el portal
és ingerit a 944 dels 947). `rpuc.mjs`, al repositori d'operació, en treu:

- `dades/planejament-rpuc/<municipi>/_index.json` — els expedients (codi, nom,
  instrument, tema, vigència, data, titular) i una entrada per document.
- `dades/planejament-rpuc/<municipi>/documents/<id>.md` — el text dels documents
  propis.
- `dades/planejament-rpuc/_compartits/documents/<id>.md` — el text dels
  documents d'expedients no propis o plurimunicipals, transcrit **una sola
  vegada** i apuntat des de tots els índexs.

La classificació dels documents és pel títol (`normativa`, `memòria`, `plànol`,
`altre`) i la secció els ensenya en tres grups estables: planejament vigent,
planejament propi anterior i planejament supramunicipal. Un pla plurimunicipal
compta com a vigent a tots els municipis que cobreix. El detall de les decisions
és a `docs/decisions.md` (entrades 26 i 33 a 37).

Les URL oficials del RPUC no es desen a l'índex derivat: es reconstrueixen de
l'id del document i del codi de l'expedient (`pdfDe` i `fontDe` a
`web/src/lib/dades.js`). Són 210.832 documents i serien uns 40 MB de JSON
repetit.

## Catàleg

`cataleg/transparencia.json` és el mapa del portal: 6 famílies, 135
seccions i les URLs amb `{slug}` per poder-lo fer servir amb qualsevol municipi.
`ingest/municipia/cataleg.py` (a ops) hi associa cada dataset amb un tipus de document
estable (`actes-de-ple`, `pressupost-despeses`, `carrecs-electes`...), que és el
nom de la carpeta a `dades/`.

Un mateix dataset pot alimentar dues seccions amb filtres diferents: el
pressupost i la liquidació es desdoblen per `TIPUS_PARTIDA` (despesa o ingrés)
i `TIPUS_CLASSIF` (per programa o econòmica). Els filtres es declaren al catàleg
(`TIPUS_PER_SECCIO`) i la seva clau entra a la memòria cau.

Una secció sense dataset propi no és un forat: la web la mostra igualment amb
l'enllaç al portal oficial.

## Extracció

1. **Text natiu** amb PyMuPDF i `pymupdf4llm` (per pàgines, amb marques
   `<!-- pàgina N -->` que conserven la numeració original).
2. **OCR** només a les pàgines sense capa de text (Tesseract, català, 300 dpi).
   A la pràctica és l'excepció: les actes de Balenyà tenen text natiu.
3. **Formats antics**: `.docx`, `.odt` i `.rtf` es llegeixen amb codi propi;
   `.doc` amb `catdoc`, `antiword`, `textutil` o LibreOffice, el primer que hi
   hagi. Les actes del 2010 i el 2011 de Balenyà estan en Word i RTF.
4. **Redireccions del BOP**: els enllaços antics de `dibaaps.diba.cat` responen
   un HTML amb `meta refresh` cap al PDF; es detecta i se segueix.
5. **Butlletins sencers**: quan l'únic enllaç oficial és el número complet del
   BOP (200 pàgines d'altres anuncis), es transcreuen només les pàgines que
   parlen del municipi, amb la numeració original intacta i un avís que ho diu.
   Així el text i el PDF continuen coincidint pàgina a pàgina.

El text desat és la transcripció fidel, sense retocar. El que sí que es fa és
netejar marques d'estil de l'extracció (`<br>`, accents greus de cel·la) i
passar el text per `lib/text.mjs`, que uneix salts de línia tous i separa
encapçalaments legals i llistes. Cap paraula no canvia.

## Visor i contrast amb l'original

Els PDFs oficials arriben amb `X-Frame-Options: SAMEORIGIN`, així que no es
poden incrustar. `functions/api/pdf.js` (i el mateix middleware a Vite per a
desenvolupament) fa de proxy de només lectura amb llista blanca d'hosts, sense
desar res i amb caché d'un dia a l'edge. La fitxa del document mostra el text i
el PDF al costat, a la mateixa pàgina, i sempre enllaça la font oficial.

## Decisions

Vegeu `docs/decisions.md` per a les decisions grans i el perquè.

## Fases

1. Directori dels 947 municipis (fet).
2. Canonada genèrica per a qualsevol municipi de seu-e, amb text natiu i OCR
   quan cal (fet; 944 municipis ingerits amb documents del portal).
3. Planejament urbanístic de tots els municipis des del RPUC (fet: 947
   municipis, 14.931 expedients, 210.832 documents, 76.144 amb text).
4. Recórrer els portals propis que no són seu-e (Barcelona, Terrassa,
   Puigcerdà) amb arengades `crawl-web`; són els 3 municipis que falten per
   ingerir.
5. OCR de la cua: els documents que el text natiu no ha pogut llegir
   (`docs/ocr-pendents.md`). El planejament ja té la segona onada en marxa
   (`rpuc.mjs --ocr`, amb Tesseract en català); la resta de tipus es buida amb
   el mateix motor des de la ingesta.
6. Cerca híbrida entre municipis (text complet i embeddings) i domini propi.

## Incompatibilitats conegudes de la font

El camp `superficie` de la font oficial té valors inconsistents (per exemple,
municipis amb la mateixa superfície exacta o ordres de magnitud que no
quadren). No es mostra a la interfície.
