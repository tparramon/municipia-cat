// Mètriques de cada municipi: quants documents publica i cada any.
//
// Afegeix el camp `metriques` a `web/public/dades/<slug>/index.json`, el fitxer
// que deixa `indexa-web` i que la fitxa del municipi ja demana. No s'escriu un
// fitxer a part: amb un `metriques.json` per municipi el desplegament passava de
// 19.000 fitxers i Cloudflare Pages en topa a 20.000 (run 50503543752). Si un
// municipi no té `index.json` (cap document), no hi ha fitxa on pintar-ho i no
// s'escriu res.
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

import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { carregaContext, metriques, slug } from './lib/cronologia.mjs'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DADES = process.env.MUNICIPIA_CAT ? join(process.env.MUNICIPIA_CAT, 'dades') : join(ARREL, 'dades')
const DESTI = process.env.MUNICIPIA_WEB_DADES ?? join(ARREL, 'web', 'public', 'dades')
const NOMES_COMPTA = process.argv.includes('--compta')

// La carpeta de cada municipi a `web/public/dades/` la decideix `indexa-web`
// (és la de `dades/`, no el nom passat per `slug()`). Si no s'hi escriu al
// mateix lloc, la fitxa demana un fitxer que no existeix i la SPA respon amb
// l'HTML de la portada.
const MAPA = join(DESTI, 'index.json')
const carpetes = existsSync(MAPA) ? JSON.parse(readFileSync(MAPA, 'utf8')) : {}

const inici = performance.now()
const ctx = carregaContext(DADES)
let escrites = 0

for (const m of ctx.municipis) {
  if (carpetes[m.ine]) m.carpeta = carpetes[m.ine]
  const d = metriques(ctx, m)
  if (NOMES_COMPTA) continue
  const index = join(DESTI, m.carpeta ?? slug(m.nom), 'index.json')
  if (!existsSync(index)) continue
  const dades = JSON.parse(readFileSync(index, 'utf8'))
  dades.metriques = d
  writeFileSync(index, JSON.stringify(dades) + '\n')
  escrites += 1
}

const segons = (performance.now() - inici) / 1000
console.log(
  `metriques: ${escrites} municipis${NOMES_COMPTA ? ' (sense escriure)' : ` a ${DESTI}`} · ${segons.toFixed(2)} s`,
)
