// Publica el corpus en text pla a `web/public/text/`, perque qualsevol agent
// (o persona) el pugui baixar sense executar JavaScript ni cap client especial.
//
// Sortida:
//   web/public/text/<ine>/index.json   cataleg del municipi (una entrada per document)
//   web/public/text/index.json         municipis disponibles
//   web/public/llms.txt                resum per a agents (estil llms.txt)
//   web/public/sitemap.xml             rutes publiques (web + text)
//   web/public/robots.txt              obertura per a cercadors i agents
//
// Els `.md` no es copien: cada entrada del cataleg porta la `ruta` del fitxer a
// `dades/`, i `/text/<ine>/<id>.md` el serveix la Pages Function de
// `functions/text/`. Aixi el repositori té un unic lloc de veritat i el
// desplegament no creix un fitxer per document (Pages en limita 20.000).
//
// Els fitxers generats no es versionen: surten de `dades/` a cada build.

import { createHash } from 'node:crypto'
import { mkdir, open, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dataPlausible, dataIso, normalitzaOrgan } from '../web/src/lib/estat.js'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DADES = resolve(ARREL, 'dades')
const DESTI = resolve(ARREL, 'web/public/text')
const PUBLIC = resolve(ARREL, 'web/public')
// El domini definitiu encara no esta connectat: si no es diu el contrari, les
// URLs publiques son les del projecte de Pages, que es on hi ha el contingut.
const SITE = process.env.SITE_URL ?? 'https://municipia.cat'
const AVUI = new Date().toISOString().slice(0, 10)

const directori = JSON.parse(await readFile(resolve(DADES, 'municipis.json'), 'utf8'))
const fitxaDe = new Map(directori.municipis.map((m) => [m.ine, m]))

// El portal de l'AOC respon al seu propi slug (`santjaumedellierca`), no al de la
// carpeta (`sant-jaume-de-llierca`, que surt del nom). L'enllac `portal` del
// cataleg ha de ser el bo o qui el llegeixi acaba en un 404.
const PORTALS = new Map(
  JSON.parse(await readFile(resolve(DADES, 'urls-municipis.json'), 'utf8')).municipis.map((m) => [
    m.ine,
    m,
  ])
)

