#!/usr/bin/env node
// Converteix el recull editorial de Balenyà en registres versionats a dades/balenya.
//
// Us: node scripts/importa-recull.mjs "<ruta al recull .md>"
//
// El recull d'origen NO es copia al repositori: nomes se'n deriven els fitxers
// de dades/balenya, que son text pla revisable en un diff.

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DESTI = resolve(ARREL, 'dades/ordenances-fiscals/balenya')
const FONT_PORTAL =
  'https://seu-e.cat/ca/web/balenya/govern-obert-i-transparencia/accio-de-govern-i-normativa/normativa-plans-i-programes/ordenances-fiscals'
const REVISAT = '2026-12-11'
const MUNICIPI = { ine: '08017', nom: 'Balenyà', comarca: 'Osona', provincia: 'Barcelona' }

const entrada = process.argv[2]
if (!entrada) {
  console.error('Falta la ruta al recull .md')
  process.exit(2)
}

const text = await readFile(resolve(entrada), 'utf8')

const neteja = (valor) =>
  String(valor ?? '')
    .replace(/`/g, '')
    .replace(/\*\*/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .trim()

const clau = (camp) =>
  neteja(camp)
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '')

function frontmatter(d) {
  const l = ['---']
  l.push(`id: ${yamlEscalar(d.id)}`)
  l.push(`tipus: ${yamlEscalar(d.tipus)}`)
  l.push(`municipi: ${yamlEscalar(d.municipi)}`)
  if (d.titol) l.push(`titol: ${yamlEscalar(d.titol)}`)
  if (d.naturalesa) l.push(`naturalesa: ${yamlEscalar(d.naturalesa)}`)
  l.push(`estat: ${yamlEscalar(d.estat)}`)
  if (d.exercici) l.push(`exercici: ${d.exercici}`)
  if (d.font && Object.keys(d.font).length) {
    l.push('font:')
    for (const [k, v] of Object.entries(d.font)) l.push(`  ${k}: ${yamlEscalar(v)}`)
  }
  if (d.dins_de) l.push(`dins_de: ${yamlEscalar(d.dins_de)}`)
  if (d.pagines) l.push(`pagines: ${yamlEscalar(d.pagines)}`)
  if (d.modificacions?.length) {
    l.push('modificacions:')
    for (const m of d.modificacions) l.push(`  - ${m}`)
  }
  if (d.afecta?.length) {
    l.push('afecta:')
    for (const a of d.afecta) l.push(`  - ${a}`)
  }
  if (d.cerques?.length) {
    l.push('cerques:')
    for (const c of d.cerques) {
      l.push(`  - on: ${yamlEscalar(c.on)}`)
      l.push(`    data: ${yamlEscalar(c.data)}`)
      l.push(`    resultat: ${yamlEscalar(c.resultat)}`)
    }
  }
  if (d.motiu) l.push(`motiu: ${yamlEscalar(d.motiu)}`)
  if (d.proper_pas) l.push(`proper_pas: ${yamlEscalar(d.proper_pas)}`)
  if (d.nota && Object.keys(d.nota).length) {
    l.push('nota:')
    for (const [k, v] of Object.entries(d.nota)) if (v) l.push(`  ${k}: ${yamlEscalar(v)}`)
  }
  l.push(`revisat: ${yamlEscalar(d.revisat)}`)
  l.push('---', '')
  return l.join('\n')
}

const yamlEscalar = (valor) => {
  if (valor === null || valor === undefined) return 'null'
  if (typeof valor === 'number') return String(valor)
  const s = String(valor)
  if (s === '') return '""'
  if (/^\d+$/.test(s)) return JSON.stringify(s)
  if (/^[A-Za-z0-9._/-]+$/.test(s) && !/^(null|true|false)$/i.test(s)) return s
  return JSON.stringify(s)
}

function seccions() {
  const trobades = []
  const re = /^## (?:OF (\d+)|Anunci (A\d+)) — (.+)$/gm
  let m
  while ((m = re.exec(text)) !== null) {
    trobades.push({
      inici: m.index,
      tipus: m[1] ? 'of' : 'anunci',
      numero: m[1] ?? m[2],
      titol: neteja(m[3]),
    })
  }
  const finals = [
    ...trobades.slice(1).map((s) => s.inici),
    text.search(/^# PART 3/m),
  ]
  trobades.forEach((s, i) => {
    s.fi = finals[i] > 0 ? finals[i] : text.length
    s.cos = text.slice(s.inici, s.fi)
  })
  return trobades
}

function campsReferencia(cos) {
  const inici = cos.indexOf('| Camp | Valor |')
  if (inici === -1) return {}
  const nota = {}
  for (const fila of cos.slice(inici).split('\n')) {
    if (!fila.startsWith('|')) {
      if (Object.keys(nota).length > 0) break
      continue
    }
    const cels = fila.split('|').map((c) => c.trim())
    if (cels.length < 3) continue
    const camp = cels[1]
    if (!camp || camp === 'Camp' || /^-+$/.test(camp)) continue
    nota[clau(camp)] = neteja(cels[2])
  }
  return nota
}

function cosText(cos) {
  const m = cos.match(/^### Text íntegre[^\n]*\n+/m)
  if (!m) return ''
  return cos.slice(m.index + m[0].length).trim()
}

function modificacions(cos) {
  const tros = cos.split(/Modificacions d'aquesta ordenan[çc]a/i)[1]
  if (!tros) return []
  const taula = tros.split(/\n\n\*\*/)[0]
  const ids = [...new Set([...taula.matchAll(/\bA(\d+)\b/g)].map((m) => `A${m[1]}`))]
  return ids
}

function ordenancesAfectades(nota) {
  const valor = nota.ordenances_afectades ?? ''
  return [...new Set([...valor.matchAll(/OF\s?(\d+)/g)].map((m) => `OF-${m[1].padStart(2, '0')}`))]
}

function naturalesa(titol, nota) {
  const original = (nota.naturalesa ?? '').toLowerCase()
  if (original.includes('impost')) return 'impost'
  if (original.includes('contribucio')) return 'contribucio-especial'
  if (original.includes('prestacio')) return 'prestacio-patrimonial'
  if (original.includes('taxa')) return 'taxa'
  if (/^impost/i.test(titol)) return 'impost'
  if (/^taxa/i.test(titol)) return 'taxa'
  if (/^contribucions/i.test(titol)) return 'contribucio-especial'
  return 'altre'
}

function taulaManques() {
  const bloc = text.split(/^## Ordenances que falten$/m)[1]
  if (!bloc) return new Map()
  const taula = bloc.split(/\n### /)[0]
  const mapa = new Map()
  for (const fila of taula.split('\n')) {
    const cels = fila.split('|').map((c) => c.trim())
    if (cels.length < 4) continue
    const numero = cels[1]
    if (!/^\d+$/.test(numero)) continue
    mapa.set(Number(numero), {
      estat: neteja(cels[2]),
      observacio: neteja(cels[3]),
    })
  }
  return mapa
}

async function urlsPortal() {
  const resposta = await fetch(FONT_PORTAL, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; MunicipIA/0.1)' },
  })
  if (!resposta.ok) throw new Error(`El portal ha respost ${resposta.status}`)
  const html = await resposta.text()
  const vists = new Set()
  const enllacos = []
  for (const m of html.matchAll(
    /href='\/documents\/(\d+)\/(\d+)\/([^/']+)\/([0-9a-f-]{36})'/g
  )) {
    const url = `https://seu-e.cat/documents/${m[1]}/${m[2]}/${m[3]}/${m[4]}`
    if (vists.has(url)) continue
    vists.add(url)
    enllacos.push({
      url,
      titol: decodeURIComponent(m[3].replace(/\+/g, ' ')).trim(),
    })
  }
  return enllacos
}

