#!/usr/bin/env node
/**
 * Servidor MCP del directori de municipis de Catalunya.
 *
 * - Transport stdio: el client l'inicia i el para.
 * - Nomes lectura: exposa dades publiques, no escriu res.
 * - La font i la llicencia viatgen amb cada resposta perque l'agent pugui citar.
 */
import { readFileSync } from 'node:fs'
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

const transport = new StdioServerTransport()
await server.connect(transport)
