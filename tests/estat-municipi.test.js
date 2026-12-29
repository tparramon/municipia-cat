import assert from 'node:assert/strict'
import test from 'node:test'
import {
  atomFeed,
  butlletiDe,
  construeixEnllacos,
  construeixEstat,
  construeixFonts,
  construeixLectura,
  construeixNovetats,
  dataDeConvocatoria,
  dataDeTitol,
  documentsDeIndex,
  estatEnllac,
  hostDe,
  keyDe,
} from '../scripts/lib/estat-municipi.mjs'

const AVUI = '2026-12-24'

function doc(id, extra = {}) {
  return {
    id,
    titol: `Document ${id}`,
    estat: 'extret',
    classe: 'document',
    tipus: 'pressupost',
    ...extra,
  }
}

test('documentsDeIndex ajunta les tres llistes que pot portar un índex', () => {
  const docs = documentsDeIndex({
    documents: [{ id: 'a' }],
    ooff: [{ id: 'b' }],
    anuncis: 'no',
  })
  assert.deepEqual(
    docs.map((d) => d.id),
    ['a', 'b']
  )
  assert.equal(keyDe({ sha256: 'abc' }), 'sha:abc')
  assert.equal(keyDe({ url: 'https://bop.diba.cat/x/' }), 'url:https://bop.diba.cat/x')
  assert.equal(hostDe('https://www.bop.diba.cat/anunci/1'), 'bop.diba.cat')
  assert.equal(butlletiDe('https://ssl4.ddgi.cat/bopV1/pdf/2026/1.pdf').id, 'bop-girona')
  assert.equal(butlletiDe('https://cido.diba.cat/normativa_local/1').id, 'cido')
})

test('la lectura separa el que hem llegit del que és deute nostre i compta duplicats', () => {
  const totsDocs = [
    { doc: doc('a', { url: 'https://x.cat/a', extraccio: 'text-natiu' }), tipus: 'pressupost' },
    // Mateix document, mateixa URL i un altre cop: només compta un.
    { doc: doc('b', { url: 'https://x.cat/a', estat: 'publicada' }), tipus: 'pagina-portal' },
    // Marcat explícitament com a duplicat pel script #79.
    { doc: doc('c', { estat: 'duplicat' }), tipus: 'pagina-portal' },
    { doc: doc('d', { url: 'https://bop.diba.cat/1', estat: 'error', motiu: "No s'ha pogut llegir https://bop.diba.cat/1 ( )" }), tipus: 'pressupost' },
    { doc: doc('e', { url: 'https://bop.diba.cat/2', estat: 'error', motiu: "No s'ha pogut llegir" }), tipus: 'pressupost' },
    { doc: doc('f', { estat: 'sense-text', pendent_ocr: true }), tipus: 'pressupost' },
    { doc: doc('g', { estat: 'sense-document' }), tipus: 'pressupost' },
    // Les pàgines del portal no són documents enllaçats.
    { doc: { id: 'p', classe: 'pagina', estat: 'extret' }, tipus: 'pagina-portal' },
  ]
  const { lectura, unics } = construeixLectura(totsDocs)
  assert.equal(lectura.enllacats, 7)
  assert.equal(lectura.unics, 5)
  assert.equal(lectura.extret, 1)
  assert.equal(lectura.duplicats, 2)
  assert.equal(lectura.sense_text, 1)
  assert.equal(lectura.pendent_ocr, 1)
  assert.equal(lectura.sense_document, 1)
  // Els dos errors del mateix host i el mateix motiu net es sumen en una fila.
  assert.equal(lectura.errors.length, 1)
  assert.equal(lectura.errors[0].host, 'bop.diba.cat')
  assert.equal(lectura.errors[0].n, 2)
  assert.equal(lectura.errors[0].motiu, "No s'ha pogut llegir")
  assert.equal(unics.size, 5)
})

