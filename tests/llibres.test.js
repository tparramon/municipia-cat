import assert from 'node:assert/strict'
import test from 'node:test'
import { anyDePlens, resumSessions, teActa, uneixSessions } from '../web/src/lib/estat.js'
import { taulesDeFulls } from '../web/src/lib/text.js'
import { titolNet } from '../web/src/lib/titols.js'
import { aNom, deNom, nomMunicipi, tipografia } from '../web/src/lib/noms.js'
import { aData, aNumero, esAdreca, textCela } from '../web/src/lib/columnes.js'
import { COSTAT, posicioAlMapa, radi } from '../web/src/lib/mapa.js'
import { buidaCau, carregaJson, haFallat } from '../web/src/lib/carrega.js'
import { comptaDocuments, contingutSeccio } from '../web/src/lib/seccions.js'

test('l’any de plens no és mai l’any en curs', () => {
  assert.equal(anyDePlens('2026-12-29'), 2025)
  assert.equal(anyDePlens('2027-02-15'), 2025)
  assert.equal(anyDePlens('2027-04-01'), 2026)
})

test('una convocatòria no compta com a sessió celebrada', () => {
  assert.equal(teActa({ amb_acta: true }), true)
  assert.equal(teActa({ documents: [{ id: 'actes-de-ple/2026-05' }] }), true)
  assert.equal(teActa({ seccio: 'accio-de-govern/convocatories-de-sessions-del-ple' }), false)
  assert.equal(teActa({ seccio: 'accio-de-govern/plens' }), true)
})

test('uneixSessions ajunta convocatòria i acta del mateix ple', () => {
  const convocatoria = {
    data: '2026-05-12', organ: 'Ple', numero: '5/2026',
    seccio: 'accio-de-govern/convocatories-de-sessions-del-ple',
    documents: [{ id: 'convocatoria-5', url: 'https://a/5.pdf' }],
  }
  const acta = {
    data: '2026-05-12', organ: 'Ple', origen: 'actes',
    documents: [{ id: 'actes-de-ple/2026-05-12', url: 'https://a/acta.pdf' }],
  }
  const unides = uneixSessions([convocatoria, acta])
  assert.equal(unides.length, 1)
  assert.equal(unides[0].documents.length, 2)
  assert.equal(unides[0].amb_acta, true)
  assert.equal(unides[0].numero, '5/2026')
})

test('dues sessions del mateix camí el mateix dia són dues sessions', () => {
  const a = { data: '2026-05-12', organ: 'Ple', origen: 'actes', documents: [{ id: 'actes-de-ple/a' }] }
  const b = { data: '2026-05-12', organ: 'Ple', origen: 'actes', documents: [{ id: 'actes-de-ple/b' }] }
  assert.equal(uneixSessions([a, b]).length, 2)
  // Una junta de govern no es fusiona amb un ple.
  const junta = { data: '2026-05-12', organ: 'Junta de Govern', origen: 'actes', documents: [{ id: 'j' }] }
  assert.equal(uneixSessions([a, junta]).length, 2)
})

test('resumSessions compta sessions, documents i ordres del dia', () => {
  const resum = resumSessions([
    { any: '2026', documents: [{ id: 'a' }, { id: 'b' }], ordre_del_dia: true },
    { any: '2026', documents: [] },
    { any: '2025', documents: [{ id: 'c' }] },
  ], { sense_data: 1 })
  assert.equal(resum.sessions, 3)
  assert.equal(resum.amb_documents, 2)
  assert.equal(resum.documents, 3)
  assert.equal(resum.amb_ordre_del_dia, 1)
  assert.deepEqual(resum.anys, { 2025: 1, 2026: 2 })
  assert.equal(resum.sense_data, 1)
})

test('tres files de full de càlcul amb les mateixes cel·les són una taula', () => {
  const text = 'Codi | Data | Import\n\n1001 | 2026-01-02 | 12,50\n\n1002 | 2026-02-03 | 30,00\n\nText normal.'
  const sortida = taulesDeFulls(text)
  assert.match(sortida, /^\| Codi \| Data \| Import \|\n\| --- \| --- \| --- \|\n\| 1001/)
  assert.match(sortida, /\n\nText normal\.$/)
  // Dues files no són prou per fer-ne una taula.
  assert.equal(taulesDeFulls('a | b\n\nc | d'), 'a | b\n\nc | d')
})

