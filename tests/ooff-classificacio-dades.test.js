import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { test } from 'node:test'
import { carregaCataleg } from '../scripts/lib/ooff-classifica.mjs'

const ARREL = new URL('..', import.meta.url).pathname
const SECCIO =
  'accio-de-govern-i-normativa/normativa-plans-i-programes/ordenances-fiscals'
const ORIGENS = ['ordenances-fiscals', 'pagina-portal', 'pagina-web', 'pagina-sede']

// El procés de refactorització: quan puja la versió del catàleg, tots els
// `_index.json` d'ordenances fiscals s'han de tornar a passar amb
// `municipia.classifica --tots`. Aquesta prova és la xarxa que sol revisar-ho.
test('tots els documents d ordenances fiscals porten la classificació vigent', () => {
  const versio = carregaCataleg().versio
  let revisats = 0
  for (const origen of ORIGENS) {
    const base = resolve(ARREL, 'dades', origen)
    if (!existsSync(base)) continue
    for (const entrada of readdirSync(base, { withFileTypes: true })) {
      if (!entrada.isDirectory()) continue
      const cami = resolve(base, entrada.name, '_index.json')
      if (!existsSync(cami)) continue
      const index = JSON.parse(readFileSync(cami, 'utf8'))
      const llistes = ['documents', 'ooff', 'anuncis']
      for (const clau of llistes) {
        for (const doc of index[clau] ?? []) {
          if (!doc || typeof doc !== 'object') continue
          if (clau === 'documents') {
            if (doc.classe === 'pagina') continue
            const esOoff =
              origen === 'ordenances-fiscals' ||
              doc.seccio === SECCIO ||
              (doc.seccions ?? []).includes(SECCIO)
            if (!esOoff) continue
          } else if (origen !== 'ordenances-fiscals') continue
          revisats += 1
          assert.ok(doc.classificacio, `${origen}/${entrada.name} ${doc.id}: sense classificació`)
          assert.equal(
            doc.classificacio.versio_cataleg,
            versio,
            `${origen}/${entrada.name} ${doc.id}: classificació de la versió ${doc.classificacio.versio_cataleg}, cal ${versio}`
          )
        }
      }
    }
  }
  assert.ok(revisats > 1000, `només ${revisats} documents revisats`)
})
