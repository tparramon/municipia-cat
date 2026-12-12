// Orígens dels quals acceptem servir un PDF pel visor.
//
// Els portals oficials envien `X-Frame-Options: SAMEORIGIN`, així que el visor
// incrustat només funciona si el PDF surt del nostre origen. Aquesta llista és
// la única font de veritat: la fan servir la Pages Function i el middleware de
// desenvolupament, perquè no divergeixin.

export const HOSTS = [
  'seu-e.cat',
  'cido.diba.cat',
  'diba.cat',
  'dogc.gencat.cat',
  'portaldogc.gencat.cat',
  'dadesobertes.gencat.cat',
  'contractaciopublica.gencat.cat',
  'balenya.cat',
]

export function permes(url) {
  let desti
  try {
    desti = new URL(url)
  } catch {
    return false
  }
  if (desti.protocol !== 'https:') return false
  return HOSTS.some((host) => desti.hostname === host || desti.hostname.endsWith(`.${host}`))
}