test('les novetats només porten dates plausibles i no posteriors a la revisió', () => {
  const unics = new Map([
    ['1', { doc: doc('a', { data: '2026-11-02', url: 'https://x' }), tipus: 'pressupost' }],
    ['2', { doc: doc('b', { data: '2026-12-18' }), tipus: 'pressupost' }],
    ['7', { doc: doc('g', { data: '2026-12-20' }), tipus: 'pressupost' }],
    ['3', { doc: doc('c', { data: '2027-01-01' }), tipus: 'pressupost' }],
    ['4', { doc: doc('d', { data: '2019' }), tipus: 'pressupost' }],
    ['5', { doc: doc('e', { data: '2026-10-01', estat: 'duplicat' }), tipus: 'pressupost' }],
    ['6', { doc: doc('f', { data: '2026-10-01', classe: 'pagina' }), tipus: 'pagina-portal' }],
  ])
  const llista = construeixNovetats({
    nom: 'Vidrà',
    ine: '17212',
    unics,
    avui: AVUI,
    revisat: '2026-12-19',
  })
  assert.deepEqual(
    llista.map((n) => n.id),
    ['b', 'a']
  )
  assert.ok(llista.every((n) => n.data <= '2026-12-19'))
})

test('el fil Atom és XML vàlid i apunta a la fitxa del municipi', () => {
  const xml = atomFeed({
    titol: 'Novetats de Vidrà · MunicipIA',
    id: 'https://municipia.cat/dades/vidra/novetats.xml',
    link: 'https://municipia.cat/municipi/17212',
    self: 'https://municipia.cat/dades/vidra/novetats.xml',
    items: [
      {
        id: 'PR-1',
        ine: '17212',
        titol: 'Pressupost & plantilla <2026>',
        data: '2026-11-27',
        resum: "Resum amb l'apòstrof",
      },
    ],
    updated: '2026-11-27',
  })
  assert.match(xml, /^<\?xml version="1.0" encoding="utf-8"\?>/)
  assert.match(xml, /<feed xmlns="http:\/\/www.w3.org\/2005\/Atom">/)
  assert.match(xml, /Pressupost &amp; plantilla &lt;2026&gt;/)
  assert.match(xml, /<link href="https:\/\/municipia.cat\/municipi\/17212\/document\/PR-1"\/>/)
  assert.match(xml, /<updated>2026-11-27T00:00:00Z<\/updated>/)
})

test('les fonts surten de les dades, dels butlletins i del graf sense duplicar-se', () => {
  const tipus = [
    {
      id: 'pagina-portal',
      font: 'portal:pagina',
      revisat: '2026-12-19',
      docs: [
        doc('p1', { url: 'https://bop.diba.cat/anunci/1', seccio: 's1' }),
        doc('p2', { url: 'https://bop.diba.cat/anunci/2', estat: 'error', seccio: 's1' }),
        doc('p3', { estat: 'extret', seccio: 's2' }),
      ],
    },
    {
      id: 'pressupost',
      font: 'aoc:ge-p-pressupostos-i-plantilles',
      revisat: '2026-12-18',
      docs: [doc('d1', { seccio: 's3' })],
    },
  ]
  const fonts = construeixFonts({
    ine: '17212',
    municipi: { nom: 'Vidrà', web: 'https://vidra.cat' },
    portal: { url: 'https://seu-e.cat/ca/web/vidra' },
    tipus,
    plensIndex: {
      revisat: '2026-12-19',
      resum: { documents: 4, amb_text: 3 },
      sessions: [{ organ: 'Ple', seccio: 's4' }],
    },
    graf: null,
    revisat: '2026-12-19',
    totsDocs: [
      { doc: doc('p1', { url: 'https://bop.diba.cat/anunci/1' }), tipus: 'pagina-portal' },
      { doc: doc('p2', { url: 'https://bop.diba.cat/anunci/2', estat: 'error' }), tipus: 'pagina-portal' },
    ],
  })
  const perId = Object.fromEntries(fonts.fonts.map((f) => [f.id, f]))
  assert.equal(perId.portal.documents, 3)
  assert.equal(perId.portal.amb_text, 2)
  assert.equal(perId['bop-barcelona'].documents, 2)
  assert.equal(perId['bop-barcelona'].amb_text, 1)
  assert.equal(perId['bop-barcelona'].errors, 1)
  assert.equal(perId['bop-barcelona'].tipus, 'butlleti')
  assert.equal(perId['ge-p-pressupostos-i-plantilles'].documents, 1)
  assert.equal(perId.plens.documents, 4)
  assert.equal(fonts.te_graf, false)
})

