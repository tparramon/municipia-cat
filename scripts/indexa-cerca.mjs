// Índex de cerca del corpus en text pla.
//
// Per a cada municipi genera `web/public/text/<ine>/cerca.json`, un índex
// invertit a nivell de document: terme normalitzat -> documents on apareix.
// Els textos es llegeixen de `dades/` (la `ruta` de cada entrada del catàleg):
// els `.md` no es copien al desplegament. Els documents es guarden com a
// números (posició dins del catàleg) i les llistes van delta-codificades i en
// base64 perquè el fitxer baixi lleuger.
//
// **Incremental (issue #63).** Cada `cerca.json` porta la `clau` de la llista de
// documents i de l'empremta de cada text (`lib/cerca-clau.mjs`). Si el fitxer
// de la passada anterior (restaurat de la cau al workflow) té la mateixa clau,
// no es torna a tokenitzar: una passada amb 200 municipis canviats deixa els
// altres 747 tal qual. La primera passada en fred o un canvi del tokenitzador
// refan tot.
//
// **En paral·lel de debò.** Tokenitzar és CPU síncrona; cada fil és un
// `worker_threads` (vegeu `lib/cerca-treballador.mjs`). `PARALLEL` decideix
// quants fils, amb un valor per defecte que no es menja tota la màquina.
//
//   node scripts/indexa-cerca.mjs            # incremental si hi ha cerca.json
//   FORCA=1 node scripts/indexa-cerca.mjs    # refà-ho tot encara que la clau encaixi

import { readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { availableParallelism } from 'node:os'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Worker } from 'node:worker_threads'
import { clauCerca } from './lib/cerca-clau.mjs'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const TEXT = resolve(ARREL, 'web/public/text')
const TREBALLADOR = new URL('./lib/cerca-treballador.mjs', import.meta.url)
const FORCA = Boolean(process.env.FORCA)

const PARALLEL = Math.max(
  1,
  Number(
    process.env.PARALLEL ??
      Math.min(4, Math.max(1, availableParallelism() - 1))
  )
)

const municipis = JSON.parse(await readFile(resolve(TEXT, 'index.json'), 'utf8'))

// Els documents compartits (plans territorials i directors que afecten centenars
// de municipis) no entren a l'índex de cada municipi: el mateix text de 400
// planes pesaria 400 vegades i el navegador es baixaria un fitxer de desenes de
// MB per cercar-hi exactament el mateix. Es troben per la cerca global, i el text
// s'obre igual des de la fitxa del municipi.
const compartit = (d) => String(d.ruta ?? '').includes('/_compartits/')

async function llegeixIndexPrevi(ine) {
  const cami = resolve(TEXT, ine, 'cerca.json')
  if (!existsSync(cami)) return null
  try {
    return JSON.parse(await readFile(cami, 'utf8'))
  } catch {
    return null
  }
}

const resultats = new Array(municipis.municipis.length)
const pendents = []
let reutilitzats = 0

for (const [i, municipi] of municipis.municipis.entries()) {
  const cataleg = JSON.parse(await readFile(resolve(TEXT, municipi.ine, 'index.json'), 'utf8'))
  const documents = cataleg.documents.filter((d) => d.estat !== 'no-publicada' && !compartit(d))
  const clau = clauCerca(documents)

  const previ = FORCA ? null : await llegeixIndexPrevi(municipi.ine)
  if (previ?.clau === clau && Array.isArray(previ.documents) && previ.termes) {
    reutilitzats += 1
    resultats[i] = {
      nom: municipi.nom,
      ine: municipi.ine,
      termes: Object.keys(previ.termes).length,
      documents: previ.documents.length,
      bytes: 0,
      reutilitzat: true,
    }
    continue
  }

  pendents.push({
    posicio: i,
    tasca: {
      arrel: ARREL,
      text: TEXT,
      municipi: { ine: municipi.ine, nom: municipi.nom },
      documents: documents.map((d) => ({
        id: d.id,
        titol: d.titol ?? null,
        data: d.data ?? null,
        fitxer: d.fitxer,
        ruta: d.ruta ?? null,
        empremta: d.empremta ?? null,
        estat: d.estat ?? null,
      })),
      clau,
    },
  })
}

// Pool de treballadors: cada un agafa la següent tasca quan acaba. El resultat
// es desa a la seva posició per poder-ho explicar en l'ordre de sempre.
async function executaPendents() {
  if (!pendents.length) return
  let fetes = 0
  let indexCua = 0

  await new Promise((completa, falla) => {
    const treballadors = []
    let acabats = 0
    let aturat = false

    function envia(worker) {
      if (indexCua >= pendents.length) return false
      const item = pendents[indexCua]
      indexCua += 1
      worker.posicio = item.posicio
      worker.postMessage(item.tasca)
      return true
    }

    function atura(error) {
      if (aturat) return
      aturat = true
      for (const w of treballadors) w.terminate()
      if (error) falla(error)
    }

    function acaba(worker) {
      acabats += 1
      worker.terminate()
      if (acabats === treballadors.length) completa()
    }

    for (let n = 0; n < Math.min(PARALLEL, pendents.length); n += 1) {
      const worker = new Worker(TREBALLADOR)
      treballadors.push(worker)
      worker.on('message', (resposta) => {
        if (aturat) return
        if (!resposta.ok) {
          atura(new Error(`cerca: ${resposta.error}`))
          return
        }
        resultats[worker.posicio] = resposta.resultat
        fetes += 1
        if (fetes % 50 === 0 || fetes === pendents.length) {
          console.log(`  cerca: ${fetes}/${pendents.length} municipis refets`)
        }
        if (!envia(worker)) acaba(worker)
      })
      worker.on('error', (error) => atura(error))
      if (!envia(worker)) acaba(worker)
    }
  })
}

await executaPendents()

let totalTermes = 0
let totalBytes = 0
let refets = 0
for (const r of resultats) {
  if (!r) continue
  totalTermes += r.termes
  totalBytes += r.bytes
  if (!r.reutilitzat) refets += 1
  console.log(
    `${r.nom} (${r.ine}): ${r.termes} termes, ` +
      `${r.documents} documents, ${(r.bytes / 1e6).toFixed(1)} MB` +
      (r.reutilitzat ? ' (reaprofitat)' : '')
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

console.log(
  `Cerca: ${totalTermes} termes, ${(totalBytes / 1e6).toFixed(1)} MB en total ` +
    `(${refets} refets, ${reutilitzats} reaprofitats de la cau).`
)
