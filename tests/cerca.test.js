import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import {
  cerca,
  cercaGlobal,
  fragmentsAmbPagina,
  paraulesDe,
  porcioDe,
  puntsDeText,
} from '../web/src/lib/cerca.js'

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
    // Un portal petit pot no publicar pràcticament res: Sales de Llierca té dos
    // documents i 65 termes, i és correcte. El que no pot passar és un índex
    // buit havent-hi documents, que és el que deixa un indexador trencat.
    const termes = Object.keys(cercaIndex.termes).length
    if (cercaIndex.documents.length > 0) {
      assert.ok(
        termes > 0,
        `${municipi.nom} té ${cercaIndex.documents.length} documents i l'índex de cerca és buit`
      )
    }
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

// ---- Cerca a tot el corpus i fragments amb pàgina ----

const GLOBAL = new URL('tothom/index.json', TEXT)
const senseGlobal = { skip: !existsSync(GLOBAL) && 'executa `npm run cerca:global`' }

test('l\'índex global cobreix tot el corpus', senseGlobal, () => {
  const manifest = JSON.parse(readFileSync(GLOBAL, 'utf8'))
  assert.ok(manifest.docs.length > 1000, 'el manifest ha de portar tots els documents')
  assert.ok(manifest.porcions.length > 100, 'ha de tenir porcions per prefix')
  for (const doc of manifest.docs.slice(0, 200)) {
    assert.ok(doc.m && doc.i && doc.t, `document incomplet: ${JSON.stringify(doc)}`)
  }
})

test('cada porció del manifest existeix', senseGlobal, () => {
  const manifest = JSON.parse(readFileSync(GLOBAL, 'utf8'))
  for (const prefix of manifest.porcions) {
    assert.ok(existsSync(new URL(`tothom/${prefix}.json`, TEXT)), `falta la porció ${prefix}`)
  }
})

test('porcioDe agrupa pels dos primers caràcters', () => {
  assert.equal(porcioDe('josep'), 'jo')
  assert.equal(porcioDe('Ordenança'), 'or')
  assert.equal(porcioDe('1'), '1_')
})

test('el fragment porta la pàgina on surt la paraula', () => {
  const text = [
    '---', 'id: "x"', '---',
    '<!-- pàgina 1 -->', '',
    'Aquest document parla de les festes del poble i de res més que no interessi.',
    '',
    '<!-- pàgina 12 -->', '',
    'La bonificació fotovoltaica s aplica a les instal lacions d autoconsum.',
    '',
    '<!-- pàgina 13 -->', '',
    'Altra cosa que no té res a veure amb el que es busca però fa bult.',
  ].join('\n')
  const fragments = fragmentsAmbPagina(text, 'bonificació fotovoltaica')
  assert.equal(fragments.length, 1)
  assert.equal(fragments[0].pagina, 12)
  assert.ok(fragments[0].texte.includes('bonificació'))
})

test('el fragment també llegeix les marques del motor vell', () => {
  const text = '**[PAG-2 · p. 7]**\n\nEl ple aprova el pressupost municipal per a l any vinent amb els vots de tothom.'
  const fragments = fragmentsAmbPagina(`${text}\n`, 'pressupost')
  assert.equal(fragments[0]?.pagina, 7)
})

test('la frase exacta puntua més que les paraules soltes', () => {
  const ambFrase = 'Acta on es va parlar de josep maria isern i del pressupost.'
  const soltes = 'En josep va venir. La maria no hi era. Cap dels dos no parla del tema.'
  assert.ok(puntsDeText(ambFrase, 'josep maria') > puntsDeText(soltes, 'josep maria'))
})

test('la cerca global troba documents de qualsevol municipi', senseGlobal, async () => {
  const manifest = JSON.parse(readFileSync(GLOBAL, 'utf8'))
  // Sense xarxa: es fa servir el sistema de fitxers com si fos el servidor.
  const original = globalThis.fetch
  globalThis.fetch = async (url) => {
    const cami = new URL(String(url), 'http://local/')
    try {
      const text = readFileSync(new URL(`../web/public${cami.pathname}`, import.meta.url), 'utf8')
      return { ok: true, json: async () => JSON.parse(text) }
    } catch {
      return { ok: false, json: async () => null }
    }
  }
  try {
    const resultats = await cercaGlobal(manifest, 'bonificació fotovoltaica')
    assert.ok(resultats.resultats.length > 0, 'hauria de trobar documents')
    const primer = resultats.resultats[0]
    assert.ok(primer.ine && primer.id && primer.titol, 'el resultat ha de dir de quin municipi és')
    assert.equal((await cercaGlobal(manifest, 'zzzqwxv')).resultats.length, 0)
  } finally {
    globalThis.fetch = original
  }
})
