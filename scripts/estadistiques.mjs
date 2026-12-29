// Estadístiques de cobertura per a la portada i la pàgina de dades.
//
// Llegeix el que ha deixat `scripts/indexa-web.mjs` (mapa ine->slug i el resum
// per municipi) i el directori, i escriu dos fitxers a `web/public/dades/`:
//
//   xifres.json          les xifres de capçalera (uns quants KB): la portada i
//                        /agents només necessiten això.
//   estadistiques.json   els blocs de /dades: repartiments, manteniment,
//                        rànquings i la llista compacta de municipis amb les
//                        quatre dimensions, per ordenar i filtrar al client.
//
// Abans `estadistiques.json` repetia la llista sencera dels 947 municipis una
// desena de vegades (10 MB en cru) i la baixava tota la portada (issue #69).
// Ara hi ha una sola llista compacta i els rànquings són una retallada dels
// deu primers.

import { readFile, writeFile } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { anyDePlens } from '../web/src/lib/estat.js'
import { nomTipus, tipusDominant } from '../web/src/lib/tipus.js'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DADES = resolve(ARREL, 'dades')
const DESTI = resolve(ARREL, 'web/public/dades/estadistiques.json')
const DESTI_XIFRES = resolve(ARREL, 'web/public/dades/xifres.json')

const directori = JSON.parse(await readFile(resolve(DADES, 'municipis.json'), 'utf8'))
const resum = JSON.parse(await readFile(resolve(ARREL, 'web/public/dades/resum.json'), 'utf8'))
const fitxaDe = new Map(directori.municipis.map((m) => [m.ine, m]))

// Anys sencers des d'una data ISO fins avui (null si no hi ha data).
function anysDesDe(iso, avui = new Date()) {
  if (!iso) return null
  const [any, mes, dia] = iso.split('-').map(Number)
  if (!any) return null
  let anys = avui.getFullYear() - any
  if (avui.getMonth() + 1 < mes || (avui.getMonth() + 1 === mes && avui.getDate() < dia)) anys -= 1
  return Math.max(anys, 0)
}

const mitjana = (llista, camp) => {
  const valors = llista.map((m) => m[camp]).filter((v) => Number.isFinite(v))
  return valors.length ? Math.round((valors.reduce((n, v) => n + v, 0) / valors.length) * 10) / 10 : 0
}

