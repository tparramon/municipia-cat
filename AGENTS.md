# MunicipIA — Agent Reference

## Què és

Directori dels 947 municipis de Catalunya amb la documentació que publiquen els
ajuntaments en text consultable per persones i per agents. En català.

L'objectiu no és fer una col·lecció de webs municipals: és que **tot el que les
administracions publiquen en PDF es pugui cercar**, que cada text estigui lligat
a la seva font oficial i que **tots els municipis tinguin la mateixa
estructura**. Per això el planejament urbanístic no depèn de cada ajuntament:
surt del RPUC de la Generalitat i és igual als 947 municipis (vegeu
«Planejament urbanístic»).

## Pla de treball

La feina pendent és a les issues de GitHub, amb l'ordre i les dependències a la
issue #59 («Pla de treball»). Cada issue etiquetada `agent-ready` té el context,
els fitxers i els criteris d'acceptació per fer-la sense preguntar. Abans de
començar-ne una, llegeix-la sencera i mira si en depèn alguna altra.

## Invariants

Tres regles que no es trenquen mai:

1. **Cap document binari al repositori.** Ni PDFs, ni DOC, ni imatges, ni dumps.
   El que sí que es versiona és el **text transcrit** i les metadades de cada
   document, perquè cada canvi sigui un diff revisable.
2. **Cap barreja amb altres projectes.** Aquest repositori té el seu propi
   projecte de Supabase. No comparteix taules, claus ni esquemes amb res.
3. **Els documents originals no són nostres.** No es relicencien. S'enllacen.

## Identitat

La marca té una sola font de veritat: `identitat/README.md` per a les normes i
`scripts/genera-identitat.mjs` per a la geometria i l'exportació. Els SVG i els
PNG de `identitat/` són generats: no s'editen a mà.

### Regles que no es negocien

1. **Paleta tancada.** Només `#14120F` negre, `#FFCD00` groc, `#DA121A` vermell,
   `#F7F3EA` crema i `#FFFFFF` blanc. **Cap blau.** Blau fosc amb vermell llegeix
   com a blaugrana, no com a Catalunya. Si cal un to intermedi, es deriva del
   negre.
2. **La senyera és camp groc amb quatre barres vermelles.** Sempre quatre. El
   camp no pot ser blanc.
3. **Tipografia: Archivo, per a tot.** El wordmark va en 800 i els titols en 700.
   No s'introdueixen serif ni altres families.
4. **El nom:** `MUNICIPIA` en majuscules al logotip, `MunicipIA` en prosa.
5. **Els fitxers generats no es retoquen.** Si cal un canvi, es canvia el
   generador i es torna a executar `npm run identitat`.

### On s'aplica

| Lloc | Fitxer |
|---|---|
| Favicon, manifest i Open Graph | `web/index.html` |
| Tokens de color i tipografia | `web/src/styles.css` |
| Marca de la capçalera | `web/src/components/Simbol.vue` |
| Icones i peces socials | `identitat/icones/`, `identitat/social/` |
| Portada del repositori | `README.md` |

Qualsevol superficie nova (una pagina, un correu, una captura) ha de sortir
d'aquests actius i d'aquesta paleta.

## Documents transcrits

`dades/<tipus>/<municipi>/` és la font de veritat dels documents. Es versiona al
repositori perquè cada canvi de transcripció sigui revisable en un diff. La web
i el text pla per a agents són índexs derivats que es poden reconstruir sempre.

```
dades/
  municipis.json              directori dels 947 municipis
  pagina-portal/<municipi>/   text de les 135 pagines + documents enllacats
  pagina-web/<municipi>/      documents del web municipal (arengades crawl-web)
  <tipus>/<municipi>/         un tipus de document, un municipi
    _municipi.yaml            ine, nom, comarca, seccio del portal, dataset
    _index.json               generat; resum i una entrada per document
    documents/<id>.md         text amb frontmatter i marques de pagina
    _taula.json               nomes en tipus de mode taula
    ooff/, anuncis/, exercicis/   en el cas de les ordenances fiscals
```

Els tipus surten de `ingest/municipia/cataleg.py` (al repositori d'operació:
dataset de l'AOC → tipus) i
el nom visible de `NOMS_TIPUS` a `web/src/lib/tipus.js`, que comparteixen
l'índex, les estadístiques i la web. Els tipus de mode
`taula` (pressupost, plantilla, càrrecs) no tenen documents: tenen files.

Compatibilitat enrere: les carpetes antigues `dades/<municipi>/` (ordenances
fiscals i planejament, transcrites a mà) conviuen amb el model nou.

Regles:

1. **Les ordenances fiscals tenen catàleg canònic.** Cada document d'ordenances
   fiscals porta una `classificacio` amb els codis de `cataleg/ooff.yaml`, i la
   vista estandarditzada surt d'aquí (vegeu «Ordenances fiscals: catàleg i
   classificació»). El registre antic de Balenyà conserva les seves 37 posicions
   (`OF-01`…`OF-37`): una ordenanca que no es troba no és un forat, és un fitxer
   amb el motiu i on s'ha cercat.
2. **Cada document porta la seva font**: url del portal, fitxer, pagines i hash
   quan n'hi hagi.
3. **Cap PDF al repositori.** Nomes text i metadades.
4. **`_index.json` no s'edita a mà.** Es regenera i es comiteja perque la CI
   pugui detectar que no ha quedat desfasat.
5. **Canvis de text = canvi de transcripcio.** Si es corregeix una paraula, va en
   un commit propi que es pugui revisar.
6. **Cap binari al repositori.** La CI ho comprova abans de desplegar.
7. **Un dataset pot alimentar dues seccions**, però només amb filtres declarats
   al catàleg (`TIPUS_PER_SECCIO`): si el filtre no hi és, la taula menteix.
