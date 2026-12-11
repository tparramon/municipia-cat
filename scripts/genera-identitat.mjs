#!/usr/bin/env node
// Genera tots els actius d'identitat de MunicipIA a partir d'una sola geometria.
// Us: node scripts/genera-identitat.mjs

import { execFileSync } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')

export const PALETA = {
  negre: '#14120F',
  groc: '#FFCD00',
  vermell: '#DA121A',
  blanc: '#FFFFFF',
  crema: '#F7F3EA',
}

// Geometria de l'arc. Tot es calcula a partir d'aquestes xifres.
const G = {
  cx: 60,
  springY: 54,
  rO: 46,
  rI: 33,
  baseY: 132,
  fonsY: 138,
  vbAmple: 120,
  vbAlt: 146,
  barra: 8,
  separacio: 8,
  marge: 5,
  segments: 9,
  escletxa: 1.8,
}

const f = (n) => Number(n.toFixed(2))

function polar(cx, cy, r, graus) {
  const rad = (graus * Math.PI) / 180
  return [cx + r * Math.cos(rad), cy - r * Math.sin(rad)]
}

function segmentArc(a1, a2) {
  const { cx, springY, rO, rI } = G
  const [x1o, y1o] = polar(cx, springY, rO, a1)
  const [x2o, y2o] = polar(cx, springY, rO, a2)
  const [x1i, y1i] = polar(cx, springY, rI, a1)
  const [x2i, y2i] = polar(cx, springY, rI, a2)
  return [
    `M${f(x1o)},${f(y1o)}`,
    `A${rO},${rO} 0 0 0 ${f(x2o)},${f(y2o)}`,
    `L${f(x2i)},${f(y2i)}`,
    `A${rI},${rI} 0 0 1 ${f(x1i)},${f(y1i)}`,
    'Z',
  ].join(' ')
}

function dovelles(color) {
  const { segments, escletxa } = G
  const pas = 180 / segments
  const parts = []
  for (let i = 0; i < segments; i += 1) {
    const inici = i * pas + (i === 0 ? 0 : escletxa)
    const fi = (i + 1) * pas - (i === segments - 1 ? 0 : escletxa)
    parts.push(`<path d="${segmentArc(inici, fi)}" fill="${color}"/>`)
  }
  return parts.join('')
}

function anellSencer(color) {
  const { springY, rO, rI, baseY } = G
  const d = [
    `M${G.cx - rO},${baseY}`,
    `L${G.cx - rO},${springY}`,
    `A${rO},${rO} 0 0 1 ${G.cx + rO},${springY}`,
    `L${G.cx + rO},${baseY}`,
    `L${G.cx + rI},${baseY}`,
    `L${G.cx + rI},${springY}`,
    `A${rI},${rI} 0 0 0 ${G.cx - rI},${springY}`,
    `L${G.cx - rI},${baseY}`,
    'Z',
  ].join(' ')
  return `<path d="${d}" fill="${color}"/>`
}

function barres(color) {
  const { cx, rI, barra, separacio, marge, baseY, springY } = G
  const obertura = rI * 2
  const total = 4 * barra + 3 * separacio + 2 * marge
  if (Math.abs(total - obertura) > 0.01) {
    throw new Error(`Les barres no quadren: ${total} vs ${obertura}`)
  }
  const inici = cx - rI + marge
  const rects = []
  for (let i = 0; i < 4; i += 1) {
    const x = inici + i * (barra + separacio)
    rects.push(
      `<rect x="${f(x)}" y="${springY - rI - 4}" width="${barra}" height="${baseY - (springY - rI) + 4}" fill="${color}"/>`
    )
  }
  return rects.join('')
}

function oberturaPath() {
  const { cx, springY, rI, baseY } = G
  return [
    `M${cx - rI},${baseY}`,
    `L${cx - rI},${springY}`,
    `A${rI},${rI} 0 0 1 ${cx + rI},${springY}`,
    `L${cx + rI},${baseY}`,
    'Z',
  ].join(' ')
}

function clipObertura() {
  return `<clipPath id="obertura"><path d="${oberturaPath()}"/></clipPath>`
}

const TIPUS =
  "'Archivo','Inter Tight','Helvetica Neue',Helvetica,Arial,sans-serif"

