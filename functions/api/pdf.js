import { esTauler, permes, resolTauler } from '../../lib/pdf-hosts.mjs'

// Proxy de PDF oficials.
//
// Per que cal: els PDFs dels portals `seu-e.cat` i del CIDO arriben amb
// `X-Frame-Options: SAMEORIGIN`, aixi que no es poden incrustar en una pagina
// d'un altre domini. Aquest endpoint els serveix des del nostre origen perque
// el visor pugui mostrar text i PDF al costat.
//
// No es desa res: es fa streaming i es deixa a la cache d'edge un dia. El
// document original continua sent l'unic oficial i sempre s'enllaca.

export async function onRequestGet({ request }) {
  const url = new URL(request.url).searchParams.get('url')
  if (!url) {
    return new Response('Falta el parametre url', { status: 400 })
  }
  if (!permes(url)) {
    return new Response('Aquest origen no esta permès', { status: 403 })
  }

  // El tauler electrònic desa a l'índex la URL estable del seu API
  // (`…/api/documents/<uuid>/info?ens=<ens>`), que respon un JSON amb la URL
  // signada del PDF. Es resol aquí perquè el visor pugui incrustar el document.
  let desti = url
  if (esTauler(url)) {
    desti = await resolTauler(url, { 'user-agent': 'MunicipIA/0.1' })
    if (!desti || !permes(desti)) {
      return new Response('El tauler no dona cap document', { status: 502 })
    }
  }

  const resposta = await fetch(desti, {
    headers: {
      'user-agent': 'MunicipIA/0.1 (+https://github.com/tparramon/municipia-cat)',
      accept: 'application/pdf,*/*',
    },
    redirect: 'follow',
    cf: { cacheTtl: 86400, cacheEverything: true },
  })

  if (!resposta.ok) {
    return new Response(`El document no respon (${resposta.status})`, { status: 502 })
  }
  if (!permes(resposta.url)) {
    return new Response('Redirecció a un origen no permès', { status: 502 })
  }

  const tipus = resposta.headers.get('content-type') ?? ''
  if (!tipus.includes('pdf')) {
    return new Response('El document no és un PDF', { status: 415 })
  }

  // Els butlletins sencers del BOP poden passar de 100 MB. El visor no els
  // necessita i no volem fer de CDN d'un altre: es talla amb un 413.
  const MAX_BYTES = 120 * 1024 * 1024
  const mida = Number(resposta.headers.get('content-length') ?? 0)
  if (mida > MAX_BYTES) {
    return new Response('El document supera els 120 MB', { status: 413 })
  }

  return new Response(resposta.body, {
    headers: {
      'content-type': 'application/pdf',
      'content-disposition': 'inline',
      'cache-control': 'public, max-age=86400',
      'x-content-type-options': 'nosniff',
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
