// Estadístiques de cobertura per a la portada.
//
// Llegeix el que ha deixat `scripts/indexa-web.mjs` (mapa ine->slug, resum per
// municipi) i el directori, i escriu `web/src/dades/estadistiques.json`:
// quants municipis hi ha, quants estan ingerits, i el rànquing de documents,
// pàgines i cobertura de seccions, amb la població per posar-ho en context.

import { readFile, writeFile } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DADES = resolve(ARREL, 'dades')
const DESTI = resolve(ARREL, 'web/src/dades/estadistiques.json')

const directori = JSON.parse(await readFile(resolve(DADES, 'municipis.json'), 'utf8'))
const resum = JSON.parse(await readFile(resolve(ARREL, 'web/src/dades/resum.json'), 'utf8'))

const municipis = Object.entries(resum).map(([ine, r]) => {
  const fitxa = directori.municipis.find((m) => m.ine === ine) ?? {}
  const documents = r.documents ?? 0
  const pagines = r.pagines ?? 0
  const ambDades = r.amb_dades ?? 0
  const ambPagina = r.amb_pagina ?? 0
  const paginaBuida = r.pagina_buida ?? 0
  const poblacio = fitxa.poblacio ?? null
  return {
    ine,
    nom: r.nom ?? fitxa.nom ?? ine,
    comarca: fitxa.comarca ?? null,
    poblacio,
    documents,
    pagines,
    seccions: r.seccions ?? 0,
    amb_dades: ambDades,
    amb_pagina: ambPagina,
    // Una pagina oficial en blanc no es informacio: no compta a la cobertura.
    pagina_buida: paginaBuida,
    cobertura: r.seccions ? Math.round(((ambDades + ambPagina) / r.seccions) * 100) : 0,
    portal_en_blanc: r.seccions ? Math.round((paginaBuida / r.seccions) * 100) : 0,
    tipus: r.tipus ?? 0,
    documents_per_mil: poblacio ? Math.round((documents / poblacio) * 1000 * 10) / 10 : null,
    pagines_per_mil: poblacio ? Math.round((pagines / poblacio) * 1000) : null,
    revisat: r.revisat ?? null,
  }
})

const totalPetits = directori.municipis.filter((m) => (m.poblacio ?? 0) < 10000).length

const sortida = {
  generat: new Date().toISOString().slice(0, 10),
  total_municipis: directori.municipis.length,
  menys_de_10k: totalPetits,
  ingerits: municipis.length,
  pendents: totalPetits - municipis.filter((m) => (m.poblacio ?? 0) < 10000).length,
  totals: {
    documents: municipis.reduce((n, m) => n + m.documents, 0),
    pagines: municipis.reduce((n, m) => n + m.pagines, 0),
    paraules: 0,
    pagina_buida: municipis.reduce((n, m) => n + m.pagina_buida, 0),
    seccions: municipis.reduce((n, m) => n + m.seccions, 0),
  },
  // Rànquings: el que publica més i el que publica menys, en absolut i per
  // habitant (que és on es veu l'esforç real d'un ajuntament petit).
  mes_documents: [...municipis].sort((a, b) => b.documents - a.documents),
  mes_pagines: [...municipis].sort((a, b) => b.pagines - a.pagines),
  mes_varietat: [...municipis].sort((a, b) => b.tipus - a.tipus || b.documents - a.documents),
  mes_per_habitant: [...municipis]
    .filter((m) => m.documents_per_mil !== null)
    .sort((a, b) => b.documents_per_mil - a.documents_per_mil),
  // On el portal te la pagina pero no hi ha pujat res: es el forat mes clar.
  mes_portal_en_blanc: [...municipis].sort(
    (a, b) => b.portal_en_blanc - a.portal_en_blanc || b.pagina_buida - a.pagina_buida
  ),
  menys_cobertura: [...municipis].sort((a, b) => a.cobertura - b.cobertura),
  municipis,
}

await writeFile(DESTI, `${JSON.stringify(sortida, null, 2)}\n`, 'utf8')
console.log(
  `Estadístiques: ${sortida.ingerits} municipis ingerits de ${sortida.total_municipis} ` +
    `(${sortida.pendents} pendents de menys de 10k), ` +
    `${sortida.totals.documents} documents, ${sortida.totals.pagines} pàgines.`
)
