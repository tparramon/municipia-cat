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
//
// Els municipis són independents entre si, així que es poden indexar en paral·lel
// (`PARALLEL`): mentre un llegeix fitxers, l'altre tokenitza. Dins d'un municipi
// l'ordre mana, perquè la posició del document és el número que es desa.

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parellesDe, termesDe, varints } from './lib/termes.mjs'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const TEXT = resolve(ARREL, 'web/public/text')

const PARALLEL = Number(process.env.PARALLEL ?? 4)

const municipis = JSON.parse(await readFile(resolve(TEXT, 'index.json'), 'utf8'))

// Els documents compartits (plans territorials i directors que afecten centenars
// de municipis) no entren a l'índex de cada municipi: el mateix text de 400
// planes pesaria 400 vegades i el navegador es baixaria un fitxer de desenes de
// MB per cercar-hi exactament el mateix. Es troben per la cerca global, i el text
// s'obre igual des de la fitxa del municipi.
const compartit = (d) => String(d.ruta ?? '').includes('/_compartits/')

async function indexaMunicipi(municipi) {
  const cataleg = JSON.parse(await readFile(resolve(TEXT, municipi.ine, 'index.json'), 'utf8'))
  const documents = cataleg.documents.filter((d) => d.estat !== 'no-publicada' && !compartit(d))
  const postings = new Map()

  for (const [index, doc] of documents.entries()) {
    const cami = doc.ruta ? resolve(ARREL, doc.ruta) : null
    if (!cami || !existsSync(cami)) continue
    const text = await readFile(cami, 'utf8')
    // Els termes sols i les parelles de noms propis («josep·maria»): amb les
    // parelles, la cerca pot tractar «josep maria» com una expressió i no com
    // dues paraules independents.
    for (const terme of termesDe(text)) {
      const llista = postings.get(terme)
      if (llista) llista.push(index)
      else postings.set(terme, [index])
    }
    for (const parella of parellesDe(text)) {
      const llista = postings.get(parella)
      if (llista) llista.push(index)
      else postings.set(parella, [index])
    }
  }

  const termes = {}
  for (const paraula of [...postings.keys()].sort((a, b) => a.localeCompare(b))) {
    termes[paraula] = varints(postings.get(paraula))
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
  // Un municipi sense cap document pot no tenir carpeta a `text/`: es crea, i
  // aixi la cerca d'un municipi buit no fa caure tota la resta.
  await mkdir(resolve(TEXT, municipi.ine), { recursive: true })
  await writeFile(resolve(TEXT, municipi.ine, 'cerca.json'), json, 'utf8')
  return {
    nom: municipi.nom,
    ine: municipi.ine,
    termes: Object.keys(termes).length,
    documents: documents.length,
    bytes: Buffer.byteLength(json),
  }
}

// Es fa en tandes de `PARALLEL` per no obrir milers de fitxers alhora, i es
// desa el resultat a la seva posició per poder-ho explicar en l'ordre de sempre.
const resultats = new Array(municipis.municipis.length)
for (let i = 0; i < municipis.municipis.length; i += PARALLEL) {
  const tanda = municipis.municipis.slice(i, i + PARALLEL)
  const fets = await Promise.all(tanda.map((municipi) => indexaMunicipi(municipi)))
  for (const [j, fet] of fets.entries()) resultats[i + j] = fet
}

let totalTermes = 0
let totalBytes = 0
for (const r of resultats) {
  totalTermes += r.termes
  totalBytes += r.bytes
  console.log(
    `${r.nom} (${r.ine}): ${r.termes} termes, ` +
      `${r.documents} documents, ${(r.bytes / 1e6).toFixed(1)} MB`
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
