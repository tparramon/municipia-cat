// Cronologia d'un municipi: quants documents publica i cada any.
//
// Viu en una llibreria i no dins d'un script perquè hi ha dues feines que la
// volen i no s'han de duplicar:
//
//   · `scripts/cronologia.mjs`      · la passada global (els 947 de cop)
//   · `scripts/metriques-municipi.mjs` · la passada fina, un municipi alhora,
//     engegada quan canvien les dades d'aquell municipi
//
// Si la sèrie es calculés de dues maneres, un dia la portada i la fitxa del
// municipi dirien coses diferents. Aquí només hi ha el càlcul: qui llegeix i qui
// escriu són els scripts.

import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'

// El RPUC queda fora a posta: és el registre de la Generalitat, no el que
// publica l'ajuntament, i amb 218.000 documents aplanaria totes les corbes.
export const FORA = new Set(['planejament-rpuc', 'portals'])

export const slug = (nom) =>
  nom
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export const anyDe = (v) => {
  if (!v) return null
  const m = String(v).match(/^(\d{4})/)
  if (!m) return null
  const n = Number(m[1])
  return n >= 1900 && n <= 2100 ? n : null
}

export function carregaContext(DADES) {
  const tipus = readdirSync(DADES, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith('.') && !FORA.has(e.name))
    .map((e) => e.name)
  const d = JSON.parse(readFileSync(join(DADES, 'municipis.json'), 'utf8'))
  const municipis = Array.isArray(d) ? d : d.municipis
  return { DADES, tipus, municipis }
}

// Els documents d'un municipi, tipus a tipus. Es llegeixen només els
// `_index.json` que existeixen: un municipi sense carpeta no és un error.
export function serie(ctx, m) {
  // `carpeta` és la de `dades/` quan qui crida la coneix: quatre municipis
  // (Cornellà, el Prat, Cruïlles, Vilajuïga) no tenen la carpeta igual que
  // `slug(nom)`.
  const s = m.carpeta ?? slug(m.nom)
  const anys = new Map()
  const perTipus = new Map()
  let total = 0
  let ambData = 0
  let primer = null
  let ultim = null

  for (const t of ctx.tipus) {
    const cami = join(ctx.DADES, t, s, '_index.json')
    if (!existsSync(cami)) continue
    let index
    try {
      index = JSON.parse(readFileSync(cami, 'utf8'))
    } catch {
      continue
    }
    for (const doc of index.documents ?? []) {
      // Els `duplicat` i els que són només un punter no compten com a publicació.
      if (doc.estat === 'duplicat') continue
      total++
      const any = anyDe(doc.data)
      if (any == null) continue
      ambData++
      anys.set(any, (anys.get(any) ?? 0) + 1)
      if (!perTipus.has(t)) perTipus.set(t, new Map())
      const pt = perTipus.get(t)
      pt.set(any, (pt.get(any) ?? 0) + 1)
      const dia = String(doc.data).slice(0, 10)
      if (!primer || dia < primer) primer = dia
      if (!ultim || dia > ultim) ultim = dia
    }
  }

  return {
    ine: m.ine,
    nom: m.nom,
    poblacio: m.poblacio ?? 0,
    total,
    amb_data: ambData,
    sense_data: total - ambData,
    primer,
    ultim,
    anys: [...anys.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([any, documents]) => ({ any, documents })),
    per_tipus: Object.fromEntries(
      [...perTipus.entries()].map(([t, mm]) => [
        t,
        [...mm.entries()]
          .sort((a, b) => a[0] - b[0])
          .map(([any, documents]) => ({ any, documents })),
      ]),
    ),
  }
}

// Forats: anys entre el primer i l'últim sense cap document. És el senyal que
// més vegades assenyala un any que la ingesta no ha sabut llegir.
export function forats(s) {
  if (!s.anys.length) return []
  const a = s.anys[0].any
  const b = s.anys[s.anys.length - 1].any
  const hi = new Set(s.anys.map((x) => x.any))
  const out = []
  for (let y = a; y <= b; y++) if (!hi.has(y)) out.push(y)
  return out
}

// El resum que la fitxa del municipi pot ensenyar sense obrir res més: la corba
// per any, els forats i quatre xifres de capçalera. És el fitxer que es
// regenera sol quan canvien les dades d'aquell municipi.
export function metriques(ctx, m) {
  const s = serie(ctx, m)
  const perTipus = Object.fromEntries(
    Object.entries(s.per_tipus).map(([t, mm]) => [
      t,
      mm.reduce((n, x) => n + x.documents, 0),
    ]),
  )
  const ordenat = Object.entries(perTipus).sort((a, b) => b[1] - a[1])
  return {
    generat: new Date().toISOString(),
    ine: s.ine,
    nom: s.nom,
    poblacio: s.poblacio,
    total: s.total,
    amb_data: s.amb_data,
    sense_data: s.sense_data,
    cobertura_data: s.total ? Number((s.amb_data / s.total).toFixed(3)) : 0,
    primer: s.primer,
    ultim: s.ultim,
    anys: s.anys,
    forats: forats(s),
    per_tipus: perTipus,
    tipus_dominant: ordenat.length ? ordenat[0][0] : null,
    per_tipus_any: s.per_tipus,
  }
}
