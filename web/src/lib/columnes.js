// Les columnes de les taules de dades obertes de l'AOC i d'Hisenda.
//
// Els datasets porten noms de columna que són identificadors («IMP_EXE_TANC»).
// Aquí hi ha el nom que es llegeix a la pantalla, quines columnes no diuen res
// a ningú i de quin tipus és cada valor. Funcions pures, provades a
// `tests/columnes.test.js`.

import { formataDataCurta, formataNombre } from './dades.js'
import { tipografia } from './noms.js'

// Identificadors interns, camps de plantilla i valors que la font té malament
// (la superfície, vegeu docs/arquitectura.md).
const SOROLL = new Set([
  '_id', 'CODI_ENS', 'NOM_ENS', 'NOM ENS', 'NOM_COMPLERT', 'ID_ESTRUCTURA', 'CODI_DOCUMENT',
  'NOM_DOCUMENT', 'LATITUD', 'LONGITUD', 'CODI_COMARCA', 'CODI_PROVINCIA', 'TIPUS_ENS',
  'CODCOMARCA', 'CODIPROV', 'CODITIPUS', 'AMBIT', 'ARTICLE', 'HD', 'SIGLACOM', 'SALUTACIO',
  'ORDENACIO_ALFABETICA', 'SUPERFICIE', 'NOM_CAPITAL', 'DISSOLT', 'ORDRE', 'NIVELL',
  'CODI_ENS_FILL', 'CODI_ENS_PARE', 'CODI_ENS_ON_PARTICIPA', 'CODI_TIPUS_FILL',
  'CODI_TIPUS_PARE', 'CODI_TIPUS_RELACIO', 'DESCRIPCIO_TIPUS_PARE', 'NOM_COMPLERT_PARE',
  'NOM_ENS_PARE', 'TIPUS_RELACIO_CURT', 'IMP_EXE_TANC',
])

