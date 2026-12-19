import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import {
  analitzaTitol,
  carregaCataleg,
  classifica,
  normalitza,
} from '../scripts/lib/ooff-classifica.mjs'

const cataleg = carregaCataleg()
const GENERICS = new Set(cataleg.entrades.filter((e) => e.generic).map((e) => e.codi))
const GOLD = JSON.parse(readFileSync(new URL('./fixtures/ooff-or.json', import.meta.url), 'utf8'))

function especifiques(codis) {
  return [...new Set(codis.filter((c) => !GENERICS.has(c)))].sort()
}

test('normalitza accents, l·l, underscores i entitats HTML', () => {
  assert.equal(normalitza('Impost sobre béns immobles'), 'impost sobre bens immobles')
  assert.equal(normalitza('L&#039;ordenança de l·loguer'), "l'ordenanca de lloguer")
  assert.equal(normalitza('OF13_TAXA__PARADES'), 'of13 taxa parades')
  assert.equal(normalitza('  Espais municipals '), 'espais municipals')
})

test('classifica els titols del joc d or amb precisió i cobertura suficients', () => {
  let tp = 0
  let fp = 0
  let fn = 0
  const errors = []
  for (const cas of GOLD) {
    const pred = especifiques(classifica(cas.titol).codis)
    const gold = [...cas.codis].sort()
    const ps = new Set(pred)
    const gs = new Set(gold)
    for (const c of ps) {
      if (gs.has(c)) tp += 1
      else fp += 1
    }
    for (const c of gs) if (!ps.has(c)) fn += 1
    if (JSON.stringify(pred) !== JSON.stringify(gold)) errors.push({ pred, gold, titol: cas.titol })
  }
  const precisio = tp / (tp + fp)
  const cobertura = tp / (tp + fn)
  assert.ok(
    precisio >= 0.95,
    `precisió ${(precisio * 100).toFixed(1)}% (<95%): ${JSON.stringify(errors.slice(0, 5), null, 1)}`
  )
  assert.ok(
    cobertura >= 0.85,
    `cobertura ${(cobertura * 100).toFixed(1)}% (<85%): ${JSON.stringify(errors.slice(0, 5), null, 1)}`
  )
})

test('els codis específics del catàleg que no surten al joc d or també es reconeixen', () => {
  const casos = [
    ['Taxa per publicitat i rètols als aparadors', 'TX-PUBLICITAT'],
    ['Taxa per runes, bastides i contenidors a la via pública', 'TX-OVP-MATERIALS'],
    ['Taxa per rases i cales al paviment', 'TX-RASES'],
    ['Taxa per llicència d autotaxi', 'TX-AUTOTAXI'],
    ['Taxa per l ocupació de la via pública amb taules i cadires', 'TX-TAULES'],
    ['Taxa per la prestació del servei d ajuda a domicili', 'TX-SERVEIS-SOCIALS'],
    ['Taxa per serveis especials i espectacles', 'TX-ESPECTACLES'],
    ['Taxa per l ensenyament a l escola municipal de música', 'TX-ENSENYAMENT'],
    ["Taxa per la celebració de matrimonis civils", 'TX-CASAMENTS'],
    ['Taxa per la tinença d animals de companyia', 'TX-ANIMALS'],
    ['Taxa de cementiri municipal', 'TX-CEMENTIRI'],
    ['Taxa per estacionament regulat a la zona blava', 'TX-ESTACIONAMENT'],
    ['Taxa per la retirada de vehicles abandonats', 'TX-GRUA'],
    ['Taxa per expedició de documents administratius', 'TX-DOCUMENTS'],
  ]
  for (const [titol, esperat] of casos) {
    assert.deepEqual(especifiques(classifica(titol).codis), [esperat], titol)
  }
})

test('no classifica resums de paquets d ordenances', () => {
  const resum =
    "Ordenances fiscals per a l'any 2027 — Aprovació inicial de modificació — 4 ordenances fiscals sobre impostos, 7 sobre taxes, 3 sobre preus públics i l'Ordenança general de gestió, inspecció i recaptació (BOPB 0)"
  assert.deepEqual(classifica(resum).codis, [])
})

test('un títol amb dues ordenances enllaça tots dos codis', () => {
  const titol =
    "Ordenances fiscals per a l'any 2027 — Aprovació inicial — Impost sobre béns immobles de naturalesa urbana i taxa de recollida d'escombreries"
  assert.deepEqual(especifiques(classifica(titol).codis), ['IBI', 'TX-RESIDUS'])
})

test('analitza exercici, fase, modificació i butlletí del títol', () => {
  const a = analitzaTitol(
    "Ordenances fiscals per a l'any 2026 — Aprovació inicial de modificació — OF núm. 7, taxa de recollida d'escombraries (BOPL 214)"
  )
  assert.equal(a.exercici, 2026)
  assert.equal(a.fase, 'inicial')
  assert.equal(a.modificacio, true)
  assert.deepEqual(a.butlleti, { nom: 'BOPL', num: 214 })
  assert.match(a.detall, /OF núm\. 7/)
})
