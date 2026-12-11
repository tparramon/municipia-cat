#!/usr/bin/env node
// Converteix dades/<municipi> en el que consumeix la web: un index per municipi
// i un HTML per document. Els fitxers generats no es comitegen.

import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { marked } from 'marked'

marked.use({ gfm: true, renderer: { html: () => '' } })

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DADES = resolve(ARREL, 'dades')
const DESTI = resolve(ARREL, 'web/src/dades/balenya')

const MARCAPAGINA = /\*\*\[[A-Z0-9-]+ · p\. (\d+)\]\*\*/g

async function htmlDe(origen, fitxer) {
  const text = await readFile(resolve(origen, fitxer), 'utf8')
  const cos = text.replace(/^---\n[\s\S]*?\n---\n/, '')
  const ambMarques = cos.replace(MARCAPAGINA, '§§PAGINA:$1§§')
  return marked
    .parse(ambMarques)
    .replace(
      /§§PAGINA:(\d+)§§/g,
      (_, p) => `<span class="marca-pagina" id="p${p}" data-pagina="${p}">pàg. ${p}</span>`
    )
}

const frontmatter = (text) => {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/)
  if (!m) return {}
  const dades = {}
  for (const linia of m[1].split('\n')) {
    const parell = linia.match(/^([a-z_]+):\s*(.*)$/)
    if (parell) dades[parell[1]] = parell[2].replace(/^"|"$/g, '')
  }
  return dades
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
      exercici: Number(dades.exercici),
      data_publicacio: dades.data_publicacio || null,
      vigent: dades.vigent === 'true',
      resum: dades.resum || null,
      cido: dades.cido || null,
    })
  }
  return llista.sort((a, b) => b.exercici - a.exercici)
}

const carpetes = (await readdir(DADES, { withFileTypes: true })).filter((e) => e.isDirectory())

await rm(DESTI, { recursive: true, force: true })
await mkdir(DESTI, { recursive: true })

const mapa = {}
let totalDocs = 0

for (const entrada of carpetes) {
  const origen = resolve(DADES, entrada.name)
  let index
  try {
    index = JSON.parse(await readFile(resolve(origen, '_index.json'), 'utf8'))
  } catch {
    continue
  }

  const ine = index.municipi.ine
  mapa[ine] = entrada.name

  const destiMunicipi = resolve(DESTI, entrada.name)
  await mkdir(resolve(destiMunicipi, 'docs'), { recursive: true })

  const docs = [
    ...index.ooff.map((d) => ({ ...d, tipus: 'ooff' })),
    ...index.anuncis.map((d) => ({ ...d, tipus: 'anunci' })),
  ]

  for (const doc of docs) {
    const html = await htmlDe(origen, doc.fitxer)
    await writeFile(
      resolve(destiMunicipi, 'docs', `${doc.id}.json`),
      `${JSON.stringify({ html })}\n`,
      'utf8'
    )
  }
  totalDocs += docs.length

  const exercicis = await exercicisDe(origen)
  const sortida = {
    slug: entrada.name,
    municipi: index.municipi,
    font: index.font,
    revisat: index.revisat,
    resum: { ...index.resum, total: docs.length },
    exercicis,
    ooff: index.ooff.map((d) => ({ ...d, tipus: 'ooff' })),
    anuncis: index.anuncis.map((d) => ({ ...d, tipus: 'anunci' })),
  }

  await writeFile(
    resolve(destiMunicipi, 'index.json'),
    `${JSON.stringify(sortida, null, 2)}\n`,
    'utf8'
  )
  console.log(`${entrada.name} (${ine}): ${docs.length} documents, ${exercicis.length} exercicis`)
}

await writeFile(resolve(DESTI, 'index.json'), `${JSON.stringify(mapa, null, 2)}\n`, 'utf8')
console.log(`Web: ${totalDocs} documents en ${Object.keys(mapa).length} municipis.`)
