// Vista estandarditzada de les ordenances fiscals d'un municipi i matriu
// «qui té què» de Catalunya (issue #76).
//
// La classificacio de cada document viu al seu `_index.json` (la posa
// `municipia.classifica` a municipia-cat-ops amb el cataleg `cataleg/ooff.yaml`).
// Aqui nomes es tradueix a una taula per codi de cataleg: quines ordenances
// te el municipi, en quin estat les tenim i quin document les acompanya.

export const OOFF_SECCIO =
  'accio-de-govern-i-normativa/normativa-plans-i-programes/ordenances-fiscals'

const RANG_ESTAT = {
  publicada: 4,
  'dins-anunci': 3,
  'nomes-modificacio': 2,
  'no-publicada': 1,
}

const MAX_DOCS_PER_CODI = 3

function estatDe(doc) {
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

export function construeixVistaOoff(documents, cataleg) {
  const catalegPerCodi = new Map(cataleg.entrades.map((e) => [e.codi, e]))
  const perCodi = new Map()
  const registre = []

  for (const doc of documents ?? []) {
    const estat = estatDe(doc)
    if (/^OF-\d+$/.test(doc.id ?? '') && doc.classificacio) {
      registre.push({
        id: doc.id,
        titol: doc.titol ?? null,
        estat: doc.estat ?? null,
        codis: codisDe(doc, catalegPerCodi),
      })
    }
    if (!estat) continue
    for (const codi of codisDe(doc, catalegPerCodi)) {
      if (!perCodi.has(codi)) perCodi.set(codi, { docs: [], estat: null })
      const entrada = perCodi.get(codi)
      entrada.docs.push(doc)
      if (!entrada.estat || RANG_ESTAT[estat] > RANG_ESTAT[entrada.estat]) entrada.estat = estat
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
      docs: docs.slice(0, MAX_DOCS_PER_CODI).map(referencia),
    })
  }

  registre.sort((a, b) => a.id.localeCompare(b.id, 'ca', { numeric: true }))
  return {
    versio: cataleg.versio,
    resum: {
      trobades: entrades.length,
      publiques: entrades.filter((e) => e.estat === 'publicada').length,
      registre: registre.length,
    },
    entrades,
    registre,
  }
}

// Codis específics que el municipi te publicats (per a la matriu de Catalunya).
export function codisPublicats(vista, cataleg) {
  const generics = new Set(cataleg.entrades.filter((e) => e.generic).map((e) => e.codi))
  return (vista?.entrades ?? [])
    .filter((e) => e.estat === 'publicada' && !generics.has(e.codi))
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
