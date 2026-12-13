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

test('una taula que arriba com a text d imatge es reconstrueix', () => {
  const entrada = [
    '<!-- Start of picture text -->',
    'CODI   LLOC DE TREBALL<br>F1  Secretaria-Intervenció<br>F2  Tècnic/a Mitjà (Arquitecte tècnic/a)<br>L15  Netejador/a<br><!-- End of picture text -->',
  ].join('\n')
  const sortida = reflueix(entrada)
  assert.match(sortida, /^\| CODI \| LLOC DE TREBALL \|$/m)
  assert.match(sortida, /^\| F1 \| Secretaria-Intervenció \|$/m)
  assert.match(sortida, /^\| L15 \| Netejador\/a \|$/m)
})

test('una taula de text d imatge amb tres columnes també es reconstrueix', () => {
  const entrada =
    'DATA   CONCEPTE   IMPORT<br>12/01/2025  Multa de trànsit  300,00 €<br>03/02/2025  Sancions de circulació  150,00 €'
  const sortida = reflueix(entrada)
  assert.match(sortida, /^\| 12\/01\/2025 \| Multa de trànsit \| 300,00 € \|$/m)
  assert.match(sortida, /^\| 03\/02\/2025 \| Sancions de circulació \| 150,00 € \|$/m)
})

test('si el text d imatge no és una taula, les paraules no s enganxen', () => {
  const entrada =
    '<!-- Start of picture text --><br>Acta de la sessió<br>Hi assisteixen tots els regidors<br><!-- End of picture text -->'
  const sortida = reflueix(entrada)
  assert.ok(!/sessióHi/.test(sortida), 'dues línies no poden quedar en una paraula')
  assert.match(sortida, /Acta de la sessió Hi assisteixen tots els regidors/)
})

test('les files d una taula separades per linia en blanc tornen a ser una taula', () => {
  // Es com arriba el text de les actes i de les meses de contractació: cada
  // fila és un paràgraf del PDF. Sense tornar-les a juntar, markdown en fa una
  // taula d'una fila per fila i el visor les apila.
  const entrada = [
    '| Partida | Nom | Import |',
    '',
    '| --- | --- | --- |',
    '',
    '| 01 13100 | Retribucions | 30.400,00 |',
    '',
    '| 01 21002 | Conservació | 2.200,00 |',
  ].join('\n')
  const sortida = reflueix(entrada)
  assert.equal(sortida.split('\n\n').length, 1)
  const linies = sortida.split('\n')
  assert.equal(linies.length, 4)
  assert.match(linies[1], /^\| --- \| --- \| --- \|$/)
  assert.match(linies[3], /Conservació/)
})

test('dues taules seguides amb columnes diferents no s ajunten', () => {
  const entrada = ['| A | B |', '| --- | --- |', '| 1 | 2 |', '', '| X |', '| --- |', '| 9 |'].join('\n')
  const sortida = reflueix(entrada)
  assert.equal(sortida.split('\n\n').length, 2)
})
