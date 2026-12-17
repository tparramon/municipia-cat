// Estadístiques de cobertura per a la portada.
//
// Llegeix el que ha deixat `scripts/indexa-web.mjs` (mapa ine->slug, resum per
// municipi) i el directori, i escriu `web/public/dades/estadistiques.json`:
// quants municipis hi ha, quants estan ingerits, i el rànquing de documents,
// pàgines i cobertura de seccions, amb la població per posar-ho en context.

import { readFile, writeFile } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { nomTipus, tipusDominant } from '../web/src/lib/tipus.js'
import { NIVELLS, puntuacioDe } from '../web/src/lib/puntuacio.js'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DADES = resolve(ARREL, 'dades')
const DESTI = resolve(ARREL, 'web/public/dades/estadistiques.json')


const directori = JSON.parse(await readFile(resolve(DADES, 'municipis.json'), 'utf8'))
const resum = JSON.parse(await readFile(resolve(ARREL, 'web/public/dades/resum.json'), 'utf8'))

// Anys sencers des d'una data ISO fins avui (null si no hi ha data).
function anysDesDe(iso) {
  if (!iso) return null
  const [any, mes, dia] = iso.split('-').map(Number)
  const avui = new Date()
  let anys = avui.getFullYear() - any
  if (avui.getMonth() + 1 < mes || (avui.getMonth() + 1 === mes && avui.getDate() < dia)) anys -= 1
  return Math.max(anys, 0)
}

// Un municipi compta com a ingerit quan té alguna cosa del portal de
// transparència: documents o el text de la pàgina. El planejament del RPUC es
// desa per a tots els municipis i no els fa "fets".
const municipis = Object.entries(resum)
  .filter(([, r]) => (r.amb_dades ?? 0) + (r.amb_pagina ?? 0) > 0)
  .map(([ine, r]) => {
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
    // L'activitat que depèn de l'ajuntament: les seccions que alimenta una
    // plataforma (el dataset d'actes de la Generalitat, el CIDO, Hisenda) es
    // refresquen totes soles i no diuen si el portal es manté.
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
    // Que publica mes aquest ajuntament, en documents amb text.
    per_tipus: r.per_tipus ?? {},
    tipus_dominant: r.tipus_dominant ?? tipusDominant(r.per_tipus),
    // Els punts surten de la mateixa funcio que fa servir la fitxa i el
    // llistat: si es calculessin aqui a part, el ranquing i la insignia podrien
    // dir coses diferents del mateix ajuntament.
    punts: (r.puntuacio ?? puntuacioDe({ ...r, anys_sense_actualitzar_propi: anysDesDe(r.actualitzat_propi) })).punts,
    nivell: null,
  }
})

for (const m of municipis) {
  m.nivell = (NIVELLS.find((n) => m.punts >= n.minim) ?? NIVELLS[NIVELLS.length - 1]).clau
}

// Planejament urbanístic: ve del RPUC i el tenen tots els municipis, tinguin o
// no portal. Es compta a part perquè és una altra font, no el portal.
const ambRpuc = Object.entries(resum).filter(([, r]) => (r.rpuc_documents ?? 0) > 0)

const totalPetits = directori.municipis.filter((m) => (m.poblacio ?? 0) < 10000).length

