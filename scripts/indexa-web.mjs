#!/usr/bin/env node
// Converteix dades/balenya en el que consumeix la web: un index i un HTML per document.
// Els fitxers generats no es comitegen: es reconstrueixen a cada build.

import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { marked } from 'marked'

marked.use({ gfm: true, renderer: { html: () => '' } })

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const ORIGEN = resolve(ARREL, 'dades/balenya')
const DESTI = resolve(ARREL, 'web/src/dades/balenya')

const index = JSON.parse(await readFile(resolve(ORIGEN, '_index.json'), 'utf8'))

const MARCAPAGINA = /\*\*\[[A-Z0-9-]+ · p\. (\d+)\]\*\*/g

async function htmlDe(fitxer) {
  const text = await readFile(resolve(ORIGEN, fitxer), 'utf8')
  const cos = text.replace(/^---\n[\s\S]*?\n---\n/, '')
  const ambMarques = cos.replace(MARCAPAGINA, '§§PAGINA:$1§§')
  return marked
    .parse(ambMarques)
    .replace(
      /§§PAGINA:(\d+)§§/g,
      (_, p) => `<span class="marca-pagina" id="p${p}" data-pagina="${p}">pàg. ${p}</span>`
    )
}

const docs = [
  ...index.ooff.map((d) => ({ ...d, tipus: 'ooff' })),
  ...index.anuncis.map((d) => ({ ...d, tipus: 'anunci' })),
]

await rm(DESTI, { recursive: true, force: true })
await mkdir(resolve(DESTI, 'docs'), { recursive: true })

const resum = { ...index.resum, total: docs.length }

for (const doc of docs) {
  const html = await htmlDe(doc.fitxer)
  const desti = resolve(DESTI, 'docs', `${doc.id}.json`)
  await mkdir(dirname(desti), { recursive: true })
  await writeFile(desti, `${JSON.stringify({ html })}\n`, 'utf8')
}

const sortida = {
  municipi: index.municipi,
  font: index.font,
  revisat: index.revisat,
  resum,
  ooff: index.ooff.map((d) => ({ ...d, tipus: 'ooff' })),
  anuncis: index.anuncis.map((d) => ({ ...d, tipus: 'anunci' })),
}

await writeFile(resolve(DESTI, 'index.json'), `${JSON.stringify(sortida, null, 2)}\n`, 'utf8')

console.log(`Web: ${docs.length} documents indexats per a ${index.municipi.nom}.`)
