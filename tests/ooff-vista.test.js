import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { test } from 'node:test'
import { carregaCataleg } from '../scripts/lib/ooff-classifica.mjs'
import {
  codisPublicats,
  construeixMatriu,
  construeixVistaOoff,
} from '../scripts/lib/ooff-vista.mjs'

const cataleg = carregaCataleg()

test('la vista ordena per codi, marca estats i ignora els genèrics si hi ha específic', () => {
  const docs = [
    {
      id: 'OF-01',
      titol: 'IBI',
      estat: 'publicada',
      ruta: 'dades/x.md',
      any: 2025,
      classificacio: { codis: ['IBI'] },
    },
    {
      id: 'd2',
      titol: 'Modificació IVTM',
      estat: 'modificada',
      classificacio: { codis: ['IVTM'] },
    },
    {
      id: 'd3',
      titol: 'Aigua',
      estat: 'dins-anunci',
      classificacio: { codis: ['TX-AIGUA'] },
    },
    {
      id: 'd4',
      titol: 'Residus',
      estat: 'no-publicada',
      classificacio: { codis: ['TX-RESIDUS'] },
    },
    {
      id: 'd5',
      titol: 'Genèrica',
      estat: 'extret',
      ruta: 'dades/g.md',
      classificacio: { codis: ['TX-GENERAL'] },
    },
    {
      id: 'd6',
      titol: 'IBI i genèrica',
      estat: 'extret',
      ruta: 'dades/i.md',
      classificacio: { codis: ['IBI', 'TX-GENERAL'] },
    },
  ]
  const vista = construeixVistaOoff(docs, cataleg)
  const perCodi = new Map(vista.entrades.map((e) => [e.codi, e]))
  assert.equal(perCodi.get('IBI').estat, 'publicada')
  assert.equal(perCodi.get('IBI').n, 2)
  assert.equal(perCodi.get('IVTM').estat, 'nomes-modificacio')
  assert.equal(perCodi.get('TX-AIGUA').estat, 'dins-anunci')
  assert.equal(perCodi.get('TX-RESIDUS').estat, 'no-publicada')
  assert.equal(perCodi.get('TX-GENERAL').estat, 'publicada')
  // El document d6 te IBI específic: no ha de comptar també com a genèric.
  assert.equal(perCodi.get('TX-GENERAL').n, 1)
  assert.deepEqual(codisPublicats(vista, cataleg), ['IBI', 'TX-AIGUA'])
  const matriu = construeixMatriu({ '00001': vista }, cataleg)
  assert.deepEqual(
    matriu.municipis['00001'],
    [matriu.codis.indexOf('IBI'), matriu.codis.indexOf('TX-AIGUA')]
  )
})

test('contingut v2 decideix l\'estat, els números locals i la matriu', () => {
  const docs = [
    {
      id: 'b1',
      titol: 'IBI text',
      estat: 'extret',
      classificacio: { codis: ['IBI'], contingut: 'base', numeros: { IBI: ['1'] } },
    },
    {
      id: 'b2',
      titol: 'IBI modificació',
      estat: 'extret',
      classificacio: { codis: ['IBI'], contingut: 'annex', numeros: { IBI: ['1'] } },
    },
    {
      id: 'b3',
      titol: 'Anunci IVTM',
      estat: 'extret',
      classificacio: { codis: ['IVTM'], contingut: 'anunci', numeros: { IVTM: ['4'] } },
    },
    {
      id: 'b4',
      titol: 'Resum anual',
      estat: 'extret',
      classificacio: { codis: ['IBI'], contingut: 'resum' },
    },
    {
      id: 'b5',
      titol: 'Ordenança de soroll',
      estat: 'extret',
      classificacio: { codis: ['IBI'], contingut: 'fora' },
    },
    {
      id: 'b6',
      titol: 'Aigua dins anunci',
      estat: 'extret',
      classificacio: { codis: ['TX-AIGUA'], contingut: 'annex' },
    },
  ]
  const vista = construeixVistaOoff(docs, cataleg)
  const perCodi = new Map(vista.entrades.map((e) => [e.codi, e]))
  assert.equal(perCodi.get('IBI').estat, 'publicada')
  assert.equal(perCodi.get('IBI').n, 2)
  assert.deepEqual(perCodi.get('IBI').numeros, ['1'])
  assert.equal(perCodi.get('IVTM').estat, 'referenciada')
  assert.deepEqual(perCodi.get('IVTM').numeros, ['4'])
  assert.equal(perCodi.get('TX-AIGUA').estat, 'dins-anunci')
  assert.equal(vista.resum.referenciades, 1)
  assert.deepEqual(codisPublicats(vista, cataleg), ['IBI', 'TX-AIGUA'])
  const matriu = construeixMatriu({ '00001': vista }, cataleg)
  assert.deepEqual(
    matriu.municipis['00001'],
    [matriu.codis.indexOf('IBI'), matriu.codis.indexOf('TX-AIGUA')]
  )
})

test('el registre original de Balenyà conserva les 37 posicions', () => {
  const index = JSON.parse(
    readFileSync(
      new URL('../dades/ordenances-fiscals/balenya/_index.json', import.meta.url),
      'utf8'
    )
  )
  const docs = [...index.ooff, ...(index.anuncis ?? [])].map((d) => ({
    ...d,
    any: d.exercici ?? null,
  }))
  const vista = construeixVistaOoff(docs, cataleg)
  assert.equal(vista.registre.length, 37)
  assert.deepEqual(
    vista.registre.map((s) => s.id),
    Array.from({ length: 37 }, (_, i) => `OF-${String(i + 1).padStart(2, '0')}`)
  )
  assert.equal(vista.registre.filter((s) => s.estat === 'publicada').length, 30)
  assert.equal(vista.registre.filter((s) => s.estat === 'dins-anunci').length, 1)
  assert.equal(vista.registre.find((s) => s.id === 'OF-14').estat, 'modificada')
  const codis = new Set(vista.entrades.map((e) => e.codi))
  for (const esperat of ['IBI', 'IAE', 'IVTM', 'IIVTNU', 'ICIO', 'CE', 'TX-AIGUA']) {
    assert.ok(codis.has(esperat), `falta ${esperat}`)
  }
})

test('la matriu generada és compacta si hi és', () => {
  const cami = new URL('../web/public/dades/ooff-matriu.json', import.meta.url)
  if (!existsSync(cami)) return
  assert.ok(statSync(cami).size < 500_000, 'la matriu ha de ser petita')
  const m = JSON.parse(readFileSync(cami, 'utf8'))
  assert.ok(Array.isArray(m.codis) && m.codis.length >= 30)
  assert.ok(Object.keys(m.municipis).length > 0)
  for (const [ine, indices] of Object.entries(m.municipis)) {
    assert.match(ine, /^\d{5}$/)
    for (const i of indices) assert.ok(Number.isInteger(i) && i >= 0 && i < m.codis.length)
  }
})
