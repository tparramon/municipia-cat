// Migració dels slugs duals d'un mateix municipi (issue #78).
//
// Un mateix codi INE pot tenir carpetes amb dos slugs diferents segons el
// tipus (per exemple `vilaju-ga` als tipus del portal i `vilajuiga` al
// planejament del RPUC). Això va causar el bug de `metriques.json` de quatre
// municipis. Aquest script deixa un sol slug per INE: el que ja fan servir
// més tipus (i, si n'hi ha un empat, el primer per ordre alfabètic).
//
//   node scripts/migra-slugs-duals.mjs            # només informa (no escriu)
//   node scripts/migra-slugs-duals.mjs --aplica   # mou les carpetes
//   node scripts/migra-slugs-duals.mjs --aplica --redirects
//
// `--redirects` afegeix a `web/public/_redirects` les redireccions de les URL
// antigues basades en el slug al municipi (l'INE és l'identificador estable).

import { existsSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseAllDocuments } from 'yaml'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DADES = resolve(ARREL, 'dades')
const APLICA = process.argv.includes('--aplica')
const REDIRECTS = process.argv.includes('--redirects')
const NO_SON_DOCUMENTS = new Set(['portals', 'locals'])

function ineDeFitxer(cami) {
  try {
    const docs = parseAllDocuments(readFileSync(cami, 'utf8'))
    const dades = docs.map((d) => d.toJSON()).find((d) => d && Object.keys(d).length)
    return dades?.ine ?? null
  } catch {
    return null
  }
}

// ine -> slug -> [{ tipus, carpeta }]
const perIne = new Map()
for (const tipus of readdirSync(DADES)) {
  if (NO_SON_DOCUMENTS.has(tipus)) continue
  const carpetaTipus = join(DADES, tipus)
  let slugs = []
  try {
    slugs = readdirSync(carpetaTipus)
  } catch {
    continue
  }
  for (const slug of slugs) {
    const yaml = join(carpetaTipus, slug, '_municipi.yaml')
    if (!existsSync(yaml)) continue
    const ine = ineDeFitxer(yaml)
    if (!ine) continue
    const perMunicipi = perIne.get(ine) ?? new Map()
    const llista = perMunicipi.get(slug) ?? []
    llista.push({ tipus, carpeta: join(carpetaTipus, slug) })
    perMunicipi.set(slug, llista)
    perIne.set(ine, perMunicipi)
  }
}

const canvis = []
for (const [ine, perMunicipi] of [...perIne.entries()].sort()) {
  if (perMunicipi.size < 2) continue
  const ordenats = [...perMunicipi.entries()].sort(
    (a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0])
  )
  const canonic = ordenats[0][0]
  for (const [slug, carpetes] of ordenats.slice(1)) {
    for (const { tipus, carpeta } of carpetes) {
      canvis.push({ ine, slug, canonic, tipus, origen: carpeta, desti: join(DADES, tipus, canonic) })
    }
  }
}

if (!canvis.length) {
  console.log('Cap slug dual: cada INE té un sol slug.')
  process.exit(0)
}

for (const canvi of canvis) {
  console.log(`${canvi.ine} (${canvi.tipus}): ${canvi.slug} -> ${canvi.canonic}`)
  if (APLICA) {
    if (existsSync(canvi.desti)) {
      console.error(`  destí ja existeix: ${canvi.desti} (es salta)`)
      continue
    }
    renameSync(canvi.origen, canvi.desti)
  }
}

if (APLICA && REDIRECTS) {
  const fitxer = join(ARREL, 'web/public/_redirects')
  const inici = '# Slugs antics (migra-slugs-duals)'
  const fi = '# Fi dels slugs antics'
  let text = existsSync(fitxer) ? readFileSync(fitxer, 'utf8') : ''
  const patro = new RegExp(`${inici}[\\s\\S]*?${fi}\\n?`)
  text = text.replace(patro, '')
  const unics = [...new Map(canvis.map((c) => [`${c.slug}|${c.ine}`, c])).values()]
  const linies = [
    inici,
    ...unics.flatMap((c) => [
      `/municipi/${c.slug} /municipi/${c.ine} 301`,
      `/municipi/${c.slug}/* /municipi/${c.ine}/:splat 301`,
    ]),
    `${fi}\n`,
  ].join('\n')
  writeFileSync(fitxer, `${text.trimEnd()}\n\n${linies}`)
}

console.log(
  APLICA
    ? `Migrats ${canvis.length} carpetes amb slug dual.`
    : `Trobades ${canvis.length} carpetes amb slug dual. Torna-ho a passar amb --aplica per migrar-les.`
)
