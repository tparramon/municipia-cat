import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import {
  cerca,
  cercaDetallada,
  cercaGlobal,
  fragmentsAmbPagina,
  paraulesDe,
  porcioDe,
  puntsDeText,
  variantsDe,
} from '../web/src/lib/cerca.js'
import { parellesDe, varints } from '../scripts/lib/termes.mjs'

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

// ---- Morfologia i expressió ----
//
// Aquests tests no depenen del corpus generat: munten un índex mínim amb la
// mateixa forma que el de debò, per poder provar la lògica que decideix què
// vol dir cercar «josep maria».

function indexDeProva(documents) {
  const postings = new Map()
  for (const [index, doc] of documents.entries()) {
    for (const terme of doc.termes) {
      const llista = postings.get(terme)
      if (llista) llista.push(index)
      else postings.set(terme, [index])
    }
  }
  const termes = {}
  for (const [terme, llista] of postings) termes[terme] = varints(llista)
  return {
    termes,
    documents: documents.map((doc, i) => ({
      id: String(i),
      titol: doc.titol ?? doc.id ?? `Document ${i}`,
      data: doc.data ?? null,
    })),
  }
}

test('la paraula sencera no arrossega els derivats: «maria» no troba «marit»', () => {
  const index = indexDeProva([
    { termes: ['maria', 'josep'], titol: 'Nomenament de Maria' },
    { termes: ['marit', 'marina', 'marisc'], titol: 'El marit i la marina' },
  ])
  const trobats = cerca(index, 'maria')
  assert.equal(trobats.length, 1)
  assert.equal(trobats[0].titol, 'Nomenament de Maria')
})

test('el plural es troba des del singular i a l’inrevés', () => {
  const index = indexDeProva([
    { termes: ['ordenances', 'fiscals'], titol: 'Ordenances fiscals' },
    { termes: ['pressupostos'], titol: 'Pressupostos' },
  ])
  assert.equal(cerca(index, 'ordenança').length, 1)
  assert.equal(cerca(index, 'pressuposto').length, 1)
  assert.deepEqual([...variantsDe('maria')].sort(), ['maria', 'marias', 'maries'])
})

test('«josep maria» busca l’expressió, no les dues paraules per separat', () => {
  const index = indexDeProva([
    { termes: ['josep', 'maria'], titol: 'Acta del ple amb en Josep a taula i la Maria al públic' },
    {
      termes: ['josep', 'maria', 'josep·maria'],
      titol: 'Nomenament de Josep Maria Isern com a secretari',
    },
  ])
  const { resultats, mode } = cercaDetallada(index, 'josep maria')
  assert.equal(mode, 'frase')
  assert.equal(resultats.length, 1)
  assert.match(resultats[0].titol, /Josep Maria/)
})

test('sense l’expressió a l’índex, es busquen les paraules i es diu', () => {
  const index = indexDeProva([
    { termes: ['josep', 'maria'], titol: 'Acta del ple' },
    { termes: ['josep', 'maria'], titol: 'Conveni' },
  ])
  const { resultats, mode } = cercaDetallada(index, 'josep maria')
  assert.equal(mode, 'paraules')
  assert.equal(resultats.length, 2)
})

test('amb cometes, l’expressió és obligatòria: si no hi és, no hi ha resultats', () => {
  const index = indexDeProva([{ termes: ['josep', 'maria'], titol: 'Acta del ple' }])
  const { resultats, mode } = cercaDetallada(index, '"josep maria"')
  assert.equal(mode, 'frase')
  assert.equal(resultats.length, 0)
})

test('una expressió de tres paraules demana les dues parelles', () => {
  const index = indexDeProva([
    { termes: ['josep', 'maria', 'isern', 'josep·maria'], titol: 'Josep Maria, veí' },
    {
      termes: ['josep', 'maria', 'isern', 'josep·maria', 'maria·isern'],
      titol: 'Josep Maria Isern, secretari',
    },
  ])
  const { resultats, mode } = cercaDetallada(index, 'josep maria isern')
  assert.equal(mode, 'frase')
  assert.equal(resultats.length, 1)
  assert.match(resultats[0].titol, /Isern/)
})

test('les parelles són noms propis: dues majúscules seguides', () => {
  assert.deepEqual(parellesDe('Nomenament de Josep Maria Isern, secretari.'), [
    'josep·maria',
    'maria·isern',
  ])
  // «Santa Maria de Palautordera»: «de» en minúscula trenca la parella.
  assert.deepEqual(parellesDe('Ajuntament de Santa Maria de Palautordera'), ['santa·maria'])
  // Un salt de línia o un signe de puntuació també la trenquen.
  assert.deepEqual(parellesDe('Josep\nMaria'), [])
  assert.deepEqual(parellesDe('Josep, Maria'), [])
})
