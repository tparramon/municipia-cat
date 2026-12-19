// Classificador d'ordenances fiscals (OOFF) en JavaScript.
//
// Es la mateixa logica que `ingest/municipia/classifica.py` (municipia-cat-ops):
// el cataleg canonic es `cataleg/ooff.yaml` i les regles son als seus `alias` i
// `exclou`. Aqui es fa servir per als tests de precisió i cobertura sobre el
// joc d'or i com a xarxa de seguretat quan un index no porta la classificacio.
// Els dos idiomes han de donar el mateix resultat: el joc d'or es comprova als
// tests dels dos repositoris.

import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
export const CATALEG_OOFF = resolve(ARREL, 'cataleg/ooff.yaml')

const ENTITATS = {
  amp: '&',
  quot: '"',
  apos: "'",
  lt: '<',
  gt: '>',
  nbsp: ' ',
  ordm: 'º',
  ordf: 'ª',
  laquo: '«',
  raquo: '»',
  middot: '·',
  hellip: '…',
  ndash: '–',
  mdash: '—',
}

function desfesEntitats(text) {
  return String(text ?? '').replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (tot, cos) => {
    if (cos[0] === '#') {
      const codi = cos[1].toLowerCase() === 'x' ? parseInt(cos.slice(2), 16) : parseInt(cos.slice(1), 10)
      return Number.isFinite(codi) ? String.fromCodePoint(codi) : tot
    }
    return ENTITATS[cos.toLowerCase()] ?? tot
  })
}

