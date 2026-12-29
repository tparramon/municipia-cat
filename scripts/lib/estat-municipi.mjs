// Peces de l'estat de les dades d'un municipi que l'índex web genera a cada
// municipi: lectura (què hem pogut llegir), fonts (d'on surt cada document),
// novetats (els documents més recents) i el fitxer Atom.
//
// Tot és aquí perquè `scripts/indexa-web.mjs` no s'allargui i perquè els tests
// puguin comprovar les funcions soles amb documents de mostra.

import {
  dataIso,
  dataPlausible,
  minimLegalPlens,
  normalitzaOrgan,
  teActa,
} from '../../web/src/lib/estat.js'
import { titolNet } from '../../web/src/lib/titols.js'

// Els portals daten moltes convocatòries només amb l'any (el camp `data` és
// «2026») i la data de la sessió és al títol: «Convocatòria Ple 27 de juliol
// 2026», «Ordre del dia de la sessió ordinària del Ple de 23-01-26». Sense
// llegir-la del títol, mitja convocatòria no tindria data i el forat entre
// convocatòria i acta no es veuria.
const MESOS_TITOL = [
  'gener',
  'febrer',
  'marc',
  'abril',
  'maig',
  'juny',
  'juliol',
  'agost',
  'setembre',
  'octubre',
  'novembre',
  'desembre',
]

export function dataDeTitol(titol) {
  const t = String(titol ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
  const ambMes = t.match(
    /(\d{1,2})\s+de\s+(gener|febrer|marc|abril|maig|juny|juliol|agost|setembre|octubre|novembre|desembre)(?:\s+de)?\s+(\d{4})/
  )
  if (ambMes) {
    const [, dia, mes, any] = ambMes
    return dataIso(`${any}-${String(MESOS_TITOL.indexOf(mes) + 1).padStart(2, '0')}-${dia.padStart(2, '0')}`)
  }
  const numeric = t.match(/\b(\d{1,2})[/\-.](\d{1,2})[/\-.](\d{2,4})\b/)
  if (numeric) {
    const [, dia, mes, anyCurta] = numeric
    const any = anyCurta.length === 2 ? `20${anyCurta}` : anyCurta
    return dataIso(`${any}-${mes.padStart(2, '0')}-${dia.padStart(2, '0')}`)
  }
  return null
}

// La data d'una convocatòria: la que declara el portal si és completa i, si
// només diu l'any o res, la que porta el títol.
export function dataDeConvocatoria(doc, { avui, max = null } = {}) {
  const delCamp = dataPlausible(doc?.data, { avui, max })
  if (delCamp) return delCamp
  const delTitol = dataDeTitol(doc?.titol)
  if (!delTitol) return null
  return dataPlausible(delTitol, { avui, max })
}

export const SITE = process.env.SITE_URL ?? 'https://municipia.cat'

// El sha256 dels documents del portal pot venir escurçat a 16 caràcters i el
// del mateix PDF al dataset sencer: es comparen pels primers 16, que són els
// mateixos, i així el duplicat es reconeix sigui quina sigui la font.
export function keyDe(doc) {
  if (!doc) return null
  if (doc.sha256) return `sha:${String(doc.sha256).slice(0, 16).toLowerCase()}`
  if (doc.url) return `url:${String(doc.url).replace(/\/+$/, '').toLowerCase()}`
  return null
}

export function hostDe(url) {
  if (!url) return null
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return null
  }
}

// Un butlletí oficial es reconeix pel host de la URL; així no cal cap llista
// mantinguda a mà per a cada document.
export function butlletiDe(url) {
  const host = hostDe(url)
  if (!host) return null
  if (host === 'bop.diba.cat' || host.endsWith('.bop.diba.cat')) {
    return { id: 'bop-barcelona', nom: 'BOP de Barcelona', url: 'https://bop.diba.cat' }
  }
  if (host === 'ssl4.ddgi.cat' || host.endsWith('.ddgi.cat')) {
    return { id: 'bop-girona', nom: 'BOP de Girona', url: 'https://ssl4.ddgi.cat' }
  }
  if (host.includes('diputaciolleida.cat')) {
    return { id: 'bop-lleida', nom: 'BOP de Lleida', url: 'https://www.diputaciolleida.cat/bop/' }
  }
  if (host.includes('dogc.gencat.cat') || host.includes('portaldogc.gencat.cat')) {
    return { id: 'dogc', nom: 'DOGC', url: 'https://dogc.gencat.cat' }
  }
  if (host === 'cido.diba.cat') {
    return { id: 'cido', nom: 'CIDO (Diputació de Barcelona)', url: 'https://cido.diba.cat' }
  }
  return null
}

