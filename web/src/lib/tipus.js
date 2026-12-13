// Nom visible dels tipus de document del catàleg.
//
// Una sola font de veritat per a la web, per als scripts que generen l'índex i
// per a les estadístiques: el mateix identificador ha de dir-se igual a la
// portada, a la fitxa del municipi i al JSON que llegeixen els agents. Si un
// tipus nou no hi és, es mostra l'identificador tal qual (que no és lleig) i
// s'afegeix aquí.

export const NOMS_TIPUS = {
  'ordenances-fiscals': 'Ordenances fiscals',
  'planejament-urbanistic': 'Planejament urbanístic',
  'actes-de-ple': 'Actes de Ple',
  plens: 'Plens i sessions',
  'ordenances-reguladores': 'Ordenances reguladores i reglaments',
  'convocatories-personal': 'Convocatòries de personal',
  'resultats-personal': 'Resultats de les convocatòries',
  'convocatories-subvencions': 'Convocatòries de subvencions i ajuts',
  'calendaris-padrons': 'Calendaris i padrons fiscals',
  cartipas: 'Cartipàs',
  estatuts: 'Estatuts',
  'plecs-clausules': 'Plecs de clàusules generals',
  'convenis-personal': 'Convenis de personal',
  'convenis-col-laboracio': 'Convenis de col·laboració',
  'tipus-impositius': 'Tipus impositius',
  pressupost: 'Pressupost',
  'pressupost-despeses': 'Pressupost: despeses per programa',
  'pressupost-despeses-economica': 'Pressupost: despeses per capítol',
  'pressupost-ingressos': 'Pressupost: ingressos',
  'liquidacio-despeses': 'Liquidació: despeses per programa',
  'liquidacio-despeses-economica': 'Liquidació: despeses per capítol',
  'liquidacio-capitols': 'Liquidació: execució per capítols',
  'liquidacio-ingressos': 'Liquidació: ingressos',
  'subvencions-atorgades': 'Subvencions atorgades',
  'dades-generals': "Dades generals de l'ens",
  'dades-administracio': "Dades d'e-Administració",
  'padro-habitants': 'Padró municipal d’habitants',
  organismes: 'Organismes',
  'carrecs-electes': 'Càrrecs electes',
  'cost-efectiu': 'Cost efectiu dels serveis',
  endeutament: 'Endeutament',
  'indicadors-economics': 'Indicadors de gestió econòmica',
  pmp: 'Període mitjà de pagament',
  estabilitat: 'Estabilitat pressupostària',
}

// Nom d'un tipus: el visible si hi és, l'identificador si no.
export function nomTipus(id, alternatiu = null) {
  return NOMS_TIPUS[id] ?? alternatiu ?? id
}

// El tipus amb més documents d'un repartiment { id: n }. Retorna null si no
// n'hi ha cap: un municipi sense documents no té tipus dominant.
export function tipusDominant(perTipus) {
  const [id, documents] = Object.entries(perTipus ?? {}).sort((a, b) => b[1] - a[1])[0] ?? []
  return id ? { id, nom: nomTipus(id), documents } : null
}
