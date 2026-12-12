import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { reflueix } from '../web/src/lib/text.js'

const arrel = new URL('../dades/ordenances-fiscals/balenya/', import.meta.url)
const index = JSON.parse(readFileSync(new URL('_index.json', arrel), 'utf8'))

const llegeix = (fitxer) => readFileSync(new URL(fitxer, arrel), 'utf8')

const frontmatter = (text) => {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/)
  if (!m) return {}
  const dades = {}
  for (const linia of m[1].split('\n')) {
    const parell = linia.match(/^([a-z_]+):\s*(.*)$/)
    if (parell) dades[parell[1]] = parell[2].replace(/^"|"$/g, '')
  }
  return dades
}

test('el registre te les 37 posicions, sense forats', () => {
  const ids = index.ooff.map((o) => o.id)
  assert.equal(ids.length, 37)
  for (let n = 1; n <= 37; n += 1) {
    assert.ok(ids.includes(`OF-${String(n).padStart(2, '0')}`), `falta OF-${n}`)
  }
})

test('cada posicio te el seu fitxer i el seu estat', () => {
  for (const doc of index.ooff) {
    const text = llegeix(doc.fitxer)
    const meta = frontmatter(text)
    assert.equal(meta.id, doc.id, `${doc.id}: id del frontmatter`)
    assert.equal(meta.estat, doc.estat, `${doc.id}: estat coherent`)
  }
})

test('les publicades tenen url, pagines i cos', () => {
  const publicades = index.ooff.filter((d) => d.estat === 'publicada')
  assert.equal(publicades.length, 30)
  for (const doc of publicades) {
    assert.match(doc.url ?? '', /^https:\/\/seu-e\.cat\/documents\//, `${doc.id}: url`)
    assert.ok(doc.pagines > 0, `${doc.id}: pagines`)
    const cos = llegeix(doc.fitxer).replace(/^---\n[\s\S]*?\n---\n/, '')
    assert.ok(cos.length > 500, `${doc.id}: text massa curt`)
  }
})

test('les no publicades documenten on s ha buscat i quan', () => {
  const mancants = index.ooff.filter((d) => d.estat === 'no-publicada')
  assert.equal(mancants.length, 5)
  for (const doc of mancants) {
    const text = llegeix(doc.fitxer)
    assert.match(text, /^cerques:/m, `${doc.id}: ha de tenir cerques`)
    assert.match(text, /resultat: absent/, `${doc.id}: ha de dir el resultat`)
    assert.match(text, /proper_pas:/, `${doc.id}: ha de dir el proper pas`)
  }
})

test('les que nomes tenen modificacio apunten a un anunci existent', () => {
  const parcials = index.ooff.filter((d) => d.estat === 'modificada')
  assert.equal(parcials.length, 1)
  assert.equal(parcials[0].id, 'OF-14')
  assert.ok(
    index.anuncis.some((a) => a.id === parcials[0].dins_de),
    `hauria d existir l anunci ${parcials[0].dins_de}`
  )
})

test('els resums per exercici son complets i datats', () => {
  const carpeta = new URL('exercicis/', arrel)
  const fitxers = readdirSync(carpeta)
    .filter((f) => f.endsWith('.md'))
    .sort()
  assert.deepEqual(fitxers, ['2025.md', '2026.md', '2027.md'])
  for (const fitxer of fitxers) {
    const meta = frontmatter(readFileSync(new URL(fitxer, carpeta), 'utf8'))
    assert.match(meta.cido ?? '', /^https:\/\/cido\.diba\.cat\/normativa_local\/\d+$/, fitxer)
    assert.match(meta.data_publicacio ?? '', /^\d{4}-\d{2}-\d{2}$/, fitxer)
    assert.equal(meta.dataset, 'agn-n-ordenances-fiscals', fitxer)
  }
})

test('la que viu dins dun anunci apunta a un anunci que existeix', () => {
  const dins = index.ooff.filter((d) => d.estat === 'dins-anunci')
  assert.equal(dins.length, 1)
  const anunci = index.anuncis.find((a) => a.id === dins[0].dins_de)
  assert.ok(anunci, `hauria d existir l anunci ${dins[0].dins_de}`)
})

test('els anuncis es poden llegir i tenen text', () => {
  assert.equal(index.anuncis.length, 8)
  for (const anunci of index.anuncis) {
    const cos = llegeix(anunci.fitxer).replace(/^---\n[\s\S]*?\n---\n/, '')
    assert.ok(cos.length > 300, `${anunci.id}: text massa curt`)
  }
})

test('el resum de l index quadra amb les dades', () => {
  assert.equal(index.resum.slots, index.ooff.length)
  assert.equal(index.resum.anuncis, index.anuncis.length)
  assert.equal(
    index.resum.publicades +
      index.resum.dins_anunci +
      (index.resum.modificades ?? 0) +
      index.resum.no_publicades,
    index.resum.slots
  )
  assert.equal(index.municipi.ine, '08017')
})

test('el planejament urbanistic esta transcrit i datat', () => {
  const carpeta = new URL('../dades/planejament-urbanistic/balenya/', import.meta.url)
  const index = JSON.parse(readFileSync(new URL('_index.json', carpeta), 'utf8'))
  assert.equal(index.tipus, 'planejament-urbanistic')
  assert.equal(index.resum.documents, 2)
  assert.ok(index.resum.pagines > 400, `pagines ${index.resum.pagines}`)
  for (const doc of index.documents) {
    assert.match(doc.id, /^NNSS-\d{4}$/)
    assert.ok(doc.pagines > 100, `${doc.id}: poques pagines`)
    assert.match(doc.url ?? '', /^https:\/\/seu-e\.cat\//, `${doc.id}: url`)
    const text = readFileSync(new URL(doc.fitxer, carpeta), 'utf8')
    assert.ok(text.length > 100000, `${doc.id}: text massa curt`)
    assert.match(text, /^# /m, `${doc.id}: ha de tenir titol`)
  }
})

test('el reflow converteix els punts suspensius en taula', () => {
  const text = reflueix(
    'Servei Adults ................ 58,50 euros\nInfantil ................ 31,00 euros\n'
  )
  assert.match(text, /^\| Concepte \| Import \|/m)
  assert.match(text, /\| Servei Adults \| 58,50 euros \|/)
  assert.match(text, /\| Infantil \| 31,00 euros \|/)
})

test('el reflow uneix linies tallades pero no toca les llistes', () => {
  const u = reflueix('Aquesta frase queda\ntallada pel PDF.')
  assert.equal(u, 'Aquesta frase queda tallada pel PDF.')
  const l = reflueix('1. Primer punt\n2. Segon punt')
  assert.equal(l, '1. Primer punt\n2. Segon punt')
})

test('no hi ha cap patro de DNI al text', () => {
  for (const doc of [...index.ooff, ...index.anuncis]) {
    const text = llegeix(doc.fitxer)
    assert.doesNotMatch(text, /\b\d{8}[A-Z]\b/, `${doc.id}: possible DNI`)
  }
})