// Llegeix la llista de documents d'un `_index.json`: segons el tipus viuen a
// `documents`, `ooff` o `anuncis`.
export function documentsDeIndex(index) {
  return [index?.documents, index?.ooff, index?.anuncis].filter(Array.isArray).flat()
}

// Què hem pogut llegir nosaltres. Separa el que és de l'ajuntament (publicat)
// del que és deute nostre (errors de lectura, OCR pendent, sense text).
export function construeixLectura(totsDocs) {
  let enllacats = 0
  let marcatsDuplicat = 0
  let repetits = 0
  const unics = new Map()
  for (const { doc, tipus } of totsDocs) {
    if (doc.classe === 'pagina') continue
    enllacats += 1
    if (doc.estat === 'duplicat') {
      marcatsDuplicat += 1
      continue
    }
    const clau = keyDe(doc) ?? `id:${tipus}:${doc.id}`
    if (unics.has(clau)) {
      repetits += 1
      continue
    }
    unics.set(clau, { doc, tipus })
  }

  let extret = 0
  let senseText = 0
  let senseDocument = 0
  let pendentOcr = 0
  const perExtraccio = { 'text-natiu': 0, ocr: 0, mixt: 0, html: 0 }
  const errors = new Map()

  for (const { doc } of unics.values()) {
    const estat = doc.estat
    if (estat === 'extret' || estat === 'publicada') {
      extret += 1
      const metode = doc.extraccio ?? 'altres'
      perExtraccio[metode] = (perExtraccio[metode] ?? 0) + 1
    } else if (estat === 'sense-text') {
      senseText += 1
      if (doc.pendent_ocr) pendentOcr += 1
    } else if (estat === 'sense-document') {
      senseDocument += 1
    } else if (estat === 'error') {
      // Un enllaç trencat (404/410) o un edicte retirat no és un error de
      // lectura nostre: el document ja no és enlloc i no el tornarem a
      // demanar. Va a la seva pròpia comptabilitat (`construeixEnllacos`).
      if (estatEnllac(doc)) continue
      const host = hostDe(doc.url ?? doc.pdf ?? doc.fitxa) ?? 'altres'
      const motiu = motiuError(doc.motiu)
      const clau = `${host}|${motiu}`
      const entrada = errors.get(clau) ?? { host, n: 0, motiu }
      entrada.n += 1
      errors.set(clau, entrada)
    }
  }

  return {
    lectura: {
      enllacats,
      unics: unics.size,
      extret,
      per_extraccio: perExtraccio,
      sense_text: senseText,
      pendent_ocr: pendentOcr,
      sense_document: senseDocument,
      duplicats: marcatsDuplicat + repetits,
      errors: [...errors.values()].sort((a, b) => b.n - a.n).slice(0, 6),
    },
    unics,
  }
}

