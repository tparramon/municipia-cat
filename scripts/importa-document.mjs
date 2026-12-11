#!/usr/bin/env node
// Importa un document ja transcrit a dades/<tipus>/<municipi>/documents/ i
// reconstrueix l'index del tipus.
//
// Us: node scripts/importa-document.mjs --tipus planejament-urbanistic \
//      --municipi 08017 --id NNSS-2005 --fitxer "<ruta .md>" [--url "<url>"]

import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DADES = resolve(ARREL, 'dades')
const REVISAT = '2026-12-11'

const arg = (nom) => {
  const i = process.argv.indexOf(`--${nom}`)
  return i > -1 ? process.argv[i + 1] : null
}

const tipus = arg('tipus')
const ine = arg('municipi')
const id = arg('id')
const fitxer = arg('fitxer')
const url = arg('url')
if (!tipus || !ine || !id || !fitxer) {
  console.error('Falten arguments: --tipus --municipi --id --fitxer')
  process.exit(2)
}

const neteja = (v) => String(v ?? '').replace(/^"|"$/g, '').trim()

const parsejaFrontmatter = (text) => {
  const bloc = text.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? ''
  const dades = {}
  for (const linia of bloc.split('\n')) {
    const parell = linia.match(/^([a-z_]+):\s*(.*)$/)
    if (parell) dades[parell[1]] = neteja(parell[2])
  }
  return dades
}

const municipis = JSON.parse(await readFile(resolve(DADES, 'municipis.json'), 'utf8')).municipis
const municipi = municipis.find((m) => m.ine === ine)
if (!municipi) throw new Error(`El codi ${ine} no és al directori de municipis.`)

const origen = await readFile(resolve(fitxer), 'utf8')
const meta = parsejaFrontmatter(origen)
const cos = origen.replace(/^---\n[\s\S]*?\n---\n/, '').trim()

const pagines = (origen.match(/pàgina de l'escaneig/gi) ?? []).length || null
const any = (meta.title ?? '').match(/\b(19|20)\d{2}\b/)?.[0] ?? null
const titol = (meta.title ?? id).replace(/\s+/g, ' ').trim()

const frontmatter = [
  '---',
  `id: ${id}`,
  `tipus: ${tipus}`,
  `municipi: "${ine}"`,
  `titol: ${JSON.stringify(titol)}`,
  'estat: publicada',
  any ? `any: ${any}` : null,
  pagines ? `pagines: ${pagines}` : null,
  `extraccio: ${meta.transcripcio ? 'ocr' : 'text-natiu'}`,
  meta.origen ? `fitxer: ${JSON.stringify(meta.origen)}` : null,
  url ? `url: ${JSON.stringify(url)}` : null,
  `revisat: "${REVISAT}"`,
  '---',
  '',
]
  .filter((l) => l !== null)
  .join('\n')

const carpeta = resolve(DADES, tipus, slugDe(municipi))

function slugDe(m) {
  return m.nom
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '')
}

await mkdir(resolve(carpeta, 'documents'), { recursive: true })
await writeFile(resolve(carpeta, 'documents', `${id}.md`), `${frontmatter}${cos}\n`, 'utf8')

const yamlMunicipi = [
  '---',
  `ine: "${ine}"`,
  `nom: ${JSON.stringify(municipi.nom)}`,
  `comarca: ${JSON.stringify(municipi.comarca)}`,
  `provincia: ${JSON.stringify(municipi.provincia)}`,
  `tipus: ${tipus}`,
  `revisat: "${REVISAT}"`,
  '---',
  '',
].join('\n')
await writeFile(resolve(carpeta, '_municipi.yaml'), yamlMunicipi, 'utf8')

// Reconstrucció de l'index del tipus a partir dels fitxers
const documents = []
for (const entrada of (await readdir(resolve(carpeta, 'documents'))).filter((f) => f.endsWith('.md'))) {
  const d = parsejaFrontmatter(await readFile(resolve(carpeta, 'documents', entrada), 'utf8'))
  documents.push({
    id: d.id,
    titol: d.titol,
    estat: d.estat,
    any: d.any ? Number(d.any) : null,
    pagines: d.pagines ? Number(d.pagines) : null,
    url: d.url ?? null,
    fitxer: `documents/${entrada}`,
  })
}
documents.sort((a, b) => (b.any ?? 0) - (a.any ?? 0))

const index = {
  municipi: { ine, nom: municipi.nom, comarca: municipi.comarca, provincia: municipi.provincia },
  tipus,
  revisat: REVISAT,
  resum: {
    documents: documents.length,
    pagines: documents.reduce((s, d) => s + (d.pagines ?? 0), 0),
  },
  documents,
}
await writeFile(resolve(carpeta, '_index.json'), `${JSON.stringify(index, null, 2)}\n`, 'utf8')

console.log(`${municipi.nom} · ${tipus}: ${documents.length} documents, ${index.resum.pagines} pàgines.`)
