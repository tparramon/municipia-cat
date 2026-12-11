#!/usr/bin/env node
// Converteix dades/<tipus>/<municipi> en el que consumeix la web:
// un index per municipi amb els tipus i grups, i un HTML per document.
// Els fitxers generats no es comitegen.

import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { marked } from 'marked'
import { reflueix } from '../lib/text.mjs'

marked.use({ gfm: true, renderer: { html: () => '' } })

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DADES = resolve(ARREL, 'dades')
const DESTI = resolve(ARREL, 'web/src/dades/balenya')

const NOMS_TIPUS = {
  'ordenances-fiscals': 'Ordenances fiscals',
  'planejament-urbanistic': 'Planejament urbanístic',
}

const MARCAPAGINA =
  /\*\*\[[A-Z0-9-]+ · p\. (\d+)\]\*\*|<!--\s*pàgina de l'escaneig (\d+)\s*-->/g

const frontmatter = (text) => {
  const bloc = text.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? ''
  const dades = {}
  for (const linia of bloc.split('\n')) {
    const parell = linia.match(/^([a-z_]+):\s*(.*)$/)
    if (parell) dades[parell[1]] = parell[2].replace(/^"|"$/g, '')
  }
  return dades
}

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

async function grupsDe(tipus, origen, index) {
  if (Array.isArray(index.ooff)) {
    const grups = [
      {
        nom: 'Ordenances',
        documents: index.ooff.map((d) => ({ ...d, estat: d.estat })),
      },
      {
        nom: 'Anuncis de modificació',
        documents: index.anuncis ?? [],
      },
    ]
    const exercicis = await exercicisDe(origen)
    if (exercicis.length > 0) grups.push({ nom: 'Resums per exercici', documents: exercicis })
    return grups
  }
  return [{ nom: 'Documents', documents: index.documents ?? [] }]
}

const municipis = new Map()

for (const tipusEntrada of await readdir(DADES, { withFileTypes: true })) {
  if (!tipusEntrada.isDirectory()) continue
  const tipus = tipusEntrada.name
  for (const munEntrada of await readdir(resolve(DADES, tipus), { withFileTypes: true })) {
    if (!munEntrada.isDirectory()) continue
    const origen = resolve(DADES, tipus, munEntrada.name)
    let index
    try {
      index = JSON.parse(await readFile(resolve(origen, '_index.json'), 'utf8'))
    } catch {
      continue
    }
    const ine = index.municipi.ine
    if (!municipis.has(ine)) {
      municipis.set(ine, { slug: munEntrada.name, municipi: index.municipi, tipus: [] })
    }
    municipis.get(ine).tipus.push({
      id: tipus,
      nom: NOMS_TIPUS[tipus] ?? tipus,
      resum: index.resum ?? {},
      revisat: index.revisat ?? null,
      grups: await grupsDe(tipus, origen, index),
      origen,
    })
  }
}

await rm(DESTI, { recursive: true, force: true })
await mkdir(DESTI, { recursive: true })

const mapa = {}
let totalDocs = 0

for (const [ine, dadesMunicipi] of municipis) {
  const destiMun = resolve(DESTI, dadesMunicipi.slug)
  await mkdir(resolve(destiMun, 'docs'), { recursive: true })
  mapa[ine] = dadesMunicipi.slug

  const tipusSortida = []
  for (const tipus of dadesMunicipi.tipus) {
    const grups = []
    for (const grup of tipus.grups) {
      const documents = []
      for (const doc of grup.documents) {
        if (!doc.extern && doc.fitxer) {
          const html = await htmlDe(resolve(tipus.origen, doc.fitxer))
          await writeFile(
            resolve(destiMun, 'docs', `${doc.id}.json`),
            `${JSON.stringify({ html })}\n`,
            'utf8'
          )
          totalDocs += 1
        }
        documents.push({
          id: doc.id,
          titol: doc.titol ?? null,
          estat: doc.estat ?? null,
          any: doc.any ?? doc.exercici ?? null,
          exercici: doc.exercici ?? null,
          pagines: doc.pagines ?? null,
          url: doc.url ?? null,
          dins_de: doc.dins_de ?? null,
          extern: Boolean(doc.extern),
          verificable: /^https:\/\/seu-e\.cat\/documents\//.test(doc.url ?? ''),
        })
      }
      grups.push({ nom: grup.nom, documents })
    }
    tipusSortida.push({ id: tipus.id, nom: tipus.nom, resum: tipus.resum, grups })
  }

  const sortida = {
    slug: dadesMunicipi.slug,
    municipi: dadesMunicipi.municipi,
    revisat: dadesMunicipi.tipus.map((t) => t.revisat).filter(Boolean).sort().pop() ?? null,
    tipus: tipusSortida,
  }
  await writeFile(
    resolve(destiMun, 'index.json'),
    `${JSON.stringify(sortida, null, 2)}\n`,
    'utf8'
  )
  const resumTipus = tipusSortida
    .map((t) => `${t.nom} (${t.grups.reduce((s, g) => s + g.documents.length, 0)})`)
    .join(', ')
  console.log(`${dadesMunicipi.municipi.nom} (${ine}): ${resumTipus}`)
}

await writeFile(resolve(DESTI, 'index.json'), `${JSON.stringify(mapa, null, 2)}\n`, 'utf8')
console.log(`Web: ${totalDocs} documents en ${municipis.size} municipis.`)
