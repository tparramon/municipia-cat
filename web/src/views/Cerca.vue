<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { formataData, formataNombre } from '@/lib/dades.js'
import {
  carregaIndex,
  cercaDetallada,
  destaca,
  fragmentDe,
  municipisAmbCerca,
} from '@/lib/cerca.js'

const route = useRoute()
const router = useRouter()

const municipis = ref([])
const ine = ref(String(route.query.municipi ?? ''))
const consulta = ref(String(route.query.q ?? ''))
const index = ref(null)
const carregant = ref(false)
const fragments = ref({})
const limit = ref(40)
const llistaResultats = ref(null)

const municipi = computed(() => municipis.value.find((m) => m.ine === ine.value) ?? null)

const detall = computed(() =>
  index.value
    ? cercaDetallada(index.value, consulta.value)
    : { resultats: [], paraules: [], absents: [] }
)
const resultats = computed(() => detall.value.resultats)
const absents = computed(() => detall.value.absents)
const visibles = computed(() => resultats.value.slice(0, limit.value))

const hiHaConsulta = computed(() => consulta.value.trim().length > 1)

const llistaAbsents = computed(() =>
  absents.value.map((p) => `«${p}»`).join(' ni ')
)

onMounted(async () => {
  municipis.value = await municipisAmbCerca()
  if (!ine.value) ine.value = municipis.value[0]?.ine ?? ''
  await obreIndex()
})

async function obreIndex() {
  if (!ine.value) return
  carregant.value = true
  index.value = await carregaIndex(ine.value)
  carregant.value = false
  fragments.value = {}
  carregaFragments()
}

watch(ine, async () => {
  router.replace({ query: { ...route.query, municipi: ine.value || undefined } })
  await obreIndex()
})

let temporitzador = null
watch(consulta, () => {
  clearTimeout(temporitzador)
  // Cada consulta nova invalida els fragments de l'anterior: si no, es
  // quedaven pintats amb el text de la cerca anterior.
  fragments.value = {}
  limit.value = 40
  temporitzador = setTimeout(() => {
    router.replace({ query: { ...route.query, q: consulta.value || undefined } })
    carregaFragments()
  }, 250)
})

// El fragment es baixa només per als resultats visibles i només una vegada
// per consulta: si mentrestant la consulta ha canviat, es descarta.
async function carregaFragments() {
  if (!hiHaConsulta.value) return
  const consultaActual = consulta.value
  const pendents = visibles.value
    .slice(0, 8)
    .filter((d) => fragments.value[d.id] === undefined)
  for (const doc of pendents) {
    fragments.value = { ...fragments.value, [doc.id]: null }
    const text = await fragmentDe(doc, consultaActual, ine.value)
    if (consulta.value !== consultaActual) return
    fragments.value = { ...fragments.value, [doc.id]: text }
  }
}

watch(limit, () => carregaFragments())

// Enter fa la cerca de seguida (sense esperar el debounce) i porta el focus al
// primer resultat; la fletxa avall també hi va. Després, Tab i Enter naveguen
// com qualsevol enllaç.
function teclesCamp(event) {
  if (event.key === 'Enter' || event.key === 'ArrowDown') {
    event.preventDefault()
    clearTimeout(temporitzador)
    router.replace({ query: { ...route.query, q: consulta.value || undefined } })
    if (event.key === 'ArrowDown' || resultats.value.length) {
      requestAnimationFrame(() => {
        llistaResultats.value?.querySelector('a')?.focus()
      })
    }
  }
}

function trossos(text) {
  return destaca(text, consulta.value)
}
</script>

