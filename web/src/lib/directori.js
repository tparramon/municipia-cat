// El mapa INE -> slug dels municipis és un actiu estàtic (`/dades/index.json`),
// no un mòdul del bundle.
//
// Per què: quan aquests fitxers s'importaven, cada actualització de dades
// obligava a reconstruir el bundle sencer amb `vite build` (8.500 mòduls, mig
// gigabyte de dades) i el desplegament trigava mitja hora. Com a actiu estàtic,
// una actualització de dades només és copiar JSON: el codi no es toca.
//
// El `fetch` és a dalt de tot (top-level await) perquè el mapa és petit (28 KB)
// i tota la resta de mòduls el poden fer servir de manera síncrona.
const resposta = await fetch('/dades/index.json')
if (!resposta.ok) throw new Error(`No s'ha pogut carregar el directori (${resposta.status})`)

export const index = await resposta.json()
