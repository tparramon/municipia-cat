import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import test from 'node:test'
import { NOMS_TIPUS, nomTipus, tipusDominant } from '../web/src/lib/tipus.js'

// El nom visible dels tipus i el «tipus dominant» els fan servir l'índex, les
// estadístiques i la web. Si això es trenca no peta res: la portada i la fitxa
// del municipi ensenyen un identificador on hauria d'haver un nom.

test('cada tipus de document del corpus té nom visible', () => {
  const carpeta = new URL('../dades/', import.meta.url)
  const tipus = readdirSync(carpeta, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('.'))
    .map((d) => d.name)
    // `portals` es el graf de fonts i `pagina-portal`/`pagina-web`/`pagina-sede`
    // son els llocs on l'ajuntament publica (portal de l'AOC, web municipal i
    // seu d'espublico): cap dels quatre no es un tipus de document.
    .filter(
      (nom) => !['portals', 'pagina-portal', 'pagina-web', 'pagina-sede'].includes(nom)
    )
  const sense = tipus.filter((nom) => !NOMS_TIPUS[nom])
  assert.deepEqual(sense, [], 'tipus del corpus sense nom a NOMS_TIPUS')
})

test('un tipus desconegut es mostra tal qual, no buit', () => {
  assert.equal(nomTipus('tipus-que-no-existeix'), 'tipus-que-no-existeix')
  assert.equal(nomTipus('actes-de-ple'), 'Actes de Ple')
  // El nom alternatiu (el de la secció del portal) només s'usa si cal.
  assert.equal(nomTipus('desconegut', 'Un altre nom'), 'Un altre nom')
})

test('el tipus dominant és el que té més documents', () => {
  assert.deepEqual(tipusDominant({ pressupost: 12, 'actes-de-ple': 40 }), {
    id: 'actes-de-ple',
    nom: 'Actes de Ple',
    documents: 40,
  })
  // Un municipi sense documents no té tipus dominant.
  assert.equal(tipusDominant(undefined), null)
  assert.equal(tipusDominant({}), null)
})
