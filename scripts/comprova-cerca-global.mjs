// Comprovació de coherència de l'índex global de cerca.
//
// Fa servir la mateixa funció que el navegador (`porcioGlobal`): per a cada
// terme de cada porció mira si el client el trobaria on és. Això caça
// l'error més car possible d'aquest índex, que és que existeixin porcions de
// dues lletres i de tres alhora per al mateix prefix: el client es queda la
// primera que troba al manifest i el terme queda invisible.
//
//   node scripts/comprova-cerca-global.mjs [directori]
//
// Per defecte mira `web/public/text/tothom`. Si algun terme no hi cau, surt
// amb codi 1.
import { readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { porcioGlobal } from '../web/src/lib/cerca.js'
import { llegeixPorcio } from './lib/porcions.mjs'

const ARREL = resolve(process.argv[2] ?? 'web/public/text/tothom')
const manifest = JSON.parse(readFileSync(join(ARREL, 'index.json'), 'utf8'))

let comprovats = 0
const fallats = []
for (const clau of manifest.porcions) {
  const { termes } = llegeixPorcio(ARREL, manifest, clau)
  for (const terme of Object.keys(termes)) {
    const trobada = porcioGlobal(manifest, terme.replace(/^~/, ''))
    if (trobada !== clau) fallats.push([terme, clau, trobada])
    comprovats += 1
  }
}

console.log(
  `${comprovats} termes a ${manifest.porcions.length} porcions, ${fallats.length} incoherències · ` +
    `${manifest.documents} documents en ${manifest.blocs.length} blocs`
)
if (fallats.length > 0) {
  for (const [terme, es, trobada] of fallats.slice(0, 20)) {
    console.error(`  «${terme}» és a ${es} però el client mira ${trobada}`)
  }
  process.exit(1)
}