8. **El motor d'extracció té versió.** `MOTOR` a `ingest/municipia/extraccio.py`
   (a ops) s'apuja quan canvia el parser; la sincronització torna a processar el que ja
   tenia text. Si no canvia el resultat, no es toca (estalvia hores de CI).

### Ordenances fiscals: catàleg i classificació

Les ordenances fiscals tenen una capa comuna que no depèn de com les publiqui
cada ajuntament (issue #75):

- **`cataleg/ooff.yaml`** és l'única font de veritat del catàleg (IBI, IAE,
  IVTM, ICIO, IIVTNU, IEET, contribucions especials, ordenança general de
  gestió i les taxes i preus públics amb codi específic). Cada entrada porta
  `codi`, `nom`, `naturalesa` (`impost`, `taxa`, `preu-public`, `contribucio`,
  `general`), `familia`, `obligatori`, `base_legal` (articles del TRLRHL
  verificats al BOE o la llei que correspongui), `ordre`, `alias` i `exclou`
  (expressions regulars sobre el títol o el fragment normalitzat) i, si és un
  calaix de sastre, `generic: true` (`TX-GENERAL`, `PP-GENERAL`,
  `TX-OVP-GENERAL`; els dos primers amb `calaix: true`).
- El classificador és `ingest/municipia/classifica.py` a `municipia-cat-ops`
  i té un mirall fi en JavaScript a `scripts/lib/ooff-classifica.mjs` perquè
  els tests de la CI puguin comprovar el mateix joc d'or sense Python
  (`tests/fixtures/ooff-or.json`, precisió ≥95 % i cobertura ≥85 %). Els dos
  han de donar el mateix resultat.
- La classificació es desa a **l'entrada del `_index.json`** (`classificacio:
  {codis, metode, versio_cataleg, confianca, contingut, numeros, fase,
  exercici, ...}`), mai al `.md` de transcripció. L'ingest la calcula en
  escriure cada índex (`ingesta.py`, `portal.py`, `web.py`, `espublico.py`).
  El classificador llegeix el **text sencer** (no només el títol): troba
  mencions numerades i encapçalaments fiscals, resol el número local amb un
  mapa per municipi (només si és unànime) i decideix `contingut`: `base` (text
  propi), `annex` (text complet dins d'un anunci), `anunci` (només el cita),
  `resum` (resum/paquet sense text propi) o `fora` (no és ordenança fiscal).
  `numeros` guarda el número local per codi (p. ex. `{"IBI": ["1"]}`).
- **Quan canvia el catàleg o una regla**, s'apuja `versio` a
  `cataleg/ooff.yaml` i es refactoritza tot el corpus des de
  `municipia-cat-ops`:

  ```bash
  npm run classifica           # python -m municipia.classifica --tots
  npm run classifica:comprova  # ha de dir 0 desactualitzats
  ```

  L'ordre és: catàleg i regles → `npm run classifica` al repo d'operació amb
  `MUNICIPIA_CAT` apuntant al checkout públic → tests (`npm test` als dos
  repositoris) → PR. El test `tests/ooff-classificacio-dades.test.js` falla si
  algun document d'OOFF porta una `versio_cataleg` antiga: és la xarxa que
  detecta un refactor a mitges.
- **Vista i matriu (issue #76).** `scripts/indexa-web.mjs` construeix
  `seccio.ooff` a l'`index.json` de cada municipi a partir de la classificació:
  una fila per codi amb l'estat (`publicada`, `dins-anunci`,
  `nomes-modificacio`, `referenciada`, `no-publicada`), el número local quan
  consta (`numeros`) i els documents que l'acompanyen, més el `registre`
  original quan n'hi ha (Balenyà). Els documents `resum` i `fora` no surten a
  la taula (el `registre` antic sí que conserva les 37 posicions).
  `TaulaOoff.vue` la pinta a la secció i `Matriu.vue` (ruta
  `/ordenances-fiscals`) llegeix `web/public/dades/ooff-matriu.json` (INE →
  codis amb text complet) i `ooff-cataleg.json`. La matriu només compta codis
  específics i estats amb text (`publicada` o `dins-anunci`): els genèrics són
  calaixos de sastre i no diuen quina ordenança és, i `referenciada` vol dir
  que només en tenim la cita en un anunci.
- El mateix patró (catàleg versionat + classificació a l'índex + refactor amb
  `--tots` + vista estandarditzada + matriu) és el que caldrà estendre a les
  altres seccions quan toqui (issue #77).

### Estats d'una posicio

| Estat | Significat |
|---|---|
| `publicada` | el text complet és un document propi (`contingut: base`) |
| `dins-anunci` | el text complet és dins d'un anunci de modificacio (`contingut: annex`) |
| `nomes-modificacio` | només consta la modificacio; el text base no apareix enlloc (posició antiga `modificada`) |
| `referenciada` | un anunci la cita però el document no en porta el text (`contingut: anunci`) |
| `no-publicada` | no hi ha cap rastre; consta on s'ha cercat i quan |
| `extret` | el document s'ha transcrit; el text és al fitxer |
| `sense-text` | no hi ha text llegible: un document oficial que és un stub o un escaneig buit, o una pàgina del portal que només té la descripció de plantilla de l'AOC |
| `sense-document` | la fitxa oficial no enllaça cap document |
| `error` | no s'ha pogut baixar o llegir; el motiu queda desat |
| `duplicat` | el mateix document (mateix `sha256` o mateixa URL) ja és en un altre tipus del municipi; `veure: <tipus>/<id>` diu on. No es torna a comptar ni a indexar |

Confondre `modificada` amb `no-publicada` és un error de fons: son coses
diferents i la segona només es pot afirmar després de cercar.

I una pàgina del portal que només té la descripció de plantilla de l'AOC no és
`extret`: és `sense-text`. La descripció és la mateixa frase a tots els
ajuntaments (`div.indicador-descripcio`) i explica què hi hauria d'haver, no què
hi ha. Comptar-la com a text inflava la cobertura de tots els municipis alhora;
per això `scripts/neta-pagines-buides.py`, al repositori d'operació, la treu del
corpus ja desat.

### Resums per exercici

`exercicis/<any>.md` recull el resum anual que publica el portal. Surt del
dataset obert de l'AOC `agn-n-ordenances-fiscals`, filtrat pel codi d'ens, que és
el codi INE amb un sufix. Per tant el mateix sincronitzador val per a qualsevol
municipi de Catalunya:

```bash
npm run exercicis
```

Cada fitxer guarda la data de publicacio, si el portal el marca com a vigent i
l'enllac a la fitxa oficial del CIDO, i la llista de publicacions al butlletí
amb el seu enllaç. Aixo es el que fa que l'estructura accepti el pas del temps.

### Fonts enllaçades: el CIDO i els butlletins

Molts ajuntaments no pengen la normativa al portal: pengen l'enllaç a una fitxa
del CIDO (el cercador de la Diputació de Barcelona) i dins de la fitxa hi ha la
taula de publicacions oficials (data, butlletí, número, descripció i enllaç a
l'anunci del BOP o del DOGC). El motor desplega aquestes fitxes:

- **A `pagina-portal`**: qualsevol fitxa `cido.diba.cat/normativa_local/<id>`
  enllaçada en una pàgina del portal es llegeix i els seus anuncis passen a ser
  documents de la secció.
- **Als tipus de `documents`**: una fila que apunta a una fitxa es desplega en
  una fila per publicació. Quan el dataset ja porta una fila per publicació
  (totes a la mateixa fitxa), cada fila es queda la publicació del seu dia i
  conserva el títol del dataset; les altres porten la data i la descripció del
  butlletí. Així no es transcriu mai el text d'una aprovació inicial amb la
  data d'una de definitiva.
- **Als `exercicis`**: cada any té el seu `## Publicacions al butlletí` i els
  anuncis es transcriuen a `documents/`.

