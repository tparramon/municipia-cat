// SEO de les fitxes de municipi (issue #70).
//
// La web és una SPA: l'HTML de `/municipi/17212` és el mateix per a tots els
// municipis i els cercadors i les previsualitzacions socials (WhatsApp, X,
// LinkedIn) veurien sempre el títol de la portada. Aquesta Pages Function
// agafa l'HTML estàtic, hi injecta el títol, la descripció, el canonical,
// l'Open Graph i el JSON-LD del municipi amb `HTMLRewriter`, i el deixa
// cachejat a l'edge. No genera cap fitxer nou al desplegament (el topall de
// 20.000 fitxers) i només s'invoca per a les fitxes, no per a les seccions ni
// els documents (exclosos a `_routes.json`).
//
// Les dades surten de `dades/seo.json` (un fitxer petit generat per
// `indexa-web`), no del `resum.json` sencer.

import { etiquetesSeo, metadadesMunicipi, municipiMarkdown } from '../../web/src/lib/seo.js'

// El mapa de SEO es llegeix una vegada per aïllament: és el mateix fitxer de
// 250 KB per a totes les peticions. Si la lectura falla, es torna a provar.
let cacheSeo = null
let cacheSeoFins = 0
let cacheManifest = null
let cacheManifestFins = 0
const CACHE_SEO_MS = 10 * 60 * 1000

async function jsonDeAssets(env, url, cami) {
  try {
    const resposta = await env.ASSETS.fetch(new Request(new URL(cami, url)))
    if (!resposta.ok) return null
    return await resposta.json()
  } catch {
    return null
  }
}

async function mapaSeo(env, url) {
  const ara = Date.now()
  if (cacheSeo && ara < cacheSeoFins) return cacheSeo
  cacheSeo = await jsonDeAssets(env, url, '/dades/seo.json')
  if (cacheSeo) cacheSeoFins = ara + CACHE_SEO_MS
  return cacheSeo
}

// El manifest de Vite (build.manifest) diu quin JS i quin CSS ha baixat el
// navegador per pintar la fitxa. Precarregar-los a l'HTML els comença a baixar
// alhora que el bundle principal, en lloc d'esperar que el router resolgui
// l'import dinàmic (LCP, issue #69). Si el manifest no hi és, no passa res.
async function manifestVite(env, url) {
  const ara = Date.now()
  if (cacheManifest && ara < cacheManifestFins) return cacheManifest
  cacheManifest = await jsonDeAssets(env, url, '/manifest.json')
  if (cacheManifest) cacheManifestFins = ara + CACHE_SEO_MS
  return cacheManifest
}

function recursosVista(manifest, clau) {
  const vistos = new Set()
  const js = []
  const css = []
  const visita = (k) => {
    // L'entrada de l'aplicació ja la carrega `index.html`.
    if (!k || k === 'index.html' || vistos.has(k)) return
    vistos.add(k)
    const entrada = manifest?.[k]
    if (!entrada) return
    if (entrada.file && !String(entrada.file).endsWith('.css')) js.push(entrada.file)
    for (const c of entrada.css ?? []) css.push(c)
    for (const i of entrada.imports ?? []) visita(i)
  }
  visita(clau)
  return { js: [...new Set(js)], css: [...new Set(css)] }
}

function meta(selector, metadades) {
  return {
    element(element) {
      if (selector === 'title') {
        element.setInnerContent(metadades.title)
        return
      }
      const valor =
        selector === 'meta[name="description"]'
          ? metadades.description
          : metadades.og[selector.slice('meta[property="'.length, -2)]
      if (valor) element.setAttribute('content', valor)
    },
  }
}