// Un municipi compta com a ingerit quan té alguna cosa del portal de
// transparència: documents o el text de la pàgina. El planejament del RPUC es
// desa per a tots els municipis i no els fa "fets".
const municipis = Object.entries(resum)
  .filter(([, r]) => (r.amb_dades ?? 0) + (r.amb_pagina ?? 0) > 0)
  .map(([ine, r]) => {
    const fitxa = fitxaDe.get(ine) ?? {}
    const documents = r.documents ?? 0
    const pagines = r.pagines ?? 0
    const ambDades = r.amb_dades ?? 0
    const ambPagina = r.amb_pagina ?? 0
    const paginaBuida = r.pagina_buida ?? 0
    const poblacio = fitxa.poblacio ?? r.poblacio ?? null
    return {
      ine,
      nom: r.nom ?? fitxa.nom ?? ine,
      comarca: r.comarca ?? fitxa.comarca ?? null,
      provincia: r.provincia ?? fitxa.provincia ?? null,
      poblacio,
      documents,
      pagines,
      seccions: r.seccions ?? 0,
      amb_dades: ambDades,
      amb_pagina: ambPagina,
      // Una pagina oficial en blanc no es informacio: no compta a la cobertura.
      pagina_buida: paginaBuida,
      // Les quatre dimensions de la fitxa (issue #66): cap índex compost.
      cob: r.cob ?? (r.seccions ? Math.round((ambDades / r.seccions) * 100) : 0),
      fres: r.fres ?? 0,
      lect: r.lect ?? 0,
      fonts: r.fonts ?? 0,
      plens_any: r.plens_any ?? 0,
      plens_minim: r.plens_minim ?? 0,
      plens_ultima: r.plens_ultima ?? null,
      plens_acta: r.plens_acta ?? null,
      plens_convocatoria: r.plens_convocatoria ?? null,
      plens_sense_acta: Boolean(r.plens_sense_acta),
      plens_total: r.sessions ?? 0,
      ultim_document: r.ultim_document ?? null,
      cobertura: r.seccions ? Math.round(((ambDades + ambPagina) / r.seccions) * 100) : 0,
      portal_en_blanc: r.seccions ? Math.round((paginaBuida / r.seccions) * 100) : 0,
      // Manteniment: la data mes recent que declara el portal i quantes seccions
      // no s'han tocat des de 2019.
      actualitzat: r.actualitzat ?? null,
      anys_sense_actualitzar: anysDesDe(r.actualitzat),
      seccions_amb_data: r.seccions_amb_data ?? 0,
      actualitzat_propi: r.actualitzat_propi ?? null,
      anys_sense_actualitzar_propi: anysDesDe(r.actualitzat_propi),
      seccions_propies_amb_data: r.seccions_propies_amb_data ?? 0,
      paraules: r.paraules ?? 0,
      seccions_antigues: r.seccions_antigues ?? 0,
      pct_antigues: r.seccions_amb_data
        ? Math.round(((r.seccions_antigues ?? 0) / r.seccions_amb_data) * 100)
        : null,
      tipus: r.tipus ?? 0,
      documents_per_mil: poblacio ? Math.round((documents / poblacio) * 1000 * 10) / 10 : null,
      pagines_per_mil: poblacio ? Math.round((pagines / poblacio) * 1000) : null,
      revisat: r.revisat ?? null,
      per_tipus: r.per_tipus ?? {},
      tipus_dominant: r.tipus_dominant ?? tipusDominant(r.per_tipus),
    }
  })

// Planejament urbanístic: ve del RPUC i el tenen tots els municipis, tinguin o
// no portal. Es compta a part perquè és una altra font, no el portal.
const ambRpuc = Object.entries(resum).filter(([, r]) => (r.rpuc_documents ?? 0) > 0)

const totalPetits = directori.municipis.filter((m) => (m.poblacio ?? 0) < 10000).length

const xifres = {
  municipis: directori.municipis.length,
  amb_documents: municipis.filter((m) => m.documents > 0).length,
  revisats: municipis.length,
  documents: municipis.reduce((n, m) => n + m.documents, 0),
  pagines: municipis.reduce((n, m) => n + m.pagines, 0),
  paraules: municipis.reduce((n, m) => n + m.paraules, 0),
  seccions: municipis.reduce((n, m) => n + m.seccions, 0),
  seccions_amb_contingut: municipis.reduce((n, m) => n + m.amb_dades + m.amb_pagina, 0),
  seccions_amb_documents: municipis.reduce((n, m) => n + m.amb_dades, 0),
  seccions_en_blanc: municipis.reduce((n, m) => n + m.pagina_buida, 0),
  // Mateix llindar que la franja «més de la meitat» de `manteniment.franges`
  // (51-100): si aquí es comptés el 50% just, la frase i la gràfica donarien
  // dos números diferents per a la mateixa cosa.
  portals_parats: municipis.filter((m) => m.pct_antigues !== null && m.pct_antigues >= 51).length,
  municipis_amb_manteniment: municipis.filter((m) => m.pct_antigues !== null).length,
  // Les quatre dimensions, de mitjana entre els municipis revisats.
  dimensions: {
    cob: mitjana(municipis, 'cob'),
    fres: mitjana(municipis, 'fres'),
    lect: mitjana(municipis, 'lect'),
    fonts: mitjana(municipis, 'fonts'),
  },
  documents_de_dades: 0, // es completa més avall amb per_tipus
  documents_de_pagina: 0,
}

