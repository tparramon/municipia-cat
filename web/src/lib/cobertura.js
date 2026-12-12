// Nivell de transparència d'un municipi, calculat només amb el que ha
// indexat: seccions del portal que tenen documents propis o text de la pàgina
// oficial. No hi ha cap municipi de mostra ni cap excepció: tots es mesuren
// amb la mateixa vara.

export function coberturaDe(resum) {
  if (!resum?.seccions) return 0
  return Math.round((((resum.amb_dades ?? 0) + (resum.amb_pagina ?? 0)) / resum.seccions) * 100)
}

export const NIVELLS = [
  {
    clau: 'capdavanter',
    nom: 'Capdavanter',
    minim: 95,
    descripcio: 'Gairebé totes les seccions del portal tenen text o documents.',
  },
  {
    clau: 'amb-dades',
    nom: 'Amb dades',
    minim: 75,
    descripcio: 'La major part del portal és consultable en text.',
  },
  {
    clau: 'primera-passa',
    nom: 'Primera passa',
    minim: 1,
    descripcio: 'Hi ha documents transcrits, però encara falten seccions.',
  },
  {
    clau: 'sense-dades',
    nom: 'Sense dades',
    minim: 0,
    descripcio: 'El portal encara no té cap document indexat.',
  },
]

export function nivellCobertura(resum) {
  const cobertura = coberturaDe(resum)
  const nivell = NIVELLS.find((n) => cobertura >= n.minim) ?? NIVELLS[NIVELLS.length - 1]
  return { ...nivell, cobertura }
}
