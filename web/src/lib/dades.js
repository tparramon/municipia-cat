// Funcions pures del directori. Sense imports perque es puguin testar amb node --test.

export function normalitza(valor) {
  return String(valor ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()
}

export function cercaMunicipis(municipis, { consulta = '', comarca = '' } = {}) {
  const agulla = normalitza(consulta)
  return municipis.filter((m) => {
    if (comarca && m.comarca !== comarca) return false
    if (!agulla) return true
    const palla = normalitza(`${m.nom} ${m.comarca} ${m.provincia} ${m.ine}`)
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
