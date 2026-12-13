# MunicipIA — Agent Reference

## Què és

Directori dels 947 municipis de Catalunya i, quan estigui ingerida, la
documentació dels seus portals de transparència en text consultable per persones
i per agents. En català. Sense autenticació.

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
i el MCP són índexs derivats que es poden reconstruir sempre.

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

Els tipus surten de `ingest/municipia/cataleg.py` (dataset de l'AOC → tipus) i
el nom visible de `NOMS_TIPUS` a `web/src/lib/tipus.js`, que comparteixen
l'índex, les estadístiques i la web. Els tipus de mode
`taula` (pressupost, plantilla, càrrecs) no tenen documents: tenen files.

Compatibilitat enrere: les carpetes antigues `dades/<municipi>/` (ordenances
fiscals i planejament, transcrites a mà) conviuen amb el model nou.

Regles:

1. **Les 37 posicions existeixen sempre.** Una ordenanca que no es troba no és un
   forat: és un fitxer amb el motiu i on s'ha buscat.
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
   s'apuja quan canvia el parser; la sincronització torna a processar el que ja
   tenia text. Si no canvia el resultat, no es toca (estalvia hores de CI).

### Estats d'una posicio

| Estat | Significat |
|---|---|
| `publicada` | el text complet és un document propi |
| `dins-anunci` | el text complet és dins d'un anunci de modificacio |
| `modificada` | només consta la modificacio; el text base no apareix enlloc |
| `no-publicada` | no hi ha cap rastre; consta on s'ha buscat i quan |
| `extret` | el document s'ha transcrit; el text és al fitxer |
| `sense-text` | no hi ha text llegible: un document oficial que és un stub o un escaneig buit, o una pàgina del portal que només té la descripció de plantilla de l'AOC |
| `sense-document` | la fitxa oficial no enllaça cap document |
| `error` | no s'ha pogut baixar o llegir; el motiu queda desat |

Confondre `modificada` amb `no-publicada` és un error de fons: son coses
diferents i la segona només es pot afirmar després de buscar.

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
municipi amb la mateixa llei) i la closca del DOGC i l'eTauler, que són
JavaScript i no es poden llegir. L'eTauler sí que es reconeix com a
`sense-document` amb el motiu, perquè consti que hi és i que no s'hi pot entrar.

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
passa per `lib/text.mjs`, que fa dues coses i només dues:

1. Uneix salts de línia tous, quan la línia següent comença en minúscula i
   l'anterior no tanca frase.
2. Separa encapçalaments legals (`Article 1`, `TÍTOL`, `CAPÍTOL`, `ANNEX`...) i
   llistes numerades, perquè el text no quedi en un sol bloc.
3. Reconstrueix les taules que l'extracció va deixar amb punts suspensius i
   treu marques d'estil (`<br>`, accents greus de cel·la) de les taules.

No canvia cap paraula. Si una taula surt malament, es corregeix al fitxer font,
no al reflow.

Per tornar a derivar els fitxers a partir del recull editorial original:

```bash
cd ../municipia-cat-ops && npm run importa -- "/ruta/al/recull.md"
```

### La web

La web no és un directori de documents: és un mirall del portal de
transparència. `scripts/indexa-web.mjs` creua el catàleg (135 seccions) amb
`dades/` i genera:

- `index.json` amb l'arbre famílies > blocs > seccions, l'estat de cada secció
  (`amb-dades`, `amb-pagina`, `pagina-buida`, `sense-text`, `sense-dades`) i
  l'enllaç al portal oficial.
- `ruta` de cada document: el fitxer `.md` de `dades/` que conté el text. El
  bundle no porta cap fitxer per document; el text el serveix
  `functions/text/[[path]].js` a `/text/<ine>/<id>.md` i el navegador el
  renderitza (`web/src/lib/markdown.js`).
- `taules/<tipus>.json` amb les taules grans, carregades només en obrir la
  secció.

El `resum` de cada municipi porta també el que necessita un agent per
orientar-se sense llegir el corpus: `per_tipus` (documents amb text de cada
tipus), `tipus_dominant` (el que en publica més), `actualitzat`,
`seccions_amb_data` i `seccions_antigues`. `scripts/estadistiques.mjs` els
agrega a `web/src/dades/estadistiques.json` per a la portada. L'informe d'OCR
pendent, amb una fitxa per municipi, viu a `docs/ocr-pendents.md` i el genera
`npm run informa:ocr` al repositori d'operació.

Els PDFs oficials no es poden incrustar (`X-Frame-Options: SAMEORIGIN`). Els
serveix `functions/api/pdf.js` des del nostre origen, amb llista blanca d'hosts
i sense desar res. A Vite hi ha el mateix middleware per a desenvolupament.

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
            web/public/text/  catàlegs i índexs de cerca (generat; el text ve de dades/)
mcp/        servidor MCP stdio (@municipia/mcp)
ingest/     (no versionat aquí) el motor d'ingesta viu a municipia-cat-ops
dades/      municipis.json i documents transcrits, versionats
functions/  Pages Functions (proxy de PDF)
supabase/   schema.sql
docs/       arquitectura i cens de plataformes
scripts/    generadors
tests/      tests de node
```

## Comandes

```bash
npm install                  # instal·la web i mcp
npm run dev                  # Vite a http://localhost:5173
npm run build                # build estatic a web/dist
npm test                     # tests de dades, text i MCP
npm run indexa               # regenera l'arbre de la web des de dades/
npm run publica              # publica el catàleg del corpus a web/public/text/
npm run cerca                # índex invertit per a la cerca de la web
npm run deploy               # build i publica a Cloudflare Pages

cd ../municipia-cat-ops     # ingesta, OCR, cua i runners
npm run recull:estat
```

## Convencions

- JavaScript pla, sense TypeScript. Vue 3 amb SFC i CSS amb custom properties.
- Tests amb `node --test`. El MCP es testa arrencant-lo de veritat.
- Noms de codi i de dades en català, sense accents als identificadors.
- Els textos de la interfície es tracten com a contingut de disseny: descriptius,
  en veu activa, sense farciment.

## Dades

`dades/municipis.json` es genera amb `npm run dades` a partir del dataset
`6nei-4b44` de dades obertes de la Generalitat. No s'edita a mà.

El camp `superficie` té valors inconsistents a la font i no es mostra a la
interfície. Vegeu `docs/arquitectura.md`.

## On va cada cosa

- **Feina oberta** → issues del repositori.
- **Què s'ha fet** → `git log`.
- **Per què es va decidir** → `docs/decisions.md`, una entrada per decisió.
- **Com funciona** → aquest fitxer i `docs/arquitectura.md`.

## Adquisició i operació

El motor de recopilació (ingesta de portals, OCR, cua de municipis, índex d'URLs,
runners i workflows d'ingesta) viu al repositori privat
**`tparramon/municipia-cat-ops`**. Aquí només hi ha el que cal per servir i
construir el producte; si una tasca és "aconseguir o processar dades", el codi
va allà i les dades que en surten es comitegen aquí.

## Propietat

Repositori públic `tparramon/municipia-cat`. L'operació i el desplegament viuen
al repositori privat `tparramon/municipia-cat-ops`.