const totals = {
  documents: municipis.reduce((n, m) => n + m.documents, 0),
  pagines: municipis.reduce((n, m) => n + m.pagines, 0),
  paraules: municipis.reduce((n, m) => n + m.paraules, 0),
  pagina_buida: municipis.reduce((n, m) => n + m.pagina_buida, 0),
  seccions: municipis.reduce((n, m) => n + m.seccions, 0),
  seccions_amb_contingut: municipis.reduce((n, m) => n + m.amb_dades + m.amb_pagina, 0),
  seccions_amb_documents: municipis.reduce((n, m) => n + m.amb_dades, 0),
}

const rpuc = {
  municipis: ambRpuc.length,
  expedients: ambRpuc.reduce((n, [, r]) => n + (r.rpuc_expedients ?? 0), 0),
  documents: ambRpuc.reduce((n, [, r]) => n + (r.rpuc_documents ?? 0), 0),
  amb_text: ambRpuc.reduce((n, [, r]) => n + (r.rpuc_amb_text ?? 0), 0),
}

const capcalera = {
  generat: new Date().toISOString().slice(0, 10),
  total_municipis: directori.municipis.length,
  menys_de_10k: totalPetits,
  ingerits: municipis.length,
  pendents: totalPetits - municipis.filter((m) => (m.poblacio ?? 0) < 10000).length,
  rpuc,
  totals,
  xifres,
}

// Llista compacta per ordenar i filtrar a `/dades` (rànquings per dimensió,
// per comarca i per franja de població, issue #74). Una sola llista: no es
// repeteix una còpia sencera per a cada rànquing.
const llista = municipis.map((m) => ({
  ine: m.ine,
  nom: m.nom,
  comarca: m.comarca,
  provincia: m.provincia,
  poblacio: m.poblacio,
  documents: m.documents,
  pagines: m.pagines,
  seccions: m.seccions,
  amb_dades: m.amb_dades,
  cob: m.cob,
  fres: m.fres,
  lect: m.lect,
  fonts: m.fonts,
  plens_any: m.plens_any,
  plens_minim: m.plens_minim,
  plens_ultima: m.plens_ultima,
  plens_total: m.plens_total,
  ultim_document: m.ultim_document,
  revisat: m.revisat,
  actualitzat_propi: m.actualitzat_propi,
  documents_per_mil: m.documents_per_mil,
  pct_antigues: m.pct_antigues,
  seccions_antigues: m.seccions_antigues,
  seccions_amb_data: m.seccions_amb_data,
  tipus: m.tipus,
  tipus_dominant: m.tipus_dominant,
  portal_en_blanc: m.portal_en_blanc,
  pagina_buida: m.pagina_buida,
}))

const perTipus = Object.entries(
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
    nom: nomTipus(v.id),
    documents: v.documents,
    municipis: v.municipis,
    cobertura: municipis.length ? Math.round((v.municipis / municipis.length) * 100) : 0,
    mitjana: v.municipis ? Math.round((v.documents / v.municipis) * 10) / 10 : 0,
  }))
  .sort((a, b) => b.documents - a.documents)

const repartimentDominant = (() => {
  const comptes = new Map()
  for (const m of municipis) {
    const d = m.tipus_dominant
    if (!d) continue
    const entrada = comptes.get(d.id) ?? { id: d.id, nom: d.nom, municipis: 0, documents: 0 }
    entrada.municipis += 1
    entrada.documents += d.documents
    comptes.set(d.id, entrada)
  }
  const ambTipus = [...comptes.values()].reduce((n, e) => n + e.municipis, 0)
  return [...comptes.values()]
    .map((e) => ({
      ...e,
      percentatge: ambTipus ? Math.round((e.municipis / ambTipus) * 100) : 0,
      mitjana: e.municipis ? Math.round((e.documents / e.municipis) * 10) / 10 : 0,
    }))
    .sort((a, b) => b.municipis - a.municipis)
})()