// Els missatges d'error porten la URL del PDF a dins, i llavors cada document
// seria una línia diferent. Es queda el tipus d'error, sense la URL.
function motiuError(motiu) {
  const text = String(motiu ?? '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\(\s*\)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (!text) return 'Error de lectura'
  if (/no s'ha pogut llegir/i.test(text)) return "No s'ha pogut llegir"
  return text.slice(0, 80)
}

// ---- Enllaços trencats ----
//
// Un document que l'ajuntament enllaça i que el servidor ja no serveix (404 o
// 410) no és un error de lectura nostre: és un enllaç publicat que apunta a un
// fitxer que ja no hi és. Es compta a part perquè diu com es manté la web de
// l'ajuntament, i el motor ja l'exclou dels reintents (és permanent).
//
// El tauler electrònic és un cas a banda: quan acaba el termini d'un edicte el
// tauler el retira i deixa de servir-lo (403, «no és visible»). No és un
// enllaç trencat, és un edicte retirat, i es compta sol.
const ENLLAC_TRENCAT = /HTTP Error (404|410)\b/i
const ENLLAC_RETIRAT = /ja no és visible al tauler \(retirat\)/i

export function estatEnllac(doc) {
  if (!doc || doc.estat !== 'error') return null
  const text = String(doc.error ?? doc.motiu ?? '')
  if (ENLLAC_RETIRAT.test(text)) return 'retirat'
  if (ENLLAC_TRENCAT.test(text)) return 'trencat'
  return null
}

export function construeixEnllacos(unics, { avui = null, limit = 60 } = {}) {
  const llista = []
  const hosts = new Map()
  const perTipus = new Map()
  let retirats = 0
  for (const { doc, tipus } of unics.values()) {
    if (doc.classe === 'pagina') continue
    const estat = estatEnllac(doc)
    if (!estat) continue
    if (estat === 'retirat') {
      retirats += 1
      continue
    }
    const url = doc.url ?? doc.pdf ?? doc.fitxa ?? null
    const host = hostDe(url) ?? 'altres'
    hosts.set(host, (hosts.get(host) ?? 0) + 1)
    perTipus.set(tipus, (perTipus.get(tipus) ?? 0) + 1)
    llista.push({
      id: doc.id ?? null,
      tipus,
      titol: doc.titol ?? null,
      data: doc.data ?? null,
      url,
      host,
    })
  }
  llista.sort(
    (a, b) =>
      String(b.data ?? '').localeCompare(String(a.data ?? '')) ||
      String(a.titol ?? '').localeCompare(String(b.titol ?? ''), 'ca')
  )
  const compta = (mapa) =>
    [...mapa.entries()]
      .sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])))
      .slice(0, 6)
  return {
    esquema: 1,
    generat: avui,
    trencats: llista.length,
    retirats,
    hosts: compta(hosts).map(([host, n]) => ({ host, n })),
    per_tipus: compta(perTipus).map(([tipus, n]) => ({ tipus, n })),
    enllacos: llista.slice(0, limit),
  }
}

// Els documents més recents amb una data que ens podem creure: ISO, no futura,
// no posterior a la revisió. Un document sense data no és una novetat.
export function construeixNovetats({ nom, ine, unics, avui, revisat, limit = 30 }) {
  const llista = []
  for (const { doc, tipus } of unics.values()) {
    if (doc.classe === 'pagina') continue
    if (doc.estat === 'duplicat') continue
    const data = dataPlausible(doc.data, { avui, max: revisat })
    if (!data) continue
    if (!doc.id || !doc.titol) continue
    llista.push({
      id: doc.id,
      tipus,
      titol: titolNet(doc.titol, { url: doc.url ?? doc.pdf ?? doc.fitxa ?? null, alternatiu: doc.id }),
      data,
      seccio: doc.seccio ?? null,
      url: doc.url ?? doc.pdf ?? doc.fitxa ?? null,
      estat: doc.estat ?? null,
      extraccio: doc.extraccio ?? null,
      nom,
      ine,
    })
  }
  llista.sort(
    (a, b) =>
      b.data.localeCompare(a.data) ||
      String(a.titol).localeCompare(String(b.titol), 'ca') ||
      String(a.id).localeCompare(String(b.id))
  )
  return llista.slice(0, limit)
}

