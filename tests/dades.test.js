import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { cercaMunicipis, formataDecimal, formataNombre, normalitza } from '../web/src/lib/dades.js'

const directori = JSON.parse(
  readFileSync(new URL('../dades/municipis.json', import.meta.url), 'utf8')
)

test('el directori te els 947 municipis de Catalunya', () => {
  assert.equal(directori.municipis.length, 947)
  assert.equal(directori.meta.total_municipis, 947)
})

test('els codis INE son unics i tenen 5 digits', () => {
  const vists = new Set()
  for (const municipi of directori.municipis) {
    assert.match(municipi.ine, /^\d{5}$/, municipi.nom)
    assert.equal(vists.has(municipi.ine), false, `codi duplicat ${municipi.ine}`)
    vists.add(municipi.ine)
  }
})

test('cada municipi te comarca, provincia i web oficial', () => {
  for (const municipi of directori.municipis) {
    assert.ok(municipi.nom, 'falta el nom')
    assert.ok(municipi.comarca, `${municipi.nom} sense comarca`)
    assert.ok(municipi.provincia, `${municipi.nom} sense provincia`)
    assert.match(municipi.web, /^https?:\/\//, `${municipi.nom} sense web`)
  }
})

test('la poblacio total es plausible', () => {
  const total = directori.municipis.reduce((suma, m) => suma + (m.poblacio ?? 0), 0)
  assert.ok(total > 7_000_000 && total < 9_000_000, `poblacio total ${total}`)
})

test('les comarques coincideixen amb les dels municipis', () => {
  const delDirectori = new Set(directori.municipis.map((m) => m.comarca))
  assert.deepEqual([...delDirectori].sort(), [...directori.comarques].sort())
})

test('normalitza treu accents i majuscules', () => {
  assert.equal(normalitza('  Gironès '), 'girones')
  assert.equal(normalitza('Lleida'), 'lleida')
})

test('cercaMunicipis troba un municipi pel nom', () => {
  const resultats = cercaMunicipis(directori.municipis, { consulta: 'tiana' })
  assert.equal(resultats.length, 1)
  assert.equal(resultats[0].nom, 'Tiana')
})

test('cercaMunicipis ignora accents', () => {
  const ambAccent = cercaMunicipis(directori.municipis, { consulta: 'gironès' })
  const senseAccent = cercaMunicipis(directori.municipis, { consulta: 'girones' })
  assert.equal(ambAccent.length, senseAccent.length)
  assert.ok(ambAccent.length > 0)
})

test('cercaMunicipis filtra per comarca exacta', () => {
  const resultats = cercaMunicipis(directori.municipis, { comarca: 'Maresme' })
  assert.ok(resultats.length > 20)
  assert.ok(resultats.every((m) => m.comarca === 'Maresme'))
})

test('formataNombre fa servir el format catala', () => {
  assert.equal(formataNombre(1731649), '1.731.649')
  assert.equal(formataNombre(null), '—')
})

test('les mitjanes es mostren amb coma decimal', () => {
  assert.equal(formataDecimal(96.3), '96,3')
  assert.equal(formataDecimal(19), '19')
  assert.equal(formataDecimal(null), '—')
})
