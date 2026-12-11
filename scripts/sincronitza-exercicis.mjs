#!/usr/bin/env node
// Baixa els resums anuals d'ordenances fiscals del dataset obert de l'AOC
// i escriu dades/<municipi>/exercicis/<any>.md
//
// El dataset es el mateix per a tots els municipis de Catalunya; el que canvia
// es el CODI_ENS, que son els 5 digits del codi INE mes un sufix.
//
// Us: node scripts/sincronitza-exercicis.mjs [--municipi 08017]

import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DADES = resolve(ARREL, 'dades')
const DATASET = 'agn-n-ordenances-fiscals'
const RESOURCE = 'dbfe266c-da98-4f4c-9296-b16f40e6b23f'
const API = 'https://dadesobertes.seu-e.cat/api/3/action/datastore_search'
const PAGINA = 1000
const REVISAT = '2026-12-11'

const argMunicipi = (() => {
  const i = process.argv.indexOf('--municipi')
  return i > -1 ? process.argv[i + 1] : null
})()

// El CODI_ENS ha perdut els zeros a l'esquerra en alguna carrega.
const ineDe = (codiEns) => String(codiEns).padStart(10, '0').slice(0, 5)

const anyDe = (resum) => {
  const m = String(resum).match(/(\d{4})/)
  return m ? Number(m[1]) : null
}

const dataDe = (valor) => (valor ? String(valor).slice(0, 10) : null)

async function totsElsRegistres() {
  const tots = []
  let offset = 0
  for (;;) {
    const resposta = await fetch(`${API}?resource_id=${RESOURCE}&limit=${PAGINA}&offset=${offset}`)
    if (!resposta.ok) throw new Error(`El dataset ha respost ${resposta.status}`)
    const json = await resposta.json()
    if (!json.success) throw new Error('El dataset ha retornat un error')
    tots.push(...json.result.records)
    if (json.result.records.length < PAGINA) break
    offset += PAGINA
  }
  return tots
}

function frontmatter(d) {
  const linies = ['---', `exercici: ${d.exercici}`]
  linies.push(`data_publicacio: ${JSON.stringify(d.data_publicacio ?? '')}`)
  linies.push(`vigent: ${d.vigent}`)
  linies.push(`resum: ${JSON.stringify(d.resum)}`)
  linies.push(`cido: ${JSON.stringify(d.cido ?? '')}`)
  linies.push(`registre: ${d.registre}`)
  linies.push(`codi_ens: ${JSON.stringify(String(d.codi_ens))}`)
  linies.push(`dataset: ${DATASET}`)
  linies.push(`revisat: ${JSON.stringify(REVISAT)}`)
  linies.push('---', '')
  return linies.join('\n')
}

const registres = await totsElsRegistres()
console.log(`Dataset: ${registres.length} registres`)

const perIne = new Map()
for (const registre of registres) {
  const ine = ineDe(registre['CODI_ENS'])
  if (!perIne.has(ine)) perIne.set(ine, [])
  perIne.get(ine).push(registre)
}

const carpetes = []
for (const tipus of await readdir(DADES, { withFileTypes: true })) {
  if (!tipus.isDirectory() || tipus.name !== 'ordenances-fiscals') continue
  for (const municipi of await readdir(resolve(DADES, tipus.name), { withFileTypes: true })) {
    if (!municipi.isDirectory()) continue
    carpetes.push({ tipus: tipus.name, nom: municipi.name })
  }
}
let escrits = 0

for (const carpeta of carpetes) {
  const camiMunicipi = resolve(DADES, carpeta.tipus, carpeta.nom, '_municipi.yaml')
  let ine
  try {
    const text = await readFile(camiMunicipi, 'utf8')
    ine = text.match(/^ine:\s*"?(\d{5})"?/m)?.[1]
  } catch {
    continue
  }
  if (!ine) continue
  if (argMunicipi && argMunicipi !== ine) continue

  const propis = perIne.get(ine) ?? []
  if (propis.length === 0) {
    console.log(`${carpeta.nom} (${ine}): cap registre al dataset`)
    continue
  }

  const anys = new Map()
  for (const registre of propis) {
    const exercici = anyDe(registre.RESUM)
    if (!exercici) continue
    anys.set(exercici, registre)
  }

  for (const [exercici, registre] of anys) {
    const desti = resolve(DADES, carpeta.tipus, carpeta.nom, 'exercicis', `${exercici}.md`)
    const dades = {
      exercici,
      data_publicacio: dataDe(registre.DATA_PUB),
      vigent: String(registre.VIGENT).toLowerCase() === 'true',
      resum: registre.RESUM,
      cido: registre['ENLLAÇ'] ?? null,
      registre: registre._id,
      codi_ens: registre['CODI_ENS'],
    }
    const cos = [
      `# Exercici ${exercici}`,
      '',
      dades.resum ?? '',
      '',
      `- Publicat: ${dades.data_publicacio ?? 'desconegut'}`,
      `- Vigent segons el portal: ${dades.vigent ? 'si' : 'no'}`,
      dades.cido ? `- Fitxa oficial: ${dades.cido}` : '',
      '',
    ]
      .filter((l) => l !== null)
      .join('\n')
    await mkdir(dirname(desti), { recursive: true })
    await writeFile(desti, `${frontmatter(dades)}${cos}\n`, 'utf8')
    escrits += 1
  }

  console.log(
    `${carpeta.nom} (${ine}): ${anys.size} exercicis (${[...anys.keys()].sort().join(', ')})`
  )
}

console.log(`Escrits ${escrits} fitxers d'exercici.`)
