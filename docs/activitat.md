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

## Cobertura (13 de desembre de 2026)

- **283** municipis amb el portal ingerit.
- **239** tenen alguna pàgina amb text i data; **217** tenen data pròpia.
- **2.113** seccions amb data, de les quals **1.445** són pròpies.
- **44** municipis no tenen cap data perquè no tenen cap pàgina amb text que
  digui res: el portal els dona buit (Cistella, Fontanilles, Gombrèn, Juià,
  Madremanya…). No és una fallada d'extracció; és el que hi ha.
- Els documents dels tipus (actes, decrets, contractes, ordenances…) tenen
  data al **100%** de les 58.194 entrades transcrites. Les 4.300 entrades
  sense data són del planejament (RPUC), on la data la dona el registre i no
  sempre hi és.

Any de l'última actualització pròpia: 80 municipis el 2026, 28 el 2025, 15 el
2024, 10 el 2023 i 84 abans del 2023 (31 encara són al 2016). La corba surt de
`manteniment.per_any` d'`estadistiques.json`.

## Què vol dir «omplert»

La cobertura compta una secció quan té documents transcrits (`amb-dades`) o
quan la pàgina té text propi de debò (`amb-pagina`). **No** compta quan:

- la pàgina només porta una frase de plantilla, un enllaç a un altre lloc o el
  peu de contacte que el portal repeteix a totes les seccions (decisió 39);
- la pàgina només té una frase o un enllaç, encara que sigui text propi: per
  sota de **25 paraules** és un punter o una resposta d'una línia, no contingut
  transcrit (decisió 50). Són 1.487 pàgines de 3.574;
- la secció només té una fitxa oficial enllacada que no hem transcrit (les
  ordenances fiscals que només apunten al CIDO): es llista, però no omple res
  (decisió 45). Són 170 seccions, gairebé totes d'ajuntaments petits.

Amb aquests tres filtres cap municipi passa del **59%** (Sora), la mitjana dels
283 ingerits és del **21,3%** i la mediana del 21%: el 90% de cobertura que
ensenyaven alguns portals era, en bona part, plantilla, enllaços i frases
d'una línia.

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
