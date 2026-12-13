// Nivell de transparència d'un municipi, calculat només amb el que ha
// indexat: seccions del portal que tenen documents propis o text de la pàgina
// oficial. No hi ha cap municipi de mostra ni cap excepció: tots es mesuren
// amb la mateixa vara.
//
// Els talls són els de la distribució real del corpus (el 2026, amb 284
// portals revisats): màxim 67%, mediana 23%. Amb talls de 95 i 75 —els que hi
// havia— les dues primeres categories quedaven sempre buides i el rànquing deia
// que cap ajuntament no arribava enlloc. Cada nivell ha de tenir municipis o no
// serveix per a res.

export function coberturaDe(resum) {
  if (!resum?.seccions) return 0
  return Math.round((((resum.amb_dades ?? 0) + (resum.amb_pagina ?? 0)) / resum.seccions) * 100)
}

export const NIVELLS = [
  {
    clau: 'capdavanter',
    nom: 'Capdavanter',
    minim: 50,
    descripcio: 'Més de la meitat del portal és consultable en text.',
  },
  {
    clau: 'amb-dades',
    nom: 'Consolidat',
    minim: 30,
    descripcio: 'Una part important del portal és consultable en text.',
  },
  {
    clau: 'en-marxa',
    nom: 'En marxa',
    minim: 10,
    descripcio: 'Hi ha força seccions amb contingut, però encara en falten.',
  },
  {
    clau: 'primera-passa',
    nom: 'Primera passa',
    minim: 1,
    descripcio: 'Hi ha documents transcrits, però gairebé tot el portal queda per fer.',
  },
  {
    clau: 'sense-dades',
    nom: 'Pendent',
    minim: 0,
    descripcio: 'Encara no n’hem transcrit cap document.',
  },
]

export function nivellCobertura(resum) {
  const cobertura = coberturaDe(resum)
  const nivell = NIVELLS.find((n) => cobertura >= n.minim) ?? NIVELLS[NIVELLS.length - 1]
  return { ...nivell, cobertura }
}
