<script setup>
import { computed } from 'vue'
import { formataNombre } from '@/lib/dades.js'

// Un histograma de columnes verticals per a repartiments en franges (cobertura,
// manteniment, activitat). `items` és [{ etiqueta, n }].
//
// Una columna va en groc: la que s'ha de mirar primer. Per defecte és l'última,
// que en els repartiments de cobertura és la bona (els portals que ho tenen
// gairebé tot). Quan la sèrie va al revés —les franges de manteniment, on
// l'última és la pitjor— es canvia amb `destaca`, perquè el groc no assenyali
// mai el pitjor resultat.
const props = defineProps({
  items: { type: Array, default: () => [] },
  etiqueta: { type: String, default: null },
  // 'ultima' (per defecte), 'primera' o 'cap'.
  destaca: { type: String, default: 'ultima' },
})

const maxim = computed(() => Math.max(1, ...props.items.map((item) => item.n ?? 0)))

function alcada(n) {
  return `${Math.max(4, Math.round(((n ?? 0) / maxim.value) * 100))}%`
}

function destacada(i) {
  if (props.destaca === 'cap') return false
  if (props.destaca === 'primera') return i === 0
  return i === props.items.length - 1
}
</script>

<template>
  <ul class="histograma panell" :class="{ dens: items.length > 8 }" :aria-label="etiqueta ?? undefined">
    <li v-for="(item, i) in items" :key="item.etiqueta" :class="{ destacada: destacada(i) }">
      <span class="histograma-xifra">{{ formataNombre(item.n) }}</span>
      <span class="histograma-pista" aria-hidden="true">
        <span class="histograma-barra" :style="{ height: alcada(item.n) }"></span>
      </span>
      <span class="histograma-etiqueta">{{ item.etiqueta }}</span>
    </li>
  </ul>
</template>
