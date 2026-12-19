// Converteix un índex global de la cerca del format 1 (un `<clau>.json` per
// porció) al format 2 (porcions dins de `paquet-<n>.bin`). El fa servir el
// desplegament quan restaura una cau anterior a la issue #60: sense això
// tornaria a tenir unes 5.000 porcions soltes i saltaria la guarda de fitxers.
// Si l'índex ja és del format 2 no fa res.

import { readFileSync, unlinkSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { empaquetador } from './lib/porcions.mjs'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DIR = resolve(process.env.MUNICIPIA_TOTHOM ?? resolve(ARREL, 'web/public/text/tothom'))
const cami = join(DIR, 'index.json')

let manifest
try {
  manifest = JSON.parse(readFileSync(cami, 'utf8'))
} catch {
  console.log(`Sense índex global a ${DIR}: res a empaquetar.`)
  process.exit(0)
}
if (manifest.paquets) {
  console.log('L’índex global ja va en paquets.')
  process.exit(0)
}

const paquet = empaquetador(DIR)
for (const clau of manifest.porcions) {
  const fitxer = join(DIR, `${clau}.json`)
  paquet.afegeix(clau, readFileSync(fitxer))
  unlinkSync(fitxer)
}
const { nombre, bytes } = paquet.tanca()
manifest.format = 2
manifest.versio = Date.now().toString(36)
manifest.paquets = paquet.paquets
writeFileSync(cami, `${JSON.stringify(manifest)}\n`)
console.log(`Índex global empaquetat: ${manifest.porcions.length} porcions en ${nombre} paquets (${(bytes / 1e6).toFixed(1)} MB).`)
