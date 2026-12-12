import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { cerca } from '../web/src/lib/cerca.js'

// L'índex de cerca es genera amb `npm run cerca` després de `npm run publica`.
// Si encara no s'ha generat, aquests tests no diuen res.

const ARREL = new URL('../web/public/', import.meta.url)
const TEXT = new URL('text/', ARREL)
const hi_es = existsSync(new URL('cerca.json', TEXT))
const opcions = hi_es ? {} : { skip: 'executa `npm run publica && npm run cerca`' }

test('cada municipi publicat té índex de cerca', opcions, () => {
  const index = JSON.parse(readFileSync(new URL('cerca.json', TEXT), 'utf8'))
  assert.ok(index.municipis.length > 0)
  for (const municipi of index.municipis) {
    const fitxer = new URL(`.${municipi.index}`, new URL('../', ARREL))
    assert.ok(existsSync(new URL(`.${municipi.index}`, ARREL)), `falta ${municipi.index}`)
    const cercaIndex = JSON.parse(readFileSync(new URL(`${municipi.ine}/cerca.json`, TEXT), 'utf8'))
    assert.equal(cercaIndex.ine, municipi.ine)
    assert.ok(Object.keys(cercaIndex.termes).length > 1000, `${municipi.nom} té molt pocs termes`)
    for (const doc of cercaIndex.documents) {
      assert.ok(doc.fitxer?.startsWith('/text/'), `${doc.id} sense fitxer de text`)
    }
    assert.equal(fitxer.pathname.endsWith('cerca.json'), true)
  }
})

test('la cerca troba una paraula que hi és i no una que no', opcions, () => {
  const index = JSON.parse(readFileSync(new URL('08017/cerca.json', TEXT), 'utf8'))
  const trobats = cerca(index, 'pressupost')
  assert.ok(trobats.length > 5, `pressupost hauria de sortir en més documents (${trobats.length})`)
  for (const doc of trobats) {
    assert.ok(doc.titol, 'cada resultat ha de tenir títol')
  }
  assert.equal(cerca(index, 'zzzqwxv').length, 0)
})

test('la cerca accepta arrels i accents indistintament', opcions, () => {
  const index = JSON.parse(readFileSync(new URL('08017/cerca.json', TEXT), 'utf8'))
  const ambAccent = cerca(index, 'bonificació')
  const senseAccent = cerca(index, 'bonificacio')
  assert.equal(ambAccent.length, senseAccent.length)
  assert.ok(cerca(index, 'bonific').length >= ambAccent.length)
})
