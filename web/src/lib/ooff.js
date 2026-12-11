import mapa from '@/dades/balenya/index.json'

const carregadorsIndex = import.meta.glob('../dades/balenya/*/index.json')
const carregadorsDocs = import.meta.glob('../dades/balenya/*/docs/*.json')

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

export function documentPerId(dades, id) {
  if (!dades) return null
  for (const tipus of dades.tipus ?? []) {
    for (const grup of tipus.grups ?? []) {
      const trobat = grup.documents.find((d) => d.id === id)
      if (trobat) return { ...trobat, tipus: tipus.nom }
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

export const ESTATS = {
  publicada: 'Publicada',
  'dins-anunci': "Dins d'un anunci",
  modificada: 'Només la modificació',
  'no-publicada': 'No publicada',
}