const manteniment = (() => {
  const ambData = municipis.filter((m) => m.pct_antigues !== null)
  const talls = [
    { etiqueta: 'cap secció aturada', min: 0, max: 1 },
    { etiqueta: 'fins a una cinquena part', min: 1, max: 21 },
    { etiqueta: 'd’una cinquena part a la meitat', min: 21, max: 51 },
    { etiqueta: 'més de la meitat', min: 51, max: 101 },
  ]
  const perAny = new Map()
  for (const m of municipis) {
    if (!m.actualitzat_propi) continue
    const any = m.actualitzat_propi.slice(0, 4)
    perAny.set(any, (perAny.get(any) ?? 0) + 1)
  }
  return {
    amb_data: ambData.length,
    sense_data: municipis.length - ambData.length,
    amb_contingut: municipis.length,
    amb_data_propia: municipis.filter((m) => m.actualitzat_propi).length,
    per_any: [...perAny.entries()]
      .map(([any, n]) => ({ any, municipis: n }))
      .sort((a, b) => a.any.localeCompare(b.any)),
    franges: talls.map((t) => ({
      etiqueta: t.etiqueta,
      n: ambData.filter((m) => m.pct_antigues >= t.min && m.pct_antigues < t.max).length,
    })),
  }
})()

// Rànquings: només els deu primers de cada cosa. La llista sencera és a
// `municipis`, per si la vista vol ordenar o filtrar.
const top = (camp, { filtre = () => true, n = 10, asc = false } = {}) =>
  [...municipis]
    .filter(filtre)
    .sort((a, b) => (asc ? 1 : -1) * ((a[camp] ?? 0) - (b[camp] ?? 0)) || a.nom.localeCompare(b.nom, 'ca'))
    .slice(0, n)
    .map((m) => ({
      ine: m.ine,
      nom: m.nom,
      comarca: m.comarca,
      poblacio: m.poblacio,
      documents: m.documents,
      cob: m.cob,
      fres: m.fres,
      lect: m.lect,
      fonts: m.fonts,
      plens_any: m.plens_any,
      plens_minim: m.plens_minim,
    }))

// Municipis que, segons el que consta publicat, no arriben al mínim legal de
// sessions del Ple (art. 46.2.a LBRL). Només dels que tenen algun ple
// publicat: un municipi sense cap sessió a l'índex pot ser que no les publiqui
// al portal o que encara no n'haguem recollit cap, i no se l'acusa de res.
const plensNoArriben = municipis
  .filter((m) => m.plens_total > 0 && m.plens_minim > 0 && m.plens_any < m.plens_minim)
  .map((m) => ({
    ine: m.ine,
    nom: m.nom,
    comarca: m.comarca,
    poblacio: m.poblacio,
    plens_any: m.plens_any,
    plens_minim: m.plens_minim,
    plens_ultima: m.plens_ultima,
    plens_total: m.plens_total,
  }))
  .sort(
    (a, b) =>
      a.plens_any - a.plens_minim - (b.plens_any - b.plens_minim) ||
      a.nom.localeCompare(b.nom, 'ca')
  )

