# Identitat de MunicipIA

## Concepte

L'arc de mig punt és el **portal**. És el que separa el carrer de la casa de la
vila, i és literalment el que dona nom als portals de transparència. A dins hi va
la senyera, amb el camp groc i les quatre barres vermelles: el lloc és Catalunya
i no calen més paraules per dir-ho.

El símbol és geometria pura, sense imatges ni efectes, perquè ha de funcionar
igual a 16 píxels que a tres metres.

## Paleta

| Nom | Hex | Ús |
|---|---|---|
| Negre MunicipIA | `#14120F` | Arc, text del logotip i fons de l'App |
| Groc senyera | `#FFCD00` | El camp de l'arc |
| Vermell senyera | `#DA121A` | Les quatre barres |
| Crema | `#F7F3EA` | Fons de la web i de les peces socials |
| Blanc | `#FFFFFF` | Versions sobre fons fosc |

El groc i el vermell són els de la senyera. **No s'hi afegeix cap blau**: blau
fosc amb vermell llegeix com a blaugrana, no com a Catalunya. Un arc amb barres
vermelles sobre blanc també es confon amb un escut d'equip. El camp ha de ser
groc i prou.

El vermell no s'ha de fer servir per a text corregut ni per a botons grans. És un
accent, no un color de marca genèric.

## Tipografia

- **Wordmark**: Archivo 800.
- **Títols**: Archivo 700.
- **Text**: Archivo 400.

La web carrega Archivo Variable autoallotjat des de `web/public/fonts/`
(`archivo-latin-wght-normal.woff2` i `archivo-latin-ext-wght-normal.woff2`), amb
`@font-face` a `web/src/styles.css` i un `<link rel="preload">` a
`web/index.html`, així que no depèn de cap CDN ni fa peticions a tercers.

Als fitxers SVG el wordmark és text viu. **Pendent: convertir-lo a corbes** amb
Archivo 800 abans de fer-lo servir en llocs on la tipografia no estigui
instal·lada, com ara impressió o factures.

## Com s'escriu el nom

- Al logotip, sempre en majúscules: **MUNICIPIA**.
- En prosa, **MunicipIA**: la "IA" en majúscules perquè el joc amb la intel·ligència
  artificial es vegi.

## Fitxers

| Fitxer | Què és |
|---|---|
| `simbol/simbol.svg` | Símbol principal, amb dovelles i capitells |
| `simbol/simbol-simplificat.svg` | Sense detall, per a mides molt petites |
| `simbol/simbol-monocrom-negre.svg` | Una sola tinta, per a fons clars |
| `simbol/simbol-monocrom-blanc.svg` | Una sola tinta, per a fons foscos |
| `logotip/logotip-principal.svg` | Símbol + CATALUNYA + MUNICIPIA + lema |
| `logotip/logotip-horitzontal.svg` | Símbol + MUNICIPIA, sense lema |
| `logotip/logotip-vertical.svg` | Símbol a sobre i MUNICIPIA a sota |
| `logotip/logotip-horitzontal-monocrom-negre.svg` | Versió d'una tinta del logotip horitzontal, per a fons clars |
| `logotip/logotip-horitzontal-monocrom-blanc.svg` | Versió d'una tinta del logotip horitzontal, per a fons foscos |
| `icones/app-icon.svg` | Icona d'app: el símbol en crema sobre el negre `#14120F` |
| `icones/maskable.svg` | Icona amb marge de seguretat per a Android |
| `icones/apple-touch-icon.svg` | Icona per a iOS |
| `icones/favicon.svg` | Favicon |
| `icones/favicon.ico` | Favicon per a navegadors antics |
| `social/og-1200x630.svg` | Imatge per compartir en xarxes |

Cada SVG té el seu PNG al costat, a la mida que toca (`app-icon-192/512`,
`apple-touch-icon-180`, `favicon-16/32`, `maskable-512`, `og-1200x630`).

## On s'aplica

Els actius de `identitat/` són la font; `npm run identitat` els copia o els torna
a exportar on toca. Cap superfície de la web porta un logotip dibuixat a mà.

| Lloc | Què hi ha |
|---|---|
| `web/index.html` | `theme-color` `#14120F`, favicon `.ico`/`.svg`, `apple-touch-icon`, `manifest.webmanifest` i `og:image` 1200×630 |
| `web/public/` | Copia dels actius que serveix el navegador (`favicon.ico`, `favicon.svg`, `icon-192/512.png`, `maskable-512.png`, `apple-touch-icon.png`, `og.png`) |
| `web/src/styles.css` | Tokens de color i tipografia (les custom properties que fan servir totes les vistes) |
| `web/src/components/Simbol.vue` | La marca de la capçalera |
| `README.md` | El logotip horitzontal, amb la versió monocroma per a fons fosc |
| `identitat/social/og-1200x630.png` | La imatge que surt quan es comparteix l'enllaç |

## Regles d'ús

**Espai de respecte.** Deixa al voltant del logotip un marge mínim igual al gruix
de l'arc (13 unitats de la graella, un 11% de l'amplada del símbol). Que hi toqui
una vora o un altre text és un error.

**Mides mínimes.** Símbol: 16 px o 8 mm. Logotip horitzontal: 120 px o 30 mm.
Logotip principal: 160 px o 40 mm. Per sota, passa al símbol.

**Fons.** El logotip a color funciona sobre blanc, crema o negre. Sobre una
fotografia, posa-hi abans una superfície sòlida. Si el fons és fosc, la versió
monocroma blanca; si és clar, la monocroma negra o el logotip a color.

## Què no s'ha de fer

- Canviar el nombre de barres. Són quatre, sempre.
- Girar, estirar o deformar el símbol.
- Aplicar-hi ombres, degradats, relleus o contorns.
- Recolorar-lo fora de la paleta.
- Reconstruir l'arc amb una altra forma o amb un caràcter de text.
- Posar-hi el lema en una altra tipografia que no sigui la de marca.

## Regenerar

```bash
npm run identitat
```

Els actius surten de `scripts/genera-identitat.mjs`, que calcula la geometria de
l'arc i exporta els SVG amb `rsvg-convert`. Si canvies una mesura, es regenera
tot i no queda cap fitxer desfasat.
