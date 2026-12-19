// Les xifres de cobertura són un actiu estàtic (`/dades/estadistiques.json`), no
// un mòdul del bundle: 5 MB que només baixen les pàgines que els ensenyen
// (/dades, /agents i el llistat), i que no obliguen a recompilar res quan canvien.
//
// El `fetch` va a dalt de tot perquè les vistes les fan servir de manera
// síncrona dins de `computed`. Com que les vistes són rutes de càrrega mandrosa,
// el fitxer només es demana quan algú hi entra.
const resposta = await fetch('/dades/estadistiques.json')
if (!resposta.ok) throw new Error(`No s'han pogut carregar les estadístiques (${resposta.status})`)

export const estadistiques = await resposta.json()
