import assert from 'node:assert/strict'
import { test } from 'node:test'
import { comparacioSemblant, contextComarca, resumPerComarca } from '../web/src/lib/comarques.js'

// Tres municipis d'una comarca i un d'una altra: un de revisat i amb
// documents, un de revisat sense documents i un que encara no s'ha mirat.
const municipis = [
  { ine: '08001', nom: 'Alfa', comarca: 'Pla', provincia: 'Barcelona', poblacio: 1000 },
  { ine: '08002', nom: 'Beta', comarca: 'Pla', provincia: 'Barcelona', poblacio: 500 },
  { ine: '08003', nom: 'Gamma', comarca: 'Pla', provincia: 'Barcelona', poblacio: 300 },
  { ine: '17001', nom: 'Delta', comarca: 'Munt', provincia: 'Girona', poblacio: 200 },
]

const resums = {
  '08001': { seccions: 100, amb_dades: 30, amb_pagina: 10, documents: 60, pagines: 400 },
  '08002': { seccions: 100, amb_dades: 0, amb_pagina: 0, documents: 0, pagines: 0 },
  // 08003 no hi és: no s'ha revisat mai.
  '17001': { seccions: 100, amb_dades: 5, amb_pagina: 0, documents: 8, pagines: 20 },
}

test('la cobertura de la comarca és la suma de seccions, no la mitjana de municipis', () => {
  const [munt, pla] = resumPerComarca(municipis, resums)
  assert.equal(munt.comarca, 'Munt')
  assert.equal(pla.comarca, 'Pla')
  // Pla: 30 seccions amb documents sobre 200 seccions revisades (100 + 100).
  // Gamma no compta al denominador perquè no s'ha revisat. Les 10 seccions que
  // només tenen el text de la pàgina oficial no hi entren: la cobertura compta
  // documents, no plantilla.
  assert.equal(pla.cobertura, 15)
  assert.equal(pla.municipis, 3)
  // Beta té resum però cap secció amb contingut: compta al denominador de la
  // cobertura i no com a revisat, que és el que diu «aquest portal s'ha mirat i
  // no hi havia res».
  assert.equal(pla.revisats, 1)
  assert.equal(pla.documents, 60)
  assert.equal(munt.cobertura, 5)
})

test('la mitjana de documents només compta els municipis que en tenen', () => {
  const [, pla] = resumPerComarca(municipis, resums)
  assert.equal(pla.ambDocuments, 1)
  // Amb un segon municipi amb documents, la mitjana és entre els dos que en
  // tenen: Beta (0) i Gamma (no revisat) no hi entren.
  const context = contextComarca({
    ine: '08001',
    comarca: 'Pla',
    municipis,
    resums: {
      ...resums,
      '08002': { seccions: 100, amb_dades: 12, amb_pagina: 0, documents: 20, pagines: 90 },
    },
  })
  assert.equal(context.mitjanaDocuments, 40)
  assert.equal(context.ambDocuments, 2)
  assert.equal(context.posicio, 1)
  assert.equal(context.municipis, 3)
})

test('els veïns no inclouen el municipi propi i van de més a menys documents', () => {
  const extra = {
    ...resums,
    '08002': { seccions: 100, amb_dades: 12, amb_pagina: 0, documents: 20, pagines: 90 },
    '08003': { seccions: 100, amb_dades: 3, amb_pagina: 0, documents: 5, pagines: 12 },
  }
  const context = contextComarca({
    ine: '08002',
    comarca: 'Pla',
    municipis,
    resums: extra,
    veins: 2,
  })
  assert.equal(context.posicio, 2)
  assert.equal(context.veins.length, 2)
  assert.deepEqual(
    context.veins.map((v) => v.ine),
    ['08001', '08003']
  )
})

test('una comarca d’un sol municipi no té context', () => {
  assert.equal(
    contextComarca({ ine: '17001', comarca: 'Munt', municipis: [municipis[3]], resums }),
    null
  )
  assert.equal(contextComarca({ ine: '08001', comarca: null, municipis, resums }), null)
})

test('sense dos municipis que es puguin comparar no hi ha context', () => {
  // Només Alfa té documents i només Alfa s'ha revisat: una mitjana d'un sol
  // municipi no diu res.
  assert.equal(
    contextComarca({
      ine: '08001',
      comarca: 'Pla',
      municipis: municipis.slice(0, 2),
      resums: { '08001': resums['08001'], '08002': resums['08002'] },
    }),
    null
  )
})

test('la comparació només barreja la mateixa comarca i la mateixa franja de població', () => {
  const municipis = [
    { ine: '08001', nom: 'Alfa', comarca: 'Pla', poblacio: 1200 },
    { ine: '08002', nom: 'Beta', comarca: 'Pla', poblacio: 1500 },
    { ine: '08003', nom: 'Gamma', comarca: 'Pla', poblacio: 300 }, // una altra franja
    { ine: '17001', nom: 'Delta', comarca: 'Munt', poblacio: 1300 }, // una altra comarca
  ]
  const resums = {
    '08001': { documents: 40, cob: 40, fres: 20, lect: 90, fonts: 4, plens_any: 6 },
    '08002': { documents: 20, cob: 20, fres: 10, lect: 80, fonts: 2, plens_any: 4 },
    '08003': { documents: 999, cob: 99, fres: 99, lect: 99, fonts: 9, plens_any: 12 },
    '17001': { documents: 999, cob: 99, fres: 99, lect: 99, fonts: 9, plens_any: 12 },
  }
  const c = comparacioSemblant({ ine: '08001', municipi: municipis[0], municipis, resums })
  assert.equal(c.franja.id, '500-2k')
  assert.equal(c.ambDocuments, 1)
  assert.deepEqual(c.veins.map((m) => m.nom), ['Beta'])
  assert.equal(c.mitjanes.cob, 20)
  assert.equal(c.mitjanes.fonts, 2)
})