const NOMS = {
  CODI_PANTALLA: 'Codi',
  ESTRUCTURA: 'Codi',
  CODI_ESTRUCTURA: 'Codi',
  CODI_CAPITOL: 'Capítol',
  CAPITOL: 'Denominació',
  DESCRIPCIO: 'Concepte',
  DESC_ESTRUCTURA: 'Concepte',
  DESCRIPCIO_SERVEI: 'Servei',
  TIPUS_GESTIO: 'Tipus de gestió',
  COST_EFECTIU: 'Cost efectiu',
  IMPORT: 'Import',
  EUROS_HABITANT: 'Per habitant',
  IMPORT_PRESSU_FINAL: 'Crèdit definitiu',
  IMPORT_LIQUIDAT: 'Liquidat',
  IMPORT_PREV_CRED: 'Previsió inicial',
  IMPORT_DRET_OBLIG: 'Obligacions o drets reconeguts',
  IMPORT_REC_PAG: 'Pagat o recaptat',
  TIPUS_PARTIDA: 'Partida',
  TIPUS_CLASSIF: 'Classificació',
  ANY_EXERCICI: 'Exercici',
  EXERCICI: 'Exercici',
  ANY: 'Any',
  CENS: 'Població',
  DEUTE_VIU: 'Deute viu',
  CARREGA_FISCAL: 'Càrrega fiscal',
  CARREGA_FISCAL_HAB: 'Càrrega fiscal per habitant',
  DESPESES: 'Despeses',
  DESPESES_HAB: 'Despeses per habitant',
  ENDEUTAMENT: 'Endeutament',
  ENDEUTAMENT_HAB: 'Endeutament per habitant',
  INGRESSOS: 'Ingressos',
  INGRESSOS_HAB: 'Ingressos per habitant',
  INVERSIONS: 'Inversions',
  INVERSIONS_HAB: 'Inversions per habitant',
  PRESSUPOST: 'Pressupost',
  PRESSUPOST_HAB: 'Pressupost per habitant',
  DATA_ACTUALITZACIO: 'Actualització',
  IMPORT_PAGAMENTS_PENDENTS: 'Pagaments pendents',
  IMPORT_PAGAMENTS_REALITZATS: 'Pagaments fets',
  PERIODE_MIG_PAGAMENT: 'Període mitjà de pagament (dies)',
  RATI_OPERACIONS_PAGADES: 'Operacions pagades (dies)',
  RATI_OPERACIONS_PENDENTS_PAGAMENT: 'Operacions pendents (dies)',
  COMPLIMENT_OBJECTIUS: 'Compliment dels objectius',
  DATA_REMISSIO: 'Data de remissió',
  IMPORT_BALANC_NO_FINANCER: 'Balanç no financer',
  REMISSIO_INFORMACIO: 'Informació remesa',
  DONES: 'Dones',
  HOMES: 'Homes',
  TOTAL: 'Total',
  TITOL: 'Subvenció',
  BENEFICIARI: 'Beneficiari',
  DATA_DE_CONCESSIO: 'Concessió',
  AJUDA_EQUIVALENT: 'Ajuda equivalent',
  INSTRUMENT: 'Instrument',
  BASES_REGULADORES: 'Bases reguladores',
  APLICACIO_PRESSUPOSTARIA: 'Aplicació pressupostària',
  NOM_REGIDOR: 'Nom',
  CARREC: 'Càrrec',
  PARTIT: 'Partit',
  AREA: 'Àrea',
  DATA_NOMENAMENT: 'Nomenament',
  MUNICIPI_REPRESENTA: 'Municipi que representa',
  SEXE: 'Sexe',
  NOM_ENS_ON_PARTICIPA: 'Organisme',
  TIPUS_ENS_ON_PARTICIPA: 'Tipus d’organisme',
  NOM_ENS_DEPENDENT: 'Ens dependent',
  TIPUS_ENS_DEPENDENT: 'Tipus d’ens',
  WEB_ENS_DEPENDENT: 'Web de l’ens',
  TIPUS_RELACIO: 'Relació',
  ADREÇA: 'Adreça',
  ALTURA: 'Altitud (m)',
  ANY_CENS: 'Any del cens',
  CAPICOM: 'Capital de comarca',
  CIF: 'NIF',
  CODIPOSTAL: 'Codi postal',
  COMARCA: 'Comarca',
  DELEGACIO_GOVERN: 'Delegació del Govern',
  DIR3: 'Codi DIR3',
  E_MAIL: 'Correu electrònic',
  E_MAIL_RGPD: 'Correu de protecció de dades',
  FAX: 'Fax',
  GENTILICI: 'Gentilici',
  HORARI: 'Horari d’atenció',
  LOCALITAT_CP: 'Localitat',
  MUNICAT: 'Fitxa al Municat',
  MUNICIPI: 'Municipi',
  NOMTIPUS: 'Tipus d’ens',
  PARTIT_ELECTORAL: 'Partit electoral',
  PARTIT_JUDICIAL: 'Partit judicial',
  PLANOL_CARRERS: 'Plànol de carrers',
  PROVINCIA: 'Província',
  SITUA_GEO_COMARCA: 'Mapa de la comarca',
  SITUA_GEO_MUNICIPI: 'Mapa del municipi',
  TELÈFON: 'Telèfon',
  WEB: 'Web',
  DESCRIPCIO_PERFIL_CONTRACTANT: 'Tipus de perfil del contractant',
  ES_ENTITAT_REGISTRE_IDCAT: 'Entitat de registre idCAT',
  ES_ENTITAT_REGISTRE_TCAT: 'Entitat de registre T-CAT',
  TE_FACTURA_ELECTRONICA: 'Accepta factura electrònica',
  TE_INSTANCIA_GENERICA: 'Té instància genèrica',
  TE_NOTIFICACIO_ELECTRONICA: 'Fa notificacions electròniques',
  TE_ORDENANCA_REGULADORA: 'Té ordenança reguladora',
  URL_CARPETA_CIUTADA: 'Carpeta ciutadana',
  URL_CATALEG_SERVEIS: 'Catàleg de serveis',
  URL_FACTURA_ELECTRONICA: 'Factura electrònica',
  URL_INSTANCIA_GENERICA: 'Instància genèrica',
  URL_NOTIFICACIO_ELECTRONICA: 'Notificacions electròniques',
  URL_PERFIL_CONTRACTANT: 'Perfil del contractant',
  URL_QUEIXES_SUGGERIMENTS: 'Queixes i suggeriments',
  URL_REPRESENTA: 'Representa',
  URL_SAIP: 'Sol·licitud d’accés a la informació pública',
  URL_SEU_ELECTRONICA: 'Seu electrònica',
  URL_TAULER_ELECTRONIC: 'Tauler electrònic',
  URL_TRAMITS: 'Tràmits',
  URL_VISOR_CARTOGRAFIC: 'Visor cartogràfic',
  URL_VISOR_URBANISME: 'Visor d’urbanisme',
  URL_WEB: 'Web',
}