// Municipis que han convocat el Ple després de l'última acta publicada: el
// portal diu que la sessió hi és, però l'acta no ha arribat. És el senyal que
// detecta un forat abans que el mínim legal de l'any es vegi incomplert (o
// quan ja no es veu, com el 2027). Es compta només el que consta publicat.
const plensSenseActa = municipis
  .filter(
    (m) => m.plens_convocatoria && (!m.plens_acta || m.plens_convocatoria > m.plens_acta)
  )
  .map((m) => ({
    ine: m.ine,
    nom: m.nom,
    comarca: m.comarca,
    poblacio: m.poblacio,
    plens_any: m.plens_any,
    plens_minim: m.plens_minim,
    plens_ultima: m.plens_ultima,
    plens_acta: m.plens_acta,
    plens_convocatoria: m.plens_convocatoria,
    plens_total: m.plens_total,
  }))
  .sort((a, b) => {
    // Primer els municipis amb acta publicada, i entre ells els forats més
    // llargs (dies entre l'última acta i la convocatòria). Els que només tenen
    // convocatòries i cap acta al corpus van al final, pel més recent.
    const dies = (m) =>
      m.plens_acta
        ? (Date.parse(`${m.plens_convocatoria}T00:00:00Z`) -
            Date.parse(`${m.plens_acta}T00:00:00Z`)) /
          86400000
        : -1
    const da = dies(a)
    const db = dies(b)
    if ((da >= 0) !== (db >= 0)) return db >= 0 ? 1 : -1
    if (da < 0 && db < 0) return b.plens_convocatoria.localeCompare(a.plens_convocatoria)
    return db - da || a.nom.localeCompare(b.nom, 'ca')
  })

const sortida = {
  ...capcalera,
  per_tipus: perTipus,
  tipus_dominant: repartimentDominant,
  manteniment,
  plens: {
    // L'any que es compara amb el mínim legal (vegeu `anyDePlens`).
    any: anyDePlens(),
    // Redactat al client amb molta prudència: és el que consta publicat, no
    // una acusació que no facin plens.
    no_arriben: plensNoArriben.length,
    total_amb_dades: municipis.filter((m) => m.plens_total > 0).length,
    // La llista sencera, no les vint primeres: tallar-la amagava Balenyà
    // (3/4 sessions el 2026) i tots els municipis petits que queden darrere.
    llista: plensNoArriben,
    // Convocatòria de Ple posterior a l'última acta publicada.
    sense_acta: plensSenseActa.length,
    llista_sense_acta: plensSenseActa,
  },
  ranquings: {
    cob: top('cob', { filtre: (m) => m.documents > 0 }),
    fres: top('fres', { filtre: (m) => m.documents > 0 }),
    lect: top('lect', { filtre: (m) => m.documents > 0 }),
    fonts: top('fonts'),
    documents: top('documents'),
    pagines: top('pagines'),
    documents_per_mil: top('documents_per_mil', { filtre: (m) => m.documents_per_mil !== null }),
    tipus: top('tipus'),
    portal_en_blanc: top('portal_en_blanc', {
      filtre: (m) => m.amb_dades + m.amb_pagina >= 10,
    }),
    parats: [...municipis]
      .filter((m) => m.pct_antigues !== null && m.seccions_amb_data >= 20)
      .sort(
        (a, b) =>
          b.pct_antigues - a.pct_antigues ||
          b.seccions_antigues - a.seccions_antigues
      )
      .slice(0, 10)
      .map((m) => ({
        ine: m.ine,
        nom: m.nom,
        comarca: m.comarca,
        pct_antigues: m.pct_antigues,
        seccions_antigues: m.seccions_antigues,
        seccions_amb_data: m.seccions_amb_data,
      })),
  },
  municipis: llista,
}

// Quants documents venen dels conjunts de dades (els que tenen tipus) i quants
// de la pàgina oficial i del web municipal.
const ambTipus = perTipus.reduce((n, t) => n + t.documents, 0)
sortida.xifres.documents_de_dades = ambTipus
sortida.xifres.documents_de_pagina = sortida.xifres.documents - ambTipus
capcalera.xifres.documents_de_dades = ambTipus
capcalera.xifres.documents_de_pagina = sortida.xifres.documents - ambTipus

await writeFile(DESTI_XIFRES, `${JSON.stringify(capcalera)}\n`, 'utf8')
await writeFile(DESTI, `${JSON.stringify(sortida)}\n`, 'utf8')
console.log(
  `Estadístiques: ${sortida.ingerits} municipis ingerits de ${sortida.total_municipis} ` +
    `(${sortida.pendents} pendents de menys de 10k), ` +
    `${sortida.totals.documents} documents, ${sortida.totals.pagines} pàgines.`
)
