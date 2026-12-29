// Títols de document llegibles.
//
// Molts títols surten del nom del fitxer o de l'enllaç del portal i arriben
// bruts: «ordenanca_fiscal_1_signed.pdf», «View», «Pressupost (BOPB 0)». Aquí
// es netegen només per ensenyar-los: el corpus i els identificadors no es
// toquen. És una funció idempotent i sense imports, compartida entre la web i
// els scripts que generen el text pla i els canals Atom.

const ENTITATS = { amp: '&', quot: '"', apos: '’', nbsp: ' ', lt: '<', gt: '>', laquo: '«', raquo: '»', middot: '·' }

const BUITS = /^(?:view|download|descarrega(?:r|'t|’t)?|descarregar? (?:el )?(?:pdf|document|fitxer)|pdf|document|fitxer|enllaç|link|aquí|veure|obre|obrir|ver|descargar)$/i

const EXTENSIO = /\.(?:pdf|docx?|xlsx?|odt|ods|rtf|html?|zip|p7m|xsig)$/i

function descodifica(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (tot, n) => caracter(parseInt(n, 16), tot))
    .replace(/&#(\d+);/g, (tot, n) => caracter(Number(n), tot))
    .replace(/&([a-z]+);/gi, (tot, nom) => ENTITATS[nom.toLowerCase()] ?? tot)
}

function caracter(codi, original) {
  try {
    return String.fromCodePoint(codi)
  } catch {
    return original
  }
}

function neteja(text) {
  let net = descodifica(String(text ?? ''))
  // «(BOPB 0)» i «(TA 0)» volen dir que la font no donava el número del butlletí ni del tauler.
  net = net.replace(/\s*\((?:BOP[A-Z]?|DOGC|BOE|TA)\s*(?:n[úu]m\.?\s*)?0*\)/gi, '')
  const teExtensio = EXTENSIO.test(net.trim())
  while (EXTENSIO.test(net.trim())) net = net.trim().replace(EXTENSIO, '')
  // Els guions baixos només els fa servir un nom de fitxer.
  const esFitxer = teExtensio || /_/.test(net) || !/\s/.test(net.trim())
  net = net.replace(/_+/g, ' ')
  if (esFitxer) {
    net = net.replace(/[\s.-]*\b(?:compressed|comprimit|signat|signed|firmado|firmat)\b(?:[\s-]*\d{1,2}$)?/gi, '')
    if (!/\s/.test(net.trim())) net = net.replace(/(\p{L})-(?=\p{L})/gu, '$1 ')
  }
  net = net.replace(/\s+/g, ' ').replace(/\s+([,.;:])/g, '$1').trim()
  net = net.replace(/^[-–—·.,\s]+|[-–—·,\s]+$/g, '')
  // «Acta del Ple ordinària del 5 de octubre»: així ve de la font d'actes.
  net = net
    .replace(/\bde (?=(?:abril|agost|octubre)\b)/gi, 'd’')
    .replace(/\bde[l]? (?=(?:1|11) (?:de |d[’'])\p{L})/giu, 'de l’')
    .replace(/\b(Ple) (extra)?ordinària\b/gi, (_, ple, extra) => `${ple} ${extra ? 'extraordinari' : 'ordinari'}`)
  return net.replace(/(\p{L})'(?=\p{L}|\d)/gu, '$1’')
}

function delFitxer(url) {
  try {
    const trams = new URL(url).pathname.split('/').filter(Boolean).reverse()
    const tram = trams.find((t) => EXTENSIO.test(t))
    return tram ? neteja(decodeURIComponent(tram)) : ''
  } catch {
    return ''
  }
}

function majuscula(text) {
  return text ? text[0].toUpperCase() + text.slice(1) : text
}

export function titolNet(titol, { url = null, alternatiu = 'Document sense títol' } = {}) {
  const net = neteja(titol)
  if (net && !BUITS.test(net)) return majuscula(net)
  const fitxer = delFitxer(url)
  if (fitxer && !BUITS.test(fitxer)) return majuscula(fitxer)
  return alternatiu
}
