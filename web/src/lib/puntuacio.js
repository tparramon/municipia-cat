// Punts de documentació d'un municipi (0–100).
//
// Per què no n'hi havia prou amb el percentatge de seccions
// ---------------------------------------------------------
// La mesura anterior era `(seccions amb documents + seccions amb el text de la
// pàgina) / 135`. Tenia dos vicis:
//
//   · Comptava la pàgina de plantilla de l'AOC com a informació publicada. Un
//     ajuntament que no ha penjat res de res pot tenir 135 pàgines amb la
//     descripció de què hi hauria d'haver i sortir amb un 100 % de cobertura.
//   · Tot pesava igual: una secció amb un document valia el mateix que una amb
//     quatre-cents, i un portal amb mil actes de ple i quatre seccions més
//     quedava per davant d'un que publica de tot, poc i bé.
//
// Com es calcula ara
// ------------------
// Quatre dimensions, cadascuna entre 0 i 1, en **mitjana geomètrica**:
//
//   amplada      seccions amb documents / 53      (quantes coses publica)
//   profunditat  documents per secció coberta     (quant n'hi ha de cada cosa)
//   volum        documents transcrits             (quant de gros és el corpus)
//   actualitat   anys des de l'última publicació pròpia
//
// La mitjana geomètrica és la decisió important: amb una mitjana aritmètica, qui
// destaca en una dimensió compensa les altres i el rànquing menteix. Amb la
// geomètrica, un zero en una dimensió enfonsa el total, que és exactament el que
// volem dir: un portal és bo si publica molt, de moltes coses, de manera
// regular i fa poc. És el mateix criteri que el Handbook on Constructing
// Composite Indicators (OECD/JRC, 2008) assenyala per als índexs compostos on
// les dimensions no són intercanviables.
//
// Els sostres (53 seccions, 113 documents per secció, 1.644 documents) no són
// ideals teòrics: són el màxim observat al corpus el 2026. Per tant 100 punts
// vol dir «com el millor portal que tenim», no «portal perfecte». Si algun dia
// algú supera el sostre, la constant s'apuja i tothom es recalcula igual.

export const SOSTRES = {
  seccions: 53,
  documentsPerSeccio: 113,
  documents: 1644,
}

// Anys sense publicar res propi → factor d'actualitat. Fins a un any, complert;
// a partir d'aquí baixa fins a 0,2 als vuit anys. Sense data, 0,5: no es
// premia ni es castiga el que el portal no declara.
export function factorActualitat(anys) {
  if (anys === null || anys === undefined) return 0.5
  if (anys <= 1) return 1
  return Math.max(0.2, 1 - ((anys - 1) * 0.8) / 7)
}

// Anys sencers des d'una data ISO fins avui. Serveix per no haver de calcular
// el manteniment dues vegades (l'índex i les estadístiques).
export function anysDesDe(iso, avui = new Date()) {
  if (!iso) return null
  const [any, mes, dia] = String(iso).split('-').map(Number)
  if (!any) return null
  let anys = avui.getFullYear() - any
  if (avui.getMonth() + 1 < mes || (avui.getMonth() + 1 === mes && avui.getDate() < dia)) anys -= 1
  return Math.max(anys, 0)
}

const limit = (n) => Math.min(Math.max(n, 0), 1)
const escala = (valor, sostre) => (valor > 0 ? limit(Math.log1p(valor) / Math.log1p(sostre)) : 0)

// `resum` és el de `web/public/dades/<slug>/index.json`.
export function puntuacioDe(resum) {
  const seccions = resum?.seccions ?? 0
  const ambDades = resum?.amb_dades ?? 0
  const documents = resum?.documents ?? 0

  const amplada = seccions ? limit(ambDades / SOSTRES.seccions) : 0
  const profunditat = ambDades ? escala(documents / ambDades, SOSTRES.documentsPerSeccio) : 0
  const volum = escala(documents, SOSTRES.documents)
  const actualitat = factorActualitat(
    resum?.anys_sense_actualitzar_propi ?? anysDesDe(resum?.actualitzat_propi),
  )

  const zero = !documents || !ambDades
  const punts = zero
    ? 0
    : Math.round(100 * (amplada * profunditat * volum * actualitat) ** 0.25)

  return {
    punts,
    amplada: Math.round(amplada * 100),
    profunditat: Math.round(profunditat * 100),
    volum: Math.round(volum * 100),
    actualitat: Math.round(actualitat * 100),
  }
}

// Els talls són el p95, el p75 i el p40 de la distribució del corpus el 2026:
// 43 caps davanters, 186 consolidats, 275 en marxa, 104 en primera passa i 203
// sense res transcrit. El tall de dalt és el p95 dels 947 municipis (75 punts),
// no dels que tenen documents: un municipi sense res hi compta com a zero, que
// és el que és. Cada nivell té municipis; si un nivell es buida, els talls s'han
// de tornar a mirar.
export const NIVELLS = [
  {
    clau: 'capdavanter',
    nom: 'Capdavanter',
    minim: 75,
    descripcio: 'Publica molt, de moltes seccions i ho manté al dia. El 5 % millor dels 947 municipis.',
  },
  {
    clau: 'consolidat',
    nom: 'Consolidat',
    minim: 55,
    descripcio: 'Cobreix bona part del portal amb documents i el manté.',
  },
  {
    clau: 'en-marxa',
    nom: 'En marxa',
    minim: 28,
    descripcio: 'Hi ha documents en diverses seccions, però encara hi ha forats.',
  },
  {
    clau: 'primera-passa',
    nom: 'Primera passa',
    minim: 1,
    descripcio: 'Hem començat a transcriure, però el portal queda gairebé tot per fer.',
  },
  {
    clau: 'pendent',
    nom: 'Pendent',
    minim: 0,
    descripcio: 'Encara no n’hem transcrit cap document.',
  },
]

export function nivellPuntuacio(resum) {
  const detall = puntuacioDe(resum)
  const nivell = NIVELLS.find((n) => detall.punts >= n.minim) ?? NIVELLS[NIVELLS.length - 1]
  return { ...nivell, ...detall }
}

// Percentatge de seccions amb documents sobre el total del catàleg. És una
// dada de context, no el rànquing: no diu res de quant n'hi ha a cada secció.
export function coberturaDe(resum) {
  if (!resum?.seccions) return 0
  return Math.round((((resum.amb_dades ?? 0) / resum.seccions) * 100))
}