const paraules = (s) =>
  s
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 3)

function comparteixToken(a, b) {
  const conjunt = new Set(paraules(a))
  return paraules(b).some((w) => conjunt.has(w))
}

// --- Principal ---

const totes = seccions()
const ofs = totes.filter((s) => s.tipus === 'of')
const anuncis = totes.filter((s) => s.tipus === 'anunci')
const manques = taulaManques()
const enllacos = await urlsPortal()

if (enllacos.length !== ofs.length) {
  throw new Error(
    `El portal ofereix ${enllacos.length} documents i el recull en te ${ofs.length}. Cal revisar el mapa.`
  )
}

const pagines = (cos) => Number((cos.match(/Pàgines:\*\*\s*(\d+)/) ?? [])[1]) || null

const fitxers = []
const indexOoff = []
const indexAnuncis = []

ofs.forEach((seccio, i) => {
  const nota = campsReferencia(seccio.cos)
  if (nota.estat) {
    nota.estat_vigencia = nota.estat
    delete nota.estat
  }
  const enllac = enllacos[i]
  if (!comparteixToken(seccio.titol, enllac.titol)) {
    throw new Error(
      `Posicio ${i + 1} dubtosa: "${seccio.titol}" no comparteix cap paraula amb "${enllac.titol}".`
    )
  }
  const id = `OF-${String(seccio.numero).padStart(2, '0')}`
  const cos = cosText(seccio.cos)
  if (!cos) throw new Error(`${id} no te text extret.`)
  const exercici = Number((nota.any_del_text_transcrit ?? '').match(/\d{4}/)?.[0]) || null
  const dades = {
    id,
    tipus: 'ordenanca-fiscal',
    municipi: MUNICIPI.ine,
    titol: seccio.titol,
    naturalesa: naturalesa(seccio.titol, nota),
    estat: 'publicada',
    exercici,
    font: {
      url: enllac.url,
      fitxer: nota.document ?? null,
      sha256: null,
      pagines: pagines(seccio.cos),
      extraccio: 'text-natiu',
    },
    modificacions: modificacions(seccio.cos),
    nota,
    revisat: REVISAT,
  }
  fitxers.push({
    ruta: `ooff/${id}.md`,
    contingut: `${frontmatter(dades)}# ${id} — ${seccio.titol}\n\n${cos}\n`,
  })
  indexOoff.push({
    id,
    titol: seccio.titol,
    naturalesa: dades.naturalesa,
    estat: 'publicada',
    exercici,
    pagines: dades.font.pagines,
    url: enllac.url,
    fitxer: `ooff/${id}.md`,
    modificacions: dades.modificacions,
  })
})