function simbolMarkup({
  principal = PALETA.negre,
  barra = PALETA.vermell,
  camp = PALETA.groc,
  detall = true,
} = {}) {
  const trossos = []
  if (detall) {
    trossos.push(dovelles(principal))
    const ampleCapitell = G.rO - G.rI + 6
    trossos.push(
      `<rect x="${f(G.cx - G.rO - 3)}" y="${G.springY}" width="${ampleCapitell}" height="6" fill="${principal}"/>`,
      `<rect x="${f(G.cx + G.rI - 3)}" y="${G.springY}" width="${ampleCapitell}" height="6" fill="${principal}"/>`
    )
    trossos.push(
      `<rect x="${G.cx - G.rO}" y="${G.springY}" width="${G.rO - G.rI}" height="${G.baseY - G.springY}" fill="${principal}"/>`,
      `<rect x="${G.cx + G.rI}" y="${G.springY}" width="${G.rO - G.rI}" height="${G.baseY - G.springY}" fill="${principal}"/>`,
      `<rect x="${G.cx - G.rO - 4}" y="${G.baseY}" width="${(G.rO + 4) * 2}" height="${G.fonsY - G.baseY}" fill="${principal}"/>`
    )
  } else {
    trossos.push(anellSencer(principal))
  }
  if (camp) trossos.push(`<path d="${oberturaPath()}" fill="${camp}"/>`)
  trossos.push(clipObertura())
  trossos.push(`<g clip-path="url(#obertura)">${barres(barra)}</g>`)
  return trossos.join('')
}

function svgSimbol(opcions = {}) {
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${G.vbAmple} ${G.vbAlt}" role="img" aria-label="MunicipIA">`,
    simbolMarkup(opcions),
    '</svg>',
  ].join('')
}

function svgIcona({ mida = 512, fons = PALETA.negre, escala = 0.62, radi = 0.225 } = {}) {
  const alcada = mida * escala
  const s = alcada / 130
  const ample = 120 * s
  const x = (mida - ample) / 2
  const y = mida / 2 - 73 * s
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${mida} ${mida}" role="img" aria-label="MunicipIA">`,
    `<rect width="${mida}" height="${mida}" rx="${f(mida * radi)}" fill="${fons}"/>`,
    `<g transform="translate(${f(x)},${f(y)}) scale(${Number(s.toFixed(4))})">`,
    simbolMarkup({ principal: PALETA.crema, barra: PALETA.vermell, camp: PALETA.groc }),
    '</g></svg>',
  ].join('')
}

function colocaSimbol({ alcada, centreY, x }) {
  const s = alcada / 130
  return {
    ample: G.vbAmple * s,
    transform: `translate(${f(x)},${f(centreY - 73 * s)}) scale(${Number(s.toFixed(4))})`,
  }
}

function text({ x, y, mida, pes = 400, farciment, text: contingut, espaiat = 0, ancoratge = 'start', opacitat = 1 }) {
  const op = opacitat === 1 ? '' : ` opacity="${opacitat}"`
  const ancor = ancoratge === 'start' ? '' : ` text-anchor="${ancoratge}"`
  return `<text x="${f(x)}" y="${f(y)}" font-family="${TIPUS}" font-size="${mida}" font-weight="${pes}" letter-spacing="${espaiat}" fill="${farciment}"${op}${ancor}>${contingut}</text>`
}

const ETIQUETA = {
  principal: 'La informació municipal, més accessible que mai.',
  horitzontal: 'Coneixement públic, dades i IA.',
  vertical: 'La informació municipal, més accessible que mai.',
}

