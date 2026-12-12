// Converteix `dades/<tipus>/<municipi>/` + el cataleg del portal en el que
// consumeix la web:
//
//   web/src/dades/index.json            mapa ine -> slug dels municipis
//   web/src/dades/<slug>/index.json     arbre del portal (families > blocs > seccions)
//   web/src/dades/<slug>/docs/<id>.json text de cada document en HTML
//   web/src/dades/<slug>/taules/<t>.json taules grans (pressupostos, plantilles)
//
// Els fitxers generats no es comitegen.

import { readFileSync } from 'node:fs'
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { marked } from 'marked'
import { reflueix } from '../lib/text.mjs'

marked.use({ gfm: true, renderer: { html: () => '' } })

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DADES = resolve(ARREL, 'dades')
const CATALEG = resolve(ARREL, 'ingest/cataleg/transparencia.json')
const DESTI = resolve(ARREL, 'web/src/dades')

const NOMS_TIPUS = {
  'ordenances-fiscals': 'Ordenances fiscals',
  'planejament-urbanistic': 'Planejament urbanístic',
  'actes-de-ple': 'Actes de Ple',
  'ordenances-reguladores': 'Ordenances reguladores i reglaments',
  'convocatories-personal': 'Convocatòries de personal',
  'resultats-personal': 'Resultats de les convocatòries',
  'convocatories-subvencions': 'Convocatòries de subvencions i ajuts',
  'calendaris-padrons': 'Calendaris i padrons fiscals',
  cartipas: 'Cartipàs',
  estatuts: 'Estatuts',
  'plecs-clausules': 'Plecs de clàusules generals',
  'convenis-personal': 'Convenis de personal',
  'tipus-impositius': 'Tipus impositius',
  pressupost: 'Pressupost',
  'pressupost-despeses': 'Pressupost: despeses per programa',
  'pressupost-despeses-economica': 'Pressupost: despeses per capítol',
  'liquidacio-despeses': 'Liquidació: despeses per programa',
  'liquidacio-despeses-economica': 'Liquidació: despeses per capítol',
  'liquidacio-capitols': 'Liquidació: execució per capítols',
  'convenis-col-laboracio': 'Convenis de col·laboració',
  'tipus-impositius': 'Tipus impositius',
  'dades-generals': "Dades generals de l'ens",
  'dades-administracio': "Dades d'e-Administració",
  'padro-habitants': 'Padró municipal d’habitants',
  organismes: 'Organismes',
  'carrecs-electes': 'Càrrecs electes',
  'cost-efectiu': 'Cost efectiu dels serveis',
  endeutament: 'Endeutament',
  'indicadors-economics': 'Indicadors de gestió econòmica',
  pmp: 'Període mitjà de pagament',
  estabilitat: 'Estabilitat pressupostària',
  'pressupost-ingressos': 'Pressupost: ingressos',
  'liquidacio-ingressos': 'Liquidació: ingressos',
  'subvencions-atorgades': 'Subvencions atorgades',
}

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

