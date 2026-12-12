<script setup>
// Taula de dades obertes. Les columnes no es fixen: cada dataset en porta les
// seves (programes, capitols, carrecs, padro...), aixi que la taula les
// descobreix i nomes en treu les que son identificadors interns.
import { computed, ref, watch } from 'vue'
import { formataNombre } from '@/lib/dades.js'

const props = defineProps({
  taula: { type: Object, required: true },
  nom: { type: String, default: null },
})

const COLUMNES_SOROLL = new Set([
  '_id',
  'CODI_ENS',
  'NOM_ENS',
  'NOM_COMPLERT',
  'ID_ESTRUCTURA',
  'CODI_DOCUMENT',
  'LATITUD',
  'LONGITUD',
])

// Els noms de columna de l'AOC son identificadors. A la pantalla s'hi posa el
// nom que faria servir el portal.
const ETIQUETES_COL = {
  CODI_PANTALLA: 'Codi',
  ESTRUCTURA: 'Codi',
  CODI_CAPITOL: 'Capítol',
  CAPITOL: 'Denominació',
  DESCRIPCIO: 'Descripció',
  DESC_ESTRUCTURA: 'Concepte',
  NIVELL: 'Nivell',
  IMPORT: 'Import',
  EUROS_HABITANT: '€ per habitant',
  IMPORT_PRESSU_FINAL: 'Crèdit definitiu',
  IMPORT_LIQUIDAT: 'Liquidat',
  IMPORT_PREV_CRED: 'Previsió inicial',
  IMPORT_DRET_OBLIG: 'Drets reconeguts',
  IMPORT_REC_PAG: 'Recaptació',
  IMP_EXE_TANC: 'Execució',
  TIPUS_PARTIDA: 'Partida',
  TIPUS_CLASSIF: 'Classificació',
  ANY_EXERCICI: 'Exercici',
  ANY: 'Any',
  NOM_REGIDOR: 'Regidor/a',
  CARREC: 'Càrrec',
  PARTIT: 'Partit',
  AREA: 'Àrea',
  ADREÇA: 'Adreça',
  ALTURA: 'Altitud',
  AMBIT: 'Àmbit',
  ANY_CENS: 'Any del cens',
  ARTICLE: 'Article',
  CAPICOM: 'Capital de comarca',
  CENS: 'Població',
  CIF: 'CIF',
  CODCOMARCA: 'Codi de comarca',
  CODIPOSTAL: 'Codi postal',
  CODIPROV: 'Codi de província',
  CODITIPUS: 'Codi de tipus',
  COMARCA: 'Comarca',
  DATA_ACTUALITZACIO: "Data d'actualització",
  DELEGACIO_GOVERN: 'Delegació del Govern',
  DIR3: 'DIR3',
  DISSOLT: 'Dissolt',
  E_MAIL: 'Correu',
  E_MAIL_RGPD: 'Correu de protecció de dades',
  FAX: 'Fax',
  GENTILICI: 'Gentilici',
  HD: 'Hora del dia',
  HORARI: "Horari d'atenció",
  LOCALITAT_CP: 'Localitat i codi postal',
  MUNICAT: 'Municat',
  MUNICIPI: 'Municipi',
  NOMTIPUS: 'Tipus d’ens',
  NOM_CAPITAL: 'Capital',
  ORDENACIO_ALFABETICA: 'Ordenació alfabètica',
  PARTIT_ELECTORAL: 'Partit judicial',
  PARTIT_JUDICIAL: 'Partit judicial',
  PLANOL_CARRERS: 'Plànol de carrers',
  PROVINCIA: 'Província',
  SALUTACIO: 'Salutació',
  SIGLACOM: 'Sigla de comarca',
  SITUA_GEO_COMARCA: 'Situació geogràfica (comarca)',
  SITUA_GEO_MUNICIPI: 'Situació geogràfica (municipi)',
  SUPERFICIE: 'Superfície',
  TELÈFON: 'Telèfon',
  WEB: 'Web',
  DESCRIPCIO_PERFIL_CONTRACTANT: 'Perfil del contractant',
  ES_ENTITAT_REGISTRE_IDCAT: 'Al Registre IDCAT',
  ES_ENTITAT_REGISTRE_TCAT: 'Al Registre TCAT',
  TE_FACTURA_ELECTRONICA: 'Factura electrònica',
  TE_INSTANCIA_GENERICA: 'Instància genèrica',
  TE_NOTIFICACIO_ELECTRONICA: 'Notificació electrònica',
  TE_ORDENANCA_REGULADORA: 'Ordenança reguladora',
  URL_CARPETA_CIUTADA: 'Carpeta ciutadana',
  URL_CATALEG_SERVEIS: 'Catàleg de serveis',
  URL_FACTURA_ELECTRONICA: 'Factura electrònica (enllaç)',
  URL_INSTANCIA_GENERICA: 'Instància genèrica (enllaç)',
  URL_NOTIFICACIO_ELECTRONICA: 'Notificació electrònica (enllaç)',
  URL_PERFIL_CONTRACTANT: 'Perfil del contractant (enllaç)',
  URL_QUEIXES_SUGGERIMENTS: 'Queixes i suggeriments',
  URL_REPRESENTA: 'Representa',
  URL_SAIP: "Sol·licitud d'accés a la informació pública",
  URL_SEU_ELECTRONICA: 'Seu electrònica',
  URL_TAULER_ELECTRONIC: 'Tauler electrònic',
  URL_TRAMITS: 'Tràmits',
  URL_VISOR_CARTOGRAFIC: 'Visor cartogràfic',
  URL_VISOR_URBANISME: 'Visor d’urbanisme',
  URL_WEB: 'Web',
}