anuncis.forEach((seccio) => {
  const nota = campsReferencia(seccio.cos)
  if (nota.estat) {
    nota.estat_vigencia = nota.estat
    delete nota.estat
  }
  const id = seccio.numero
  const cos = cosText(seccio.cos)
  if (!cos) throw new Error(`${id} no te text extret.`)
  const exercici = Number((nota.exercici ?? '').match(/\d{4}/)?.[0]) || null
  const dades = {
    id,
    tipus: 'anunci-modificacio',
    municipi: MUNICIPI.ine,
    titol: seccio.titol,
    estat: 'publicada',
    exercici,
    font: {
      fitxer: nota.document ?? null,
      pagines: pagines(seccio.cos),
      extraccio: 'text-natiu',
    },
    afecta: ordenancesAfectades(nota),
    nota,
    revisat: REVISAT,
  }
  fitxers.push({
    ruta: `anuncis/${id}.md`,
    contingut: `${frontmatter(dades)}# ${id} — ${seccio.titol}\n\n${cos}\n`,
  })
  indexAnuncis.push({
    id,
    titol: seccio.titol,
    exercici,
    pagines: dades.font.pagines,
    fitxer: `anuncis/${id}.md`,
    afecta: dades.afecta,
  })
})

const MAX_OF = 37
for (let n = 1; n <= MAX_OF; n += 1) {
  const id = `OF-${String(n).padStart(2, '0')}`
  if (indexOoff.some((o) => o.id === id)) continue
  const manca = manques.get(n)
  if (!manca) throw new Error(`Falta la posicio ${id} i el recull no en diu res.`)
  const referencia = manca.observacio.match(/\((A\d+)(?:,\s*pàg\.\s*([\d-]+))?\)/)
  const teText = /text disponible/i.test(manca.estat)
  const estat = teText ? 'dins-anunci' : referencia ? 'modificada' : 'no-publicada'
  const dades =
    estat === 'dins-anunci'
      ? {
          id,
          tipus: 'ordenanca-fiscal',
          municipi: MUNICIPI.ine,
          estat,
          dins_de: referencia[1],
          pagines: referencia[2] ?? null,
          motiu: manca.observacio,
          nota: { estat_vigencia: manca.estat },
          revisat: REVISAT,
        }
      : estat === 'modificada'
        ? {
            id,
            tipus: 'ordenanca-fiscal',
            municipi: MUNICIPI.ine,
            estat,
            dins_de: referencia[1],
            motiu: manca.observacio,
            nota: { estat_vigencia: manca.estat },
            revisat: REVISAT,
          }
        : {
            id,
            tipus: 'ordenanca-fiscal',
            municipi: MUNICIPI.ine,
            estat,
            motiu: manca.observacio,
            cerques: [
              { on: FONT_PORTAL, data: REVISAT, resultat: 'absent' },
              { on: `recull de ${totes.length} documents`, data: REVISAT, resultat: 'absent' },
            ],
            proper_pas: "Demanar-la a l'Ajuntament de Balenyà",
            nota: { estat_vigencia: manca.estat },
            revisat: REVISAT,
          }
  const titol =
    estat === 'dins-anunci'
      ? `# ${id} — dins de l'anunci ${referencia[1]}${referencia[2] ? ` (pàg. ${referencia[2]})` : ''}`
      : estat === 'modificada'
        ? `# ${id} — només la modificació de l'anunci ${referencia[1]}`
        : `# ${id} — no publicada`
  fitxers.push({
    ruta: `ooff/${id}.md`,
    contingut: `${frontmatter(dades)}${titol}\n\n${manca.observacio}\n`,
  })
  indexOoff.push({
    id,
    titol: null,
    naturalesa: null,
    estat: dades.estat,
    exercici: null,
    pagines: null,
    url: null,
    fitxer: `ooff/${id}.md`,
    dins_de: dades.dins_de ?? null,
    motiu: manca.observacio,
  })
}

