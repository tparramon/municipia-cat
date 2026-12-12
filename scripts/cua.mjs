// Cua d'ingesta massiva.
//
// Ordena els municipis de menys de 10.000 habitants que encara no tenen res
// ingerit i en treu els següents. El progrés es llegeix de `dades/`, que és la
// font de veritat: un municipi deixa de ser pendent quan té actes o pàgines.
//
//   node scripts/cua.mjs            # els 10 següents, un per línia
//   node scripts/cua.mjs --limit 25 # els 25 següents
//   node scripts/cua.mjs --resum    # quants en falten i quants estan fets

import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DADES = resolve(ARREL, 'dades')
const LIMIT_HABITANTS = 10000

const directori = JSON.parse(readFileSync(resolve(DADES, 'municipis.json'), 'utf8'))

const slugDe = (nom) =>
  String(nom)
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

// Un municipi compta com a ingerit si té alguna carpeta a dades/. Es mira el
// disc, no l'índex de la web: la cua ha de poder córrer en un checkout net,
// abans de generar res.
const slugsAmbDades = new Set()
for (const tipus of readdirSync(DADES)) {
  let fills
  try {
    fills = readdirSync(resolve(DADES, tipus), { withFileTypes: true })
  } catch {
    continue
  }
  for (const fill of fills) {
    if (fill.isDirectory() && existsSync(resolve(DADES, tipus, fill.name, '_index.json'))) {
      slugsAmbDades.add(fill.name)
    }
  }
}

const ingerits = new Set(
  directori.municipis.filter((m) => slugsAmbDades.has(slugDe(m.nom))).map((m) => m.ine)
)

// Els que han fallat sempre (sense portal a seu-e, per exemple) no es tornen a
// intentar sols: queden amb el motiu i es poden repescar a mà esborrant-los
// d'aquest fitxer.
const errors = existsSync(resolve(DADES, 'ingesta-errors.json'))
  ? JSON.parse(readFileSync(resolve(DADES, 'ingesta-errors.json'), 'utf8'))
  : {}

const pendents = directori.municipis
  .filter((m) => (m.poblacio ?? 0) < LIMIT_HABITANTS)
  .filter((m) => !ingerits.has(m.ine) && !errors[m.ine])
  .sort((a, b) => (a.poblacio ?? 0) - (b.poblacio ?? 0))

const args = process.argv.slice(2)
const resum = args.includes('--resum')
const limit = args.includes('--limit') ? Number(args[args.indexOf('--limit') + 1]) : 10

if (resum) {
  const petits = directori.municipis.filter((m) => (m.poblacio ?? 0) < LIMIT_HABITANTS)
  const fets = petits.filter((m) => ingerits.has(m.ine))
  console.log(
    JSON.stringify(
      {
        total_municipis: directori.municipis.length,
        menys_de_10k: petits.length,
        ingerits: fets.length,
        pendents: pendents.length,
        descartats: Object.keys(errors).length,
        proper: pendents.slice(0, 5).map((m) => ({ ine: m.ine, nom: m.nom, poblacio: m.poblacio })),
      },
      null,
      2
    )
  )
} else {
  for (const m of pendents.slice(0, limit)) console.log(`${m.ine}\t${m.nom}\t${m.poblacio}`)
}