// Una mateixa columna pot voler dir una altra cosa segons la taula: als tipus
// impositius, IMPORT és un percentatge, un coeficient o fins i tot un any.
const NOMS_PER_TAULA = {
  'tipus-impositius': { IMPORT: 'Valor' },
}

const VALORS = {
  TIPUS_PARTIDA: { D: 'Despesa', I: 'Ingrés' },
  TIPUS_CLASSIF: { F: 'Per programa', E: 'Econòmica' },
  SEXE: { H: 'Home', D: 'Dona' },
}

// L'ordre de lectura: primer què és, després quant.
const PREFERIDES = [
  'CODI_PANTALLA', 'ESTRUCTURA', 'CODI_ESTRUCTURA', 'CODI_CAPITOL', 'CAPITOL', 'DESCRIPCIO',
  'DESC_ESTRUCTURA', 'DESCRIPCIO_SERVEI', 'TITOL', 'NOM_REGIDOR', 'NOM_ENS_ON_PARTICIPA',
  'NOM_ENS_DEPENDENT', 'CARREC', 'PARTIT', 'AREA', 'BENEFICIARI', 'COST_EFECTIU',
  'IMPORT_PREV_CRED', 'IMPORT_PRESSU_FINAL', 'IMPORT_LIQUIDAT', 'IMPORT_DRET_OBLIG',
  'IMPORT_REC_PAG', 'IMPORT', 'EUROS_HABITANT', 'DATA_DE_CONCESSIO', 'PRESSUPOST',
  'PRESSUPOST_HAB', 'HOMES', 'DONES', 'TOTAL', 'TIPUS_PARTIDA', 'TIPUS_CLASSIF',
]

const EUROS =
  /^(IMPORT|EUROS_|COST_EFECTIU|DEUTE_VIU|AJUDA_EQUIVALENT|(CARREGA_FISCAL|DESPESES|ENDEUTAMENT|INGRESSOS|INVERSIONS|PRESSUPOST)(_HAB)?$)/

const SI_NO = /^(CAPICOM|REMISSIO_INFORMACIO|ES_ENTITAT_|TE_)/

// Números que són etiquetes: no porten separador de milers.
const CODIS = /^(ANY|EXERCICI|CODI|ESTRUCTURA|TELÈFON|FAX|CIF|DIR3)/