test('l estat combina cobertura, frescor i plens ordinaris segons la població', () => {
  const seccions = [
    { id: 'a', familia: 'f1', cobertura: 'amb-text', frescor: 'al-dia', periodicitat: 'anual', ultim: '2026-11-02', n: 10 },
    { id: 'b', familia: 'f1', cobertura: 'en-blanc', frescor: 'sense-data', periodicitat: 'anual', ultim: null, n: 0 },
    { id: 'c', familia: 'f2', cobertura: 'publicat-no-llegit', frescor: 'aturat', periodicitat: 'trimestral', ultim: '2020-01-01', n: 2 },
  ]
  const estat = construeixEstat({
    ine: '17212',
    estatLectura: { enllacats: 3, unics: 3, extret: 2 },
    fonts: { fonts: [{ tipus: 'portal-aoc', documents: 3 }] },
    seccions,
    plensIndex: {
      sessions: [
        { organ: 'Ple', tipus: 'ordinària', data: '2026-11-02' },
        { organ: 'Ple', tipus: 'ordinària', data: '2026-05-02' },
        { organ: 'Ple', tipus: 'extraordinària', data: '2026-06-02' },
        { organ: 'Junta de Govern Local', tipus: 'ordinària', data: '2026-06-03' },
      ],
    },
    població: 167,
    revisat: '2026-12-19',
    avui: AVUI,
  })
  assert.equal(estat.ajuntament.cobertura.total, 3)
  assert.equal(estat.ajuntament.cobertura.amb_text, 1)
  assert.equal(estat.ajuntament.cobertura.en_blanc, 1)
  assert.equal(estat.ajuntament.cobertura.publicat_no_llegit, 1)
  assert.equal(estat.ajuntament.frescor.ultim_document, '2026-11-02')
  assert.equal(estat.ajuntament.frescor.plens.minim_legal_any, 4)
  // Només compten les 2 ordinàries del Ple, no l'extraordinària ni la Junta.
  assert.deepEqual(estat.ajuntament.frescor.plens.per_any, [{ any: 2026, sessions: 2 }])
  assert.equal(estat.ajuntament.frescor.plens.ultima_sessio, '2026-11-02')
  assert.equal(estat.municipia.lectura.extret, 2)
})

test('el duplicat es reconeix encara que el portal desi el sha256 escurçat', () => {
  const sencer = 'f81d57e0aa203b95e472e4facd5325122bf365c21ad4e20178aacc7b949b0f52'
  assert.equal(keyDe({ sha256: sencer }), keyDe({ sha256: sencer.slice(0, 16) }))
  assert.equal(
    keyDe({ url: 'https://exemple.cat/Acta.PDF/' }),
    keyDe({ url: 'https://exemple.cat/acta.pdf' })
  )
  assert.equal(keyDe({}), null)
})

test('la data de la convocatòria surt del camp o del títol quan el portal només diu l any', () => {
  const avui = '2026-12-27'
  // Balenyà: el camp `data` és només «2026» i la sessió és al títol.
  assert.equal(
    dataDeConvocatoria(
      { data: '2026', titol: 'Convocatòria Ple 27 de juliol 2026' },
      { avui }
    ),
    '2026-07-27'
  )
  assert.equal(
    dataDeTitol('Ordre del dia de la sessió ordinària del Ple de 23-01-26'),
    '2026-01-23'
  )
  assert.equal(dataDeTitol('Ple del dia 26 de febrer de 2025'), '2025-02-26')
  assert.equal(dataDeTitol('Sessió sense data'), null)
  assert.equal(dataDeTitol('32 de març de 2026'), null)
  // Si el camp ja porta una data completa i plausible, mana el camp.
  assert.equal(
    dataDeConvocatoria({ data: '2026-11-30', titol: 'Convocatòria Ple 27 de juliol 2026' }, { avui }),
    '2026-11-30'
  )
  // Una data futura no és creïble i es descarta.
  assert.equal(dataDeConvocatoria({ data: '2027-01-15' }, { avui }), null)
})

