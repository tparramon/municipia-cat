import assert from 'node:assert/strict'
import { test } from 'node:test'
import { carregaCataleg } from '../scripts/lib/ooff-classifica.mjs'

const NATURESES = new Set(['impost', 'taxa', 'preu-public', 'contribucio', 'general'])
const FAMILIES = new Set([
  'impostos',
  'residus-i-aigua',
  'via-publica',
  'activitats-i-territori',
  'serveis-a-les-persones',
  'serveis-generals',
  'preus-publics',
  'contribucions',
  'general',
])

test('el cataleg canonic te versio i prou entrades', () => {
  const cataleg = carregaCataleg()
  assert.ok(Number.isInteger(cataleg.versio) && cataleg.versio >= 1)
  assert.ok(cataleg.entrades.length >= 35, `només ${cataleg.entrades.length} entrades`)
})

test('els codis son unics i els camps obligatoris hi son', () => {
  const vists = new Set()
  for (const e of carregaCataleg().entrades) {
    assert.match(e.codi, /^[A-Z0-9-]+$/, `codi invàlid: ${e.codi}`)
    assert.equal(vists.has(e.codi), false, `codi duplicat: ${e.codi}`)
    vists.add(e.codi)
    assert.ok(e.nom && e.nom.length > 3, `${e.codi}: nom`)
    assert.ok(NATURESES.has(e.naturalesa), `${e.codi}: naturalesa ${e.naturalesa}`)
    assert.ok(FAMILIES.has(e.familia), `${e.codi}: familia ${e.familia}`)
    assert.ok(e.base_legal && e.base_legal.length > 3, `${e.codi}: base_legal`)
    assert.ok(Number.isInteger(e.ordre), `${e.codi}: ordre`)
    assert.ok(Array.isArray(e.alias) && e.alias.length > 0, `${e.codi}: alias`)
  }
})

test('totes les expressions regulars del cataleg compilen', () => {
  for (const e of carregaCataleg().entrades) {
    for (const patro of [...(e.alias ?? []), ...(e.exclou ?? [])]) {
      assert.doesNotThrow(() => new RegExp(patro, 'i'), `${e.codi}: ${patro}`)
    }
  }
})

test('els codis generics nomes son de taxa o preu public', () => {
  for (const e of carregaCataleg().entrades.filter((x) => x.generic)) {
    assert.ok(['taxa', 'preu-public'].includes(e.naturalesa), e.codi)
  }
})
