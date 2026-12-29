// Converteix `dades/<tipus>/<municipi>/` + el cataleg del portal en el que
// consumeix la web:
//
//   web/public/dades/index.json            mapa ine -> slug dels municipis
//   web/public/dades/<slug>/arbre.json     arbre del portal (families > blocs > seccions),
//                                         resum i metriques, sense documents
//   web/public/dades/<slug>/families/<id>.json   documents de cada familia (6)
//   web/public/dades/<slug>/estat.json     cobertura, frescor, lectura i fonts
//   web/public/dades/<slug>/fonts.json     d'on surt cada document
//   web/public/dades/<slug>/enllacos.json  enllaços trencats (404/410) i edictes retirats
//   web/public/dades/<slug>/novetats.json  i novetats.xml (Atom)
//   web/public/dades/<slug>/taules.json   totes les taules grans del municipi
//                                         (pressupostos, plantilles...), un sol
//                                         fitxer per no passar el topall de
//                                         20.000 fitxers de Cloudflare Pages
//   web/public/dades/resum.json, xifres.json, estadistiques.json, seo.json,
//   novetats-catalunya.json i comarques/*.xml
//
// Agrupar els documents per familia (6 fitxers) i no per seccio (135) es el
// que manté el desplegament per sota del topall de fitxers (decisio 68).
//
// El text dels documents NO es copia aqui: cada document porta la `ruta` del seu
// `.md` a `dades/`, i la web el demana a `/text/<ine>/<id>.md`. Aixi el
// desplegament no creix un fitxer per document (Cloudflare Pages en limita
// 20.000 per desplegament) i el corpus te un unic lloc de veritat.
//
// Els fitxers generats no es comitegen.
//
// Son actius estatics i no pas moduls del bundle: la web els demana amb `fetch`.
// Abans s'importaven (un *chunk* per municipi) i aixo volia dir que cada
// actualitzacio de dades obligava a reconstruir 8.500 moduls amb el `vite
// build`; ara una actualitzacio de dades no toca el codi i el desplegament pot
// publicar els JSON sense compilar res.

import { existsSync, readFileSync } from 'node:fs'
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse as parseYaml } from 'yaml'
import {
  NOMS_TIPUS,
  classificaDocumentRpuc,
  esPlanejamentGeneral,
  tipusDominant,
} from '../web/src/lib/tipus.js'
import {
  anyDePlens,
  dataPlausible,
  estatFrescor,
  minimLegalPlens,
  normalitzaOrgan,
  resumSessions,
  uneixSessions,
  resumDimensions,
} from '../web/src/lib/estat.js'
import {
  SITE,
  arbreDe,
  atomFeed,
  construeixEnllacos,
  construeixEstat,
  construeixFonts,
  construeixLectura,
  construeixNovetats,
  dataDeConvocatoria,
  documentsDeIndex,
  keyDe,
} from './lib/estat-municipi.mjs'
import { posicioAlMapa } from '../web/src/lib/mapa.js'
import { deNom, nomMunicipi as ambArticle } from '../web/src/lib/noms.js'
import { titolNet } from '../web/src/lib/titols.js'
import { carregaCataleg, classifica } from './lib/ooff-classifica.mjs'
import {
  OOFF_SECCIO,
  catalegPublic,
  construeixVistaOoff,
  construeixMatriu,
} from './lib/ooff-vista.mjs'
const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DADES = resolve(ARREL, 'dades')
const CATALEG = resolve(ARREL, 'cataleg/transparencia.json')
const DESTI = resolve(ARREL, 'web/public/dades')
const CATALEG_OOFF = carregaCataleg()
const AVUI = new Date().toISOString().slice(0, 10)

// Directori oficial: població, correu i comarca. És el que fa servir la fitxa
// i el que necessita el mínim legal de plens i les franges de població.
const DIRECTORI = new Map(
  JSON.parse(readFileSync(resolve(DADES, 'municipis.json'), 'utf8')).municipis.map((m) => [
    m.ine,
    m,
  ])
)

// Municipis aparcats a la ingesta: la fitxa ho ha de poder dir sense fer veure
// que no hi ha res.
let INGESTA_ERRORS = {}
try {
  INGESTA_ERRORS = JSON.parse(readFileSync(resolve(DADES, 'ingesta-errors.json'), 'utf8'))
} catch {
  INGESTA_ERRORS = {}
}

// El graf de fonts d'un municipi, si existeix (només 76 dels 947 el tenen).
function llegeixGraf(slug) {
  const cami = resolve(DADES, 'portals', `${slug}.yaml`)
  if (!existsSync(cami)) return null
  try {
    return parseYaml(readFileSync(cami, 'utf8'))
  } catch {
    return null
  }
}

const ES_PAGINA = new Set(['pagina-portal', 'pagina-web', 'pagina-sede'])


// El nom visible d'un tipus surt de NOMS_TIPUS; si no hi es, del nom de la
// seccio del cataleg (no del slug, que no es llegible).
let NOMS_SECCIO = null
function nomDeSeccio(id) {
  if (!id) return null
  if (!NOMS_SECCIO) {
    NOMS_SECCIO = new Map()
    const cataleg = JSON.parse(readFileSync(CATALEG, 'utf8'))
    for (const f of cataleg.familes) {
      for (const b of f.blocs) {
        for (const s of b.seccions) NOMS_SECCIO.set(s.id, s.nom)
      }
    }
  }
  return NOMS_SECCIO.get(id) ?? null
}

// Dins d'una seccio amb dues taules, quina va primer.
const ORDRE_TAULA = { 'dades-generals': 0, 'dades-administracio': 1 }

// Una pagina del portal que nomes te una frase o un enllac no es contingut:
// el mateix llindar que `portal.MIN_PARAULES_PAGINA` a l'ingest. Aqui fa de
// segona guarda, perque la cobertura no pugi per dades que vinguin d'una
// passada antiga o d'un index editat a ma.
const MIN_PARAULES_PAGINA = 25

// El portal de l'AOC no respon al slug de la carpeta (`sant-jaume-de-llierca`,
// que surt del nom) sino al seu propi (`santjaumedellierca`). Els enllacos a la
// font de cada seccio s'han de construir amb el slug del portal o donen 404:
// la pagina existeix, pero en una altra URL. Mana `dades/urls-municipis.json`,
// que es el mateix fitxer que llegeix la ingesta.
const PORTALS = new Map(
  JSON.parse(readFileSync(resolve(DADES, 'urls-municipis.json'), 'utf8')).municipis.map((m) => [
    m.ine,
    m,
  ])
)

