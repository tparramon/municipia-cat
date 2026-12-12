import assert from 'node:assert/strict'
import { test } from 'node:test'
import { reflueix } from '../web/src/lib/text.js'

test('uneix salts de linia tous dins d un paragraf', () => {
  const entrada = 'Aixo es una frase\nque continua a la linia seguent.'
  assert.equal(reflueix(entrada), 'Aixo es una frase que continua a la linia seguent.')
})

test('no uneix quan la linia anterior tanca frase', () => {
  const entrada = 'Primera frase.\nSegona frase.'
  assert.equal(reflueix(entrada), 'Primera frase.\nSegona frase.')
})

test('un article es converteix en titol i no s enganxa al cos', () => {
  const entrada =
    'Article 1. Fonament i naturalesa\nA l empara del previst a la llei.\nArticle 2. Fet imposable\nConstitueix el fet imposable.'
  const sortida = reflueix(entrada)
  assert.match(sortida, /^#### Article 1\. Fonament i naturalesa/m)
  assert.match(sortida, /^#### Article 2\. Fet imposable/m)
  assert.equal(sortida.includes('naturalesa A l empara'), false)
})

test('un llistat numeric queda separat del paragraf anterior', () => {
  const entrada = 'Constitueix el fet imposable\n1. Primer supòsit.\n2. Segon supòsit.'
  const sortida = reflueix(entrada)
  assert.equal(sortida, 'Constitueix el fet imposable\n\n1. Primer supòsit.\n2. Segon supòsit.')
})

test('no parteix un llistat numeric en dues llistes', () => {
  const entrada = '1. Primer.\n2. Segon.\n3. Tercer.'
  assert.equal(reflueix(entrada), entrada)
})

test('les taules no es toquen', () => {
  const entrada = '| Concepte | Import |\n|---|---|\n| Aigua | 10,00 |'
  assert.equal(reflueix(entrada), entrada)
})

test('no canvia cap paraula del text original', () => {
  const entrada = 'Article 3. Subjectes passius\n1. Són subjectes passius les persones físiques.'
  const paraules = (t) => t.replace(/#/g, '').split(/\s+/).filter(Boolean)
  assert.deepEqual(paraules(reflueix(entrada)), paraules(entrada))
})

test('treu les marques d estil de les taules pero no el text', () => {
  const entrada = '| `AVINYO` | `<br>IMPOST` |\n|---|---|\n| `NET` | `02/04/2011` |'
  const sortida = reflueix(entrada)
  assert.ok(!sortida.includes('`'), 'no hi ha d haver backticks')
  assert.ok(!sortida.includes('<br>'), 'no hi ha d haver <br>')
  assert.ok(sortida.includes('AVINYO'))
  assert.ok(sortida.includes('02/04/2011'))
})

test('un text amb articles i llistes no queda en un sol bloc', () => {
  const entrada =
    'Article 1. Fonament\nA l empara del que disposa la llei.\nArticle 2. Ambit\n1. Aquest primer.\n2. Aquest segon.'
  const sortida = reflueix(entrada)
  assert.equal(sortida.split('\n\n').filter((b) => b.startsWith('####')).length, 2)
  assert.ok(sortida.includes('\n\n1. Aquest primer.'))
})
