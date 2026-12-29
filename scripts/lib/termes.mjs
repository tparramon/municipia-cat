// Tokenització del corpus per als dos índexs de cerca.
//
// `indexa-cerca.mjs` i `indexa-cerca-global.mjs` han de produir EXACTAMENT els
// mateixos termes que `normalitza()`, però passar `normalitza()` per tot el text
// és el que es menjava mitja hora de desplegament: amb 1,5 GB de corpus, fer
// `toLowerCase()`, descompondre a NFD, treure els diacrítics amb `\p{Diacritic}`
// i després `.match(/[\p{L}\p{N}]+/gu)` per materialitzar centenars de milions de
// paraules costa més que llegir els fitxers.
//
// Aquí es fa el mateix resultat amb tres canvis que no toquen la semàntica:
//
//   1. Els diacrítics es treuen amb una classe de caràcters literal en lloc de
//      la propietat `\p{Diacritic}` (3x més ràpid a V8). La classe és exactament
//      la mateixa llista de code points, generada de la propietat; vegeu
//      `DIACRITICS` més avall.
//   2. Els termes es busquen amb `[a-z0-9]+` sobre el text ja normalitzat: després
//      de treure els diacrítics i passar a minúscules, qualsevol caràcter que
//      quedi fora de `[a-z0-9]` separa igual que el `[^a-z0-9]+` de sempre.
//   3. Es deduplica abans de res: un document de 400 pàgines té 200.000 paraules
//      i només unes 15.000 de diferents, i el filtre de buits i de paraules
//      curtes s'aplica a les úniques.
//
// `tests/termes.test.js` comprova la igualtat amb la implementació de referència
// sobre textos difícils i sobre documents reals del corpus (incloent-hi els plans
// del RPUC, que són els més grans).

// Els termes d'un document, tal com els entén el client: minúscules, sense
// accents i només lletres i xifres.
const PARAULES = /[a-z0-9]+/g
const DIGITS = /^\d+$/
const PARAULA_MINIMA = 3

// Puja aquesta versió quan canviï la tokenització (`termesDe`, `parellesDe`,
// `BUITS` o el format dels postings). La clau d'un `cerca.json` la inclou, de
// manera que un canvi del tokenitzador invalida tots els índexs en cau i tots
// es refan sols a la propera passada.
export const VERSIO_TOKENITZADOR = 'termes-2'