// Valors codificats de l'AOC que es llegeixen millor amb paraules.
const ETIQUETES_VALOR = {
  TIPUS_PARTIDA: { D: 'Despesa', I: 'Ingrés' },
  TIPUS_CLASSIF: { F: 'Per programa', E: 'Econòmica' },
}

// Camps de si/no de l'AOC.
const FLAGS = /^(CAPICOM|DISSOLT|ARTICLE|ES_ENTITAT_REGISTRE_IDCAT|ES_ENTITAT_REGISTRE_TCAT|TE_|VIGENT|PRORROGABLE)$/

const PREFERIDES = [
  'CODI_PANTALLA',
  'ESTRUCTURA',
  'CODI_CAPITOL',
  'CAPITOL',
  'DESCRIPCIO',
  'DESC_ESTRUCTURA',
  'NOM_REGIDOR',
  'CARREC',
  'PARTIT',
  'AREA',
  'NIVELL',
  'IMPORT',
  'IMPORT_PRESSU_FINAL',
  'IMPORT_LIQUIDAT',
  'IMPORT_PREV_CRED',
  'IMPORT_DRET_OBLIG',
  'IMPORT_REC_PAG',
  'IMP_EXE_TANC',
  'EUROS_HABITANT',
  'TIPUS_PARTIDA',
  'TIPUS_CLASSIF',
  'ANY_EXERCICI',
  'ANY',
]

const files = computed(() => props.taula.files ?? [])

// Una fitxa d'una sola fila (dades generals de l'ens) no es llegeix en
// horitzontal: es mostra camp a camp.
const esFitxa = computed(() => files.value.length === 1)

// Columna d'exercici: cada dataset en diu d'una manera.
const colAny = computed(() => {
  const disponibles = new Set(props.taula.columnes ?? [])
  return ['ANY_EXERCICI', 'EXERCICI', 'ANY'].find((c) => disponibles.has(c)) ?? null
})

const exercicis = computed(() => {
  if (!colAny.value) return []
  const valors = files.value.map((f) => f[colAny.value]).filter((v) => v !== null && v !== undefined)
  return [...new Set(valors.map(String))].sort().reverse()
})

const exercici = ref(null)
watch(
  exercicis,
  (anys) => {
    if (anys.length && !anys.includes(String(exercici.value))) exercici.value = anys[0]
  },
  { immediate: true }
)

// Una columna que te el mateix valor a totes les files no informa de res
// (per exemple TIPUS_PARTIDA=D quan la seccio nomes son despeses). Tambe
// s'amaguen les columnes que repeteixen exactament una altra.
function valorsDe(col) {
  // "01" i 1 son el mateix codi: es comparen sense zeros al davant.
  return files.value.map((f) => String(f[col] ?? '').replace(/^0+(?=\d)/, ''))
}

