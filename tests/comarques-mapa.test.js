import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { COMARQUES_MAPA } from '../web/src/lib/comarques-mapa.js'

const municipis = JSON.parse(readFileSync(new URL('../dades/municipis.json', import.meta.url), 'utf8'))

test('hi ha una silueta per a cada comarca del directori', () => {
  const delDirectori = [...new Set(municipis.municipis.map((m) => m.comarca))].sort((a, b) =>
    a.localeCompare(b, 'ca'),
  )
  const delMapa = Object.keys(COMARQUES_MAPA).sort((a, b) => a.localeCompare(b, 'ca'))
  assert.deepEqual(delMapa, delDirectori)
})

test('cada camí és dins del quadrat del mapa i tanca', () => {
  for (const [nom, cami] of Object.entries(COMARQUES_MAPA)) {
    assert.match(
      cami,
      /^(M\d+,\d+(L\d+,\d+)+Z)+$/,
      `${nom} no és un camí de punts enters tancat`,
    )
    for (const [, x, y] of cami.matchAll(/(\d+),(\d+)/g)) {
      assert.ok(Number(x) >= 0 && Number(x) <= 1000, `${nom}: x=${x} fora del mapa`)
      assert.ok(Number(y) >= 0 && Number(y) <= 1000, `${nom}: y=${y} fora del mapa`)
    }
  }
})
