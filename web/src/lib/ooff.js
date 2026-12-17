import { index as mapa } from './directori.js'
import { descarregaText } from './text-fetch.js'

// Els fitxers generats viuen a `web/public/dades/<slug>/` i es demanen amb
// `fetch`: són dades, no codi. Carregar-los com a mòduls obligava a recompilar
// el bundle sencer a cada actualització.
const desa = new Map() // camí -> promesa del JSON

function carrega(cami) {
  if (!desa.has(cami)) {
    const promesa = fetch(cami)
      .then((resposta) => (resposta.ok ? resposta.json() : null))
      .catch(() => null)
    desa.set(cami, promesa)
  }
  return desa.get(cami)
}

export function teDocuments(ine) {
  return Boolean(mapa[String(ine)])
}

export async function documentsDe(ine) {
  const slug = mapa[String(ine)]
  if (!slug) return null
  return carrega(`/dades/${slug}/index.json`)
}

// Mètriques del municipi: la corba de documents per any, els forats i quatre
// xifres de capçalera. És un fitxer propi (`metriques.json`, un parell de KB)
// perquè el genera una feina per municipi i no el desplegament sencer: la fitxa
// el demana quan s'obre i, si encara no hi és, la secció no es pinta.
export async function metriquesDe(ine) {
  const slug = mapa[String(ine)]
  if (!slug) return null
  return carrega(`/dades/${slug}/metriques.json`)
}

export function seccionsDe(dades) {
  if (!dades) return []
  return (dades.families ?? []).flatMap((f) =>
    (f.blocs ?? []).flatMap((b) =>
      (b.seccions ?? []).map((s) => ({ ...s, familia: f, bloc: b }))
    )
  )
}

export function seccioDe(dades, slug) {
  return seccionsDe(dades).find((s) => s.slug === slug) ?? null
}

export function documentsDeSeccio(seccio) {
  if (!seccio) return []
  return (seccio.grups ?? []).flatMap((g) =>
    (g.documents ?? []).map((d) => ({ ...d, grup: g.nom }))
  )
}

export function documentPerId(dades, id) {
  for (const seccio of seccionsDe(dades)) {
    for (const grup of seccio.grups ?? []) {
      const trobat = (grup.documents ?? []).find((d) => d.id === id)
      if (trobat) return { ...trobat, tipus: seccio.tipus?.[0] ?? null, seccio }
    }
  }
  return null
}

// El text d'un document es demana a `/text/<ine>/<id>.md` (markdown amb
// frontmatter). El serveix una Pages Function a partir de `dades/`, aixi que el
// bundle no ha de portar un fitxer per document.
export async function textDe(ine, id) {
  return descarregaText({ ine, id, fitxer: `/text/${ine}/${encodeURIComponent(id)}.md` })
}

export async function taulaDe(slug, tipus) {
  return carrega(`/dades/${slug}/taules/${tipus}.json`)
}

export const ESTATS = {
  publicada: 'Publicada',
  extret: 'Text complet',
  'dins-anunci': "Dins d'un anunci",
  modificada: 'Només la modificació',
  'no-publicada': 'No publicada',
  'sense-document': 'Sense document',
  'sense-text': 'Sense text llegible',
  error: 'Error',
}