const columnes = computed(() => {
  const disponibles = (props.taula.columnes ?? []).filter((c) => !COLUMNES_SOROLL.has(c))
  const pref = PREFERIDES.filter((c) => disponibles.includes(c) && c !== colAny.value)
  const resta = disponibles.filter((c) => !pref.includes(c) && c !== colAny.value)
  const candidates = [...pref, ...resta]

  const valors = new Map(candidates.map((c) => [c, valorsDe(c)]))
  const utils = candidates.filter((col) => {
    const v = valors.get(col)
    if (v.length > 1 && new Set(v).size === 1) return false
    return !candidates.some(
      (altre) =>
        altre !== col &&
        candidates.indexOf(altre) < candidates.indexOf(col) &&
        valors.get(altre).join('\u0000') === v.join('\u0000')
    )
  })
  return utils.length ? utils : candidates
})

const cerca = ref('')
const limit = ref(200)

// ---- Ordenació per columnes ----
//
// Les taules grans (pressupost, plantilles, tipus impositius, subvencions) no
// tenen un ordre natural un cop filtrades. Cada capçalera és un botó: ordena
// numèricament si la columna és de números i alfabèticament (en català, amb
// `Intl.Collator`) si és de text. Els valors buits queden sempre al final.

const COLLATOR = new Intl.Collator('ca', { numeric: true, sensitivity: 'base' })

const ordre = ref(null)

// Un valor és número si la font el dona com a número o si és un número amb
// format català ("1.234,56") o amb punt decimal ("1234.56"). Els codis amb
// zeros al davant ("08017") també es poden ordenar com a números.
function esNumero(valor) {
  if (typeof valor === 'number') return Number.isFinite(valor)
  const text = String(valor ?? '').trim()
  if (!text) return false
  return (
    /^-?\d{1,3}(?:\.\d{3})+(?:,\d+)?$/.test(text) ||
    /^-?\d+(?:[.,]\d+)?$/.test(text)
  )
}

const tipusColumnes = computed(() => {
  const mapa = {}
  for (const col of columnes.value) {
    const valors = files.value
      .map((f) => f[col])
      .filter((v) => !buit(v))
    const numerics = valors.filter((v) => esNumero(v))
    mapa[col] = valors.length > 0 && numerics.length / valors.length >= 0.8 ? 'num' : 'text'
  }
  return mapa
})

function esColumnaNumerica(col) {
  return esImport(col) || tipusColumnes.value[col] === 'num'
}

// Ordre inicial: la columna d'import més important, de més a menys. Si la
// taula no porta imports (càrrecs, padró…), es manté l'ordre del portal.
watch(
  columnes,
  (cols) => {
    if (ordre.value && cols.includes(ordre.value.col)) return
    const import_ = cols.find((c) => esImport(c))
    ordre.value = import_ ? { col: import_, dir: 'desc' } : null
  },
  { immediate: true }
)

function ordena(col) {
  if (ordre.value?.col === col) {
    ordre.value = { col, dir: ordre.value.dir === 'asc' ? 'desc' : 'asc' }
  } else {
    ordre.value = { col, dir: esColumnaNumerica(col) ? 'desc' : 'asc' }
  }
  limit.value = 200
}

function buit(valor) {
  return valor === null || valor === undefined || String(valor).trim() === ''
}

function comparaPerColumna(a, b) {
  const { col, dir } = ordre.value
  const va = a[col]
  const vb = b[col]
  // Els buits al final, tant si s'ordena de més a menys com al revés.
  if (buit(va) && buit(vb)) return 0
  if (buit(va)) return 1
  if (buit(vb)) return -1
  const factor = dir === 'asc' ? 1 : -1

  if (esColumnaNumerica(col)) {
    const na = typeof va === 'number' ? va : nombre(va)
    const nb = typeof vb === 'number' ? vb : nombre(vb)
    if (typeof na === 'number' && typeof nb === 'number') {
      if (na !== nb) return (na - nb) * factor
      return 0
    }
  }
  const resultat = COLLATOR.compare(String(va), String(vb))
  return resultat * factor
}

function ordreDelPortal(a, b) {
  // Quan la taula porta despeses i ingressos barrejats, primer es despesa.
  const pa = String(a.TIPUS_PARTIDA ?? '')
  const pb = String(b.TIPUS_PARTIDA ?? '')
  if (pa !== pb) return pa.localeCompare(pb)
  const ea = String(a.ESTRUCTURA ?? a.CODI_PANTALLA ?? a.CODI_CAPITOL ?? '')
  const eb = String(b.ESTRUCTURA ?? b.CODI_PANTALLA ?? b.CODI_CAPITOL ?? '')
  return ea.localeCompare(eb, undefined, { numeric: true })
}