// Els code points de la propietat Unicode `Diacritic`, en rangs. Generat amb:
//
//   node -e 'const re=/\p{Diacritic}/u; const cps=[]; for(let cp=0;cp<=0x10FFFF;cp++){ if(cp>=0xD800&&cp<=0xDFFF) continue; if(re.test(String.fromCodePoint(cp))) cps.push(cp) } …'
//
// No s'hi pot posar `\p{Diacritic}` directament perquè V8 el resol a 36 MB/s i
// aquesta classe a 115 MB/s. Si algun dia s'actualitza Unicode, es regenera: els
// tests fallen si la classe deixa de coincidir amb la propietat.
const RANGS_DIACRITICS =
  '\\u005e\\u0060\\u00a8\\u00af\\u00b4\\u00b7-\\u00b8\\u02b0-\\u034e\\u0350-\\u0357' +
  '\\u035d-\\u0362\\u0374-\\u0375\\u037a\\u0384-\\u0385\\u0483-\\u0487\\u0558-\\u0559' +
  '\\u058b-\\u058c\\u0591-\\u05bd\\u05bf\\u05c1-\\u05c2\\u05c4-\\u05c5\\u05c7-\\u05c9' +
  '\\u064b-\\u0652\\u0656-\\u0658\\u06df-\\u06e0\\u06e2\\u06e5-\\u06e6\\u06ea-\\u06ec' +
  '\\u0730-\\u074a\\u07a6-\\u07b0\\u07eb-\\u07f5\\u0818-\\u0819\\u0898-\\u089f' +
  '\\u08c9-\\u08d3\\u08e3-\\u08fe\\u093c\\u094d\\u0951-\\u0954\\u0971\\u09bc\\u09cd' +
  '\\u0a3c\\u0a4d\\u0abc\\u0acd\\u0afd-\\u0aff\\u0b3c\\u0b4d\\u0b53-\\u0b55\\u0bcd\\u0c3c' +
  '\\u0c4d\\u0cbc\\u0ccd\\u0d3b-\\u0d3c\\u0d4d\\u0dca\\u0e3a\\u0e47-\\u0e4c\\u0e4e\\u0eba' +
  '\\u0ec8-\\u0ecc\\u0f18-\\u0f19\\u0f35\\u0f37\\u0f39\\u0f3e-\\u0f3f\\u0f82-\\u0f84' +
  '\\u0f86-\\u0f87\\u0fc6\\u1037\\u1039-\\u103a\\u1063-\\u1064\\u1069-\\u106d' +
  '\\u1087-\\u108d\\u108f\\u109a-\\u109b\\u135d-\\u135f\\u1714-\\u1715\\u1734' +
  '\\u17c9-\\u17d3\\u17dd\\u1939-\\u193b\\u1a60\\u1a75-\\u1a7c\\u1a7f\\u1ab0-\\u1abe' +
  '\\u1ac1-\\u1acb\\u1acf-\\u1af0\\u1b34\\u1b44\\u1b6b-\\u1b73\\u1baa-\\u1bab\\u1be6' +
  '\\u1bf2-\\u1bf3\\u1c36-\\u1c37\\u1c78-\\u1c7d\\u1cd0-\\u1ce8\\u1ced\\u1cf4' +
  '\\u1cf7-\\u1cf9\\u1d2c-\\u1d6a\\u1d9b-\\u1dbe\\u1dc4-\\u1dcf\\u1df5-\\u1dff\\u1fbd' +
  '\\u1fbf-\\u1fc1\\u1fcd-\\u1fcf\\u1fdd-\\u1fdf\\u1fed-\\u1fef\\u1ffd-\\u1ffe\\u208f' +
  '\\u2cef-\\u2cf1\\u2e2f\\u302a-\\u302f\\u3099-\\u309c\\u30fc\\ua66f\\ua67c-\\ua67d' +
  '\\ua67f\\ua69c-\\ua69d\\ua6f0-\\ua6f1\\ua700-\\ua721\\ua788-\\ua78a\\ua7f1' +
  '\\ua7f8-\\ua7f9\\ua806\\ua82c\\ua8c4\\ua8e0-\\ua8f1\\ua92b-\\ua92e\\ua953\\ua9b3' +
  '\\ua9c0\\ua9e5\\uaa7b-\\uaa7d\\uaabf-\\uaac2\\uaaf6\\uab5b-\\uab5f\\uab69-\\uab6b' +
  '\\uabec-\\uabed\\ufb1e\\ufe20-\\ufe2f\\uff3e\\uff40\\uff70\\uff9e-\\uff9f\\uffe3' +
  '\\u{102e0}\\u{10780}-\\u{10785}\\u{10787}-\\u{107b0}\\u{107b2}-\\u{107ba}' +
  '\\u{10a38}-\\u{10a3a}\\u{10a3f}\\u{10ae5}-\\u{10ae6}\\u{10d22}-\\u{10d27}\\u{10d4e}' +
  '\\u{10d69}-\\u{10d6d}\\u{10ecb}-\\u{10ecf}\\u{10ef0}-\\u{10ef7}\\u{10ef9}-\\u{10efa}' +
  '\\u{10efd}-\\u{10eff}\\u{10f46}-\\u{10f50}\\u{10f82}-\\u{10f85}\\u{11046}\\u{11070}' +
  '\\u{110b9}-\\u{110ba}\\u{11133}-\\u{11134}\\u{11173}\\u{111c0}\\u{111ca}-\\u{111cc}' +
  '\\u{11235}-\\u{11236}\\u{112e9}-\\u{112ea}\\u{1133b}-\\u{1133c}\\u{1134d}' +
  '\\u{11366}-\\u{1136c}\\u{11370}-\\u{11374}\\u{113ce}-\\u{113d0}\\u{113d2}-\\u{113d3}' +
  '\\u{113e1}-\\u{113e2}\\u{11442}\\u{11446}\\u{114c2}-\\u{114c3}\\u{115bf}-\\u{115c0}' +
  '\\u{1163f}\\u{116b6}-\\u{116b7}\\u{1172b}\\u{11839}-\\u{1183a}\\u{1193d}-\\u{1193e}' +
  '\\u{11943}\\u{119e0}\\u{11a34}\\u{11a47}\\u{11a99}\\u{11c3f}\\u{11d42}' +
  '\\u{11d44}-\\u{11d45}\\u{11d97}\\u{11dd9}\\u{11f41}-\\u{11f42}\\u{11f5a}' +
  '\\u{13447}-\\u{13455}\\u{1612f}\\u{16af0}-\\u{16af4}\\u{16b30}-\\u{16b36}' +
  '\\u{16d6b}-\\u{16d6c}\\u{16f8f}-\\u{16f9f}\\u{16ff0}-\\u{16ff1}\\u{1aff0}-\\u{1aff3}' +
  '\\u{1aff5}-\\u{1affb}\\u{1affd}-\\u{1affe}\\u{1cf00}-\\u{1cf2d}\\u{1cf30}-\\u{1cf46}' +
  '\\u{1d167}-\\u{1d169}\\u{1d16d}-\\u{1d172}\\u{1d17b}-\\u{1d182}\\u{1d185}-\\u{1d18b}' +
  '\\u{1d1aa}-\\u{1d1ad}\\u{1d250}-\\u{1d252}\\u{1d25b}-\\u{1d25c}\\u{1dfcd}-\\u{1dfcf}' +
  '\\u{1dfd1}-\\u{1dfff}\\u{1e030}-\\u{1e06d}\\u{1e130}-\\u{1e136}\\u{1e2ae}' +
  '\\u{1e2ec}-\\u{1e2ef}\\u{1e5ee}-\\u{1e5ef}\\u{1e8d0}-\\u{1e8d6}\\u{1e944}-\\u{1e946}' +
  '\\u{1e948}-\\u{1e94a}'