const sortida = {
  generat: new Date().toISOString().slice(0, 10),
  total_municipis: directori.municipis.length,
  menys_de_10k: totalPetits,
  ingerits: municipis.length,
  rpuc: {
    municipis: ambRpuc.length,
    expedients: ambRpuc.reduce((n, [, r]) => n + (r.rpuc_expedients ?? 0), 0),
    documents: ambRpuc.reduce((n, [, r]) => n + (r.rpuc_documents ?? 0), 0),
    // Quants dels documents del registre ja tenen el text transcrit. És la
    // mesura honesta del que queda per fer: la resta són escaneigs.
    amb_text: ambRpuc.reduce((n, [, r]) => n + (r.rpuc_amb_text ?? 0), 0),
  },
  pendents: totalPetits - municipis.filter((m) => (m.poblacio ?? 0) < 10000).length,
  // Com es reparteixen els punts. Serveix per explicar la metrica sense haver
  // de confiar-hi: es veu quants municipis hi ha a cada nivell i on son els
  // talls, que son el p95, el p75 i el p40 de la distribucio.
  puntuacio: (() => {
    const ambPunts = municipis.map((m) => m.punts).sort((a, b) => a - b)
    const q = (p) => (ambPunts.length ? ambPunts[Math.min(ambPunts.length - 1, Math.floor(ambPunts.length * p))] : 0)
    return {
      maxim: ambPunts.at(-1) ?? 0,
      mitjana: ambPunts.length ? Math.round(ambPunts.reduce((n, v) => n + v, 0) / ambPunts.length) : 0,
      talls: { p40: q(0.4), p75: q(0.75), p95: q(0.95) },
      nivells: NIVELLS.map((n) => ({
        clau: n.clau,
        nom: n.nom,
        minim: n.minim,
        descripcio: n.descripcio,
        municipis: municipis.filter((m) => m.nivell === n.clau).length,
      })),
    }
  })(),
  totals: {
    documents: municipis.reduce((n, m) => n + m.documents, 0),
    pagines: municipis.reduce((n, m) => n + m.pagines, 0),
    paraules: municipis.reduce((n, m) => n + m.paraules, 0),
    pagina_buida: municipis.reduce((n, m) => n + m.pagina_buida, 0),
    seccions: municipis.reduce((n, m) => n + m.seccions, 0),
    seccions_amb_contingut: municipis.reduce((n, m) => n + m.amb_dades + m.amb_pagina, 0),
    seccions_amb_documents: municipis.reduce((n, m) => n + m.amb_dades, 0),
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
      nom: nomTipus(v.id),
      documents: v.documents,
      municipis: v.municipis,
      cobertura: municipis.length ? Math.round((v.municipis / municipis.length) * 100) : 0,
      mitjana: v.municipis ? Math.round((v.documents / v.municipis) * 10) / 10 : 0,
    }))
    .sort((a, b) => b.documents - a.documents),
  // De què va cada portal: el tipus que cada municipi publica més, comptat. És
  // la resposta municipal a «publiquen més actes de ple o ordenances fiscals?»:
  // no quants documents hi ha en total, sinó quants ajuntaments van sobrats
  // d'una cosa o de l'altra.
  tipus_dominant: (() => {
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
  })(),
  // Rànquings: el que publica més i el que publica menys, en absolut i per
  // habitant (que és on es veu l'esforç real d'un ajuntament petit).
  // El ranquing de referencia: els punts de documentacio. Es la mateixa vara
  // que la insignia de cada municipi, no una llista a part.
  mes_punts: [...municipis].sort((a, b) => b.punts - a.punts || b.documents - a.documents),
  mes_documents: [...municipis].sort((a, b) => b.documents - a.documents),
  mes_pagines: [...municipis].sort((a, b) => b.pagines - a.pagines),
  mes_varietat: [...municipis].sort((a, b) => b.tipus - a.tipus || b.documents - a.documents),
  mes_per_habitant: [...municipis]
    .filter((m) => m.documents_per_mil !== null)
    .sort((a, b) => b.documents_per_mil - a.documents_per_mil),
  // Manteniment del portal: de les seccions que declaren data, quantes fa anys
  // que no es toquen. La data mes recent no serveix per a aixo: l'AOC refresca
  // sol les seccions de dades obertes i casi tots els portals sortirien
  // "actualitzats avui". La proporcio de seccions parades, en canvi, diu si hi
  // ha algu mantenint el portal o si el van omplir un cop i no hi han tornat.
  manteniment: (() => {
    const ambData = municipis.filter((m) => m.pct_antigues !== null)
    const talls = [
      { etiqueta: 'cap secció aturada', min: 0, max: 1 },
      { etiqueta: 'fins a una de cinc', min: 1, max: 21 },
      { etiqueta: 'una de cinc a la meitat', min: 21, max: 51 },
      { etiqueta: 'més de la meitat', min: 51, max: 101 },
    ]
    // Per a la gràfica d'activitat: quants ajuntaments es van tocar per última
    // vegada cada any, comptant només el que mantenen ells.
    const perAny = new Map()
    for (const m of municipis) {
      if (!m.actualitzat_propi) continue
      const any = m.actualitzat_propi.slice(0, 4)
      perAny.set(any, (perAny.get(any) ?? 0) + 1)
    }
    return {
      amb_data: ambData.length,
      sense_data: municipis.length - ambData.length,
      // Denominador de la frase: els municipis amb contingut, que són els que
      // es poden preguntar si mantenen el portal. Si no hi és, «144 municipis
      // no declaren cap data» sembla que parli dels 947.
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
  })(),
  // Els portals mes parats: moltes seccions amb data anterior a 2019. Es demana
  // un minim de seccions amb data perque una seccio sola no faci un 100%.
  mes_parats: [...municipis]
    .filter((m) => m.pct_antigues !== null && m.seccions_amb_data >= 20)
    .sort((a, b) => b.pct_antigues - a.pct_antigues || b.seccions_antigues - a.seccions_antigues),
  // Els que han tocat el portal més recentment, i els que fa més temps: la
  // gràfica d'activitat municipal surt d'aquí.
  mes_actius: [...municipis]
    .filter((m) => m.actualitzat_propi && m.seccions_propies_amb_data >= 5)
    .sort((a, b) => b.actualitzat_propi.localeCompare(a.actualitzat_propi)),
  menys_actius: [...municipis]
    .filter((m) => m.actualitzat_propi && m.seccions_propies_amb_data >= 5)
    .sort((a, b) => a.actualitzat_propi.localeCompare(b.actualitzat_propi)),
  // Les pàgines en blanc només diuen alguna cosa dels portals que s'han
  // revisat de debò: un municipi amb una sola secció amb contingut surt al
  // 99% no perquè el portal estigui buit, sinó perquè gairebé no l'hem mirat.
  mes_portal_en_blanc: municipis
    .filter((m) => m.amb_dades + m.amb_pagina >= 10)
    .sort((a, b) => b.portal_en_blanc - a.portal_en_blanc || b.pagina_buida - a.pagina_buida),
  menys_cobertura: [...municipis].sort((a, b) => a.cobertura - b.cobertura),
  // Les mateixes xifres que surten a la portada, calculades una vegada i amb el
  // denominador al costat. A la vista no s'ha de dividir res a mà: si un número
  // i el seu total no surten del mateix lloc, la portada diu coses que no
  // quadren.
  xifres: {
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
    documents_de_dades: 0, // es completa més avall amb per_tipus
    documents_de_pagina: 0,
    // Mateix llindar que la franja «més de la meitat» de `manteniment.franges`
    // (51-100): si aquí es comptés el 50% just, la frase i la gràfica de la
    // pàgina de dades donarien dos números diferents per a la mateixa cosa.
    portals_parats: municipis.filter((m) => m.pct_antigues !== null && m.pct_antigues >= 51).length,
    municipis_amb_manteniment: municipis.filter((m) => m.pct_antigues !== null).length,
  },
  municipis,
}

// Quants documents venen dels conjunts de dades (els que tenen tipus) i quants
// de la pàgina oficial i del web municipal. Sense això, la portada deia 56.676
// documents i la suma per tipus en donava 47.605, i no s'explicava enlloc.
const ambTipus = sortida.per_tipus.reduce((n, t) => n + t.documents, 0)
sortida.xifres.documents_de_dades = ambTipus
sortida.xifres.documents_de_pagina = sortida.xifres.documents - ambTipus

await writeFile(DESTI, `${JSON.stringify(sortida, null, 2)}\n`, 'utf8')
console.log(
  `Estadístiques: ${sortida.ingerits} municipis ingerits de ${sortida.total_municipis} ` +
    `(${sortida.pendents} pendents de menys de 10k), ` +
    `${sortida.totals.documents} documents, ${sortida.totals.pagines} pàgines.`
)