const filtrades = computed(() => {
  const agulla = cerca.value.trim().toLowerCase()
  const filesAny = colAny.value
    ? files.value.filter((f) => !exercici.value || String(f[colAny.value]) === exercici.value)
    : files.value
  const filtradesPerText = agulla
    ? filesAny.filter((f) => Object.values(f).some((v) => String(v ?? '').toLowerCase().includes(agulla)))
    : filesAny
  return [...filtradesPerText].sort(ordre.value ? comparaPerColumna : ordreDelPortal)
})

// Estat de l'ordenació per a `aria-sort` i per pintar la fletxa.
function estatOrdenacio(col) {
  if (ordre.value?.col !== col) return 'none'
  return ordre.value.dir === 'asc' ? 'ascending' : 'descending'
}

function fletxaOrdenacio(col) {
  if (ordre.value?.col !== col) return '↕'
  return ordre.value.dir === 'asc' ? '▲' : '▼'
}

const visibles = computed(() => ({
  total: filtrades.value.length,
  mostrades: filtrades.value.slice(0, limit.value),
}))

watch(cerca, () => {
  limit.value = 200
})

const columnesFitxa = computed(() =>
  columnes.value.filter((c) => String(files.value[0]?.[c] ?? '').trim() !== '')
)

function etiquetaCol(col) {
  if (ETIQUETES_COL[col]) return ETIQUETES_COL[col]
  // Camp desconegut: "URL_WEB" -> "Url web".
  const text = col.toLowerCase().replace(/_/g, ' ')
  return text.charAt(0).toUpperCase() + text.slice(1)
}

function esImport(col) {
  return /^(IMPORT|IMP_|EUROS_)/.test(col)
}

function nombre(valor) {
  if (valor === null || valor === undefined || valor === '') return ''
  if (typeof valor === 'number') return valor
  const text = String(valor).trim()
  // La font barreja "1656000,00" i "1024637.14": si hi ha coma, es el separador
  // decimal; si no, el punt.
  const net = text.includes(',') ? text.replace(/\./g, '').replace(',', '.') : text
  const n = Number(net)
  return Number.isFinite(n) ? n : text
}

const formatEuros = new Intl.NumberFormat('ca-ES', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 2,
})

function celula(fila, col) {
  const valor = fila[col]
  if (esImport(col)) {
    const n = nombre(valor)
    return typeof n === 'number' ? formatEuros.format(n) : (valor ?? '')
  }
  const etiqueta = ETIQUETES_VALOR[col]?.[valor]
  if (etiqueta) return etiqueta
  if (FLAGS.test(col) && (valor === 'S' || valor === 'N')) return valor === 'S' ? 'Sí' : 'No'
  if (typeof valor === 'number') return formataNombre(valor)
  return valor ?? ''
}

function indentacio(fila) {
  const nivell = Number(fila.NIVELL)
  return Number.isFinite(nivell) && nivell > 1 ? { paddingLeft: `${(nivell - 1) * 1.1}rem` } : null
}
</script>

<template>
  <div class="taula-bloc">
    <table v-if="esFitxa" class="fitxa">
      <tbody>
        <tr v-for="col in columnesFitxa" :key="col">
          <th scope="row">{{ etiquetaCol(col) }}</th>
          <td :class="{ num: esImport(col) }">{{ celula(files[0], col) }}</td>
        </tr>
      </tbody>
    </table>

    <template v-else>
    <div class="barra-eines">
      <div v-if="exercicis.length > 1 || (exercicis.length === 1 && exercicis[0] !== 'null')" class="anys" role="tablist" :aria-label="`Exercici${nom ? ': ' + nom : ''}`">
        <button
          v-for="any in exercicis"
          :key="any"
          type="button"
          class="any-boto mono"
          :class="{ actiu: any === exercici }"
          role="tab"
          :aria-selected="any === exercici"
          @click="exercici = any"
        >
          {{ any }}
        </button>
      </div>
      <label class="cerca">
        <span class="sr-only">Cercar a la taula</span>
        <input v-model="cerca" type="search" placeholder="Filtrar files…" />
      </label>
    </div>

    <p class="recompte mono">
      {{ formataNombre(visibles.mostrades.length) }} de {{ formataNombre(visibles.total) }} files
      <template v-if="exercici"> · exercici {{ exercici }}</template>
      <template v-if="ordre"> · per {{ etiquetaCol(ordre.col) }} {{ ordre.dir === 'asc' ? '▲' : '▼' }}</template>
    </p>

    <div class="taula-capsa">
      <table class="taula">
        <thead>
          <tr>
            <th
              v-for="col in columnes"
              :key="col"
              scope="col"
              :class="{ num: esImport(col) }"
              :aria-sort="estatOrdenacio(col)"
            >
              <button
                type="button"
                class="cap-col"
                :class="{ actiu: ordre?.col === col }"
                :title="`Ordena per ${etiquetaCol(col)}`"
                @click="ordena(col)"
              >
                <span>{{ etiquetaCol(col) }}</span>
                <span class="cap-fletxa" aria-hidden="true">{{ fletxaOrdenacio(col) }}</span>
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(fila, i) in visibles.mostrades" :key="i">
            <td
              v-for="col in columnes"
              :key="col"
              :class="{ num: esImport(col), descripcio: col === 'DESCRIPCIO' || col === 'DESC_ESTRUCTURA' }"
            >
              <span :style="col === 'DESCRIPCIO' ? indentacio(fila) : null">
                {{ celula(fila, col) }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <button v-if="visibles.total > limit" type="button" class="boto-mes" @click="limit += 300">
      Mostra'n més
    </button>
    </template>
  </div>
</template>

<style scoped>
.fitxa {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
  border-top: 2px solid var(--ink);
}

.fitxa th {
  text-align: left;
  vertical-align: top;
  font-family: var(--mono);
  font-size: 0.68rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--ink-faint);
  font-weight: 400;
  padding: 0.45rem 1rem 0.45rem 0;
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 55%, transparent);
  width: 14rem;
  white-space: nowrap;
}

