// Índex de cerca del corpus en text pla.
//
// Per a cada municipi genera `web/public/text/<ine>/cerca.json`, un índex
// invertit a nivell de document: terme normalitzat -> documents on apareix.
// Els textos es llegeixen de `dades/` (la `ruta` de cada entrada del cataleg):
// els `.md` no es copien al desplegament.
// Els documents es guarden com a números (posició dins del catàleg) i les
// llistes van delta-codificades i en base64 perquè el fitxer baixi lleuger.
//
// La cerca és del client: es baixa un sol fitxer (uns quants MB) i no cal cap
// servei. El fragment de text es treu després del mateix `.md` del document,
// quan l'usuari obre el resultat o el vol veure al llistat.

import { readFile, readdir, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const TEXT = resolve(ARREL, 'web/public/text')

// Mateixa normalització que el client (web/src/lib/cerca.js): minúscules,
// sense accents i només lletres i xifres.
export function normalitza(text) {
  return String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

const PARAULES = /[\p{L}\p{N}]+/gu

// Paraules que no aporten res i omplarien l'índex.
const BUITS = new Set(
  'a al als el els la les un una uns unes de del dels de les i o u en amb per pel pels pera que què com quan on no si es és son són ser estat esta està han ha he hem havia seu seva seus seves seu this the of and to in'.split(
    /\s+/
  )
)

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

let totalTermes = 0
let totalBytes = 0

for (const municipi of municipis.municipis) {
  const cataleg = JSON.parse(
    await readFile(resolve(TEXT, municipi.ine, 'index.json'), 'utf8')
  )
  // Els documents compartits (plans territorials i directors que afecten
  // centenars de municipis) no entren a l'índex de cada municipi: el mateix
  // text de 400 planes pesaria 400 vegades i el navegador es baixaria un fitxer
  // de desenes de MB per cercar-hi exactament el mateix. Es troben per la cerca
  // global, i el text s'obre igual des de la fitxa del municipi.
  const compartit = (d) => String(d.ruta ?? '').includes('/_compartits/')
  const documents = cataleg.documents.filter(
    (d) => d.estat !== 'no-publicada' && !compartit(d)
  )
  const postings = new Map()

  for (const [index, doc] of documents.entries()) {
    const cami = doc.ruta ? resolve(ARREL, doc.ruta) : null
    if (!cami || !existsSync(cami)) continue
    const text = await readFile(cami, 'utf8')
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

  const termes = {}
  for (const [paraula, llista] of [...postings].sort((a, b) => a[0].localeCompare(b[0]))) {
    termes[paraula] = varints(llista)
  }

  const sortida = {
    ine: municipi.ine,
    nom: municipi.nom,
    documents: documents.map((d) => ({
      id: d.id,
      titol: d.titol ?? d.id,
      data: d.data ?? null,
      fitxer: d.fitxer,
    })),
    termes,
  }
  const json = `${JSON.stringify(sortida)}\n`
  await writeFile(resolve(TEXT, municipi.ine, 'cerca.json'), json, 'utf8')
  totalTermes += Object.keys(termes).length
  totalBytes += Buffer.byteLength(json)
  console.log(
    `${municipi.nom} (${municipi.ine}): ${Object.keys(termes).length} termes, ` +
      `${documents.length} documents, ${(Buffer.byteLength(json) / 1e6).toFixed(1)} MB`
  )
}

// Un índex petit amb els municipis que tenen cerca, per no haver de provar
// municipi a municipi.
await writeFile(
  resolve(TEXT, 'cerca.json'),
  `${JSON.stringify({
    generat: new Date().toISOString().slice(0, 10),
    municipis: municipis.municipis.map((m) => ({
      ine: m.ine,
      nom: m.nom,
      index: `/text/${m.ine}/cerca.json`,
    })),
  })}\n`,
  'utf8'
)

console.log(`Cerca: ${totalTermes} termes, ${(totalBytes / 1e6).toFixed(1)} MB en total.`)