No cal cap fitxa al mig per transcriure un anunci. Qualsevol enllaç d'una
pàgina o d'una taula a una font oficial on viu el document compta com a
document: el BOP de Barcelona (`bop.diba.cat/anunci/<id>`), el de Lleida
(`bop.diputaciolleida.cat/.../donarEdicte`) i l'`ebop`, el de Girona
(`ssl4.ddgi.cat`), el DOGC (`PdfProviderServlet`) i el CIDO. La llista és
`FONTS_OFICIALS` a `extraccio.py`, i qui decideix si la URL és el document és el
contingut, no el nom del fitxer.

Dues coses queden fora a posta: la normativa de l'Estat al `boe.es` (la llei de
bases del règim local no és un document de l'ajuntament i ompliria cada
municipi amb la mateixa llei) i la closca del DOGC, que és JavaScript i no es
pot llegir.

**El tauler electrònic (eTauler) sí que es llegeix**, per l'API del tauler: la
pàgina de l'edicte és JavaScript, però `/api/edictes/<idEdicte>?ens=<idEns>`
diu quins documents hi ha penjats i `/api/documents/<uuid>/info?ens=<idEns>`
dona l'URL signada del PDF (`extraccio.documents_del_tauler`). L'índex desa la
URL estable de l'API com a `pdf` i el proxy `/api/pdf` resol la signada en el
moment de servir el document al visor. Un edicte sense cap document penjat
queda com a `sense-document` amb el motiu.

L'anunci pot ser un PDF, un PDF sense extensió a la URL (el BOP de Lleida el
serveix així) o una pàgina HTML que enllaca el PDF (el BOP de Barcelona). Tot
ho resol `extraccio.documents_de`; no cal cap adaptador per butlletí. El camp
`font.fitxa` de cada document guarda des de quina fitxa s'hi ha arribat, perquè
la cadena portal → CIDO → butlletí sigui auditable.

### El web municipal: la segona passada

Molts ajuntaments barregen les dues coses: pengen una part al portal de
transparència i una altra a la seva web de sempre, i n'hi ha que no pengen res
al portal. Centelles n'és el cas clar: el portal no té cap PDF d'ordenances
fiscals, el dataset només porta el resum anual i els 32 PDFs són a
`centelles.cat/ajuntament/informacio-oficial/ordenances-municipals`.

Això ho cobreix `pagina-web`. No és un rastrejador de webs: és el lector de les
arengades `metode: crawl-web` del graf de fonts del municipi
(`dades/portals/<slug>.yaml`). Cada arengada diu una secció del catàleg i la
pàgina per on començar; el motor baixa aquella pàgina, en treu els documents
enllaçats i, si l'arengada ho declara, també les pàgines filles
(`profunditat`, per defecte 1).

Tres regles que fan que això no embruti el corpus:

1. **Només la branca de la pàgina de l'arengada.** D'`.../ordenances-municipals`
   no se surt; si se sortís cap al directori pare, els PDFs de planejament
   urbanístic de la mateixa web s'atribuirien a les ordenances fiscals.
2. **El títol és el de l'enllaç i, si l'enllaç no diu res** («Descarrega»,
   «PDF»), el nom del fitxer amb els guions convertits en espais. Mai buit, mai
   «Descarrega».
3. **Cada document declara la seva `seccio`**, igual que els del portal. La web
   els ensenya dins de la secció, en un grup propi («Documents del web
   municipal») perquè es vegi d'on surten. El camp `node` del graf queda al
   costat de la URL.

Es llança per municipi, i només toca els municipis que tenen arengada:

