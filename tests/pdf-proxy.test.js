import assert from 'node:assert/strict'
import test from 'node:test'

import { esTauler, permes, resolTauler } from '../lib/pdf-hosts.mjs'

// El visor de PDF demana els documents a `/api/pdf?url=…`, que només serveix
// orígens de la llista blanca. Els edictes del tauler electrònic de l'AOC hi
// entren per l'API: la URL que desa l'índex és estable i l'API dona la signada
// (calaix S3) que caduca.

const INFO = 'https://tauler.seu-e.cat/api/documents/32e05cef-a13f-48ec-9fdf-1b8c8c4c3eaf/info?ens=2520750006'
const SIGNAT = 'https://desal-pro-download-bucket.s3.eu-west-1.amazonaws.com/x?X-Amz-Signature=abc'

test('els origins del tauler i del calaix son permesos', () => {
  assert.ok(permes(INFO))
  assert.ok(permes(SIGNAT))
  assert.ok(esTauler(INFO))
})

test('una URL qualsevol del tauler no es tracta com a document', () => {
  assert.ok(!esTauler('https://tauler.seu-e.cat/detall?idEns=2514620002&idEdicte=599317'))
  assert.ok(!esTauler('https://tauler.seu-e.cat/api/documents/32e05cef-a13f-48ec-9fdf-1b8c8c4c3eaf'))
})

test('la URL estable del tauler es resol a la signada', async () => {
  const vell = globalThis.fetch
  globalThis.fetch = async (url) => {
    assert.equal(url, INFO)
    return new Response(JSON.stringify({ codiResposta: 0, url: SIGNAT }), {
      headers: { 'content-type': 'application/json' },
    })
  }
  try {
    assert.equal(await resolTauler(INFO), SIGNAT)
  } finally {
    globalThis.fetch = vell
  }
})

test('si el tauler no dona document es queda en null', async () => {
  const vell = globalThis.fetch
  globalThis.fetch = async () => new Response('{}', { status: 200 })
  try {
    assert.equal(await resolTauler(INFO), null)
  } finally {
    globalThis.fetch = vell
  }
})