function escapaXml(valor) {
  return String(valor ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function dataAtom(data) {
  return `${data}T00:00:00Z`
}

// Fil Atom estàtic. Es genera un fitxer per municipi i un per comarca: no
// passa per cap Function, no gasta quota i el navegador el pugui subscriure.
export function atomFeed({ titol, id, link, self, items = [], updated = null }) {
  const dataMax = updated ?? items[0]?.data ?? '2026-01-01'
  const entrades = items.map((item) => {
    const data = item.data ?? dataMax
    const enllac =
      item.enllac ??
      (item.ine && item.id
        ? `${SITE}/municipi/${item.ine}/document/${encodeURIComponent(item.id)}`
        : link)
    return [
      '  <entry>',
      `    <title>${escapaXml(item.titol)}</title>`,
      `    <link href="${escapaXml(enllac)}"/>`,
      `    <id>${escapaXml(`${SITE}/item/${item.ine}-${item.id}`)}</id>`,
      `    <updated>${dataAtom(data)}</updated>`,
      item.resum ? `    <summary>${escapaXml(item.resum)}</summary>` : null,
      '  </entry>',
    ]
      .filter(Boolean)
      .join('\n')
  })
  return [
    '<?xml version="1.0" encoding="utf-8"?>',
    '<feed xmlns="http://www.w3.org/2005/Atom">',
    `  <title>${escapaXml(titol)}</title>`,
    `  <id>${escapaXml(id)}</id>`,
    `  <link href="${escapaXml(link)}" rel="alternate" type="text/html"/>`,
    `  <link href="${escapaXml(self)}" rel="self" type="application/atom+xml"/>`,
    `  <updated>${dataAtom(dataMax)}</updated>`,
    '  <author><name>MunicipIA</name></author>',
    ...entrades,
    '</feed>',
    '',
  ].join('\n')
}

// Llista de fonts oficials d'un municipi (issue #67). Cada font diu quants
// documents ha aportat, quants s'han pogut llegir i quan es va revisar.
export function construeixFonts({
  ine,
  municipi,
  portal,
  tipus,
  plensIndex,
  graf = null,
  revisat = null,
  totsDocs = [],
}) {
  const mapa = new Map()
  const afegeix = (entrada) => {
    const clau = `${entrada.tipus}|${entrada.id}`
    const actual = mapa.get(clau)
    if (!actual) {
      mapa.set(clau, {
        tipus: entrada.tipus,
        id: entrada.id,
        nom: entrada.nom,
        url: entrada.url ?? null,
        documents: entrada.documents ?? 0,
        amb_text: entrada.amb_text ?? 0,
        errors: entrada.errors ?? 0,
        revisat: entrada.revisat ?? null,
        metode: entrada.metode ?? null,
        confianca: entrada.confianca ?? null,
        seccions: new Set(),
      })
    } else {
      actual.documents += entrada.documents ?? 0
      actual.amb_text += entrada.amb_text ?? 0
      actual.errors += entrada.errors ?? 0
      if (entrada.revisat && (!actual.revisat || entrada.revisat > actual.revisat)) {
        actual.revisat = entrada.revisat
      }
      if (entrada.metode && !actual.metode) actual.metode = entrada.metode
      if (entrada.confianca && !actual.confianca) actual.confianca = entrada.confianca
    }
    const desti = mapa.get(clau)
    for (const s of entrada.seccions ?? []) if (s) desti.seccions.add(s)
    return desti
  }

  const statsDe = (docs) => {
    let ambText = 0
    let errors = 0
    const seccions = new Set()
    for (const doc of docs) {
      if (doc.classe === 'pagina') continue
      if (doc.seccio) seccions.add(doc.seccio)
      if (doc.estat === 'extret' || doc.estat === 'publicada') ambText += 1
      // Els enllaços trencats (404/410) no són errors de lectura nostres: van
      // a la comptabilitat d'enllaços i no a la de fonts.
      if (doc.estat === 'error' && !estatEnllac(doc)) errors += 1
    }
    return {
      documents: docs.filter((d) => d.classe !== 'pagina').length,
      amb_text: ambText,
      errors,
      seccions: [...seccions],
    }
  }

  for (const t of tipus) {
    const docs = t.docs ?? []
    const stats = statsDe(docs)
    const font = String(t.font ?? '')
    const dataset = font.startsWith('aoc:') ? font.slice(4) : null
    if (t.id === 'pagina-portal') {
      afegeix({
        tipus: 'portal-aoc',
        id: 'portal',
        nom: 'Portal de transparència (AOC)',
        url: portal?.url ?? null,
        revisat: t.revisat ?? null,
        metode: 'portal',
        ...stats,
      })
    } else if (t.id === 'pagina-web') {
      afegeix({
        tipus: 'web-municipal',
        id: 'web',
        nom: 'Web municipal',
        url: municipi?.web ?? null,
        revisat: t.revisat ?? null,
        metode: 'crawl-web',
        ...stats,
      })
    } else if (t.id === 'pagina-sede') {
      const url = docs.find((d) => d.url)?.url ?? null
      afegeix({
        tipus: 'sede',
        id: 'sede',
        nom: 'Seu electrònica',
        url: url ? new URL(url).origin : null,
        revisat: t.revisat ?? null,
        metode: 'seu',
        ...stats,
      })
    } else if (t.id === 'planejament-rpuc') {
      afegeix({
        tipus: 'rpuc',
        id: 'rpuc',
        nom: 'Registre de Planejament Urbanístic (RPUC)',
        url: 'https://planejamenturbanisme.territori.gencat.cat/rpucportal/#/consulta/cerca',
        revisat: t.revisat ?? null,
        metode: 'registre',
        documents: t.resum?.total ?? stats.documents,
        amb_text: t.resum?.amb_text ?? stats.amb_text,
        errors: stats.errors,
        seccions: t.seccio ? [t.seccio] : [],
      })
    } else if (dataset) {
      afegeix({
        tipus: 'dataset-aoc',
        id: dataset,
        nom: `Conjunt de dades obertes · ${dataset}`,
        url: `https://dadesobertes.seu-e.cat/dataset/${dataset}`,
        revisat: t.revisat ?? null,
        metode: 'dataset',
        ...stats,
      })
    } else if (t.id === 'plens') {
      /* els plens van a part, més avall */
    } else if (stats.documents > 0) {
      afegeix({
        tipus: 'gestiona',
        id: t.id,
        nom: t.nom ?? t.id,
        url: t.portal ?? null,
        revisat: t.revisat ?? null,
        metode: font || null,
        ...stats,
      })
    }
  }

  if (plensIndex) {
    const seccions = new Set()
    for (const s of plensIndex.sessions ?? []) if (s.seccio) seccions.add(s.seccio)
    afegeix({
      tipus: 'plens',
      id: 'plens',
      nom: 'Sessions del Ple i òrgans de govern',
      url: portal?.url ?? null,
      revisat: plensIndex.revisat ?? null,
      metode: 'taules',
      documents: plensIndex.resum?.documents ?? 0,
      amb_text: plensIndex.resum?.amb_text ?? plensIndex.resum?.amb_documents ?? 0,
      errors: 0,
      seccions: [...seccions],
    })
  }

  // Butlletins oficials: es classifiquen pel host de la URL de cada document.
  const butlletins = new Map()
  for (const { doc } of totsDocs) {
    if (doc.classe === 'pagina') continue
    const b = butlletiDe(doc.url ?? doc.pdf ?? doc.fitxa)
    if (!b) continue
    const entrada = butlletins.get(b.id) ?? {
      ...b,
      documents: 0,
      amb_text: 0,
      errors: 0,
      seccions: new Set(),
    }
    entrada.documents += 1
    if (doc.estat === 'extret' || doc.estat === 'publicada') entrada.amb_text += 1
    if (doc.estat === 'error' && !estatEnllac(doc)) entrada.errors += 1
    if (doc.seccio) entrada.seccions.add(doc.seccio)
    butlletins.set(b.id, entrada)
  }
  for (const b of butlletins.values()) {
    afegeix({
      tipus: 'butlleti',
      id: b.id,
      nom: b.nom,
      url: b.url,
      revisat,
      documents: b.documents,
      amb_text: b.amb_text,
      errors: b.errors,
      seccions: [...b.seccions],
    })
  }

  // El graf de fonts (dades/portals/<slug>.yaml) afegeix el mapa de què
  // publiquem on, tot i que encara no hi hagi cap document.
  if (graf) {
    const nodes = graf.nodes ?? []
    const arengades = graf.arengades ?? []
    for (const node of nodes) {
      const seccions = new Set(
        arengades.filter((a) => a.node === node.id).map((a) => a.seccio).filter(Boolean)
      )
      const arenga = arengades.find((a) => a.node === node.id)
      const tipusNode =
        node.tipus === 'portal-aoc'
          ? 'portal-aoc'
          : node.tipus === 'dataset-aoc'
            ? 'dataset-aoc'
            : node.tipus === 'sede'
              ? 'sede'
              : node.tipus === 'gestiona'
                ? 'gestiona'
                : 'web-municipal'
      // Encaixa amb una font ja calculada del mateix tipus (portal, web,
      // datasets) per no duplicar-la; si no, s'afegeix com a font coneguda
      // sense documents.
      const candidates = [...mapa.values()].filter((f) => f.tipus === tipusNode)
      const encaix =
        candidates.find((f) => f.id === node.id) ??
        (node.tipus === 'dataset-aoc'
          ? candidates[0]
          : candidates.find((f) => f.url && node.url && sameHost(f.url, node.url)) ??
            (candidates.length === 1 ? candidates[0] : null))
      if (encaix) {
        if (!encaix.url && node.url) encaix.url = node.url
        if (!encaix.metode && arenga?.metode) encaix.metode = arenga.metode
        if (!encaix.confianca && arenga?.confianca) encaix.confianca = arenga.confianca
        if (arenga?.comprovat && (!encaix.revisat || arenga.comprovat > encaix.revisat)) {
          encaix.revisat = arenga.comprovat
        }
        for (const s of seccions) encaix.seccions.add(s)
      } else {
        afegeix({
          tipus: tipusNode,
          id: node.id,
          nom: node.nota ?? node.id,
          url: node.url ?? null,
          revisat: arenga?.comprovat ?? graf.revisat ?? revisat,
          metode: arenga?.metode ?? null,
          confianca: arenga?.confianca ?? null,
          documents: 0,
          amb_text: 0,
          errors: 0,
          seccions: [...seccions],
        })
      }
    }
  }

  const fonts = [...mapa.values()]
    .map((f) => ({
      tipus: f.tipus,
      id: f.id,
      nom: f.nom,
      url: f.url,
      documents: f.documents ?? 0,
      amb_text: f.amb_text ?? 0,
      errors: f.errors ?? 0,
      revisat: f.revisat ?? null,
      metode: f.metode ?? null,
      confianca: f.confianca ?? null,
      seccions: [...(f.seccions ?? [])].sort(),
    }))
    .sort(
      (a, b) =>
        b.documents - a.documents || String(a.nom).localeCompare(String(b.nom), 'ca')
    )

  return {
    esquema: 1,
    ine,
    generat: new Date().toISOString().slice(0, 10),
    revisat,
    te_graf: Boolean(graf),
    fonts,
  }
}

function sameHost(a, b) {
  const ha = hostDe(a)
  const hb = hostDe(b)
  return Boolean(ha && hb && (ha === hb || ha.endsWith(`.${hb}`) || hb.endsWith(`.${ha}`)))
}

// L'arbre del portal sense els documents: el que la fitxa necessita per pintar
// el mapa de 135 seccions sense baixar el `index.json` sencer (que porta tots
// els documents del municipi i pot pesar 2,4 MB). Els documents es queden a
// `index.json`, que només baixen les vistes de secció i de document.
export function arbreDe(index) {
  const families = (index.families ?? []).map((f) => ({
    id: f.id,
    nom: f.nom,
    url: f.url,
    ambDades: f.ambDades,
    blocs: (f.blocs ?? []).map((b) => ({
      id: b.id,
      nom: b.nom,
      url: b.url,
      ambDades: b.ambDades,
      seccions: (b.seccions ?? []).map((s) => ({
        id: s.id,
        slug: s.slug,
        nom: s.nom,
        url: s.url,
        estat: s.estat,
        actualitzat: s.actualitzat ?? null,
        motiu: s.motiu ?? null,
        mode: s.mode ?? null,
        n: s.n ?? 0,
        nPortal: s.nPortal ?? 0,
        tipus: s.tipus ?? [],
        taules: s.taules ?? [],
      })),
    })),
  }))
  return {
    slug: index.slug,
    municipi: index.municipi,
    revisat: index.revisat,
    ingesta: index.ingesta ?? null,
    portal: index.portal,
    resum: index.resum,
    families,
  }
}

// Les quatre dimensions de la fitxa, explicables una a una. `seccions` és la
// llista que s'ha anat omplint al bucle de l'índex amb l'estat de cobertura i
// la data de l'últim document de cada secció.
export function construeixEstat({
  ine,
  estatLectura,
  fonts,
  seccions,
  plensIndex,
  convocatories = [],
  població,
  revisat,
  avui,
  enllacos = null,
}) {
  const total = seccions.length
  const cobertura = {
    total,
    amb_text: 0,
    publicat_no_llegit: 0,
    nomes_pagina: 0,
    en_blanc: 0,
    sense_font: 0,
    no_revisat: 0,
    per_familia: [],
    per_seccio: [],
  }
  const families = new Map()
  for (const s of seccions) {
    const estat = s.cobertura ?? 'no-revisat'
    cobertura[estat.replace(/-/g, '_')] += 1
    const fam = families.get(s.familia) ?? {
      id: s.familia,
      total: 0,
      amb_text: 0,
      publicat_no_llegit: 0,
      nomes_pagina: 0,
      en_blanc: 0,
      sense_font: 0,
      no_revisat: 0,
    }
    fam.total += 1
    fam[estat.replace(/-/g, '_')] += 1
    families.set(s.familia, fam)
    cobertura.per_seccio.push({ id: s.id, estat, n: s.n ?? 0 })
  }
  cobertura.per_familia = [...families.values()]

  const frescorResum = { al_dia: 0, endarrerit: 0, aturat: 0, sense_data: 0 }
  const frescorSeccions = []
  for (const s of seccions) {
    const estat = s.frescor ?? 'sense-data'
    frescorResum[estat.replace(/-/g, '_')] += 1
    frescorSeccions.push({
      id: s.id,
      periodicitat: s.periodicitat,
      ultim: s.ultim ?? null,
      estat,
      data_portal: s.data_portal ?? null,
    })
  }
  const ultims = frescorSeccions.map((s) => s.ultim).filter(Boolean).sort()
  const ultimDocument = ultims.at(-1) ?? null

  // El mínim legal de l'article 46.2.a LBRL compta sessions ordinàries: les
  // extraordinàries i les urgents no hi sumen. I només les que tenen acta: una
  // convocatòria no és una sessió celebrada (l'índex de plens porta les dues).
  const sessionsPle = (plensIndex?.sessions ?? []).filter(
    (s) =>
      (s.organ_normalitzat ?? normalitzaOrgan(s.organ)) === 'ple' &&
      teActa(s) &&
      !/extraord|urgent/i.test(String(s.tipus ?? ''))
  )
  const datesPle = sessionsPle
    .map((s) => dataPlausible(s.data, { avui, max: revisat }))
    .filter(Boolean)
    .sort()
  const perAnyPle = new Map()
  for (const d of datesPle) {
    const any = Number(d.slice(0, 4))
    perAnyPle.set(any, (perAnyPle.get(any) ?? 0) + 1)
  }

  // El senyal que faltava: l'ajuntament convoca el Ple però l'acta no arriba.
  // L'acta de cada sessió s'aprova a la sessió següent, així que una
  // convocatòria posterior a l'última acta vol dir que hi ha hagut una sessió
  // de la qual encara no consta l'acta. La llista es queda les sis últimes:
  // més enllà ja és un patró, no un retard.
  const datesConvocatoria = convocatories
    .map((d) => dataPlausible(d, { avui, max: revisat }))
    .filter(Boolean)
    .sort()
  const ultimaConvocatoria = datesConvocatoria.at(-1) ?? null
  // Es compara amb l'última acta de Ple de qualsevol tipus (també les
  // extraordinàries): una extraordinària amb acta no és cap forat.
  const datesActaPle = (plensIndex?.sessions ?? [])
    .filter(
      (s) => (s.organ_normalitzat ?? normalitzaOrgan(s.organ)) === 'ple' && teActa(s)
    )
    .map((s) => dataPlausible(s.data, { avui, max: revisat }))
    .filter(Boolean)
    .sort()
  const ultimaActa = datesActaPle.at(-1) ?? null
  const senseActa = datesConvocatoria.filter((d) => !ultimaActa || d > ultimaActa)

  const estat = {
    esquema: 1,
    ine,
    generat: avui,
    revisat,
    ajuntament: {
      cobertura,
      frescor: {
        ultim_document: ultimDocument,
        plens: {
          ultima_sessio: datesPle.at(-1) ?? null,
          ultima_acta: ultimaActa,
          ultima_convocatoria: ultimaConvocatoria,
          convocatoria_sense_acta: senseActa.length > 0,
          convocatories_sense_acta: senseActa.slice(-6),
          minim_legal_any: minimLegalPlens(població),
          per_any: [...perAnyPle.entries()]
            .sort((a, b) => a[0] - b[0])
            .map(([any, sessions]) => ({ any, sessions })),
        },
        seccions: frescorSeccions,
        resum: frescorResum,
      },
      // Els enllaços que l'ajuntament publica i que ja no porten enlloc. Les
      // xifres viatgen amb l'estat perquè la fitxa les ensenyi a dalt de tot;
      // la llista sencera va a `enllacos.json` i es demana després.
      enllacos: {
        trencats: enllacos?.trencats ?? 0,
        retirats: enllacos?.retirats ?? 0,
        hosts: enllacos?.hosts ?? [],
        per_tipus: enllacos?.per_tipus ?? [],
      },
    },
    municipia: {
      lectura: estatLectura,
      fonts: { total: fonts.fonts.length, llista: fonts.fonts },
    },
  }
  return estat
}