const MARCAPAGINA =
  /\*\*\[[A-Z0-9-]+ · p\. (\d+)\]\*\*|<!--\s*pàgina(?: de l'escaneig)?\s+(\d+)[^>]*-->/g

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

async function htmlDe(cami) {
  const text = await readFile(cami, 'utf8')
  const cos = text.replace(/^---\n[\s\S]*?\n---\n/, '')
  const ambMarques = cos.replace(MARCAPAGINA, (_, a, b) => `§§PAGINA:${a ?? b}§§`)
  return marked
    .parse(reflueix(ambMarques))
    .replace(
      /§§PAGINA:(\d+)§§/g,
      (_, p) => `<span class="marca-pagina" id="p${p}" data-pagina="${p}">pàg. ${p}</span>`
    )
}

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
async function grupsDe(tipus, origen, index) {
  if (Array.isArray(index.ooff)) {
    const grups = [{ nom: 'Ordenances', documents: index.ooff.map((d) => ({ ...d })) }]
    if (index.anuncis?.length) grups.push({ nom: 'Anuncis de modificació', documents: index.anuncis })
    const exercicis = await exercicisDe(origen)
    if (exercicis.length > 0) grups.push({ nom: 'Resums per exercici', documents: exercicis })
    return grups
  }
  if (Array.isArray(index.documents)) {
    return [{ nom: NOMS_TIPUS[tipus] ?? 'Documents', documents: index.documents }]
  }
  return []
}

const normalitza = (doc) => ({
  id: doc.id,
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
  extern: Boolean(doc.extern),
})

// 1. Descobrir quins tipus te cada municipi.
const municipis = new Map()

for (const entrada of await readdir(DADES, { withFileTypes: true })) {
  if (!entrada.isDirectory()) continue
  const tipus = entrada.name
  for (const munEntrada of await readdir(resolve(DADES, tipus), { withFileTypes: true })) {
    if (!munEntrada.isDirectory()) continue
    const origen = resolve(DADES, tipus, munEntrada.name)
    let index
    let meta
    let taula = null
    try {
      index = JSON.parse(await readFile(resolve(origen, '_index.json'), 'utf8'))
      meta = yamlPla(await readFile(resolve(origen, '_municipi.yaml'), 'utf8'))
    } catch {
      continue
    }
    try {
      taula = JSON.parse(await readFile(resolve(origen, '_taula.json'), 'utf8'))
    } catch {
      taula = null
    }
    const ine = index.municipi?.ine ?? meta.ine
    if (!ine) continue
    if (!municipis.has(ine)) {
      municipis.set(ine, {
        slug: munEntrada.name,
        municipi: index.municipi ?? { ine, nom: meta.nom, comarca: meta.comarca, provincia: meta.provincia },
        tipus: [],
      })
    }
    municipis.get(ine).tipus.push({
      id: tipus,
      nom: NOMS_TIPUS[tipus] ?? nomDeSeccio(meta.seccio ?? index.font?.seccio) ?? tipus,
      seccio: meta.seccio ?? index.font?.seccio ?? null,
      resum: index.resum ?? {},
      revisat: index.revisat ?? null,
      index,
      grups: taula || tipus === 'pagina-portal' ? [] : await grupsDe(tipus, origen, index),
      origen,
      taula,
    })
  }
}

// 2. Escriure la sortida.
await rm(DESTI, { recursive: true, force: true })
await mkdir(DESTI, { recursive: true })

const cataleg = JSON.parse(await readFile(CATALEG, 'utf8'))
const mapa = {}
const resums = {}
let totalDocs = 0

for (const [ine, dadesMunicipi] of municipis) {
  const destiMun = resolve(DESTI, dadesMunicipi.slug)
  await mkdir(resolve(destiMun, 'docs'), { recursive: true })
  await mkdir(resolve(destiMun, 'taules'), { recursive: true })
  mapa[ine] = dadesMunicipi.slug

  const perSeccio = new Map()
  for (const tipus of dadesMunicipi.tipus) {
    if (tipus.seccio) perSeccio.set(tipus.seccio, [...(perSeccio.get(tipus.seccio) ?? []), tipus])
  }

  // Les pagines del portal aporten text propi i documents enllacats a ma. Un
  // sol tipus (`pagina-portal`) cobreix les 135 seccions, per aixo cada
  // document declara la seva seccio i aqui es reparteix.
  const pagines = new Map()
  for (const tipus of dadesMunicipi.tipus) {
    if (tipus.id !== 'pagina-portal') continue
    for (const doc of tipus.index?.documents ?? []) {
      if (!doc.seccio) continue
      const entrada = pagines.get(doc.seccio) ?? { pagina: null, documents: [] }
      if (doc.classe === 'pagina') entrada.pagina = doc
      else entrada.documents.push(doc)
      pagines.set(doc.seccio, entrada)
    }
  }

  const origenPagines = resolve(DADES, 'pagina-portal', dadesMunicipi.slug)

  async function desaText(doc, origen) {
    if (doc.extern || !doc.id || !doc.fitxer) return
    const cami = resolve(origen, doc.fitxer)
    try {
      const html = await htmlDe(cami)
      await writeFile(
        resolve(destiMun, 'docs', `${doc.id}.json`),
        `${JSON.stringify({ html, tipus: doc.tipus ?? '' })}\n`,
        'utf8'
      )
      totalDocs += 1
    } catch {
      /* document sense text desat */
    }
  }

  let seccionsAmbDades = 0
  let seccionsAmbPagina = 0
  let seccionsTotals = 0
  let documentsTotals = 0
  let paginesTotals = 0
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
        let nDocuments = 0

        for (const tipus of entrades) {
          mode = tipus.taula ? 'taula' : 'documents'
          resumSeccio = { ...(resumSeccio ?? {}), ...tipus.resum }
          if (tipus.taula) {
            await writeFile(
              resolve(destiMun, 'taules', `${tipus.id}.json`),
              `${JSON.stringify(tipus.taula)}\n`,
              'utf8'
            )
          }
          for (const grup of tipus.grups) {
            const documents = []
            for (const doc of grup.documents) {
              const net = normalitza(doc)
              await desaText({ ...net, fitxer: net.fitxer ?? `documents/${net.id}.md` }, tipus.origen)
              documents.push(net)
              if (net.estat === 'extret' || net.estat === 'publicada' || net.extern) nDocuments += 1
            }
            grups.push({ nom: grup.nom, documents })
          }
        }

        // Les pagines del portal: documents penjats a ma i text propi.
        const pagina = pagines.get(seccio.id)
        let nPortal = 0
        if (pagina) {
          const docsPortal = []
          for (const doc of pagina.documents) {
            const net = normalitza(doc)
            await desaText(net, origenPagines)
            docsPortal.push(net)
            if (net.estat === 'extret' || net.estat === 'duplicat') nPortal += 1
          }
          if (docsPortal.length > 0) {
            grups.push({ nom: 'Documents de la pàgina oficial', documents: docsPortal })
          }
          if (pagina.pagina?.estat === 'extret') {
            const net = normalitza(pagina.pagina)
            await desaText(net, origenPagines)
            grups.push({ nom: 'Text de la pàgina oficial', documents: [net] })
          }
        }

        documentsTotals += nDocuments + nPortal
        paginesTotals += resumSeccio?.pagines ?? 0
        for (const doc of pagina?.documents ?? []) {
          if (doc.estat === 'extret') paginesTotals += doc.pagines ?? 0
        }

        // Quatre estats: documents transcrits, nomes el text de la pagina, una
        // seccio amb dataset pero res llegible, o cap dada publicada.
        const teDades =
          nDocuments > 0 ||
          nPortal > 0 ||
          (mode === 'taula' && (resumSeccio?.total ?? 0) > 0)
        const tePagina = pagina?.pagina?.estat === 'extret'
        const estat = teDades
          ? 'amb-dades'
          : tePagina
            ? 'amb-pagina'
            : entrades.length > 0
              ? 'sense-text'
              : 'sense-dades'
        if (teDades) seccionsAmbDades += 1
        else if (tePagina) seccionsAmbPagina += 1

        seccions.push({
          id: seccio.id,
          slug: slugDe(seccio.id),
          nom: seccio.nom,
          url: seccio.url.replace('{slug}', dadesMunicipi.slug),
          estat,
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
        })
      }
      blocs.push({
        id: bloc.id,
        nom: bloc.nom,
        url: bloc.url.replace('{slug}', dadesMunicipi.slug),
        ambDades: seccions.filter((s) => s.estat === 'amb-dades').length,
        seccions,
      })
    }
    families.push({
      id: familia.id,
      nom: familia.nom,
      url: familia.url.replace('{slug}', dadesMunicipi.slug),
      ambDades: blocs.reduce((n, b) => n + b.ambDades, 0),
      blocs,
    })
  }

  const sortida = {
    slug: dadesMunicipi.slug,
    municipi: dadesMunicipi.municipi,
    revisat: dadesMunicipi.tipus.map((t) => t.revisat).filter(Boolean).sort().pop() ?? null,
    portal: {
      url: `https://seu-e.cat/ca/web/${dadesMunicipi.slug}/govern-obert-i-transparencia`,
      plataforma: 'seu-e',
      cataleg: cataleg.versio,
    },
    resum: {
      seccions: seccionsTotals,
      amb_dades: seccionsAmbDades,
      amb_pagina: seccionsAmbPagina,
      documents: documentsTotals,
      pagines: paginesTotals,
    },
    families,
  }

  await writeFile(resolve(destiMun, 'index.json'), `${JSON.stringify(sortida)}\n`, 'utf8')
  resums[ine] = {
    slug: dadesMunicipi.slug,
    nom: dadesMunicipi.municipi.nom,
    ...sortida.resum,
    revisat: sortida.revisat,
  }

  const resum = sortida.resum
  console.log(
    `${dadesMunicipi.municipi.nom} (${ine}): ${resum.seccions} seccions, ` +
      `${resum.amb_dades} amb documents, ${resum.amb_pagina} amb text de la pàgina, ` +
      `${resum.documents} documents, ${resum.pagines} pàgines`
  )
}

await writeFile(resolve(DESTI, 'index.json'), `${JSON.stringify(mapa, null, 2)}\n`, 'utf8')
// Resum per municipi per als llistats i els badges del directori.
await writeFile(
  resolve(ARREL, 'web/src/dades/resum.json'),
  `${JSON.stringify(resums, null, 2)}\n`,
  'utf8'
)
console.log(`Web: ${totalDocs} documents amb text en ${municipis.size} municipis.`)

// Les estadistiques de portada surten del mateix resum: aixi qualsevol build
// les te, sense un pas extra que es pugui oblidar.
await import('./estadistiques.mjs')
