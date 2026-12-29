#!/usr/bin/env node
// Genera les siluetes de les 43 comarques que acompanya el mapa de la portada.
//
// La font és el GeoJSON oficial de divisions administratives de l'ICGC
// (divisions-administratives-v2r2, comarques a 1:1.000.000):
//   https://datacloud.icgc.cat/datacloud/divisions-administratives/json/divisions-administratives-v2r2-20260120.zip
//   https://catalegs.ide.cat/geonetwork/srv/cat/catalog.search#/metadata/divisions-administratives-v2r2-20260120
// Es projecta amb la mateixa funció que els municipis (posicioAlMapa), es
// simplifica amb Douglas-Peucker a una tolerància d'una unitat del mapa (al
// mòbil és menys d'un terç de píxel) i s'escriu un sol camí SVG per comarca.
//
// Ús: node scripts/genera-comarques-mapa.mjs <fitxer.geojson>
// El fitxer no es guarda al repositori: es baixa del zip de l'ICGC.

import { readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { posicioAlMapa } from '../web/src/lib/mapa.js'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const SORTIDA = resolve(ARREL, 'web/src/lib/comarques-mapa.js')

// Una unitat del mapa fa 0,35 px al mòbil i 0,7 px a l'ordinador.
const TOLERANCIA = 1.5
// Anells més petits que això (en unitats del mapa, al quadrat) no es veuen.
const AREA_MINIMA = 8

// El directori diu «Aran»; l'ICGC diu «Val d'Aran».
const NOMS = { "Val d'Aran": 'Aran' }

function distanciaPuntSegment([px, py], [ax, ay], [bx, by]) {
  const dx = bx - ax
  const dy = by - ay
  if (dx === 0 && dy === 0) return Math.hypot(px - ax, py - ay)
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)))
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy))
}

// Douglas-Peucker iteratiu: una comarca pot tenir milers de punts i la
// recursió no és necessària.
function simplifica(punts, tolerancia) {
  if (punts.length <= 3) return punts
  const guardats = new Uint8Array(punts.length)
  guardats[0] = 1
  guardats[punts.length - 1] = 1
  const piles = [[0, punts.length - 1]]
  while (piles.length) {
    const [inici, fi] = piles.pop()
    let maxim = 0
    let on = -1
    for (let i = inici + 1; i < fi; i++) {
      const d = distanciaPuntSegment(punts[i], punts[inici], punts[fi])
      if (d > maxim) {
        maxim = d
        on = i
      }
    }
    if (maxim > tolerancia) {
      guardats[on] = 1
      piles.push([inici, on], [on, fi])
    }
  }
  return punts.filter((_, i) => guardats[i])
}

function area(anell) {
  let suma = 0
  for (let i = 0, j = anell.length - 1; i < anell.length; j = i++) {
    suma += (anell[j][0] + anell[i][0]) * (anell[j][1] - anell[i][1])
  }
  return Math.abs(suma) / 2
}

function anellAlCami(anell) {
  const projectat = anell
    .map(([lon, lat]) => posicioAlMapa({ lat, lon }))
    .filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y))
    .map((p) => [p.x, p.y])
  if (projectat.length < 4) return ''
  const tancat = projectat[0][0] === projectat[projectat.length - 1][0] &&
    projectat[0][1] === projectat[projectat.length - 1][1]
    ? projectat
    : [...projectat, projectat[0]]
  const simplificat = simplifica(tancat, TOLERANCIA)
  if (simplificat.length < 4 || area(simplificat) < AREA_MINIMA) return ''

  const parts = []
  let anterior = ''
  for (const p of simplificat) {
    const clau = `${p[0]},${p[1]}`
    if (clau === anterior) continue
    anterior = clau
    parts.push(clau)
  }
  if (parts.length < 4) return ''
  return `M${parts[0]}L${parts.slice(1).join('L')}Z`
}

async function principal() {
  const entrada = process.argv[2]
  if (!entrada) {
    console.error('Cal passar el GeoJSON de comarques de l\'ICGC.')
    console.error('node scripts/genera-comarques-mapa.mjs <divisions-administratives-v2r2-comarques-1000000.geojson>')
    process.exit(1)
  }
  const geojson = JSON.parse(await readFile(entrada, 'utf8'))
  const comarques = {}
  let punts = 0
  for (const feature of geojson.features ?? []) {
    const nom = NOMS[feature.properties?.NOMCOMAR] ?? feature.properties?.NOMCOMAR
    if (!nom || feature.geometry?.type !== 'MultiPolygon') continue
    const camins = []
    for (const poligon of feature.geometry.coordinates) {
      for (const anell of poligon) {
        const cami = anellAlCami(anell)
        if (cami) {
          camins.push(cami)
          punts += cami.length
        }
      }
    }
    if (camins.length) comarques[nom] = camins.join('')
  }

  const noms = Object.keys(comarques).sort((a, b) => a.localeCompare(b, 'ca'))
  const ordenades = Object.fromEntries(noms.map((n) => [n, comarques[n]]))
  const linies = noms.map((n) => `  ${JSON.stringify(n)}: ${JSON.stringify(ordenades[n])},`)

  const contingut = `// GENERAT per scripts/genera-comarques-mapa.mjs: no s'edita a mà.
//
// Siluetes de les 43 comarques projectades amb posicioAlMapa (0..${1000}),
// simplificades i en un sol camí SVG per comarca. Font: ICGC, divisions
// administratives v2r2 (comarques a 1:1.000.000), 2026-01-20.
// https://catalegs.ide.cat/geonetwork/srv/cat/catalog.search#/metadata/divisions-administratives-v2r2-20260120

export const COMARQUES_MAPA = {
${linies.join('\n')}
}
`
  await writeFile(SORTIDA, contingut)
  console.log(`${noms.length} comarques, ${punts} caràcters de camí, ${Buffer.byteLength(contingut)} bytes a ${SORTIDA}`)
}

principal()
