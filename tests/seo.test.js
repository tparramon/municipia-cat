import assert from 'node:assert/strict'
import test from 'node:test'
import {
  DESCRIPCIO_BASE,
  MARCA,
  ORIGEN,
  etiquetesSeo,
  metadadesMunicipi,
  metadadesRuta,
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
})

test('un municipi sense documents té una descripció honesta', () => {
  const m = metadadesMunicipi({ ine: '17001', nom: 'Agullana', comarca: null, documents: 0 })
  assert.match(m.description, /Encara no hi ha cap document transcrit/)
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
})
