// Serveix el corpus en text pla: `/text/<ine>/<id>.md`.
//
// El text no viatja dins del desplegament (Cloudflare Pages limita els
// desplegaments a 20.000 fitxers i el corpus en tindra molts mes). El que fa
// aquesta funcio es llegir el cataleg del municipi (que si que es un actiu
// estatic petit) i tornar el `.md` corresponent des del repositori, amb la
// cache d'edge al davant.
//
// Aixo tambe dona un unic punt per canviar d'origen: si algun dia el corpus viu
// en un bucket R2, nomes cal canviar la variable CORPUS_BASE.

const BASE = 'https://raw.githubusercontent.com/tparramon/municipia-cat/main'
const ALTERNATIU = 'https://cdn.jsdelivr.net/gh/tparramon/municipia-cat@main'

export async function onRequestGet({ request, env, params }) {
  const url = new URL(request.url)
  const parts = (Array.isArray(params.path) ? params.path : [params.path])
    .filter(Boolean)
    .map((tros) => decodeURIComponent(tros))

  // Tot el que no sigui un document (`index.json`, `cerca.json`) es un actiu
  // estatic i el serveix Cloudflare directament.
  if (parts.length !== 2 || !parts[1].endsWith('.md')) {
    return env.ASSETS.fetch(request)
  }

  const [ine, nom] = parts
  const cataleg = await env.ASSETS.fetch(new URL(`/text/${ine}/index.json`, url))
  if (!cataleg.ok) return new Response('Municipi desconegut', { status: 404 })

  const dades = await cataleg.json()
  const documents = dades.documents ?? []
  const doc =
    documents.find((d) => d.fitxer === `/text/${ine}/${nom}`) ??
    documents.find((d) => `${d.id}.md` === nom) ??
    documents.find((d) => d.id === nom.replace(/\.md$/, ''))
  if (!doc?.ruta) {
    return new Response('Aquest document no te text transcrit', { status: 404 })
  }

  const base = (env.CORPUS_BASE ?? BASE).replace(/\/$/, '')
  // La crida al repositori tambe passa per la cache d'edge (24 h). Si no hi
  // posem res que canvii, una retranscripcio no es veu fins a l'endema. La
  // clau és l'empremta del fitxer que publica `publica-text`, que canvia sempre
  // que canvia una paraula; `paraules` i `data` no n'hi havia prou: una
  // correcció que no toca la mida (o un document transcrit a mà, que no porta
  // cap dels dos) es quedava servida vella.
  const versio = [
    doc.empremta ?? '-',
    doc.paraules ?? 0,
    doc.pagines ?? 0,
    doc.data ?? '-',
    dades.motor ?? '-',
  ].join('-')
  const resposta = await baixa(`${base}/${doc.ruta}?v=${encodeURIComponent(versio)}`, env)

  if (!resposta.ok) {
    return new Response(`El text no respon (${resposta.status})`, { status: 502 })
  }

  return new Response(resposta.body, {
    headers: {
      'content-type': 'text/markdown; charset=utf-8',
      // Mig minut a l'edge i dos al navegador: quan es torna a transcriure un
      // document, el desplegament el publica de seguida i la cache d'edge el
      // servia vell durant una hora. Servir un text vell es molt pitjor que
      // tornar a muntar la resposta, que nomes son dos fetch petits.
      'cache-control': 'public, max-age=120, s-maxage=30',
      'access-control-allow-origin': '*',
      'x-municipia-origen': doc.ruta,
      'x-municipia-font': doc.url ?? doc.origen ?? 'desconeguda',
    },
  })
}

// HEAD ha de tornar les mateixes capçaleres que GET i cap cos (si només hi ha
// `onRequestGet`, Cloudflare Pages el deixa caure a l'actiu estàtic).
export async function onRequestHead(context) {
  const resposta = await onRequestGet(context)
  return new Response(null, {
    status: resposta.status,
    statusText: resposta.statusText,
    headers: resposta.headers,
  })
}

// Primari i alternatiu: si el repositori no respon (o la CDN el te en cache
// freda), es prova l'altre abans de donar error.
async function baixa(desti, env) {
  const opcions = {
    headers: { 'user-agent': 'MunicipIA/0.1 (+https://github.com/tparramon/municipia-cat)' },
    cf: { cacheTtl: 86400, cacheEverything: true },
  }
  let resposta = await fetch(desti, opcions)
  if (resposta.ok || !desti.startsWith(BASE)) return resposta

  const alternatiu = desti.replace(BASE, ALTERNATIU)
  resposta = await fetch(alternatiu, opcions)
  return resposta
}
