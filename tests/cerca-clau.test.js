import assert from 'node:assert/strict'
import test from 'node:test'
import { clauCerca } from '../scripts/lib/cerca-clau.mjs'

const base = [
  {
    id: 'a',
    titol: 'Acta del ple',
    data: '2026-01-15',
    fitxer: '/text/08001/a.md',
    ruta: 'dades/actes-de-ple/barcelona/documents/a.md',
    empremta: 'abc123def456',
    estat: 'extret',
  },
  {
    id: 'b',
    titol: 'Pressupost',
    data: '2025-12-01',
    fitxer: '/text/08001/b.md',
    ruta: 'dades/pressupost/barcelona/documents/b.md',
    empremta: '112233445566',
    estat: 'extret',
  },
]

test('la clau de la cerca és estable si els documents no canvien', () => {
  assert.equal(clauCerca(base), clauCerca(base.map((d) => ({ ...d }))))
})

test('la clau canvia quan canvia el text, el títol o la llista de documents', () => {
  const textNou = base.map((d, i) => (i === 0 ? { ...d, empremta: 'ffffffffffff' } : d))
  const titolNou = base.map((d, i) => (i === 1 ? { ...d, titol: 'Pressupost 2026' } : d))
  const senseUn = base.slice(1)
  const clau = clauCerca(base)
  assert.notEqual(clauCerca(textNou), clau, "l'empremta del text ha de canviar la clau")
  assert.notEqual(clauCerca(titolNou), clau, 'un títol diferent ha de canviar la clau')
  assert.notEqual(clauCerca(senseUn), clau, 'un document menys ha de canviar la clau')
})

test('la clau és prou curta per cabre a cerca.json', () => {
  assert.match(clauCerca(base), /^[0-9a-f]{16}$/)
})