function portalDe(ine, slug) {
  const mun = PORTALS.get(ine) ?? {}
  const slugPortal = mun.portal_slug ?? mun.portal?.match(/\/web\/([^/?#]+)/)?.[1] ?? null
  return {
    slug: slugPortal,
    // El portal propi (Barcelona, Terrassa, Puigcerda) no te res a veure amb el
    // de l'AOC: quan hi es, es la seva URL i punt.
    url:
      mun.portal ??
      mun.portal_propi ??
      `https://seu-e.cat/ca/web/${slugPortal ?? slug}/govern-obert-i-transparencia`,
  }
}

const frontmatter = (text) => {
  const bloc = text.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? ''
  const dades = {}
  for (const linia of bloc.split('\n')) {
    const parell = linia.match(/^([a-z_]+):\s*(.*)$/)
    if (parell) dades[parell[1]] = parell[2].replace(/^"|"$/g, '')
  }
  return dades
}

// YAML pla: nomes clau: valor (les nostres _municipi.yaml no tenen res mes).
const yamlPla = (text) => {
  const dades = {}
  for (const linia of text.split('\n')) {
    const parell = linia.match(/^([a-z_]+):\s*(.*)$/)
    if (parell) dades[parell[1]] = parell[2].replace(/^"|"$/g, '')
  }
  return dades
}

const slugDe = (id) => id.split('/').join('--')

async function exercicisDe(origen) {
  const carpeta = resolve(origen, 'exercicis')
  let fitxers = []
  try {
    fitxers = await readdir(carpeta)
  } catch {
    return []
  }
  const llista = []
  for (const fitxer of fitxers.filter((f) => f.endsWith('.md'))) {
    const dades = frontmatter(await readFile(resolve(carpeta, fitxer), 'utf8'))
    llista.push({
      id: String(dades.exercici),
      titol: dades.resum ?? `Ordenances fiscals ${dades.exercici}`,
      estat: 'publicada',
      exercici: Number(dades.exercici),
      any: Number(dades.exercici),
      pagines: null,
      url: dades.cido || null,
      extern: true,
    })
  }
  return llista.sort((a, b) => b.exercici - a.exercici)
}

// Un tipus de `dades/` -> llista de grups de documents per a la web.
// Les ordenances fiscals son el cas rar: el portal publica els enllacos de cada
// ordenanca com a contingut de la pagina (els recull `pagina-portal`) i el
// resum anual com a fila del dataset obert (a `exercicis/`). Per aixo els
// resums surten tambe als municipis que no tenen el recull de les 37 posicions.
// El planejament no s'ordena per data de document sinó per expedient: cada
// expedient és un pla aprovat (POUM, NNSS, modificació) amb la seva memòria, les
// seves normes i els seus plànols. Una llista plana de 480 documents sense dir
// de quin pla són no es pot ni llegir ni cercar. Però els expedients tampoc no
// poden ser un bloc cadascun (Balenyà en té 16, la majoria d'un sol acord), així
// que la secció s'agrupa sempre igual a tots els municipis: el que mana, el que
// hi havia abans i el que decideix la Generalitat. Dins de cada grup mana el que
// és normativa (el text que obliga) i al final els plànols, que són imatges i no
// tenen res a cercar.
function grupsRpuc(index) {
  const expedients = new Map((index.expedients ?? []).map((e) => [e.codi, e]))
  const vigent = []
  const anterior = []
  const supramunicipal = []
  for (const doc of index.documents ?? []) {
    const expedient = expedients.get(doc.expedient) ?? {}
    const general = esPlanejamentGeneral(expedient.instrument)
    if (expedient.vigent && (expedient.propis || general)) vigent.push(doc)
    else if (expedient.propis) anterior.push(doc)
    else supramunicipal.push(doc)
  }

  const ordena = (docs) =>
    docs.slice().sort((a, b) => {
      const ga = classificaDocumentRpuc(a.titol).ordre - classificaDocumentRpuc(b.titol).ordre
      if (ga !== 0) return ga
      if (a.data && b.data && a.data !== b.data) return a.data < b.data ? 1 : -1
      return String(a.titol ?? '').localeCompare(String(b.titol ?? ''), 'ca', { numeric: true })
    })

  const grups = []
  if (vigent.length) {
    grups.push({ nom: 'Planejament vigent (POUM o NNSS)', documents: ordena(vigent) })
  }
  if (anterior.length) {
    grups.push({ nom: 'Planejament propi anterior (no vigent)', documents: ordena(anterior) })
  }
  if (supramunicipal.length) {
    grups.push({
      nom: 'Planejament supramunicipal (plans territorials, directors i sectorials)',
      documents: ordena(supramunicipal),
    })
  }
  return grups
}

async function grupsDe(tipus, origen, index) {
  const exercicis = await exercicisDe(origen)
  const grups = []
  if (tipus === 'planejament-rpuc') {
    return [...grupsRpuc(index), ...(exercicis.length > 0 ? [{ nom: 'Resums per exercici', documents: exercicis }] : [])]
  }
  if (Array.isArray(index.ooff)) {
    grups.push({ nom: 'Ordenances', documents: index.ooff.map((d) => ({ ...d })) })
    if (index.anuncis?.length) grups.push({ nom: 'Anuncis de modificació', documents: index.anuncis })
  } else if (Array.isArray(index.documents) && index.documents.length > 0) {
    // El planejament propi que l'ajuntament publica al portal i que el registre
    // no té (per exemple, un pla especial aprovat després de l'ultima
    // actualitzacio del RPUC) no es pot dir com els altres: va en un quart grup
    // amb el seu propi nom, perque no es confongui amb la seccio del registre.
    const nom =
      tipus === 'planejament-urbanistic'
        ? 'Planejament que només és al portal'
        : (NOMS_TIPUS[tipus] ?? 'Documents')
    grups.push({ nom, documents: index.documents })
  }
  if (exercicis.length > 0) grups.push({ nom: 'Resums per exercici', documents: exercicis })
  return grups
}

// El text no es copia al bundle: es desa la ruta dins `dades/` i la web el
// demana a `/text/<ine>/<id>.md`, que el serveix la funcio de `functions/text`.
const rutaDe = (doc, origen) => {
  if (doc.extern || !doc.fitxer || !origen) return null
  // Una entrada `extret` pot quedar apuntant a un `.md` que no hi és (ingesta
  // concurrent). Sense el fitxer no hi ha res a llegir: la web no ha d'oferir
  // un enllaç que tornarà 404.
  if (!existsSync(resolve(origen, doc.fitxer))) return null
  return relative(ARREL, resolve(origen, doc.fitxer)).split(sep).join('/')
}

const normalitza = (doc, tipus, origen) => {
  const net = {
    id: doc.id,
    tipus: tipus ?? doc.tipus ?? null,
    ruta: rutaDe(doc, origen),
    titol: doc.titol ?? null,
    data: doc.data ?? doc.any ?? null,
    any: doc.any ?? (doc.data ? Number(String(doc.data).slice(0, 4)) : (doc.exercici ?? null)),
    estat: doc.estat ?? null,
    pagines: doc.pagines ?? null,
    paraules: doc.paraules ?? null,
    url: doc.url ?? null,
    pdf: doc.pdf ?? null,
    format: doc.format ?? (doc.pdf ? 'pdf' : null),
    extraccio: doc.extraccio ?? null,
    dins_de: doc.dins_de ?? null,
    rpuc: doc.rpuc ?? null,
    rpuc_expedient: doc.rpuc_expedient ?? null,
    fitxer: doc.fitxer ?? null,
    // Codi de l'expedient del RPUC: serveix per reconstruir l'enllaç al visor.
    expedient: doc.expedient ?? null,
    extern: Boolean(doc.extern),
  }
  // Classificacio d'ordenances fiscals: la porta l'index (la va posar
  // `municipia.classifica`); si falta en un document d'OOFF es calcula aqui
  // amb el mateix cataleg. Es desa nomes el que la vista necessita.
  if (doc.classificacio) {
    const c = doc.classificacio
    net.classificacio = {
      codis: c.codis ?? [],
      metode: c.metode ?? 'cap',
      versio_cataleg: c.versio_cataleg,
      ...(c.confianca != null ? { confianca: c.confianca } : {}),
      ...(c.contingut ? { contingut: c.contingut } : {}),
      ...(c.numeros && Object.keys(c.numeros).length ? { numeros: c.numeros } : {}),
      ...(c.detall ? { detall: c.detall } : {}),
      ...(c.fase ? { fase: c.fase } : {}),
      ...(c.modificacio ? { modificacio: true } : {}),
      ...(c.butlleti ? { butlleti: c.butlleti } : {}),
    }
  } else if (
    doc.classe !== 'pagina' &&
    (tipus === 'ordenances-fiscals' ||
      doc.seccio === OOFF_SECCIO ||
      (doc.seccions ?? []).includes(OOFF_SECCIO))
  ) {
    const c = classifica(doc.titol, null, CATALEG_OOFF)
    net.classificacio = {
      codis: c.codis ?? [],
      metode: c.metode ?? 'cap',
      versio_cataleg: c.versio_cataleg,
      ...(c.confianca != null ? { confianca: c.confianca } : {}),
      ...(c.fase ? { fase: c.fase } : {}),
      ...(c.modificacio ? { modificacio: true } : {}),
      ...(c.butlleti ? { butlleti: c.butlleti } : {}),
    }
  }
  // Els buits no es desen: amb el planejament del RPUC són 210.000 documents
  // més i cada camp nul repetit (ruta, pagines, paraules, dins_de, rpuc…) són
  // centenars de milers de bytes que el navegador també ha de baixar. Un camp
  // que no hi és i un de nul es llegeixen igual (`d.pagines ? … : …`).
  for (const [clau, valor] of Object.entries(net)) {
    if (valor === null || valor === undefined || valor === '' || valor === false) delete net[clau]
  }
  return net
}

// 1. Descobrir quins tipus te cada municipi.
const municipis = new Map()

// Els plens son estructura (sessions), no un tipus de document del cataleg: no
// entren al bucle de tipus, es compten a part mes avall.
const plens = new Map()
try {
  for (const entrada of await readdir(resolve(DADES, 'plens'), { withFileTypes: true })) {
    if (!entrada.isDirectory()) continue
    const index = JSON.parse(await readFile(resolve(DADES, 'plens', entrada.name, '_index.json'), 'utf8'))
    const ine = index.municipi?.ine
    if (ine) {
      index.sessions = uneixSessions(
        (index.sessions ?? []).map((s) => ({ ...s, organ_normalitzat: normalitzaOrgan(s.organ) }))
      )
      index.resum = resumSessions(index.sessions, index.resum)
      plens.set(ine, index)
    }
  }
} catch {
  /* encara no hi ha cap municipi amb plens */
}

// Un tipus d'un municipi: els seus dos o tres fitxers, llegits i preparats. És
// una feina independent de les altres, així que es pot fer en paral·lel; el que
// no pot canviar és l'ordre en què després s'apliquen (vegeu més avall).
async function llegeixTipus(tipus, slug) {
  const origen = resolve(DADES, tipus, slug)
  let index
  let meta
  let taula = null
  try {
    index = JSON.parse(await readFile(resolve(origen, '_index.json'), 'utf8'))
    meta = yamlPla(await readFile(resolve(origen, '_municipi.yaml'), 'utf8'))
  } catch {
    return null
  }
  try {
    taula = JSON.parse(await readFile(resolve(origen, '_taula.json'), 'utf8'))
  } catch {
    taula = null
  }
  const ine = index.municipi?.ine ?? meta.ine
  if (!ine) return null
  return {
    ine,
    slug,
    municipi: index.municipi ?? { ine, nom: meta.nom, comarca: meta.comarca, provincia: meta.provincia },
    tipus: {
      id: tipus,
      nom: NOMS_TIPUS[tipus] ?? nomDeSeccio(meta.seccio ?? index.font?.seccio) ?? tipus,
      seccio: meta.seccio ?? index.font?.seccio ?? null,
      font: meta.font ?? index.font?.tipus ?? null,
      resum: index.resum ?? {},
      revisat: index.revisat ?? null,
      index,
      docs: documentsDeIndex(index),
      grups: taula || tipus === 'pagina-portal' ? [] : await grupsDe(tipus, origen, index),
      origen,
      taula,
    },
  }
}

// La llista de feines, en l'ordre de sempre: per tipus i, dins del tipus, per
// municipi (el que torna `readdir`).
const feines = []
for (const entrada of await readdir(DADES, { withFileTypes: true })) {
  if (!entrada.isDirectory()) continue
  const tipus = entrada.name
  if (tipus === 'plens') continue
  for (const munEntrada of await readdir(resolve(DADES, tipus), { withFileTypes: true })) {
    if (munEntrada.isDirectory()) feines.push({ tipus, slug: munEntrada.name })
  }
}

// Es llegeixen en tandes (llegir dos mil fitxers d'un en un és mitja vida) però
// s'apliquen en l'ordre de la llista: l'ordre dels tipus d'un municipi decideix
// quina secció mana quan n'hi ha dues amb el mateix nom.
const PARALLEL = Number(process.env.PARALLEL ?? 8)
const llegits = new Array(feines.length)
for (let i = 0; i < feines.length; i += PARALLEL) {
  const tanda = feines.slice(i, i + PARALLEL)
  const fets = await Promise.all(tanda.map(({ tipus, slug }) => llegeixTipus(tipus, slug)))
  for (const [j, fet] of fets.entries()) llegits[i + j] = fet
}

for (const fet of llegits) {
  if (!fet) continue
  if (!municipis.has(fet.ine)) {
    municipis.set(fet.ine, { slug: fet.slug, municipi: fet.municipi, tipus: [] })
  }
  municipis.get(fet.ine).tipus.push(fet.tipus)
}

// Els tipus de dataset van primer i les pàgines del portal/web/seu després:
// quan el portal enllaça el mateix document que ja ens ha arribat pel dataset,
// el document vàlid és el del dataset i el del portal es descarta (issue #79).
for (const dadesMunicipi of municipis.values()) {
  dadesMunicipi.tipus.sort(
    (a, b) =>
      Number(ES_PAGINA.has(a.id)) - Number(ES_PAGINA.has(b.id)) ||
      String(a.id).localeCompare(String(b.id))
  )
}

// 2. Escriure la sortida.
await rm(DESTI, { recursive: true, force: true })
await mkdir(DESTI, { recursive: true })

const cataleg = JSON.parse(await readFile(CATALEG, 'utf8'))
const mapa = {}
const resums = {}
const vistesOoff = {}
const seo = {}
const novetatsCatalunya = []
const novetatsComarques = new Map()
let totalDocs = 0

for (const [ine, dadesMunicipi] of municipis) {
  const destiMun = resolve(DESTI, dadesMunicipi.slug)
  await mkdir(destiMun, { recursive: true })
  // Les taules grans d'aquest municipi, per id de tipus. Es desen totes juntes
  // en un sol `taules.json`: amb un fitxer per tipus i municipi eren prop de
  // 18.000 fitxers i el desplegament de Cloudflare Pages en té un topall de
  // 20.000 (el 20/12 va caure per això, amb 21.368).
  const taulesMunicipi = {}
  mapa[ine] = dadesMunicipi.slug

  // Els enllacos al portal (la portada i la font de cada seccio) es construeixen
  // amb el slug del portal, no amb el de la carpeta.
  const portal = portalDe(ine, dadesMunicipi.slug)
  const enllac = (plantilla) =>
    portal.slug
      ? plantilla.replace('{slug}', portal.slug)
      : (portal.url ?? plantilla.replace('{slug}', dadesMunicipi.slug))

  const perSeccio = new Map()
  for (const tipus of dadesMunicipi.tipus) {
    if (tipus.seccio) perSeccio.set(tipus.seccio, [...(perSeccio.get(tipus.seccio) ?? []), tipus])
  }

  // Les pagines escrites per l'ajuntament aporten text propi i documents
  // enllacats a ma. N'hi ha de tres menes i totes tres cobreixen les 135
  // seccions: `pagina-portal` (el portal de transparencia de l'AOC),
  // `pagina-web` (el web municipal, quan l'ajuntament hi publica el que no
  // penja al portal) i `pagina-sede` (el portal de transparencia d'espublico,
  // `eadministracio.cat`, que es el de molts ajuntaments sense portal de
  // l'AOC). Cada document declara la seva seccio i aqui es reparteix; el grup
  // diu de quina de les tres webs ve.
  const origenPagines = resolve(DADES, 'pagina-portal', dadesMunicipi.slug)
  const origenWeb = resolve(DADES, 'pagina-web', dadesMunicipi.slug)
  const origenSede = resolve(DADES, 'pagina-sede', dadesMunicipi.slug)
  const pagines = new Map()
  for (const tipus of dadesMunicipi.tipus) {
    if (!['pagina-portal', 'pagina-web', 'pagina-sede'].includes(tipus.id)) continue
    for (const doc of tipus.index?.documents ?? []) {
      if (!doc.seccio) continue
      // Un document el pot enllacar mes d'una pagina del mateix municipi (els
      // PDFs de patrimoni surten a «Inventari general», «Bens mobles» i
      // «Vehicles oficials»). Es transcriu una vegada i es llegeix des de cada
      // seccio: si nomes sortis a la primera, les altres semblarien buides.
      const seccions = doc.classe === 'pagina' ? [doc.seccio] : [doc.seccio, ...(doc.seccions ?? [])]
      for (const seccio of new Set(seccions)) {
        const entrada = pagines.get(seccio) ?? {
          pagina: null,
          documents: [],
          web: [],
          seu: [],
        }
        if (doc.classe === 'pagina') entrada.pagina = doc
        else if (tipus.id === 'pagina-web') entrada.web.push(doc)
        else if (tipus.id === 'pagina-sede') entrada.seu.push(doc)
        else entrada.documents.push(doc)
        pagines.set(seccio, entrada)
      }
    }
  }

  const revisatMuni =
    dadesMunicipi.tipus.map((t) => t.revisat).filter(Boolean).sort().pop() ?? null
  const municipiDirectori = DIRECTORI.get(ine) ?? {}

  // Què hem llegit nosaltres (issue #66) i quins documents són a dades. Les
  // claus (sha256 o URL) serveixen perquè el portal no torni a comptar un
  // document que ja ens ha arribat pel dataset (issue #79).
  const totsDocs = []
  for (const tipus of dadesMunicipi.tipus) {
    const docs = [...(tipus.docs ?? [])].sort((a, b) => String(a.id).localeCompare(String(b.id)))
    for (const doc of docs) {
      if (doc.classe === 'pagina') continue
      totsDocs.push({ doc, tipus: tipus.id })
    }
  }
  const { lectura, unics: unicsDocs } = construeixLectura(totsDocs)
  // Els enllaços que l'ajuntament publica i que ja no porten enlloc (404/410) i
  // els edictes que el tauler ha retirat: són una dada sobre el manteniment de
  // la seva web, no un error de lectura nostre.
  const enllacos = construeixEnllacos(unicsDocs, { avui: AVUI })
  const clausDades = new Set()
  for (const tipus of dadesMunicipi.tipus) {
    if (ES_PAGINA.has(tipus.id)) continue
    for (const doc of tipus.docs ?? []) {
      if (doc.classe === 'pagina' || doc.estat === 'duplicat') continue
      const clau = keyDe(doc)
      if (clau) clausDades.add(clau)
    }
  }
  // Quin document mana quan el mateix contingut és en dos tipus: el mateix
  // criteri que `publica-text` (dataset abans que pàgina, i després tipus i id
  // per ordre alfabètic), perquè la fitxa no enllaci un id que el catèleg de
  // text pla no té (issue #79).
  const guanyadors = new Map()
  const candidats = []
  for (const tipus of dadesMunicipi.tipus) {
    for (const doc of tipus.docs ?? []) {
      if (doc.classe === 'pagina' || doc.estat === 'duplicat') continue
      const clau = keyDe(doc)
      if (clau) candidats.push({ clau, tipus: tipus.id, id: String(doc.id) })
    }
  }
  candidats.sort(
    (a, b) =>
      Number(ES_PAGINA.has(a.tipus)) - Number(ES_PAGINA.has(b.tipus)) ||
      a.tipus.localeCompare(b.tipus) ||
      a.id.localeCompare(b.id)
  )
  for (const c of candidats) {
    if (!guanyadors.has(c.clau)) guanyadors.set(c.clau, `${c.tipus}:${c.id}`)
  }
  const esGuanyador = (tipusId, doc) => {
    const clau = keyDe(doc)
    return !clau || guanyadors.get(clau) === `${tipusId}:${doc.id}`
  }
  const seccionsEstat = []
  // Dates de les convocatòries del Ple del municipi: són el senyal de si
  // l'acta ha arribat. Es recullen de totes les fonts perquè no tots els
  // ajuntaments les pengen al mateix lloc.
  const datesConvocatories = []

  // Un document el poden enllacar tres seccions: es llegeix des de les tres
  // i compta una vegada al municipi. Aixo es el que fa el set.
  const vistosText = new Set()
  let seccionsAmbDades = 0
  let seccionsAmbPagina = 0
  let seccionsPaginaBuida = 0
  let seccionsTotals = 0
  // Dates d'actualitzacio que declara el portal, una per seccio. Nomes de les
  // pagines que tenen text: una pagina buida tambe porta data al peu (el
  // portal la imprimeix amb la frase de plantilla) i, comptada, faria que un
  // portal abandonat sembles actualitzat avui. Les propies (l'ajuntament) es
  // guarden a part de les que posen les plataformes que li publiquen dades.
  const datesPortal = []
  const datesPropies = []
  const datesExternes = []
  let documentsTotals = 0
  let paginesTotals = 0
  // Quants tipus de document diferents tenen contingut: la "varietat" d'un
  // ajuntament és tan important com el volum, i no és el mateix 500 actes de
  // ple que 20 documents de tipus diferents.
  const tipusAmbContingut = new Set()
  // Quants documents amb text publica cada tipus. Es la metrica de "que
  // publica mes aquest ajuntament": actes de ple, ordenances, convenis...
  const perTipus = {}
  // El planejament urbanístic no ve del portal: ve del RPUC de la Generalitat.
  // Es compta a part perquè no ha de moure les mètriques del portal (cobertura,
  // manteniment) ni fer que un municipi consti com a ingerit sense tenir-ne res.
  const rpucDocuments = dadesMunicipi.tipus
    .filter((t) => t.id === 'planejament-rpuc')
    .reduce((n, t) => n + (t.resum?.total ?? 0), 0)
  const rpucExpedients = dadesMunicipi.tipus
    .filter((t) => t.id === 'planejament-rpuc')
    .reduce((n, t) => n + (t.resum?.expedients ?? 0), 0)
  const rpucAmbText = dadesMunicipi.tipus
    .filter((t) => t.id === 'planejament-rpuc')
    .reduce((n, t) => n + (t.resum?.amb_text ?? 0), 0)
  for (const tipus of dadesMunicipi.tipus) {
    // Les dues webs de l'ajuntament no son un tipus de document: son el lloc on
    // son els documents. Ja compten dins de la seva seccio.
    if (['pagina-portal', 'pagina-web', 'pagina-sede'].includes(tipus.id)) continue
    if (tipus.taula || tipus.mode === 'taula') continue
    // El RPUC tampoc no compta a `per_tipus`: la portada diu «què publica més
    // aquest ajuntament», i el POUM l'aprova ell però el publica la Generalitat.
    // Barrejar-ho faria que els 947 municipis sortissin amb el mateix dominant.
    if (tipus.id === 'planejament-rpuc') continue
    // Es compten els documents que queden després de treure'n els duplicats
    // (issue #79): el resum de l'índex encara porta les dues còpies.
    const n = (tipus.grups ?? [])
      .flatMap((g) => g.documents ?? [])
      .filter(
        (d) =>
          (d.estat === 'extret' || d.estat === 'publicada') &&
          d.classe !== 'pagina' &&
          esGuanyador(tipus.id, d)
      ).length
    if (n) perTipus[tipus.id] = n
  }
  const families = []

  for (const familia of cataleg.familes) {
    const blocs = []
    for (const bloc of familia.blocs) {
      const seccions = []
      for (const seccio of bloc.seccions) {
        seccionsTotals += 1

        const entrades = perSeccio.get(seccio.id) ?? []

        const grups = []
        let mode = null
        let resumSeccio = null
        // Els totals del municipi són del portal. El planejament del RPUC té el
        // seu propi agregat (`rpuc_*`): comptar-lo aquí faria que les pàgines
        // transcrites saltessin d'un mig milió a més d'un milió per un corpus
        // que no ha publicat l'ajuntament.
        let resumPortal = null
        let nDocuments = 0
        // El planejament del RPUC compta com a document amb text (ho és), però
        // no pot fer que un municipi consti com a ingerit: el text no l'ha
        // publicat l'ajuntament, i si hi comptés, els 947 municipis sortirien
        // amb cobertura sense haver-los revisat.
        let nDocumentsRpuc = 0
        const datesSeccio = []

        const esConvocatoriaPle = seccio.id.endsWith('/convocatories-de-sessions-del-ple')
        const afegeixConvocatories = (docs) => {
          for (const doc of docs ?? []) {
            if (doc.classe === 'pagina' || doc.estat === 'duplicat') continue
            const data = dataDeConvocatoria(doc, { avui: AVUI, max: revisatMuni ?? AVUI })
            if (data) datesConvocatories.push(data)
          }
        }
        if (esConvocatoriaPle) {
          for (const t of entrades) {
            for (const g of t.grups ?? []) afegeixConvocatories(g.documents)
          }
        }

        for (const tipus of entrades) {
          mode = tipus.taula ? 'taula' : 'documents'
          resumSeccio = { ...(resumSeccio ?? {}), ...tipus.resum }
          if (tipus.id !== 'planejament-rpuc') {
            resumPortal = { ...(resumPortal ?? {}), ...tipus.resum }
          }
          if (tipus.taula) taulesMunicipi[tipus.id] = tipus.taula
          for (const grup of tipus.grups) {
            const documents = []
            for (const doc of grup.documents) {
              if (doc.estat === 'duplicat') continue
              if (!esGuanyador(tipus.id, doc)) continue
              if (doc.classe !== 'pagina') datesSeccio.push(doc.data)
              const net = normalitza(doc, tipus.id, tipus.origen)
              // Les dues URL del RPUC es dedueixen de l'id i de l'expedient a
              // `web/src/lib/dades.js`: desar-les a cada document serien 420.000
              // cadenes llargues (uns 40 MB) que no diuen res de nou.
              if (tipus.id === 'planejament-rpuc') delete net.pdf
              if (net.ruta) totalDocs += 1
              documents.push(net)
              // Una fitxa oficial enllacada no és informació transcrita: es
              // llista (perquè el ciutadà hi ha d'anar) però no omple la
              // secció. És el cas dels resums anuals d'ordenances fiscals,
              // que apunten al CIDO sense portar el text.
              if (
                !net.extern &&
                (net.estat === 'extret' || net.estat === 'publicada' || net.estat === 'duplicat')
              ) {
                nDocuments += 1
                if (tipus.id === 'planejament-rpuc') nDocumentsRpuc += 1
              }
            }
            // Del més recent al més antic: una llista de decrets o d'actes
            // que arriba en l'ordre en què el crawler els va trobar no diu
            // de quin any és res. Els que no porten data, al final i per títol.
            // El planejament ja arriba ordenat per `grupsRpuc` (normativa,
            // memòria, plànols), que és un ordre millor que la data del PDF.
            if (tipus.id === 'planejament-rpuc') {
              grups.push({ nom: grup.nom, documents })
              continue
            }
            documents.sort((a, b) => {
              if (a.data && b.data && a.data !== b.data) return a.data < b.data ? 1 : -1
              if (a.data && !b.data) return -1
              if (!a.data && b.data) return 1
              return String(a.titol ?? '').localeCompare(String(b.titol ?? ''), 'ca')
            })
            grups.push({ nom: grup.nom, documents })
          }
        }

        // Les pagines del portal: documents penjats a ma i text propi.
        const pagina = pagines.get(seccio.id)
        if (esConvocatoriaPle && pagina) {
          afegeixConvocatories(pagina.documents)
          afegeixConvocatories(pagina.web)
          afegeixConvocatories(pagina.seu)
        }
        let nPortal = 0
        if (pagina) {
          // El portal sovint enllaca a ma el mateix document que ja ens ha
          // arribat pel dataset (les ordenances fiscals en son el cas clar).
          // Un document amb la mateixa URL no es repeteix: es queda el que te
          // mes metadades, que es el del tipus.
          const jaHiEs = new Set(grups.flatMap((g) => g.documents.map((d) => d.url)).filter(Boolean))
          const docsPortal = []
          for (const doc of pagina.documents) {
            if (doc.estat === 'duplicat' || !esGuanyador('pagina-portal', doc)) continue
            const clauDoc = keyDe(doc)
            if (clauDoc && clausDades.has(clauDoc)) continue
            datesSeccio.push(doc.data)
            const net = normalitza(doc, 'pagina-portal', origenPagines)
            if (net.url && jaHiEs.has(net.url)) continue
            if (net.url) jaHiEs.add(net.url)
            if (net.ruta) totalDocs += 1
            docsPortal.push(net)
            if (net.estat === 'extret' || net.estat === 'duplicat') {
              nPortal += 1
              if (net.ruta) vistosText.add(net.ruta)
            }
          }
          if (docsPortal.length > 0) {
            grups.push({ nom: 'Documents de la pàgina oficial', documents: docsPortal })
          }
          if (pagina.pagina?.estat === 'extret') {
            const net = normalitza(pagina.pagina, 'pagina-portal', origenPagines)
            if (net.ruta) totalDocs += 1
            grups.push({ nom: 'Text de la pàgina oficial', documents: [net] })
          }
        }

        // Els documents del web municipal: el que l'ajuntament publica a la
        // seva web i no al portal. Van en un grup propi perque qui consulta
        // sàpiga on era el document si l'ha d'anar a buscar a la font.
        if (pagina?.web?.length) {
          const jaHiEs = new Set(
            [
              ...grups.flatMap((g) => g.documents.map((d) => d.url)),
              ...(pagina.documents ?? []).map((d) => d.url),
            ].filter(Boolean)
          )
          const docsWeb = []
          for (const doc of pagina.web) {
            if (doc.estat === 'duplicat' || !esGuanyador('pagina-web', doc)) continue
            const clauDoc = keyDe(doc)
            if (clauDoc && clausDades.has(clauDoc)) continue
            datesSeccio.push(doc.data)
            const net = normalitza(doc, 'pagina-web', origenWeb)
            if (net.url && jaHiEs.has(net.url)) continue
            if (net.url) jaHiEs.add(net.url)
            if (net.ruta) totalDocs += 1
            docsWeb.push(net)
            if (net.estat === 'extret' || net.estat === 'duplicat') {
              nPortal += 1
              if (net.ruta) vistosText.add(net.ruta)
            }
          }
          if (docsWeb.length > 0) {
            grups.push({ nom: 'Documents del web municipal', documents: docsWeb })
          }
        }

        // Els documents de la seu d'espublico: el portal de transparència
        // d'`eadministracio.cat`, on publiquen molts ajuntaments que no tenen
        // res al portal de l'AOC. Grup propi, com el web municipal, perquè qui
        // consulta ha de saber on era el document si l'ha d'anar a buscar.
        if (pagina?.seu?.length) {
          const jaHiEs = new Set(
            [
              ...grups.flatMap((g) => g.documents.map((d) => d.url)),
              ...(pagina.documents ?? []).map((d) => d.url),
            ].filter(Boolean)
          )
          const docsSede = []
          for (const doc of pagina.seu) {
            if (doc.estat === 'duplicat' || !esGuanyador('pagina-sede', doc)) continue
            const clauDoc = keyDe(doc)
            if (clauDoc && clausDades.has(clauDoc)) continue
            datesSeccio.push(doc.data)
            const net = normalitza(doc, 'pagina-sede', origenSede)
            if (net.url && jaHiEs.has(net.url)) continue
            if (net.url) jaHiEs.add(net.url)
            if (net.ruta) totalDocs += 1
            docsSede.push(net)
            if (net.estat === 'extret' || net.estat === 'duplicat') {
              nPortal += 1
              if (net.ruta) vistosText.add(net.ruta)
            }
          }
          if (docsSede.length > 0) {
            grups.push({ nom: 'Documents de la seu electrònica', documents: docsSede })
          }
        }

        for (const t of entrades) {
          // La varietat d'un ajuntament és el que ell publica; el planejament
          // del RPUC el tenen tots els municipis per igual, així que sumar-lo
          // només apujaria la xifra de tothom sense dir res de ningú.
          if (t.id === 'planejament-rpuc') continue
          if ((nDocuments > 0 || nPortal > 0) && t.id) tipusAmbContingut.add(t.id)
        }
        // Els del dataset compten per seccio (cada tipus viu en una seccio);
        // els del portal, en canvi, poden sortir a tres i es compten al final
        // una sola vegada (`vistosText`).
        documentsTotals += nDocuments - nDocumentsRpuc
        paginesTotals += resumPortal?.pagines ?? 0
        for (const doc of pagina?.documents ?? []) {
          if (doc.estat === 'extret') paginesTotals += doc.pagines ?? 0
        }
        for (const doc of pagina?.web ?? []) {
          if (doc.estat === 'extret') paginesTotals += doc.pagines ?? 0
        }
        for (const doc of pagina?.seu ?? []) {
          if (doc.estat === 'extret') paginesTotals += doc.pagines ?? 0
        }

        // Cinc estats: documents transcrits, nomes el text de la pagina, una
        // pagina oficial que existeix pero esta en blanc (no hi ha pujat res:
        // es un forat de transparencia, no informacio), una seccio amb dataset
        // pero res llegible, o cap dada publicada.
        const teDades =
          nDocuments - nDocumentsRpuc > 0 ||
          nPortal > 0 ||
          (mode === 'taula' && (resumSeccio?.total ?? 0) > 0)
        const tePagina =
          pagina?.pagina?.estat === 'extret' &&
          (pagina.pagina.paraules ?? 0) >= MIN_PARAULES_PAGINA
        // La pagina existeix i respon, pero no hi ha ni text ni documents.
        // Una pagina que nomes te una frase tambe compta com a buida: el
        // text hi es, pero no diu res que es pugui transcriure.
        const paginaBuida =
          pagina?.pagina?.estat === 'sense-text' ||
          (pagina?.pagina?.estat === 'extret' &&
            (pagina.pagina.paraules ?? 0) < MIN_PARAULES_PAGINA)
        const estat = teDades
          ? 'amb-dades'
          : tePagina
            ? 'amb-pagina'
            : paginaBuida
              ? 'pagina-buida'
              : entrades.length > 0
                ? 'sense-text'
                : 'sense-dades'
        if (teDades) seccionsAmbDades += 1
        else if (tePagina) seccionsAmbPagina += 1
        else if (paginaBuida) seccionsPaginaBuida += 1

        // Estat de la secció per a les quatre dimensions (issue #66): separa
        // el que no ha publicat l'ajuntament del que encara no hem llegit.
        const docsSeccio = grups.flatMap((g) => g.documents ?? [])
        const llegiblesSeccio = docsSeccio.filter(
          (d) => d.estat === 'extret' || d.estat === 'publicada'
        ).length
        let coberturaSeccio
        if (teDades) coberturaSeccio = 'amb-text'
        else if (tePagina) coberturaSeccio = 'nomes-pagina'
        else if (paginaBuida) coberturaSeccio = 'en-blanc'
        else if (docsSeccio.length > 0 && llegiblesSeccio === 0) coberturaSeccio = 'publicat-no-llegit'
        else if (entrades.length > 0 || pagina || docsSeccio.length > 0) coberturaSeccio = 'sense-font'
        else coberturaSeccio = 'no-revisat'

        const datesValides = datesSeccio
          .map((d) => dataPlausible(d, { avui: AVUI, max: revisatMuni ?? AVUI }))
          .filter(Boolean)
          .sort()
        const ultimSeccio = datesValides.at(-1) ?? null
        const frescorSeccio = estatFrescor({
          ultim: ultimSeccio,
          periodicitat: seccio.periodicitat,
          revisat: revisatMuni ?? AVUI,
          avui: AVUI,
        })
        seccionsEstat.push({
          id: seccio.id,
          familia: familia.id,
          periodicitat: seccio.periodicitat,
          ultim: ultimSeccio,
          frescor: frescorSeccio,
          data_portal: pagina?.pagina?.data ?? null,
          cobertura: coberturaSeccio,
          n: nDocuments + nPortal,
        })

        // Data de la darrera actualitzacio que declara el portal. Es l'unic
        // senyal de manteniment: una seccio de 2017 diu mes que cap text.
        const actualitzat = pagina?.pagina?.data ?? null
        if (actualitzat && tePagina) {
          datesPortal.push(actualitzat)
          const font = pagina?.pagina?.font_ens ?? null
          if (font && /^\s*propi/i.test(font)) datesPropies.push(actualitzat)
          else if (font) datesExternes.push(actualitzat)
        }

        const seccioSortida = {
          id: seccio.id,
          slug: slugDe(seccio.id),
          nom: seccio.nom,
          url: enllac(seccio.url),
          estat,
          actualitzat,
          // Per que una pagina esta en blanc: el portal nomes te la frase de
          // plantilla, o nomes remet a un altre lloc. La web ho diu amb les
          // paraules del motiu, que es desa al document.
          motiu: paginaBuida ? (pagina?.pagina?.motiu ?? null) : null,
          // Qui alimenta la secció segons el peu del portal (`Propi ens` o una
          // URL). La data d'una secció que refresca un dataset no diu res de
          // l'ajuntament, i la fitxa de la secció ho ha de poder dir.
          fontEns: actualitzat ? (pagina?.pagina?.font_ens ?? null) : null,
          mode,
          n: nDocuments + nPortal,
          nPortal,
          resum: resumSeccio,
          tipus: entrades.map((t) => t.id),
          grups,
          taules: entrades
            .filter((t) => t.taula)
            .sort((a, b) => (ORDRE_TAULA[a.id] ?? 50) - (ORDRE_TAULA[b.id] ?? 50))
            .map((t) => ({ id: t.id, nom: t.nom })),
        }
        // Vista estandarditzada de les ordenances fiscals: taula per codi del
        // cataleg (IBI, IVTM, taxes...) amb el seu estat i el document, a
        // mes del registre original quan n'hi ha (les 37 posicions de Balenya).
        if (seccio.id === OOFF_SECCIO) {
          const vista = construeixVistaOoff(
            grups.flatMap((g) => g.documents),
            CATALEG_OOFF
          )
          vistesOoff[ine] = vista
          if (vista.entrades.length || vista.registre.length) seccioSortida.ooff = vista
        }
        seccions.push(seccioSortida)
      }
      blocs.push({
        id: bloc.id,
        nom: bloc.nom,
        url: enllac(bloc.url),
        ambDades: seccions.filter((s) => s.estat === 'amb-dades').length,
        seccions,
      })
    }
    families.push({
      id: familia.id,
      nom: familia.nom,
      url: enllac(familia.url),
      ambDades: blocs.reduce((n, b) => n + b.ambDades, 0),
      blocs,
    })
  }

  // Paraules del municipi tal com les publica la web: cada text una vegada
  // (un PDF que surt a dues seccions no compta doble). Es el numero que
  // ensenya la portada; abans estava fixat a zero.
  //
  // El planejament del RPUC queda fora: el tenen els 947 municipis i son
  // milions de paraules que no diuen res de com publica l'ajuntament. Abans
  // entrava al recompte i hi havia municipis amb zero documents i 2,5 milions
  // de paraules, que es el que feia que sortissin al capdavant de qualsevol
  // llista ordenada per volum.
  const vistos = new Set()
  let paraulesTotals = 0
  let paraulesRpuc = 0
  documentsTotals += vistosText.size
  for (const familia of families) {
    for (const bloc of familia.blocs) {
      for (const seccio of bloc.seccions) {
        for (const grup of seccio.grups) {
          for (const doc of grup.documents) {
            if (!doc.paraules || !doc.ruta || vistos.has(doc.ruta)) continue
            vistos.add(doc.ruta)
            if (doc.tipus === 'planejament-rpuc') paraulesRpuc += doc.paraules
            else paraulesTotals += doc.paraules
          }
        }
      }
    }
  }

  const datesOrdenades = datesPortal.sort()

  // Les quatre dimensions del municipi (issue #66), les fonts (issue #67) i
  // les novetats (issue #73). Es generen aquí mateix perquè surten del mateix
  // recorregut que l'arbre i no poden quedar desfasades.
  const nomMunicipi = dadesMunicipi.municipi.nom ?? municipiDirectori.nom ?? dadesMunicipi.slug
  const comarcaMunicipi =
    dadesMunicipi.municipi.comarca ?? municipiDirectori.comarca ?? null
  const provinciaMunicipi =
    dadesMunicipi.municipi.provincia ?? municipiDirectori.provincia ?? null
  const graf = llegeixGraf(dadesMunicipi.slug)
  const fonts = construeixFonts({
    ine,
    municipi: { ...municipiDirectori, ...dadesMunicipi.municipi },
    portal,
    tipus: dadesMunicipi.tipus,
    plensIndex: plens.get(ine) ?? null,
    graf,
    revisat: revisatMuni,
    totsDocs,
  })
  const estat = construeixEstat({
    ine,
    estatLectura: lectura,
    fonts,
    seccions: seccionsEstat,
    plensIndex: plens.get(ine) ?? null,
    convocatories: datesConvocatories,
    població: municipiDirectori.poblacio ?? null,
    revisat: revisatMuni ?? AVUI,
    avui: AVUI,
    enllacos,
  })
  const dimensions = resumDimensions(estat)
  const novetats = construeixNovetats({
    nom: nomMunicipi,
    ine,
    unics: unicsDocs,
    avui: AVUI,
    revisat: revisatMuni ?? AVUI,
  })
  const ingesta = INGESTA_ERRORS[ine] ?? null

  const sortida = {
    slug: dadesMunicipi.slug,
    municipi: { ...municipiDirectori, ...dadesMunicipi.municipi },
    revisat: revisatMuni,
    ingesta: ingesta ? { motiu: ingesta.motiu ?? null, aparcat: Boolean(ingesta.aparcat), data: ingesta.data ?? null } : null,
    portal: {
      url: portal.url,
      slug: portal.slug,
      plataforma: PORTALS.get(ine)?.portal_plataforma ?? 'seu-e',
      cataleg: cataleg.versio,
    },
    resum: {
      seccions: seccionsTotals,
      amb_dades: seccionsAmbDades,
      amb_pagina: seccionsAmbPagina,
      pagina_buida: seccionsPaginaBuida,
      documents: documentsTotals,
      pagines: paginesTotals,
      paraules: paraulesTotals,
      paraules_rpuc: paraulesRpuc,
      tipus: tipusAmbContingut.size,
      rpuc_documents: rpucDocuments,
      rpuc_expedients: rpucExpedients,
      rpuc_amb_text: rpucAmbText,
      // Manteniment del portal: la data mes recent que declara, quantes
      // seccions en declaren una i quantes no s'han tocat des de 2019.
      actualitzat: datesOrdenades.at(-1) ?? null,
      seccions_amb_data: datesOrdenades.length,
      seccions_antigues: datesOrdenades.filter((d) => d < '2019-01-01').length,
      // El que declara el propi ajuntament, sense les pagines que s'omplen
      // soles des d'un dataset (actes de la Generalitat, CIDO, Hisenda).
      actualitzat_propi: [...datesPropies].sort().at(-1) ?? null,
      seccions_propies_amb_data: datesPropies.length,
      // La mes recent de les que alimenta una plataforma. Serveix per dir que
      // aquesta part del portal no la manté l'ajuntament.
      actualitzat_extern: [...datesExternes].sort().at(-1) ?? null,
      // Repartiment per tipus (nomes compten documents amb text) i el tipus
      // que aquest ajuntament publica més, que es el que diu de que va el seu
      // portal. Es calcula aqui perque NOMS_TIPUS viu en aquest fitxer.
      per_tipus: perTipus,
      // El tipus que publica més aquest ajuntament: el portal d'un ajuntament
      // petit pot ser sobretot actes de ple, i el d'un altre, ordenances.
      tipus_dominant: tipusDominant(perTipus),
      // Sessions estandarditzades (plens, juntes de govern) i quants PDFs
      // seus tenen el text transcrit.
      sessions: plens.get(ine)?.resum?.sessions ?? 0,
      sessions_amb_documents: plens.get(ine)?.resum?.amb_documents ?? 0,
      // Les quatre xifres del llistat (issue #66): cap índex compost.
      ...dimensions,
      // Per comparar municipis semblants i explicar frescor a la fitxa.
      ultim_document: estat.ajuntament.frescor.ultim_document,
      publicat_no_llegit: estat.ajuntament.cobertura.publicat_no_llegit,
      plens_ultima: estat.ajuntament.frescor.plens.ultima_sessio,
      plens_any:
        estat.ajuntament.frescor.plens.per_any.find(
          (p) => p.any === anyDePlens(AVUI)
        )?.sessions ?? 0,
      plens_minim: estat.ajuntament.frescor.plens.minim_legal_any,
      // Si hi ha convocatòria de Ple posterior a l'última acta publicada: és
      // el senyal que el portal convoca però no penja l'acta.
      plens_acta: estat.ajuntament.frescor.plens.ultima_acta,
      plens_convocatoria: estat.ajuntament.frescor.plens.ultima_convocatoria,
      plens_sense_acta: estat.ajuntament.frescor.plens.convocatoria_sense_acta,
    },
    families,
  }

  // L'arbre sense documents: la fitxa no ha de baixar els 2,4 MB de l'índex
  // sencer d'un municipi gran només per pintar les 135 seccions (issue #69).
  // Els documents viuen a `families/<id>.json` (una per família, sis en total),
  // que només baixa la vista de secció o de document quan li cal.
  await writeFile(
    resolve(destiMun, 'arbre.json'),
    `${JSON.stringify(arbreDe(sortida))}\n`,
    'utf8'
  )
  const familiesDesti = resolve(destiMun, 'families')
  await mkdir(familiesDesti, { recursive: true })
  for (const familia of sortida.families) {
    await writeFile(
      resolve(familiesDesti, `${familia.id}.json`),
      `${JSON.stringify({ familia })}\n`,
      'utf8'
    )
  }
  await writeFile(resolve(destiMun, 'estat.json'), `${JSON.stringify(estat)}\n`, 'utf8')
  await writeFile(resolve(destiMun, 'fonts.json'), `${JSON.stringify(fonts)}\n`, 'utf8')
  await writeFile(
    resolve(destiMun, 'enllacos.json'),
    `${JSON.stringify({ ...enllacos, ine, municipi: nomMunicipi })}\n`,
    'utf8'
  )
  const novetatsPubliques = novetats.map((n) => ({
    id: n.id,
    tipus: n.tipus,
    titol: n.titol,
    data: n.data,
    seccio: n.seccio,
    url: n.url,
    estat: n.estat,
  }))
  await writeFile(
    resolve(destiMun, 'novetats.json'),
    `${JSON.stringify({ esquema: 1, ine, generat: AVUI, municipi: dadesMunicipi.municipi.nom, novetats: novetatsPubliques })}\n`,
    'utf8'
  )
  await writeFile(
    resolve(destiMun, 'novetats.xml'),
    atomFeed({
      titol: `Novetats de ${nomMunicipi} · MunicipIA`,
      id: `${SITE}/dades/${dadesMunicipi.slug}/novetats.xml`,
      link: `${SITE}/municipi/${ine}`,
      self: `${SITE}/dades/${dadesMunicipi.slug}/novetats.xml`,
      items: novetatsPubliques.map((n) => ({ ...n, ine })),
      updated: novetatsPubliques[0]?.data ?? revisatMuni ?? AVUI,
    }),
    'utf8'
  )
  // Per a la portada («aquesta setmana»), el fil de Catalunya i els de comarca.
  for (const n of novetats) {
    novetatsCatalunya.push({ ...n, ine, nom: nomMunicipi })
  }
  if (comarcaMunicipi) {
    const llista = novetatsComarques.get(comarcaMunicipi) ?? []
    for (const n of novetats.slice(0, 10)) {
      llista.push({ ...n, ine, nom: nomMunicipi })
    }
    novetatsComarques.set(comarcaMunicipi, llista)
  }
  if (Object.keys(taulesMunicipi).length) {
    await writeFile(resolve(destiMun, 'taules.json'), `${JSON.stringify(taulesMunicipi)}\n`, 'utf8')
  }
  seo[ine] = {
    ine,
    slug: dadesMunicipi.slug,
    nom: nomMunicipi,
    comarca: comarcaMunicipi,
    provincia: provinciaMunicipi,
    poblacio: municipiDirectori.poblacio ?? null,
    documents: sortida.resum.documents,
    seccions: sortida.resum.seccions,
    amb_dades: sortida.resum.amb_dades,
    actualitzat: sortida.resum.actualitzat ?? sortida.revisat,
    revisat: sortida.revisat,
    // Portal i web oficials: la fitxa en markdown i el JSON-LD els enllacen
    // com a `sameAs` (decisio 75).
    portal: portal.url ?? null,
    web: municipiDirectori.web ?? null,
    cob: dimensions.cob,
    fres: dimensions.fres,
    lect: dimensions.lect,
    fonts: dimensions.fonts,
  }
  resums[ine] = {
    slug: dadesMunicipi.slug,
    nom: nomMunicipi,
    comarca: comarcaMunicipi,
    provincia: provinciaMunicipi,
    poblacio: municipiDirectori.poblacio ?? null,
    ...sortida.resum,
    revisat: sortida.revisat,
  }

  const resum = sortida.resum
  console.log(
    `${nomMunicipi} (${ine}): ${resum.seccions} seccions, ` +
      `${resum.amb_dades} amb documents, ${resum.amb_pagina} amb text de la pàgina, ` +
      `${resum.pagina_buida} amb la pàgina en blanc, ` +
      `${resum.documents} documents, ${resum.pagines} pàgines`
  )
}

await writeFile(resolve(DESTI, 'index.json'), `${JSON.stringify(mapa, null, 2)}\n`, 'utf8')

// Mapa petit per a la Pages Function de SEO (issue #70): no ha de llegir el
// resum.json sencer de 860 KB a cada petició d'un municipi.
await writeFile(resolve(DESTI, 'seo.json'), `${JSON.stringify(seo)}\n`, 'utf8')

// Novetats de tot Catalunya per a la portada (issue #73): els deu documents
// més recents i les xifres de l'última setmana.
const setmanaDes = new Date(Date.parse(`${AVUI}T00:00:00Z`) - 6 * 86400000)
  .toISOString()
  .slice(0, 10)
const alaSetmana = novetatsCatalunya.filter((n) => n.data >= setmanaDes)
const municipisSetmana = new Set(alaSetmana.map((n) => n.ine))
novetatsCatalunya.sort(
  (a, b) => b.data.localeCompare(a.data) || String(a.titol).localeCompare(String(b.titol), 'ca')
)
// Un document per municipi: si no, un ajuntament que penja vint anuncis el
// mateix dia ocupa la llista sencera.
const vistosPortada = new Set()
const topCatalunya = novetatsCatalunya
  .filter((n) => {
    if (vistosPortada.has(n.ine) || titolNet(n.titol, { url: n.url }).split(' ').length < 3) return false
    vistosPortada.add(n.ine)
    return true
  })
  .slice(0, 10)
await writeFile(
  resolve(DESTI, 'novetats-catalunya.json'),
  `${JSON.stringify({
    esquema: 1,
    generat: AVUI,
    setmana: {
      desde: setmanaDes,
      fins: AVUI,
      documents: alaSetmana.length,
      municipis: municipisSetmana.size,
    },
    novetats: topCatalunya.map((n) => ({
      id: n.id,
      tipus: n.tipus,
      titol: n.titol,
      data: n.data,
      seccio: n.seccio,
      url: n.url,
      estat: n.estat,
      ine: n.ine,
      nom: n.nom,
    })),
  })}\n`,
  'utf8'
)

// Fils Atom per comarca: els 30 documents més recents dels municipis de la
// comarca. Es desen com a fitxers estàtics (42), no per Function.
const slugComarca = (nom) =>
  String(nom)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
await mkdir(resolve(DESTI, 'comarques'), { recursive: true })
for (const [comarca, llista] of novetatsComarques) {
  llista.sort(
    (a, b) => b.data.localeCompare(a.data) || String(a.titol).localeCompare(String(b.titol), 'ca')
  )
  const top = llista.slice(0, 30)
  const slug = slugComarca(comarca)
  await writeFile(
    resolve(DESTI, 'comarques', `${slug}.xml`),
    atomFeed({
      titol: `Novetats de ${comarca} · MunicipIA`,
      id: `${SITE}/dades/comarques/${slug}.xml`,
      link: `${SITE}/?comarca=${encodeURIComponent(comarca)}`,
      self: `${SITE}/dades/comarques/${slug}.xml`,
      items: top.map((n) => ({
        ...n,
        titol: `${n.nom}: ${n.titol}`,
        enllac: `${SITE}/municipi/${n.ine}/document/${encodeURIComponent(n.id)}`,
      })),
      updated: top[0]?.data ?? AVUI,
    }),
    'utf8'
  )
}
// Cataleg public (sense expressions regulars) i matriu «qui te que» de tot
// Catalunya: un fitxer petit amb INE -> indices de `codis` que te publicats.
const matriuOoff = construeixMatriu(vistesOoff, CATALEG_OOFF)
await writeFile(resolve(DESTI, 'ooff-matriu.json'), `${JSON.stringify(matriuOoff)}\n`, 'utf8')
await writeFile(
  resolve(DESTI, 'ooff-cataleg.json'),
  `${JSON.stringify(catalegPublic(CATALEG_OOFF))}\n`,
  'utf8'
)
console.log(
  `Ordenances fiscals: vista estandarditzada en ${Object.keys(vistesOoff).length} municipis, ` +
    `matriu amb ${Object.keys(matriuOoff.municipis).length} municipis i ${matriuOoff.codis.length} codis.`
)
// Resum per municipi per als llistats i els badges del directori.
await writeFile(
  resolve(ARREL, 'web/public/dades/resum.json'),
  `${JSON.stringify(resums, null, 2)}\n`,
  'utf8'
)
// El directori sencer (458 KB) i el meta, que també és el peu de pàgina.
const directoriDades = JSON.parse(await readFile(resolve(DADES, 'municipis.json'), 'utf8'))
const metaDirectori = directoriDades.meta
// El mateix resum sense el detall que la portada i la fitxa no necessiten
// (per tipus, paraules, dates...). És el que demanen la portada, el llistat i
// la comparació amb municipis semblants: 237 KB en lloc de 1,2 MB, i arriba
// amb la resta de la fitxa perquè no deixi un buit que mogui el peu (CLS,
// issue #69). Porta prou camps perquè el llistat pugui pintar el directori
// sense carregar `municipis.json` al bundle.
const resumsCurt = {}
for (const municipi of directoriDades.municipis) {
  const ine = String(municipi.ine)
  const r = resums[ine]
  if (!r) continue
  resumsCurt[ine] = {
    slug: r.slug,
    nom: r.nom,
    comarca: r.comarca,
    provincia: r.provincia,
    poblacio: r.poblacio,
    documents: r.documents,
    pagines: r.pagines,
    seccions: r.seccions,
    amb_dades: r.amb_dades,
    cob: r.cob,
    fres: r.fres,
    lect: r.lect,
    fonts: r.fonts,
    plens_any: r.plens_any,
    revisat: r.revisat,
    ...posicioAlMapa(municipi),
  }
}
await writeFile(resolve(DESTI, 'resums-curt.json'), `${JSON.stringify(resumsCurt)}\n`, 'utf8')
// La capçalera del peu (font i llicència del directori), en un fitxer diminut:
// així `App.vue` no ha d'importar `municipis.json` sencer al bundle (issue #69).
await writeFile(resolve(DESTI, 'meta.json'), `${JSON.stringify(metaDirectori)}\n`, 'utf8')
console.log(`Web: ${totalDocs} documents amb text en ${municipis.size} municipis.`)

// Les estadistiques de portada surten del mateix resum: aixi qualsevol build
// les te, sense un pas extra que es pugui oblidar.
await import('./estadistiques.mjs')

// I les mètriques de cada municipi també: `indexa` esborra `web/public/dades/`
// sencer quan arrenca, i si `metriques` corria al seu costat (o abans del
// build, que torna a llançar `indexa`), les mètriques desapareixien i la
// secció «Quan publica» de la fitxa no es pintava mai.
await import('./metriques.mjs')
