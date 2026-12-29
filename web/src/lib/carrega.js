// Els JSON grans es demanen amb `fetch` i es desa la PROMESA, no el valor: si
// dues vistes demanen el mateix fitxer alhora, només hi ha una petició.
//
// Es comprova el `content-type`: Cloudflare Pages respon 200 amb la
// `index.html` quan un fitxer no existeix, i sense aquesta comprovació un JSON
// que falta semblaria vàlid.
//
// Hi ha dues maneres de no tenir dades i no s'han de confondre: que el fitxer
// no hi sigui (la resposta és definitiva i es desa) i que la petició hagi
// fallat (xarxa, 5xx, JSON tallat). Una fallada es torna a provar un cop i no
// es desa mai: abans un sol error deixava la vista a zeros tota la sessió.
const desa = new Map()
const fallides = new Set()

const ESPERA_REINTENT = 400

async function demana(cami) {
  const resposta = await fetch(cami)
  if (resposta.status === 404) return null
  if (!resposta.ok) throw new Error(`${cami}: ${resposta.status}`)
  const tipus = resposta.headers.get('content-type') ?? ''
  if (!tipus.toLowerCase().includes('json')) return null
  return resposta.json()
}

async function demanaAmbReintent(cami) {
  try {
    return await demana(cami)
  } catch {
    await new Promise((fet) => setTimeout(fet, ESPERA_REINTENT))
    return demana(cami)
  }
}

export function carregaJson(cami) {
  if (!desa.has(cami)) {
    fallides.delete(cami)
    const promesa = demanaAmbReintent(cami).catch(() => {
      desa.delete(cami)
      fallides.add(cami)
      return null
    })
    desa.set(cami, promesa)
  }
  return desa.get(cami)
}

// Després d'un `null`, diu si és perquè la petició ha fallat (cal oferir de
// tornar-ho a provar) o perquè el fitxer no hi és.
export function haFallat(cami) {
  return fallides.has(cami)
}

export function buidaCau() {
  desa.clear()
  fallides.clear()
}
