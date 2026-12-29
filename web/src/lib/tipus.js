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
  'planejament-rpuc': 'Planejament urbanístic (RPUC)',
  'pagina-portal': 'Pàgina del portal',
  'pagina-web': 'Web municipal',
  'pagina-sede': 'Seu electrònica',
  'actes-de-ple': 'Actes de ple',
  plens: 'Plens i òrgans de govern',
  'ordenances-reguladores': 'Ordenances reguladores i reglaments',
  'convocatories-personal': 'Convocatòries de personal',
  'resultats-personal': 'Resultats de convocatòries de personal',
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
  'dades-generals': 'Dades generals de l’ens',
  'dades-administracio': 'Dades d’administració electrònica',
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

// Dins d'un expedient de planejament, l'ordre no és alfabètic: primer el que
// obliga (les normes), després el que explica (memòria, estudis) i al final el
// que no té res a cercar (plànols, que són imatges). Serveix per ordenar la
// llista i per decidir què val la pena transcriure primer.
const GRUPS_RPUC = [
  {
    id: 'normativa',
    nom: 'Normativa',
    ordre: 0,
    // «Document unitari» i «DUN» són el text refós d'una modificació: és el
    // document que conté les normes, encara que el títol no ho digui.
    prova: /norm(?:es|ativa)|ordenan|articulat|text\s*ref[oò]s|reglament|document unitari|\bdun\b/i,
  },
  {
    id: 'memoria',
    nom: 'Memòria i estudis',
    ordre: 1,
    prova: /mem[oò]ria|informe|estudi|avaluaci|sostenibilitat|cat[aà]leg|agenda|programa/i,
  },
  {
    id: 'planol',
    nom: 'Plànols',
    ordre: 3,
    // Els plànols dels POUM arriben numerats i amb el nom del que dibuixen
    // («02. Estructura general i orgànica del territori», «03. Qualificació del
    // sòl»). No tenen capa de text: són imatges.
    prova:
      /pl[aà]nol|plano|cartograf|ortofoto|imatge|fitxa gr[aà]fica|estructura general|qualificaci[oó] del s[oò]l|classificaci[oó] del s[oò]l|ordenaci[oó] detallada|divisi[oó] general|zonificaci|r[eè]gim i|planejament vigent|emplaçament|situaci[oó] i emplaçament|gui|proposta de|qualificacions/i,
  },
]

// Classifica un document del RPUC pel títol. És una heurística i per això és
// aquí, al costat del nom dels tipus: si un títol nou queda mal classificat,
// es canvia la regla i es regenera l'índex, sense tocar el corpus.
export function classificaDocumentRpuc(titol) {
  const text = String(titol ?? '')
  const grup = GRUPS_RPUC.find((g) => g.prova.test(text))
  return grup ? { id: grup.id, nom: grup.nom, ordre: grup.ordre } : { id: 'altre', nom: 'Altres', ordre: 2 }
}

// Un pla plurimunicipal és el planejament general de cada municipi que cobreix
// (el POUM de Biosca val per Granyena de Segarra i Sant Guim de la Plana; el de
// Bolvir, per Meranges i Riu de Cerdanya), però el registre el té a nom d'un sol
// municipi. Aquests compten com a planejament vigent del municipi, no com a
// supramunicipal: és el que mana allà.
const PROVA_GENERAL =
  /ordenaci[oó] urban[ií]stica|normes subsidi[aà]ries|normes de planejament|pla general|text\s*ref[oò]s/i

export function esPlanejamentGeneral(instrument) {
  return PROVA_GENERAL.test(String(instrument ?? ''))
}

// El tipus amb més documents d'un repartiment { id: n }. Retorna null si no
// n'hi ha cap: un municipi sense documents no té tipus dominant.
export function tipusDominant(perTipus) {
  const [id, documents] = Object.entries(perTipus ?? {}).sort((a, b) => b[1] - a[1])[0] ?? []
  return id ? { id, nom: nomTipus(id), documents } : null
}
