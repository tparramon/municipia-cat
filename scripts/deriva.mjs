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
    // L'índex global va per porcions (vegeu el capçal del script): la memòria
    // depèn de la pila de termes més gran, no del corpus. Amb 6 GB hi ha marge
    // de sobres; abans, amb tot el corpus en un sol `Map`, 8 GB no hi cabien.
    // `--expose-gc` és pel recollit explícit entre piles: sense, el heap pujava
    // ~10 MB per pila i amb 43.000 piles s'hi acostava igualment (amb el
    // recollit, el pic es queda a 1,7 GB amb 197.000 documents).
    {
      nom: 'cerca:global',
      fitxer: 'scripts/indexa-cerca-global.mjs',
      args: ['--max-old-space-size=6144', '--expose-gc'],
    },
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
