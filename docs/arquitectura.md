# Arquitectura

## Principi

Els ajuntaments publiquen en portals de transparència difícils de cercar i que
sovint no es poden llegir sense navegador. MunicipIA no els substitueix: en
llegeix el contingut, el converteix en text net i el deixa consultable per
persones i per agents, sempre enllaçant l'original.

## Peces

```
portal de transparència (seu-e / AOC)
        |
        |  API de dades obertes (CKAN), mateixa font que alimenta el portal
        v
   ingest (Python)        sincronitza, baixa el document, extreu text, desa
        |
        v
   dades/<tipus>/<municipi>/     text + metadades, versionat al repositori
        |
        +--> scripts/indexa-web.mjs   genera l'arbre i l'HTML de la web
        |            |
        |            v
        |     web (Vue 3) en Cloudflare Pages + proxy /api/pdf
        |
        +--> mcp (Node, stdio)   eines per a agents
```

No hi ha base de dades en calent. El repositori és la font de veritat: cada
canvi de transcripció és un diff revisable, i la web i el MCP són índexs derivats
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

Per això hi ha una segona canonada, `ingest/municipia/portal.py`, que baixa les
135 pàgines del catàleg, n'extreu el contingut (`journal-content-article`, sense
la plantilla del portal) i en transcriu els documents enllaçats amb el mateix
motor d'extracció (text natiu, mixt o OCR). El resultat viu a
`dades/pagina-portal/<municipi>/` amb un document per pàgina (`classe: pagina`)
i un per document (`classe: document`), cadascun amb la seva `seccio`.

La deduplicació és per `sha256` del text: si un PDF ja s'havia transcrit per
l'API, no es desa dues vegades.

## Catàleg

`ingest/cataleg/transparencia.json` és el mapa del portal: 6 famílies, 135
seccions i les URLs amb `{slug}` per poder-lo fer servir amb qualsevol municipi.
`ingest/municipia/cataleg.py` hi associa cada dataset amb un tipus de document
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
2. Balenyà complet: portal sencer, text transcrit i web mirall (fet).
3. Cens de plataformes i ingesta d'una comarca sencera.
4. Cerca híbrida entre municipis (text complet i embeddings).
5. Escala a tots els municipis de la plataforma seu-e.

## Incompatibilitats conegudes de la font

El camp `superficie` de la font oficial té valors inconsistents (per exemple,
municipis amb la mateixa superfície exacta o ordres de magnitud que no
quadren). No es mostra a la interfície.
