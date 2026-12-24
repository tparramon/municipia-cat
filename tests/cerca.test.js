import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import test from 'node:test'
import {
  cerca,
  cercaDetallada,
  cercaGlobal,
  fragmentsAmbPagina,
  paraulesDe,
  porcioDe,
  porcioGlobal,
  puntsDeText,
  variantsDe,
} from '../web/src/lib/cerca.js'
import { parellesDe, varints } from '../scripts/lib/termes.mjs'
import { llegeixPorcio } from '../scripts/lib/porcions.mjs'
import { fileURLToPath } from 'node:url'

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
  assert.ok(manifest.documents > 1000, 'el manifest ha de comptar tots els documents')
  assert.ok(manifest.porcions.length > 100, 'ha de tenir porcions per prefix')
  assert.ok(manifest.perBloc > 0, 'el manifest ha de dir de quants documents fa cada bloc')
  assert.equal(
    manifest.blocs,
    Math.ceil(manifest.documents / manifest.perBloc),
    'el nombre de blocs ha de quadrar amb els documents i el topall per bloc'
  )
  for (let i = 0; i < manifest.blocs; i += 1) {
    const bloc = new URL(`tothom/docs-${i}.json`, TEXT)
    assert.ok(existsSync(bloc), `falta el bloc ${i}`)
    const dades = JSON.parse(readFileSync(bloc, 'utf8'))
    assert.ok(dades.docs.length > 0 && dades.docs.length <= manifest.perBloc)
    for (const entrada of dades.docs.slice(0, 50)) {
      assert.equal(entrada.length, 5, `entrada incompleta: ${JSON.stringify(entrada)}`)
      assert.ok(dades.ine[entrada[0]], 'cada document ha de resoldre un municipi')
      assert.ok(entrada[1] && entrada[2], 'cada document ha de tenir id i títol')
    }
  }
  // La suma de tots els blocs ha de ser el manifest sencer: si en falta un
  // tros, la cerca global perdria documents sense dir-ho.
  let suma = 0
  for (let i = 0; i < manifest.blocs; i += 1) {
    const dades = JSON.parse(readFileSync(new URL(`tothom/docs-${i}.json`, TEXT), 'utf8'))
    suma += dades.docs.length
  }
  assert.equal(suma, manifest.documents)
})

test('cap fitxer publicat passa del topall de 25 MiB de Cloudflare Pages', senseGlobal, () => {
  // Va tombar el desplegament sencer: `text/tothom/index.json` feia 25,6 MiB i
  // wrangler va sortir amb «Pages only supports files up to 25 MiB in size».
  // Es mira abans de desplegar, no amb el desplegament a mig fer.
  const TOPALL = 25 * 1024 * 1024
  const arrel = new URL('tothom/', TEXT)
  for (const nom of readdirSync(arrel)) {
    const { size } = statSync(new URL(nom, arrel))
    assert.ok(size <= TOPALL, `${nom} fa ${(size / 1048576).toFixed(1)} MiB`)
  }
})

test('cada porció del manifest és dins d\'un paquet que existeix', senseGlobal, () => {
  // Les porcions van en paquets (issue #60): una per fitxer feien caure el
  // desplegament pel topall de 20.000 fitxers de Cloudflare Pages.
  const manifest = JSON.parse(readFileSync(GLOBAL, 'utf8'))
  assert.equal(manifest.format, 2)
  const mides = new Map()
  for (const prefix of manifest.porcions) {
    const lloc = manifest.paquets[prefix]
    assert.ok(lloc, `la porció ${prefix} no és a cap paquet`)
    const [n, inici, llargada] = lloc
    if (!mides.has(n)) {
      const fitxer = new URL(`tothom/paquet-${n}.bin`, TEXT)
      assert.ok(existsSync(fitxer), `falta paquet-${n}.bin`)
      mides.set(n, statSync(fitxer).size)
    }
    assert.ok(inici + llargada <= mides.get(n), `la porció ${prefix} surt de paquet-${n}.bin`)
  }
  assert.equal(readdirSync(new URL('tothom/', TEXT)).filter((f) => /^[^.]+\.json$/.test(f) && !/^(index|docs-\d+)\.json$/.test(f)).length, 0, 'queden porcions soltes')
})

test('porcioDe agrupa pels dos primers caràcters', () => {
  assert.equal(porcioDe('josep'), 'jo')
  assert.equal(porcioDe('Ordenança'), 'or')
  assert.equal(porcioDe('1'), '1_')
})

test('una porció partida per la tercera lletra es troba abans que la de dos', senseGlobal, () => {
  const manifest = JSON.parse(readFileSync(GLOBAL, 'utf8'))
  const partides = manifest.porcions.filter((p) => p.length === 3)
  assert.ok(partides.length > 0, 'el corpus ha de tenir porcions partides')
  for (const clau of partides.slice(0, 20)) {
    const dades = llegeixPorcio(fileURLToPath(new URL('tothom/', TEXT)), manifest, clau)
    const terme = Object.keys(dades.termes)[0]
    assert.equal(porcioGlobal(manifest, terme), clau, `«${terme}» ha de resoldre a ${clau}`)
    // I la clau curta ja no ha d'existir: si hi fos, el client baixaria el
    // fitxer gros i deixaria la meitat dels termes sense veure.
    assert.ok(!manifest.porcions.includes(clau.slice(0, 2)))
  }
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
  globalThis.fetch = async (url, opcions = {}) => {
    const cami = new URL(String(url), 'http://local/')
    try {
      const bytes = readFileSync(new URL(`../web/public${cami.pathname}`, import.meta.url))
      const rang = opcions.headers?.Range ?? opcions.headers?.range
      if (rang) {
        const m = /bytes=(\d+)-(\d+)/.exec(rang)
        const tros = m ? bytes.subarray(Number(m[1]), Number(m[2]) + 1) : bytes
        return {
          ok: true,
          status: 206,
          arrayBuffer: async () =>
            tros.buffer.slice(tros.byteOffset, tros.byteOffset + tros.byteLength),
        }
      }
      return {
        ok: true,
        arrayBuffer: async () => bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
        json: async () => JSON.parse(bytes.toString('utf8')),
      }
    } catch {
      return { ok: false, json: async () => null }
    }
  }
  try {
    const resultats = await cercaGlobal(manifest, 'bonificació fotovoltaica')
    assert.ok(resultats.resultats.length > 0, 'hauria de trobar documents')
    const primer = resultats.resultats[0]
    assert.ok(primer.ine && primer.id && primer.titol, 'el resultat ha de dir de quin municipi és')
    // «pr» és una de les porcions que el generador parteix per la tercera
    // lletra: si el client no ho sabés, no trobaria mai cap pressupost.
    const pressupost = await cercaGlobal(manifest, 'pressupost')
    assert.ok(pressupost.resultats.length > 0, 'les porcions partides també s\'han de trobar')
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
