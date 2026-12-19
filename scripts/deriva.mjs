// Regenera tots els derivats, en l'ordre que demanen les dependències i amb el
// que es pot fer alhora, fet alhora.
//
//   onada 1   indexa      arbre de la web des de `dades/` (+ resum per municipi)
//             publica     catàleg i text pla a `web/public/`
//   onada 2   cerca       índex invertit de cada municipi
//             cerca:global  índex invertit de tot el corpus
//             estadistiques xifres de cobertura de la portada
//
// Dues maneres de llançar-lo:
//
//   npm run deriva:rapid       `indexa`, i després `publica` i `estadistiques`
//                              (uns 80 s). És el que fa el desplegament de
//                              dades: el que ha canviat és `dades/`, no el
//                              corpus sencer, i el que es publica és l'arbre,
//                              els catàlegs i les xifres de cobertura.
//   npm run deriva:metriques   els índexs de cerca, el de cada municipi i el de
//                              tot el corpus (uns 20 min). Va per cron cada 6
//                              hores, que és el que costa memòria i CPU.
//   npm run deriva             tot, com sempre.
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

// Cada mode és una llista d'onades, igual que `ONADES`: el que va a la mateixa
// onada va alhora, i una onada no arrenca fins que l'anterior ha acabat tota.
const MODES = {
  // `estadistiques` llegeix `resum.json`, que el deixa `indexa`: per això va a
  // la segona onada i no a la primera. És una passa de dècimes de segon, i si
  // no hi fos el desplegament ràpid deixaria `estadistiques.json` sense
  // generar i les rutes /dades i /agents de la web petarien en carregar.
  rapid: [['indexa', 'metriques'], ['publica', 'estadistiques']],
  // Els índexs de cerca només necessiten el que ha deixat `publica` a
  // `web/public/text`, o sigui que aquest mode s'ha de llançar amb aquesta
  // sortida ja a lloc (la del desplegament anterior o la d'un `--rapid` abans).
  metriques: [['cerca', 'cerca:global']],
}

const ONADES = [
  [
    { nom: 'indexa', fitxer: 'scripts/indexa-web.mjs' },
    { nom: 'publica', fitxer: 'scripts/publica-text.mjs' },
    // Les mètriques de cada municipi (documents per any, forats, cobertura de
    // data) van amb `indexa` perquè llegeixen el mateix `dades/` i escriuen al
    // mateix directori: `web/public/dades/<slug>/metriques.json`. Cost: ~1 s
    // els 947. La versió fina, un municipi sol quan canvien les seves dades,
    // viu a `municipia-cat-ops/scripts/metriques-municipi.mjs` i fa servir el
    // mateix càlcul (`scripts/lib/cronologia.mjs`).
    { nom: 'metriques', fitxer: 'scripts/metriques.mjs' },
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
    { nom: 'estadistiques', fitxer: 'scripts/estadistiques.mjs' },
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

// `--rapid` i `--metriques` deixen només els passos que toquen.
const modalitat = process.argv.includes('--rapid')
  ? 'rapid'
  : process.argv.includes('--metriques')
    ? 'metriques'
    : null
const perNom = new Map(ONADES.flat().map((pas) => [pas.nom, pas]))
const onades = modalitat
  ? MODES[modalitat].map((onada) => onada.map((nom) => perNom.get(nom)))
  : ONADES

const temps = []
for (const [i, onada] of onades.entries()) {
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
