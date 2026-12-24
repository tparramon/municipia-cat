// Marca els documents transcrits dues vegades en el mateix municipi (issue
// #79). És una eina d'una sola vegada sobre el corpus: no esborra cap text,
// només afegeix `estat: "duplicat"` i `veure: "<tipus>/<id>"` a l'entrada que
// repeteix el `sha256` o la URL d'un document d'un tipus de dataset.
//
// Els derivats (`indexa-web`, `publica` i la cerca) ja no compten ni indexen
// dos cops el mateix document sense necessitat de marcar res; aquest script
// serveix per deixar-ho escrit al corpus quan interessi.
//
//   node scripts/marca-duplicats.mjs                      # només informa (no escriu)
//   node scripts/marca-duplicats.mjs --aplica             # escriu els _index.json
//   node scripts/marca-duplicats.mjs --aplica --municipi vidra
//
// Els tipus de dataset manen sobre les pàgines del portal/web/seu: el document
// vàlid és el del dataset i el duplicat és el de la pàgina.

import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DADES = resolve(ARREL, 'dades')
const APLICA = process.argv.includes('--aplica')
const MUNICIPI = process.argv.includes('--municipi')
  ? process.argv[process.argv.indexOf('--municipi') + 1]
  : null

const PAGINA = new Set(['pagina-portal', 'pagina-web', 'pagina-sede'])
const NO_SON_DOCUMENTS = new Set(['portals', 'locals', 'plens', 'municipis.json'])

function clauDe(doc) {
  // Mateixa clau que `publica-text` i `keyDe`: els primers 16 caràcters del
  // sha256, perquè el portal el pot desar escurçat i el dataset sencer.
  if (doc.sha256) return `sha:${String(doc.sha256).slice(0, 16).toLowerCase()}`
  const url = doc.url ?? doc.pdf
  if (url) return `url:${String(url).trim().replace(/\/+$/, '').toLowerCase()}`
  return null
}

function campsDeDocument(index) {
  return [
    ['documents', index.documents],
    ['ooff', index.ooff],
    ['anuncis', index.anuncis],
  ].filter(([, llista]) => Array.isArray(llista))
}

// Municipi (slug) -> llista de tipus que el tenen a `dades/`.
const perSlug = new Map()
for (const tipus of readdirSync(DADES).sort()) {
  if (NO_SON_DOCUMENTS.has(tipus)) continue
  const carpetaTipus = join(DADES, tipus)
  if (!existsSync(carpetaTipus)) continue
  let slugs = []
  try {
    slugs = readdirSync(carpetaTipus)
  } catch {
    continue
  }
  for (const slug of slugs) {
    if (!existsSync(join(carpetaTipus, slug, '_index.json'))) continue
    const llista = perSlug.get(slug) ?? []
    llista.push(tipus)
    perSlug.set(slug, llista)
  }
}

let marcats = 0
let fitxersEscrits = 0

for (const [slug, tipusList] of [...perSlug.entries()].sort()) {
  if (MUNICIPI && slug !== MUNICIPI) continue
  const entrades = []
  for (const tipus of tipusList) {
    const cami = join(DADES, tipus, slug, '_index.json')
    const index = JSON.parse(readFileSync(cami, 'utf8'))
    for (const [camp, docs] of campsDeDocument(index)) {
      for (const doc of docs) {
        if (doc.classe === 'pagina' || doc.estat === 'duplicat') continue
        if (!clauDe(doc)) continue
        entrades.push({ doc, tipus, cami, index, camp })
      }
    }
  }

  // Els tipus de dataset primer i les pàgines del portal/web/seu al final.
  // Entre iguals, l'ordre alfabètic perquè el resultat sigui determinista.
  entrades.sort((a, b) => {
    const pa = PAGINA.has(a.tipus) ? 1 : 0
    const pb = PAGINA.has(b.tipus) ? 1 : 0
    return (
      pa - pb ||
      a.tipus.localeCompare(b.tipus) ||
      String(a.doc.id).localeCompare(String(b.doc.id))
    )
  })

  const vist = new Map()
  const perCami = new Map()
  for (const entrada of entrades) {
    const clau = clauDe(entrada.doc)
    const original = vist.get(clau)
    if (!original) {
      vist.set(clau, entrada)
      continue
    }
    const veure = `${original.tipus}/${original.doc.id}`
    if (entrada.doc.estat === 'duplicat' && entrada.doc.veure === veure) continue
    marcats += 1
    if (APLICA) {
      entrada.doc.estat = 'duplicat'
      entrada.doc.veure = veure
      perCami.set(entrada.cami, entrada.index)
    }
  }
  if (perCami.size) {
    for (const [cami, index] of perCami) {
      writeFileSync(cami, `${JSON.stringify(index, null, 1)}\n`)
      fitxersEscrits += 1
    }
  }
}

console.log(
  APLICA
    ? `Duplicats marcats: ${marcats} (${fitxersEscrits} fitxers _index.json actualitzats).`
    : `Duplicats trobats: ${marcats}. Torna-ho a passar amb --aplica per marcar-los.`
)
