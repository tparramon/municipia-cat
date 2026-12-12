// Cerca dins del corpus en text pla. Tot passa al navegador: es baixa un índex
// invertit per municipi (`/text/<ine>/cerca.json`) i es resolen les consultes
// sense cap servei.

const cacheIndexos = new Map()

// Mateixa normalització que scripts/indexa-cerca.mjs.
export function normalitza(text) {
  return String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

export async function municipisAmbCerca() {
  const resposta = await fetch('/text/cerca.json', { cache: 'force-cache' })
  if (!resposta.ok) return []
  const dades = await resposta.json()
  return dades.municipis ?? []
}

export async function carregaIndex(ine) {
  if (cacheIndexos.has(ine)) return cacheIndexos.get(ine)
  const promesa = fetch(`/text/${ine}/cerca.json`)
    .then((r) => (r.ok ? r.json() : null))
    .then((dades) => {
      if (!dades) return null
      return { ...dades, documents: dades.documents ?? [], termes: dades.termes ?? {} }
    })
    .catch(() => null)
  cacheIndexos.set(ine, promesa)
  return promesa
}

// Les llistes de documents van en base64 de nombres varint amb delta.
function descodifica(base64) {
  const binari = atob(base64)
  const indexos = []
  let posicio = 0
  let valor = 0
  let desplacament = 0
  for (let i = 0; i < binari.length; i += 1) {
    const byte = binari.charCodeAt(i)
    valor += (byte & 0x7f) << desplacament
    if (byte & 0x80) {
      desplacament += 7
      continue
    }
    posicio += valor
    indexos.push(posicio)
    valor = 0
    desplacament = 0
  }
  return indexos
}

// Retorna els documents que contenen totes les paraules, ordenats pels que en
// contenen més (i, en empat, els més curts, que solen ser més específics).
export function cerca(index, consulta) {
  const paraules = normalitza(consulta).split(' ').filter((p) => p.length > 1 || /^\d+$/.test(p))
  if (paraules.length === 0 || !index) return []

  const listes = []
  for (const paraula of paraules) {
    const postings = index.termes[paraula]
    if (!postings) {
      // Prova el prefix: "transpar" troba "transparencia".
      const candidats = Object.keys(index.termes).filter((t) => t.startsWith(paraula))
      const unio = new Set()
      for (const candidat of candidats) {
        for (const doc of descodifica(index.termes[candidat])) unio.add(doc)
      }
      if (unio.size === 0) return []
      listes.push([...unio])
    } else {
      listes.push(descodifica(postings))
    }
  }

  const comptes = new Map()
  for (const llista of listes) {
    for (const doc of llista) comptes.set(doc, (comptes.get(doc) ?? 0) + 1)
  }

  return [...comptes]
    .filter(([, encerts]) => encerts === listes.length || listes.length > 2)
    .sort((a, b) => b[1] - a[1] || a[0] - b[0])
    .map(([doc]) => index.documents[doc])
    .filter(Boolean)
}

// Treu el primer paràgraf del document que conté la consulta.
export async function fragmentDe(doc, consulta) {
  try {
    const resposta = await fetch(doc.fitxer)
    if (!resposta.ok) return null
    const text = await resposta.text()
    const paraules = normalitza(consulta).split(' ').filter(Boolean)
    for (const bloc of text.split(/\n{2,}/)) {
      const net = bloc.replace(/^#+\s*/, '').trim()
      if (net.length < 40 || net.startsWith('---') || /^\s*\w+:/.test(net)) continue
      const normalitzat = normalitza(net)
      if (paraules.every((p) => normalitzat.includes(p))) {
        return net.length > 280 ? `${net.slice(0, 280).trimEnd()}…` : net
      }
    }
    return null
  } catch {
    return null
  }
}