<template>
  <div class="marc">
    <header class="cap">
      <p class="eyebrow">Cerca</p>
      <h1 class="titular">Cerca dins del text transcrit</h1>
      <p class="entrada">
        Busca una paraula o una expressió dins dels documents transcrits dels
        portals de transparència. Quan hi ha diverses paraules, els documents han
        de contenir-les totes. El resultat enllaça el text i el document oficial.
      </p>
    </header>

    <div class="eines">
      <label class="camp cerca">
        <span class="etiqueta">Què busques</span>
        <input
          v-model="consulta"
          type="search"
          name="q"
          placeholder="per exemple, bonificació fotovoltaica"
          autocomplete="off"
          autofocus
          aria-describedby="ajuda-cerca"
          @keydown="teclesCamp"
        />
      </label>
      <label class="camp">
        <span class="etiqueta">Municipi</span>
        <select v-model="ine">
          <option v-for="m in municipis" :key="m.ine" :value="m.ine">{{ m.nom }}</option>
        </select>
      </label>
    </div>

    <p id="ajuda-cerca" class="ajuda mono">
      No distingeix accents ni majúscules · accepta arrels («bonific» troba
      «bonificació») · Enter obre el primer resultat
    </p>

    <p v-if="carregant" class="carregant">Carregant l'índex…</p>

    <p v-else-if="!index" class="buit">
      Aquest municipi encara no té índex de cerca. Tria'n un altre o consulta el
      portal oficial des de la seva fitxa.
    </p>

    <template v-else-if="hiHaConsulta">
      <p class="recompte mono" aria-live="polite">
        {{ formataNombre(resultats.length) }}
        {{ resultats.length === 1 ? 'document' : 'documents' }}
        <template v-if="resultats.length > visibles.length">
          · es mostren els {{ visibles.length }} primers
        </template>
        <template v-if="detall.paraules.length > 1">
          · amb {{ detall.paraules.length }} paraules
        </template>
      </p>

      <ul v-if="visibles.length" ref="llistaResultats" class="resultats">
        <li v-for="doc in visibles" :key="doc.id" class="resultat">
          <RouterLink class="resultat-titol" :to="`/municipi/${ine}/document/${doc.id}`">
            {{ doc.titol }}
          </RouterLink>
          <p class="resultat-meta mono">
            <span v-if="doc.data">{{ formataData(doc.data) }}</span>
            <a :href="doc.fitxer" target="_blank" rel="noopener">Text pla ↗</a>
          </p>
          <p v-if="fragments[doc.id]" class="resultat-fragment">
            <template v-for="(tros, i) in trossos(fragments[doc.id])" :key="i">
              <mark v-if="tros.fort">{{ tros.texte }}</mark>
              <template v-else>{{ tros.texte }}</template>
            </template>
          </p>
        </li>
      </ul>

      <button
        v-if="resultats.length > visibles.length"
        type="button"
        class="boto-mes"
        @click="limit += 60"
      >
        Mostra'n {{ Math.min(60, resultats.length - visibles.length) }} més
      </button>

      <p v-if="resultats.length === 0" class="buit">
        <template v-if="absents.length">
          Cap document de {{ municipi?.nom ?? 'aquest municipi' }} no conté
          <strong>{{ llistaAbsents }}</strong>.
          Prova una paraula més curta o una variant.
        </template>
        <template v-else-if="detall.paraules.length === 0">
          La cerca no té en compte les paraules buides («de», «la», «per»…).
          Escriu una paraula amb contingut.
        </template>
        <template v-else>
          Cap document de {{ municipi?.nom ?? 'aquest municipi' }} no conté totes
          aquestes paraules alhora: «{{ detall.paraules.join(' ') }}».
        </template>
      </p>
    </template>

    <p v-else class="buit">
      Escriu almenys dues lletres. La cerca és sobre el text transcrit, no sobre
      el títol: el fragment de sota et mostra on surt la paraula.
    </p>
  </div>
</template>

<style scoped>
.cap {
  margin: 0 0 1.5rem;
}
.eyebrow {
  font-family: var(--mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-faint);
  margin: 0 0 0.4rem;
}
.entrada {
  max-width: 46rem;
  color: var(--ink-soft);
}
.eines {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: end;
  margin-bottom: 0.5rem;
}
.camp {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
.camp.cerca {
  flex: 1 1 24rem;
}
.etiqueta {
  font-family: var(--mono);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  color: var(--ink-faint);
}
input,
select {
  min-width: 12rem;
  font: inherit;
  padding: 0.6rem 0.7rem;
  border: 1px solid var(--rule);
  background: var(--paper);
  color: var(--ink);
}
input:focus-visible,
select:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}
.ajuda {
  margin: 0 0 1.5rem;
  font-size: 0.68rem;
  color: var(--ink-faint);
}
.recompte {
  font-size: 0.78rem;
  color: var(--ink-faint);
  margin: 0 0 0.5rem;
}
.resultats {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 2px solid var(--ink);
}
.resultat {
  padding: 0.9rem 0.25rem;
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 70%, transparent);
}
.resultat-titol {
  font-weight: 600;
  text-decoration: none;
  color: var(--ink);
}
.resultat-titol:hover {
  color: var(--accent);
}
.resultat-meta {
  display: flex;
  gap: 1rem;
  font-size: 0.72rem;
  color: var(--ink-faint);
  margin: 0.3rem 0 0;
}
.resultat-fragment {
  margin: 0.45rem 0 0;
  max-width: 52rem;
  font-size: 0.9rem;
  color: var(--ink-soft);
}
.resultat-fragment mark {
  background: var(--groc);
  color: var(--negre);
  padding: 0 0.1em;
}
.boto-mes {
  font: inherit;
  font-family: var(--mono);
  font-size: 0.75rem;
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
.buit {
  color: var(--ink-soft);
}
.carregant {
  color: var(--ink-faint);
  font-family: var(--mono);
  font-size: 0.8rem;
}
</style>