```bash
cd ../municipia-cat-ops/ingest
uv run python -m municipia.cli web 08067            # totes les arengades
uv run python -m municipia.cli web 08067 --seccio <id> --forca
```

Un municipi sense arengada `crawl-web` no es toca: no saber on mirar no és el
mateix que no haver-hi res, i un índex buit ho confondria.

### Llegibilitat

El text desat és la transcripció fidel, sense retocar. Però el que es publica es
passa per `lib/text.mjs`, que fa tres coses i només tres:

1. Uneix salts de línia tous, quan la línia següent comença en minúscula i
   l'anterior no tanca frase.
2. Separa encapçalaments legals (`Article 1`, `TÍTOL`, `CAPÍTOL`, `ANNEX`...) i
   llistes numerades, perquè el text no quedi en un sol bloc.
3. Reconstrueix les taules que l'extracció va deixar amb punts suspensius i
   treu marques d'estil (`<br>`, accents greus de cel·la) de les taules. Quan
   una taula arriba com a text pla amb `<br>` a dins (fulles de càlcul
   exportades, RLT, retribucions), `taulaDImatge()` la torna a muntar en
   markdown si les files són regulars; si no ho són, es queda com a text.

No canvia cap paraula. Si una taula surt malament, es corregeix al fitxer font,
no al reflow.

Per tornar a derivar els fitxers a partir del recull editorial original:

```bash
cd ../municipia-cat-ops && npm run importa -- "/ruta/al/recull.md"
```

### La web

La web no és un directori de documents: és un mirall del portal de
transparència. `scripts/indexa-web.mjs` creua el catàleg (135 seccions) amb
`dades/` i genera, per municipi, dins de `web/public/dades/<slug>/`:

- **`arbre.json`**: l'arbre famílies > blocs > seccions amb l'estat de cada
  secció (`amb-dades`, `amb-pagina`, `pagina-buida`, `sense-text`,
  `sense-dades`, `duplicat`), l'enllaç al portal oficial, el `resum` (xifres de
  capçalera i de cobertura) i les mètriques. No porta els documents.
- **`families/<familia>.json`** (6 fitxers): els blocs, seccions, documents i
  `seccio.ooff` de cada família, carregats només en obrir-la. Agrupar per
  família, no per secció, és el que respecta el topall de fitxers de Cloudflare
  (decisió 68).
- **`estat.json`**: «l'estat de les dades» en dues meitats separades: què
  publica l'ajuntament (`cobertura` i `frescor`, amb el mínim legal de plens) i
  què n'hem llegit nosaltres (`lectura` i `fonts`). Font de «Estat de les dades»
  a la fitxa.
- **`fonts.json`**: cada font del graf (portal, butlletí, dataset, plens,
  RPUC...) amb quants documents ha aportat, quants tenen text, errors i quan es
  va revisar. És el que pinta `FontsDades.vue`.
- **`novetats.json`** i **`novetats.xml`** (Atom): els últims documents amb data
  plausible del municipi, amb enllaç a la font o a la fitxa.
- **`enllacos.json`**: els enllaços que l'ajuntament publica i que el servidor
  ja no serveix (404 o 410), amb els hosts i els tipus que més en tenen i fins a
  60 entrades amb títol, data i URL. Els edictes que el tauler ja ha retirat es
  compten a part. Les xifres (trencats, retirats, hosts, tipus) també viatgen a
  `estat.json` (`ajuntament.enllacos`), perquè la fitxa les pugui ensenyar sense
  baixar aquest fitxer. No compten com a errors de lectura ni es reintenten
  (decisió 90).
- **`taules.json`** quan el municipi té taules grans (`pressupost`, `plantilla`,
  `carrecs`), carregades només en obrir la secció.

I a l'arrel de `web/public/dades/`:

- **`resum.json`**: una entrada per municipi amb totes les xifres (per tipus,
  pàgines, paraules, dates...). És el que llegeixen `estadistiques.mjs` i els
  derivats; no el baixa cap portada.
- **`resums-curt.json`**: el mateix resum sense el detall que no cal (237 KB en
  lloc de 1,2 MB): slug, nom, comarca, província, població, documents, pàgines,
  seccions, `amb_dades`, les quatre dimensions, `plens_any`, `revisat` i les
  coordenades `x`/`y` al mapa de la portada (`posicioAlMapa`). El
  demanen la portada (llistat i comparació de comarques), la fitxa (comparació
  amb municipis semblants) i `Llistat.vue`, que en treu el directori sense
  carregar `municipis.json` al bundle.
- **`meta.json`**: la capçalera del peu (font, organisme, llicència, dates) en
  un fitxer diminut, perquè `App.vue` no importi `municipis.json` sencer.
- **`xifres.json`**: xifres globals petites (les de la capçalera de la portada).
- **`estadistiques.json`**: l'agregat de `/dades` i `/agents` (una sola llista
  de municipis amb les xifres, i rànquings calculats al client; abans eren 8,5 MB
  perquè repetia la llista a cada rànquing).
- **`seo.json`**: el títol, la descripció i les dades de cada ruta de municipi
  per a la Pages Function de SEO.
- **`index.json`**: INE → slug; `novetats-catalunya.json`: el que s'ha publicat
  aquesta setmana al conjunt del país; `comarques/<slug>.xml`: canal Atom per
  comarca; `ooff-matriu.json` i `ooff-cataleg.json`: matriu «qui té què»
  d'ordenances fiscals.

El mapa de la portada porta, darrere dels 947 punts, les siluetes de les 43
comarques a `web/src/lib/comarques-mapa.js`, generat amb `npm run mapa:comarques`
a partir del GeoJSON de divisions administratives de l'ICGC (decisió 92). El
fitxer generat no s'edita a mà.

