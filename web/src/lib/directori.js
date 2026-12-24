// El mapa INE -> slug dels municipis és un actiu estàtic (`/dades/index.json`),
// no un mòdul del bundle. Es demana quan cal i es desa la promesa.
import { carregaJson } from './carrega.js'

export function carregaMapa() {
  return carregaJson('/dades/index.json')
}

// Les dades de la font del directori (organisme, llicència, data de
// descàrrega...) són un fitxer diminut. Abans s'importava `municipis.json`
// sencer (458 KB) al bundle principal per llegir-ne només això (issue #69).
export function carregaMeta() {
  return carregaJson('/dades/meta.json')
}
