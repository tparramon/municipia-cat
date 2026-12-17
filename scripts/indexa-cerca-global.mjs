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
//   docs-<n>.json blocs de 10.000 documents del manifest
//
// Els fitxers són generats: no es versionen (`web/public/text/` és al
// .gitignore) i es reconstrueixen a cada desplegament.
//
// **Per què va per porcions i no tot en memòria.** El 16/12/2026 el
// desplegament va morir amb «JavaScript heap out of memory» aquí: amb 190.000
// documents el corpus té ~20 milions de termes diferents (molts són números
// d'expedient i soroll d'OCR que surten una sola vegada). Guardar-los tots en
// un `Map` de terme -> llista d'índexs, i després una segona còpia amb els
// postings codificats, són uns 8 GB i el corpus encara ha de créixer.
//
// Ara es fa en dues passades i la memòria no depèn de la mida del corpus:
//
//   1. Cada document es tokenitza i cada terme s'escriu a una pila temporal
//      segons les dues primeres lletres (`co`, `jo`, `12`...), en l'ordre dels
//      documents. Com que els índexs es van escrivint quan es llegeixen, cada
//      pila ja surt ordenada i no cal ordenar res.
//   2. Cada pila es carrega tota sola, s'agrupa per terme, es codifica i
//      s'escriu com una o més porcions. El pitjor cas és la pila més gran
//      (~5% dels termes), no el corpus sencer.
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

import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parellesDe, termesDe, varints } from './lib/termes.mjs'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
// `TEXT` es pot canviar per provar l'índex sobre una còpia sense tocar el
// desplegament (els textos es continuen llegint de l'arrel del repositori).
const TEXT = resolve(process.env.MUNICIPIA_TEXT ?? resolve(ARREL, 'web/public/text'))
const SORTIDA = resolve(process.env.MUNICIPIA_TOTHOM ?? resolve(TEXT, 'tothom'))

// Una porció per les dues primeres lletres: «jo» per a «josep», «josefina»…
// Els termes curts (números) van a la porció del seu prefix igualment. Les que
// surten massa grans es tornen a partir per la tercera lletra (vegeu més avall).
function clauDe(terme, llargada) {
  const net = terme.replace(/[^a-z0-9]/g, '')
  return net.slice(0, llargada).padEnd(llargada, '_')
}

const municipis = JSON.parse(await readFile(resolve(TEXT, 'index.json'), 'utf8'))

// Les piles temporals viuen fora de `SORTIDA`: tot el que hi ha dins acaba al
// desplegament.
const PILES = join(tmpdir(), `municipia-cerca-${process.pid}`)
mkdirSync(PILES, { recursive: true })

// Manifest: cada document té un número global. El municipi també va indexat
// perquè el client pugui dir de quin poble és cada resultat sense baixar-se res
// més.
const docs = []
let saltats = 0

// --- Passada 1: els termes, a les piles ------------------------------------

// Un terme -> dues lletres. S'acumulen en memòria i es buiden a disc per blocs:
// obrir i tancar un fitxer per terme serien 20 milions de crides.
const BUFFER_MAX = 512 * 1024
const piles = new Map() // clau -> { trossos: string[], bytes: number }
let linies = 0

function encua(terme, index) {
  const clau = clauDe(terme, 2)
  let pila = piles.get(clau)
  if (!pila) {
    pila = { trossos: [], bytes: 0 }
    piles.set(clau, pila)
  }
  // L'índex primer i el terme després: el lector només ha de partir pel
  // tabulador i no ha de desfer escapaments.
  const linia = `${index}\t${terme}\n`
  pila.trossos.push(linia)
  pila.bytes += linia.length
  linies += 1
  if (pila.bytes >= BUFFER_MAX) buida(clau, pila)
}

function buida(clau, pila) {
  if (!pila.trossos.length) return
  appendFileSync(join(PILES, `${clau}.txt`), pila.trossos.join(''))
  pila.trossos.length = 0
  pila.bytes = 0
}

function apunta(index, termes, parelles) {
  for (const terme of termes) encua(terme, index)
  // Les parelles de noms propis («josep·maria») van al mateix índex: són el
  // que permet cercar «josep maria» com una expressió.
  for (const parella of parelles) encua(parella, index)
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

// Els catàlegs es llegeixen tres vegades (una per comptar quins fitxers es
// comparteixen i dues per indexar). No es guarden en un `Map`: són 947 fitxers
// petits i tenir-los tots parsed costa més memòria que rellegir-los.
function* catalegs() {
  for (const municipi of municipis.municipis) {
    const cami = resolve(TEXT, municipi.ine, 'index.json')
    if (!existsSync(cami)) continue
    yield [municipi, JSON.parse(readFileSync(cami, 'utf8'))]
  }
}

const ocurrencies = new Map() // ruta -> quantes vegades surt al corpus
for (const [, cataleg] of catalegs()) {
  for (const doc of cataleg.documents) {
    if (!doc.ruta) continue
    ocurrencies.set(doc.ruta, (ocurrencies.get(doc.ruta) ?? 0) + 1)
  }
}

// Primera passada: els documents amb fitxer propi, en l'ordre de sempre. Un sol
// fitxer, un sol document, així que els índexs ja surten creixents.
for (const [municipi, cataleg] of catalegs()) {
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
      text = readFileSync(camiText, 'utf8')
    } catch {
      saltats += 1
      continue
    }
    apunta(docs.length, termesDe(text), parellesDe(text))
    docs.push(entrada(municipi, doc))
  }
}

