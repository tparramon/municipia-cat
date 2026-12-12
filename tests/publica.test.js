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
  assert.ok(llms.includes('portal'))
})