function svgLogotip({
  variant = 'principal',
  principal = PALETA.negre,
  barra = PALETA.vermell,
  camp = PALETA.groc,
} = {}) {
  const simbol = simbolMarkup({ principal, barra, camp })

  if (variant === 'horitzontal') {
    const col = colocaSimbol({ alcada: 88, centreY: 73, x: 8 })
    const xText = 8 + col.ample + 20
    return [
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 445 130" role="img" aria-label="MunicipIA">',
      `<g transform="${col.transform}">${simbol}</g>`,
      text({ x: xText, y: 96, mida: 62, pes: 800, espaiat: -1.8, farciment: principal, text: 'MUNICIPIA' }),
      '</svg>',
    ].join('')
  }

  if (variant === 'vertical') {
    const col = colocaSimbol({ alcada: 110, centreY: 75, x: 139.25 })
    return [
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 260" role="img" aria-label="MunicipIA">',
      `<g transform="${col.transform}">${simbol}</g>`,
      text({ x: 190, y: 205, mida: 54, pes: 800, espaiat: -1.6, farciment: principal, text: 'MUNICIPIA', ancoratge: 'middle' }),
      text({ x: 190, y: 232, mida: 13, pes: 400, farciment: principal, text: ETIQUETA[variant], ancoratge: 'middle', opacitat: 0.7 }),
      '</svg>',
    ].join('')
  }

  const col = colocaSimbol({ alcada: 100, centreY: 73, x: 8 })
  const xText = 8 + col.ample + 22
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 146" role="img" aria-label="MunicipIA">',
    `<g transform="${col.transform}">${simbol}</g>`,
    text({ x: xText, y: 40, mida: 11, pes: 700, espaiat: 2.4, farciment: principal, text: 'CATALUNYA', opacitat: 0.6 }),
    text({ x: xText - 1, y: 100, mida: 62, pes: 800, espaiat: -1.8, farciment: principal, text: 'MUNICIPIA' }),
    text({ x: xText, y: 124, mida: 14, pes: 400, farciment: principal, text: ETIQUETA.principal, opacitat: 0.7 }),
    '</svg>',
  ].join('')
}

function svgOg() {
  const { transform, ample } = colocaSimbol({ alcada: 340, centreY: 315, x: 80 })
  const xText = 80 + ample + 66
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" role="img" aria-label="MunicipIA">',
    `<rect width="1200" height="630" fill="${PALETA.negre}"/>`,
    `<g transform="${transform}">${simbolMarkup({ principal: PALETA.crema, barra: PALETA.vermell, camp: PALETA.groc })}</g>`,
    text({ x: xText, y: 250, mida: 18, pes: 700, espaiat: 4, farciment: PALETA.crema, text: 'CATALUNYA', opacitat: 0.65 }),
    text({ x: xText - 2, y: 370, mida: 110, pes: 800, espaiat: -3.2, farciment: PALETA.crema, text: 'MUNICIPIA' }),
    text({ x: xText, y: 420, mida: 26, pes: 400, farciment: PALETA.crema, text: ETIQUETA.principal, opacitat: 0.75 }),
    '</svg>',
  ].join('')
}

async function escriu(ruta, contingut) {
  const desti = resolve(ARREL, ruta)
  await mkdir(dirname(desti), { recursive: true })
  await writeFile(desti, `${contingut}\n`, 'utf8')
  return desti
}

function rasteritza(svg, png, { ample, alt } = {}) {
  const args = ['-o', resolve(ARREL, png)]
  if (ample) args.push('-w', String(ample))
  if (alt) args.push('-h', String(alt))
  args.push(resolve(ARREL, svg))
  execFileSync('rsvg-convert', args, { stdio: 'pipe' })
}

async function ico(desDePng, desti, mida) {
  const png = await readFile(resolve(ARREL, desDePng))
  const capcalera = Buffer.alloc(6)
  capcalera.writeUInt16LE(0, 0)
  capcalera.writeUInt16LE(1, 2)
  capcalera.writeUInt16LE(1, 4)
  const entrada = Buffer.alloc(16)
  entrada.writeUInt8(mida >= 256 ? 0 : mida, 0)
  entrada.writeUInt8(mida >= 256 ? 0 : mida, 1)
  entrada.writeUInt16LE(1, 4)
  entrada.writeUInt16LE(32, 6)
  entrada.writeUInt32LE(png.length, 8)
  entrada.writeUInt32LE(22, 12)
  await writeFile(resolve(ARREL, desti), Buffer.concat([capcalera, entrada, png]))
}

const component = () =>
  [
    '<template>',
    '  <svg class="simbol" viewBox="0 0 120 146" aria-hidden="true" focusable="false">',
    `    ${simbolMarkup({ principal: 'currentColor', barra: PALETA.vermell, camp: PALETA.groc, detall: false })}`,
    '  </svg>',
    '</template>',
  ].join('\n')

