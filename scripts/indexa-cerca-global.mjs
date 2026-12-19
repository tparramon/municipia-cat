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
//   index.json       municipis, la llista de porcions i on és cada una
//                    (`paquets`: porció -> [paquet, inici, llargada])
//   paquet-<n>.bin   porcions comprimides amb gzip, una darrere l'altra. Cada
//                    porció és `{ termes: { paraula: postings } }` (postings =
//                    índexs del manifest, delta-codificats i en base64 com a la
//                    resta) i el navegador en baixa només el tros amb `Range`.
//   docs-<n>.json    blocs de 10.000 documents del manifest
//
// **Per què paquets i no un fitxer per porció.** Cloudflare Pages accepta
// 20.000 fitxers per desplegament i les porcions ja eren 4.960 i en sumaven
// ~1.600 al dia: el desplegament es va aturar a la guarda de 19.000 (issue
// #60). Amb paquets de 8 MiB són un centenar de fitxers. Van comprimits per
// nosaltres i amb extensió `.bin` (`application/octet-stream`) perquè
// Cloudflare només respon `206` a un `Range` quan no comprimeix el fitxer ell
// mateix: amb JSON (Brotli) torna el fitxer sencer amb un `200`.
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
//      segons les quatre primeres lletres (`cons`, `cont`, `1234`...), en
//      l'ordre dels documents. Com que els índexs es van escrivint quan es llegeixen,
//      cada pila ja surt ordenada i no cal ordenar res. Els buffers en memòria
//      tenen un topall global: quan s'arriba, es buida la pila més gran.
//   2. Cada pila es processa tota sola: es llegeix línia a línia (sense
//      carregar el fitxer sencer), s'agrupa per terme, es codifica i s'escriu
//      com una o més porcions. El pitjor cas és la pila més gran, no el corpus.
//
// Amb claus de dues lletres la pila més gran (`co`) feia 225 MB i la seva
// agrupació tornava a menjar-se el heap del CI (5,3 GB i fora). Amb tres
// lletres va baixar a 119 MB (`con`), i encara era massa per a un runner que
// comparteix memòria amb l'altra passa de la segona onada: amb quatre lletres
// la més gran fa uns 15 MB i cap agrupació no passa dels 4 MB d'una porció.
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

import { appendFileSync, closeSync, existsSync, mkdirSync, openSync, readdirSync, readFileSync, readSync, statSync, unlinkSync } from 'node:fs'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { StringDecoder } from 'node:string_decoder'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parellesDe, termesDe, varints } from './lib/termes.mjs'
import { empaquetador } from './lib/porcions.mjs'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
// `TEXT` es pot canviar per provar l'índex sobre una còpia sense tocar el
// desplegament (els textos es continuen llegint de l'arrel del repositori).
const TEXT = resolve(process.env.MUNICIPIA_TEXT ?? resolve(ARREL, 'web/public/text'))
const SORTIDA = resolve(process.env.MUNICIPIA_TOTHOM ?? resolve(TEXT, 'tothom'))
const MEMORIA = Boolean(process.env.MUNICIPIA_MEMORIA)
const gc = globalThis.gc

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

// Un terme -> quatre lletres. S'acumulen en memòria i es buiden a disc per blocs:
// obrir i tancar un fitxer per terme serien 20 milions de crides.
//
// `BUFFER_MAX_TOTAL` és el que evita que la suma de buffers faci créixer el
// heap amb el corpus: amb 17.576 piles possibles, nodes de 512 KB cadascuna
// serien 9 GB. Quan se supera el topall es buida la pila més gran.
const LLARGADA_PILA = 4
const BUFFER_MAX_PILA = 512 * 1024
const BUFFER_MAX_TOTAL = 64 * 1024 * 1024
const piles = new Map() // clau -> { trossos: string[], bytes: number }
let bytesEnMemoria = 0
let linies = 0

function encua(terme, index) {
  const clau = clauDe(terme, LLARGADA_PILA)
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
  bytesEnMemoria += linia.length
  linies += 1
  if (pila.bytes >= BUFFER_MAX_PILA) buida(clau, pila)
  else if (bytesEnMemoria >= BUFFER_MAX_TOTAL) buidaTotes()
}

function buida(clau, pila) {
  if (!pila.trossos.length) return
  appendFileSync(join(PILES, `${clau}.txt`), pila.trossos.join(''))
  bytesEnMemoria -= pila.bytes
  pila.trossos.length = 0
  pila.bytes = 0
}

