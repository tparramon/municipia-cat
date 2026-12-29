import assert from 'node:assert/strict'
import test from 'node:test'
import {
  DESCRIPCIO_BASE,
  MARCA,
  ORIGEN,
  etiquetesSeo,
  metadadesMunicipi,
  metadadesRuta,
  municipiMarkdown,
} from '../web/src/lib/seo.js'

test('les metadades d un municipi porten títol, descripció, canonical i JSON-LD', () => {
  const m = metadadesMunicipi({
    ine: '17212',
    nom: 'Vidrà',
    comarca: 'Osona',
    provincia: 'Girona',
    poblacio: 167,
    documents: 409,
    seccions: 135,
  })
  assert.equal(m.title, `Vidrà (Osona): documents de l’ajuntament · ${MARCA}`)
  assert.equal(m.canonical, `${ORIGEN}/municipi/17212`)
  assert.equal(m.og['og:url'], `${ORIGEN}/municipi/17212`)
  assert.match(m.description, /Ajuntament de Vidrà \(Osona\)/)
  assert.match(m.description, /409 documents/)
  assert.equal(m.jsonLd['@type'], 'GovernmentOrganization')
  assert.equal(m.jsonLd.name, 'Ajuntament de Vidrà')
  assert.equal(m.jsonLd.subjectOf['@type'], 'Dataset')
  assert.equal(m.jsonLd.populationTotal, 167)
  // AI SEO: el Dataset ha de dir on són les dades, en quin idioma i amb quina llicència.
  const dataset = m.jsonLd.subjectOf
  assert.equal(dataset.isAccessibleForFree, true)
  assert.equal(dataset.inLanguage, 'ca')
  assert.equal(dataset.license, 'https://creativecommons.org/licenses/by/4.0/')
  assert.equal(dataset['@id'], `${ORIGEN}/municipi/17212#dades`)
  const urls = dataset.distribution.map((d) => d.contentUrl)
  assert.ok(urls.includes(`${ORIGEN}/text/17212/index.json`))
  assert.ok(urls.includes(`${ORIGEN}/text/17212/llms.txt`))
  assert.ok(urls.includes(`${ORIGEN}/municipi/17212.md`))
  assert.equal(m.jsonLd.identifier.value, '17212')
  assert.equal(m.jsonLd.sameAs, undefined)
})

test('el JSON-LD enllaça el portal i la web oficial si hi són', () => {
  const m = metadadesMunicipi({
    ine: '17001',
    nom: 'Agullana',
    comarca: 'Alt Empordà',
    documents: 128,
    portal: 'https://seu-e.cat/ca/web/agullana/govern-obert-i-transparencia',
    web: 'https://www.agullana.cat/ca',
    actualitzat: '2026-11-17',
  })
  assert.deepEqual(m.jsonLd.sameAs, [
    'https://seu-e.cat/ca/web/agullana/govern-obert-i-transparencia',
    'https://www.agullana.cat/ca',
  ])
  assert.equal(m.jsonLd.subjectOf.dateModified, '2026-11-17')
  assert.equal(m.jsonLd.subjectOf.spatialCoverage.containedInPlace.name, 'Alt Empordà')
})

test('un municipi sense documents té una descripció honesta', () => {
  const m = metadadesMunicipi({ ine: '17001', nom: 'Agullana', comarca: null, documents: 0 })
  assert.match(m.description, /Encara no hi ha cap document amb text/)
  assert.equal(m.jsonLd.address.addressRegion, 'Catalunya')
})

test('cada ruta té el seu títol i cap deixa la descripció buida', () => {
  for (const nom of [
    'llistat',
    'cerca',
    'dades',
    'agents',
    'ordenances-fiscals',
    'municipi',
    'seccio',
    'document',
    'plens',
    'plans',
    'contacte',
    'avis-legal',
    'privacitat',
    'desconeguda',
  ]) {
    const m = metadadesRuta({ name: nom, params: {} })
    assert.ok(m.title.length > 10, nom)
    assert.ok(m.description.length > 20, nom)
    assert.equal(m.noindex, false, nom)
  }
  assert.equal(metadadesRuta({ name: 'llistat' }).description, DESCRIPCIO_BASE)
})

test('les etiquetes injectades escapen el HTML i són JSON-LD vàlid', () => {
  const m = metadadesMunicipi({
    ine: '08019',
    nom: 'Barcelona "la gran"',
    documents: 10,
    seccions: 135,
  })
  const html = etiquetesSeo(m)
  assert.match(html, /<link rel="canonical" href="https:\/\/municipia\.cat\/municipi\/08019"\/>/)
  assert.match(html, /<meta property="og:url" content="https:\/\/municipia\.cat\/municipi\/08019"\/>/)
  assert.match(html, /<script type="application\/ld\+json">/)
  const json = html.match(/<script type="application\/ld\+json">(.*)<\/script>/s)[1]
  const parsed = JSON.parse(json.replace(/\\u003c/g, '<'))
  assert.equal(parsed.name, 'Ajuntament de Barcelona "la gran"')
  // Les versions per a agents hi han de ser totes.
  assert.match(html, /rel="alternate" type="text\/markdown" href="https:\/\/municipia\.cat\/municipi\/08019\.md"/)
  assert.match(html, /rel="alternate" type="application\/json" href="https:\/\/municipia\.cat\/text\/08019\/index\.json"/)
  assert.match(html, /rel="alternate" type="text\/plain" href="https:\/\/municipia\.cat\/text\/08019\/llms\.txt"/)
  // Els `describedby` generals ja són a index.html; aquí no s'han de repetir.
  assert.doesNotMatch(html, /rel="describedby"/)
})

test('la fitxa en markdown té les dades, les adreces i la citació', () => {
  const md = municipiMarkdown({
    ine: '17001',
    slug: 'agullana',
    nom: 'Agullana',
    comarca: 'Alt Empordà',
    provincia: 'Girona',
    poblacio: 880,
    documents: 128,
    seccions: 135,
    amb_dades: 26,
    actualitzat: '2026-11-17',
    revisat: '2026-12-21',
    portal: 'https://seu-e.cat/ca/web/agullana/govern-obert-i-transparencia',
  })
  assert.ok(md.startsWith('# Agullana (Alt Empordà)'))
  assert.match(md, /Codi INE: 17001/)
  assert.match(md, /Documents amb text: 128/)
  assert.match(md, /\/text\/17001\/index\.json/)
  assert.match(md, /\/text\/17001\/llms\.txt/)
  assert.match(md, /\/municipi\/17001\.md/)
  assert.match(md, /\/dades\/agullana\/novetats\.xml/)
  assert.match(md, /CC BY 4.0/)
  assert.equal(municipiMarkdown(null), null)
})
