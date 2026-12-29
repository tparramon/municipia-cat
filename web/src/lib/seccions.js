// Com s'ensenya una secció del portal de transparència.
import { formataNombre } from './dades.js'
import { tipografia } from './noms.js'

// Sis seccions pengen d'una altra i el seu nom sol no diu de què parla: hi ha
// un «Despeses per programa» del pressupost i un altre de la liquidació. El
// nom de la taula sí que ho diu.
export function nomSeccio(seccio) {
  if (!seccio) return ''
  const filla = String(seccio.slug ?? '').split('--').length > 3
  const taula = seccio.taules?.[0]?.nom
  return tipografia(filla && taula ? taula : seccio.nom)
}

export function comptaDocuments(n) {
  return `${formataNombre(n)} ${n === 1 ? 'document' : 'documents'}`
}

// Què hi ha dins: «240 documents», «taula», «taula i 6 documents».
export function contingutSeccio({ n = 0, taules = [] } = {}) {
  const teTaula = (taules ?? []).length > 0
  if (teTaula && n) return `taula i ${comptaDocuments(n)}`
  if (teTaula) return taules.length === 1 ? 'taula' : `${taules.length} taules`
  return n ? comptaDocuments(n) : ''
}
