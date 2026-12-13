// El tokenitzador ràpid (`termesDe`) ha de donar exactament el mateix que la
// implementació de referència (`normalitza` + match + filtres). Si divergeixen,
// l'índex de cerca i la consulta del navegador deixen de coincidir i la cerca
// falla en silenci: el client demana un terme que l'índex no té.
//
// Es comprova amb documents reals del corpus, incloent-hi els més grans (els
// plans del RPUC, que són els que més costen) i els casos rars: accents, apòstrof,
// la ela geminada, números solts i caràcters que NFD no descompon.

import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { BUITS, normalitza, termesDe, varints } from '../scripts/lib/termes.mjs'

const PARAULES = /[\p{L}\p{N}]+/gu

// La implementació de sempre, tal com era als dos indexadors.
function termesDeReferencia(text) {
  const vistos = new Set()
  for (const paraula of normalitza(text).match(PARAULES) ?? []) {
    if (paraula.length < 3 && !/^\d+$/.test(paraula)) continue
    if (BUITS.has(paraula)) continue
    if (vistos.has(paraula)) continue
    vistos.add(paraula)
  }
  return vistos
}

function compara(text, nom) {
  const esperat = termesDeReferencia(text)
  const obtingut = new Set(termesDe(text))
  assert.equal(obtingut.size, termesDe(text).length, `${nom}: termes repetits`)
  const falten = [...esperat].filter((t) => !obtingut.has(t))
  const sobren = [...obtingut].filter((t) => !esperat.has(t))
  assert.deepEqual(falten, [], `${nom}: falten termes`)
  assert.deepEqual(sobren, [], `${nom}: sobren termes`)
}

test('termesDe coincideix amb la referència en textos sintètics difícils', () => {
  const casos = [
    '',
    '   ',
    'a b c',
    '12 345 0678',
    'Àrea Metropolitana de Barcelona',
    "l'ajuntament d'Arenys de Munt",
    'col·legi oficial de veterinaris',
    'Ç ç · ª º € — «cometes» "rectes"',
    'TÍTOL I. DISPOSICIONS GENERALS\n\nArticle 1. Objecte',
    'paraula\tparaula\nparaula  paraula',
    'Straße øre Đakovo džem',
    'aøb cøasaønou',
    'és a dir: QUE, COM, QUAN, ON, NO, SI',
    '101010101010101010101010',
  ]
  for (const [i, text] of casos.entries()) compara(text, `cas ${i}: ${JSON.stringify(text).slice(0, 40)}`)
})

// Si el corpus encara no és al disc (un checkout net no porta el text), els
// tests de documents reals no diuen res.
const DADES = new URL('../dades/', import.meta.url).pathname
const hi_ha_dades = existsSync(DADES)

function mostraDeDocuments(quants) {
  const trobats = []
  const afegeix = (ruta) => {
    if (!ruta.endsWith('.md')) return
    const mida = statSync(ruta).size
    if (mida === 0) return
    trobats.push({ ruta, mida })
  }
  // Els documents compartits del RPUC són els més grans del corpus.
  const compartits = join(DADES, 'planejament-rpuc', '_compartits', 'documents')
  if (existsSync(compartits)) {
    const grans = readdirSync(compartits)
      .map((f) => join(compartits, f))
      .sort((a, b) => statSync(b).size - statSync(a).size)
      .slice(0, 3)
    for (const ruta of grans) afegeix(ruta)
  }
  // I uns quants del portal, que tenen unca altra mena de soroll (taules, OCR).
  for (const tipus of ['pagina-portal', 'ordenances-reguladores', 'pagina-web']) {
    const arrel = join(DADES, tipus)
    if (!existsSync(arrel)) continue
    const municipis = readdirSync(arrel).filter((m) => !m.startsWith('_')).slice(0, 2)
    for (const municipi of municipis) {
      const carpeta = join(arrel, municipi, 'documents')
      if (!existsSync(carpeta)) continue
      for (const fitxer of readdirSync(carpeta).slice(0, 3)) afegeix(join(carpeta, fitxer))
    }
  }
  return trobats.slice(0, quants)
}

test(
  'termesDe coincideix amb la referència en documents reals del corpus',
  { skip: hi_ha_dades ? false : 'no hi ha `dades/` en aquest checkout' },
  () => {
    const documents = mostraDeDocuments(12)
    if (documents.length === 0) return
    for (const { ruta, mida } of documents) {
      compara(readFileSync(ruta, 'utf8'), `${ruta.slice(-60)} (${Math.round(mida / 1024)} kB)`)
    }
  }
)

test('la classe de diacrítics és la de la propietat Unicode, no una aproximació', () => {
  // El tokenitzador ràpid canvia `\p{Diacritic}` per una classe literal de code
  // points (3x més ràpida). Si algú la regenera malament, el primer símptoma és
  // que la classe s'empassa lletres o espais i l'índex queda inservible en
  // silenci. Els casos que hi ha al corpus: accent combinant, ela geminada,
  // accent greu, acute i dièresi.
  const casos = [
    ['col\u00b7legi', 'collegi'],
    ['festa de l`esport', ['festa', 'lesport']],
    ['a\u0300rea', 'area'],
    ['caf\u00e9', 'cafe'],
    ['a\u00a8rea', 'area'],
  ]
  for (const [entrada, esperat] of casos) {
    assert.deepEqual(termesDe(entrada), [esperat].flat(), JSON.stringify(entrada))
  }
  // I el que no és diacrític no es pot tocar: lletres, xifres i separadors.
  assert.deepEqual(termesDe('hola 2026 mon'), ['hola', '2026', 'mon'])
})

test('els postings es desxifren amb el delta que espera el client', () => {
  // Els índexs de document són creixents; el client els reconstrueix sumant
  // deltes. Un zero al davant ha de continuar donant el primer índex.
  const base64 = varints([0, 1, 4, 300])
  const bytes = Buffer.from(base64, 'base64')
  const numeros = []
  let valor = 0
  let acumulat = 0
  for (const byte of bytes) {
    valor |= (byte & 0x7f) << acumulat
    if (byte & 0x80) {
      acumulat += 7
    } else {
      numeros.push(valor)
      valor = 0
      acumulat = 0
    }
  }
  const absoluts = []
  let total = 0
  for (const n of numeros) {
    total += n
    absoluts.push(total)
  }
  assert.deepEqual(absoluts, [0, 1, 4, 300])
})