function portalDe(ine, slug) {
  const mun = PORTALS.get(ine) ?? {}
  const slugPortal = mun.portal_slug ?? mun.portal?.match(/\/web\/([^/?#]+)/)?.[1] ?? null
  return (
    mun.portal ??
    mun.portal_propi ??
    `https://seu-e.cat/ca/web/${slugPortal ?? slug}/govern-obert-i-transparencia`
  )
}

// Un municipi pot tenir molts tipus de document. Els recollim tots sota el
// seu INE, que es l'identificador estable (el slug pot canviar).
const municipis = new Map()
// Les sessions (plens, juntes de govern) van a part: son estructura, no text.
const plens = new Map()
// Entrades que diuen tenir text i no el tenen. No es publiquen (seria un 404) i
// surten a l'informe: `repara-fitxers.py` les torna a transcriure a ops.
const forats = []

for (const tipus of await readdir(DADES)) {
  const carpeta = resolve(DADES, tipus)
  if (!existsSync(carpeta)) continue
  let slugs
  try {
    slugs = await readdir(carpeta)
  } catch {
    continue
  }
  for (const slug of slugs) {
    const indexPath = resolve(carpeta, slug, '_index.json')
    if (!existsSync(indexPath)) continue
    const index = JSON.parse(await readFile(indexPath, 'utf8'))
    const ine = index.municipi?.ine
    if (!ine) continue
    const entrada = municipis.get(ine) ?? {
      ine,
      slug,
      nom: index.municipi?.nom ?? slug,
      comarca: index.municipi?.comarca ?? null,
      provincia: index.municipi?.provincia ?? null,
      web: index.municipi?.web ?? null,
      portal: portalDe(ine, slug),
      documents: [],
      origen: [],
    }
    entrada.origen.push({ tipus, slug, revisat: index.revisat ?? null })
    // Els plens no son documents: son sessions estandarditzades que apunten a
    // documents. Es tracten a part (vegeu `plens` mes avall).
    if (tipus === 'plens') {
      plens.set(ine, index)
      continue
    }
    // Segons el tipus, el text viu a `documents`, a `ooff` o a `anuncis`.
    // Mana el fitxer: si hi ha text transcrit, entra al corpus.
    const llistes = [index.documents, index.ooff, index.anuncis].filter(Array.isArray)
    for (const doc of llistes.flat()) {
      if (!doc.fitxer || !doc.id) continue
      if (doc.estat === 'error' || doc.estat === 'sense-text') continue
      // Un índex pot quedar desat amb una entrada `extret` i el `.md` encara no
      // escrit (l'ingesta va amb diversos workers i el commit pot caure entremig).
      // Publicar-lo seria enllaçar un 404: es deixa fora i es diu a l'informe.
      if (!existsSync(resolve(carpeta, slug, doc.fitxer))) {
        forats.push(`${tipus}/${slug}/${doc.id}`)
        continue
      }
      if (doc.estat === 'duplicat') continue
      entrada.documents.push({
        id: doc.id,
        tipus,
        titol: doc.titol ?? null,
        data: doc.data ?? null,
        seccio: doc.seccio ?? null,
        classe: doc.classe ?? null,
        url: doc.url ?? doc.pdf ?? null,
        pdf: doc.pdf ?? null,
        format: doc.format ?? null,
        extraccio: doc.extraccio ?? null,
        rpuc: doc.rpuc ?? null,
        rpuc_expedient: doc.rpuc_expedient ?? null,
        sha256: doc.sha256 ?? null,
        paraules: doc.paraules ?? null,
        pagines: doc.pagines ?? null,
        estat: doc.estat,
        // Les posicions sense text (no-publicada, modificada) expliquen el
        // motiu: és informació útil, no un forat.
        motiu: doc.motiu ?? null,
        dins_de: doc.dins_de ?? null,
        fitxer: resolve(carpeta, slug, doc.fitxer),
      })
    }
    municipis.set(ine, entrada)
  }
}

// Quan l'índex no porta url (per exemple els anuncis transcrits a mà), la
// procedència viu al frontmatter del markdown: el nom del PDF oficial.
async function origenDelFitxer(ruta) {
  const fitxer = await open(ruta, 'r')
  try {
    const buffer = Buffer.alloc(1600)
    const { bytesRead } = await fitxer.read(buffer, 0, buffer.length, 0)
    const cap = buffer.subarray(0, bytesRead).toString('utf8')
    const url = cap.match(/^ {2}url: *"?([^"\n]+)"?$/m)
    if (url) return url[1].trim()
    const nom = cap.match(/^ {2}fitxer: *"?([^"\n]+)"?$/m)
    return nom ? nom[1].trim() : null
  } finally {
    await fitxer.close()
  }
}

// Un document publicat dos cops (el mateix PDF al dataset i a la pàgina del
// portal, issue #79) es transcriu i es publica una sola vegada: mana el tipus
// de dataset i, entre iguals, l'ordre alfabètic del tipus i de l'id. Així la
// cerca i els comptadors no el veuen duplicat.
function clauDocument(doc) {
  // El sha256 del portal pot venir escurçat a 16 caràcters i el del dataset
  // sencer: els primers 16 són els mateixos i n'hi ha prou per reconèixer-los.
  if (doc.sha256) return `sha:${String(doc.sha256).slice(0, 16).toLowerCase()}`
  if (doc.url) return `url:${String(doc.url).trim().replace(/\/+$/, '').toLowerCase()}`
  return null
}

let duplicatsFora = 0
for (const entrada of municipis.values()) {
  const ordenats = [...entrada.documents].sort((a, b) => {
    const pa = String(a.tipus).startsWith('pagina-') ? 1 : 0
    const pb = String(b.tipus).startsWith('pagina-') ? 1 : 0
    return (
      pa - pb ||
      String(a.tipus).localeCompare(String(b.tipus)) ||
      String(a.id).localeCompare(String(b.id))
    )
  })
  const vistes = new Set()
  const unics = []
  for (const doc of ordenats) {
    const clau = clauDocument(doc)
    if (clau && vistes.has(clau)) {
      duplicatsFora += 1
      continue
    }
    if (clau) vistes.add(clau)
    unics.push(doc)
  }
  entrada.documents = unics
}

await rm(DESTI, { recursive: true, force: true })

const resumMunicipis = []
// Els catàlegs que s'acaben d'escriure, per municipi. El sitemap els necessita i
// tornar-los a llegir del disc era recórrer 947 fitxers per res.
const catalegs = new Map()
let totalDocuments = 0
let totalFitxers = 0

for (const entrada of [...municipis.values()].sort((a, b) => a.ine.localeCompare(b.ine))) {
  const carpeta = resolve(DESTI, entrada.ine)
  await mkdir(carpeta, { recursive: true })

  const vistos = new Map()
  const documents = []

  for (const doc of entrada.documents) {
    // Els ids son unics dins d'un tipus, pero no entre tipus. Si es repeteixen,
    // el segon porta el tipus al davant per no trepitjar el primer.
    let nom = `${doc.id}.md`
    if (vistos.has(nom)) nom = `${doc.tipus}--${doc.id}.md`
    if (vistos.has(nom)) continue
    vistos.set(nom, true)

    totalFitxers += 1

    const { fitxer, ...meta } = doc
    const origen = meta.url ?? (await origenDelFitxer(fitxer))
    // L'empremta del fitxer és el que fa que la cache de `/text/...` no serveixi
    // un text vell: `paraules` i `data` no canvien quan es corregeix una
    // transcripció sense tocar-ne la mida, i els documents transcrits a mà ni
    // tan sols els porten.
    const empremta = createHash('sha256')
      .update(await readFile(fitxer))
      .digest('hex')
      .slice(0, 12)
    documents.push({
      ...meta,
      origen,
      // Ruta dins del repositori: es el que la funcio `/text/...` llegeix.
      ruta: relative(ARREL, fitxer).split(sep).join('/'),
      fitxer: `/text/${entrada.ine}/${nom}`,
      empremta,
    })
  }

  documents.sort((a, b) => String(b.data ?? '').localeCompare(String(a.data ?? '')))
  totalDocuments += documents.length

  const index = {
    municipi: {
      ine: entrada.ine,
      nom: entrada.nom,
      comarca: entrada.comarca,
      provincia: entrada.provincia,
      web: entrada.web,
    },
    portal: entrada.portal,
    generat: AVUI,
    motor: 'municipia',
    documents,
  }
  await writeFile(resolve(carpeta, 'index.json'), `${JSON.stringify(index)}\n`, 'utf8')

  // Les sessions del municipi, si en te. Es un fitxer a part perque pot ser
  // gran (un ajuntament amb 200 plens) i nomes es baixa si s'obre la vista.
  const sessions = plens.get(entrada.ine)
  const numSessions = sessions?.sessions?.length ?? 0
  if (numSessions) {
    const cos = {
      municipi: index.municipi,
      generat: AVUI,
      resum: sessions.resum,
      sessions: (sessions.sessions ?? []).map((s) => ({
        ...s,
        organ_normalitzat: normalitzaOrgan(s.organ),
      })),
    }
    await writeFile(resolve(carpeta, 'plens.json'), `${JSON.stringify(cos)}\n`, 'utf8')
  }

  catalegs.set(entrada.ine, documents)

  resumMunicipis.push({
    ine: entrada.ine,
    nom: entrada.nom,
    comarca: entrada.comarca,
    provincia: entrada.provincia,
    documents: documents.length,
    // Quantes sessions estandarditzades te (plens, juntes de govern). Si es 0
    // no hi ha `plens.json` i la fitxa no en mostra l'enllac.
    sessions: numSessions,
    index: `/text/${entrada.ine}/index.json`,
    portal: entrada.portal,
  })

  console.log(`${entrada.nom} (${entrada.ine}): ${documents.length} documents en text pla`)
}

await writeFile(
  resolve(DESTI, 'index.json'),
  `${JSON.stringify({ generat: AVUI, municipis: resumMunicipis }, null, 2)}\n`,
  'utf8'
)

// llms.txt: el mapa del corpus per a un agent que arriba sense context.
const linies = [
  '# MunicipIA',
  '',
  '> Text pla, en català, de la documentació dels portals de transparència dels',
  '> ajuntaments de Catalunya i del planejament urbanístic del Registre de',
  '> Planejament Urbanístic (RPUC). Cada document és una transcripció automàtica',
  '> del PDF oficial; l\'enllaç a la font original acompanya sempre el text.',
  '',
  '## Com llegir-ho',
  '',
  `- Índex de municipis: ${SITE}/text/index.json`,
  '- Cada municipi té un catàleg propi: `/text/<ine>/index.json`, amb una entrada',
  '  per document (id, títol, data, secció del portal, URL oficial, paraules,',
  '  pàgines i el camí del fitxer de text).',
  '  Les entrades amb estat no-publicada o modificada no tenen text: el camp',
  '  motiu diu per què i on s\'ha buscat.',
  '- Cada document és markdown amb frontmatter YAML i es pot llegir directament:',
  '  `/text/<ine>/<id>.md`.',
  '- Els documents originals són sempre al portal oficial del municipi; aquí no',
  '  se n\'allotja cap còpia binària.',
  '- Si una peticio automatica rep un 403 amb `error code: 1010`, es la',
  '  proteccio anti-bot del domini `pages.dev` (no pas el corpus): posa un',
  '  `User-Agent` identificatiu (`MunicipIA/0.1 (+https://github.com/tparramon/municipia-cat)`)',
  '  o llegeix el mateix text a https://raw.githubusercontent.com/tparramon/municipia-cat/main/dades/',
  '',
  '## Planejament urbanístic',
  '',
  'Cada municipi té també el seu planejament (NNSS o POUM), transcrit del',
  'Registre de Planejament Urbanístic de Catalunya. Surt al catàleg amb',
  '`tipus: "planejament-rpuc"` i l\'URL oficial és el visor de l\'expedient de la',
  'Generalitat. Un pla plurimunicipal apareix a tots els municipis que cobreix i',
  'el seu text viu una sola vegada al corpus.',
  '',
  '## Municipis',
  '',
  ...resumMunicipis.map(
    (m) =>
      `- [${m.nom}](${SITE}${m.index}): ${m.documents} documents` +
      (m.comarca ? ` · ${m.comarca}` : '') +
      ` · portal: ${m.portal}`
  ),
  '',
  '## Més',
  '',
  `- Web: ${SITE}/`,
  `- Ús per a agents d'IA: ${SITE}/agents`,
  `- Codi i dades: https://github.com/tparramon/municipia-cat`,
  '',
  'El text és una transcripció automàtica i pot contenir errors d\'OCR. La font',
  'de veritat és el document oficial enllaçat a cada entrada.',
  '',
]
await writeFile(resolve(PUBLIC, 'llms.txt'), linies.join('\n'), 'utf8')

// Sitemap index amb dates reals (issue #70). Un sitemap admet 50.000 URLs: es
// parteix per provincia i, si cal, en trossos. Les pàgines de municipi van al
// seu sitemap; els documents, al de la seva provincia. El `lastmod` és la data
// del document o del darrer `revisat` de la font, no la data de la build.
function ultimaData(entrada) {
  let max = null
  for (const o of entrada.origen ?? []) {
    const iso = dataIso(o.revisat)
    if (iso && iso <= AVUI && (!max || iso > max)) max = iso
  }
  for (const doc of entrada.documents ?? []) {
    const iso = dataPlausible(doc.data, { avui: AVUI })
    if (iso && (!max || iso > max)) max = iso
  }
  return max ?? AVUI
}

const lastmodDe = new Map()
for (const entrada of municipis.values()) lastmodDe.set(entrada.ine, ultimaData(entrada))

function escapaXml(valor) {
  return String(valor ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function entradaSitemap(loc, lastmod) {
  return `  <url><loc>${escapaXml(loc)}</loc><lastmod>${lastmod}</lastmod></url>`
}

function fitxerSitemap(urls) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}

const SITEMAPS = resolve(PUBLIC, 'sitemaps')
await rm(SITEMAPS, { recursive: true, force: true })
await mkdir(SITEMAPS, { recursive: true })
const sitemapsGenerats = []
const MAX_URLS = 45000

// 1. Pàgines de la web: portada, eines i fitxa de cada municipi.
const pagines = [
  entradaSitemap(`${SITE}/`, AVUI),
  entradaSitemap(`${SITE}/dades`, AVUI),
  entradaSitemap(`${SITE}/cerca`, AVUI),
  entradaSitemap(`${SITE}/agents`, AVUI),
  entradaSitemap(`${SITE}/ordenances-fiscals`, AVUI),
]
for (const m of resumMunicipis) {
  const lastmod = lastmodDe.get(m.ine) ?? AVUI
  pagines.push(entradaSitemap(`${SITE}/municipi/${m.ine}`, lastmod))
  if (m.sessions > 0) pagines.push(entradaSitemap(`${SITE}/municipi/${m.ine}/plens`, lastmod))
}
await writeFile(resolve(SITEMAPS, 'pagines.xml'), fitxerSitemap(pagines), 'utf8')
sitemapsGenerats.push({ fitxer: 'sitemaps/pagines.xml', urls: pagines.length })

// 2. Un sitemap per provincia amb els catàlegs de text i les pàgines dels
// documents (les rutes de la SPA, que són estàtiques i no gasten Function).
const slugProvincia = (nom) =>
  String(nom ?? 'altres')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'altres'

const perProvincia = new Map()
for (const m of resumMunicipis) {
  const provincia = slugProvincia(m.provincia)
  const llista = perProvincia.get(provincia) ?? []
  const lastmod = lastmodDe.get(m.ine) ?? AVUI
  llista.push(entradaSitemap(`${SITE}${m.index}`, lastmod))
  for (const doc of catalegs.get(m.ine) ?? []) {
    if (String(doc.ruta ?? '').includes('/_compartits/')) continue
    const dataDoc = dataPlausible(doc.data, { avui: AVUI }) ?? lastmod
    llista.push(
      entradaSitemap(
        `${SITE}/municipi/${m.ine}/document/${encodeURIComponent(doc.id)}`,
        dataDoc
      )
    )
  }
  perProvincia.set(provincia, llista)
}

for (const [provincia, urls] of [...perProvincia.entries()].sort()) {
  for (let i = 0, tros = 1; i < urls.length; i += MAX_URLS, tros += 1) {
    const nom = `${provincia}${urls.length > MAX_URLS ? `-${tros}` : ''}.xml`
    await writeFile(resolve(SITEMAPS, `text-${nom}`), fitxerSitemap(urls.slice(i, i + MAX_URLS)), 'utf8')
    sitemapsGenerats.push({ fitxer: `sitemaps/text-${nom}`, urls: Math.min(MAX_URLS, urls.length - i) })
  }
}

// L'índex: `sitemap-index.xml` i el mateix a `sitemap.xml` per als robots que
// ja el tenien apuntat. L'`lastmod` de cada sitemap és el més recent que hi ha.
const dataMaxSitemap = [...lastmodDe.values()].sort().at(-1) ?? AVUI
const indexSitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapsGenerats.map(
    (s) =>
      `  <sitemap><loc>${escapaXml(`${SITE}/${s.fitxer}`)}</loc><lastmod>${dataMaxSitemap}</lastmod></sitemap>`
  ),
  '</sitemapindex>',
  '',
].join('\n')
await writeFile(resolve(PUBLIC, 'sitemap-index.xml'), indexSitemap, 'utf8')
await writeFile(resolve(PUBLIC, 'sitemap.xml'), indexSitemap, 'utf8')
const robots = [
  '# MunicipIA: text public, sense autenticació. Els agents hi són benvinguts.',
  'User-agent: *',
  'Allow: /',
  '',
  `Sitemap: ${SITE}/sitemap-index.xml`,
  '',
].join('\n')
await writeFile(resolve(PUBLIC, 'robots.txt'), robots, 'utf8')

// Una empremta del corpus, per saber si el desplegament ha canviat.
const empremta = createHash('sha256')
  .update(JSON.stringify(resumMunicipis))
  .digest('hex')
  .slice(0, 12)

console.log(
  `Text pla: ${totalDocuments} documents, ${totalFitxers} fitxers, ` +
    `${resumMunicipis.length} municipis (${empremta}). ` +
    `${duplicatsFora} duplicats fora. ` +
    `${sitemapsGenerats.length} sitemaps (${sitemapsGenerats.reduce((n, s) => n + s.urls, 0)} URLs).`
)
if (forats.length) {
  console.warn(
    `Atenció: ${forats.length} entrades diuen tenir text i no tenen el fitxer. ` +
      `No es publiquen; passa \`scripts/repara-fitxers.py --aplica\` a ops.`
  )
  for (const forat of forats.slice(0, 10)) console.warn(`  ${forat}`)
}
