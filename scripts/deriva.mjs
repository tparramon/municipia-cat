// Regenera tots els derivats, en l'ordre que demanen les dependències i amb el
// que es pot fer alhora, fet alhora.
//
//   onada 1   indexa      arbre de la web des de `dades/` (+ estadístiques)
//             publica     catàleg i text pla a `web/public/`
//   onada 2   cerca       índex invertit de cada municipi
//             cerca:global  índex invertit de tot el corpus
//
// Les dues de la segona onada només necessiten la sortida de `publica`, i
// `indexa` no toca res de `publica`. En sèrie el desplegament pagava la suma;
// així paga el més lent de cada onada. A un runner de 4 nuclis les dues de la
// segona onada van una per procés, que és el que volen: tokenitzar text és CPU.
//
// Els temps es diuen al final perquè, quan el desplegament torni a créixer, es
// vegi quin pas ha estat.

import { spawn } from 'node:child_process'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const ONADES = [
  [
    { nom: 'indexa', fitxer: 'scripts/indexa-web.mjs' },
    { nom: 'publica', fitxer: 'scripts/publica-text.mjs' },
  ],
  [
    { nom: 'cerca', fitxer: 'scripts/indexa-cerca.mjs' },
    // El manifest amb tots els documents del corpus no hi cap a la mida per
    // defecte del heap de Node.
    { nom: 'cerca:global', fitxer: 'scripts/indexa-cerca-global.mjs', args: ['--max-old-space-size=8192'] },
  ],
]

function executa(pas) {
  return new Promise((completa, falla) => {
    const inici = performance.now()
    const fill = spawn(process.execPath, [...(pas.args ?? []), resolve(ARREL, pas.fitxer)], {
      cwd: ARREL,
      stdio: ['ignore', 'inherit', 'inherit'],
    })
    fill.on('error', falla)
    fill.on('exit', (codi, senyal) => {
      const segons = (performance.now() - inici) / 1000
      if (codi === 0) completa({ nom: pas.nom, segons })
      else falla(new Error(`${pas.nom} ha fallat (${senyal ?? `codi ${codi}`})`))
    })
  })
}

const temps = []
for (const [i, onada] of ONADES.entries()) {
  const inici = performance.now()
  console.log(`\n— Onada ${i + 1}: ${onada.map((p) => p.nom).join(' + ')}`)
  try {
    temps.push(...(await Promise.all(onada.map(executa))))
  } catch (error) {
    // Si una passa falla, l'altra no té sentit i no s'ha de quedar corrent.
    console.error(`\n${error.message}`)
    process.exit(1)
  }
  console.log(`  (${((performance.now() - inici) / 1000).toFixed(1)} s l'onada)`)
}

console.log('\nDerivats regenerats:')
for (const { nom, segons } of temps) console.log(`  ${nom.padEnd(14)} ${segons.toFixed(1)} s`)
console.log(`  ${'(total)'.padEnd(14)} ${temps.reduce((n, t) => Math.max(n, t.segons), 0).toFixed(1)} s de camí crític`)
