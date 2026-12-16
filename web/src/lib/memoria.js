// Memòria del navegador: els últims municipis que s'han obert.
//
// És l'única cosa que es desa al dispositiu i només serveix per tornar-hi: a la
// portada surten com a dreceres. No s'envia enlloc, no hi ha compte ni galeta
// de sessió, i es pot esborrar des de la mateixa portada.

const CLAU = 'municipia:visitats'
const MAX = 6

function magatzem() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null
    return window.localStorage
  } catch {
    // Mode privat o galetes bloquejades: la web ha de funcionar igual.
    return null
  }
}

export function desaVisitat(ine, nom) {
  const desat = magatzem()
  if (!desat || !ine) return
  const codi = String(ine)
  const previs = llegeix().filter((m) => m.ine !== codi)
  const nou = [{ ine: codi, nom: nom ?? codi, quan: Date.now() }, ...previs].slice(0, MAX)
  try {
    desat.setItem(CLAU, JSON.stringify(nou))
  } catch {
    // Sense espai: no passa res, la resta de la web no en depèn.
  }
}

function llegeix() {
  const desat = magatzem()
  if (!desat) return []
  try {
    const valor = JSON.parse(desat.getItem(CLAU) ?? '[]')
    if (!Array.isArray(valor)) return []
    return valor.filter((m) => m && typeof m.ine === 'string')
  } catch {
    return []
  }
}

// Els visitats, del més recent al més antic, sense repetits.
export function visitats() {
  const vists = new Set()
  return llegeix().filter((m) => {
    if (vists.has(m.ine)) return false
    vists.add(m.ine)
    return true
  })
}

export function oblidaVisitats() {
  const desat = magatzem()
  if (!desat) return
  try {
    desat.removeItem(CLAU)
  } catch {
    // Res a fer.
  }
}
