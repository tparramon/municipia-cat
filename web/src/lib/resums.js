// El resum de cada municipi (documents, pàgines, seccions, les quatre
// dimensions…) és un actiu estàtic, no un mòdul del bundle. Es demana quan la
// vista el necessita, no a l'arrencar (issue #69).
import { carregaJson } from './carrega.js'

// El resum sencer (1,2 MB) només el demana qui necessita el detall per tipus.
export function carregaResums() {
  return carregaJson('/dades/resum.json')
}

// Les xifres que necessiten la portada, el llistat i la comparació amb
// municipis semblants: 195 KB en lloc de 1,2 MB.
export function carregaResumsCurt() {
  return carregaJson('/dades/resums-curt.json')
}
