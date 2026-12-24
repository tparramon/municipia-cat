// Orígens dels quals acceptem servir un PDF pel visor.
//
// Els portals oficials envien `X-Frame-Options: SAMEORIGIN`, així que el visor
// incrustat només funciona si el PDF surt del nostre origen. Aquesta llista és
// la única font de veritat: la fan servir la Pages Function i el middleware de
// desenvolupament, perquè no divergeixin.

export const HOSTS = [
  'seu-e.cat',
  'cido.diba.cat',
  'diba.cat',
  'dogc.gencat.cat',
  'portaldogc.gencat.cat',
  'dadesobertes.gencat.cat',
  // El planejament urbanístic (NNSS, POUM) viu al RPUC de la Generalitat.
  'planejamenturbanisme.territori.gencat.cat',
  'territori.gencat.cat',
  'contractaciopublica.gencat.cat',
  'balenya.cat',
  // Els butlletins de les diputacions són on el CIDO enllaça les publicacions
  // oficials de cada norma (aprovació inicial, definitiva, correcció...):
  //   BOP de Lleida -> bop.diputaciolleida.cat, ebop.diputaciolleida.cat
  //   BOP de Girona -> ssl4.ddgi.cat
  'diputaciolleida.cat',
  'ddgi.cat',
  'boe.es',
  'sindicatura.cat',
  // El tauler electrònic de l'AOC: el document no es a la pàgina de l'edicte
  // sinó darrere del seu API (`/api/documents/<uuid>/info?ens=<ens>`), que
  // respon amb una URL signada del calaix on viu el PDF.
  'tauler.seu-e.cat',
  'desal-pro-download-bucket.s3.eu-west-1.amazonaws.com',
]

// El tauler electrònic no serveix el PDF a la URL de la fitxa: l'API del
// document respon un JSON amb una URL signada (calaix S3) que caduca i canvia
// a cada petició. Per això l'índex desa la URL estable de l'API i la signada es
// resol aquí, en el moment de servir el PDF al visor.
const TAULER_INFO =
  /^https:\/\/tauler\.seu-e\.cat\/api\/documents\/[0-9a-f-]{36}\/info\?ens=\d+$/i

export function esTauler(url) {
  return TAULER_INFO.test(url)
}

export async function resolTauler(url, headers = {}) {
  const resposta = await fetch(url, {
    headers: { accept: 'application/json', ...headers },
  })
  if (!resposta.ok) return null
  const dades = await resposta.json().catch(() => null)
  return typeof dades?.url === 'string' ? dades.url : null
}

export function permes(url) {
  let desti
  try {
    desti = new URL(url)
  } catch {
    return false
  }
  if (desti.protocol !== 'https:') return false
  return HOSTS.some((host) => desti.hostname === host || desti.hostname.endsWith(`.${host}`))
}
