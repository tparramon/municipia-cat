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

// Nom visible dels tipus de document (el mateix mapa que la web).
const NOMS_TIPUS = {
  'ordenances-fiscals': 'Ordenances fiscals',
  'planejament-urbanistic': 'Planejament urbanístic',
  'actes-de-ple': 'Actes de Ple',
  'ordenances-reguladores': 'Ordenances reguladores i reglaments',
  'convocatories-personal': 'Convocatòries de personal',
  'resultats-personal': 'Resultats de les convocatòries',
  'convocatories-subvencions': 'Convocatòries de subvencions i ajuts',
  'calendaris-padrons': 'Calendaris i padrons fiscals',
  cartipas: 'Cartipàs',
  estatuts: 'Estatuts',
  'plecs-clausules': 'Plecs de clàusules generals',
  'convenis-personal': 'Convenis de personal',
  'tipus-impositius': 'Tipus impositius',
  pressupost: 'Pressupost',
  'pressupost-despeses': 'Pressupost: despeses per programa',
  'pressupost-despeses-economica': 'Pressupost: despeses per capítol',
  'liquidacio-despeses': 'Liquidació: despeses per programa',
  'liquidacio-despeses-economica': 'Liquidació: despeses per capítol',
  'liquidacio-capitols': 'Liquidació: execució per capítols',
  'convenis-col-laboracio': 'Convenis de col·laboració',
}

const directori = JSON.parse(await readFile(resolve(DADES, 'municipis.json'), 'utf8'))
const resum = JSON.parse(await readFile(resolve(ARREL, 'web/src/dades/resum.json'), 'utf8'))

// Anys sencers des d'una data ISO fins avui (null si no hi ha data).
function anysDesDe(iso) {
  if (!iso) return null
  const [any, mes, dia] = iso.split('-').map(Number)
  const avui = new Date()
  let anys = avui.getFullYear() - any
  if (avui.getMonth() + 1 < mes || (avui.getMonth() + 1 === mes && avui.getDate() < dia)) anys -= 1
  return Math.max(anys, 0)
}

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
    // Manteniment: la data mes recent que declara el portal i quantes seccions
    // no s'han tocat des de 2019. Es el que diu si l'ajuntament manté el portal
    // o el va omplir un cop i no hi ha tornat.
    actualitzat: r.actualitzat ?? null,
    anys_sense_actualitzar: anysDesDe(r.actualitzat),
    seccions_amb_data: r.seccions_amb_data ?? 0,
    seccions_antigues: r.seccions_antigues ?? 0,
    pct_antigues: r.seccions_amb_data
      ? Math.round(((r.seccions_antigues ?? 0) / r.seccions_amb_data) * 100)
      : null,
    tipus: r.tipus ?? 0,
    documents_per_mil: poblacio ? Math.round((documents / poblacio) * 1000 * 10) / 10 : null,
    pagines_per_mil: poblacio ? Math.round((pagines / poblacio) * 1000) : null,
    revisat: r.revisat ?? null,
    // Que publica mes aquest ajuntament, en documents amb text.
    per_tipus: r.per_tipus ?? {},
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
  // Què publiquen els ajuntaments, sumat: quants documents de cada tipus hi ha
  // al corpus i en quants municipis apareix. Es el que respon "publiquen més
  // actes de ple o ordenances fiscals?".
  per_tipus: Object.entries(
    municipis.reduce((mapa, m) => {
      for (const [id, n] of Object.entries(m.per_tipus ?? {})) {
        const entrada = mapa[id] ?? { id, documents: 0, municipis: 0 }
        entrada.documents += n
        entrada.municipis += 1
        mapa[id] = entrada
      }
      return mapa
    }, {})
  )
    .map(([, v]) => ({
      id: v.id,
      nom: NOMS_TIPUS[v.id] ?? v.id,
      documents: v.documents,
      municipis: v.municipis,
      cobertura: municipis.length ? Math.round((v.municipis / municipis.length) * 100) : 0,
      mitjana: v.municipis ? Math.round((v.documents / v.municipis) * 10) / 10 : 0,
    }))
    .sort((a, b) => b.documents - a.documents),
  // Rànquings: el que publica més i el que publica menys, en absolut i per
  // habitant (que és on es veu l'esforç real d'un ajuntament petit).
  mes_documents: [...municipis].sort((a, b) => b.documents - a.documents),
  mes_pagines: [...municipis].sort((a, b) => b.pagines - a.pagines),
  mes_varietat: [...municipis].sort((a, b) => b.tipus - a.tipus || b.documents - a.documents),
  mes_per_habitant: [...municipis]
    .filter((m) => m.documents_per_mil !== null)
    .sort((a, b) => b.documents_per_mil - a.documents_per_mil),
  // On el portal te la pagina pero no hi ha pujat res: es el forat mes clar.
  // Quants anys fa que cada portal no es toca, en franges. Nomes compta els
  // municipis que declaren data: la resta no es pot afirmar.
  manteniment: (() => {
    const ambData = municipis.filter((m) => m.actualitzat)
    const talls = [
      { etiqueta: '0-1 any', min: 0, max: 1 },
      { etiqueta: '1-2 anys', min: 1, max: 3 },
      { etiqueta: '3-5 anys', min: 3, max: 6 },
      { etiqueta: '+5 anys', min: 6, max: 999 },
    ]
    return {
      amb_data: ambData.length,
      sense_data: municipis.length - ambData.length,
      franges: talls.map((t) => ({
        etiqueta: t.etiqueta,
        n: ambData.filter((m) => (m.anys_sense_actualitzar ?? 0) >= t.min && (m.anys_sense_actualitzar ?? 0) < t.max).length,
      })),
    }
  })(),
  // Els portals que fa mes temps que no es toquen (nomes els que declaren data).
  mes_oblidats: [...municipis]
    .filter((m) => m.actualitzat)
    .sort((a, b) => (b.anys_sense_actualitzar ?? 0) - (a.anys_sense_actualitzar ?? 0)),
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