const DIACRITICS = new RegExp(`[${RANGS_DIACRITICS}]+`, 'gu')

// Les mateixes llistes que `web/src/lib/cerca.js`: si divergeixen, el client
// demanaria termes que l'índex no té (o al revés) i la cerca fallaria en silenci.
export const BUITS = new Set(
  'a al als el els la les un una uns unes de del dels de les i o u en amb per pel pels pera que què com quan on no si es és son són ser estat esta està han ha he hem havia seu seva seus seves seu this the of and to in'.split(
    /\s+/
  )
)

// Implementació de referència: la de sempre. Serveix per als tests i com a
// definició de què vol dir «els termes d'un document».
export function normalitza(text) {
  return String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

// Els termes únics d'un document, en l'ordre en què surten al text. Fora els
// buits i els de menys de tres lletres (els números sí que hi entren).
export function termesDe(text) {
  const net = String(text).toLowerCase().normalize('NFD').replace(DIACRITICS, '')
  const vistos = new Set()
  const trobats = net.match(PARAULES)
  if (trobats) {
    for (const terme of trobats) {
      // Un terme de dues lletres no aporta res: estalvia la meitat del Set.
      if (terme.length < PARAULA_MINIMA && !DIGITS.test(terme)) continue
      vistos.add(terme)
    }
  }
  const termes = []
  for (const terme of vistos) {
    if (BUITS.has(terme)) continue
    termes.push(terme)
  }
  return termes
}

// ---- Parelles de mots amb majúscula (noms propis) ----
//
// L'índex invertit és a nivell de document: diu que «josep» i «maria» són al
// document, però no si van junts. Amb això sol, buscar «josep maria» retornava
// els 13.875 documents que tenen les dues paraules en algun lloc —la majoria
// «Santa Maria de Palautordera» amb un Josep a qualsevol pàgina— i la persona
// que buscava un nom no trobava res.
//
// Guardar les posicions de totes les paraules multiplicaria l'índex per vint.
// Guardar només les parelles de paraules que comencen amb majúscula («Josep
// Maria», «Santa Maria», «Pla Territorial») costa un 10-20% i cobreix el cas
// que importa: els noms propis. Una parella es desa com un terme més, amb un
// punt volat al mig («josep·maria»), que no pot sortir de cap paraula del text
// i per tant no xoca amb cap terme normal.
//
// Només compten les parelles separades per espais: un salt de línia o un signe
// de puntuació vol dir que les paraules no van juntes a la frase.

const MOT = /[\p{L}\p{M}\p{N}]+/gu
const SEPARADOR = /^ {1,2}$/
export const PARELLA = '·'

// Davant d'un terme de l'índex global: els documents que el tenen AL TÍTOL. No
// surt mai de cap text i, com que la clau de porció només mira lletres i xifres,
// `~pressupost` cau a la mateixa porció que `pressupost`.
export const TITOL = '~'

// Un mot comença amb majúscula si el primer caràcter ho és. Es mira el
// caràcter i prou: `toUpperCase()` sobre una lletra és barat.
function comencaAmbMajuscula(mot) {
  const c = mot[0]
  return c !== undefined && c.toUpperCase() === c && c.toLowerCase() !== c
}

function clauDeMot(mot) {
  return mot
    .toLowerCase()
    .normalize('NFD')
    .replace(DIACRITICS, '')
    .replace(/[^a-z0-9]/g, '')
}

// Les parelles úniques d'un document, en l'ordre en què surten.
export function parellesDe(text) {
  const parelles = new Set()
  const cadena = String(text)
  MOT.lastIndex = 0
  let anterior = null // { clau, fi, nom }
  let trobat
  while ((trobat = MOT.exec(cadena)) !== null) {
    const mot = trobat[0]
    const nom = comencaAmbMajuscula(mot)
    if (anterior && anterior.nom && nom) {
      const separat = cadena.slice(anterior.fi, trobat.index)
      if (SEPARADOR.test(separat)) {
        const segona = clauDeMot(mot)
        // Les paraules d'una lletra («L'Esport» → «L» + «Esport») i els buits
        // no fan parella: omplirien l'índex de soroll.
        if (anterior.clau.length >= 2 && segona.length >= 2) {
          if (!BUITS.has(anterior.clau) && !BUITS.has(segona)) {
            parelles.add(`${anterior.clau}${PARELLA}${segona}`)
          }
        }
      }
    }
    anterior = { clau: clauDeMot(mot), fi: trobat.index + mot.length, nom }
  }
  return [...parelles]
}

// Postings delta-codificats en base64: el format que desxifra el client.
export function varints(numeros) {
  const bytes = []
  let anterior = 0
  for (const n of numeros) {
    let delta = n - anterior
    anterior = n
    while (delta >= 0x80) {
      bytes.push((delta & 0x7f) | 0x80)
      delta >>>= 7
    }
    bytes.push(delta)
  }
  return Buffer.from(bytes).toString('base64')
}
