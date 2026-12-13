<script setup>
import { computed } from 'vue'
import { formataNombre } from '@/lib/dades.js'

// Un histograma de columnes verticals per a repartiments en franges (cobertura,
// manteniment). `items` és [{ etiqueta, n }]. L'última columna va en groc: és
// la franja que interessa, la dels portals que ho tenen tot o gairebé tot.
const props = defineProps({
  items: { type: Array, default: () => [] },
  etiqueta: { type: String, default: null },
})

const maxim = computed(() => Math.max(1, ...props.items.map((item) => item.n ?? 0)))

function alcada(n) {
  return `${Math.max(4, Math.round(((n ?? 0) / maxim.value) * 100))}%`
}
</script>

<template>
  <ul class="histograma" :aria-label="etiqueta ?? undefined">
    <li v-for="item in items" :key="item.etiqueta">
      <span class="histograma-xifra mono">{{ formataNombre(item.n) }}</span>
      <span class="histograma-pista" aria-hidden="true">
        <span class="histograma-barra" :style="{ height: alcada(item.n) }"></span>
      </span>
      <span class="histograma-etiqueta mono">{{ item.etiqueta }}</span>
    </li>
  </ul>
</template>
