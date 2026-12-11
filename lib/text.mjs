// Normalitza text extret d'un PDF perquè es llegeixi com a prosa.
// No canvia cap paraula: uneix salts de línia tous i reconstrueix les taules
// que l'extracció va deixar fetes amb punts suspensius.

const ES_TAULA = /^\s*\|/m
const COMENCA_ESTRUCTURA = /^(#{1,6} |> |- |\* |\d+[.)] |\*\*\[|\|)/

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
  return true
}

function uneixLinies(bloc) {
  const sortida = []
  for (const linia of bloc.split('\n')) {
    const anterior = sortida[sortida.length - 1]
    if (anterior !== undefined && haDeUnir(anterior, linia)) {
      const guionet = /[a-zà-ÿ]-$/.test(anterior)
      sortida[sortida.length - 1] = guionet
        ? `${anterior.replace(/-$/, '')}${linia.trimStart()}`
        : `${anterior.replace(/\s+$/, '')} ${linia.trimStart()}`
    } else {
      sortida.push(linia)
    }
  }
  return sortida.join('\n')
}

export function reflueix(text) {
  return String(text)
    .split(/\n{2,}/)
    .map((bloc) => {
      const net = bloc.trim()
      if (!net) return ''
      if (ES_TAULA.test(net)) return net
      if (semblaPuntTabulat(net)) return taulaDePunts(net)
      if (COMENCA_ESTRUCTURA.test(net)) return net
      return uneixLinies(net)
    })
    .filter((bloc) => bloc !== '')
    .join('\n\n')
}
