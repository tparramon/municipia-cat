// Proxy de pàgines HTML dels portals oficials.
//
// Per què cal: el portal `seu-e.cat` té un tallafoc que respon 403 a les IP
// dels runners de GitHub. La ingesta de pàgines necessita llegir l'HTML des
// d'algun lloc que no sigui un datacenter conegut; Cloudflare ja fa aquesta
// feina per als PDF, i aquí fa el mateix amb les pàgines.
//
// Només serveix pàgines dels portals de transparència i de les seus
// electròniques que tinguem a la llista; no és un proxy obert. No es desa res:
// es retorna l'HTML tal com arriba i prou.

const HOSTS = [
  'seu-e.cat',
  'eadministracio.cat',
  'eadministracio.cat',
  'ajuntament.cat',
]

function permes(url) {
  let desti
  try {
    desti = new URL(url)
  } catch {
    return false
  }
  if (desti.protocol !== 'https:') return false
  return HOSTS.some((host) => desti.hostname === host || desti.hostname.endsWith(`.${host}`))
}

export async function onRequestGet({ request }) {
  const url = new URL(request.url).searchParams.get('url')
  if (!url) return new Response('Falta el paràmetre url', { status: 400 })
  if (!permes(url)) return new Response('Aquest origen no està permès', { status: 403 })

  const resposta = await fetch(url, {
    headers: {
      'user-agent':
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'accept-language': 'ca,es;q=0.9,en;q=0.8',
    },
    redirect: 'follow',
  })

  if (!resposta.ok) {
    return new Response(`El portal ha respost ${resposta.status}`, { status: 502 })
  }

  const html = await resposta.text()
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=600',
      'access-control-allow-origin': '*',
      'x-municipia-origen': resposta.url,
    },
  })
}
