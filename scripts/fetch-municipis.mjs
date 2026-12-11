#!/usr/bin/env node
// Regenera web/src/data/municipis.json a partir de les dades obertes de la Generalitat.
// Us: node scripts/fetch-municipis.mjs

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DESTI = resolve(ARREL, 'dades/municipis.json')

const FONT = {
  id: '6nei-4b44',
  nom: 'Dades generals dels ens locals de Catalunya',
  organisme: 'Generalitat de Catalunya',
  url: 'https://analisi.transparenciacatalunya.cat/d/6nei-4b44',
  llicencia: 'CC-BY 4.0',
}

const CAMPS = [
  'codi_municipi',
  'municipi',
  'comarca',
  'provincia',
  'cens',
  'any_cens',
  'web',
  'e_mail',
  'superficie',
  'latitud',
  'longitud',
  'codipostal',
  'ordenacio_alfabetica',
  'gentilici',
  'partit_judicial',
]

const endpoint = `https://analisi.transparenciacatalunya.cat/resource/${FONT.id}.json`
const consulta = [
  `$where=${encodeURIComponent("nomtipus='Municipis'")}`,
  '$limit=5000',
  `$select=${CAMPS.join(',')}`,
].join('&')

const num = (valor) => {
  if (valor === null || valor === undefined || valor === '') return null
  const n = Number(valor)
  return Number.isFinite(n) ? n : null
}

const text = (valor) => {
  const net = String(valor ?? '').trim()
  return net === '' ? null : net
}

const enllac = (valor) => {
  const net = text(valor)
  if (!net) return null
  return /^https?:\/\//i.test(net) ? net : `https://${net}`
}

const municipi = (fila) => ({
  ine: fila.codi_municipi.slice(0, 5),
  nom: fila.municipi,
  ordenacio: text(fila.ordenacio_alfabetica) ?? fila.municipi,
  comarca: fila.comarca,
  provincia: fila.provincia,
  poblacio: num(fila.cens),
  any_poblacio: num(fila.any_cens),
  superficie: num(fila.superficie),
  codi_postal: text(fila.codipostal),
  gentilici: text(fila.gentilici),
  partit_judicial: text(fila.partit_judicial),
  web: enllac(fila.web),
  correu: text(fila.e_mail),
  lat: num(fila.latitud),
  lon: num(fila.longitud),
})

const resposta = await fetch(`${endpoint}?${consulta}`)
if (!resposta.ok) {
  throw new Error(`La font ha respost ${resposta.status}`)
}

const files = await resposta.json()
if (!Array.isArray(files) || files.length === 0) {
  throw new Error('La font no ha retornat cap municipi')
}

const municipis = files
  .map(municipi)
  .filter((m) => m.ine && m.nom)
  .sort((a, b) => a.ordenacio.localeCompare(b.ordenacio, 'ca'))

const vists = new Set()
for (const m of municipis) {
  if (vists.has(m.ine)) throw new Error(`Codi INE duplicat: ${m.ine}`)
  vists.add(m.ine)
}

const comarques = [...new Set(municipis.map((m) => m.comarca))].sort((a, b) =>
  a.localeCompare(b, 'ca')
)

const sortida = {
  meta: {
    ...FONT,
    descarregat: new Date().toISOString().slice(0, 10),
    total_municipis: municipis.length,
    total_comarques: comarques.length,
  },
  comarques,
  municipis,
}

await mkdir(dirname(DESTI), { recursive: true })
await writeFile(DESTI, `${JSON.stringify(sortida, null, 2)}\n`, 'utf8')

console.log(
  `Escrits ${municipis.length} municipis i ${comarques.length} comarques a ${DESTI}`
)
