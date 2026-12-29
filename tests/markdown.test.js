import assert from 'node:assert/strict'
import test from 'node:test'
import { renderitza } from '../web/src/lib/markdown.js'

// El text dels documents ve de PDFs i portals de tercers i es pinta amb
// `v-html`. Aquests tests vigilen que res del que arriba no es converteixi en
// codi que corri al nostre domini.

test('un enllaç javascript: o data: no arriba al navegador', () => {
  for (const dolent of [
    '[x](javascript:alert(1))',
    '[x](JavaScript:alert(1))',
    '[x](data:text/html,<script>alert(1)</script>)',
    '![i](javascript:alert(1))',
  ]) {
    const html = renderitza(dolent)
    assert.equal(/javascript:|data:/i.test(html), false, `${dolent} → ${html}`)
    assert.equal(/(href|src)="#"/.test(html), true, `${dolent} → ${html}`)
  }
})

test('els enllaços normals es queden com són', () => {
  assert.equal(
    renderitza('[portal](https://seu-e.cat/ca/web/balenya)'),
    '<p><a href="https://seu-e.cat/ca/web/balenya">portal</a></p>\n'
  )
  assert.equal(renderitza('[fitxa](/municipi/08067)'), '<p><a href="/municipi/08067">fitxa</a></p>\n')
  assert.equal(renderitza('[correu](mailto:a@b.cat)'), '<p><a href="mailto:a@b.cat">correu</a></p>\n')
})

test('l HTML cru del text no es pinta', () => {
  assert.equal(renderitza('<script>alert(1)</script>'), '')
  assert.equal(renderitza('<img src=x onerror=alert(1)>'), '')
  assert.equal(renderitza('<a href="javascript:alert(1)">y</a>'), '<p>y</p>\n')
})

test('les taules es desplacen dins d’un marc amb regió', () => {
  const html = renderitza('| A | B |\n|---|---|\n| 1 | 2 |')
  assert.match(html, /^<div class="taula-marc" tabindex="0" role="region" aria-label="Taula del document"><table>/)
  assert.match(html, /<\/table><\/div>\n?$/)
})

test('les marques de pàgina es converteixen en ancoratges', () => {
  const html = renderitza('Text.\n\n**[AB-1 · p. 3]**\n\nMés text.')
  assert.match(html, /id="p3"/)
  assert.match(html, /data-pagina="3"/)
})
