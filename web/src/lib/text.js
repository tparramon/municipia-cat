// Normalitza text extret d'un PDF perquè es llegeixi com a prosa.
// No canvia cap paraula: uneix salts de línia tous i reconstrueix les taules
// que l'extracció va deixar fetes amb punts suspensius.

const ES_TAULA = /^\s*\|/m
const COMENCA_ESTRUCTURA = /^(#{1,6} |> |- |\* |\d+[.)] |\*\*\[|\|)/

// En normativa i actes, aquests mots obren bloc encara que la linea anterior
// no acabi en punt. Sense aixo, "Article 1. Fonament" s'enganxa al paragraf
// anterior i tot el document queda en un sol bulto.
const ES_ENCAPCALAMENT =
  /^(article\s+\d+|art\.\s*\d+|t[íi]tol\b|cap[íi]tol\b|secci[óo]\b|annex\b|disposici[óo]\b|pre[àa]mbul\b|exposici[óo] de motius\b)/i

const esEncapcalament = (linia) => ES_ENCAPCALAMENT.test(String(linia).trim())
// Les taules que l'extracció deixa fetes porten marques d'estil (backticks) i
// salts de línia HTML dins la cel·la. No són text: es treuen perquè la taula
// quedi neta. Cap paraula no es toca.
const netejaTaula = (bloc) =>
  bloc
    .split('\n')
    .map((linia) =>
      linia
        .replace(/<br\s*\/?>/gi, ' ')
        .replace(/`/g, '')
        .replace(/\s+\|/g, ' |')
        .trimEnd()
    )
    .join('\n')

// Algunes taules del PDF arriben com a text d'imatge: les files venen
// separades per `<br>` i les columnes per dos o més espais. Si les files són
// regulars, es reconstrueixen com a taula de markdown. Si no ho són, com a
// mínim es respecten els salts: traient-los, les paraules de dues cel·les
// s'enganxaven («... LLOC DE TREBALLE1F1 Secretaria-Intervenció ...»).
const SALTS_IMATGE = /<br\s*\/?>/i

function taulaDImatge(bloc) {
  const net = bloc.replace(/<!--[\s\S]*?-->/g, '').trim()
  const files = net
    .split(/<br\s*\/?>/gi)
    .map((linia) => linia.trim())
    .filter(Boolean)
  if (files.length < 2) return null

  const celles = files.map((fila) => fila.split(/\s{2,}/).map((cela) => cela.trim()))
  const columnes = celles[0].length
  const regulars = columnes >= 2 && columnes <= 8 && celles.every((f) => f.length === columnes)
  const curtes = celles.every((f) => f.every((cela) => cela.length <= 80))
  if (!regulars || !curtes) return null

  const [capcalera, ...resta] = celles
  return [
    `| ${capcalera.map((c) => c.replace(/\|/g, '\\|')).join(' | ')} |`,
    `|${capcalera.map(() => '---').join('|')}|`,
    ...resta.map((fila) => `| ${fila.map((c) => c.replace(/\|/g, '\\|')).join(' | ')} |`),
  ].join('\n')
}

const esItem = (linia) => /^\s*(\d+[.)]|[-*])\s+/.test(String(linia ?? ''))

const semblaPuntTabulat = (bloc) => (bloc.match(/\.{4,}/g) ?? []).length >= 2

function taulaDePunts(bloc) {
  const files = []
  for (const linia of bloc.split('\n')) {
    const trossos = linia.split(/\.{4,}/)
    if (trossos.length === 2) {
      const etiqueta = trossos[0].trim()
      const valor = trossos[1].trim()
      if (etiqueta && valor) {
        files.push([etiqueta, valor])
        continue
      }
    }
    if (trossos.length < 3) {
      if (linia.trim()) files.push([linia.trim(), ''])
      continue
    }
    let etiqueta = trossos[0].trim()
    for (let i = 1; i < trossos.length; i += 1) {
      const m = trossos[i].match(/^\s*([\d.,]+(?:\s*[a-zà-ÿ€%²/]+)?)\s*([\s\S]*)$/)
      if (!m) {
        etiqueta = `${etiqueta} ${trossos[i].trim()}`.trim()
        continue
      }
      files.push([etiqueta, m[1].trim()])
      etiqueta = (m[2] ?? '').trim()
    }
    if (etiqueta) files.push([etiqueta, ''])
  }

  const ambValor = files.filter(([, valor]) => valor)
  if (ambValor.length < 2) return bloc

  const taula = ['| Concepte | Import |', '|---|---|']
  for (const [concepte, valor] of files) {
    if (!concepte && !valor) continue
    taula.push(`| ${concepte.replace(/\|/g, '\\|')} | ${valor} |`)
  }
  return taula.join('\n')
}

const haDeUnir = (anterior, seguent) => {
  const fi = anterior.trimEnd()
  const inici = seguent.trimStart()
  if (!fi || !inici) return false
  if (/[.:;!?»)\]]$/.test(fi)) return false
  if (COMENCA_ESTRUCTURA.test(inici)) return false
  // Un salt de línia només és tou si la frase continua en minúscula. Si la
  // línia següent comença en majúscula, sol ser un element de llista (noms
  // d'assistents, càrrecs) i ajuntar-lo faria perdre l'estructura.
  if (!/^[a-zà-ÿ0-9«"'(]/.test(inici)) return false
  // Un encapcalament legal mai no xucla el que ve darrere ni s'enganxa al davant.
  if (esEncapcalament(fi) || esEncapcalament(inici)) return false
  return true
}

function uneixLinies(bloc) {
  const sortida = []
  for (const linia of bloc.split('\n')) {
    const anterior = sortida[sortida.length - 1]
    if (esEncapcalament(linia) && anterior !== undefined && anterior.trim() !== '') {
      sortida.push('')
    } else if (
      COMENCA_ESTRUCTURA.test(linia) &&
      !esItem(anterior) &&
      anterior !== undefined &&
      anterior.trim() !== ''
    ) {
      // Un llistat despres d'un paragraf ha de comencar bloc; entre dos items
      // del mateix llistat no s'hi posa res.
      sortida.push('')
    }
    if (anterior !== undefined && haDeUnir(anterior, linia)) {
      const guionet = /[a-zà-ÿ]-$/.test(anterior)
      sortida[sortida.length - 1] = guionet
        ? `${anterior.replace(/-$/, '')}${linia.trimStart()}`
        : `${anterior.replace(/\s+$/, '')} ${linia.trimStart()}`
    } else {
      sortida.push(linia)
    }
    if (esEncapcalament(linia)) sortida.push('')
  }
  return sortida.join('\n')
}

// Un bloc d'una sola linia que es un encapcalament legal passa a ser titol,
// perque surti a l'index del document i es llegeixi com a tal.
function comATitol(bloc) {
  const net = bloc.trim()
  if (net.includes('\n')) return bloc
  if (!esEncapcalament(net)) return bloc
  return `#### ${net}`
}

// Una taula amb una linia en blanc entre fila i fila no es una taula: son
// tantes taules d'una fila com files. Passa al text de les actes i de les
// meses de contractacio, on cada fila ve d'un paragraf del PDF. Com que
// `reflueix` parteix el text per linies en blanc, les files d'una mateixa
// taula arriben com a blocs separats i cal tornar-les a juntar abans de res.
const ES_SEPARADOR = /^\|?[\s:|-]*-[\s:|-]*\|?$/
const ampleDe = (linia) => String(linia).split('|').length

function agrupaTaules(blocs) {
  const sortida = []
  let actual = null
  const tanca = () => {
    if (!actual) return
    sortida.push(actual.linies.join('\n'))
    actual = null
  }
  for (const bloc of blocs) {
    const net = bloc.trim()
    if (!net || !ES_TAULA.test(net)) {
      tanca()
      sortida.push(bloc)
      continue
    }
    const linies = net
      .split('\n')
      .map((linia) => linia.trim())
      .filter(Boolean)
    const ample = ampleDe(linies[0])
    const teSeparador = linies.some((linia) => ES_SEPARADOR.test(linia))
    // Dues taules seguides es queden separades si no tenen les mateixes
    // columnes o si la que ve torna a portar capcalera i separador.
    const encaixa = actual && actual.ample === ample && !(teSeparador && actual.separador)
    if (encaixa) {
      actual.linies.push(...linies)
      actual.separador = actual.separador || teSeparador
      continue
    }
    tanca()
    actual = { linies, ample, separador: teSeparador }
  }
  tanca()
  return sortida
}

export function reflueix(text) {
  const refluixat = agrupaTaules(String(text).split(/\n{2,}/))
    .map((bloc) => {
      let net = bloc.trim()
      if (!net) return ''
      if (ES_TAULA.test(net)) return netejaTaula(net)
      if (SALTS_IMATGE.test(net)) {
        const taula = taulaDImatge(net)
        if (taula) return taula
        // Si no és una taula, els salts passen a espais: el que no pot passar
        // és que dues cel·les s'enganxin en una paraula. La resta del pipeline
        // (taules de punts, prosa) treballa igual que abans.
        net = net.replace(/<br\s*\/?>/gi, ' ')
      }
      if (semblaPuntTabulat(net)) return taulaDePunts(net)
      if (COMENCA_ESTRUCTURA.test(net)) return net
      return uneixLinies(net)
    })
    .filter((bloc) => bloc !== '')
    .join('\n\n')

  // Segona passada: cada encapcalament legal que ha quedat solit es converteix
  // en titol de markdown, perque surti a l'index i es llegeixi com a tal.
  return refluixat
    .split(/\n{2,}/)
    .map((bloc) => (ES_TAULA.test(bloc) ? bloc : comATitol(bloc)))
    .filter((bloc) => bloc.trim() !== '')
    .join('\n\n')
}

// Els fulls de càlcul arriben amb una fila per paràgraf i les cel·les separades
// per « | ». Tres files seguides o més amb les mateixes columnes són una taula.
export function taulesDeFulls(text) {
  const blocs = String(text).split(/\n{2,}/)
  const columnes = (bloc) =>
    bloc.includes('\n') || bloc.startsWith('|') ? 0 : bloc.split(' | ').length
  const sortida = []
  for (let i = 0; i < blocs.length; ) {
    const n = columnes(blocs[i])
    let fi = i + 1
    while (n > 1 && fi < blocs.length && columnes(blocs[fi]) === n) fi += 1
    if (n > 1 && fi - i > 2) {
      const files = blocs.slice(i, fi).map((bloc) => `| ${bloc} |`)
      sortida.push([files[0], `|${' --- |'.repeat(n)}`, ...files.slice(1)].join('\n'))
    } else {
      sortida.push(...blocs.slice(i, fi))
    }
    i = fi
  }
  return sortida.join('\n\n')
}
