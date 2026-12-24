# Dates i activitat dels ajuntaments

Cada document del corpus porta una data, i cada pàgina del portal en declara
una altra. Aquestes són les regles que fan que serveixin per mesurar què fa
cada ajuntament, i no per embellir la cobertura.

## D'on surt cada data

| Camp | Què és | On viu |
|---|---|---|
| `data` d'un document | La data de publicació del document (acta, decret, ordenança, contracte). Surt de la taula del portal, del dataset de l'AOC o del títol del fitxer | `dades/<tipus>/<municipi>/_index.json` |
| `data` d'una pàgina | El peu del portal: `Actualització: dd/mm/aaaa \| Font: …`. Diu quan l'ajuntament (o la plataforma) va tocar aquella secció | `dades/pagina-portal/<municipi>/_index.json` |
| `font_ens` | Qui alimenta la secció: `Propi ens`, `Propi organisme` o una URL (CIDO, presidència, Hisenda, AOC, municat…) | igual |
| `actualitzat` | La data més recent de les pàgines **amb text** | `resum` del municipi |
| `actualitzat_propi` | La data més recent de les pàgines amb text que declara el propi ajuntament | igual |
| `actualitzat_extern` | La data més recent de les pàgines que alimenta una plataforma | igual |

## Les tres regles

1. **Una pàgina en blanc no té data per a nosaltres.** El portal imprimeix el
   peu d'actualització també a les seccions on no hi ha res. Comptar-lo fa que
   un portal abandonat surti «actualitzat avui»: la pàgina d'actes de ple buida
   la refresca cada dia el dataset de la Generalitat. `resum_dates` mira només
   les pàgines amb `estat: extret`.
2. **La data pròpia va separada de l'externa.** Les seccions que s'omplen
   soles des d'un dataset no diuen si l'ajuntament treballa; les que manté ell,
   sí. Per a un rànquing d'activitat mana `actualitzat_propi`.
3. **Les dates dels documents no es retoquen mai.** El que publica un
   ajuntament un any és el que ha publicat: la sèrie anual de documents és
   l'altra meitat del retrat, i no depèn del peu del portal.

## Cobertura (24 de desembre de 2026)

- **944** municipis amb el portal ingerit (de 947; falten Barcelona, Terrassa i
  Puigcerdà).
- **780** tenen alguna pàgina amb text i data; **705** tenen data pròpia i
  **164** no tenen cap data perquè no tenen cap pàgina amb text que digui res:
  el portal els dona buit. No és una fallada d'extracció; és el que hi ha.
- **19.597** seccions amb data, de les quals **7.858** són pròpies.
- Els documents dels tipus (actes, decrets, contractes, ordenances…) porten
  data; les poques entrades sense data són del planejament (RPUC), on la data
  la dona el registre i no sempre hi és.

Any de l'última actualització pròpia (`manteniment.per_any`): 361 municipis el
2026, 77 el 2025, 62 el 2024, 27 el 2023, 32 el 2022, 14 el 2021, 16 el 2020,
21 el 2019, 10 el 2018, 28 el 2017, 56 el 2016 i 1 el 2015. Per franges de
seccions aturades: 138 sense cap secció aturada, 340 fins a una de cinc, 145
entre una de cinc i la meitat, i 157 amb més de la meitat aturades.

## Què vol dir «omplert»

La cobertura compta una secció quan té documents transcrits (`amb-dades`) o
quan la pàgina té text propi de debò (`amb-pagina`). **No** compta quan:

- la pàgina només porta una frase de plantilla, un enllaç a un altre lloc o el
  peu de contacte que el portal repeteix a totes les seccions (decisió 39);
- la pàgina només té una frase o un enllaç, encara que sigui text propi: per
  sota de **25 paraules** és un punter o una resposta d'una línia, no contingut
  transcrit (decisió 50);
- la secció només té una fitxa oficial enllacada que no hem transcrit (les
  ordenances fiscals que només apunten al CIDO): es llista, però no omple res
  (decisió 45).

Amb aquests tres filtres cap municipi passa del **46%** (Hostalric) i la
mitjana dels 944 ingerits és del **22,7%**: el 90% de cobertura que ensenyaven
alguns portals era, en bona part, plantilla, enllaços i frases d'una línia.

## Què pot llegir la gràfica

- `web/public/dades/estadistiques.json`
  - `municipis[]`: `actualitzat`, `actualitzat_propi`,
    `anys_sense_actualitzar`, `anys_sense_actualitzar_propi`,
    `seccions_amb_data`, `seccions_propies_amb_data`, `seccions_antigues`,
    `pct_antigues`, `paraules`.
  - `manteniment.per_any`: quants municipis van tocar el portal per última
    vegada cada any.
  - `manteniment.franges`: repartiment per proporció de seccions parades.
  - `mes_actius` i `menys_actius`: el rànquing, amb un mínim de cinc seccions
    pròpies perquè una sola pàgina no faci un extrem.
- `web/public/dades/resum.json`: el mateix per municipi, sense rànquing.
- `web/public/dades/<slug>/arbre.json` i `families/<id>.json`: `actualitzat` de
  cada secció i `data` de cada document, per fer la sèrie mensual o anual d'un
  ajuntament; `resum.json` en té el resum per municipi.

## Com es regenera

```bash
node scripts/indexa-web.mjs      # llegeix dades/, escriu les dates per secció
node scripts/estadistiques.mjs   # agrega i fa els rànquings
```

A `municipia-cat-ops`, `scripts/repara-data-portal.py` torna a baixar una
pàgina i n'omple la data si el `.md` ja existia sense; `scripts/repara-dates.py`
omple les dates que el títol del document ja diu.
