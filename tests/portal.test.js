import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'

// Les pàgines del portal són la segona pota de la ingesta: el text propi de
// cada secció i els documents que hi pengen. Aquests tests vigilen que l'índex
// i els fitxers no es desincronitzin.

const CARPETA = new URL('../dades/pagina-portal/balenya/', import.meta.url)
const INDEX = JSON.parse(readFileSync(new URL('_index.json', CARPETA), 'utf8'))

test('l index de pagines quadra amb el resum', () => {
  const docs = INDEX.documents
  assert.equal(INDEX.resum.total, docs.length)
  assert.equal(INDEX.resum.pagines, docs.filter((d) => d.classe === 'pagina').length)
  assert.equal(INDEX.resum.documents, docs.filter((d) => d.classe === 'document').length)
  assert.equal(
    INDEX.resum.pagines_text,
    docs.filter((d) => d.classe === 'pagina' && d.estat === 'extret').length
  )
})

test('cada pagina del cataleg te la seva entrada', () => {
  const pagines = INDEX.documents.filter((d) => d.classe === 'pagina')
  assert.equal(pagines.length, 135, `pagines: ${pagines.length}`)
  for (const doc of pagines) {
    assert.ok(doc.seccio, `la pagina ${doc.id} no declara seccio`)
  }
})

test('tot document amb text te el fitxer', () => {
  for (const doc of INDEX.documents) {
    if (doc.estat !== 'extret') continue
    assert.ok(doc.fitxer, `${doc.id} no te fitxer`)
    assert.ok(
      existsSync(new URL(doc.fitxer, CARPETA)),
      `falta el fitxer de ${doc.id}: ${doc.fitxer}`
    )
  }
})

test('cap document pendent no te fitxer orfe', () => {
  for (const doc of INDEX.documents) {
    if (doc.estat === 'extret') continue
    assert.ok(!doc.fitxer, `${doc.id} esta ${doc.estat} pero te fitxer`)
  }
})

test('els documents transcrits porten la font oficial', () => {
  for (const doc of INDEX.documents) {
    if (doc.classe !== 'document') continue
    assert.ok(doc.url?.startsWith('http'), `${doc.id} sense url oficial`)
  }
})

test('les pagines transcriuen el portal, no la plantilla', () => {
  const pagina = INDEX.documents.find(
    (d) => d.classe === 'pagina' && d.seccio.includes('competencies-i-funcions')
  )
  assert.ok(pagina, 'falta la pagina de competencies i funcions')
  const text = readFileSync(new URL(pagina.fitxer, CARPETA), 'utf8')
  assert.ok(text.includes('Les funcions de l'), 'ha de portar el contingut de lens')
  assert.ok(!text.includes('Infoparticipa'), 'no ha de portar la plantilla del portal')
  assert.ok(!text.includes('Darrera actualització'), 'no ha de portar avisos del portal')
})

// Una pagina d'una frase o d'un enllac no es contingut. El llindar viu a
// `portal.MIN_PARAULES_PAGINA` (ops) i es repeteix a `indexa-web.mjs`: aquest
// test vigila que cap index del corpus el trenqui, perque la cobertura no
// torni a pujar amb punters.
test('cap pagina curta no compta com a text', async () => {
  const { readdirSync } = await import('node:fs')
  // El mateix numero que `MIN_PARAULES_PAGINA`, a portal.py i a indexa-web.mjs.
  // No s'importa el script: importar-lo el faria correr.
  const minim = 25
  const arrel = new URL('../dades/pagina-portal/', import.meta.url)
  const dolentes = []
  for (const municipi of readdirSync(arrel)) {
    let index
    try {
      index = JSON.parse(readFileSync(new URL(`${municipi}/_index.json`, arrel), 'utf8'))
    } catch {
      continue
    }
    for (const doc of index.documents ?? []) {
      if (doc.classe !== 'pagina' || doc.estat !== 'extret') continue
      if ((doc.paraules ?? 0) < minim) dolentes.push(`${municipi}/${doc.id}`)
    }
  }
  assert.deepEqual(dolentes.slice(0, 5), [], `${dolentes.length} pagines curtes son extret`)
})

test('l enllac al portal surt del slug del portal, no del nom de la carpeta', () => {
  // `sant-jaume-de-llierca` es el nom; el portal de l'AOC respon a
  // `santjaumedellierca`. Si els dos no coincideixen i l'indexa-web no ho sap,
  // l'enllac a la font de cada seccio dona 404.
  const urls = JSON.parse(
    readFileSync(new URL('../dades/urls-municipis.json', import.meta.url), 'utf8')
  )
  const desquadrats = []
  const senseSlug = []
  for (const m of urls.municipis) {
    if (!m.portal) {
      // Portal propi (Barcelona, Terrassa, Puigcerda): no hi ha slug de l'AOC.
      continue
    }
    const slug = m.portal.match(/\/web\/([^/?#]+)/)?.[1] ?? null
    if (!m.portal_slug) senseSlug.push(`${m.ine} ${m.nom}`)
    else if (slug && slug !== m.portal_slug) {
      desquadrats.push(`${m.ine} ${m.nom}: ${m.portal_slug} != ${slug}`)
    }
  }
  assert.deepEqual(senseSlug.slice(0, 5), [], `${senseSlug.length} municipis amb portal sense slug`)
  assert.deepEqual(desquadrats.slice(0, 5), [], `${desquadrats.length} slugs desquadrats`)
})
