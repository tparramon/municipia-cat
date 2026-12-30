<script setup>
// Una taula de dades obertes. Quines columnes surten, com es diuen i com es
// llegeix cada valor ho decideix `lib/columnes.js`; aquí només hi ha el filtre
// per any, la cerca i l'ordenació.
import { computed, ref, watch } from 'vue'
import { compta, formataNombre, normalitza } from '@/lib/dades.js'
import {
  aData,
  aNumero,
  columnesVisibles,
  esAdreca,
  esBuit,
  esEuros,
  etiquetaColumna,
  textCela,
} from '@/lib/columnes.js'
import EnllacExtern from './EnllacExtern.vue'

const props = defineProps({
  taula: { type: Object, required: true },
  id: { type: String, default: null },
  nom: { type: String, default: null },
})

const PAS = 100
const COLLATOR = new Intl.Collator('ca', { numeric: true, sensitivity: 'base' })

const files = computed(() => props.taula.files ?? [])

// Una taula d'una sola fila (les dades generals de l'ens) es llegeix camp a camp.
const esFitxa = computed(() => files.value.length === 1)

const colAny = computed(
  () => ['ANY_EXERCICI', 'EXERCICI', 'ANY'].find((c) => props.taula.columnes?.includes(c)) ?? null
)
const anys = computed(() => {
  if (!colAny.value) return []
  const valors = files.value.map((f) => f[colAny.value]).filter((v) => !esBuit(v))
  return [...new Set(valors.map(String))].sort().reverse()
})

// Una sèrie amb una fila per any (padró, deute viu) es llegeix sencera: el
// filtre per any només té sentit quan cada any porta moltes files.
const esSerie = computed(() => files.value.length <= anys.value.length * 2)
const ambFiltreAny = computed(() => !esSerie.value && anys.value.length > 1)

const any = ref('')
const cerca = ref('')
const limit = ref(PAS)
const ordre = ref(null)

const columnes = computed(() => {
  const visibles = columnesVisibles(props.taula, { fitxa: esFitxa.value, any: colAny.value })
  return esSerie.value && colAny.value ? [colAny.value, ...visibles] : visibles
})

// Els pressupostos són un arbre de capítols i conceptes: s'hi manté l'ordre del
// codi i es marca el nivell. La resta de taules amb imports comencen pel més gran.
const jerarquica = computed(() => props.taula.columnes?.includes('NIVELL') ?? false)

watch(
  () => props.taula,
  () => {
    cerca.value = ''
    limit.value = PAS
    any.value = ambFiltreAny.value ? anys.value[0] : ''
    const euros = columnes.value.find((c) => esEuros(c, props.id))
    if (esSerie.value && colAny.value) ordre.value = { col: colAny.value, dir: 'desc' }
    else if (jerarquica.value || !euros) ordre.value = null
    else ordre.value = { col: euros, dir: 'desc' }
  },
  { immediate: true }
)
watch([cerca, any], () => {
  limit.value = PAS
})

const numeriques = computed(() => {
  const conjunt = new Set()
  for (const col of columnes.value) {
    const valors = files.value.map((f) => f[col]).filter((v) => !esBuit(v))
    if (valors.length && valors.every((v) => aNumero(v) !== null)) conjunt.add(col)
  }
  return conjunt
})

function aDreta(col) {
  return numeriques.value.has(col) && !/^(Codi|Any|Exercici|Capítol)$/.test(etiqueta(col))
}

function etiqueta(col) {
  return etiquetaColumna(col, props.id)
}

function ordena(col) {
  const mateixa = ordre.value?.col === col
  const inicial = numeriques.value.has(col) ? 'desc' : 'asc'
  ordre.value = {
    col,
    dir: mateixa ? (ordre.value.dir === 'asc' ? 'desc' : 'asc') : inicial,
  }
  limit.value = PAS
}

function compara(a, b) {
  const { col, dir } = ordre.value
  const [va, vb] = [a[col], b[col]]
  // Els buits, sempre al final.
  if (esBuit(va) || esBuit(vb)) return Number(esBuit(va)) - Number(esBuit(vb))
  const factor = dir === 'asc' ? 1 : -1
  if (numeriques.value.has(col)) return (aNumero(va) - aNumero(vb)) * factor
  return COLLATOR.compare(aData(va) ?? va, aData(vb) ?? vb) * factor
}

function codi(fila) {
  return String(fila.CODI_PANTALLA ?? fila.ESTRUCTURA ?? fila.CODI_ESTRUCTURA ?? fila.CODI_CAPITOL ?? '')
}

function comparaCodi(a, b) {
  const [pa, pb] = [String(a.TIPUS_PARTIDA ?? ''), String(b.TIPUS_PARTIDA ?? '')]
  if (pa !== pb) return pa < pb ? -1 : 1
  if (a.ORDRE !== undefined) return Number(a.ORDRE) - Number(b.ORDRE)
  const [ca, cb] = [codi(a), codi(b)]
  if (!jerarquica.value) return COLLATOR.compare(ca, cb)
  // Comparació per prefix, no numèrica: «12» va darrere d'«1» i davant de «13».
  return ca === cb ? 0 : ca < cb ? -1 : 1
}

