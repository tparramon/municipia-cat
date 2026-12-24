// Les xifres de cobertura són actius estàtics, no un mòdul del bundle:
//   /dades/xifres.json        les de capçalera i /agents (uns quants KB)
//   /dades/estadistiques.json els blocs de /dades, amb la llista compacta
//                             de municipis i els rànquings retallats
//
// Cada vista demana el que necessita quan li cal (issue #69): abans
// `estadistiques.json` eren 10 MB i la portada els baixava sempre per un
// top-level await.
import { carregaJson } from './carrega.js'

export function carregaXifres() {
  return carregaJson('/dades/xifres.json')
}

export function carregaEstadistiques() {
  return carregaJson('/dades/estadistiques.json')
}
