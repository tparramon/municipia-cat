// Estat de les dades d'un municipi (issue #66).
//
// Quatre dimensions explicables, sense índex compost:
//
//   · cobertura (ajuntament): en quantes de les 135 seccions del portal hi ha
//     documents llegibles, quantes són només la pàgina, quantes són en blanc i
//     quantes tenen documents que encara no hem pogut llegir.
//   · frescor (ajuntament): si l'últim document de cada secció és dins del
//     període que li toca, i si les sessions del Ple arriben al mínim legal.
//   · lectura (MunicipIA): quants documents enllaçats hem pogut llegir i quants
//     segueixen pendents perquè són feina nostra.
//   · fonts (MunicipIA): quantes fonts oficials alimenten el municipi.
//
// Tot és JavaScript pla i sense imports perquè el facin servir el script
// d'índex, la web i els tests amb el mateix criteri.

export const PERIODICITATS = {
  sessio: { nom: 'Cada sessió', dies: 92 },
  trimestral: { nom: 'Trimestral', dies: 92 },
  anual: { nom: 'Anual', dies: 365 },
  mandat: { nom: 'Per mandat', dies: 1460 },
  puntual: { nom: 'Puntual', dies: 1825 },
  continu: { nom: 'Continu', dies: 92 },
}

export const PERIODICITATS_VALIDES = Object.keys(PERIODICITATS)

// Una data ISO estricta (YYYY-MM-DD) que existeixi de debò.
export function dataIso(valor) {
  if (typeof valor !== 'string') return null
  const text = valor.trim()
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return null
  const [any, mes, dia] = text.split('-').map(Number)
  if (any < 1900 || any > 2100 || mes < 1 || mes > 12 || dia < 1 || dia > 31) return null
  const data = new Date(Date.UTC(any, mes - 1, dia))
  if (
    data.getUTCFullYear() !== any ||
    data.getUTCMonth() !== mes - 1 ||
    data.getUTCDate() !== dia
  ) {
    return null
  }
  return text
}

// Data vàlida per publicar com a data d'un document: ISO, no anterior a 1990,
// no posterior a avui ni a la data de revisió de la font. Qualsevol altra cosa
// (un any solt, la data del dataset, una data futura) no serveix per dir «quan
// va publicar això l'ajuntament».
export function dataPlausible(valor, { avui = new Date(), max = null } = {}) {
  const iso = dataIso(valor)
  if (!iso) return null
  if (iso < '1990-01-01') return null
  const avuiIso = typeof avui === 'string' ? avui : avui.toISOString().slice(0, 10)
  if (iso > avuiIso) return null
  if (max && dataIso(max) && iso > max) return null
  return iso
}

function diesEntre(a, b) {
  const da = Date.parse(`${a}T00:00:00Z`)
  const db = Date.parse(`${b}T00:00:00Z`)
  if (Number.isNaN(da) || Number.isNaN(db)) return null
  return Math.round((db - da) / 86400000)
}

// Estat de frescor d'una secció segons el seu últim document i la periodicitat
// que li toca. `revisat` és el dia en què es va revisar el portal: una data
// posterior no és creïble i es tracta com si no n'hi hagués.
export function estatFrescor({ ultim, periodicitat, revisat, avui } = {}) {
  const data = dataPlausible(ultim, { avui: avui ?? new Date(), max: revisat })
  if (!data) return 'sense-data'
  const periode = PERIODICITATS[periodicitat]
  if (!periode) return 'sense-data'
  const referencia = dataIso(revisat) ?? (typeof avui === 'string' ? avui : new Date().toISOString().slice(0, 10))
  const dies = diesEntre(data, referencia)
  if (dies === null || dies < 0) return 'sense-data'
  if (dies <= periode.dies * 1.5) return 'al-dia'
  if (dies <= periode.dies * 3) return 'endarrerit'
  return 'aturat'
}

// Mínim legal de sessions ordinàries del Ple (art. 46.2.a LBRL): cada tres
// mesos fins a 5.000 habitants, cada dos mesos de 5.001 a 20.000 i cada mes
// per sobre.
export function minimLegalPlens(poblacio) {
  const n = Number(poblacio) || 0
  if (n <= 5000) return 4
  if (n <= 20000) return 6
  return 12
}

