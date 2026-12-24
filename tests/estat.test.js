import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import {
  PERIODICITATS_VALIDES,
  dataPlausible,
  estatFrescor,
  franjaPoblacio,
  minimLegalPlens,
  normalitzaOrgan,
  resumDimensions,
} from '../web/src/lib/estat.js'

const cataleg = JSON.parse(
  readFileSync(new URL('../cataleg/transparencia.json', import.meta.url), 'utf8')
)

test('les 135 seccions del catàleg tenen una periodicitat vàlida', () => {
  const seccions = cataleg.familes.flatMap((f) => f.blocs.flatMap((b) => b.seccions))
  assert.equal(seccions.length, 135)
  for (const seccio of seccions) {
    assert.ok(PERIODICITATS_VALIDES.includes(seccio.periodicitat), seccio.id)
  }
})

test('les dates de document han de ser ISO, plausibles i no futures', () => {
  assert.equal(dataPlausible('2026-11-02', { avui: '2026-12-24' }), '2026-11-02')
  assert.equal(dataPlausible('2026', { avui: '2026-12-24' }), null)
  assert.equal(dataPlausible('2026-02-30', { avui: '2026-12-24' }), null)
  assert.equal(dataPlausible('2027-01-01', { avui: '2026-12-24' }), null)
  assert.equal(dataPlausible('2026-12-20', { avui: '2026-12-24', max: '2026-12-19' }), null)
  assert.equal(dataPlausible('1985-01-01', { avui: '2026-12-24' }), null)
})

test('la frescor compara la data amb el període de la secció', () => {
  const base = { revisat: '2026-12-19', avui: '2026-12-24' }
  assert.equal(estatFrescor({ ...base, ultim: '2026-11-02', periodicitat: 'anual' }), 'al-dia')
  assert.equal(estatFrescor({ ...base, ultim: '2025-06-01', periodicitat: 'anual' }), 'endarrerit')
  assert.equal(estatFrescor({ ...base, ultim: '2021-06-01', periodicitat: 'anual' }), 'aturat')
  assert.equal(estatFrescor({ ...base, ultim: null, periodicitat: 'anual' }), 'sense-data')
  // Una data posterior a la revisió no compta com a actualitat.
  assert.equal(estatFrescor({ ...base, ultim: '2026-12-20', periodicitat: 'anual' }), 'sense-data')
})

test('el mínim legal de plens surt de l article 46.2.a LBRL', () => {
  assert.equal(minimLegalPlens(167), 4)
  assert.equal(minimLegalPlens(5000), 4)
  assert.equal(minimLegalPlens(5001), 6)
  assert.equal(minimLegalPlens(20000), 6)
  assert.equal(minimLegalPlens(20001), 12)
  assert.equal(minimLegalPlens(1700000), 12)
})

test('els òrgans de les sessions es normalitzen amb els valors reals', () => {
  assert.equal(normalitzaOrgan('Ple'), 'ple')
  assert.equal(normalitzaOrgan('PLE'), 'ple')
  assert.equal(normalitzaOrgan('Ajuntament Ple'), 'ple')
  assert.equal(normalitzaOrgan('Ple 5/2021'), 'ple')
  assert.equal(normalitzaOrgan('Ple de la Corporació'), 'ple')
  assert.equal(normalitzaOrgan('Junta de Govern Local'), 'junta-govern')
  assert.equal(normalitzaOrgan('Comissió de Comptes'), 'comissio')
  assert.equal(normalitzaOrgan('Comisio especial de Comptes'), 'comissio')
  assert.equal(normalitzaOrgan('Ordre del dia juny 2021'), 'altre')
  assert.equal(normalitzaOrgan(null), 'altre')
})

test('les franges de població no es barregen', () => {
  assert.equal(franjaPoblacio(167).id, 'lt-500')
  assert.equal(franjaPoblacio(1500).id, '500-2k')
  assert.equal(franjaPoblacio(4000).id, '2k-5k')
  assert.equal(franjaPoblacio(12000).id, '5k-20k')
  assert.equal(franjaPoblacio(40000).id, '20k-50k')
  assert.equal(franjaPoblacio(120000).id, 'gt-50k')
  assert.equal(franjaPoblacio(null), null)
})

test('resumDimensions retorna les quatre xifres del llistat', () => {
  const estat = {
    ajuntament: {
      cobertura: { total: 135, amb_text: 30 },
      frescor: { resum: { al_dia: 2, endarrerit: 2, aturat: 1, sense_data: 130 } },
    },
    municipia: {
      lectura: { enllacats: 1032, unics: 1020, extret: 577 },
      fonts: {
        llista: [
          { tipus: 'portal-aoc', documents: 30 },
          { tipus: 'bop', documents: 12 },
          { tipus: 'dataset-aoc', documents: 0 },
        ],
      },
    },
  }
  assert.deepEqual(resumDimensions(estat), { cob: 22, fres: 2, lect: 57, fonts: 2 })
})