// Segona passada: els fitxers compartits, agrupats. Cada bloc ocupa posicions
// consecutives del manifest i es llegeix una vegada.
const blocs = new Map() // ruta -> [{ municipi, doc }]
for (const [municipi, cataleg] of catalegs()) {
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
    const text = readFileSync(camiText, 'utf8')
    termes = termesDe(text)
    parelles = parellesDe(text)
  } catch {
    saltats += ocurrencia.length
    continue
  }
  // Les ocurrències d'un mateix fitxer van seguides: els índexs que s'apunten
  // són creixents i la llista de cada terme continua ben ordenada.
  for (const { municipi, doc } of ocurrencia) {
    apunta(docs.length, termes, parelles)
    docs.push(entrada(municipi, doc))
  }
}

for (const [clau, pila] of piles) buida(clau, pila)
piles.clear()
console.log(`  ${linies} termes en ${readdirSync(PILES).length} piles`)

// --- Passada 2: cada pila, un índex ----------------------------------------

// Les porcions es desen en paral·lel, però amb un topall: obrir 600 fitxers
// alhora en un directori de xarxa és pitjor que fer-ho de deu en deu.
await mkdir(SORTIDA, { recursive: true })

// Una porció per les dues primeres lletres no sempre és prou petita. «co»
// (com, contracte, con...), «re», «pr», «in», «de» i «ca» són el 40% dels
// termes del corpus: amb 126.000 documents `co.json` ja feia 15,5 MB i amb el
// corpus creixent hauria tocat el topall de 25 MiB de Cloudflare Pages, el
// mateix que va tombar el desplegament del 16/12 pel manifest.
//
// Per això les porcions que passen de `TOPALL_PORCIO` es tornen a partir per la
// tercera lletra, i si encara no hi caben, per la quarta (i fins a la sisena).
// El client no ho ha de saber: prova les claus de 2 a 6 lletres contra la llista
// de `porcions` del manifest i es queda la primera que hi és.
const TOPALL_PORCIO = 4 * 1024 * 1024
const PROFUNDITAT_MAX = 6

function agrupa(termes, llargada) {
  const per = new Map()
  for (const terme of termes) {
    const clau = clauDe(terme, llargada)
    const llista = per.get(clau)
    if (llista) llista.push(terme)
    else per.set(clau, [terme])
  }
  return per
}

// Mida aproximada del fitxer d'un grup: les claus, els dos punts, les comes i
// els postings ja codificats.
function midaGrup(termes, codificats) {
  let n = 14 // {"termes":{}} i el salt de línia
  for (const terme of termes) {
    n += Buffer.byteLength(JSON.stringify(terme)) + 2 + codificats.get(terme).length + 1
  }
  return n
}

const porcions = []
let bytes = 0
let termes = 0

for (const fitxer of readdirSync(PILES).sort()) {
  const clau = fitxer.replace(/\.txt$/, '')
  const text = readFileSync(join(PILES, fitxer), 'utf8')

  // Els índexs arriben en ordre de document, o sigui que cada llista ja surt
  // creixent, que és el que el client espera per desfer les deltes.
  const postings = new Map()
  for (const linia of text.split('\n')) {
    if (!linia) continue
    const tab = linia.indexOf('\t')
    const index = Number(linia.slice(0, tab))
    const terme = linia.slice(tab + 1)
    const llista = postings.get(terme)
    if (llista) llista.push(index)
    else postings.set(terme, [index])
  }

  const codificats = new Map()
  for (const [terme, llista] of postings) codificats.set(terme, varints(llista))
  postings.clear()

  let perPorcio = new Map([[clau, [...codificats.keys()]]])
  for (let llargada = 3; llargada <= PROFUNDITAT_MAX; llargada += 1) {
    const seguent = new Map()
    let partides = 0
    for (const [clauPorcio, termesPorcio] of perPorcio) {
      if (midaGrup(termesPorcio, codificats) <= TOPALL_PORCIO) {
        seguent.set(clauPorcio, termesPorcio)
        continue
      }
      partides += 1
      for (const [clauNova, termesNous] of agrupa(termesPorcio, llargada)) {
        seguent.set(clauNova, termesNous)
      }
    }
    perPorcio = seguent
    if (partides > 0) console.log(`  ${partides} porcions partides per la lletra ${llargada}`)
    if (partides === 0) break
  }

  const massa = [...perPorcio].filter(([, t]) => midaGrup(t, codificats) > TOPALL_PORCIO)
  if (massa.length > 0) {
    console.error(
      `Encara hi ha ${massa.length} porcions de més de ${TOPALL_PORCIO / 1048576} MB ` +
        `(la pitjor, ${massa.sort((a, b) => midaGrup(b[1], codificats) - midaGrup(a[1], codificats))[0][0]}). ` +
        `Cal apujar PROFUNDITAT_MAX o baixar TOPALL_PORCIO.`
    )
    await rm(PILES, { recursive: true, force: true })
    process.exit(1)
  }

  for (const [clauPorcio, termesPorcio] of perPorcio) {
    const cos = {}
    for (const terme of termesPorcio.sort()) {
      cos[terme] = codificats.get(terme)
      termes += 1
    }
    const json = `${JSON.stringify({ termes: cos })}\n`
    bytes += Buffer.byteLength(json)
    await writeFile(join(SORTIDA, `${clauPorcio}.json`), json, 'utf8')
    porcions.push(clauPorcio)
  }
}

