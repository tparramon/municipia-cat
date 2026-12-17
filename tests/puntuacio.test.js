import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  NIVELLS,
  SOSTRES,
  anysDesDe,
  coberturaDe,
  factorActualitat,
  nivellPuntuacio,
  puntuacioDe,
} from '../web/src/lib/puntuacio.js'

// Un resum com el de `web/public/dades/<slug>/index.json`, amb els camps que
// la puntuació fa servir. La resta no hi són perquè no hi han de ser.
function resum({ seccions = 135, ambDades = 0, documents = 0, anys = null } = {}) {
  return { seccions, amb_dades: ambDades, documents, anys_sense_actualitzar_propi: anys }
}

test('un municipi sense cap document té 0 punts, encara que tingui les 135 pàgines', () => {
  // Aquest era el bug: 135 pàgines de plantilla de l'AOC donaven un 100 % de
  // cobertura. Ara la pàgina no compta enlloc i el portal queda a zero.
  const buit = resum({ ambDades: 0, documents: 0 })
  const detall = puntuacioDe(buit)
  assert.equal(detall.punts, 0)
  assert.equal(nivellPuntuacio(buit).clau, 'pendent')
  // La cobertura de context també ha de ser zero: només compta `amb_dades`.
  assert.equal(coberturaDe(buit), 0)
  assert.equal(coberturaDe({ seccions: 135, amb_dades: 0, amb_pagina: 135 }), 0)
})

test('el màxim observat dona 100 punts i el nivell més alt', () => {
  const millor = resum({
    ambDades: SOSTRES.seccions,
    documents: SOSTRES.documents,
    anys: 0,
  })
  const detall = puntuacioDe(millor)
  // La profunditat és l'única dimensió que no arriba al sostre: 1.644 documents
  // en 53 seccions són 31 per secció, no 113.
  assert.equal(detall.amplada, 100)
  assert.equal(detall.volum, 100)
  assert.ok(detall.punts >= 85, `esperava un portal de referència, ha sortit ${detall.punts}`)
  assert.equal(nivellPuntuacio(millor).clau, 'capdavanter')
})

test('la mitjana és geomètrica: un zero en una dimensió enfonsa el total', () => {
  // Molts documents, però en una sola secció. Amb una mitjana aritmètica aquest
  // portal quedaria a prop del 75 %; amb la geomètrica, l'amplada (1/53) el
  // deixa a terra. És el cas de qui penja 400 actes de ple i res més.
  const desigual = puntuacioDe(resum({ ambDades: 1, documents: 400, anys: 0 }))
  const equilibrat = puntuacioDe(resum({ ambDades: 27, documents: 400, anys: 0 }))
  assert.ok(desigual.punts < 40, `un sol tipus de document no pot valer ${desigual.punts}`)
  assert.ok(equilibrat.punts > desigual.punts)
})

test('els punts no baixen mai en afegir documents, seccions o actualitat', () => {
  const base = puntuacioDe(resum({ ambDades: 10, documents: 100, anys: 2 }))
  const mesDocs = puntuacioDe(resum({ ambDades: 10, documents: 200, anys: 2 }))
  const mesSeccions = puntuacioDe(resum({ ambDades: 20, documents: 100, anys: 2 }))
  const mesNou = puntuacioDe(resum({ ambDades: 10, documents: 100, anys: 0 }))
  assert.ok(mesDocs.punts >= base.punts)
  assert.ok(mesSeccions.punts >= base.punts)
  assert.ok(mesNou.punts >= base.punts)
})

test('el factor d’actualitat baixa fins a 0,2 i no premia ni castiga el que no declara data', () => {
  assert.equal(factorActualitat(0), 1)
  assert.equal(factorActualitat(1), 1)
  assert.equal(factorActualitat(null), 0.5)
  assert.equal(factorActualitat(undefined), 0.5)
  assert.equal(factorActualitat(8), 0.2)
  assert.equal(factorActualitat(40), 0.2)
  // I és monòton: cada any que passa no pot valer més que l'anterior.
  for (let anys = 0; anys < 12; anys += 1) {
    assert.ok(factorActualitat(anys + 1) <= factorActualitat(anys))
  }
})

test('anysDesDe compta anys sencers i no dona negatius', () => {
  const avui = new Date('2026-12-17T00:00:00Z')
  assert.equal(anysDesDe('2026-01-05', avui), 0)
  assert.equal(anysDesDe('2025-12-17', avui), 1)
  assert.equal(anysDesDe('2025-12-18', avui), 0)
  assert.equal(anysDesDe('2019-06-01', avui), 7)
  assert.equal(anysDesDe('2030-01-01', avui), 0)
  assert.equal(anysDesDe(null, avui), null)
  assert.equal(anysDesDe('', avui), null)
})

test('els talls dels nivells són coherents i cap queda buit', () => {
  // Els mínims van de més a menys i el darrer és 0, perquè qualsevol resum ha
  // de caure en algun nivell.
  for (let i = 1; i < NIVELLS.length; i += 1) {
    assert.ok(NIVELLS[i].minim < NIVELLS[i - 1].minim)
  }
  assert.equal(NIVELLS.at(-1).minim, 0)
  assert.equal(NIVELLS[0].minim, 75)
})

test('el planejament del RPUC no compta com a documentació del portal', () => {
  // El resum porta `documents` del portal i `rpuc_documents` a part: la
  // puntuació només mira els primers. Aquest test fixa el contracte perquè
  // ningú no els torni a barrejar.
  const ambRpuc = resum({ ambDades: 0, documents: 0, anys: 0 })
  ambRpuc.rpuc_documents = 2500
  assert.equal(puntuacioDe(ambRpuc).punts, 0)
})