// L'any que es pot jutjar per al mínim legal de plens: l'últim que fa tres mesos
// que és tancat. L'any en curs encara no ha tingut totes les sessions, i l'acta
// de l'última de l'any no es penja fins que s'aprova a la següent. Amb l'any en
// curs, cada 1 de gener tots els ajuntaments passarien a estar per sota.
export function anyDePlens(avui = new Date()) {
  const iso = typeof avui === 'string' ? avui : avui.toISOString()
  const any = Number(iso.slice(0, 4))
  return Number(iso.slice(5, 7)) > 3 ? any - 1 : any - 2
}

// Normalitza el camp lliure `organ` de les sessions a una de les quatre
// categories que la web sap tractar. El text original es conserva a l'índex:
// això només és per filtrar i per pintar.
export function normalitzaOrgan(organ) {
  const t = String(organ ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()
  if (!t) return 'altre'
  // «Junta» ha de ser una paraula: «Ajuntament Ple» porta «junt» a dins i és
  // un ple, no una junta de govern.
  if (/(^|\s)junta(\s|$)/.test(t) || /\bjgl\b/.test(t)) return 'junta-govern'
  if (t.includes('comissi') || t.includes('comisio')) return 'comissio'
  if (/(^|\s)ple(\s|$|\d|\/|-)/.test(t) || t.includes('plenari')) return 'ple'
  return 'altre'
}

// Si una sessió del Ple té acta publicada. L'índex de plens aplega les actes
// (origen `actes`, sense secció, o la taula d'actes) i les convocatòries (la
// secció `convocatories-de-sessions-del-ple`): una convocatòria no és una
// sessió celebrada i no pot comptar per al mínim legal de l'article 46.2.a.
// Una sessió fusionada (convocatòria i acta el mateix dia) porta el document
// de l'acta a dins i sí que compta.
export function teActa(sessio) {
  if (sessio?.amb_acta) return true
  const docs = sessio?.documents ?? []
  if (docs.some((d) => String(d.id ?? '').includes('actes-de-ple'))) return true
  return !String(sessio?.seccio ?? '').endsWith('/convocatories-de-sessions-del-ple')
}

export function esExtraordinaria(sessio) {
  return /extraord|urgent/i.test(String(sessio?.tipus ?? ''))
}

// «5/2026», «05/2026» i «2026/5» són el mateix número de sessió.
function numeroDeSessio(numero) {
  const xifres = (String(numero ?? '').match(/\d+/g) ?? []).map(Number)
  return xifres.length > 1 ? (xifres.find((n) => n < 1900) ?? null) : (xifres[0] ?? null)
}

function origenDe(sessio) {
  return String(sessio.seccio ?? '').split('/').at(-1) || String(sessio.origen ?? '')
}

function uneix(desti, sessio) {
  const documents = [...(desti.documents ?? [])]
  const vistos = new Set(documents.flatMap((d) => [d.id, d.url]).filter(Boolean))
  for (const d of sessio.documents ?? []) {
    if (!vistos.has(d.id) && !vistos.has(d.url)) documents.push(d)
  }
  const unida = { ...sessio, ...desti, documents, amb_acta: teActa(desti) || teActa(sessio) }
  for (const [camp, valor] of Object.entries(sessio)) {
    if (unida[camp] === null || unida[camp] === undefined || unida[camp] === '') unida[camp] = valor
  }
  return unida
}

// El mateix ple pot arribar per tres camins: la taula d'actes del portal, la de
// convocatòries i el PDF de l'acta. Són la mateixa sessió quan coincideixen
// l'òrgan, el dia i el caràcter, i s'han d'ajuntar: comptades per separat, un
// ajuntament sembla que faci el doble de plens dels que fa. Dues sessions del
// mateix camí el mateix dia, o amb números diferents, són dues sessions.
export function uneixSessions(sessions) {
  const sortida = []
  const perDia = new Map()
  const ordre = (s) => (numeroDeSessio(s.numero) === null ? 1 : 0)
  const llista = (sessions ?? []).map((sessio, posicio) => ({ sessio, posicio }))
  for (const { sessio, posicio } of [...llista].sort((a, b) => ordre(a.sessio) - ordre(b.sessio) || a.posicio - b.posicio)) {
    const organ = sessio.organ_normalitzat ?? normalitzaOrgan(sessio.organ)
    if (organ !== 'ple' || !dataIso(sessio.data)) {
      sortida.push({ sessio, posicio })
      continue
    }
    const clau = `${sessio.data}|${esExtraordinaria(sessio)}`
    const germanes = perDia.get(clau) ?? []
    const numero = numeroDeSessio(sessio.numero)
    const origen = origenDe(sessio)
    const lliure = (g) => !g.origens.has(origen)
    const trobada =
      germanes.find((g) => lliure(g) && numero !== null && g.numero === numero) ??
      germanes.find((g) => lliure(g) && (numero === null || g.numero === null))
    if (trobada) {
      trobada.sessio = uneix(trobada.sessio, sessio)
      trobada.posicio = Math.min(trobada.posicio, posicio)
      trobada.numero ??= numero
      trobada.origens.add(origen)
      continue
    }
    const nova = { sessio, posicio, numero, origens: new Set([origen]) }
    perDia.set(clau, [...germanes, nova])
    sortida.push(nova)
  }
  return sortida.sort((a, b) => a.posicio - b.posicio).map((g) => g.sessio)
}

// Les xifres de les sessions un cop ajuntades. Les que només sap la ingesta
// (sessions sense data o amb una data impossible) es conserven tal com venen.
export function resumSessions(sessions, resum = {}) {
  const anys = {}
  for (const s of sessions) if (/^\d{4}$/.test(String(s.any ?? ''))) anys[s.any] = (anys[s.any] ?? 0) + 1
  return {
    ...resum,
    sessions: sessions.length,
    amb_documents: sessions.filter((s) => s.documents?.length).length,
    documents: sessions.reduce((n, s) => n + (s.documents?.length ?? 0), 0),
    amb_ordre_del_dia: sessions.filter((s) => s.ordre_del_dia).length,
    anys,
  }
}

export const NOMS_ORGAN = {
  ple: 'Ple',
  'junta-govern': 'Junta de Govern',
  comissio: 'Comissió',
  altre: 'Altre òrgan',
}

// Franja de població per comparar municipis semblants. Les mateixes als
// rànquings de /dades i a la fitxa: mai no es compara un poble de 200
// habitants amb una ciutat de 100.000.
export const FRANGES_POBLACIO = [
  { id: 'lt-500', nom: 'Menys de 500 habitants', min: 0, max: 499 },
  { id: '500-2k', nom: 'De 500 a 2.000 habitants', min: 500, max: 1999 },
  { id: '2k-5k', nom: 'De 2.000 a 5.000 habitants', min: 2000, max: 4999 },
  { id: '5k-20k', nom: 'De 5.000 a 20.000 habitants', min: 5000, max: 19999 },
  { id: '20k-50k', nom: 'De 20.000 a 50.000 habitants', min: 20000, max: 49999 },
  { id: 'gt-50k', nom: 'Més de 50.000 habitants', min: 50000, max: Infinity },
]

export function franjaPoblacio(poblacio) {
  const n = Number(poblacio)
  if (!Number.isFinite(n) || n <= 0) return null
  return FRANGES_POBLACIO.find((f) => n >= f.min && n <= f.max) ?? null
}

// Quatre xifres (0–100, o un recompte per a `fonts`) per al llistat i els
// rànquings. No hi ha índex compost: cada dimensió es pot ordenar sola.
export function resumDimensions(estat) {
  if (!estat) return { cob: 0, fres: 0, lect: 0, fonts: 0 }
  const coord = estat.ajuntament?.cobertura ?? {}
  const total = coord.total ?? 0
  const cob = total ? Math.round(((coord.amb_text ?? 0) / total) * 100) : 0
  const fre = estat.ajuntament?.frescor?.resum ?? {}
  const seccions = (fre.al_dia ?? 0) + (fre.endarrerit ?? 0) + (fre.aturat ?? 0) + (fre.sense_data ?? 0)
  const fres = seccions
    ? Math.round((((fre.al_dia ?? 0) + (fre.endarrerit ?? 0) * 0.5) / seccions) * 100)
    : 0
  const lec = estat.municipia?.lectura ?? {}
  const unics = lec.unics ?? lec.enllacats ?? 0
  const lect = unics ? Math.round(((lec.extret ?? 0) / unics) * 100) : 0
  // Només compten les fonts que han aportat algun document: revisar un
  // dataset buit no és una font que alimenti el municipi.
  const fonts = (estat.municipia?.fonts?.llista ?? []).filter(
    (f) => (f.documents ?? 0) > 0
  ).length
  return { cob, fres, lect, fonts }
}
