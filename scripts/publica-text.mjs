// Publica el corpus en text pla a `web/public/text/`, perque qualsevol agent
// (o persona) el pugui baixar sense executar JavaScript ni cap client especial.
//
// Sortida:
//   web/public/text/<ine>/index.json   cataleg del municipi (una entrada per document)
//   web/public/text/<ine>/llms.txt     resum del municipi per a models
//   web/public/text/index.json         municipis disponibles
//   web/public/llms.txt                resum per a agents (estil llms.txt)
//   web/public/.well-known/municipia.json  descobriment d'endpoints i llicencia
//   web/public/sitemap.xml             rutes publiques (web + text)
//   web/public/robots.txt              obertura per a cercadors i agents (IA inclosa)
//
// Els `.md` no es copien: cada entrada del cataleg porta la `ruta` del fitxer a
// `dades/`, i `/text/<ine>/<id>.md` el serveix la Pages Function de
// `functions/text/`. Aixi el repositori té un unic lloc de veritat i el
// desplegament no creix un fitxer per document (Pages en limita 20.000).
//
// Els fitxers generats no es versionen: surten de `dades/` a cada build.

import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdir, open, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dataPlausible, dataIso, normalitzaOrgan, resumSessions, uneixSessions } from '../web/src/lib/estat.js'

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

// L'empremta d'un document és el sha1 del blob de git del seu `.md`, que es pot
// llegir de l'índex sense obrir el fitxer (issue #64). Amb 13 GB de corpus,
// llegir-lo tot per calcular-ne el sha256 eren 144 s al runner. Els fitxers
// modificats o sense versionar (en local, mentre s'edita) es calculen llegint-
// los, perquè l'índex encara no els coneix. Només s'usa com a clau de cau de
// `/text/...`: un canvi de fórmula no invalida res més.
function empremtesDeGit() {
  const mapa = new Map()
  try {
    const sortida = execFileSync('git', ['ls-files', '-s', '-z', '--', 'dades'], {
      cwd: ARREL,
      encoding: 'utf8',
      maxBuffer: 512 * 1024 * 1024,
    })
    for (const entrada of sortida.split('\0')) {
      if (!entrada) continue
      const tab = entrada.indexOf('\t')
      if (tab === -1) continue
      const sha = entrada.slice(0, tab).split(/\s+/)[1]
      if (sha) mapa.set(entrada.slice(tab + 1), sha.slice(0, 12))
    }
    // Un fitxer brut al disc no té per què coincidir amb el blob de l'índex.
    const bruts = (args) => {
      try {
        return execFileSync('git', args, {
          cwd: ARREL,
          encoding: 'utf8',
          maxBuffer: 64 * 1024 * 1024,
        }).split('\0').filter(Boolean)
      } catch {
        return []
      }
    }
    for (const cami of [
      ...bruts(['diff', '--name-only', '-z', '--', 'dades']),
      ...bruts(['diff', '--cached', '--name-only', '-z', '--', 'dades']),
    ]) {
      mapa.delete(cami)
    }
  } catch {
    // Sense git (una còpia sense `.git`) es cau al càlcul llegint el fitxer.
  }
  return mapa
}