`ruta` de cada document: el fitxer `.md` de `dades/` que conté el text. El
bundle no porta cap fitxer per document; el text el serveix
`functions/text/[[path]].js` a `/text/<ine>/<id>.md` i el navegador el
renderitza (`web/src/lib/markdown.js`).

Les quatre xifres de cobertura (`cob` cobertura del que publica el portal,
`fres` frescor, `lect` lectura del que hem enllaçat, `fonts` fonts amb
documents) **no es combinen en cap índex ni puntuació** (decisió 62). El bloc
`xifres` d'`estadistiques.json` en porta la mitjana per separat. El `resum` de
cada municipi porta també el que necessita un agent per orientar-se sense llegir
el corpus: `per_tipus` (documents amb text de cada tipus), `tipus_dominant` (el
que en publica més), `actualitzat`, `seccions_amb_data`, `seccions_antigues`,
`actualitzat_propi` (la data que declara l'ajuntament, sense les seccions que
s'omplen soles des d'un dataset) i `seccions_propies_amb_data`.
`scripts/estadistiques.mjs` els agrega a `web/public/dades/estadistiques.json`.
L'informe d'OCR pendent, amb una fitxa per municipi, viu a
`docs/ocr-pendents.md` i el genera `npm run informa:ocr` al repositori
d'operació.

`scripts/publica-text.mjs` genera també, a `web/public/`: `sitemap-index.xml`
amb un sitemap per província i un de pàgines (`sitemaps/`), cadascun amb el
`lastmod` real de l'últim document, `robots.txt` i `llms.txt`; i a
`web/public/text/<ine>/`: `index.json` (catàleg sense duplicats), `plens.json`
(amb `organ_normalitzat`) i `cerca.json`. Els duplicats (mateix `sha256` o
mateixa URL) es queden al tipus de dataset i no es compten ni s'indexen dues
vegades; `scripts/marca-duplicats.mjs` marca al corpus els que ja hi eren
(`estat: duplicat`, `veure`).

