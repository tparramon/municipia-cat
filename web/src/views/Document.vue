<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { documentPerId, documentsDe, htmlDe } from '@/lib/ooff.js'
import directori from '@dades/municipis.json'
import { formataNombre } from '@/lib/dades.js'

const props = defineProps({
  ine: { type: String, required: true },
  id: { type: String, required: true },
})

const dades = ref(null)
const doc = computed(() => documentPerId(dades.value, props.id))
const municipi = computed(() => directori.municipis.find((m) => m.ine === props.ine))
const contingut = ref('')
const carregant = ref(true)
const pagina = ref(1)
const totalPagines = ref(0)
const contenidor = ref(null)
let observador = null

onMounted(async () => {
  dades.value = await documentsDe(props.ine)
  contingut.value = (await htmlDe(dades.value?.slug, props.id)) ?? ''
  carregant.value = false
  await nextTick()
  const marques = [...(contenidor.value?.querySelectorAll('.marca-pagina') ?? [])]
  totalPagines.value = marques.length
  if (marques.length === 0) return
  pagina.value = Number(marques[0].dataset.pagina) || 1
  observador = new IntersectionObserver(
    (entrades) => {
      for (const entrada of entrades) {
        if (entrada.isIntersecting) {
          pagina.value = Number(entrada.target.dataset.pagina) || 1
        }
      }
    },
    { rootMargin: '-45% 0px -45% 0px' }
  )
  marques.forEach((marca) => observador.observe(marca))
})

onBeforeUnmount(() => observador?.disconnect())

function obrePdf() {
  if (!doc.value?.url) return
  window.open(`${doc.value.url}#page=${pagina.value}`, '_blank', 'noopener')
}

const estatText = computed(() => {
  if (!doc.value) return ''
  if (doc.value.estat === 'publicada') return 'Publicada'
  if (doc.value.estat === 'dins-anunci') return `Dins de l'anunci ${doc.value.dins_de}`
  return 'No publicada'
})
</script>

<template>
  <div class="marc">
    <p class="tornar">
      <RouterLink :to="`/municipi/${ine}`">
        Torna a {{ municipi?.nom ?? 'la fitxa' }}
      </RouterLink>
    </p>

    <div v-if="carregant" class="carregant">Carregant…</div>

    <template v-else-if="doc">
      <header class="cap">
        <p class="eyebrow">
          {{ municipi?.nom }} · {{ doc.id }}
          <template v-if="doc.exercici"> · text de {{ doc.exercici }}</template>
        </p>
        <h1 class="titol">{{ doc.titol ?? `${doc.id} — no publicada` }}</h1>
        <p class="meta">
          <span class="estat" :class="doc.estat">{{ estatText }}</span>
          <span v-if="doc.pagines" class="mono">
            {{ doc.pagines }} pàgines
          </span>
        </p>
      </header>

      <p v-if="doc.estat === 'no-publicada'" class="avis">
        Aquesta ordenança no consta al portal de transparència ni dins de cap dels
        documents revisats. El text de sota recull què s'ha comprovat i quan, perquè
        no es confongui una absència amb un error de lectura.
      </p>

      <p v-else-if="doc.estat === 'dins-anunci' && !doc.url" class="avis">
        El text vigent d'aquesta ordenança és dins de l'anunci {{ doc.dins_de }},
        que no té un enllaç directe al portal.
      </p>

      <article ref="contenidor" class="text" v-html="contingut" />

      <div v-if="doc.verificable && totalPagines > 0" class="verificador">
        <div class="marc verificador-interior">
          <p class="paginacio mono">
            pàgina {{ formataNombre(pagina) }} de {{ formataNombre(totalPagines) }}
          </p>
          <button type="button" class="boto-pdf" @click="obrePdf">
            Obre el PDF original en aquesta pàgina
          </button>
        </div>
      </div>
    </template>

    <template v-else>
      <h1 class="titol">No s'ha trobat el document {{ id }}</h1>
      <p class="entradeta">
        <RouterLink :to="`/municipi/${ine}`">Torna a la fitxa del municipi</RouterLink>.
      </p>
    </template>
  </div>
</template>

<style scoped>
.tornar {
  margin: 2.5rem 0 0;
  font-size: 0.85rem;
}

.cap {
  padding: 1.5rem 0 1.75rem;
  border-bottom: 2px solid var(--ink);
}

.titol {
  font-size: clamp(1.6rem, 3.2vw, 2.3rem);
  line-height: 1.15;
  max-width: 30ch;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin: 0.9rem 0 0;
  font-size: 0.8rem;
  color: var(--ink-soft);
}

.estat {
  font-family: var(--mono);
  font-size: 0.7rem;
  letter-spacing: 0.03em;
  padding: 0.2rem 0.45rem;
  border: 1px solid var(--rule-strong);
}

.estat.publicada {
  border-color: var(--ink);
}

.estat.dins-anunci {
  background: var(--groc);
  border-color: var(--groc);
  color: var(--negre);
}

.avis {
  margin: 1.5rem 0 0;
  padding: 1rem 1.15rem;
  background: var(--paper-alt);
  border-left: 3px solid var(--groc);
  color: var(--ink-soft);
  max-width: 66ch;
}

.carregant {
  padding: 3rem 0;
  color: var(--ink-faint);
}

.text {
  max-width: 70ch;
  padding: 2rem 0 7rem;
  line-height: 1.65;
}

.text :deep(h1),
.text :deep(h2),
.text :deep(h3) {
  font-size: 1.15rem;
  margin: 2rem 0 0.75rem;
}

.text :deep(p) {
  margin: 0 0 0.9rem;
}

.text :deep(ol),
.text :deep(ul) {
  margin: 0 0 1rem;
  padding-left: 1.4rem;
}

.text :deep(li) {
  margin-bottom: 0.35rem;
}

.text :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 1.25rem 0;
  font-size: 0.875rem;
}

.text :deep(th),
.text :deep(td) {
  border-bottom: 1px solid var(--rule);
  padding: 0.4rem 0.6rem;
  text-align: left;
  vertical-align: top;
}

.text :deep(th) {
  font-weight: 700;
  border-bottom-color: var(--ink);
}

.text :deep(blockquote) {
  margin: 1.25rem 0;
  padding-left: 1rem;
  border-left: 2px solid var(--rule-strong);
  color: var(--ink-soft);
}

.text :deep(.marca-pagina) {
  display: inline-block;
  font-family: var(--mono);
  font-size: 0.68rem;
  color: var(--ink-faint);
  border-left: 2px solid var(--groc);
  padding-left: 0.5rem;
  letter-spacing: 0.03em;
}

.verificador {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 20;
  background: var(--ink);
  color: var(--paper);
}

.verificador-interior {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 0.7rem;
  padding-bottom: 0.7rem;
}

.paginacio {
  margin: 0;
  font-size: 0.78rem;
  color: var(--paper);
}

.boto-pdf {
  font: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  background: var(--groc);
  color: var(--negre);
  border: 0;
  padding: 0.5rem 0.85rem;
}

.boto-pdf:hover {
  background: var(--paper);
}

@media (max-width: 640px) {
  .verificador-interior {
    flex-direction: column;
    align-items: stretch;
    gap: 0.5rem;
  }

  .boto-pdf {
    width: 100%;
  }
}
</style>
