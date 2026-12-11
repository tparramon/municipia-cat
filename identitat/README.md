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

La web carrega Archivo Variable autoallotjat amb `@fontsource-variable/archivo`, així
que no depèn de cap CDN ni fa peticions a tercers.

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
| `icones/app-icon.svg` | Icona d'app sobre blau |
| `icones/favicon.svg` | Favicon |
| `icones/favicon.ico` | Favicon per a navegadors antics |
| `social/og-1200x630.svg` | Imatge per compartir en xarxes |

Cada SVG té el seu PNG al costat, a la mida que toca.

## Regles d'ús

**Espai de respecte.** Deixa al voltant del logotip un marge mínim igual al gruix
de l'arc (13 unitats de la graella, un 11% de l'amplada del símbol). Que hi toqui
una vora o un altre text és un error.

**Mides mínimes.** Símbol: 16 px o 8 mm. Logotip horitzontal: 120 px o 30 mm.
Logotip principal: 160 px o 40 mm. Per sota, passa al símbol.

**Fons.** El logotip a color funciona sobre blanc, crema o blau. Sobre una
fotografia, posa-hi abans una superfície sòlida.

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
