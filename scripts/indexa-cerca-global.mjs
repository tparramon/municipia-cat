// Índex de cerca de TOT el corpus, en un sol índex invertit.
//
// `indexa-cerca.mjs` genera un índex per municipi. Això va bé per cercar dins
// d'un municipi, però no permet buscar a tot el directori alhora, que és el que
// vol fer la majoria de la gent (i els agents). Aquí es fon tot en un sol
// índex, retallat en porcions per les dues primeres lletres del terme, perquè
// el navegador només baixi el tros que necessita per a la consulta.
//
// Sortida (a `web/public/text/tothom/`):
//
//   index.json    municipis + tots els documents + la llista de porcions
//   <xx>.json     { termes: { paraula: postings } }  (postings = índexs del
//                 manifest, delta-codificats i en base64 com a la resta)
//
// Els fitxers són generats: no es versionen (`web/public/text/` és al
// .gitignore) i es reconstrueixen a cada desplegament.

import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const TEXT = resolve(ARREL, 'web/public/text')
const SORTIDA = resolve(TEXT, 'tothom')

export function normalitza(text) {
  return String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

const PARAULES = /[\p{L}\p{N}]+/gu

// Mateixa llista que `BUITS` de `indexa-cerca.mjs` i de `web/src/lib/cerca.js`.
const BUITS = new Set(
  'a al als el els la les un una uns unes de del dels de les i o u en amb per pel pels pera que què com quan on no si es és son són ser estat esta està han ha he hem havia seu seva seus seves seu this the of and to in'.split(
    /\s+/
  )
)

// Una porció per les dues primeres lletres: «jo» per a «josep», «josefina»…
// Els termes curts (números) van a la porció del seu prefix igualment.
function porcio(terme) {
  const net = terme.replace(/[^a-z0-9]/g, '')
  return net.slice(0, 2).padEnd(2, '_')
}

function varints(numeros) {
  const bytes = []
  let anterior = 0
  for (const n of numeros) {
    let delta = n - anterior
    anterior = n
    while (delta >= 0x80) {
      bytes.push((delta & 0x7f) | 0x80)
      delta >>>= 7
    }
    bytes.push(delta)
  }
  return Buffer.from(bytes).toString('base64')
}

const municipis = JSON.parse(await readFile(resolve(TEXT, 'index.json'), 'utf8'))

// Manifest: cada document té un número global. El municipi també va indexat
// perquè el client pugui dir de quin poble és cada resultat sense baixar-se res
// més.
const docs = []
const postings = new Map() // terme -> number[] (creixent)
let saltats = 0

for (const municipi of municipis.municipis) {
  const cami = resolve(TEXT, municipi.ine, 'index.json')
  if (!existsSync(cami)) continue
  const cataleg = JSON.parse(await readFile(cami, 'utf8'))
  for (const doc of cataleg.documents) {
    if (!doc.ruta) continue
    const camiText = resolve(ARREL, doc.ruta)
    if (!existsSync(camiText)) {
      saltats += 1
      continue
    }
    const index = docs.length
    docs.push({
      m: municipi.ine,
      n: municipi.nom,
      i: doc.id,
      t: doc.titol ?? doc.id,
      d: doc.data ?? null,
      k: doc.classe ?? null,
    })
    let text
    try {
      text = await readFile(camiText, 'utf8')
    } catch {
      saltats += 1
      continue
    }
    const vistes = new Set()
    for (const paraula of normalitza(text).match(PARAULES) ?? []) {
      if (paraula.length < 3 && !/^\d+$/.test(paraula)) continue
      if (BUITS.has(paraula)) continue
      if (vistes.has(paraula)) continue
      vistes.add(paraula)
      const llista = postings.get(paraula)
      if (llista) llista.push(index)
      else postings.set(paraula, [index])
    }
  }
}

// Les porcions es desen en paral·lel, però amb un topall: obrir 600 fitxers
// alhora en un directori de xarxa és pitjor que fer-ho de deu en deu.
await mkdir(SORTIDA, { recursive: true })

const perPorcio = new Map()
for (const terme of postings.keys()) {
  const p = porcio(terme)
  const llista = perPorcio.get(p)
  if (llista) llista.push(terme)
  else perPorcio.set(p, [terme])
}

const porcions = [...perPorcio.keys()].sort()
let bytes = 0
let termes = 0

for (let i = 0; i < porcions.length; i += 10) {
  const lot = porcions.slice(i, i + 10)
  await Promise.all(
    lot.map(async (p) => {
      const termesPorcio = {}
      for (const terme of perPorcio.get(p).sort()) {
        termesPorcio[terme] = varints(postings.get(terme))
        termes += 1
      }
      const json = `${JSON.stringify({ termes: termesPorcio })}\n`
      bytes += Buffer.byteLength(json)
      await writeFile(join(SORTIDA, `${p}.json`), json, 'utf8')
    })
  )
}

const manifest = {
  generat: new Date().toISOString().slice(0, 10),
  municipis: municipis.municipis.length,
  documents: docs.length,
  porcions,
  docs,
}
const jsonManifest = `${JSON.stringify(manifest)}\n`
await writeFile(join(SORTIDA, 'index.json'), jsonManifest, 'utf8')

console.log(
  `Cerca global: ${docs.length} documents, ${termes} termes, ${porcions.length} porcions, ` +
    `${(bytes / 1e6).toFixed(1)} MB de termes + ${(Buffer.byteLength(jsonManifest) / 1e6).toFixed(1)} MB de manifest`
)
if (saltats) console.log(`  (${saltats} documents sense fitxer de text, fora de l'índex)`)