// Quan el topall global se supera es buiden TOTES les piles amb dades, no
// només la més gran: buscar la més gran a cada volta és un recorregut de les
// 100.000 piles i això sol allargava la primera passada mitja hora. Buidar-ho
// tot és el mateix treball repartit en 56 voltes en lloc de 12.000.
function buidaTotes() {
  for (const [clau, pila] of piles) buida(clau, pila)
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
    if (docs.length % 25000 === 0) console.log(`  ${docs.length} documents llegits`)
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
const fitxersPila = readdirSync(PILES).sort()
console.log(`  ${linies} termes en ${fitxersPila.length} piles`)
if (MEMORIA) {
  const mb = (n) => (n / 1048576).toFixed(0)
  const mides = fitxersPila.map((f) => [f, statSync(join(PILES, f)).size]).sort((a, b) => b[1] - a[1])
  console.log(`  memòria: ${mb(process.memoryUsage().heapUsed)} MB · piles: ${mb(mides.reduce((n, [, t]) => n + t, 0))} MB`)
  console.log(`  més grans: ${mides.slice(0, 5).map(([f, t]) => `${f} ${mb(t)} MB`).join(', ')}`)
}

// --- Passada 2: cada pila, un índex ----------------------------------------

await mkdir(SORTIDA, { recursive: true })
// Fora el que hi hagi d'abans: les porcions soltes del format 1 (una cau vella
// les pot haver restaurat) comptarien per al límit de fitxers de Pages.
for (const f of readdirSync(SORTIDA)) unlinkSync(join(SORTIDA, f))

const paquet = empaquetador(SORTIDA)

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
// A partir d'aquí es força un recollit entre lots (vegeu `desem`).
const PIC_GC = 1200 * 1024 * 1024
const PROFUNDITAT_MAX = 6

// Quant es pot carregar de cop per decidir les porcions. No és el topall d'una
// porció: això és només memòria. Amb 24 MB de text de piles n'hi ha prou per
// omplir unes quantes porcions de 4 MB, i un lot així són uns 400 MB de heap.
// Com més gran el lot, menys porcions (menys fitxers al desplegament i menys
// peticions al navegador): el nombre de porcions el decideix la mida ja
// codificada, no aquest topall.
const TOPALL_GRUP = 24 * 1024 * 1024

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
function midaGrup(codificats, termes) {
  let n = 14 // {"termes":{}} i el salt de línia
  for (const terme of termes) {
    n += Buffer.byteLength(JSON.stringify(terme)) + 2 + codificats.get(terme).length + 1
  }
  return n
}

// Un sol buffer per a totes les piles: amb una clau de quatre lletres hi ha més
// de cent mil piles i reservar-ne un d'un mega per a cada una és brossa a dojo.
const LLECTOR = Buffer.allocUnsafe(1 << 20)

// Llegeix un fitxer de pila línia a línia. `readFileSync` + `split('\n')` d'una
// pila de 60 MB fa un string de 60 MB i milions de strings més, i és el que
// abans es menjava el heap.
function* liniesDe(cami) {
  const fd = openSync(cami, 'r')
  const buffer = LLECTOR
  const descodificador = new StringDecoder('utf8')
  try {
    let resta = ''
    for (;;) {
      const llegits = readSync(fd, buffer, 0, buffer.length, null)
      if (llegits === 0) break
      const text = resta + descodificador.write(buffer.subarray(0, llegits))
      let inici = 0
      let fi = text.indexOf('\n', inici)
      while (fi !== -1) {
        yield text.slice(inici, fi)
        inici = fi + 1
        fi = text.indexOf('\n', inici)
      }
      resta = text.slice(inici)
    }
    const cua = resta + descodificador.end()
    if (cua) yield cua
  } finally {
    closeSync(fd)
  }
}

const porcions = []
let bytes = 0
let termes = 0
let pic = 0

// Agrupa i escriu les porcions d'un conjunt de piles. `clauInicial` és la clau
// de la primera porció (2 lletres si les piles d'un grup van juntes, 3 si va
// sola) i el partir comença una lletra més enllà.
async function desem(camins, clauInicial) {
  // Un terme -> índexs dels documents, en ordre creixent (les piles ja arriben
  // ordenades pel manifest, o sigui que el client pot desfer les deltes).
  const postings = new Map()
  for (const cami of camins) {
    for (const linia of liniesDe(cami)) {
      if (!linia) continue
      const tab = linia.indexOf('\t')
      const index = Number(linia.slice(0, tab))
      const terme = linia.slice(tab + 1)
      const llista = postings.get(terme)
      if (llista) llista.push(index)
      else postings.set(terme, [index])
    }
  }

  if (process.memoryUsage().heapUsed > pic) pic = process.memoryUsage().heapUsed

  // Es codifica sobre el mateix `Map`: una segona estructura amb els postings
  // en base64 duplicava la memòria de cada pila.
  for (const [terme, llista] of postings) postings.set(terme, varints(llista))

  let perPorcio = new Map([[clauInicial, [...postings.keys()]]])
  for (let llargada = clauInicial.length + 1; llargada <= PROFUNDITAT_MAX; llargada += 1) {
    const seguent = new Map()
    let partides = 0
    for (const [clauPorcio, termesPorcio] of perPorcio) {
      if (midaGrup(postings, termesPorcio) <= TOPALL_PORCIO) {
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

  const massa = [...perPorcio].filter(([, t]) => midaGrup(postings, t) > TOPALL_PORCIO)
  if (massa.length > 0) {
    const pitjor = massa.sort((a, b) => midaGrup(postings, b[1]) - midaGrup(postings, a[1]))[0][0]
    console.error(
      `Encara hi ha ${massa.length} porcions de més de ${TOPALL_PORCIO / 1048576} MB ` +
        `(la pitjor, ${pitjor}). Cal apujar PROFUNDITAT_MAX o baixar TOPALL_PORCIO.`
    )
    await rm(PILES, { recursive: true, force: true })
    process.exit(1)
  }

  for (const [clauPorcio, termesPorcio] of perPorcio) {
    const cos = {}
    for (const terme of termesPorcio.sort()) {
      cos[terme] = postings.get(terme)
      termes += 1
    }
    const json = `${JSON.stringify({ termes: cos })}\n`
    bytes += Buffer.byteLength(json)
    paquet.afegeix(clauPorcio, json)
    porcions.push(clauPorcio)
  }

  // Tot el d'aquesta pila ja és a disc: que el recolector ho pugui alliberar
  // abans de començar la següent. Sense això el heap pujava ~10 MB per pila i
  // amb 1.300 piles no arribava ni a la meitat del corpus.
  postings.clear()
  // Només quan el heap passa de `PIC_GC`: un recollit complet costa uns 100 ms
  // amb el manifest viu, i amb ~5.000 lots forçar-lo sempre eren 5-15 minuts
  // de la segona passada.
  if (gc && process.memoryUsage().heapUsed > PIC_GC) gc()
  if (MEMORIA) {
    console.log(`  ${clauInicial}: ${(process.memoryUsage().heapUsed / 1048576).toFixed(0)} MB de heap`)
  }
}

// Les piles es tornen a ajuntar per donar porcions de dues o tres lletres, com
// sempre, però només mentre la suma cap al topall d'una porció. Si no hi cap,
// cada pila va sola i la porció surt de quatre lletres en amunt. Aquesta és la
// decisió que manté el pic de memòria lligat a una pila i no a un grup.
const perPrefix = (llargada) => {
  const per = new Map()
  for (const fitxer of fitxersPila) {
    const clau = fitxer.replace(/\.txt$/, '')
    const cami = join(PILES, fitxer)
    const prefix = clau.slice(0, llargada)
    const llista = per.get(prefix)
    const entradaGrup = { clau, cami, bytes: statSync(cami).size }
    if (llista) llista.push(entradaGrup)
    else per.set(prefix, [entradaGrup])
  }
  return per
}

const sumes = (pilesG) => pilesG.reduce((n, p) => n + p.bytes, 0)
const ordena = ([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)

const deDos = perPrefix(2)
const deTres = perPrefix(3)
let processades = 0

for (const [dos, pilesDos] of [...deDos].sort(ordena)) {
  if (sumes(pilesDos) <= TOPALL_GRUP) {
    await desem(pilesDos.map((p) => p.cami), dos)
    processades += pilesDos.length
    continue
  }
  for (const [tres, pilesTres] of [...deTres].sort(ordena).filter(([tres]) => tres.startsWith(dos))) {
    if (sumes(pilesTres) <= TOPALL_GRUP) {
      await desem(pilesTres.map((p) => p.cami), tres)
      processades += pilesTres.length
    } else {
      for (const pila of pilesTres) {
        await desem([pila.cami], pila.clau)
        processades += 1
      }
    }
  }
}

// Cap pila no es pot quedar sense desar: si passa, l'índex sortiria incomplet i
// el client no trobaria termes que hi són.
if (processades !== fitxersPila.length) {
  console.error(`S'han processat ${processades} piles de ${fitxersPila.length}: n'hi ha que s'han perdut.`)
  await rm(PILES, { recursive: true, force: true })
  process.exit(1)
}

await rm(PILES, { recursive: true, force: true })
const { nombre: nombrePaquets, bytes: bytesComprimits } = paquet.tanca()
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
  // 2: les porcions són dins de `paquet-<n>.bin` (vegeu el capçal). El client
  // encara llegeix el format 1, d'un fitxer per porció, per si es restaura una
  // cau vella.
  format: 2,
  // Va a l'URL dels paquets (`?v=`): `/text/*` es cacheja una hora i un
  // manifest nou amb un paquet vell donaria trossos que no són porcions.
  versio: Date.now().toString(36),
  porcions,
  paquets: paquet.paquets,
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
  `Cerca global: ${docs.length} documents, ${termes} termes, ${porcions.length} porcions ` +
    `en ${nombrePaquets} paquets, ${(bytes / 1e6).toFixed(1)} MB de termes ` +
    `(${(bytesComprimits / 1e6).toFixed(1)} MB comprimits) + ${(bytesManifest / 1e6).toFixed(1)} MB de manifest ` +
    `en ${trossos.length} blocs (el més gran, ${(blocMesGran / 1048576).toFixed(1)} MiB)`
)
if (saltats) console.log(`  (${saltats} documents sense fitxer de text, fora de l'índex)`)
if (MEMORIA) console.log(`  pic de heap: ${(pic / 1048576).toFixed(0)} MB de ${(process.memoryUsage().heapTotal / 1048576).toFixed(0)} MB`)
