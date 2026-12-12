import mapa from '@/dades/index.json'

// Els fitxers generats viuen a web/src/dades/<slug>/. El glob és obert perquè
// qualsevol municipi ingerit entri sol, sense tocar codi.
const carregadorsIndex = import.meta.glob('../dades/*/index.json')
const carregadorsTaules = import.meta.glob('../dades/*/taules/*.json')

export function teDocuments(ine) {
  return Boolean(mapa[String(ine)])
}

export async function documentsDe(ine) {
  const slug = mapa[String(ine)]
  if (!slug) return null
  const carregador = carregadorsIndex[`../dades/${slug}/index.json`]
  if (!carregador) return null
  const modul = await carregador()
  return modul.default ?? null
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
  const resposta = await fetch(`/text/${ine}/${encodeURIComponent(id)}.md`)
  if (!resposta.ok) return null
  return await resposta.text()
}

export async function taulaDe(slug, tipus) {
  const carregador = carregadorsTaules[`../dades/${slug}/taules/${tipus}.json`]
  if (!carregador) return null
  const modul = await carregador()
  return modul.default ?? null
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