test('l estat marca el ple convocat sense acta publicada', () => {
  const seccions = [
    { id: 'a', familia: 'f1', cobertura: 'amb-text', frescor: 'al-dia', periodicitat: 'sessio', ultim: '2026-05-25', n: 10 },
  ]
  const plensIndex = {
    sessions: [
      { organ: 'Ple', tipus: 'ordinària', data: '2026-05-25' },
      { organ: 'Ple', tipus: 'ordinària', data: '2026-03-30' },
      { organ: 'Ple', tipus: 'ordinària', data: '2026-01-26' },
    ],
  }
  const ambForat = construeixEstat({
    ine: '08017',
    estatLectura: { enllacats: 3, unics: 3, extret: 3 },
    fonts: { fonts: [] },
    seccions,
    plensIndex,
    convocatories: ['2026-07-27', '2026-09-28', '2026-11-30'],
    població: 4021,
    revisat: '2026-12-27',
    avui: '2026-12-27',
  })
  const p = ambForat.ajuntament.frescor.plens
  assert.equal(p.ultima_sessio, '2026-05-25')
  assert.equal(p.ultima_acta, '2026-05-25')
  assert.equal(p.ultima_convocatoria, '2026-11-30')
  assert.equal(p.convocatoria_sense_acta, true)
  assert.deepEqual(p.convocatories_sense_acta, ['2026-07-27', '2026-09-28', '2026-11-30'])

  // Si l'acta d'extraordinària és posterior a la convocatòria, no hi ha forat.
  const senseForat = construeixEstat({
    ine: '08017',
    estatLectura: { enllacats: 3, unics: 3, extret: 3 },
    fonts: { fonts: [] },
    seccions,
    plensIndex: {
      sessions: [
        { organ: 'Ple', tipus: 'ordinària', data: '2026-09-28' },
        { organ: 'Ple', tipus: 'extraordinària', data: '2026-10-26' },
      ],
    },
    convocatories: ['2026-07-27', '2026-09-28', '2026-10-26'],
    població: 4021,
    revisat: '2026-12-27',
    avui: '2026-12-27',
  })
  assert.equal(senseForat.ajuntament.frescor.plens.convocatoria_sense_acta, false)
  assert.deepEqual(senseForat.ajuntament.frescor.plens.convocatories_sense_acta, [])
  // El mínim legal continua comptant només les ordinàries.
  assert.deepEqual(senseForat.ajuntament.frescor.plens.per_any, [{ any: 2026, sessions: 1 }])
})

test('una convocatòria a l índex de plens no compta com a sessió ni com a acta', () => {
  const seccions = [
    { id: 'a', familia: 'f1', cobertura: 'amb-text', frescor: 'al-dia', periodicitat: 'sessio', ultim: '2026-09-28', n: 5 },
  ]
  const estat = construeixEstat({
    ine: '08183',
    estatLectura: { enllacats: 3, unics: 3, extret: 3 },
    fonts: { fonts: [] },
    seccions,
    plensIndex: {
      sessions: [
        { organ: 'Ple', tipus: 'ordinària', data: '2026-09-28' },
        {
          organ: 'Ple',
          tipus: 'ordinària',
          data: '2026-11-17',
          seccio: 'accio-de-govern-i-normativa/accio-de-govern-i-grups-politics/convocatories-de-sessions-del-ple',
          documents: [{ id: 'doc--x--convocatories-de-sessions-del-ple--1', titol: 'Convocatòria' }],
        },
        {
          // Convocatòria i acta el mateix dia: fusionada, sí que compta.
          organ: 'Ple',
          tipus: 'ordinària',
          data: '2026-07-27',
          seccio: 'accio-de-govern-i-normativa/accio-de-govern-i-grups-politics/convocatories-de-sessions-del-ple',
          documents: [
            { id: 'doc--x--convocatories-de-sessions-del-ple--2', titol: 'Convocatòria' },
            { id: 'doc--x--actes-de-ple--2', titol: 'Acta' },
          ],
        },
      ],
    },
    convocatories: ['2026-07-27', '2026-11-17'],
    població: 6937,
    revisat: '2026-12-27',
    avui: '2026-12-27',
  })
  const p = estat.ajuntament.frescor.plens
  // 2 actes ordinàries (28/09 i 27/07), no la convocatòria del 17/11.
  assert.deepEqual(p.per_any, [{ any: 2026, sessions: 2 }])
  assert.equal(p.ultima_sessio, '2026-09-28')
  assert.equal(p.ultima_acta, '2026-09-28')
  assert.equal(p.ultima_convocatoria, '2026-11-17')
  assert.equal(p.convocatoria_sense_acta, true)
  assert.deepEqual(p.convocatories_sense_acta, ['2026-11-17'])
})

