# MunicipIA — Agent Reference

## Què és

Directori dels 947 municipis de Catalunya i, quan estigui ingerida, la
documentació dels seus portals de transparència en text consultable per persones
i per agents. En català. Sense autenticació.

## Invariants

Tres regles que no es trenquen mai:

1. **Cap document al repositori.** Ni PDFs, ni text extret, ni dumps. Només codi,
   metadades oficials dels municipis i mostres petites revisades sense dades
   personals.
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

`dades/<municipi>/` és la font de veritat dels documents. Es versiona al
repositori perquè cada canvi de transcripció sigui revisable en un diff. La base
de dades i la web són índexs derivats que es poden reconstruir sempre.

```
dades/
  municipis.json              directori dels 947 municipis
  <tipus>/<municipi>/         un tipus de document, un municipi
    _municipi.yaml            ine, nom, comarca, portal
    _index.json               generat; si canvia, es revisa
    documents/                documents generics
    ooff/ i anuncis/          en el cas de les ordenances fiscals
    exercicis/                resums anuals, quan el portal en publica
```

Tipus actuals: `ordenances-fiscals` i `planejament-urbanistic`. Afegir-ne un de
nou vol dir crear la carpeta, importar-hi documents i registrar el nom a
`NOMS_TIPUS` de `scripts/indexa-web.mjs`.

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

### Estats d'una posicio

| Estat | Significat |
|---|---|
| `publicada` | el text complet és un document propi |
| `dins-anunci` | el text complet és dins d'un anunci de modificacio |
| `modificada` | només consta la modificacio; el text base no apareix enlloc |
| `no-publicada` | no hi ha cap rastre; consta on s'ha buscat i quan |

Confondre `modificada` amb `no-publicada` és un error de fons: son coses
diferents i la segona només es pot afirmar després de buscar.

### Resums per exercici

`exercicis/<any>.md` recull el resum anual que publica el portal. Surt del
dataset obert de l'AOC `agn-n-ordenances-fiscals`, filtrat pel codi d'ens, que és
el codi INE amb un sufix. Per tant el mateix sincronitzador val per a qualsevol
municipi de Catalunya:

```bash
npm run exercicis
```

Cada fitxer guarda la data de publicacio, si el portal el marca com a vigent i
l'enllac a la fitxa oficial del CIDO. Aixo es el que fa que l'estructura accepti
el pas del temps.

### Llegibilitat

El text desat és la transcripció fidel, sense retocar. Però el que es publica es
passa per `lib/text.mjs`, que fa dues coses i només dues:

1. Uneix salts de línia tous, quan la línia següent comença en minúscula i
   l'anterior no tanca frase.
2. Reconstrueix les taules que l'extracció va deixar amb punts suspensius.

No canvia cap paraula. Si una taula surt malament, es corregeix al fitxer font,
no al reflow.

Per tornar a derivar els fitxers a partir del recull editorial original:

```bash
npm run importa -- "/ruta/al/recull.md"
```

## Estructura

```
web/        Vue 3 + Vite, directori public
mcp/        servidor MCP stdio (@municipia/mcp)
ingest/     Python, canonada d'ingesta
dades/      municipis.json generat i versionat
supabase/   schema.sql
docs/       arquitectura i cens de plataformes
scripts/    generadors
tests/      tests de node
```

## Comandes

```bash
npm install                 # instal·la web i mcp
npm run dev                 # Vite a http://localhost:5173
npm run build               # build estatic a web/dist
npm test                    # tests de dades i del MCP
npm run dades               # regenera dades/municipis.json
cd ingest && uv run python -m municipia.cli resum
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
- **Per què es va decidir** → `docs/` o un ADR curt si és una decisió gran.
- **Com funciona** → aquest fitxer i `docs/arquitectura.md`.

## Propietat

Repositori públic `tparramon/municipia-cat`. L'operació i el desplegament viuen
al repositori privat `tparramon/municipia-cat-ops`.
