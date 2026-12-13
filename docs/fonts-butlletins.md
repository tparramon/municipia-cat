# El text dels butlletins oficials, ja és transcrit en algun lloc?

La pregunta és de diners i de feina: els anuncis del BOP són milers cada any i
transcriure'ls tots costa hores de màquina (i OCR, quan el PDF és un escaneig).
Si algú ja ho ha fet, no s'ha de repetir.

**Resposta curta: no. El que hi ha obert és l'índex, no el text.** Els
butlletins publiquen cada anunci com un PDF (de vegades sense extensió a la
URL) i el que ofereixen en format reutilitzable és la *referència* a l'anunci —
data, butlletí, número, ens emissor, títol—, no el contingut. El text del
document només existeix dins del PDF.

Comprovat el 2026-12-13, font per font.

| Font | Què publica en obert | Hi ha text de l'anunci? |
|---|---|---|
| **BOP Barcelona** (`bop.diba.cat`) | Pàgina `bop.diba.cat/anunci/<id>` amb registre, tipus, data, un resum d'una línia i l'enllaç `anunci/descarrega-pdf/<id>`. | **No.** El resum és una frase; el text és al PDF. |
| **BOPB a dades obertes** (`dadesobertes.diba.cat`) | Dataset `bopb-butlleti-oficial-de-la-provincia-de-barcelona` (CC BY 4.0), 8 recursos: **RSS del butlletí del dia**, segmentat per emissor (Administració local, Generalitat, Estat, justícia, electoral, entitats diverses). | **No.** Cada ítem porta títol, enllaç a l'anunci, registre, tipus i resum d'una línia. És el sumari del dia, no un corpus històric. |
| **CIDO** (`cido.diba.cat`) | Fitxa per norma amb la taula de publicacions (data, butlletí, número, descripció, enllaç). | **No.** És el mapa de publicacions, i és el que ja fem servir per desplegar les fitxes. |
| **BOP Lleida** (`ebop.diputaciolleida.cat`) | Butlletí del dia i cercador d'edicte; l'anunci és un PDF (`donarEdicte/?id=...`, `.../fitxers/pdf/...`). | **No.** No s'ha trobat cap dataset amb el text. |
| **BOP Girona** (`ddgi.cat`, `ssl4.ddgi.cat`) | PDFs per número de butlletí. El 2026-12-13 el domini no responia des d'aquesta xarxa (connexió refusada, també per HTTP). | **No.** I a més caldrà Wayback mentre no torni. |
| **DOGC** (`portaldogc.gencat.cat`) | Dataset *Normativa del DOGC i del Portal Jurídic de Catalunya* (`n6hn-rmy7`): PDF/DOC/HTML de la **secció 1** des del 5/12/1977. | **Sí, però només la secció 1** (normativa amb rang de llei, decrets, ordres). Els anuncis dels ens locals no hi són. |
| **BOE** (`boe.es`) | API documentada (`datos.boe.es`) amb text complet. | **Sí**, però és normativa de l'Estat. No és un document de l'ajuntament i ompliria cada municipi amb la mateixa llei (decisió 28). |
| **Repositoris i projectes** | Cercats repositoris de seguiment de butlletins (BOE i comunitats) i corpus genèrics de català. | **No.** Els projectes que hi ha baixen PDFs, no els transcriuen; cap publica el text dels anuncis del BOP de Barcelona, Lleida o Girona. |

## Què vol dir per a nosaltres

1. **No dupliquem ningú: no hi ha res a duplicar.** La transcripció del text
   l'hem de fer nosaltres, i per això `extraccio.py` baixa el PDF de l'anunci i
   llegeix el text natiu o el passa per OCR. No és feina repetida, és l'única.
2. **El que sí que aprofitem és la descoberta.** No cal endevinar on és un
   anunci: el CIDO diu quines publicacions té una norma, el dataset de l'AOC diu
   quines normes té un ens i el RSS del BOPB diu què s'ha publicat avui. Per això
   el crawler no rastreja el BOP sencer: hi arriba des del document de
   l'ajuntament.
3. **El que no es torna a fer:** un document que ja té text desat no es torna a
   baixar (`sha256` i URL a `_index.json`), i el mateix PDF que arriba pel
   dataset, per la pàgina del portal i pel web municipal es transcriu una sola
   vegada (estat `duplicat`).

## Idea de treball alternativa (si es vol tornar a plantejar)

Si algun dia es vol fer la feina una sola vegada per a tot el país, el que té
sentit publicar no és el crawler sinó **el corpus**: un fitxer per anunci
(`id`, ens, codi INE, data, butlletí, número, títol, text) en JSONL o CSV, sota
la mateixa llicència que la resta del projecte. Tres coses el farien útil:

- **Clau estable**: l'`id` de l'anunci del butlletí (el que ja surt a la URL),
  no el títol. Un anunci es publica un dia i no canvia.
- **Mapa anunci → municipi**: la relació que avui deduïm de l'emissor. És el que
  converteix un dump de text en una dada municipal.
- **Cobertura declarada**: quants anuncis té el BOP aquell any i quants en
  tenim text. Sense això un corpus sembla complet quan no ho és.

Mentrestant, el que ja tenim és exactament això però per municipi
(`dades/<tipus>/<municipi>/` amb la URL de l'anunci i el text). Es pot exportar
sense tocar res del motor: les eines de `publica-text` ja generen el catàleg per
INE.

Si algun dia apareix un corpus aliè, l'adaptador és petit i va al lloc on avui
es baixa el PDF: abans de `extraccio.extreu_url`, mirar si l'anunci ja té text
al corpus i, si en té, fer-lo servir i desar-ne la procedència.
