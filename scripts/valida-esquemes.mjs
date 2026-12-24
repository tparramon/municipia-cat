// Valida els fitxers de dades contra els esquemes JSON de `cataleg/esquemes/`
// (issue #78).
//
// A la CI es fa només sobre els fitxers canviats a la PR, perquè validar els
// ~30.000 `_index.json` sencers a cada push faria la comprovació lenta i no
// aportaria res quan el canvi és de codi.
//
//   node scripts/valida-esquemes.mjs --canviats
//   node scripts/valida-esquemes.mjs --des origin/main --fins HEAD
//   node scripts/valida-esquemes.mjs dades/plens/vidra/_index.json
//   node scripts/valida-esquemes.mjs --tot
//
// Sortida: una línia per error, codi 1 si n'hi ha cap.

import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import Ajv from 'ajv'
import { parseAllDocuments } from 'yaml'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const ESQUEMES = resolve(ARREL, 'cataleg/esquemes')

const ajv = new Ajv({ allErrors: true, strict: false, allowUnionTypes: true })
ajv.addSchema(JSON.parse(readFileSync(join(ESQUEMES, 'index.schema.json'), 'utf8')))
ajv.addSchema(JSON.parse(readFileSync(join(ESQUEMES, 'municipi.schema.json'), 'utf8')))
ajv.addSchema(JSON.parse(readFileSync(join(ESQUEMES, 'portal.schema.json'), 'utf8')))
const validaIndex = ajv.getSchema('https://municipia.cat/esquemes/index.schema.json')
const validaMunicipi = ajv.getSchema('https://municipia.cat/esquemes/municipi.schema.json')
const validaPortal = ajv.getSchema('https://municipia.cat/esquemes/portal.schema.json')

const args = process.argv.slice(2)
const canviats = args.includes('--canviats')
const tot = args.includes('--tot')
const des = args.includes('--des') ? args[args.indexOf('--des') + 1] : null
const fins = args.includes('--fins') ? args[args.indexOf('--fins') + 1] : 'HEAD'
const explicits = args.filter(
  (a, i) =>
    !a.startsWith('--') &&
    args[i - 1] !== '--des' &&
    args[i - 1] !== '--fins' &&
    args[i - 1] !== '--link' &&
    args[i - 1] !== '--link'
)

function gitDiff() {
  const base = des ?? (process.env.GITHUB_BASE_REF ? `origin/${process.env.GITHUB_BASE_REF}` : 'origin/main')
  // Només `dades/`: és l'únic que valida aquest script. Sense el filtre, el
  // diff de dues puntes d'un clon superficial pot llistar tot el repositori
  // (més de 1 MB de camins) i `execFileSync` peta amb ENOBUFS.
  const llista = (separador) =>
    execFileSync(
      'git',
      ['diff', '--name-only', '--diff-filter=ACMR', `${base}${separador}${fins}`, '--', 'dades'],
      {
        cwd: ARREL,
        encoding: 'utf8',
        maxBuffer: 256 * 1024 * 1024,
      }
    )
      .split('\n')
      .filter(Boolean)
  try {
    return llista('...')
  } catch (error) {
    // A la CI el checkout és superficial (fetch-depth: 1) i pot no haver-hi
    // merge base per al `...`: el diff de dues puntes contra les mateixes
    // arbres funciona igual.
    try {
      return llista('..')
    } catch (error2) {
      console.error(`No s'ha pogut fer el diff contra ${base}: ${error2.message}`)
      process.exit(1)
    }
  }
}

function totsElsFitxers() {
  const llista = []
  const DADES = resolve(ARREL, 'dades')
  for (const tipus of readdirSync(DADES)) {
    const carpeta = join(DADES, tipus)
    if (tipus === 'portals') {
      for (const f of readdirSync(carpeta)) {
        if (f.endsWith('.yaml') && f !== '_esquema.yaml') llista.push(`dades/portals/${f}`)
      }
      continue
    }
    let slugs = []
    try {
      slugs = readdirSync(carpeta)
    } catch {
      continue
    }
    for (const slug of slugs) {
      const base = `dades/${tipus}/${slug}`
      for (const nom of ['_index.json', '_municipi.yaml']) {
        if (existsSync(join(ARREL, base, nom))) llista.push(`${base}/${nom}`)
      }
    }
  }
  return llista
}

function tipusDe(cami) {
  if (/^dades\/portals\/[^/]+\.yaml$/.test(cami) && !cami.endsWith('/_esquema.yaml')) return 'portal'
  if (/^dades\/([^/]+)\/([^/]+)\/_index\.json$/.test(cami) && !cami.includes('/_compartits/')) return 'index'
  if (/^dades\/([^/]+)\/([^/]+)\/_municipi\.yaml$/.test(cami)) return 'municipi'
  return null
}

function validaFitxer(cami) {
  const tipus = tipusDe(cami)
  if (!tipus) return 0
  const ruta = resolve(ARREL, cami)
  if (!existsSync(ruta)) return 0
  let dades
  try {
    if (tipus === 'index') {
      dades = JSON.parse(readFileSync(ruta, 'utf8'))
    } else {
      const docs = parseAllDocuments(readFileSync(ruta, 'utf8'))
      dades = docs.map((d) => d.toJSON()).find((d) => d && Object.keys(d).length)
    }
  } catch (error) {
    console.error(`${cami}: no es pot llegir (${error.message.split('\n')[0]})`)
    return 1
  }
  const valida =
    tipus === 'index' ? validaIndex : tipus === 'municipi' ? validaMunicipi : validaPortal
  if (valida(dades)) return 0
  for (const error of valida.errors ?? []) {
    console.error(`${cami}: ${error.instancePath || '/'} ${error.message}`)
  }
  return 1
}

// `--des`/`--fins` també volen dir «els canviats en aquest rang»: és el que
// fa servir la CI quan la branca base no es diu `origin/main`.
const fitxers = tot ? totsElsFitxers() : canviats || des || fins !== 'HEAD' ? gitDiff() : explicits
if (!fitxers.length) {
  console.log('Cap fitxer de dades a validar.')
  process.exit(0)
}

let errors = 0
let validats = 0
for (const cami of fitxers) {
  if (!tipusDe(cami)) continue
  validats += 1
  errors += validaFitxer(cami)
}
console.log(`${validats} fitxers validats, ${errors} amb errors.`)
process.exit(errors ? 1 : 0)