const filtrades = computed(() => {
  const agulla = normalitza(cerca.value)
  return files.value
    .filter((f) => !any.value || String(f[colAny.value]) === any.value)
    .filter((f) => !agulla || columnes.value.some((c) => normalitza(textCela(f[c], c, props.id)).includes(agulla)))
    .sort(ordre.value ? compara : comparaCodi)
})
const mostrades = computed(() => filtrades.value.slice(0, limit.value))

function ariaSort(col) {
  if (ordre.value?.col !== col) return 'none'
  return ordre.value.dir === 'asc' ? 'ascending' : 'descending'
}

function nivell(fila) {
  if (!jerarquica.value || ordre.value) return 0
  return Math.max(0, Number(fila.NIVELL) || 0)
}

function esConcepte(col) {
  return col === 'DESCRIPCIO' || col === 'DESC_ESTRUCTURA'
}
</script>

<template>
  <dl v-if="esFitxa" class="panell fitxa">
    <div v-for="col in columnes" :key="col">
      <dt>{{ etiqueta(col) }}</dt>
      <dd>
        <EnllacExtern v-if="esAdreca(files[0][col])" :href="files[0][col]">{{
          files[0][col].replace(/^https?:\/\/(www\.)?|\/$/g, '')
        }}</EnllacExtern>
        <template v-else>{{ textCela(files[0][col], col, id) }}</template>
      </dd>
    </div>
  </dl>

  <div v-else>
    <div v-if="files.length > 15 || ambFiltreAny" class="eines">
      <label class="camp creix">
        <span class="etiqueta">Cerca a la taula</span>
        <input v-model="cerca" class="entrada" type="search" autocomplete="off" />
      </label>
      <label v-if="ambFiltreAny" class="camp">
        <span class="etiqueta">Exercici</span>
        <select v-model="any" class="entrada">
          <option v-for="a in anys" :key="a" :value="a">{{ a }}</option>
          <option value="">Tots els exercicis</option>
        </select>
      </label>
      <p class="recompte" role="status">{{ compta(filtrades.length, 'fila', 'files') }}</p>
    </div>

    <p v-if="!filtrades.length" class="panell buit">Cap fila coincideix amb la cerca.</p>
    <div v-else class="panell taula-marc" role="region" tabindex="0" :aria-label="nom ?? 'Taula de dades'">
      <table class="taula-dades">
        <thead>
          <tr>
            <th
              v-for="col in columnes"
              :key="col"
              scope="col"
              :class="{ dreta: aDreta(col) }"
              :aria-sort="ariaSort(col)"
            >
              <button type="button" class="ordena" @click="ordena(col)">{{ etiqueta(col) }}</button>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(fila, i) in mostrades" :key="i" :class="{ capitol: nivell(fila) === 1 }">
            <td
              v-for="col in columnes"
              :key="col"
              :class="{ dreta: aDreta(col), concepte: esConcepte(col), data: aData(fila[col]) }"
              :style="esConcepte(col) && nivell(fila) > 1 ? { '--nivell': nivell(fila) - 1 } : null"
            >
              <EnllacExtern v-if="esAdreca(fila[col])" :href="fila[col]">Obre</EnllacExtern>
              <template v-else>{{ textCela(fila[col], col, id) }}</template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <p v-if="filtrades.length > limit" class="accions mes">
      <button type="button" class="boto" @click="limit += PAS * 3">Mostra més files</button>
      <span class="recompte">{{ formataNombre(limit) }} de {{ formataNombre(filtrades.length) }}</span>
    </p>
  </div>
</template>

<style scoped>
.fitxa > div {
  display: grid;
  grid-template-columns: minmax(9rem, 18rem) minmax(0, 1fr);
  gap: var(--e-4);
  padding: var(--e-3) var(--e-5);
  font-size: var(--t-s);
}

.fitxa > div + div {
  border-top: var(--vora);
}

.fitxa dt {
  color: var(--ink-soft);
}

/* Una adreça sencera sense espais no es trenca a mig mot: si no hi cap, el
   valor es desplaça horitzontalment dins de la seva cel·la. */
.fitxa dd {
  min-width: 0;
  overflow-x: auto;
}

.capitol > td {
  font-weight: 600;
}

.data {
  white-space: nowrap;
}

.concepte {
  min-width: 16rem;
}

.taula-dades td.concepte {
  padding-left: calc(var(--e-4) + var(--nivell, 0) * var(--e-4));
}

.mes {
  margin-top: var(--e-4);
}

@media (max-width: 560px) {
  .fitxa > div {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
    padding-inline: var(--e-4);
  }

  /* Amb menys marge i una columna de concepte més estreta, les taules de tres
     columnes (codi, concepte i valor) caben senceres al mòbil. */
  .taula-dades :is(th, td) {
    padding-inline: var(--e-3);
  }

  .concepte {
    min-width: 8rem;
  }
}
</style>