await rm(PILES, { recursive: true, force: true })
porcions.sort()

// El manifest porta una entrada per document i cada entrada pesa el mateix
// (municipi, títol, data, classe). Amb 170.458 documents feia 26,9 MB i
// Cloudflare Pages no accepta cap fitxer de més de 25 MiB: el desplegament va
// morir amb «Pages only supports files up to 25 MiB in size».
//
// Com que el corpus encara ha de créixer (queden municipis i la segona onada
// d'OCR), no s'hi posa un pedaç: el manifest es parteix en blocs de `PER_BLOC`
// documents i el navegador baixa només els blocs on cauen els documents que han
// coincidit. Dins de cada bloc el codi INE i el nom del municipi van una sola
// vegada en una taula i cada document hi apunta per posició; això estalvia uns
// 37 bytes per document (el 20% del manifest) que es repetien 170.000 vegades.
//
// L'ordre dels documents no canvia: els índexs de les porcions hi continuen
// apuntant i el bloc d'un índex és `Math.floor(i / perBloc)`.
const PER_BLOC = 10000
const trossos = []
for (let i = 0; i < docs.length; i += PER_BLOC) trossos.push(docs.slice(i, i + PER_BLOC))

let bytesManifest = 0
let blocMesGran = 0
for (let i = 0; i < trossos.length; i += 1) {
  const ines = []
  const noms = []
  const posicio = new Map()
  const entrades = trossos[i].map((doc) => {
    let k = posicio.get(doc.m)
    if (k === undefined) {
      k = ines.length
      posicio.set(doc.m, k)
      ines.push(doc.m)
      noms.push(doc.n)
    }
    return [k, doc.i, doc.t, doc.d, doc.k]
  })
  const json = `${JSON.stringify({ ine: ines, noms, docs: entrades })}\n`
  const mida = Buffer.byteLength(json)
  bytesManifest += mida
  if (mida > blocMesGran) blocMesGran = mida
  await writeFile(join(SORTIDA, `docs-${i}.json`), json, 'utf8')
}

const manifest = {
  generat: new Date().toISOString().slice(0, 10),
  municipis: municipis.municipis.length,
  documents: docs.length,
  porcions,
  // El navegador en té prou amb aquests dos números per saber a quin bloc cau
  // cada índex de les porcions.
  perBloc: PER_BLOC,
  blocs: trossos.length,
}
const jsonManifest = `${JSON.stringify(manifest)}\n`
await writeFile(join(SORTIDA, 'index.json'), jsonManifest, 'utf8')

// Cloudflare Pages talla a 25 MiB per fitxer. Si algun dia un bloc s'hi acosta,
// és que `PER_BLOC` ha de baixar.
const TOPALL = 25 * 1024 * 1024
if (blocMesGran > TOPALL) {
  console.error(
    `El bloc més gran fa ${(blocMesGran / 1048576).toFixed(1)} MiB i Cloudflare Pages ` +
      `només accepta 25 MiB per fitxer. Baixa PER_BLOC.`
  )
  process.exit(1)
}

console.log(
  `Cerca global: ${docs.length} documents, ${termes} termes, ${porcions.length} porcions, ` +
    `${(bytes / 1e6).toFixed(1)} MB de termes + ${(bytesManifest / 1e6).toFixed(1)} MB de manifest ` +
    `en ${trossos.length} blocs (el més gran, ${(blocMesGran / 1048576).toFixed(1)} MiB)`
)
if (saltats) console.log(`  (${saltats} documents sense fitxer de text, fora de l'índex)`)
