<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { formataData, formataNombre } from '@/lib/dades.js'
import { carregaIndex, cerca, fragmentDe, municipisAmbCerca } from '@/lib/cerca.js'

const route = useRoute()
const router = useRouter()

const municipis = ref([])
const ine = ref(String(route.query.municipi ?? ''))
const consulta = ref(String(route.query.q ?? ''))
const index = ref(null)
const carregant = ref(false)
const fragments = ref({})

const municipi = computed(() => municipis.value.find((m) => m.ine === ine.value) ?? null)

const resultats = computed(() => (index.value ? cerca(index.value, consulta.value) : []))
const visibles = computed(() => resultats.value.slice(0, 40))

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
}

watch(ine, async () => {
  router.replace({ query: { ...route.query, municipi: ine.value || undefined } })
  await obreIndex()
})

let temporitzador = null
watch(consulta, () => {
  clearTimeout(temporitzador)
  temporitzador = setTimeout(() => {
    router.replace({ query: { ...route.query, q: consulta.value || undefined } })
    carregaFragments()
  }, 250)
})

// El fragment es baixa només per als resultats visibles.
async function carregaFragments() {
  const pendents = visibles.value.slice(0, 8).filter((d) => !(d.id in fragments.value))
  for (const doc of pendents) {
    fragments.value = { ...fragments.value, [doc.id]: '' }
    const text = await fragmentDe(doc, consulta.value)
    fragments.value = { ...fragments.value, [doc.id]: text }
  }
}

watch(resultats, () => carregaFragments())
</script>

<template>
  <div class="marc">
    <header class="cap">
      <p class="eyebrow">Cerca</p>
      <h1 class="titular">Cerca dins del text transcrit</h1>
      <p class="entrada">
        Busca una paraula o una expressió dins dels documents transcrits dels
        portals de transparència. El resultat enllaça el text i el document
        oficial.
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
        />
      </label>
      <label class="camp">
        <span class="etiqueta">Municipi</span>
        <select v-model="ine">
          <option v-for="m in municipis" :key="m.ine" :value="m.ine">{{ m.nom }}</option>
        </select>
      </label>
    </div>

    <p v-if="carregant" class="carregant">Carregant l'índex…</p>

    <template v-else-if="consulta.trim().length > 1">
      <p class="recompte mono">
        {{ formataNombre(resultats.length) }} documents
        <template v-if="resultats.length > visibles.length">
          · es mostren els {{ visibles.length }} primers
        </template>
      </p>

      <ul class="resultats">
        <li v-for="doc in visibles" :key="doc.id" class="resultat">
          <RouterLink class="resultat-titol" :to="`/municipi/${ine}/document/${doc.id}`">
            {{ doc.titol }}
          </RouterLink>
          <p class="resultat-meta mono">
            <span v-if="doc.data">{{ formataData(doc.data) }}</span>
            <a :href="doc.fitxer" target="_blank" rel="noopener">Text pla ↗</a>
          </p>
          <p v-if="fragments[doc.id]" class="resultat-fragment">…{{ fragments[doc.id] }}</p>
        </li>
      </ul>

      <p v-if="resultats.length === 0" class="buit">
        Cap document de {{ municipi?.nom ?? 'aquest municipi' }} no conté
        «{{ consulta }}». Prova una paraula més curta o una variant.
      </p>
    </template>

    <p v-else class="buit">
      Escriu almenys dues lletres. La cerca és literal sobre el text transcrit:
      no corregeix accents ni faltes, però sí que accepta arrels («bonific»).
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
  margin-bottom: 1.5rem;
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
.buit {
  color: var(--ink-soft);
}
.carregant {
  color: var(--ink-faint);
  font-family: var(--mono);
  font-size: 0.8rem;
}
</style>
