<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

// Un rànquing o un repartiment en barres. Cada element és
// { nom, valor, text?, maxim?, nota?, to?, buit? }:
//
//   valor  el número que decideix l'amplada
//   text   el que es llegeix a la dreta (si no hi és, el valor)
//   maxim  el valor que omple la barra (si no hi és, el més gran de la llista)
//   to     enllaç opcional; si hi és, tota la fila és un enllaç
//   nota   línia petita a sota (context del número)
//   buit   pinta la barra en vermell (un forat, no un volum)
const props = defineProps({
  items: { type: Array, default: () => [] },
  etiqueta: { type: String, default: null },
  // Noms llargs que han de poder ocupar dues línies (tipus de document).
  llargues: { type: Boolean, default: false },
  // Un rànquing porta número de posició; un repartiment (els estats d'una
  // secció, els municipis de cada nivell) no, perquè no hi ha primer ni últim.
  numerada: { type: Boolean, default: true },
})

const maxim = computed(() => {
  const explicit = props.items.find((item) => item.maxim !== undefined)?.maxim
  if (explicit) return explicit
  return Math.max(1, ...props.items.map((item) => item.valor ?? 0))
})

function amplada(valor) {
  if (!valor) return '0'
  return `${Math.max(2, Math.round(((valor ?? 0) / maxim.value) * 100))}%`
}
</script>

<template>
  <ol
    class="barres panell files"
    :class="{ llargues, 'sense-posicio': !numerada }"
    :aria-label="etiqueta ?? undefined"
  >
    <li v-for="(item, i) in items" :key="item.clau ?? item.nom ?? i">
      <component :is="item.to ? RouterLink : 'span'" class="barra-fila" :to="item.to">
        <span v-if="numerada" class="barra-posicio">{{ i + 1 }}</span>
        <span class="barra-nom">
          {{ item.nom }}
          <span v-if="item.nota" class="barra-secundari">{{ item.nota }}</span>
        </span>
        <span class="barra-pista" aria-hidden="true">
          <span class="barra" :class="{ buida: item.buit }" :style="{ width: amplada(item.valor) }"></span>
        </span>
        <span class="barra-valor">{{ item.text ?? item.valor }}</span>
      </component>
    </li>
  </ol>
</template>
