// Vista estandarditzada de les ordenances fiscals d'un municipi i matriu
// «qui té què» de Catalunya (issues #76 i #77).
//
// La classificacio de cada document viu al seu `_index.json` (la posa
// `municipia.classifica` a municipia-cat-ops amb el cataleg `cataleg/ooff.yaml`).
// Aqui nomes es tradueix a una taula per codi de cataleg: quines ordenances
// te el municipi, en quin estat les tenim, amb quin numero local i quin
// document les acompanya.
//
// El camp `classificacio.contingut` diu quin paper fa el document:
//   base  -> text propi de l'ordenanca        -> publicada
//   annex -> text complet dins d'un anunci    -> dins-anunci
//   anunci -> l'anunci nomes la cita          -> referenciada
//   resum -> resum/paquet sense text propi    -> fora de la taula
//   fora  -> no es una ordenanca fiscal       -> fora de la taula
// Els documents antics sense `contingut` es tradueixen des del seu `estat`.

export const OOFF_SECCIO =
  'accio-de-govern-i-normativa/normativa-plans-i-programes/ordenances-fiscals'

const RANG_ESTAT = {
  publicada: 5,
  'dins-anunci': 4,
  'nomes-modificacio': 3,
  referenciada: 2,
  'no-publicada': 1,
}

const ESTATS_MATRIU = new Set(['publicada', 'dins-anunci'])

const MAX_DOCS_PER_CODI = 3

function estatDe(doc) {
  const contingut = doc.classificacio?.contingut
  if (contingut) {
    if (contingut === 'fora' || contingut === 'resum') return null
    if (contingut === 'base') return 'publicada'
    if (contingut === 'annex') return 'dins-anunci'
    if (contingut === 'anunci') {
      // En el format antic (Balenyà) la posicio `modificada` nomes te
      // l'anunci de modificacio: no es el mateix que una ordenanca citada.
      return doc.estat === 'modificada' ? 'nomes-modificacio' : 'referenciada'
    }
  }
  // Compatibilitat amb indexs sense `contingut` (abans de la versio 2).
  if (doc.estat === 'dins-anunci') return 'dins-anunci'
  if (doc.estat === 'modificada') return 'nomes-modificacio'
  if (doc.estat === 'no-publicada' || doc.estat === 'sense-document') return 'no-publicada'
  if (['publicada', 'extret', 'duplicat'].includes(doc.estat)) return 'publicada'
  return null
}

function codisDe(doc, catalegPerCodi) {
  const codis = (doc.classificacio?.codis ?? []).filter((c) => catalegPerCodi.has(c))
  const especifics = codis.filter((c) => !catalegPerCodi.get(c).generic)
  // Si ja hi ha un codi especific, el generic («altres taxes municipals») no
  // afegeix res i nomes faria soroll a la taula.
  return especifics.length ? especifics : codis.filter((c) => catalegPerCodi.get(c).generic)
}

function referencia(doc) {
  const ref = { id: doc.id, titol: doc.titol ?? doc.id, estat: doc.estat ?? null }
  if (doc.any) ref.any = doc.any
  if (doc.ruta) ref.ruta = doc.ruta
  if (doc.url) ref.url = doc.url
  return ref
}

function ordenaNumeros(nums) {
  return [...new Set(nums)].sort((a, b) =>
    String(a).localeCompare(String(b), 'ca', { numeric: true })
  )
}

export function construeixVistaOoff(documents, cataleg) {
  const catalegPerCodi = new Map(cataleg.entrades.map((e) => [e.codi, e]))
  const perCodi = new Map()
  const registre = []

  for (const doc of documents ?? []) {
    if (/^OF-\d+$/.test(doc.id ?? '') && doc.classificacio) {
      registre.push({
        id: doc.id,
        titol: doc.titol ?? null,
        estat: doc.estat ?? null,
        codis: codisDe(doc, catalegPerCodi),
      })
    }
    const estat = estatDe(doc)
    if (!estat) continue
    for (const codi of codisDe(doc, catalegPerCodi)) {
      if (!perCodi.has(codi)) perCodi.set(codi, { docs: [], estat: null, numeros: [] })
      const entrada = perCodi.get(codi)
      entrada.docs.push(doc)
      if (!entrada.estat || RANG_ESTAT[estat] > RANG_ESTAT[entrada.estat]) entrada.estat = estat
      const nums = doc.classificacio?.numeros?.[codi]
      if (nums?.length) entrada.numeros.push(...nums)
    }
  }

  const entrades = []
  for (const e of cataleg.entrades) {
    const trobada = perCodi.get(e.codi)
    if (!trobada) continue
    const docs = trobada.docs
      .slice()
      .sort((a, b) => {
        const ra = RANG_ESTAT[estatDe(a)] ?? 0
        const rb = RANG_ESTAT[estatDe(b)] ?? 0
        if (ra !== rb) return rb - ra
        return Number(b.any ?? 0) - Number(a.any ?? 0)
      })
    const numeros = ordenaNumeros(trobada.numeros)
    entrades.push({
      codi: e.codi,
      nom: e.nom,
      naturalesa: e.naturalesa,
      familia: e.familia,
      obligatori: Boolean(e.obligatori),
      generic: Boolean(e.generic),
      ordre: e.ordre ?? 99,
      estat: trobada.estat,
      n: docs.length,
      ...(numeros.length ? { numeros } : {}),
      docs: docs.slice(0, MAX_DOCS_PER_CODI).map(referencia),
    })
  }

  registre.sort((a, b) => a.id.localeCompare(b.id, 'ca', { numeric: true }))
  return {
    versio: cataleg.versio,
    resum: {
      trobades: entrades.length,
      publiques: entrades.filter((e) => e.estat === 'publicada').length,
      referenciades: entrades.filter((e) => e.estat === 'referenciada').length,
      registre: registre.length,
    },
    entrades,
    registre,
  }
}

// Codis específics que el municipi te amb text complet (publicat o dins d'un
// anunci), per a la matriu de Catalunya.
export function codisPublicats(vista, cataleg) {
  const generics = new Set(cataleg.entrades.filter((e) => e.generic).map((e) => e.codi))
  return (vista?.entrades ?? [])
    .filter((e) => ESTATS_MATRIU.has(e.estat) && !generics.has(e.codi))
    .map((e) => e.codi)
}

export function catalegPublic(cataleg) {
  return {
    versio: cataleg.versio,
    entrades: cataleg.entrades.map((e) => ({
      codi: e.codi,
      nom: e.nom,
      naturalesa: e.naturalesa,
      familia: e.familia,
      obligatori: Boolean(e.obligatori),
      generic: Boolean(e.generic),
      ordre: e.ordre ?? 99,
      base_legal: e.base_legal ?? null,
    })),
  }
}

export function construeixMatriu(vistesPerIne, cataleg) {
  const codis = cataleg.entrades.filter((e) => !e.generic).map((e) => e.codi)
  const indexCodi = new Map(codis.map((c, i) => [c, i]))
  const municipis = {}
  for (const [ine, vista] of Object.entries(vistesPerIne)) {
    const trobats = codisPublicats(vista, cataleg)
      .map((c) => indexCodi.get(c))
      .filter((i) => i !== undefined)
      .sort((a, b) => a - b)
    if (trobats.length) municipis[ine] = trobats
  }
  return { versio: cataleg.versio, codis, municipis }
}