.fitxa td {
  padding: 0.45rem 0;
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 55%, transparent);
  overflow-wrap: anywhere;
}

.fitxa td.num {
  text-align: left;
  font-variant-numeric: tabular-nums;
}

.taula-bloc + .taula-bloc {
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: var(--vora);
}

.barra-eines {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.anys {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
}

.any-boto {
  font: inherit;
  font-family: var(--mono);
  font-size: 0.75rem;
  cursor: pointer;
  background: transparent;
  border: 1px solid var(--rule);
  padding: 0.25rem 0.6rem;
  color: var(--ink-soft);
}

.any-boto.actiu {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--paper);
}

.cerca input {
  font: inherit;
  font-size: 0.85rem;
  padding: 0.35rem 0.6rem;
  border: 1px solid var(--rule-strong);
  background: var(--paper-alt);
  color: var(--ink);
  min-width: 14rem;
}

.cerca input:focus {
  outline: 2px solid var(--groc);
  outline-offset: 1px;
}

.recompte {
  font-size: 0.72rem;
  color: var(--ink-faint);
  margin: 0 0 0.75rem;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.taula-capsa {
  overflow-x: auto;
  border-top: 2px solid var(--ink);
}

.taula {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;
}

.taula th {
  text-align: left;
  font-family: var(--mono);
  font-size: 0.68rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--ink-faint);
  font-weight: 400;
  padding: 0.5rem 0.6rem;
  border-bottom: var(--vora);
  white-space: nowrap;
  position: sticky;
  top: 0;
  background: var(--paper);
}

.cap-col {
  display: inline-flex;
  align-items: baseline;
  gap: 0.3rem;
  width: 100%;
  font: inherit;
  font-family: var(--mono);
  font-size: inherit;
  letter-spacing: inherit;
  text-transform: inherit;
  color: inherit;
  background: none;
  border: 0;
  padding: 0;
  margin: 0;
  cursor: pointer;
  text-align: inherit;
}

.taula th.num .cap-col {
  justify-content: flex-end;
}

.cap-col:hover,
.cap-col.actiu {
  color: var(--ink);
}

.cap-col:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.cap-fletxa {
  font-size: 0.62rem;
  line-height: 1;
  opacity: 0.45;
}

.cap-col:hover .cap-fletxa,
.cap-col.actiu .cap-fletxa {
  opacity: 1;
  color: var(--accent);
}

.taula td {
  padding: 0.35rem 0.6rem;
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 55%, transparent);
  vertical-align: top;
}

.taula td.num,
.taula th.num {
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.taula td.descripcio {
  min-width: 18rem;
}

.boto-mes {
  font: inherit;
  margin-top: 1rem;
  padding: 0.45rem 0.9rem;
  background: var(--paper-alt);
  border: 1px solid var(--rule-strong);
  cursor: pointer;
}

.boto-mes:hover {
  border-color: var(--accent);
  color: var(--accent);
}
</style>
