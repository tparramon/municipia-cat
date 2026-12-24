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
//
// Es retorna com a `text/plain` i no com a `text/html` a posta: el consumidor
// és la ingesta, que només vol el text, i així una pàgina dels portals no es
// pot executar mai dins del nostre domini (seria un XSS al nostre origen).

const HOSTS = ['seu-e.cat', 'eadministracio.cat', 'ajuntament.cat']

// Aquest proxy només el fa servir la nostra ingesta: el navegador no hi passa
// mai, i per això no porta `Access-Control-Allow-Origin`: cap web de tercers no
// l'ha de poder cridar des del navegador d'un visitant. Sense clau, qualsevol pot fer servir la nostra infraestructura per
// martellejar els portals des de Cloudflare (i gastar-nos la quota). Amb
// `CLAU_PROXY` definida a les variables del projecte, cal la capçalera
// `x-municipia-clau` amb el mateix valor. Si la variable no hi és, el proxy
// funciona com abans: així es pot girar la clau sense deixar la ingesta cega.
function autoritzat(request, env) {
  if (!env?.CLAU_PROXY) return true
  return request.headers.get('x-municipia-clau') === env.CLAU_PROXY
}

const MAX_BYTES = 8 * 1024 * 1024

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

export async function onRequestGet({ request, env }) {
  if (!autoritzat(request, env)) {
    return new Response('Cal la clau de la ingesta', { status: 401 })
  }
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
  // `fetch` segueix les redireccions: cal comprovar on ha acabat, o un portal
  // de la llista podria fer-nos servir qualsevol altre lloc.
  if (!permes(resposta.url)) {
    return new Response('Redirecció a un origen no permès', { status: 502 })
  }

  const mida = Number(resposta.headers.get('content-length') ?? 0)
  if (mida > MAX_BYTES) {
    return new Response('La pàgina supera els 8 MB', { status: 413 })
  }

  const html = await resposta.text()
  return new Response(html, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=600',
      'x-content-type-options': 'nosniff',
      'x-municipia-origen': resposta.url,
    },
  })
}

// HEAD amb les mateixes capçaleres que GET i sense cos.
export async function onRequestHead(context) {
  const resposta = await onRequestGet(context)
  return new Response(null, {
    status: resposta.status,
    statusText: resposta.statusText,
    headers: resposta.headers,
  })
}
