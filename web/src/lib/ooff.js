import balenya from '@/dades/balenya/index.json'

// Municipis amb documents transcrits. S'anira ampliant.
const AMB_DOCUMENTS = { '08017': balenya }

export function documentsDe(ine) {
  return AMB_DOCUMENTS[String(ine)] ?? null
}

export function documentPerId(ine, id) {
  const dades = documentsDe(ine)
  if (!dades) return null
  return [...dades.ooff, ...dades.anuncis].find((d) => d.id === id) ?? null
}

const carregadors = import.meta.glob('../dades/balenya/docs/*.json')

export async function htmlDe(id) {
  const carregador = carregadors[`../dades/balenya/docs/${id}.json`]
  if (!carregador) return null
  const modul = await carregador()
  return modul.default?.html ?? null
}

export const ESTATS = {
  publicada: { etiqueta: 'Publicada', to: 'publicada' },
  'dins-anunci': { etiqueta: "Dins d'un anunci", to: 'anunci' },
  'no-publicada': { etiqueta: 'No publicada', to: 'manca' },
}