test('titolNet neteja noms de fitxer, sufixos i el buit «View»', () => {
  assert.equal(titolNet('ordenanca_fiscal_1_signed.pdf'), 'Ordenanca fiscal 1')
  assert.equal(titolNet('View', { url: 'https://x.cat/ordenances/ordenanca-fiscal-2026.pdf' }), 'Ordenanca fiscal-2026')
  assert.equal(titolNet('Acta del Ple ordinària del 5 de octubre (BOPB 0)'), 'Acta del Ple ordinari del 5 d’octubre')
  assert.equal(titolNet(null), 'Document sense títol')
})

test('els noms dels municipis porten l’article que els toca', () => {
  assert.equal(nomMunicipi('Escala', '17014'), 'l’Escala')
  assert.equal(nomMunicipi('Escala', '17014', { inici: true }), 'L’Escala')
  assert.equal(nomMunicipi('Vic', '08298'), 'Vic')
  assert.equal(deNom('Vic', '08298'), 'de Vic')
  assert.equal(deNom('Olot', '17114'), 'd’Olot')
  assert.equal(deNom('Escala', '17014'), 'de l’Escala')
  assert.equal(deNom('Masnou', '08118'), 'del Masnou')
  assert.equal(aNom('Escala', '17014'), 'a l’Escala')
  assert.equal(aNom('Masnou', '08118'), 'al Masnou')
  assert.equal(tipografia('Castell d\'Aro'), 'Castell d’Aro')
})

test('les cel·les de les taules es normalitzen per ensenyar-les', () => {
  assert.equal(aNumero('1.234,56'), 1234.56)
  assert.equal(aNumero('1024637.14'), 1024637.14)
  assert.equal(aNumero('12,5'), 12.5)
  assert.equal(aNumero('abc'), null)
  assert.equal(aData('29/12/2026'), '2026-12-29')
  assert.equal(aData('2026-12-29T10:00:00'), '2026-12-29')
  assert.equal(esAdreca('https://a.cat/x.pdf'), true)
  assert.equal(esAdreca('no'), false)
  assert.equal(textCela('instal?lacions', 'descripcio'), 'instal·lacions')
})

test('el mapa posa cada municipi dins del quadrat i escala l’àrea', () => {
  const vic = posicioAlMapa({ lat: 41.93, lon: 2.25 })
  assert.ok(vic.x > 0 && vic.x < COSTAT && vic.y > 0 && vic.y < COSTAT)
  assert.deepEqual(posicioAlMapa({}), {})
  assert.equal(radi(100, 100), 20)
  assert.equal(radi(0, 100), 3)
  assert.ok(radi(25, 100) < radi(100, 100) && radi(25, 100) > radi(0, 100))
})

test('un fitxer que falta es desa com a buit i una fallada es pot reintentar', async () => {
  const original = globalThis.fetch
  buidaCau()
  let crides = 0
  globalThis.fetch = async (cami) => {
    if (cami === '/absent.json') return { status: 404, ok: false, headers: { get: () => null } }
    crides += 1
    if (crides <= 2) throw new Error('xarxa')
    return { status: 200, ok: true, headers: { get: () => 'application/json' }, json: async () => ({ ok: true }) }
  }
  try {
    assert.equal(await carregaJson('/absent.json'), null)
    assert.equal(haFallat('/absent.json'), false)
    assert.equal(await carregaJson('/falla.json'), null)
    assert.equal(haFallat('/falla.json'), true)
    // Després d'una fallada no es queda el null: la propera vegada ho torna a provar.
    assert.deepEqual(await carregaJson('/falla.json'), { ok: true })
    assert.equal(haFallat('/falla.json'), false)
  } finally {
    globalThis.fetch = original
    buidaCau()
  }
})

test('comptaDocuments i contingutSeccio diuen quan una secció està en blanc', () => {
  assert.equal(comptaDocuments(1), '1 document')
  assert.equal(comptaDocuments(0), '0 documents')
  assert.equal(comptaDocuments(1200), '1.200 documents')
  assert.equal(contingutSeccio({ n: 0, taules: [] }), '')
  assert.equal(contingutSeccio({ n: 3, taules: [] }), '3 documents')
  assert.equal(contingutSeccio({ n: 0, taules: [{}] }), 'taula')
  assert.equal(contingutSeccio({ n: 6, taules: [{}] }), 'taula i 6 documents')
})