const fitxers = {
  'identitat/simbol/simbol.svg': svgSimbol(),
  'identitat/simbol/simbol-simplificat.svg': svgSimbol({ detall: false }),
  'identitat/simbol/simbol-monocrom-negre.svg': svgSimbol({
    principal: PALETA.negre,
    barra: PALETA.negre,
    camp: null,
  }),
  'identitat/simbol/simbol-monocrom-blanc.svg': svgSimbol({
    principal: PALETA.blanc,
    barra: PALETA.blanc,
    camp: null,
  }),
  'identitat/logotip/logotip-principal.svg': svgLogotip({ variant: 'principal' }),
  'identitat/logotip/logotip-horitzontal.svg': svgLogotip({ variant: 'horitzontal' }),
  'identitat/logotip/logotip-vertical.svg': svgLogotip({ variant: 'vertical' }),
  'identitat/logotip/logotip-horitzontal-monocrom-negre.svg': svgLogotip({
    variant: 'horitzontal',
    principal: PALETA.negre,
    barra: PALETA.negre,
    camp: null,
  }),
  'identitat/logotip/logotip-horitzontal-monocrom-blanc.svg': svgLogotip({
    variant: 'horitzontal',
    principal: PALETA.blanc,
    barra: PALETA.blanc,
    camp: null,
  }),
  'identitat/icones/app-icon.svg': svgIcona({ mida: 512 }),
  'identitat/icones/favicon.svg': svgIcona({ mida: 64, radi: 0.18 }),
  'identitat/social/og-1200x630.svg': svgOg(),
  'web/src/components/Simbol.vue': component(),
}

for (const [ruta, contingut] of Object.entries(fitxers)) {
  await escriu(ruta, contingut)
}

const pngs = [
  ['identitat/icones/app-icon.svg', 'identitat/icones/app-icon-512.png', { ample: 512 }],
  ['identitat/icones/app-icon.svg', 'identitat/icones/app-icon-192.png', { ample: 192 }],
  ['identitat/icones/favicon.svg', 'identitat/icones/favicon-32.png', { ample: 32 }],
  ['identitat/icones/favicon.svg', 'identitat/icones/favicon-16.png', { ample: 16 }],
  ['identitat/logotip/logotip-principal.svg', 'identitat/logotip/logotip-principal.png', { ample: 940 }],
  ['identitat/logotip/logotip-horitzontal.svg', 'identitat/logotip/logotip-horitzontal.png', { ample: 850 }],
  ['identitat/logotip/logotip-vertical.svg', 'identitat/logotip/logotip-vertical.png', { ample: 760 }],
  ['identitat/social/og-1200x630.svg', 'identitat/social/og-1200x630.png', { ample: 1200, alt: 630 }],
]

for (const [svg, png, mides] of pngs) {
  rasteritza(svg, png, mides)
}

const rodons = svgIcona({ mida: 180, radi: 0 })
await escriu('identitat/icones/apple-touch-icon.svg', rodons)
rasteritza('identitat/icones/apple-touch-icon.svg', 'identitat/icones/apple-touch-icon-180.png', { ample: 180 })

const maskable = svgIcona({ mida: 512, radi: 0, escala: 0.5 })
await escriu('identitat/icones/maskable.svg', maskable)
rasteritza('identitat/icones/maskable.svg', 'identitat/icones/maskable-512.png', { ample: 512 })

await ico('identitat/icones/favicon-32.png', 'identitat/icones/favicon.ico', 32)

const web = [
  ['identitat/icones/favicon.svg', 'web/public/favicon.svg'],
  ['identitat/icones/favicon.ico', 'web/public/favicon.ico'],
  ['identitat/icones/apple-touch-icon-180.png', 'web/public/apple-touch-icon.png'],
  ['identitat/icones/app-icon-192.png', 'web/public/icon-192.png'],
  ['identitat/icones/app-icon-512.png', 'web/public/icon-512.png'],
  ['identitat/icones/maskable-512.png', 'web/public/maskable-512.png'],
  ['identitat/social/og-1200x630.png', 'web/public/og.png'],
]

for (const [origen, desti] of web) {
  const dades = await readFile(resolve(ARREL, origen))
  const cami = resolve(ARREL, desti)
  await mkdir(dirname(cami), { recursive: true })
  await writeFile(cami, dades)
}

console.log(`Identitat generada: ${Object.keys(fitxers).length + pngs.length + 3 + web.length} fitxers`)
