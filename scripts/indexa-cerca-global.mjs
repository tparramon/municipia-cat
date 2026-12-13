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
//
// El planejament compartit és el punt delicat: un pla de la Generalitat surt al
// catàleg de centenars de municipis (43.709 ocurrències per a 785 fitxers), i
// llegir-lo i tokenitzar-lo una vegada per municipi era el 84% del temps
// d'aquest script. Aquí cada fitxer es llegeix i es tokenitza UNA vegada i els
// seus termes s'apunten a totes les ocurrències. Perquè les llistes de postings
// continuïn sent creixents (el client les desxifra amb deltes), els documents que
// comparteixen fitxer van seguits al manifest: primer els de fitxer propi, en
// l'ordre de sempre, i després els compartits agrupats per fitxer. L'ordre del
// manifest és intern; el client només el fa servir per numerar els resultats.

import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parellesDe, termesDe, varints } from './lib/termes.mjs'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
// `TEXT` es pot canviar per provar l'índex sobre una còpia sense tocar el
// desplegament (els textos es continuen llegint de l'arrel del repositori).
const TEXT = resolve(process.env.MUNICIPIA_TEXT ?? resolve(ARREL, 'web/public/text'))
const SORTIDA = resolve(process.env.MUNICIPIA_TOTHOM ?? resolve(TEXT, 'tothom'))

// Una porció per les dues primeres lletres: «jo» per a «josep», «josefina»…
// Els termes curts (números) van a la porció del seu prefix igualment.
function porcio(terme) {
  const net = terme.replace(/[^a-z0-9]/g, '')
  return net.slice(0, 2).padEnd(2, '_')
}

const municipis = JSON.parse(await readFile(resolve(TEXT, 'index.json'), 'utf8'))

// Manifest: cada document té un número global. El municipi també va indexat
// perquè el client pugui dir de quin poble és cada resultat sense baixar-se res
// més.
const docs = []
const postings = new Map() // terme -> number[] (creixent)
let saltats = 0

function apunta(index, termes, parelles) {
  for (const terme of termes) {
    const llista = postings.get(terme)
    if (llista) llista.push(index)
    else postings.set(terme, [index])
  }
  // Les parelles de noms propis («josep·maria») van al mateix índex: són el
  // que permet cercar «josep maria» com una expressió.
  for (const parella of parelles) {
    const llista = postings.get(parella)
    if (llista) llista.push(index)
    else postings.set(parella, [index])
  }
}

function entrada(municipi, doc) {
  return {
    m: municipi.ine,
    n: municipi.nom,
    i: doc.id,
    t: doc.titol ?? doc.id,
    d: doc.data ?? null,
    k: doc.classe ?? null,
  }
}

// Els catàlegs es llegeixen una vegada i es guarden: es fan dues passades (una
// per saber quins fitxers es comparteixen i una per indexar) i tornar-los a
// llegir seria baixar el mateix JSON dues vegades.
const catalegs = new Map()
const ocurrencies = new Map() // ruta -> quantes vegades surt al corpus
for (const municipi of municipis.municipis) {
  const cami = resolve(TEXT, municipi.ine, 'index.json')
  if (!existsSync(cami)) continue
  const cataleg = JSON.parse(await readFile(cami, 'utf8'))
  catalegs.set(municipi.ine, cataleg)
  for (const doc of cataleg.documents) {
    if (!doc.ruta) continue
    ocurrencies.set(doc.ruta, (ocurrencies.get(doc.ruta) ?? 0) + 1)
  }
}

// Primera passada: els documents amb fitxer propi, en l'ordre de sempre. Un sol
// fitxer, un sol document, així que els índexs ja surten creixents.
for (const municipi of municipis.municipis) {
  const cataleg = catalegs.get(municipi.ine)
  if (!cataleg) continue
  for (const doc of cataleg.documents) {
    if (!doc.ruta) continue
    if (ocurrencies.get(doc.ruta) > 1) continue
    const camiText = resolve(ARREL, doc.ruta)
    if (!existsSync(camiText)) {
      saltats += 1
      continue
    }
    let text
    try {
      text = await readFile(camiText, 'utf8')
    } catch {
      saltats += 1
      continue
    }
    const index = docs.length
    docs.push(entrada(municipi, doc))
    apunta(index, termesDe(text), parellesDe(text))
  }
}

// Segona passada: els fitxers compartits, agrupats. Cada bloc ocupa posicions
// consecutives del manifest i es llegeix una vegada.
const blocs = new Map() // ruta -> [{ municipi, doc }]
for (const municipi of municipis.municipis) {
  const cataleg = catalegs.get(municipi.ine)
  if (!cataleg) continue
  for (const doc of cataleg.documents) {
    if (!doc.ruta) continue
    if (ocurrencies.get(doc.ruta) === 1) continue
    const bloc = blocs.get(doc.ruta)
    if (bloc) bloc.push({ municipi, doc })
    else blocs.set(doc.ruta, [{ municipi, doc }])
  }
}

for (const [ruta, ocurrencia] of blocs) {
  const camiText = resolve(ARREL, ruta)
  if (!existsSync(camiText)) {
    saltats += ocurrencia.length
    continue
  }
  let termes
  let parelles
  try {
    const text = await readFile(camiText, 'utf8')
    termes = termesDe(text)
    parelles = parellesDe(text)
  } catch {
    saltats += ocurrencia.length
    continue
  }
  // Les ocurrències d'un mateix fitxer van seguides: els índexs que s'apunten
  // són creixents i la llista de cada terme continua ben ordenada.
  for (const { municipi, doc } of ocurrencia) {
    const index = docs.length
    docs.push(entrada(municipi, doc))
    apunta(index, termes, parelles)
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