// O sense cèntims o amb dos: «1.210 €», «1.210,20 €», mai «1.210,2 €».
const [formatEuros, formatCentims] = [0, 2].map(
  (decimals) =>
    new Intl.NumberFormat('ca-ES', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
)

function euros(n) {
  return (Number.isInteger(n) ? formatEuros : formatCentims).format(n)
}

export function esBuit(valor) {
  return valor === null || valor === undefined || String(valor).trim() === ''
}

export function etiquetaColumna(col, taula = null) {
  const nom = NOMS_PER_TAULA[taula]?.[col] ?? NOMS[col]
  if (nom) return nom
  const text = String(col).toLowerCase().replace(/_+/g, ' ').trim()
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function esEuros(col, taula = null) {
  if (taula === 'tipus-impositius') return false
  return EUROS.test(col)
}

// La font barreja «1656000,00», «1.234,56» i «1024637.14»: si hi ha coma, és el
// separador decimal; si no, ho és el punt.
export function aNumero(valor) {
  if (typeof valor === 'number') return Number.isFinite(valor) ? valor : null
  const text = String(valor ?? '').trim()
  if (!/^-?[\d.]+(,\d+)?$/.test(text)) return null
  const net = text.includes(',') ? text.replace(/\./g, '').replace(',', '.') : text
  const n = Number(net)
  return Number.isFinite(n) ? n : null
}

// Totes les dates en aaaa-mm-dd, perquè es puguin ordenar.
export function aData(valor) {
  const text = String(valor ?? '').trim()
  const iso = /^(\d{4}-\d{2}-\d{2})(T|$)/.exec(text)
  if (iso) return iso[1]
  const europea = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text)
  return europea ? `${europea[3]}-${europea[2]}-${europea[1]}` : null
}

export function esAdreca(valor) {
  return /^https?:\/\/\S+$/i.test(String(valor ?? '').trim())
}

export function textCela(valor, col, taula = null) {
  if (esBuit(valor)) return ''
  const conegut = VALORS[col]?.[valor]
  if (conegut) return conegut
  if (SI_NO.test(col)) {
    if (/^s[ií]?$/i.test(valor)) return 'Sí'
    if (/^n(o)?$/i.test(valor)) return 'No'
  }
  const data = aData(valor)
  if (data) return formataDataCurta(data)
  if (CODIS.test(col)) return String(valor)
  const n = aNumero(valor)
  if (n !== null && esEuros(col, taula)) return euros(n)
  // Un tipus impositiu pot ser un any (2007) o un percentatge (1,28).
  if (n !== null && taula === 'tipus-impositius') return String(n).replace('.', ',')
  if (typeof valor === 'number') return formataNombre(valor)
  if (n !== null && String(n) === String(valor).trim()) return formataNombre(n)
  // La font perd el punt volat: «instal?lacions».
  return tipografia(String(valor).replace(/l\?l/gi, (t) => `${t[0]}·${t[2]}`))
}

// Les columnes que s'ensenyen, en l'ordre de lectura. Fora queden els
// identificadors, les buides, les que tenen el mateix valor a totes les files i
// les que repeteixen una altra columna.
export function columnesVisibles(taula, { fitxa = false, any = null } = {}) {
  const files = taula?.files ?? []
  const totes = (taula?.columnes ?? []).filter((c) => !SOROLL.has(c) && c !== any)
  const ordenades = [
    ...PREFERIDES.filter((c) => totes.includes(c)),
    ...totes.filter((c) => !PREFERIDES.includes(c)),
  ]
  const plenes = ordenades.filter((c) => files.some((f) => !esBuit(f[c])))
  if (fitxa) return plenes

  const empremta = new Map(
    plenes.map((c) => [c, files.map((f) => String(f[c] ?? '').replace(/^0+(?=\d)/, ''))])
  )
  const codis = plenes.filter((c) => etiquetaColumna(c) === 'Codi')
  const utils = plenes.filter((col, i) => {
    if (codis.indexOf(col) > 0) return false
    const valors = empremta.get(col)
    if (files.length > 1 && new Set(valors).size === 1) return false
    return !plenes.slice(0, i).some((c) => empremta.get(c).join('\0') === valors.join('\0'))
  })
  return utils.length ? utils : plenes
}
