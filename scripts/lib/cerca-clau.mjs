// Clau d'invalidació d'un índex de cerca per municipi.
//
// L'índex de cerca d'un municipi només depèn de la llista de documents que
// entren al catàleg (id, títol, data, fitxer, ruta, estat) i de l'empremta del
// text de cada un. Si aquesta clau no ha canviat i la versió del tokenitzador
// tampoc, el `cerca.json` de la passada anterior es pot reaprofitar tal qual
// (issue #63). Així una passada amb 200 municipis canviats deixa de
// retokenitzar els altres 747.
//
// La funció és pura i exportada perquè els tests puguin comprovar que canvia
// quan ha de canviar (un text diferent, un títol diferent, un tokenitzador
// diferent) i que no canvia quan no toca.

import { createHash } from 'node:crypto'
import { VERSIO_TOKENITZADOR } from './termes.mjs'

export function clauCerca(documents) {
  const base = documents.map((d) => [
    d.id ?? null,
    d.titol ?? d.id ?? null,
    d.data ?? null,
    d.fitxer ?? null,
    d.ruta ?? null,
    d.empremta ?? null,
    d.estat ?? null,
  ])
  return createHash('sha256')
    .update(VERSIO_TOKENITZADOR)
    .update('\n')
    .update(JSON.stringify(base))
    .digest('hex')
    .slice(0, 16)
}
