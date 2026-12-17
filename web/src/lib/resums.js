// El resum de cada municipi (documents, pàgines, seccions amb data…) és un
// actiu estàtic (`/dades/resum.json`), no un mòdul del bundle.
//
// Canvia a cada actualització de dades, i com a mòdul obligava a recompilar-ho
// tot. Són 700 KB i només el baixen la portada del directori i la fitxa d'un
// municipi.
const resposta = await fetch('/dades/resum.json')
if (!resposta.ok) throw new Error(`No s'ha pogut carregar el resum (${resposta.status})`)

export const resums = await resposta.json()
