#!/usr/bin/env node
/**
 * Servidor MCP del directori de municipis de Catalunya.
 *
 * - Transport stdio: el client l'inicia i el para.
 * - Nomes lectura: exposa dades publiques, no escriu res.
 * - La font i la llicencia viatgen amb cada resposta perque l'agent pugui citar.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'
import { tipusDominant } from '../web/src/lib/tipus.js'
import { fontDe, pdfDe } from '../web/src/lib/dades.js'

const SERVER_NAME = 'municipia-mcp'
const SERVER_VERSION = '0.1.0'
const MAX_TEXT = 40_000

const DADES = JSON.parse(
  readFileSync(new URL('../dades/municipis.json', import.meta.url), 'utf8')
)
const MUNICIPIS = DADES.municipis
const META = DADES.meta

// Indexos dels municipis amb documents transcrits a dades/<municipi>/_index.json
const CARPETA_DADES = new URL('../dades/', import.meta.url)
const INDEXOS = (() => {
  const mapa = new Map()
  let tipusEntrades = []
  try {
    tipusEntrades = readdirSync(CARPETA_DADES, { withFileTypes: true })
  } catch {
    return mapa
  }
  for (const tipusEntrada of tipusEntrades) {
    if (!tipusEntrada.isDirectory()) continue
    let municipis = []
    try {
      municipis = readdirSync(new URL(`${tipusEntrada.name}/`, CARPETA_DADES), {
        withFileTypes: true,
      })
    } catch {
      continue
    }
    for (const municipiEntrada of municipis) {
      if (!municipiEntrada.isDirectory()) continue
      try {
        const carpeta = `${tipusEntrada.name}/${municipiEntrada.name}`
        const index = JSON.parse(readFileSync(new URL(`${carpeta}/_index.json`, CARPETA_DADES), 'utf8'))
        const ine = index.municipi.ine
        if (!mapa.has(ine)) mapa.set(ine, { municipi: index.municipi, tipus: {} })
        mapa.get(ine).tipus[tipusEntrada.name] = { ...index, carpeta }
      } catch {
        // carpeta sense index, s'ignora
      }
    }
  }
  return mapa
})()

function indexMunicipi(ine) {
  const entrada = INDEXOS.get(String(ine).trim())
  if (!entrada) {
    const amb = [...INDEXOS.keys()].join(', ')
    throw new Error(
      `El municipi ${ine} no te documents transcrits. Municipis disponibles: ${amb || 'cap'}.`
    )
  }
  return entrada
}

// Cataleg de seccions del portal de transparencia (el mateix que fa servir la
// web) i la seccio que declara cada tipus a `_municipi.yaml`.
const CATALEG = JSON.parse(
  readFileSync(new URL('../cataleg/transparencia.json', import.meta.url), 'utf8')
)

function yamlPla(text) {
  const dades = {}
  for (const linia of text.split('\n')) {
    const parell = linia.match(/^([a-z_]+):\s*(.*)$/)
    if (parell) dades[parell[1]] = parell[2].replace(/^"|"$/g, '')
  }
  return dades
}

function municipiYaml(index) {
  try {
    return yamlPla(
      readFileSync(new URL(`${index.carpeta}/_municipi.yaml`, CARPETA_DADES), 'utf8')
    )
  } catch {
    return {}
  }
}

function taulaDe(index) {
  try {
    return JSON.parse(
      readFileSync(new URL(`${index.carpeta}/_taula.json`, CARPETA_DADES), 'utf8')
    )
  } catch {
    return null
  }
}

function esTaula(index) {
  return Boolean(taulaDe(index))
}

function portalDe(entrada) {
  // La seccio de cada tipus viu a `_municipi.yaml`; la resta del portal surt
  // del cataleg, que es generic per a qualsevol municipi de la plataforma.
  const perSeccio = new Map()
  let portal = null
  let plataforma = null
  for (const [tipus, index] of Object.entries(entrada.tipus)) {
    const meta = municipiYaml(index)
    if (meta.portal) portal ??= meta.portal
    if (meta.plataforma) plataforma ??= meta.plataforma
    if (!meta.seccio) continue
    const llista = perSeccio.get(meta.seccio) ?? []
    llista.push(tipus)
    perSeccio.set(meta.seccio, llista)
  }
  // Una seccio te dades si el seu tipus ha transcrit documents o te files a la
  // taula; si te el dataset pero res llegible, es "sense text"; si no te
  // dataset, "sense dades". Son els mateixos tres estats que publica la web.
  const estatDe = (tipus) => {
    if (!tipus.length) return 'sense-dades'
    return tipus.some((t) => {
      const index = entrada.tipus[t]
      if (!index) return false
      if (esTaula(index)) return (index.resum?.total ?? 0) > 0
      // Mateix criteri que la web: text transcrit o publicacio propia, tambe
      // les transcripcions manuals (estat "publicada") i els enllacos externs.
      return documentsDeTipus(index).some(
        (d) => d.estat === 'extret' || d.estat === 'publicada' || d.extern
      )
    })
      ? 'amb-dades'
      : 'sense-text'
  }

  // Les pagines del portal aporten text propi i documents enllacats a ma,
  // repartits per seccio dins d'un sol tipus (`pagina-portal`).
  const pagines = new Map()
  for (const doc of documentsDeTipus(entrada.tipus['pagina-portal'] ?? {})) {
    if (!doc.seccio) continue
    const actual = pagines.get(doc.seccio) ?? { pagina: null, documents: [] }
    if (doc.classe === 'pagina') actual.pagina = doc
    else actual.documents.push(doc)
    pagines.set(doc.seccio, actual)
  }

  const ambText = (docs) =>
    docs.some((d) => d.estat === 'extret' || d.estat === 'duplicat' || d.extern)

  const families = CATALEG.familes.map((familia) => ({
    id: familia.id,
    nom: familia.nom,
    blocs: familia.blocs.map((bloc) => ({
      id: bloc.id,
      nom: bloc.nom,
      seccions: bloc.seccions.map((seccio) => {
        const pagina = pagines.get(seccio.id)
        const deDataset = estatDe(perSeccio.get(seccio.id) ?? [])
        const estat =
          deDataset === 'amb-dades' || ambText(pagina?.documents ?? [])
            ? 'amb-dades'
            : pagina?.pagina?.estat === 'extret'
              ? 'amb-pagina'
              : pagina?.pagina?.estat === 'sense-text'
                ? 'pagina-buida'
                : deDataset
        return {
          id: seccio.id,
          nom: seccio.nom,
          url: seccio.url.replace('{slug}', entrada.municipi.nom.toLowerCase()),
          tipus: perSeccio.get(seccio.id) ?? [],
          estat,
          documents_portal: (pagina?.documents ?? []).map((d) => d.id),
          pagina: pagina?.pagina?.estat === 'extret' ? pagina.pagina.id : null,
        }
      }),
    })),
  }))
  const seccions = families.flatMap((f) => f.blocs.flatMap((b) => b.seccions))

  // Que publica aquest ajuntament, per tipus: es el que un agent necessita
  // abans de decidir que mirar, i el que la web ensenya a la fitxa.
  const perTipus = {}
  for (const [tipus, index] of Object.entries(entrada.tipus)) {
    if (tipus === 'pagina-portal') continue
    const n = index.resum?.amb_text ?? index.resum?.total ?? 0
    if (n) perTipus[tipus] = n
  }

  // Manteniment: la data que declara cada pagina del portal. La maxima no diu
  // gran cosa (l'AOC refresca sol les seccions de dades obertes), pero la
  // proporcio de seccions d'abans del 2019 si que diu si algú el manté.
  const datesPortal = documentsDeTipus(entrada.tipus['pagina-portal'] ?? {})
    .filter((doc) => doc.classe === 'pagina' && doc.data)
    .map((doc) => doc.data)
    .sort()

  return {
    portal,
    plataforma,
    cataleg: { versio: CATALEG.versio, familes: CATALEG.familes.length, seccions: seccions.length },
    resum: {
      seccions: seccions.length,
      amb_dades: seccions.filter((s) => s.estat === 'amb-dades').length,
      amb_pagina: seccions.filter((s) => s.estat === 'amb-pagina').length,
      // Pagina oficial que existeix pero esta en blanc: no es informacio.
      pagina_buida: seccions.filter((s) => s.estat === 'pagina-buida').length,
      // Que publica mes i com esta de mantingut el portal.
      per_tipus: perTipus,
      tipus_dominant: tipusDominant(perTipus),
      actualitzat: datesPortal.at(-1) ?? null,
      seccions_amb_data: datesPortal.length,
      seccions_antigues: datesPortal.filter((d) => d < '2019-01-01').length,
    },
    families,
  }
}

function totalDocumentsIndexats() {
  let total = 0
  for (const entrada of INDEXOS.values()) {
    for (const index of Object.values(entrada.tipus)) {
      total += documentsDeTipus(index).length
    }
  }
  return total
}

function documentsDeTipus(index) {
  return [...(index.ooff ?? []), ...(index.anuncis ?? []), ...(index.documents ?? [])]
}

function textDocument(entrada, id) {
  for (const [tipus, index] of Object.entries(entrada.tipus)) {
    const doc = documentsDeTipus(index).find((d) => d.id === id)
    if (!doc) continue
    const cami = new URL(`${index.carpeta}/${doc.fitxer}`, CARPETA_DADES)
    // Els documents sense text (PDF stub, enllac mort) son a l'index pero no
    // tenen .md: no han de fer petar les eines, han d'explicar per que.
    if (!doc.fitxer || !existsSync(cami)) return { doc, tipus, cos: '', senseText: true }
    const cru = readFileSync(cami, 'utf8')
    return { doc, tipus, cos: cru.replace(/^---\n[\s\S]*?\n---\n/, '').trim() }
  }
  throw new Error(`No existeix el document ${id} a ${entrada.municipi.nom}.`)
}

function exercicisDe(index) {
  const carpeta = new URL(`${index.carpeta}/exercicis/`, CARPETA_DADES)
  let fitxers = []
  try {
    fitxers = readdirSync(carpeta)
  } catch {
    return []
  }
  const llista = []
  for (const fitxer of fitxers.filter((f) => f.endsWith('.md'))) {
    const text = readFileSync(new URL(fitxer, carpeta), 'utf8')
    const bloc = text.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? ''
    const dades = {}
    for (const linia of bloc.split('\n')) {
      const parell = linia.match(/^([a-z_]+):\s*(.*)$/)
      if (parell) dades[parell[1]] = parell[2].replace(/^"|"$/g, '')
    }
    llista.push({
      exercici: Number(dades.exercici),
      data_publicacio: dades.data_publicacio || null,
      vigent: dades.vigent === 'true',
      resum: dades.resum || null,
      cido: dades.cido || null,
    })
  }
  return llista.sort((a, b) => b.exercici - a.exercici)
}

const server = new McpServer({ name: SERVER_NAME, version: SERVER_VERSION })

const responseFormatSchema = z.enum(['markdown', 'json']).default('markdown')

function cap(text, potTallar = true) {
  if (text.length <= MAX_TEXT) return text
  // Un JSON tallat a mitges no es pot llegir. Si el resultat es JSON, es
  // retorna sencer: qui el demana ja pot paginar amb limit i offset.
  if (!potTallar) return text
  return `${text.slice(0, MAX_TEXT)}\n\n… resultat truncat a ${MAX_TEXT} caracters.`
}

// Talla el text per pagines. Les marques `<!-- pàgina N -->` les posa la
// ingesta i conserven la numeracio de l original.
function retallaPagines(cos, inici, fi) {
  if (!inici && !fi) return cos
  const trossos = cos.split(/(?=<!-- p[àa]gina \d+ -->)/)
  const triats = trossos.filter((tros) => {
    const numero = Number(tros.match(/^<!-- p[àa]gina (\d+) -->/)?.[1])
    if (!numero) return false
    if (inici && numero < inici) return false
    if (fi && numero > fi) return false
    return true
  })
  if (triats.length === 0) return cos
  return triats.join('')
}

function textResult(text, esJson = false) {
  return { content: [{ type: 'text', text: cap(text, !esJson) }] }
}

function errorResult(error) {
  const message = error instanceof Error ? error.message : String(error)
  return { isError: true, content: [{ type: 'text', text: cap(`Error: ${message}`) }] }
}

function toolHandler(handler) {
  return async (args) => {
    try {
      return await handler(args)
    } catch (error) {
      return errorResult(error)
    }
  }
}

function normalitza(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()
}

const nombre = new Intl.NumberFormat('ca-ES')

const READ_ONLY = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
}

function filtra({ consulta, comarca, provincia }) {
  const agulla = normalitza(consulta)
  const comarcaNeta = normalitza(comarca)
  const provinciaNeta = normalitza(provincia)
  return MUNICIPIS.filter((m) => {
    if (comarcaNeta && normalitza(m.comarca) !== comarcaNeta) return false
    if (provinciaNeta && normalitza(m.provincia) !== provinciaNeta) return false
    if (!agulla) return true
    return normalitza(`${m.nom} ${m.comarca} ${m.provincia} ${m.ine}`).includes(agulla)
  })
}

function serialitza(m) {
  return {
    ine: m.ine,
    nom: m.nom,
    comarca: m.comarca,
    provincia: m.provincia,
    poblacio: m.poblacio,
    any_poblacio: m.any_poblacio,
    codi_postal: m.codi_postal,
    gentilici: m.gentilici,
    partit_judicial: m.partit_judicial,
    web: m.web,
    correu: m.correu,
    lat: m.lat,
    lon: m.lon,
  }
}

function taulaMunicipis(llista) {
  const linies = [
    '| Codi INE | Municipi | Comarca | Provincia | Poblacio |',
    '|---|---|---|---|---|',
  ]
  for (const m of llista) {
    const web = m.web ? `[${m.nom}](${m.web})` : m.nom
    linies.push(
      `| ${m.ine} | ${web} | ${m.comarca} | ${m.provincia} | ${nombre.format(m.poblacio ?? 0)} |`
    )
  }
  return linies.join('\n')
}

function fitxaMarkdown(m) {
  const linies = [
    `# ${m.nom}`,
    '',
    `- Codi INE: ${m.ine}`,
    `- Comarca: ${m.comarca}`,
    `- Provincia: ${m.provincia}`,
    `- Poblacio: ${nombre.format(m.poblacio ?? 0)} (${m.any_poblacio ?? 'any desconegut'})`,
  ]
  if (m.codi_postal) linies.push(`- Codi postal: ${m.codi_postal}`)
  if (m.partit_judicial) linies.push(`- Partit judicial: ${m.partit_judicial}`)
  if (m.gentilici) linies.push(`- Gentilici: ${m.gentilici}`)
  if (m.web) linies.push(`- Web: ${m.web}`)
  if (m.correu) linies.push(`- Correu: ${m.correu}`)
  linies.push('', '## Estat de la documentacio', '')
  linies.push('Encara no hi ha documents indexats. La ingesta no s ha executat.')
  linies.push('', `Font: ${META.nom} (${META.organisme}), ${META.llicencia}.`)
  return linies.join('\n')
}

function resolMunicipi(selector) {
  const agulla = normalitza(selector)
  const exacte = MUNICIPIS.find(
    (m) => m.ine === String(selector).trim() || normalitza(m.nom) === agulla
  )
  if (exacte) return exacte
  const coincidents = MUNICIPIS.filter((m) => normalitza(m.nom).includes(agulla))
  if (coincidents.length === 1) return coincidents[0]
  if (coincidents.length > 1) {
    const mostra = coincidents.slice(0, 10).map((m) => `${m.nom} (${m.ine})`).join(', ')
    throw new Error(
      `"${selector}" coincideix amb ${coincidents.length} municipis: ${mostra}. Passa el codi INE.`
    )
  }
  throw new Error(`No s ha trobat cap municipi que coincideixi amb "${selector}".`)
}

server.registerTool(
  'municipia_cercar',
  {
    title: 'Cercar municipis de Catalunya',
    description:
      'Cerca municipis pel nom, la comarca, la provincia o el codi INE i en retorna una llista paginada amb la poblacio i la web oficial. Nomes lectura.',
    inputSchema: {
      consulta: z.string().max(120).optional().describe('Nom, comarca, provincia o codi INE.'),
      comarca: z.string().max(80).optional().describe('Filtra per comarca exacta.'),
      provincia: z
        .string()
        .max(40)
        .optional()
        .describe('Filtra per provincia: Barcelona, Girona, Lleida o Tarragona.'),
      limit: z.number().int().min(1).max(200).default(20).describe('Maxim de resultats.'),
      offset: z.number().int().min(0).default(0).describe('Desplacament per paginar.'),
      response_format: responseFormatSchema,
    },
    annotations: READ_ONLY,
  },
  toolHandler(async (args) => {
    const tots = filtra(args)
    const pagina = tots.slice(args.offset, args.offset + args.limit)
    const seguent = args.offset + pagina.length
    const output = {
      total: tots.length,
      count: pagina.length,
      offset: args.offset,
      has_more: seguent < tots.length,
      next_offset: seguent < tots.length ? seguent : null,
      font: { id: META.id, nom: META.nom, llicencia: META.llicencia },
      municipis: pagina.map(serialitza),
    }
    if (args.response_format === 'json') {
      return textResult(JSON.stringify(output, null, 2), true)
    }
    const linies = [`# ${output.total} municipis`, '', taulaMunicipis(pagina)]
    if (output.has_more) {
      linies.push('', `Hi ha mes resultats. Torna a cridar amb offset=${output.next_offset}.`)
    }
    return textResult(linies.join('\n'))
  })
)

server.registerTool(
  'municipia_municipi',
  {
    title: 'Fitxa d un municipi',
    description:
      'Retorna la fitxa oficial completa d un municipi a partir del codi INE o del nom exacte. Nomes lectura.',
    inputSchema: {
      codi: z.string().min(1).max(120).describe('Codi INE de 5 digits o nom del municipi.'),
      response_format: responseFormatSchema,
    },
    annotations: READ_ONLY,
  },
  toolHandler(async (args) => {
    const municipi = resolMunicipi(args.codi)
    const output = {
      font: { id: META.id, nom: META.nom, llicencia: META.llicencia },
      municipi: serialitza(municipi),
    }
    if (args.response_format === 'json') {
      return textResult(JSON.stringify(output, null, 2), true)
    }
    return textResult(fitxaMarkdown(municipi))
  })
)

server.registerTool(
  'municipia_comarques',
  {
    title: 'Llistar comarques',
    description:
      'Llista les comarques de Catalunya amb el nombre de municipis i la poblacio agregada. Nomes lectura.',
    inputSchema: {
      provincia: z.string().max(40).optional().describe('Filtra per provincia.'),
      response_format: responseFormatSchema,
    },
    annotations: READ_ONLY,
  },
  toolHandler(async (args) => {
    const mapa = new Map()
    for (const m of filtra({ provincia: args.provincia })) {
      const actual = mapa.get(m.comarca) ?? { comarca: m.comarca, municipis: 0, poblacio: 0 }
      actual.municipis += 1
      actual.poblacio += m.poblacio ?? 0
      mapa.set(m.comarca, actual)
    }
    const comarques = [...mapa.values()].sort((a, b) =>
      a.comarca.localeCompare(b.comarca, 'ca')
    )
    const output = { total: comarques.length, comarques }
    if (args.response_format === 'json') {
      return textResult(JSON.stringify(output, null, 2), true)
    }
    const linies = [
      `# ${comarques.length} comarques`,
      '',
      '| Comarca | Municipis | Poblacio |',
      '|---|---|---|',
    ]
    for (const c of comarques) {
      linies.push(`| ${c.comarca} | ${c.municipis} | ${nombre.format(c.poblacio)} |`)
    }
    return textResult(linies.join('\n'))
  })
)

server.registerTool(
  'municipia_font',
  {
    title: 'Font i llicencia de les dades',
    description:
      'Retorna les metadades de la font oficial, la data de descarrega i la llicencia, per citar correctament l origen. Nomes lectura.',
    inputSchema: {
      response_format: responseFormatSchema,
    },
    annotations: READ_ONLY,
  },
  toolHandler(async (args) => {
    const output = {
      font: META,
      llicencia_documents:
        'Els documents originals pertanyen a cada ajuntament i conserven la llicencia del seu portal.',
      documents_indexats: totalDocumentsIndexats(),
      municipis_amb_documents: INDEXOS.size,
    }
    if (args.response_format === 'json') {
      return textResult(JSON.stringify(output, null, 2), true)
    }
    const linies = [
      '# Font de les dades',
      '',
      `- Nom: ${META.nom}`,
      `- Organisme: ${META.organisme}`,
      `- Dataset: ${META.id}`,
      `- URL: ${META.url}`,
      `- Llicencia: ${META.llicencia}`,
      `- Descarregat: ${META.descarregat}`,
      `- Municipis: ${META.total_municipis}`,
      `- Comarques: ${META.total_comarques}`,
      '',
      output.llicencia_documents,
      '',
      `Documents indexats: ${output.documents_indexats}.`,
    ]
    return textResult(linies.join('\n'))
  })
)

server.registerTool(
  'municipia_documents',
  {
    title: 'Documents transcrits d un municipi',
    description:
      'Llista els documents transcrits d un municipi (portal i planejament) amb l estat de cadascun: amb text, dins d un anunci, no publicat o il·legible. Les absencies tambe son registres datats. Nomes lectura.',
    inputSchema: {
      ine: z.string().min(1).describe('Codi INE de 5 digits, per exemple 08017.'),
      tipus: z.string().optional().describe('Limita a un tipus, per exemple actes-de-ple.'),
      limit: z.number().int().min(1).max(200).default(50).describe('Maxim de documents per tipus.'),
      offset: z.number().int().min(0).default(0).describe('Desplacament per paginar.'),
      response_format: responseFormatSchema,
    },
    annotations: READ_ONLY,
  },
  toolHandler(async (args) => {
    const entrada = indexMunicipi(args.ine)
    const tipus = Object.entries(entrada.tipus)
      .filter(([id]) => !args.tipus || id === args.tipus)
      .map(([id, index]) => ({
      id,
      resum: index.resum ?? {},
      total_documents: documentsDeTipus(index).length,
      offset: args.offset,
      documents: documentsDeTipus(index)
        .slice(args.offset, args.offset + args.limit)
        .map((d) => ({
        id: d.id,
        titol: d.titol ?? null,
        estat: d.estat ?? null,
        any: d.any ?? d.exercici ?? null,
        pagines: d.pagines ?? null,
        paraules: d.paraules ?? null,
        format: d.format ?? (d.pdf ? 'pdf' : null),
        finestra: d.finestra ?? null,
        url: fontDe(d),
        pdf: pdfDe(d),
        dins_de: d.dins_de ?? null,
        })),
      exercicis: exercicisDe(index),
    }))
    const output = { municipi: entrada.municipi, tipus }

    if (args.response_format === 'json') {
      return textResult(JSON.stringify(output, null, 2), true)
    }

    const linies = [`# ${entrada.municipi.nom}`, '']
    for (const t of tipus) {
      linies.push(`## ${t.id}`, '')
      const r = t.resum
      if (r.slots) {
        linies.push(
          `${r.publicades ?? 0} de ${r.slots} publicades · ${r.dins_anunci ?? 0} dins d un anunci · ${r.modificades ?? 0} nomes modificacio · ${r.no_publicades ?? 0} no publicades`,
          ''
        )
      } else if (r.amb_text !== undefined) {
        linies.push(
          `${r.total ?? 0} documents · ${r.amb_text ?? 0} amb text · ${r.pagines ?? 0} pagines${
            r.errors ? ` · ${r.errors} errors` : ''
          }`,
          ''
        )
      } else if (r.total !== undefined) {
        linies.push(`${r.total} files · ${r.columnes ?? 0} columnes`, '')
      }
      if (t.documents.length === 0) {
        linies.push('Sense documents: aquesta seccio es una taula de dades.', '')
        continue
      }
      linies.push('| Id | Titol | Estat | Pagines | Format |', '|---|---|---|---|---|')
      for (const d of t.documents) {
        const estat = d.dins_de ? `${d.estat} (${d.dins_de})` : d.estat
        linies.push(
          `| ${d.id} | ${d.titol ?? '—'} | ${estat ?? '—'} | ${d.pagines ?? '—'} | ${d.format ?? '—'} |`
        )
      }
      if (t.exercicis.length > 0) {
        linies.push('', '| Exercici | Publicat | Fitxa oficial |', '|---|---|---|')
        for (const e of t.exercicis) {
          linies.push(`| ${e.exercici} | ${e.data_publicacio ?? '—'} | ${e.cido ?? '—'} |`)
        }
      }
      linies.push('')
    }
    return textResult(linies.join('\n'))
  })
)

server.registerTool(
  'municipia_document',
  {
    title: 'Text d una ordenanca o anunci',
    description:
      'Retorna el text complet transcrit dun document, amb les marques de pagina de l original. Nomes lectura.',
    inputSchema: {
      ine: z.string().min(1).describe('Codi INE del municipi.'),
      id: z.string().min(1).describe('Identificador, per exemple OF-01 o AP-2024-abc123.'),
      pagina_inici: z.number().int().min(1).optional().describe('Primera pagina a retornar.'),
      pagina_fi: z.number().int().min(1).optional().describe('Ultima pagina a retornar.'),
      response_format: responseFormatSchema,
    },
    annotations: READ_ONLY,
  },
  toolHandler(async (args) => {
    const entrada = indexMunicipi(args.ine)
    const { doc, tipus, cos, senseText } = textDocument(entrada, args.id)
    const text = senseText ? '' : retallaPagines(cos, args.pagina_inici, args.pagina_fi)
    const avis = senseText
      ? doc.error || doc.motiu || 'El document oficial no te text llegible. Consulta el PDF original.'
      : null
    if (args.response_format === 'json') {
      return textResult(
        JSON.stringify(
          {
            municipi: entrada.municipi,
            document: {
              id: doc.id,
              tipus,
              titol: doc.titol,
              estat: doc.estat,
              exercici: doc.exercici ?? doc.any ?? null,
              pagines: doc.pagines ?? null,
              format: doc.format ?? (pdfDe(doc) ? 'pdf' : null),
              finestra: doc.finestra ?? null,
              url: fontDe(doc),
              pdf: pdfDe(doc),
              motiu: doc.motiu ?? null,
              avis,
            },
            markdown: text,
          },
          null,
          2
        ),
        true
      )
    }
    const font = fontDe(doc)
    const pdf = pdfDe(doc)
    const capcalera =
      doc.estat === 'no-publicada'
        ? `# ${doc.id} — no publicada\n\n**Avis:** ${doc.motiu}\n\n`
        : `# ${doc.id} — ${doc.titol}\n\n> ${entrada.municipi.nom} · ${doc.exercici ?? doc.any ?? 'any desconegut'} · ${doc.pagines ?? '?'} pagines${
            doc.finestra ? ` · text de les pag. ${doc.finestra}` : ''
          }${font ? ` · original: ${font}` : ''}${
            pdf && pdf !== font ? ` · pdf: ${pdf}` : ''
          }\n\n${avis ? `**Avis:** ${avis}\n\n` : ''}`
    return textResult(`${capcalera}${text}`)
  })
)

server.registerTool(
  'municipia_cerca_documents',
  {
    title: 'Cercar dins dels documents transcrits',
    description:
      'Cerca text dins dels documents ja transcrits (portal i planejament) i retorna els fragments que hi coincideixen, amb el document i la pagina. Sense `ine` recorre el corpus del portal; per buscar dins del planejament d un municipi, indica l INE. Nomes lectura.',
    inputSchema: {
      consulta: z.string().min(2).max(200).describe('Text a buscar, per exemple "bonificacio fotovoltaica".'),
      ine: z.string().optional().describe('Limita la cerca a un municipi.'),
      limit: z.number().int().min(1).max(20).default(5).describe('Maxim de fragments.'),
      response_format: responseFormatSchema,
    },
    annotations: READ_ONLY,
  },
  toolHandler(async (args) => {
    const entrades = args.ine ? [indexMunicipi(args.ine)] : [...INDEXOS.values()]
    if (entrades.length === 0) throw new Error('Encara no hi ha cap document transcrit.')
    const agulles = normalitza(args.consulta).split(/\s+/).filter(Boolean)
    if (agulles.length === 0) throw new Error('La consulta es buida.')
    const trobats = []
    // Una consulta com «ordenança» encerta en desenes de milers de blocs: el
    // recorregut sencer triga més que un timeout d'agent i només serveix per
    // ordenar. Es recullen els primers i es diu que s'ha retallat; si cal més,
    // es passa un `ine`.
    const TOPALL = 3000
    let truncat = false
    cerca: for (const entrada of entrades) {
      for (const [tipus, index] of Object.entries(entrada.tipus)) {
        // Sense municipi, el planejament queda fora: són 210.000 documents i
        // molts de centenars de pàgines, i la cerca global ha de ser ràpida.
        // Amb `ine` sí que s'hi busca, que és quan té sentit.
        if (!args.ine && tipus === 'planejament-rpuc') continue
        for (const meta of documentsDeTipus(index)) {
          if (meta.estat === 'no-publicada') continue
          const { cos } = textDocument(entrada, meta.id)
          if (!cos) continue
          for (const bloc of cos.split(/\n{2,}/)) {
            const net = normalitza(bloc)
            if (bloc.trim().length < 40) continue
            let encerts = 0
            for (const agulla of agulles) if (net.includes(agulla)) encerts += 1
            if (encerts === 0) continue
            trobats.push({
              ine: entrada.municipi.ine,
              municipi: entrada.municipi.nom,
              id: meta.id,
              titol: meta.titol,
              encerts,
              text: bloc.trim(),
            })
            if (trobats.length >= TOPALL) {
              truncat = true
              break cerca
            }
          }
        }
      }
    }
    trobats.sort((a, b) => b.encerts - a.encerts || a.text.length - b.text.length)
    const resultats = trobats.slice(0, args.limit)
    const output = {
      consulta: args.consulta,
      total: trobats.length,
      truncat,
      count: resultats.length,
      resultats,
    }
    if (args.response_format === 'json') {
      return textResult(JSON.stringify(output, null, 2), true)
    }
    if (resultats.length === 0) {
      return textResult(`Cap fragment coincideix amb "${args.consulta}".`)
    }
    const linies = [
      `# ${output.count} de ${output.total} fragments${
        truncat ? ' (recorregut retallat: indica un INE per acotar la cerca)' : ''
      }`,
      '',
    ]
    for (const r of resultats) {
      linies.push(`## ${r.id} · ${r.titol ?? 'sense titol'}`, '', `> ${r.municipi}`, '', r.text, '')
    }
    return textResult(linies.join('\n'))
  })
)

server.registerTool(
  'municipia_portal',
  {
    title: 'Arbre del portal de transparencia d un municipi',
    description:
      'Retorna les families, blocs i seccions del portal de transparencia oficial tal com les publica la plataforma, amb la URL real de cadascuna i quines tenim transcrites. Serveix per navegar el portal com ho faria una persona. Nomes lectura.',
    inputSchema: {
      ine: z.string().min(1).describe('Codi INE de 5 digits, per exemple 08017.'),
      response_format: responseFormatSchema,
    },
    annotations: READ_ONLY,
  },
  toolHandler(async (args) => {
    const entrada = indexMunicipi(args.ine)
    const portal = portalDe(entrada)
    const output = { municipi: entrada.municipi, ...portal }
    if (args.response_format === 'json') {
      return textResult(JSON.stringify(output, null, 2), true)
    }
    const linies = [
      `# ${entrada.municipi.nom} — portal de transparencia`,
      '',
      `- Portal: ${portal.portal ?? 'desconegut'}`,
      `- Plataforma: ${portal.plataforma ?? 'desconeguda'}`,
      `- ${portal.resum.amb_dades} de ${portal.resum.seccions} seccions amb documents transcrits`,
      '',
    ]
    for (const familia of portal.families) {
      linies.push(`## ${familia.nom}`, '')
      for (const bloc of familia.blocs) {
        linies.push(`### ${bloc.nom}`, '')
        for (const seccio of bloc.seccions) {
          const marca = seccio.tipus.length > 0 ? `**${seccio.tipus.join(', ')}**` : 'sense dades'
          linies.push(`- ${seccio.nom} — ${marca} — ${seccio.url}`)
        }
        linies.push('')
      }
    }
    return textResult(linies.join('\n'))
  })
)

server.registerTool(
  'municipia_taula',
  {
    title: 'Taules de dades d un municipi',
    description:
      'Retorna les taules obertes del portal: pressupost, liquidacio, plantilla, carrecs electes, endeutament, periode mitja de pagament. Filtra per exercici o per text. Nomes lectura.',
    inputSchema: {
      ine: z.string().min(1).describe('Codi INE de 5 digits, per exemple 08017.'),
      tipus: z
        .string()
        .min(1)
        .describe('Taula: pressupost-despeses, pressupost-ingressos, liquidacio-despeses, carrecs-electes, pmp...'),
      exercici: z.number().int().min(1990).max(2100).optional().describe('Any de l exercici.'),
      consulta: z.string().max(120).optional().describe('Text a buscar dins les files.'),
      limit: z.number().int().min(1).max(500).default(100).describe('Maxim de files.'),
      response_format: responseFormatSchema,
    },
    annotations: READ_ONLY,
  },
  toolHandler(async (args) => {
    const entrada = indexMunicipi(args.ine)
    const index = entrada.tipus[args.tipus]
    if (!index) {
      throw new Error(
        `Aquest municipi no te la taula "${args.tipus}". Disponibles: ${Object.keys(entrada.tipus).join(', ')}.`
      )
    }
    const taula = taulaDe(index)
    if (!taula) throw new Error(`"${args.tipus}" no es una taula: son documents.`)
    const agulla = normalitza(args.consulta)
    const files = taula.files.filter((fila) => {
      if (args.exercici !== undefined) {
        const any = fila.ANY_EXERCICI ?? fila.EXERCICI ?? fila.ANY
        if (String(any ?? '').slice(0, 4) !== String(args.exercici)) return false
      }
      if (!agulla) return true
      return normalitza(Object.values(fila).join(' ')).includes(agulla)
    })
    const output = {
      municipi: entrada.municipi,
      tipus: args.tipus,
      columnes: taula.columnes,
      total: taula.files.length,
      count: Math.min(files.length, args.limit),
      files: files.slice(0, args.limit),
    }
    if (args.response_format === 'json') {
      return textResult(JSON.stringify(output, null, 2), true)
    }
    const linies = [
      `# ${entrada.municipi.nom} — ${args.tipus}`,
      '',
      `${output.count} de ${files.length} files · ${taula.columnes.length} columnes`,
      '',
      `| ${taula.columnes.filter((c) => c !== 'CODI_PANTALLA').join(' | ')} |`,
      `|${'---|'.repeat(taula.columnes.length - 1)}`,
    ]
    for (const fila of output.files) {
      linies.push(`| ${taula.columnes.filter((c) => c !== 'CODI_PANTALLA').map((c) => fila[c] ?? '').join(' | ')} |`)
    }
    return textResult(linies.join('\n'))
  })
)

const transport = new StdioServerTransport()
await server.connect(transport)
