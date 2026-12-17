// Mètriques de cada municipi: quants documents publica i cada any.
//
// Escriu `web/public/dades/<slug>/metriques.json`, al costat de l'`index.json`
// que deixa `indexa-web`. La fitxa del municipi el demana amb `fetch` i en pinta
// la secció «Quan publica»; si el fitxer no hi és, la secció no es pinta i no
// passa res.
//
// Per què una passa global i una de fina:
//
//   · aquesta és la **global**: els 947 de cop, al desplegament, ~1 s
//   · `municipia-cat-ops/scripts/metriques-municipi.mjs` és la **fina**: un
//     municipi sol, desencadenada pel canvi de les seves dades a la ingesta
//
// Les dues fan servir el mateix càlcul (`scripts/lib/cronologia.mjs`) perquè un
// dia la portada i la fitxa no diguin coses diferents.
//
//   node scripts/metriques.mjs            # els 947
//   node scripts/metriques.mjs --compta   # només quant triga, sense escriure

import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { carregaContext, metriques, slug } from './lib/cronologia.mjs'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DADES = process.env.MUNICIPIA_CAT ? join(process.env.MUNICIPIA_CAT, 'dades') : join(ARREL, 'dades')
const DESTI = process.env.MUNICIPIA_WEB_DADES ?? join(ARREL, 'web', 'public', 'dades')
const NOMES_COMPTA = process.argv.includes('--compta')

const inici = performance.now()
const ctx = carregaContext(DADES)
let escrites = 0

for (const m of ctx.municipis) {
  const d = metriques(ctx, m)
  if (NOMES_COMPTA) continue
  const cartera = join(DESTI, slug(m.nom))
  mkdirSync(cartera, { recursive: true })
  writeFileSync(join(cartera, 'metriques.json'), JSON.stringify(d) + '\n')
  escrites += 1
}

const segons = (performance.now() - inici) / 1000
console.log(
  `metriques: ${escrites} municipis${NOMES_COMPTA ? ' (sense escriure)' : ` a ${DESTI}`} · ${segons.toFixed(2)} s`,
)
