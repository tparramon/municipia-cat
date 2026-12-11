#!/usr/bin/env node
/**
 * Servidor MCP del directori de municipis de Catalunya.
 *
 * - Transport stdio: el client l'inicia i el para.
 * - Nomes lectura: exposa dades publiques, no escriu res.
 * - La font i la llicencia viatgen amb cada resposta perque l'agent pugui citar.
 */
import { readdirSync, readFileSync } from 'node:fs'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'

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

function documentsDeTipus(index) {
  return [...(index.ooff ?? []), ...(index.anuncis ?? []), ...(index.documents ?? [])]
}

function textDocument(entrada, id) {
  for (const [tipus, index] of Object.entries(entrada.tipus)) {
    const doc = documentsDeTipus(index).find((d) => d.id === id)
    if (!doc) continue
    const cru = readFileSync(new URL(`${index.carpeta}/${doc.fitxer}`, CARPETA_DADES), 'utf8')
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

function cap(text) {
  if (text.length <= MAX_TEXT) return text
  return `${text.slice(0, MAX_TEXT)}\n\n… resultat truncat a ${MAX_TEXT} caracters.`
}

function textResult(text) {
  return { content: [{ type: 'text', text: cap(text) }] }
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
      return textResult(JSON.stringify(output, null, 2))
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
      return textResult(JSON.stringify(output, null, 2))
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
      return textResult(JSON.stringify(output, null, 2))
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
      documents_indexats: 0,
    }
    if (args.response_format === 'json') {
      return textResult(JSON.stringify(output, null, 2))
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
      'Llista les ordenances fiscals d un municipi amb el seu estat: publicada, dins dun anunci o no publicada. Les absencies tambe son registres datats. Nomes lectura.',
    inputSchema: {
      ine: z.string().min(1).describe('Codi INE de 5 digits, per exemple 08017.'),
      response_format: responseFormatSchema,
    },
    annotations: READ_ONLY,
  },
  toolHandler(async (args) => {
    const entrada = indexMunicipi(args.ine)
    const tipus = Object.entries(entrada.tipus).map(([id, index]) => ({
      id,
      resum: index.resum ?? {},
      documents: documentsDeTipus(index).map((d) => ({
        id: d.id,
        titol: d.titol ?? null,
        estat: d.estat ?? null,
        any: d.any ?? d.exercici ?? null,
        pagines: d.pagines ?? null,
        url: d.url ?? null,
        dins_de: d.dins_de ?? null,
      })),
      exercicis: exercicisDe(index),
    }))
    const output = { municipi: entrada.municipi, tipus }

    if (args.response_format === 'json') {
      return textResult(JSON.stringify(output, null, 2))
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
      } else if (r.documents) {
        linies.push(`${r.documents} documents · ${r.pagines ?? 0} pagines`, '')
      }
      linies.push('| Id | Titol | Estat | Pagines |', '|---|---|---|---|')
      for (const d of t.documents) {
        const estat = d.dins_de ? `${d.estat} (${d.dins_de})` : d.estat
        linies.push(`| ${d.id} | ${d.titol ?? '—'} | ${estat ?? '—'} | ${d.pagines ?? '—'} |`)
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
      id: z.string().min(1).describe('Identificador, per exemple OF-01 o A7.'),
      response_format: responseFormatSchema,
    },
    annotations: READ_ONLY,
  },
  toolHandler(async (args) => {
    const entrada = indexMunicipi(args.ine)
    const { doc, tipus, cos } = textDocument(entrada, args.id)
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
              pagines: doc.pagines,
              url: doc.url ?? null,
              motiu: doc.motiu ?? null,
            },
            markdown: cos,
          },
          null,
          2
        )
      )
    }
    const capcalera =
      doc.estat === 'no-publicada'
        ? `# ${doc.id} — no publicada\n\n**Avis:** ${doc.motiu}\n\n`
        : `# ${doc.id} — ${doc.titol}\n\n> ${entrada.municipi.nom} · ${doc.exercici ?? doc.any ?? 'any desconegut'} · ${doc.pagines ?? '?'} pagines${
            doc.url ? ` · original: ${doc.url}` : ''
          }\n\n`
    return textResult(`${capcalera}${cos}`)
  })
)

server.registerTool(
  'municipia_cerca_documents',
  {
    title: 'Cercar dins dels documents transcrits',
    description:
      'Cerca text dins de les ordenances i anuncis ja transcrits i retorna els fragments que hi coincideixen, amb el document i la pagina. Nomes lectura.',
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
    for (const entrada of entrades) {
      for (const index of Object.values(entrada.tipus)) {
        for (const meta of documentsDeTipus(index)) {
          if (meta.estat === 'no-publicada') continue
          const { cos } = textDocument(entrada, meta.id)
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
          }
        }
      }
    }
    trobats.sort((a, b) => b.encerts - a.encerts || a.text.length - b.text.length)
    const resultats = trobats.slice(0, args.limit)
    const output = { consulta: args.consulta, total: trobats.length, count: resultats.length, resultats }
    if (args.response_format === 'json') {
      return textResult(JSON.stringify(output, null, 2))
    }
    if (resultats.length === 0) {
      return textResult(`Cap fragment coincideix amb "${args.consulta}".`)
    }
    const linies = [`# ${output.count} de ${output.total} fragments`, '']
    for (const r of resultats) {
      linies.push(`## ${r.id} · ${r.titol ?? 'sense titol'}`, '', `> ${r.municipi}`, '', r.text, '')
    }
    return textResult(linies.join('\n'))
  })
)

const transport = new StdioServerTransport()
await server.connect(transport)