test('els enllaços trencats i els edictes retirats es compten a part dels errors de lectura', () => {
  const totsDocs = [
    {
      doc: doc('a', {
        url: 'https://www.x.cat/a.pdf',
        estat: 'error',
        data: '2024-05-01',
        motiu:
          "No s'ha pogut llegir https://www.x.cat/a.pdf (https://www.x.cat/a.pdf: HTTP Error 404: Not Found)",
      }),
      tipus: 'pressupost',
    },
    {
      doc: doc('b', {
        url: 'https://dibaaps.diba.cat/b.pdf',
        estat: 'error',
        data: '2019-01-02',
        error: "No s'ha pogut llegir https://dibaaps.diba.cat/b.pdf (HTTP Error 410: Gone)",
      }),
      tipus: 'ordenances-reguladores',
    },
    {
      doc: doc('c', {
        url: 'https://tauler.seu-e.cat/c',
        estat: 'error',
        motiu: "L'edicte ja no és visible al tauler (retirat): https://tauler.seu-e.cat/c",
      }),
      tipus: 'actes-de-ple',
    },
    {
      doc: doc('d', {
        url: 'https://bop.diba.cat/1',
        estat: 'error',
        motiu: "No s'ha pogut llegir https://bop.diba.cat/1 (timeout)",
      }),
      tipus: 'pressupost',
    },
    // La mateixa URL que el primer: no es compta dues vegades.
    {
      doc: doc('e', { url: 'https://www.x.cat/a.pdf', estat: 'error', motiu: 'HTTP Error 404: Not Found' }),
      tipus: 'pagina-portal',
    },
  ]
  const { lectura, unics } = construeixLectura(totsDocs)
  // Només el timeout és un error de lectura nostre: el 404, el 410 i l'edicte
  // retirat són enllaços morts i no s'hi tornen a comptar.
  assert.equal(lectura.errors.length, 1)
  assert.equal(lectura.errors[0].n, 1)
  assert.equal(estatEnllac({ estat: 'error', motiu: 'HTTP Error 404: Not Found' }), 'trencat')
  assert.equal(estatEnllac({ estat: 'error', motiu: 'HTTP Error 403: Forbidden' }), null)

  const enllacos = construeixEnllacos(unics, { avui: '2026-12-29' })
  assert.equal(enllacos.trencats, 2)
  assert.equal(enllacos.retirats, 1)
  assert.equal(enllacos.generat, '2026-12-29')
  assert.deepEqual(enllacos.hosts, [
    { host: 'dibaaps.diba.cat', n: 1 },
    { host: 'x.cat', n: 1 },
  ])
  assert.deepEqual(enllacos.per_tipus, [
    { tipus: 'ordenances-reguladores', n: 1 },
    { tipus: 'pressupost', n: 1 },
  ])
  // La llista va de més recent a més antiga.
  assert.equal(enllacos.enllacos[0].url, 'https://www.x.cat/a.pdf')
  assert.equal(enllacos.enllacos[1].url, 'https://dibaaps.diba.cat/b.pdf')
})