**SEO i rendiment de la fitxa.** `web/src/lib/seo.js` calcula títol,
descripció, canonical, Open Graph i JSON-LD per ruta i `router.afterEach` els
aplica al document. Com que la web és una SPA, `functions/municipi/[ine].js`
intercepta `/municipi/<ine>` amb `HTMLRewriter` i injecta aquelles mateixes
etiquetes a l'HTML abans de servir-lo (llegeix `seo.json` de `ASSETS`), només
per a les rutes de municipi: la resta de rutes de la SPA les exclou
`web/public/_routes.json`. Aquest fitxer també exclou del compte de Functions
tot el que no necessita còdi (`/text/*.json`, `/text/*.bin`,
`/municipi/*/seccio/*`...), perquè el pla gratuït té 100.000 invocacions diàries
(decisió 67). La mateixa Function afegeix a l'HTML `<meta
name="municipia-slug">`, precarrega `arbre.json` i `estat.json` (les dades que
pinten la part de dalt) i, amb el `manifest.json` de Vite, el `modulepreload`
del chunk de `Municipi.vue` i el seu CSS; així la fitxa no ha d'esperar cap
petició en sèrie abans del primer pintat (decisió 73). La tipografia Archivo
es serveix des de `web/public/fonts/` i es precarrega a `index.html`.

**Descobribilitat per a la IA (decisió 75).** `publica-text` genera
`/text/<ine>/llms.txt` (resum del municipi), `/llms.txt` (mapa general),
`robots.txt` amb els rastrejadors i cercadors d'IA nomenats un a un,
`/.well-known/municipia.json` (adreces d'accés, formats, llicència i citació) i el
sitemap. La mateixa Function de `/municipi/:ine` serveix `/municipi/<ine>.md`
(la fitxa en markdown), posa `Link` headers amb les versions alternatives i
afegeix al JSON-LD el `Dataset` amb `distribution` (catàleg JSON, resum de text
i fitxa markdown), `sameAs` (portal i web oficial) i `identifier` (INE).
`index.html` porta el JSON-LD del lloc (`WebSite`, `Organization`, `Dataset` del
corpus) i els enllaços `describedby` a `llms.txt` i al manifest. `_headers` fixa
el tipus de contingut i el CORS d'aquests fitxers; `/text/*/llms.txt` queda
exclòs de Functions a `_routes.json` perquè el serveixi la CDN.

### La cerca

**Cerca global (format 3).** `scripts/indexa-cerca-global.mjs` escriu a
`web/public/text/tothom/`: `index.json` (manifest amb `format: 3`, `paquets`,
`perBloc: 250`, `blocs: [[paquet, inici, llargada]…]` i `llocs: [[ine, nom]…]`),
`paquet-N.bin` (porcions gzip) i `docs-N.bin` (blocs gzip de 250 fitxes
`[[posicions a llocs], id, títol, data, classe]`). Els documents es
dedupliquen per `sha256 || ruta` i es numeren per data descendent: el número és
l'ordre dels resultats. Els termes del títol van amb prefix `~` a la mateixa
porció. El client (`web/src/lib/cerca.js`: `cercaGlobal`, `fitxesGlobals`,
`ambFragments`) només baixa les porcions i els blocs que li calen. Les dates de
més de 60 dies enllà compten com a sense data. El format 2 ja no es llegeix.

L'índex invertit per municipi és a nivell de document (terme → documents), sense posicions.
Perquè «josep maria» no sigui un AND de dues paraules que apareixen en llocs
diferents, `parellesDe()` indexa les parelles de paraules seguides que comencen
amb majúscula («josep·maria», «santa·maria»), separades només per espais. El
client les prova abans que res; si no hi són, cau a la cerca per paraules i ho
diu. Les variants morfològiques són les de plural (ordenança/ordenances,
pressupost/pressupostos) i es comproven contra l'índex; no es fa servir cap
arrel curta. Vegeu les decisions 46 i 47 de `docs/decisions.md`.

Els PDFs oficials no es poden incrustar (`X-Frame-Options: SAMEORIGIN`). Els
serveix `functions/api/pdf.js` des del nostre origen, amb llista blanca d'hosts
i sense desar res. A Vite hi ha el mateix middleware per a desenvolupament.

## Planejament urbanístic: el RPUC

El planejament (NNSS, POUM, plans parcials, modificacions) no el publica
l'ajuntament al seu portal: viu al **Registre de Planejament Urbanístic de
Catalunya** de la Generalitat. És l'única secció que no surt del portal i, alhora,
l'única que hi ha **a tots els 947 municipis**. El crawler és
`scripts/rpuc.mjs` al repositori d'operació.

### Què hi ha a `dades/planejament-rpuc/`

```
planejament-rpuc/<municipi>/
  _municipi.yaml            ine, nom, comarca, font: rpuc:…
  _index.json               expedients + una entrada per document
  documents/<id>.md         text dels documents propis del municipi
planejament-rpuc/_compartits/documents/<id>.md
                            text dels documents no propis o plurimunicipals,
                            transcrit UNA sola vegada
```

Els índexs dels municipis apunten al text compartit amb
`fitxer: "../_compartits/documents/<id>.md"`. Un pla de la Generalitat que
afecta 400 municipis no es transcriu 400 vegades: es transcriu un cop i tots els
índexs hi apunten. Això és també el que evita que 400 còpies del mateix text
entrin a l'índex de cerca de cada municipi i al sitemap.

Cada expedient porta `codi`, `nom`, `instrument`, `tema`, `vigent`, `registrat`,
`data`, `municipi` (el titular, tal com el dona el registre) i `propis`. `propis`
vol dir que el titular és aquest municipi; es compara amb `clauMunicipi()`
(accents, apòstrof, article, entitats fusionades), no amb una igualtat de cadenes.

### Les tres regles que fan que això sigui estàndard

1. **Un pla plurimunicipal és vigent a tots els municipis que cobreix.** Si el
   POUM de Biosca és el planejament vigent de Sant Guim de la Plana, compta com
   a vigent de Sant Guim encara que el titular sigui Biosca.
2. **Els documents s'ordenen pel títol, no per data.**
   `classificaDocumentRpuc()` de `web/src/lib/tipus.js` els dona un grup
   (`normativa` 0, `memòria` 1, `plànol` 3, `altre` 4). La normativa i el text
   refós («document unitari», «DUN») van primer; els plànols, que són imatge, al
   final. És el que fa que la secció sigui igual a tots els municipis.
3. **La secció té sempre tres grups, en el mateix ordre**: planejament vigent,
   planejament propi anterior i planejament supramunicipal. No s'agrupa per
   expedient: a un municipi petit això donaria setze grups d'un sol acord. Si
   l'ajuntament publica al portal un pla que el registre no té, hi ha un quart
   grup al final, «Planejament que només és al portal»: és l'única cosa
   d'aquesta secció que no ve del RPUC i ha de quedar clar.

### Dues passades, i la cua d'OCR és el resultat

Primer es transcriu amb text natiu (barat i diu quantes pàgines té el PDF).
El que queda `sense-text` **amb pàgines** és un escaneig i és la cua d'OCR:
`docs/ocr-pendents.md` la llista municipi a municipi. No es fa OCR de tot perquè
la majoria de documents ja tenen capa de text.

La segona onada és `node scripts/rpuc.mjs --ocr`: no torna a demanar metadades,
llegeix els índexs, baixa el PDF, passa Tesseract (`cat`, 300 dpi) només per les
pàgines sense capa de text i deixa el `.md` amb `extraccio: "ocr"`. Els documents
compartits es transcribeixen un cop. Després, `--religa` lliga el text nou a tots
els municipis que hi apunten. `--limit` fa tandes curtes i `--max-pagines` deixa
fora els PDFs enormes, que es poden comptar però no es poden llegir de pressa.

`--prioritari` limita la baixada a `normativa` i `memòria` (17.622 documents en
lloc de 83.597): els acords i resolucions són mig registre i els plànols són
imatges de 20 MB que no donen text.

### Ordre de les comandes (a `municipia-cat-ops`)

```bash
node scripts/rpuc.mjs --tots --workers 4                         # metadades dels 947
node scripts/rpuc.mjs --compartits --workers 3                   # plans de la Generalitat, un cop
node scripts/rpuc.mjs --tots --docs --propis --prioritari --workers 2
node scripts/rpuc.mjs --religa                                   # lliga textos sense xarxa
node scripts/rpuc.mjs --ocr --limit 20 --max-pagines 120 --workers 2   # segona onada: Tesseract
node scripts/rpuc.mjs --ocr --tots --compartits --workers 2      # la cua dels plans compartits
node scripts/rpuc.mjs --repara-propis                            # si canvia esMateixMunicipi()
```

`--religa` és el pas barat i idempotent: recorre els 947 índexs i lliga cada
document amb el `.md` que ja és al disc, llegint-ne la capçalera per saber
quantes pàgines i paraules té. Sempre que s'atura i es reprèn el crawler, es
torna a passar.

### Què cal per fer l'OCR

La segona onada no és Node pur: `scripts/rpuc-ocr.py` (a ops) necessita tres
coses, i si en falta una el text surt malament o no surt.

- **Tesseract amb català.** `brew install tesseract tesseract-lang` i
  `tesseract --list-langs | grep cat`. Sense el paquet de llengües el català es
  llegeix com si fos anglès i els accents es perden.
- **PyMuPDF al venv de la ingesta.** `rpuc.mjs` crida
  `ingest/.venv/bin/python`, no el `python3` del sistema: si surt
  `No module named 'pymupdf'`, és que s'ha cridat el Python equivocat.
- **Paciència.** 300 dpi i `--psm 3` costen uns 5-6 segons per pàgina; un PDF
  de 100 pàgines escanejades és uns deu minuts d'un sol worker. Per això
  existeixen `--max-pagines`, `--limit` i l'ordre per pàgines ascendents.

`--propis` i `--compartits` no poden transcriure el mateix fitxer alhora: si
`--compartits` deixa un compartit com a `sense-text` mentre l'OCR n'ha escrit el
text, guanya el buit. Mentre el crawler de compartits treballa, l'OCR va amb
`--propis`; quan acaba, `--religa` i després la resta amb `--ocr --tots`.

L'índex derivat de la web **no desa cap URL del RPUC**: `pdfDe(doc)` i
`fontDe(doc)`, a `web/src/lib/dades.js`, les reconstrueixen de l'id
(`RPUC-<documentId>`) i del codi d'expedient. Són 210.832 documents i serien
uns 40 MB de JSON repetit.

El planejament **no compta com a cobertura del portal** (`nDocumentsRpuc` a
`scripts/indexa-web.mjs`): un municipi no passa a «ingerit» perquè tingui RPUC,
perquè el RPUC el tenen tots. Sí que compta com a document amb text del corpus i
té un agregat propi a `estadistiques.json` (`rpuc`).

## Graf de fonts

`dades/portals/<slug>.yaml` diu, per a cada municipi, on publica cada secció del
catàleg: portal de l'AOC, web municipal, Gestiona, eTauler, sede, datasets de
l'AOC o Wayback, amb el mètode i la confiança de cada arengada. **Abans de
tornar a investigar un ajuntament, llegeix-lo.** Si la secció hi és, ja saps on
mirar; si hi falta i la trobes, afegeix-hi l'arengada amb la prova. El contracte
és a `dades/portals/README.md` i el model a `docs/graf-portals.md`. No escriguis
una llista global d'URLs: el graf és per municipi.

## Estructura

```
web/        Vue 3 + Vite, directori public
            web/public/dades/ arbre, estat, fonts, families, resums, estadístiques i taules (generat)
            web/public/text/  catàlegs i índexs de cerca (generat; el text ve de dades/)
            web/public/sitemaps/ i sitemap-index.xml (generat)
            web/public/robots.txt, llms.txt i .well-known/ (generat)
dades/      municipis.json i documents transcrits, versionats
            planejament-rpuc/_compartits/  text compartit dels plans, una sola còpia
functions/  Pages Functions: proxy de PDF, servei de /text/ i SEO de /municipi/:ine
cataleg/    transparencia.json (6 famílies i 135 seccions), ooff.yaml (catàleg OOFF)
            esquemes/ JSON Schema de _index.json, _municipi.yaml i portals/*.yaml
supabase/   schema.sql
docs/       arquitectura, decisions, graf de portals i cua d'OCR
scripts/    generadors, derivadors, lib/ooff-classifica.mjs + lib/ooff-vista.mjs
            + lib/estat-municipi.mjs; valida-esquemes, marca-duplicats, migra-slugs-duals
tests/      tests de node
```

## Comandes

```bash
npm install                  # instal·la la web
npm run dev                  # Vite a http://localhost:5173
#   MUNICIPIA_ORIGEN=https://municipia.cat  demana a producció el text que no és al checkout
#   MUNICIPIA_TOTHOM=/ruta/tothom           serveix un índex global d'un altre directori
npm run build                # build estatic a web/dist (uns 15 s)
npm test                     # tests de dades, text, cerca, portal, SEO i esquemes
npm run indexa               # regenera l'arbre de la web des de dades/ (inclou OOFF)
npm run publica              # catàleg del corpus i text pla a web/public/
npm run cerca                # índex invertit de cada municipi
npm run cerca:global         # índex invertit de tot el corpus
npm run estadistiques        # xifres de la portada i de /agents
npm run valida:esquemes      # valida _index.json, _municipi.yaml i portals/*.yaml (--canviats a la CI)
npm run duplicats            # marca duplicats al corpus (per defecte només informa; --aplica escriu)
npm run identitat            # logotips, icones i imatge social
npm run deploy               # tots els derivats, build i Cloudflare Pages

cd ../municipia-cat-ops     # ingesta, OCR, crawler del RPUC, cua i runners
npm run recull:estat
npm run informa:ocr          # regenera docs/ocr-pendents.md
```

`npm run build` encadena `indexa-web` i Vite. El bundle és petit (un fitxer per
vista i un `municipis.js` amb el directori): les dades de cada municipi, les
taules, els resums i els índexs de cerca **no són al bundle**, són actius de
`web/public/` que la web demana amb `fetch`. El que fa que el desplegament no
sigui instantani és el volum d'aquests actius (~2,9 GB a `web/dist`), no la
compilació, que dura uns 15 s.

Els derivats es fan amb `npm run deriva`, que els llança en dues onades (vegeu la
decisió 42 de `docs/decisions.md`): `indexa` i `publica` alhora, i després
`cerca`, `cerca:global` i `estadistiques` alhora. Si algun dia es torna a
encadenar tot, el desplegament torna a trigar el triple. Els temps de cada pas
surten al final del pas a l'Action.

A GitHub els derivats van partits per responsabilitat (decisió 85):

- `desplega.yml`, a cada push: mira amb `git ls-remote` si el commit encara és
  el cap de `main` abans de fer el checkout (si no ho és, s'atura sense baixar
  el corpus), i llavors `npm run deriva:rapid` (`indexa`, i després `publica` i
  `estadistiques`; uns 2-3 min en local i ~5 min a la CI) i reaprofita els
  índexs de cerca de la cau `cerca-complet-v3-` (si no n'hi ha cap, els refà).
- `cerca-municipis.yml`, cada 6 hores al minut 15: `npm run cerca` incremental
  (reaprofita els municipis sense canvis) i desa la cau `cerca-municipis-`;
  si aquesta no hi és, arrenca de `cerca-complet-`.
- `cerca-global.yml`, cada 6 hores al minut 45: fusiona tot el corpus amb
  `npm run cerca:global`, desa la cau `cerca-complet-v3-` i demana el
  desplegament amb `gh workflow run desplega.yml`. No publica mai ell mateix:
  `desplega.yml` és l'únic publicador (grup `desplega-produccio`).
- `valida-dades.yml` fa checkout parcial (només índexs, `_municipi.yaml` i
  portals) com `ci.yml`: validar esquemes no necessita els 13 GB de corpus.

Conseqüència: durant unes hores la llista de documents d'un municipi pot anar
per davant de la cerca. No és cap error i no dona resultats falsos (cada
`cerca.json` porta la seva pròpia llista de documents), però si algú diu «no surt
a la cerca», mira primer quan va passar l'última passada de `Cerca global`.

## Com ho fa servir un agent

MunicipIA no és un servidor MCP ni un xat: és un corpus obert que ha de poder
llegir qualsevol model de llenguatge (decisions 58 i 74). La fase 2, un model de
llenguatge al damunt que respongui preguntes amb la font citada, es treballa a
part. Hi ha dues portes, totes públiques i totes amb la mateixa font
(`dades/`). Tria la que et vagi bé:

1. **Text pla HTTP**, la porta principal, per a qualsevol agent o cercador, a
   `https://municipia.cat`: `/llms.txt` (mapa general), `/text/<ine>/llms.txt`
   (resum del municipi), `/text/index.json` (municipis), `/text/<ine>/index.json`
   (catàleg), `/text/<ine>/<id>.md` (el text), `/municipi/<ine>.md` (fitxa en
   markdown), `/dades/<slug>/novetats.xml` (canal Atom) i
   `/.well-known/municipia.json` (descobriment d'adreces d'accés i llicència). Cada
   entrada de catàleg porta `url` (la font oficial) i `fitxer`. Si reps un 403
   amb `error code: 1010`, és la protecció anti-bot de `pages.dev` i no el
   corpus (el domini propi no la té): envia un `User-Agent` identificatiu.
2. **Els JSON derivats** (`web/public/dades/`), si treballes dins del repositori.

Regles per a un agent que respongui amb aquest corpus:

- **Cita sempre la font oficial.** El text és una transcripció; l'original és el
  PDF enllaçat. En el planejament, `fontDe(doc)` dona el visor de l'expedient del
  RPUC i `pdfDe(doc)` el PDF.
- **No barregis «no publicat» amb «no llegible».** `no-publicada` vol dir que
  s'ha cercat i no hi és; `sense-text` vol dir que hi és i no té capa de text.
  El camp `motiu` ho explica.
- **El planejament no és del portal.** Si una pregunta és d'urbanisme, mira
  `planejament-rpuc` i digues que la font és el registre de la Generalitat.
- **No inventis xifres de cobertura.** Surt de `estadistiques.json` o del `resum`
  del municipi; el RPUC compta a part.

## Convencions

- JavaScript pla, sense TypeScript. Vue 3 amb SFC i CSS amb custom properties.
- Tests amb `node --test`. Les Functions es proven amb `wrangler pages dev`.
- Noms de codi i de dades en català, sense accents als identificadors.
- Els textos de la interfície es tracten com a contingut de disseny: descriptius,
  en veu activa, sense farciment.

## Dades

`dades/municipis.json` es genera amb `npm run dades` a `municipia-cat-ops`
(aquí el script no hi és: el codi que baixa dades viu a ops) a partir del dataset
`6nei-4b44` de dades obertes de la Generalitat. No s'edita a mà.

El camp `superficie` té valors inconsistents a la font i no es mostra a la
interfície. Vegeu `docs/arquitectura.md`.

## On va cada cosa

- **Feina oberta** → issues del repositori.
- **Què s'ha fet** → `git log`.
- **Per què es va decidir** → `docs/decisions.md`, una entrada per decisió.
- **Com funciona** → aquest fitxer i `docs/arquitectura.md`.
- **Dates i activitat dels ajuntaments** → `docs/activitat.md`.

## Branques i protecció de `main`

`main` està protegit: pull request obligatòria, una aprovació, converses
resoltes, sense force push. Ningú no hi empeny directament, ni tan sols
l'administrador.

- **Canvis de codi** → branca pròpia i pull request.
- **Feina automàtica** (OCR, text natiu, crawlers) → branca `dades`, que el
  workflow `Recull de dades` converteix en pull request. La fusió es fa amb
  *Merge commit* i no amb *Squash*: si s'escatés, `dades` i `main` divergirien.
- La cua que reparteix la feina entre màquines viu a `municipia-cat-ops`
  (`scripts/cua.mjs`, Worker `municipia-cua`) i el runbook és
  `runbooks/cua-distribuida.md` allà.

## Adquisició i operació

El motor de recopilació (ingesta de portals, OCR, cua de municipis, índex d'URLs,
runners i workflows d'ingesta) viu al repositori privat
**`tparramon/municipia-cat-ops`**. Aquí només hi ha el que cal per servir i
construir el producte; si una tasca és "aconseguir o processar dades", el codi
va allà i les dades que en surten es comitegen aquí.

## Propietat

Repositori públic `tparramon/municipia-cat`. L'operació i el desplegament viuen
al repositori privat `tparramon/municipia-cat-ops`.