indexOoff.sort((a, b) => a.id.localeCompare(b.id))

const resum = {
  slots: indexOoff.length,
  publicades: indexOoff.filter((o) => o.estat === 'publicada').length,
  dins_anunci: indexOoff.filter((o) => o.estat === 'dins-anunci').length,
  modificades: indexOoff.filter((o) => o.estat === 'modificada').length,
  no_publicades: indexOoff.filter((o) => o.estat === 'no-publicada').length,
  anuncis: indexAnuncis.length,
  pagines: [...indexOoff, ...indexAnuncis].reduce((s, d) => s + (d.pagines ?? 0), 0),
}

if (resum.slots !== MAX_OF) {
  throw new Error(`Han de ser ${MAX_OF} posicions, no ${resum.slots}.`)
}

const index = {
  municipi: MUNICIPI,
  font: {
    portal: FONT_PORTAL,
    plataforma: 'seu-e',
    recull: entrada.split('/').pop(),
    extraccio: 'text-natiu',
  },
  revisat: REVISAT,
  resum,
  ooff: indexOoff,
  anuncis: indexAnuncis,
}

const municipiYaml = [
  '---',
  `ine: ${yamlEscalar(MUNICIPI.ine)}`,
  `nom: ${yamlEscalar(MUNICIPI.nom)}`,
  `comarca: ${yamlEscalar(MUNICIPI.comarca)}`,
  `provincia: ${yamlEscalar(MUNICIPI.provincia)}`,
  `portal: ${yamlEscalar(FONT_PORTAL)}`,
  `plataforma: ${yamlEscalar('seu-e')}`,
  `recull: ${yamlEscalar(entrada.split('/').pop())}`,
  `revisat: ${yamlEscalar(REVISAT)}`,
  '---',
  '',
].join('\n')

for (const { ruta, contingut } of fitxers) {
  const desti = resolve(DESTI, ruta)
  await mkdir(dirname(desti), { recursive: true })
  await writeFile(desti, contingut, 'utf8')
}

await mkdir(DESTI, { recursive: true })
await writeFile(resolve(DESTI, '_municipi.yaml'), municipiYaml, 'utf8')
await writeFile(resolve(DESTI, '_index.json'), `${JSON.stringify(index, null, 2)}\n`, 'utf8')

console.log(
  `Balenyà: ${resum.slots} posicions (${resum.publicades} publicades, ${resum.dins_anunci} dins d'anunci, ${resum.no_publicades} no publicades), ${resum.anuncis} anuncis, ${resum.pagines} pàgines.`
)
