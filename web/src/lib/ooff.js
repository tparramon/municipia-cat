import mapa from '@/dades/balenya/index.json'

const carregadorsIndex = import.meta.glob('../dades/balenya/*/index.json')
const carregadorsDocs = import.meta.glob('../dades/balenya/*/docs/*.json')
const carregadorsTaules = import.meta.glob('../dades/balenya/*/taules/*.json')

export function teDocuments(ine) {
  return Boolean(mapa[String(ine)])
}

export async function documentsDe(ine) {
  const slug = mapa[String(ine)]
  if (!slug) return null
  const carregador = carregadorsIndex[`../dades/balenya/${slug}/index.json`]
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

export async function htmlDe(slug, id) {
  const carregador = carregadorsDocs[`../dades/balenya/${slug}/docs/${id}.json`]
  if (!carregador) return null
  const modul = await carregador()
  return modul.default?.html ?? null
}

export async function taulaDe(slug, tipus) {
  const carregador = carregadorsTaules[`../dades/balenya/${slug}/taules/${tipus}.json`]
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