export async function onRequestGet({ request, env, params }) {
  const url = new URL(request.url)
  const cru = String(params.ine ?? '')
  // `/municipi/<ine>.md` és la mateixa fitxa en markdown per a agents
  // (decisió 75). És una URL pròpia, no negociació per `Accept`: així la cau
  // d'edge no barreja mai l'HTML i el markdown.
  const esMarkdown = /\.md$/i.test(cru)
  const ine = esMarkdown ? cru.replace(/\.md$/i, '') : cru
  const mapa = await mapaSeo(env, url)
  const entrada = mapa?.[ine] ?? null

  if (esMarkdown) {
    const cos = municipiMarkdown(entrada)
    if (!cos) {
      return new Response('Municipi desconegut\n', {
        status: 404,
        headers: {
          'content-type': 'text/plain; charset=utf-8',
          'cache-control': 'public, max-age=0, s-maxage=60',
        },
      })
    }
    return new Response(cos, {
      status: 200,
      headers: {
        'content-type': 'text/markdown; charset=utf-8',
        'cache-control': 'public, max-age=0, s-maxage=3600',
        'access-control-allow-origin': '*',
        'x-municipia-seo': entrada.ine,
        // El markdown és una representació alternativa; la pàgina HTML és la canònica.
        link: `<${url.origin}/municipi/${entrada.ine}>; rel="canonical"`,
      },
    })
  }

  const resposta = await env.ASSETS.fetch(
    new Request(new URL('/index.html', url), { headers: request.headers })
  )
  if (!resposta.ok) return resposta

  // Un INE que no és al mapa, amb el mapa carregat, no existeix: la SPA ha de
  // rebre un 404 de debò (i no indexar-se). Si el que falla és `seo.json`, es
  // queda l'HTML tal com és i el client ja decidirà.
  if (!entrada && mapa) {
    const capcaleres404 = new Headers(resposta.headers)
    capcaleres404.set('x-robots-tag', 'noindex')
    return new Response(resposta.body, { status: 404, headers: capcaleres404 })
  }
  const metadades = entrada ? metadadesMunicipi(entrada) : null
  if (!metadades) return resposta

  const capçaleres = new Headers(resposta.headers)
  capçaleres.set('content-type', 'text/html; charset=utf-8')
  // El navegador no ha de guardar l'HTML en cau: apunta a uns assets amb hash
  // que canvien a cada desplegament. L'edge sí que el pot reaprofitar.
  capçaleres.set('cache-control', 'public, max-age=0, s-maxage=3600')
  capçaleres.set('x-municipia-seo', ine)
  // Per a agents que llegeixin les capçaleres abans que l'HTML (decisió 75).
  const ineSegur = String(entrada.ine)
  capçaleres.set(
    'link',
    [
      `</municipi/${ineSegur}.md>; rel="alternate"; type="text/markdown"`,
      `</text/${ineSegur}/index.json>; rel="alternate"; type="application/json"`,
      `</text/${ineSegur}/llms.txt>; rel="alternate"; type="text/plain"`,
      `</llms.txt>; rel="describedby"; type="text/plain"`,
      `</.well-known/municipia.json>; rel="describedby"; type="application/json"`,
    ].join(', ')
  )

  // Les dades que pinten la part superior de la fitxa (issue #69): el
  // navegador les comença a baixar mentre encara baixa i executa el bundle,
  // en lloc d'esperar que el JavaScript resolgui el slug.
  const slug = entrada?.slug ? encodeURIComponent(entrada.slug) : null
  const preloadsDades = slug
    ? `<link rel="preload" as="fetch" href="/dades/${slug}/arbre.json" crossorigin fetchpriority="high"/>` +
      `<link rel="preload" as="fetch" href="/dades/${slug}/estat.json" crossorigin fetchpriority="high"/>`
    : ''
  const manifest = await manifestVite(env, url)
  const recursos = recursosVista(manifest, 'src/views/Municipi.vue')
  const preloadsVista =
    recursos.js.map((f) => `<link rel="modulepreload" crossorigin href="/${f}"/>`).join('') +
    recursos.css.map((f) => `<link rel="stylesheet" crossorigin href="/${f}"/>`).join('')
  const preloads = preloadsVista + preloadsDades
  // El slug també va a l'HTML com a meta: així la fitxa no ha de demanar
  // primer `dades/index.json` (INE → slug) per saber quin fitxer carregar.
  const pistaSlug = slug
    ? `<meta name="municipia-ine" content="${ine.replace(/[^0-9]/g, '')}"/>` +
      `<meta name="municipia-slug" content="${slug}"/>`
    : ''

  const html = new HTMLRewriter()
    .on('title', meta('title', metadades))
    .on('meta[name="description"]', meta('meta[name="description"]', metadades))
    .on('meta[property="og:title"]', meta('meta[property="og:title"]', metadades))
    .on('meta[property="og:description"]', meta('meta[property="og:description"]', metadades))
    .on('meta[property="og:url"]', meta('meta[property="og:url"]', metadades))
    .on('head', {
      element(element) {
        element.append(etiquetesSeo(metadades) + pistaSlug + preloads, { html: true })
      },
    })
    .transform(resposta)

  return new Response(html.body, { status: resposta.status, headers: capçaleres })
}

// HEAD ha de tornar les mateixes capçaleres que GET i cap cos. Sense això,
// Cloudflare Pages deixa caure el HEAD a l'actiu estàtic (la SPA): un
// rastrejador o un comprovador d'enllaços veuria `text/html` i cap `Link` a
// `/municipi/<ine>.md` ni a la fitxa.
export async function onRequestHead(context) {
  const resposta = await onRequestGet(context)
  return new Response(null, {
    status: resposta.status,
    statusText: resposta.statusText,
    headers: resposta.headers,
  })
}
