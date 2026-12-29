import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { Readable } from 'node:stream'
import { fileURLToPath, URL } from 'node:url'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { esTauler, permes, resolTauler } from '../lib/pdf-hosts.mjs'

// El proxy de PDF existeix a `functions/api/pdf.js` per a produccio. En
// desenvolupament el mateix endpoint el serveix aquest middleware, perque el
// visor es pugui provar en local.
function proxyPdf() {
  return {
    name: 'municipia-pdf-proxy',
    configureServer(server) {
      server.middlewares.use('/api/pdf', async (req, res) => {
        const url = new URL(req.url, 'http://localhost').searchParams.get('url')
        if (!url || !permes(url)) {
          res.statusCode = url ? 403 : 400
          res.end(url ? 'Origen no permès' : 'Falta url')
          return
        }
        try {
          // El tauler electrònic: la URL de l'índex és la del seu API, que
          // dona la signada del PDF (mateix cas que `functions/api/pdf.js`).
          const desti = esTauler(url) ? await resolTauler(url) : url
          if (!desti || !permes(desti)) {
            res.statusCode = 502
            res.end('El tauler no dona cap document')
            return
          }
          const resposta = await fetch(desti, {
            headers: { 'user-agent': 'MunicipIA/0.1' },
            redirect: 'follow',
          })
          if (!resposta.ok) {
            res.statusCode = 502
            res.end(`El document no respon (${resposta.status})`)
            return
          }
          res.setHeader('content-type', 'application/pdf')
          res.setHeader('cache-control', 'public, max-age=3600')
          Readable.fromWeb(resposta.body).pipe(res)
        } catch (error) {
          res.statusCode = 502
          res.end(String(error))
        }
      })
    },
  }
}

// Amb un checkout parcial no hi ha ni el corpus ni l'índex de la cerca global.
// `MUNICIPIA_ORIGEN=https://municipia.cat npx vite` demana a la web publicada
// el que falta en local; sense la variable no es demana res a fora.
const ORIGEN_RESERVA = process.env.MUNICIPIA_ORIGEN ?? null

async function deLaReserva(req, res) {
  if (!ORIGEN_RESERVA) return false
  const resposta = await fetch(new URL(req.url, ORIGEN_RESERVA), {
    headers: req.headers.range ? { range: req.headers.range } : {},
  })
  res.statusCode = resposta.status
  for (const nom of ['content-type', 'content-range', 'accept-ranges']) {
    const valor = resposta.headers.get(nom)
    if (valor) res.setHeader(nom, valor)
  }
  res.end(Buffer.from(await resposta.arrayBuffer()))
  return true
}

function indexGlobal() {
  // La mateixa variable que fa servir el generador per deixar l'índex en un
  // altre lloc.
  const propia = process.env.MUNICIPIA_TOTHOM
  const carpeta = propia ?? fileURLToPath(new URL('./public/text/tothom', import.meta.url))
  return {
    name: 'municipia-index-global',
    configureServer(server) {
      server.middlewares.use('/text/tothom', async (req, res, next) => {
        if (propia) {
          const [cami] = req.url.split('?')
          const bytes = await readFile(resolve(propia, `.${cami}`)).catch(() => null)
          const rang = /bytes=(\d+)-(\d+)/.exec(req.headers.range ?? '')
          res.statusCode = bytes ? (rang ? 206 : 200) : 404
          res.end(rang && bytes ? bytes.subarray(+rang[1], +rang[2] + 1) : bytes)
          return
        }
        if (existsSync(carpeta)) return next()
        req.url = req.originalUrl ?? `/text/tothom${req.url}`
        if (!(await deLaReserva(req, res).catch(() => false))) {
          res.statusCode = 404
          res.end('Falta l’índex global: `npm run cerca:global`')
        }
      })
    },
  }
}

// El text d'un document (`/text/<ine>/<id>.md`) el serveix la Pages Function
// `functions/text/[[path]].js` llegint el `.md` del corpus. En desenvolupament
// Vite respondria la `index.html` (200) per a qualsevol ruta desconeguda i el
// visor quedaria buit: aquest middleware fa la mateixa feina des del corpus
// local, amb el camí que declara el catàleg del municipi.
function textLocal() {
  const arrel = fileURLToPath(new URL('..', import.meta.url))
  return {
    name: 'municipia-text-local',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const trobat = /^\/text\/([^/]+)\/([^/?]+)\.md(\?.*)?$/.exec(req.url ?? '')
        if (!trobat) return next()
        const [, ine, fitxer] = trobat
        try {
          const cataleg = JSON.parse(
            await readFile(resolve(arrel, 'web/public/text', ine, 'index.json'), 'utf8')
          )
          const id = decodeURIComponent(fitxer)
          const doc =
            (cataleg.documents ?? []).find((d) => d.id === id) ??
            (cataleg.documents ?? []).find((d) => d.fitxer === `/text/${ine}/${id}.md`)
          if (!doc?.ruta) {
            res.statusCode = 404
            res.end('No tenim el text d’aquest document')
            return
          }
          const text = await readFile(resolve(arrel, doc.ruta), 'utf8')
          res.setHeader('content-type', 'text/markdown; charset=utf-8')
          res.end(text)
        } catch {
          if (await deLaReserva(req, res).catch(() => false)) return
          res.statusCode = 404
          res.end('Document no trobat')
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [vue(), proxyPdf(), textLocal(), indexGlobal()],
  build: {
    // Les dades del directori es demanen amb `fetch` a dalt de tot del mòdul
    // (top-level await): és el que fa que canviar dades no obligui a recompilar
    // res. El navegador més antic que això deixa fora és de 2021.
    target: 'es2022',
    // El manifest el llegeix la Pages Function de SEO per precarregar el chunk
    // i el CSS de la fitxa mentre el navegador encara baixa el bundle (LCP,
    // issue #69).
    manifest: 'manifest.json',
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@dades': fileURLToPath(new URL('../dades', import.meta.url)),
    },
  },
  server: {
    fs: { allow: ['..'] },
  },
})