// Mateixa normalitzacio que `normalitza()` de classifica.py: minuscules, sense
// accents, `l·l` -> `ll`, entitats HTML desfetes i espais col·lapsats.
export function normalitza(text) {
  let t = desfesEntitats(text)
  t = t.replace(/\u00a0/g, ' ')
  t = t.replace(/[lL][·ŀ]\s*[lL]/g, 'll')
  t = t.replace(/·/g, ' ')
  t = t.normalize('NFKD').replace(/\p{Diacritic}/gu, '')
  t = t.toLowerCase()
  t = t.replace(/_/g, ' ')
  t = t.replace(/[’‘`´]/g, "'")
  return t.replace(/\s+/g, ' ').trim()
}

let catalegMemo = null

export function carregaCataleg(cami = CATALEG_OOFF) {
  if (cami === CATALEG_OOFF && catalegMemo) return catalegMemo
  const dades = parse(readFileSync(cami, 'utf8'))
  const entrades = dades.entrades.map((e) => ({
    ...e,
    alias_re: (e.alias ?? []).map((a) => new RegExp(a, 'i')),
    exclou_re: (e.exclou ?? []).map((x) => new RegExp(x, 'i')),
    nom_normalitzat: normalitza(e.nom),
  }))
  const resultat = { versio: Number(dades.versio), entrades }
  if (cami === CATALEG_OOFF) catalegMemo = resultat
  return resultat
}

function coincideix(entrada, text) {
  if (entrada.exclou_re.some((r) => r.test(text))) return false
  return entrada.alias_re.some((r) => r.test(text))
}

const CUES_NATURALESA = [
  ['preu-public', /\bpreus? publics?\b|\bprestacions? patrimonials?\b/],
  ['taxa', /\btaxa\b|\btaxes\b|\btaxas\b|\btasa\b|\btasas\b|\btarifa\b|\btarifes\b/],
  ['impost', /\bimposts?\b/],
  ['contribucio', /contribucions especials/],
  ['general', /gestio,? inspeccio i recaptacio/],
]

// Quan nomes hi ha calaixos de sastre, es prefereix el generic que diu alguna
// cosa («altres ocupacions del domini public») al calaix pur («altres taxes»).
function triaGeneric(candidats) {
  const generics = candidats.filter((e) => e.generic)
  const noCalaix = generics.filter((e) => !e.calaix)
  return noCalaix.length ? noCalaix : generics
}

export function senyalNaturalesa(text) {
  let millor = null
  for (const [naturalesa, rex] of CUES_NATURALESA) {
    const m = rex.exec(text)
    if (m && (!millor || m.index < millor[0])) millor = [m.index, naturalesa]
  }
  return millor ? millor[1] : null
}

function resol(entrades, text, senyalPerDefecte = null) {
  const coincidencies = entrades.filter((e) => coincideix(e, text))
  if (!coincidencies.length) return []
  const senyal = senyalNaturalesa(text) ?? senyalPerDefecte
  if (senyal) {
    const perSenyal = coincidencies.filter((e) => e.naturalesa === senyal)
    if (perSenyal.length) {
      const especifiques = perSenyal.filter((e) => !e.generic)
      if (especifiques.length) return especifiques
      return triaGeneric(perSenyal)
    }
  }
  const naturals = new Set(coincidencies.map((e) => e.naturalesa))
  if (
    naturals.size === 1 &&
    (naturals.has('taxa') || naturals.has('preu-public')) &&
    /\bordenanc(?:a|es)\b|\bord\b|\bo\.?f\.?\b/.test(text)
  ) {
    const especifiques = coincidencies.filter((e) => !e.generic)
    if (especifiques.length) return especifiques
  }
  const senseTaxes = coincidencies.filter((e) => !['taxa', 'preu-public'].includes(e.naturalesa))
  const especifiques = senseTaxes.filter((e) => !e.generic)
  if (especifiques.length) return especifiques
  return triaGeneric(senseTaxes.length ? senseTaxes : coincidencies)
}

const PACK = /\b(?:2|3|4|5|6|7|8|9|\d{2,})\s+ordenances?\b|\b\d+\s+sobre\s+(?:impostos|taxes|preus)\b/

// Mateixa logica que `_resol_titol` de classifica.py: salta els paquets
// d'ordenances i, si el titol enllaca ordenances, resol tambe cada clau.
function resolTitol(entrades, norm) {
  if (PACK.test(norm)) return []
  const senyalPrincipal = senyalNaturalesa(norm)
  const base = resol(entrades, norm)
  const especifiques = new Set(base.filter((e) => !e.generic).map((e) => e.codi))
  const extra = new Set()
  const claus = norm.split(/\s+i\s+/)
  if (claus.length > 1) {
    for (const clau of claus) {
      for (const e of resol(entrades, clau, senyalPrincipal)) {
        if (!e.generic) extra.add(e.codi)
      }
    }
  }
  const tots = new Set([...especifiques, ...extra])
  if (tots.size) return entrades.filter((e) => tots.has(e.codi))
  return base.filter((e) => e.generic)
}

// Distancia de semblança simple (encara que sigui difus nomes per a noms molt
// propers): la comprovacio es fa amb paraules en comu ≥ 0,86. Per no dependre
// d'una llibreria, es fa servir la mateixa mesura que difflib no cal: es
// compara el contingut de paraules significatives del nom amb el titol.
function difus(entrades, text) {
  let millor = null
  for (const e of entrades) {
    if (e.generic) continue
    const ratio = semblança(text, e.nom_normalitzat)
    if (ratio >= LLINDAR_DIFUS && (!millor || ratio > millor[1])) millor = [e.codi, ratio]
  }
  return millor
}

const LLINDAR_DIFUS = 0.86

// Ratio de subsecuencia comuna mes llarga (LCS), equivalent practic a
// SequenceMatcher per a cadenes curtes.
function semblança(a, b) {
  if (!a || !b) return 0
  if (a === b) return 1
  const curta = a.length <= b.length ? a : b
  const llarga = a.length <= b.length ? b : a
  if (llarga.includes(curta) && curta.length / llarga.length >= LLINDAR_DIFUS) {
    return curta.length / llarga.length
  }
  const n = curta.length
  const m = llarga.length
  let previ = new Uint16Array(m + 1)
  let actual = new Uint16Array(m + 1)
  for (let i = 1; i <= n; i += 1) {
    for (let j = 1; j <= m; j += 1) {
      actual[j] = curta[i - 1] === llarga[j - 1] ? previ[j - 1] + 1 : Math.max(previ[j], actual[j - 1])
    }
    ;[previ, actual] = [actual, previ]
    actual.fill(0)
  }
  return (2 * previ[m]) / (n + m)
}

const BUTLLETI = /\((BOP[BLT]|BOPG|DOGC|BOP)\s*(\d+)\)/i
const ANY = /\b(?:19|20)\d{2}\b/

function faseDe(norm) {
  if (norm.includes('correccio')) return 'correccio'
  if (norm.includes('derogacio')) return 'derogacio'
  if (norm.includes('exposicio')) return 'exposicio'
  if (norm.includes('aprovacio inicial') || norm.includes('provisional')) return 'inicial'
  if (norm.includes('aprovacio definitiva') || norm.includes('definitiu') || norm.includes('definitiva')) return 'definitiva'
  if (norm.includes('modificacio')) return 'modificacio'
  return null
}

function esFase(part) {
  return Boolean(faseDe(normalitza(part)))
}

export function analitzaTitol(titol) {
  if (!titol) return {}
  let cru = desfesEntitats(String(titol)).trim()
  const out = {}
  const m = cru.match(BUTLLETI)
  if (m) {
    out.butlleti = { nom: m[1].toUpperCase(), num: Number(m[2]) }
    cru = (cru.slice(0, m.index) + cru.slice(m.index + m[0].length)).trim()
  }
  const norm = normalitza(cru)
  const any =
    norm.match(/per a l'any (\d{4})/)?.[1] ?? norm.match(ANY)?.[0] ?? null
  if (any) out.exercici = Number(any)
  if (norm.includes('modificacio')) out.modificacio = true
  const parts = cru.split(/\s+[—–-]\s+/)
  let detall = cru
  const fases = []
  if (parts.length >= 2) {
    for (const i of [1, 2]) {
      if (parts.length > i && esFase(parts[i])) fases.push(parts[i])
    }
    if (parts.length >= 3 && esFase(parts[1])) {
      detall = parts.slice(2).join(' — ')
    } else if (parts.length >= 2 && esFase(parts[1])) {
      detall = parts.length > 2 ? parts.slice(2).join(' — ') : ''
    }
  }
  const fase = faseDe(normalitza(fases.length ? fases.join(' ') : cru))
  if (fase) out.fase = fase
  if (detall && detall !== cru) out.detall = detall.slice(0, 300)
  else if (parts.length === 1) out.detall = cru.slice(0, 300)
  return out
}

function ompleAnalisi(analisi) {
  const out = {}
  for (const clau of ['exercici', 'fase', 'modificacio', 'detall', 'butlleti']) {
    const valor = analisi[clau]
    if (valor !== undefined && valor !== null && valor !== false && valor !== '') out[clau] = valor
  }
  return out
}

export function classifica(titol, text = null, cataleg = null) {
  cataleg = cataleg ?? carregaCataleg()
  const { entrades, versio } = cataleg
  const analisi = analitzaTitol(titol)
  const resultat = { codis: [], metode: 'cap', versio_cataleg: versio, confianca: 0 }
  const normTitol = normalitza(titol ?? '')
  if (normTitol && PACK.test(normTitol)) return { ...resultat, ...ompleAnalisi(analisi) }
  if (normTitol) {
    const trobats = resolTitol(entrades, normTitol)
    if (trobats.length) {
      resultat.codis = trobats.map((e) => e.codi)
      resultat.metode = 'regla-titol'
      resultat.confianca = trobats.some((e) => !e.generic) ? 1 : 0.8
      return { ...resultat, ...ompleAnalisi(analisi) }
    }
  }
  if (text) {
    const tros = normalitza(String(text).slice(0, 8000))
    const trobats = resol(entrades, tros).filter((e) => !e.generic)
    if (trobats.length) {
      resultat.codis = trobats.map((e) => e.codi)
      resultat.metode = 'regla-text'
      resultat.confianca = 0.75
      return { ...resultat, ...ompleAnalisi(analisi) }
    }
  }
  if (normTitol) {
    const dif = difus(entrades, normTitol)
    if (dif) {
      resultat.codis = [dif[0]]
      resultat.metode = 'difus'
      resultat.confianca = Math.round(dif[1] * 100) / 100
    }
  }
  return { ...resultat, ...ompleAnalisi(analisi) }
}

// Per a un index sencer (tests i xarxa de seguretat d'indexa-web): afegeix
// `classificacio` a les entrades d'OOFF que no la portin.
export function classificaIndex(index, tipus = null) {
  const cataleg = carregaCataleg()
  const entradaTipus = tipus ?? index?.font?.tipus ?? null
  const seccioOOFF = 'accio-de-govern-i-normativa/normativa-plans-i-programes/ordenances-fiscals'
  let tocades = 0
  for (const clau of ['documents', 'ooff', 'anuncis']) {
    for (const doc of index?.[clau] ?? []) {
      if (!doc || typeof doc !== 'object') continue
      if (clau === 'documents') {
        if (doc.classe === 'pagina') continue
        const esOoff =
          entradaTipus === 'ordenances-fiscals' ||
          doc.seccio === seccioOOFF ||
          (doc.seccions ?? []).includes(seccioOOFF)
        if (!esOoff) continue
      } else if (entradaTipus !== 'ordenances-fiscals') continue
      if (!doc.classificacio) doc.classificacio = classifica(doc.titol, null, cataleg)
      tocades += 1
    }
  }
  return tocades
}
