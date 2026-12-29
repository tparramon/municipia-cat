// Funcions pures del directori, provables amb `node --test`.

import { nomMunicipi } from './noms.js'

export function normalitza(valor) {
  return String(valor ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()
}

export function cercaMunicipis(municipis, { consulta = '', comarca = '' } = {}) {
  const agulla = normalitza(consulta).replace(/’/g, "'")
  return municipis.filter((m) => {
    if (comarca && m.comarca !== comarca) return false
    if (!agulla) return true
    // Amb l'article i sense: «l'Escala» i «Escala» són el mateix poble.
    const palla = normalitza(
      `${nomMunicipi(m.nom, m.ine)} ${m.comarca} ${m.provincia} ${m.ine}`
    ).replace(/’/g, "'")
    return palla.includes(agulla)
  })
}

export function formataNombre(valor) {
  if (valor === null || valor === undefined) return '—'
  return new Intl.NumberFormat('ca-ES').format(valor)
}

// Les mitjanes (documents per municipi) porten un decimal. En catala el
// separador es la coma: 96,3 i no 96.3.
export function formataDecimal(valor, decimals = 1) {
  if (valor === null || valor === undefined) return '—'
  return new Intl.NumberFormat('ca-ES', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  }).format(valor)
}

// «1 document», «2 documents»: el singular i el plural, sempre amb el separador
// de milers.
export function compta(n, singular, plural) {
  return `${formataNombre(n)} ${n === 1 ? singular : plural}`
}

// Un percentatge amb l'espai que demana el català i la coma decimal: «24,9 %».
export function percentatge(valor, decimals = 0) {
  if (valor === null || valor === undefined) return '—'
  return `${formataDecimal(valor, decimals)}\u00a0%`
}

// La font dona la superficie en hectarees, pero te valors inconsistents
// (per exemple Barcelona). Es queda al JSON i no es mostra a la vista.

export function formataData(valor) {
  if (!valor) return '—'
  // Alguns documents només tenen l'any (les ordenances fiscals, les NNSS).
  // `new Date(2005)` seria l'1 de gener del 1970.
  const text = String(valor)
  if (/^\d{4}$/.test(text)) return text
  const data = new Date(text)
  if (Number.isNaN(data.getTime())) return '—'
  return new Intl.DateTimeFormat('ca-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(data)
}

const MESOS_CURTS = ['gen.', 'febr.', 'març', 'abr.', 'maig', 'juny', 'jul.', 'ag.', 'set.', 'oct.', 'nov.', 'des.']

// La data d'una llista o d'una taula: «2 nov. 2026».
export function formataDataCurta(valor) {
  const text = String(valor ?? '')
  if (/^\d{4}$/.test(text)) return text
  const trobat = /^(\d{4})-(\d{2})-(\d{2})/.exec(text)
  const mes = trobat ? MESOS_CURTS[Number(trobat[2]) - 1] : null
  if (!mes) return '—'
  return `${Number(trobat[3])} ${mes} ${trobat[1]}`
}

// --- Enllaços oficials d'un document ---

// El planejament del RPUC no desa cap URL a l'índex derivat: són 210.000
// documents i les dues URL es poden deduir de l'id i del codi de l'expedient.
// Desar-les seria repetir la mateixa cadena centenars de milers de vegades
// (uns 40 MB de JSON que el navegador ha de baixar per res). Aquí es
// reconstrueixen, que és l'únic lloc on calen.
const RPUC_API = 'https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta'
const RPUC_VISOR = 'https://planejamenturbanisme.territori.gencat.cat/rpucportal/#/consulta/detallExpedient/'

// L'enllaç al PDF oficial. Els documents del RPUC es numeren RPUC-<idDocument>
// i el registre els serveix per id.
export function pdfDe(doc) {
  if (!doc) return null
  if (doc.pdf) return doc.pdf
  const id = String(doc.id ?? '')
  if (id.startsWith('RPUC-')) {
    return `${RPUC_API}/documents?documentId=${id.slice(5)}&downloadType=attachment&idioma=ca`
  }
  return null
}

// La pàgina oficial on consta el document: el portal de l'ajuntament o, en el
// planejament, l'expedient del registre de la Generalitat.
export function fontDe(doc) {
  if (!doc) return null
  if (doc.url) return doc.url
  return doc.expedient ? `${RPUC_VISOR}${doc.expedient}` : null
}