const empremtesGit = empremtesDeGit()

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
      index.sessions = uneixSessions(
        (index.sessions ?? []).map((s) => ({ ...s, organ_normalitzat: normalitzaOrgan(s.organ) }))
      )
      index.resum = resumSessions(index.sessions, index.resum)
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
    const rutaRelativa = relative(ARREL, fitxer).split(sep).join('/')
    const empremta =
      empremtesGit.get(rutaRelativa) ??
      createHash('sha256')
        .update(await readFile(fitxer))
        .digest('hex')
        .slice(0, 12)
    documents.push({
      ...meta,
      origen,
      // Ruta dins del repositori: es el que la funcio `/text/...` llegeix.
      ruta: rutaRelativa,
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
      sessions: sessions.sessions,
    }
    await writeFile(resolve(carpeta, 'plens.json'), `${JSON.stringify(cos)}\n`, 'utf8')
  }

  // Resum del municipi per a un model que hi arriba sol (AI SEO, decisio 75):
  // `/text/<ine>/llms.txt`. Es curt a posta: les adreces de lectura i els
  // documents recents, no el cataleg sencer (que ja es `index.json`).
  const teNovetats = Boolean(
    entrada.slug && existsSync(resolve(PUBLIC, 'dades', entrada.slug, 'novetats.xml'))
  )
  const recents = documents.slice(0, 20)
  const llmsMunicipi = [
    `# MunicipIA — ${entrada.nom}`,
    '',
    `> Text pla de la documentació pública de l'Ajuntament ${/^[aeiouàèéíòóú]/i.test(entrada.nom) ? `d'${entrada.nom}` : `de ${entrada.nom}`}` +
      (entrada.comarca
        ? ` (${entrada.comarca}${entrada.provincia ? `, ${entrada.provincia}` : ''})`
        : '') +
      ', en català.',
    '',
    `- Municipi: ${entrada.nom} · INE ${entrada.ine}`,
    ...(entrada.comarca
      ? [
          `- Comarca: ${entrada.comarca}` +
            (entrada.provincia ? ` · Província: ${entrada.provincia}` : ''),
        ]
      : []),
    `- Portal de transparència: ${entrada.portal}`,
    ...(entrada.web ? [`- Web municipal: ${entrada.web}`] : []),
    `- Documents amb text: ${documents.length}`,
    ...(numSessions ? [`- Sessions de plens i òrgans de govern: ${numSessions}`] : []),
    `- Generat: ${AVUI}`,
    '',
    '## Com llegir-ho',
    '',
    `- Catàleg complet en JSON: ${SITE}/text/${entrada.ine}/index.json`,
    `- Cada document, en markdown amb frontmatter YAML: ${SITE}/text/${entrada.ine}/<id>.md`,
    `- Fitxa web: ${SITE}/municipi/${entrada.ine}`,
    `- Fitxa en markdown: ${SITE}/municipi/${entrada.ine}.md`,
    ...(numSessions ? [`- Plens i òrgans de govern: ${SITE}/text/${entrada.ine}/plens.json`] : []),
    ...(teNovetats ? [`- Canal Atom de novetats: ${SITE}/dades/${entrada.slug}/novetats.xml`] : []),
    `- Descobriment i llicència: ${SITE}/.well-known/municipia.json`,
    `- Guia general: ${SITE}/llms.txt`,
    '',
    ...(recents.length
      ? [
          '## Documents recents',
          '',
          ...recents.map(
            (doc) =>
              `- [${String(doc.titol ?? doc.id).replace(/[[\]]/g, '')}](${SITE}${encodeURI(doc.fitxer)})` +
              (doc.data ? ` — ${doc.data}` : '') +
              (doc.tipus ? ` · ${doc.tipus}` : '')
          ),
          '',
        ]
      : []),
    'El text pot contenir errors de lectura. Només té valor oficial el document',
    'enllaçat a cada entrada.',
    '',
  ]
  await writeFile(resolve(carpeta, 'llms.txt'), llmsMunicipi.join('\n'), 'utf8')

  catalegs.set(entrada.ine, documents)

  resumMunicipis.push({
    ine: entrada.ine,
    nom: entrada.nom,
    slug: entrada.slug,
    comarca: entrada.comarca,
    provincia: entrada.provincia,
    documents: documents.length,
    // Quantes sessions estandarditzades te (plens, juntes de govern). Si es 0
    // no hi ha `plens.json` i la fitxa no en mostra l'enllac.
    sessions: numSessions,
    index: `/text/${entrada.ine}/index.json`,
    llms: `/text/${entrada.ine}/llms.txt`,
    ...(teNovetats ? { novetats: `/dades/${entrada.slug}/novetats.xml` } : {}),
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
  '  per document (id, títol, data, secció del portal, adreça oficial, paraules,',
  '  pàgines i el camí del fitxer de text).',
  '  Les entrades sense text (no publicada, dins d\'un anunci, només la',
  '  modificació, repetida en una altra secció o sense text llegible) porten el',
  '  camp motiu, que diu per què i on s\'ha cercat.',
  '- Cada document és markdown amb frontmatter YAML i es pot llegir directament:',
  '  `/text/<ine>/<id>.md`.',
  '- Cada municipi té un resum curt per a models: `/text/<ine>/llms.txt`, amb el',
  '  portal, el compte de documents i els més recents.',
  '- La fitxa de cada municipi també és markdown: `/municipi/<ine>.md`.',
  '- Les adreces d’accés, els formats i la llicència: `/.well-known/municipia.json`.',
  '- Els documents originals són sempre al portal oficial del municipi; aquí no',
  '  se n\'allotja cap còpia binària.',
  '- Si una petició automàtica rep un 403 amb `error code: 1010`, és la',
  '  protecció anti-bot del domini `pages.dev` (no pas de municipia.cat): torna-ho a',
  '  demanar al domini municipia.cat amb un `User-Agent` identificatiu.',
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
  '## Novetats',
  '',
  '- Canals Atom per municipi: `/dades/<slug>/novetats.xml`, i per comarca:',
  '  `/dades/comarques/<slug>.xml`.',
  '- Novetats de tot Catalunya: `/dades/novetats-catalunya.json`.',
  '- Cerca global: `/text/tothom/index.json` (índex de termes i porcions).',
  '',
  '## Com citar',
  '',
  '- MunicipIA (municipia.cat), text pla de la documentació dels ajuntaments de',
  '  Catalunya. Dades amb llicència CC BY 4.0. Cada document enllaça amb la font',
  '  oficial, que és la que preval.',
  '',
  '## Més',
  '',
  `- Web: ${SITE}/`,
  `- Ús per a agents d'IA: ${SITE}/agents`,
  `- Adreces d’accés i llicència: ${SITE}/.well-known/municipia.json`,
  `- Contacte: ${SITE}/contacte`,
  '',
  'El text pot contenir errors de lectura. Només té valor oficial el document',
  'enllaçat a cada entrada.',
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
  entradaSitemap(`${SITE}/plans`, AVUI),
  entradaSitemap(`${SITE}/llms.txt`, AVUI),
]
for (const m of resumMunicipis) {
  const lastmod = lastmodDe.get(m.ine) ?? AVUI
  pagines.push(entradaSitemap(`${SITE}/municipi/${m.ine}`, lastmod))
  if (m.sessions > 0) pagines.push(entradaSitemap(`${SITE}/municipi/${m.ine}/plens`, lastmod))
  // El resum per a models de cada municipi tambe es una porta d'entrada.
  pagines.push(entradaSitemap(`${SITE}${m.llms}`, lastmod))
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
// Robots amb els rastrejadors i cercadors d'IA nomenats un a un (decisio 75):
// ja cauen dins de `*`, pero explicitar-los fa clar que hi són benvinguts.
// Cercadors i assistents d'IA que citen la font: benvinguts. Els que només
// entrenen models: fora (2026-12-26). El corpus continua sent obert, però no és
// matèria primera gratuïta i il·limitada: a Cloudflare hi ha a més el bloqueig
// d'aquests mateixos rastrejadors (bot_management.ai_training = block) i un
// topall de 60 peticions per 10 s i IP a /text/ i /dades/.
const AGENTS_IA = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'DuckAssistBot',
]
const RASTREJADORS_ENTRENAMENT = [
  'GPTBot',
  'ClaudeBot',
  'anthropic-ai',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'meta-externalagent',
  'Amazonbot',
  'cohere-ai',
  'MistralAI-User',
  'Bytespider',
  'ImagesiftBot',
  'Omgilibot',
  'Diffbot',
]
const robots = [
  '# MunicipIA: text públic per a persones, cercadors i assistents. Els cercadors i els assistents',
  '# que citen la font hi poden accedir; els que només entrenen models, no.',
  'User-agent: *',
  'Allow: /',
  '',
  '# Cercadors i assistents d’IA: accés permès, poden citar la font.',
  ...AGENTS_IA.map((agent) => `User-agent: ${agent}`),
  'Allow: /',
  '',
  '# Rastrejadors d’entrenament de models: accés denegat.',
  ...RASTREJADORS_ENTRENAMENT.map((agent) => `User-agent: ${agent}`),
  'Disallow: /',
  '',
  `Sitemap: ${SITE}/sitemap-index.xml`,
  '',
].join('\n')
await writeFile(resolve(PUBLIC, 'robots.txt'), robots, 'utf8')

// `.well-known/municipia.json`: el manifest de descobriment per a agents. Diu
// on és cada cosa, amb quin format, quina llicència té i com es cita, sense
// haver de llegir la web (que és una SPA).
await mkdir(resolve(PUBLIC, '.well-known'), { recursive: true })
const manifestAgents = {
  nom: 'MunicipIA',
  descripcio:
    'Directori i cercador de la documentació dels ajuntaments de Catalunya en text pla: plens, pressupostos, ordenances i planejament urbanístic, amb l’enllaç a la font oficial.',
  url: SITE,
  idioma: 'ca',
  generat: AVUI,
  autenticacio: null,
  cors: '*',
  contacte: 'https://municipia.cat/contacte',
  llicencia: {
    dades: 'CC-BY-4.0',
    url: 'https://creativecommons.org/licenses/by/4.0/',
    nota: 'Els documents originals són dels ajuntaments i de la Generalitat; MunicipIA en publica el text extret i l’enllaç a la font oficial.',
  },
  citacio: `MunicipIA (${SITE.replace(/^https?:\/\//, '')}), text pla de la documentació dels ajuntaments de Catalunya, CC BY 4.0.`,
  robots: {
    url: `${SITE}/robots.txt`,
    agents_benvinguts: true,
    usuaris: ['*', ...AGENTS_IA],
    entrenament: 'no',
    rastrejadors_entrenament: RASTREJADORS_ENTRENAMENT,
  },
  corpus: {
    municipis: resumMunicipis.length,
    documents: totalDocuments,
    fitxers_text: totalFitxers,
  },
  endpoints: {
    llms: `${SITE}/llms.txt`,
    index_municipis: `${SITE}/text/index.json`,
    cataleg_municipi: `${SITE}/text/<ine>/index.json`,
    resum_municipi: `${SITE}/text/<ine>/llms.txt`,
    document: `${SITE}/text/<ine>/<id>.md`,
    plens: `${SITE}/text/<ine>/plens.json`,
    fitxa: `${SITE}/municipi/<ine>`,
    fitxa_markdown: `${SITE}/municipi/<ine>.md`,
    novetats_atom: `${SITE}/dades/<slug>/novetats.xml`,
    novetats_catalunya: `${SITE}/dades/novetats-catalunya.json`,
    cerca: `${SITE}/text/tothom/index.json`,
    xifres: `${SITE}/dades/xifres.json`,
    arbre: `${SITE}/dades/<slug>/arbre.json`,
    estat: `${SITE}/dades/<slug>/estat.json`,
    fonts: `${SITE}/dades/<slug>/fonts.json`,
    sitemap: `${SITE}/sitemap-index.xml`,
    guia: `${SITE}/agents`,
  },
  formats: {
    json: 'application/json',
    markdown: 'text/markdown; charset=utf-8',
    text: 'text/plain; charset=utf-8',
    atom: 'application/atom+xml',
  },
  actualitzacio:
    'Els textos s’actualitzen periòdicament; el camp «generat» n’indica la data.',
}
await writeFile(
  resolve(PUBLIC, '.well-known', 'municipia.json'),
  `${JSON.stringify(manifestAgents, null, 2)}\n`,
  'utf8'
)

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
