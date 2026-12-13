// Cerca dins del corpus en text pla. Tot passa al navegador: es baixa un índex
// invertit per municipi (`/text/<ine>/cerca.json`) i es resolen les consultes
// sense cap servei.
//
// L'índex és a nivell de document (terme -> documents on apareix), sense
// freqüències. Per tant la rellevància es calcula amb el que sí que hi és: les
// coincidències al títol i la data del document. Les ocurrències dins del text
// no es poden ordenar perquè l'índex no les porta.

import { descarregaText } from './text-fetch.js'

const cacheIndexos = new Map()
const cachePorcions = new Map()
let promesaGlobal = null

// Mateixa normalització que scripts/indexa-cerca.mjs.
export function normalitza(text) {
  return String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

// Mateixa llista que `BUITS` de scripts/indexa-cerca.mjs: aquestes paraules no
// són a l'índex, així que no es poden demanar. Si no es treuen de la consulta,
// «pressupost de 2026» buscava el prefix «de» (decret, despesa…) i retornava
// qualsevol document amb una paraula que hi comencés.
const BUITS = new Set(
  'a al als el els la les un una uns unes de del dels i o u en amb per pel pels pera que com quan on no si es son ser estat esta han ha he hem havia seu seva seus seves the of and to in'.split(
    /\s+/
  )
)

const PARAULA_MINIMA = 3

export async function municipisAmbCerca() {
  const resposta = await fetch('/text/cerca.json', { cache: 'force-cache' })
  if (!resposta.ok) return []
  const dades = await resposta.json()
  return dades.municipis ?? []
}

export async function carregaIndex(ine) {
  if (cacheIndexos.has(ine)) return cacheIndexos.get(ine)
  const promesa = fetch(`/text/${ine}/cerca.json`)
    .then((r) => (r.ok ? r.json() : null))
    .then((dades) => {
      if (!dades) return null
      return { ...dades, documents: dades.documents ?? [], termes: dades.termes ?? {} }
    })
    .catch(() => null)
  cacheIndexos.set(ine, promesa)
  return promesa
}

// Les llistes de documents van en base64 de nombres varint amb delta.
function descodifica(base64) {
  const binari = atob(base64)
  const indexos = []
  let posicio = 0
  let valor = 0
  let desplacament = 0
  for (let i = 0; i < binari.length; i += 1) {
    const byte = binari.charCodeAt(i)
    valor += (byte & 0x7f) << desplacament
    if (byte & 0x80) {
      desplacament += 7
      continue
    }
    posicio += valor
    indexos.push(posicio)
    valor = 0
    desplacament = 0
  }
  return indexos
}

// La llista de termes és la mateixa per a totes les consultes d'un índex:
// es calcula una vegada i no a cada tecla.
const cacheTermes = new WeakMap()

function termesDe(index) {
  let cache = cacheTermes.get(index)
  if (!cache) {
    const llista = Object.keys(index.termes ?? {})
    cache = { llista, conjunt: new Set(llista) }
    cacheTermes.set(index, cache)
  }
  return cache
}

// Les paraules que es demanaran a l'índex. Es treuen les buides i les molt
// curtes (l'índex no les té) tret que no en quedi cap de més llarga: així
// «ple» continua funcionant i «la» no es converteix en un comodí.
export function paraulesDe(consulta) {
  const totes = normalitza(consulta).split(' ').filter(Boolean)
  const utils = totes.filter((p) => !BUITS.has(p) && (p.length >= PARAULA_MINIMA || /^\d+$/.test(p)))
  let triades = utils
  if (triades.length === 0) triades = totes.filter((p) => !BUITS.has(p))
  return [...new Set(triades)]
}

// Documents on apareix una paraula. Sempre s'accepta la variant morfològica
// («ordenança» també troba «ordenances», «pressupost» troba «pressupostos»)
// perquè en català el plural canvia la paraula i, sense això, cercar en
// singular deixava fora mig portal. Els documents amb la paraula exacta es
// marquen per ordenar-los primer.
function documentsDeParaula(index, paraula, cache) {
  const exactes = cache.conjunt.has(paraula) ? descodifica(index.termes[paraula]) : null
  const variants = []
  if (paraula.length >= 5) {
    // Arrel = la paraula sense l'última lletra: cobreix plurals i derivats
    // propers sense arribar a barrejar paraules curtes.
    const arrel = paraula.slice(0, -1)
    for (const terme of cache.llista) {
      if (terme !== paraula && terme.startsWith(arrel)) variants.push(terme)
    }
  } else if (!exactes) {
    for (const terme of cache.llista) {
      if (terme.startsWith(paraula)) variants.push(terme)
    }
  }
  if (!exactes && variants.length === 0) return null
  const unio = new Set(exactes ?? [])
  for (const terme of variants) {
    for (const doc of descodifica(index.termes[terme])) unio.add(doc)
  }
  return { docs: [...unio], exactes: new Set(exactes ?? []) }
}

const titolsNormalitzats = new WeakMap()

function titolNormalitzat(index, doc) {
  let titol = titolsNormalitzats.get(doc)
  if (titol === undefined) {
    titol = normalitza(doc.titol ?? '')
    titolsNormalitzats.set(doc, titol)
  }
  return titol
}

// Puntua els documents que ja compleixen el AND: pesa molt que la paraula
// surti al títol (i encara més si hi surt la consulta sencera) i, en empat,
// guanya el document més recent.
function puntua(index, docs, paraules, consulta, exactes) {
  const frase = normalitza(consulta)
  const punts = new Map()
  for (const doc of docs) {
    const titol = titolNormalitzat(index, doc)
    let total = 0
    // La paraula exacta val més que una variant de plural.
    total += (exactes.get(doc) ?? 0) * 6
    for (const paraula of paraules) {
      if (titol.split(' ').includes(paraula)) total += 12
      else if (titol.includes(paraula)) total += 8
    }
    if (titol.includes(frase)) total += 20
    punts.set(doc, total)
  }
  return punts
}

function comparaData(a, b) {
  const da = String(a.data ?? '')
  const db = String(b.data ?? '')
  if (da === db) return 0
  if (!da) return 1
  if (!db) return -1
  return da < db ? 1 : -1
}

// Consulta completa, amb diagnòstic: quines paraules s'han buscat i quines no
// existeixen a l'índex del municipi (per poder-ho dir a la persona).
export function cercaDetallada(index, consulta) {
  const paraules = paraulesDe(consulta)
  if (!index || paraules.length === 0) {
    return { resultats: [], paraules, absents: [] }
  }

  const cache = termesDe(index)
  const absents = []
  let interseccio = null
  const exactes = new Map()

  for (const paraula of paraules) {
    const trobat = documentsDeParaula(index, paraula, cache)
    if (!trobat) {
      absents.push(paraula)
      continue
    }
    for (const doc of trobat.exactes) exactes.set(doc, (exactes.get(doc) ?? 0) + 1)
    if (interseccio === null) {
      interseccio = new Set(trobat.docs)
    } else {
      // Sempre la llista més curta primer: menys feina a cada paraula.
      const altres = new Set(trobat.docs)
      const seguent = new Set()
      for (const doc of interseccio) if (altres.has(doc)) seguent.add(doc)
      interseccio = seguent
    }
    if (interseccio.size === 0) break
  }

  // Si una paraula no existeix, el AND no pot donar res: es diu quina falta.
  if (absents.length > 0 || !interseccio) {
    return { resultats: [], paraules, absents }
  }

  const docs = [...interseccio].map((i) => index.documents[i]).filter(Boolean)
  const punts = puntua(index, docs, paraules, consulta, exactes)

  docs.sort(
    (a, b) =>
      (punts.get(b) ?? 0) - (punts.get(a) ?? 0) ||
      comparaData(a, b) ||
      String(a.titol ?? '').localeCompare(String(b.titol ?? ''), 'ca')
  )

  return { resultats: docs, paraules, absents }
}

// Compatible amb qui només vol la llista (tests i el MCP del navegador).
export function cerca(index, consulta) {
  return cercaDetallada(index, consulta).resultats
}

// ---- Fragment de context amb la paraula destacada ----

// Un mot del text compta com a coincidència si és la paraula, la comença o
// comparteix l'arrel que fa servir la cerca («ordenança» ~ «ordenances»).
function coincideix(mot, paraules) {
  if (!mot) return false
  return paraules.some(
    (p) =>
      mot === p ||
      mot.startsWith(p) ||
      (p.length >= 5 && mot.startsWith(p.slice(0, -1)))
  )
}

// Trosseja un text en segments per pintar les coincidències sense `v-html`.
export function destaca(text, consulta) {
  const paraules = paraulesDe(consulta)
  const trossos = []
  // Els mots es reconeixen encara que vagin enganxats a apòstrofs o guions
  // («l'aigua», «públic-privat»): cada tirada de lletres es mira per separat.
  for (const part of String(text ?? '').match(/[\p{L}\p{N}·]+|[^\p{L}\p{N}·]+/gu) ?? []) {
    if (!/[\p{L}\p{N}·]/u.test(part)) {
      trossos.push({ texte: part, fort: false })
      continue
    }
    trossos.push({ texte: part, fort: coincideix(normalitza(part), paraules) })
  }
  return trossos
}

function blocsDe(text) {
  return String(text ?? '')
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .split(/\n{2,}/)
    .map((bloc) => bloc.trim())
    .filter(
      (bloc) =>
        bloc.length >= 40 &&
        !bloc.startsWith('#') &&
        !bloc.startsWith('|') &&
        !bloc.startsWith('---') &&
        !/^\*\*\[[A-Z0-9-]+ · p\. \d+\]\*\*/.test(bloc)
    )
}

// Tria el paràgraf que conté més paraules de la consulta (no cal que les
// contingui totes: en un document llarg sovint són en paràgrafs diferents) i
// en retalla una finestra al voltant de la primera coincidència.
export function fragmentDelText(text, consulta, llargada = 300) {
  const paraules = paraulesDe(consulta)
  if (!paraules.length) return null
  const blocs = blocsDe(text)
  let millor = null
  let millorPunts = 0
  for (const bloc of blocs) {
    const mots = normalitza(bloc).split(' ')
    let punts = 0
    for (const paraula of paraules) {
      if (mots.some((mot) => coincideix(mot, [paraula]))) punts += 1
    }
    if (punts > millorPunts) {
      millorPunts = punts
      millor = bloc
    }
  }
  if (!millor) return null

  const textPla = millor.replace(/\s+/g, ' ')
  if (textPla.length <= llargada) return textPla

  // Posició del primer mot que coincideix, en el text original (no en la
  // versió normalitzada: els accents canvien les longituds).
  let inici = -1
  for (const mot of textPla.matchAll(/[\p{L}\p{N}·]+/gu)) {
    if (coincideix(normalitza(mot[0]), paraules)) {
      inici = mot.index
      break
    }
  }
  if (inici < 0) inici = 0

  // Finestra al voltant de la coincidència, sense tallar paraules.
  let desde = Math.max(0, inici - Math.floor(llargada / 3))
  let fins = Math.min(textPla.length, desde + llargada)
  desde = Math.max(0, fins - llargada)
  if (desde > 0) {
    const espai = textPla.indexOf(' ', desde)
    if (espai > 0 && espai - desde < 20) desde = espai + 1
  }
  if (fins < textPla.length) {
    const espai = textPla.lastIndexOf(' ', fins)
    if (espai > desde) fins = espai
  }
  return `${desde > 0 ? '…' : ''}${textPla.slice(desde, fins).trim()}${fins < textPla.length ? '…' : ''}`
}

// Demana el `.md` del document i en treu el fragment. El text el serveix la
// Pages Function `/text/<ine>/<id>.md`; en desenvolupament es llegeix del
// repositori (vegeu `text-fetch.js`).
export async function fragmentDe(doc, consulta, ine = null) {
  const text = await descarregaText({ ine, id: doc.id, fitxer: doc.fitxer })
  if (!text) return null
  return fragmentDelText(text, consulta)
}

// ---- Fragments amb la pàgina ----
//
// El text transcrit porta les pàgines marcades (`<!-- pàgina 12 -->` o
// `**[PAG-1 · p. 12]**`). Aquí se'n treu el número per poder dir a l'usuari on
// és el tros que li interessa i enllaçar-lo al lloc del text.

const MARCADOR =
  /<!--\s*pàgina(?: de l'escaneig)?\s+(\d+)[^>]*-->|\*\*\[[A-Z0-9-]+ · p\. (\d+)\]\*\*/g

// Blocs de text amb la pàgina a què pertanyen, en ordre de document.
export function blocsAmbPagina(text) {
  const cos = String(text ?? '').replace(/^---\n[\s\S]*?\n---\n/, '')
  const blocs = []

  const afegeix = (tros, pagina) => {
    for (const bloc of tros.split(/\n{2,}/)) {
      const net = bloc.trim()
      if (net.length < 40) continue
      if (net.startsWith('#') || net.startsWith('|') || net.startsWith('---')) continue
      blocs.push({ text: net, pagina })
    }
  }

  // Es recorre el text buscant les marques: el tros anterior a cada marca
  // pertany a la pàgina anterior, i el que ve després, a la nova.
  MARCADOR.lastIndex = 0
  let pagina = null
  let ultim = 0
  let marca
  while ((marca = MARCADOR.exec(cos)) !== null) {
    afegeix(cos.slice(ultim, marca.index), pagina)
    pagina = Number(marca[1] ?? marca[2]) || null
    ultim = marca.index + marca[0].length
  }
  afegeix(cos.slice(ultim), pagina)
  return blocs
}

// Talla una finestra al voltant de la primera coincidència, sense partir
// paraules, perquè el fragment es pugui llegir.
function retalla(textPla, paraules, llargada) {
  if (textPla.length <= llargada) return textPla
  let inici = -1
  for (const mot of textPla.matchAll(/[\p{L}\p{N}·]+/gu)) {
    if (coincideix(normalitza(mot[0]), paraules)) {
      inici = mot.index
      break
    }
  }
  if (inici < 0) inici = 0
  let desde = Math.max(0, inici - Math.floor(llargada / 3))
  let fins = Math.min(textPla.length, desde + llargada)
  desde = Math.max(0, fins - llargada)
  if (desde > 0) {
    const espai = textPla.indexOf(' ', desde)
    if (espai > 0 && espai - desde < 20) desde = espai + 1
  }
  if (fins < textPla.length) {
    const espai = textPla.lastIndexOf(' ', fins)
    if (espai > desde) fins = espai
  }
  return `${desde > 0 ? '…' : ''}${textPla.slice(desde, fins).trim()}${
    fins < textPla.length ? '…' : ''
  }`
}

// Els blocs que contenen la consulta, amb la pàgina. Si la frase exacta hi és,
// aquell bloc va primer: és el que la persona vol veure.
export function fragmentsAmbPagina(text, consulta, maxim = 2) {
  const paraules = paraulesDe(consulta)
  if (!paraules.length) return []
  const frase = normalitza(consulta)
  const ambFrase = paraules.length > 1

  const puntuats = []
  for (const bloc of blocsAmbPagina(text)) {
    const normalitzat = ` ${normalitza(bloc.text)} `
    let punts = 0
    if (ambFrase && normalitzat.includes(` ${frase} `)) punts += 100
    const mots = new Set(normalitzat.split(' '))
    let trobades = 0
    for (const paraula of paraules) {
      if ([...mots].some((mot) => coincideix(mot, [paraula]))) trobades += 1
    }
    if (trobades === 0) continue
    // Un bloc amb totes les paraules val molt més que un amb una de sola.
    punts += trobades * 10
    if (trobades === paraules.length) punts += 25
    puntuats.push({ ...bloc, punts, trobades })
  }

  puntuats.sort((a, b) => b.punts - a.punts || a.pagina - b.pagina)
  return puntuats.slice(0, maxim).map((bloc) => ({
    texte: retalla(bloc.text.replace(/\s+/g, ' '), paraules, 260),
    pagina: bloc.pagina,
    punts: bloc.punts,
  }))
}

// Com de bo és un document per a aquesta consulta, mirant el text sencer: la
// frase exacta val molt més que les paraules soltes. Serveix per reordenar els
// primers resultats, que són els únics que es baixen.
export function puntsDeText(text, consulta) {
  const paraules = paraulesDe(consulta)
  if (!paraules.length || !text) return 0
  const normalitzat = ` ${normalitza(String(text).replace(/^---\n[\s\S]*?\n---\n/, ''))} `
  let punts = 0
  if (paraules.length > 1) {
    const frase = ` ${paraules.join(' ')} `
    let desde = 0
    // Les ocurrències compten, però amb topall: un document que repeteix la
    // frase vint vegades no és vint vegades més rellevant.
    for (let i = 0; i < 5; i += 1) {
      const trobat = normalitzat.indexOf(frase, desde)
      if (trobat < 0) break
      punts += 80
      desde = trobat + 1
    }
  }
  for (const paraula of paraules) {
    let desde = 0
    let cops = 0
    while (cops < 20) {
      const trobat = normalitzat.indexOf(paraula, desde)
      if (trobat < 0) break
      cops += 1
      desde = trobat + paraula.length
    }
    punts += cops * 2
  }
  return punts
}

// ---- Cerca global (tot el corpus) ----

// Les porcions van per les dues primeres lletres del terme, com al generador.
export function porcioDe(terme) {
  return normalitza(terme).replace(/[^a-z0-9]/g, '').slice(0, 2).padEnd(2, '_')
}

// El manifest és gran (tots els documents del directori): només es baixa quan
// algú busca a tot el corpus, no en entrar a la pàgina.
export function carregaIndexGlobal() {
  if (!promesaGlobal) {
    promesaGlobal = fetch('/text/tothom/index.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((dades) => (dades ? { ...dades, docs: dades.docs ?? [] } : null))
      .catch(() => null)
  }
  return promesaGlobal
}

function carregaPorcio(prefix) {
  if (cachePorcions.has(prefix)) return cachePorcions.get(prefix)
  const promesa = fetch(`/text/tothom/${prefix}.json`)
    .then((r) => (r.ok ? r.json() : null))
    .then((dades) => {
      if (!dades) return null
      const termes = dades.termes ?? {}
      const llista = Object.keys(termes)
      return { termes, llista, conjunt: new Set(llista) }
    })
    .catch(() => null)
  cachePorcions.set(prefix, promesa)
  return promesa
}

// Els documents d'una paraula a l'índex global, amb les mateixes variants
// morfològiques que la cerca dins d'un municipi. Baixa només la porció de la
// paraula (i la de les variants, que comparteixen prefix).
async function documentsDeParaulaGlobal(paraula) {
  const porcio = await carregaPorcio(porcioDe(paraula))
  if (!porcio) return null
  return documentsDeParaula({ termes: porcio.termes }, paraula, porcio)
}

export async function cercaGlobal(index, consulta) {
  const paraules = paraulesDe(consulta)
  if (!index || paraules.length === 0) {
    return { resultats: [], paraules, absents: [] }
  }

  const absents = []
  let interseccio = null
  const exactes = new Map()

  for (const paraula of paraules) {
    const trobat = await documentsDeParaulaGlobal(paraula)
    if (!trobat) {
      absents.push(paraula)
      continue
    }
    for (const doc of trobat.exactes) exactes.set(doc, (exactes.get(doc) ?? 0) + 1)
    const altres = new Set(trobat.docs)
    if (interseccio === null) {
      interseccio = altres
    } else {
      const seguent = new Set()
      for (const doc of interseccio) if (altres.has(doc)) seguent.add(doc)
      interseccio = seguent
    }
    if (interseccio.size === 0) break
  }

  if (absents.length > 0 || !interseccio) {
    return { resultats: [], paraules, absents }
  }

  const frase = normalitza(consulta)
  const docs = [...interseccio]
    .map((i) => index.docs[i])
    .filter(Boolean)
    .map((doc) => ({
      ine: doc.m,
      municipi: doc.n,
      id: doc.i,
      titol: doc.t,
      data: doc.d,
      classe: doc.k,
    }))

  // El mateix document (un conveni, una ordenança supramunicipal) penja del
  // portal de diversos ajuntaments amb el mateix títol i la mateixa data. Es
  // mostra una vegada i s'anoten els altres municipis: si no, la primera
  // pàgina de resultats és el mateix document vuit vegades.
  const perClau = new Map()
  for (const doc of docs) {
    const clau = `${doc.id}|${normalitza(doc.titol ?? '')}|${doc.data ?? ''}`
    const vist = perClau.get(clau)
    if (vist) {
      vist.tambeA = vist.tambeA ?? []
      if (doc.municipi) vist.tambeA.push(doc.municipi)
      continue
    }
    perClau.set(clau, doc)
  }
  const unics = [...perClau.values()]

  // Mateixa puntuació que dins d'un municipi (títol i data), però en global el
  // volum és molt més gran i el títol encara ajuda més a encertar.
  for (const doc of unics) {
    const titol = normalitza(doc.titol ?? '')
    let total = 0
    for (const paraula of paraules) {
      if (titol.split(' ').includes(paraula)) total += 12
      else if (titol.includes(paraula)) total += 8
    }
    if (titol.includes(frase)) total += 20
    doc.punts = total
  }

  unics.sort(
    (a, b) =>
      b.punts - a.punts ||
      comparaData(a, b) ||
      String(a.titol ?? '').localeCompare(String(b.titol ?? ''), 'ca')
  )

  return { resultats: unics, paraules, absents }
}

// Reordena els primers resultats amb el text a la mà: primer els que tenen la
// frase sencera, després els que la tenen més vegades. Retorna els resultats
// amb `fragments` i `puntsText` afegits.
export async function refinaAmbText(resultats, consulta, maxim = 24) {
  const primers = resultats.slice(0, maxim)
  const resta = resultats.slice(maxim)
  const textos = await Promise.all(
    primers.map((doc) =>
      descarregaText({ ine: doc.ine, id: doc.id, fitxer: doc.fitxer }).catch(() => null)
    )
  )
  const refinats = primers.map((doc, i) => {
    const text = textos[i]
    if (!text) return { ...doc, fragments: [], puntsText: null }
    return {
      ...doc,
      fragments: fragmentsAmbPagina(text, consulta),
      puntsText: puntsDeText(text, consulta),
    }
  })
  // Sense text no es pot afirmar res: aquests van al darrere dels que sí que
  // tenen la paraula al text (que és el que s'ha buscat).
  refinats.sort((a, b) => {
    const ta = a.puntsText ?? -1
    const tb = b.puntsText ?? -1
    return tb - ta || b.punts - a.punts || comparaData(a, b)
  })
  return [...refinats, ...resta]
}
