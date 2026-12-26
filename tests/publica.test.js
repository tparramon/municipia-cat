import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'

// El corpus en text pla és la cara per a agents: un catàleg per municipi que
// apunta als `.md` versionats a `dades/`. Es genera amb `npm run publica`; si
// encara no s'ha generat, aquests tests no diuen res (un clon net no els ha de
// fer fallar).

const ARREL = new URL('../web/public/', import.meta.url)
const REPO = new URL('../', import.meta.url)
const TEXT = new URL('text/', ARREL)

const hi_es = existsSync(new URL('index.json', TEXT))
const opcions = hi_es ? {} : { skip: 'executa `npm run publica` per generar el text' }

test('el corpus en text pla té índex de municipis', opcions, () => {
  const index = JSON.parse(readFileSync(new URL('index.json', TEXT), 'utf8'))
  assert.ok(Array.isArray(index.municipis) && index.municipis.length > 0)
  for (const m of index.municipis) {
    assert.match(m.ine, /^\d{5}$/, `${m.nom} no té codi INE`)
    assert.ok(existsSync(new URL(m.index.replace(/^\//, ''), ARREL)), `falta ${m.index}`)
  }
})

test('cada document publicat té el fitxer i la font', opcions, () => {
  const index = JSON.parse(readFileSync(new URL('index.json', TEXT), 'utf8'))
  for (const m of index.municipis) {
    const cataleg = JSON.parse(readFileSync(new URL(`${m.ine}/index.json`, TEXT), 'utf8'))
    assert.equal(cataleg.municipi.ine, m.ine)
    assert.equal(cataleg.documents.length, m.documents)
    for (const doc of cataleg.documents) {
      // El text viu a `dades/` i el serveix `/text/<ine>/<id>.md`.
      assert.match(doc.fitxer, /^\/text\//, `${doc.id} sense URL de text`)
      assert.ok(doc.ruta, `${doc.id} sense ruta al repositori`)
      const fitxer = new URL(doc.ruta, REPO)
      assert.ok(existsSync(fitxer), `falta el text de ${doc.id} (${doc.ruta})`)
      // Tota entrada ha de poder-se contrastar: o té enllaç oficial, o diu
      // dins de quin document del portal és el text, o per què no n'hi ha.
      const teFont =
        String(doc.origen ?? '').length > 0 || Boolean(doc.dins_de) || Boolean(doc.motiu)
      assert.ok(teFont, `${doc.id} sense font ni motiu`)
      const text = readFileSync(fitxer, 'utf8')
      assert.ok(text.startsWith('---\n'), `el text de ${doc.id} no porta frontmatter`)
    }
  }
})

test('els agents tenen un mapa del corpus', opcions, () => {
  const llms = readFileSync(new URL('llms.txt', ARREL), 'utf8')
  assert.ok(llms.startsWith('# MunicipIA'))
  assert.ok(llms.includes('/text/index.json'))
  assert.ok(llms.includes('/text/<ine>/llms.txt'))
  assert.ok(llms.includes('/municipi/<ine>.md'))
  assert.ok(llms.includes('/.well-known/municipia.json'))
  assert.ok(llms.includes('## Com citar'))
  assert.ok(llms.includes('portal'))
})

test('cada municipi té el seu resum per a models', opcions, () => {
  const index = JSON.parse(readFileSync(new URL('index.json', TEXT), 'utf8'))
  const mostra = index.municipis.slice(0, 20)
  for (const m of mostra) {
    const resum = readFileSync(new URL(`${m.ine}/llms.txt`, TEXT), 'utf8')
    assert.ok(resum.startsWith(`# MunicipIA — ${m.nom}`))
    assert.ok(resum.includes(`INE ${m.ine}`))
    assert.ok(resum.includes(`${m.portal}`))
    assert.ok(resum.includes(`/text/${m.ine}/index.json`))
    assert.ok(resum.includes(`/municipi/${m.ine}.md`))
    assert.ok(resum.includes('/.well-known/municipia.json'))
  }
})

test('robots.txt obre el lloc als cercadors d IA i tanca l entrenament', opcions, () => {
  const robots = readFileSync(new URL('robots.txt', ARREL), 'utf8')
  assert.match(robots, /^User-agent: \*/m)
  for (const agent of ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'ChatGPT-User']) {
    assert.ok(robots.includes(`User-agent: ${agent}`), `falta ${agent}`)
  }
  const entrenament = robots.split('entrenament de models')[1] || ''
  for (const agent of ['GPTBot', 'ClaudeBot', 'Google-Extended', 'CCBot']) {
    assert.ok(entrenament.includes(`User-agent: ${agent}`), `falta ${agent} a l entrenament`)
  }
  assert.match(entrenament, /Disallow: \//)
  assert.match(robots, /Sitemap: .*sitemap-index\.xml/)
})

test('el manifest .well-known descriu endpoints, llicència i citació', opcions, () => {
  const manifest = JSON.parse(
    readFileSync(new URL('.well-known/municipia.json', ARREL), 'utf8')
  )
  assert.equal(manifest.nom, 'MunicipIA')
  assert.equal(manifest.autenticacio, null)
  assert.equal(manifest.cors, '*')
  assert.equal(manifest.llicencia.dades, 'CC-BY-4.0')
  assert.ok(manifest.citacio.includes('MunicipIA'))
  for (const clau of ['llms', 'index_municipis', 'cataleg_municipi', 'resum_municipi', 'document', 'fitxa_markdown', 'novetats_atom']) {
    assert.match(manifest.endpoints[clau], /^https:\/\/municipia\.cat\//, clau)
  }
})
