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
//   buit   pinta la barra ratllada (un forat, no un volum)
//
// La primera barra va en groc (el que va primer) i la resta en negre: és el
// mateix criteri a tota la web. El vermell queda per als forats.
const props = defineProps({
  items: { type: Array, default: () => [] },
  etiqueta: { type: String, default: null },
  // Noms llargs que han de poder ocupar dues línies (tipus de document).
  llargues: { type: Boolean, default: false },
  // Si hi és, la fila no és un enllaç sinó un botó: serveix per filtrar la
  // pàgina on és la barra (les comarques de la portada) sense inventar-se una
  // URL per a cada fila.
  clica: { type: Function, default: null },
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
  return `${Math.max(2, Math.round(((valor ?? 0) / maxim.value) * 100))}%`
}
</script>

<template>
  <ol
    class="barres"
    :class="{ llargues, 'sense-posicio': !numerada }"
    :aria-label="etiqueta ?? undefined"
  >
    <li v-for="(item, i) in items" :key="item.clau ?? item.nom ?? i">
      <RouterLink v-if="item.to" class="barra-fila" :to="item.to">
        <span v-if="numerada" class="barra-posicio mono">{{ i + 1 }}</span>
        <span class="barra-nom">{{ item.nom }}</span>
        <span class="barra-pista" aria-hidden="true">
          <span class="barra" :class="{ buida: item.buit }" :style="{ width: amplada(item.valor) }"></span>
        </span>
        <span class="barra-valor mono">{{ item.text ?? item.valor }}</span>
      </RouterLink>
      <button
        v-else-if="clica"
        type="button"
        class="barra-fila fes-clic"
        :aria-pressed="item.actiu ?? undefined"
        @click="clica(item)"
      >
        <span v-if="numerada" class="barra-posicio mono">{{ i + 1 }}</span>
        <span class="barra-nom">{{ item.nom }}</span>
        <span class="barra-pista" aria-hidden="true">
          <span class="barra" :class="{ buida: item.buit }" :style="{ width: amplada(item.valor) }"></span>
        </span>
        <span class="barra-valor mono">{{ item.text ?? item.valor }}</span>
      </button>
      <span v-else class="barra-fila">
        <span v-if="numerada" class="barra-posicio mono">{{ i + 1 }}</span>
        <span class="barra-nom">{{ item.nom }}</span>
        <span class="barra-pista" aria-hidden="true">
          <span class="barra" :class="{ buida: item.buit }" :style="{ width: amplada(item.valor) }"></span>
        </span>
        <span class="barra-valor mono">{{ item.text ?? item.valor }}</span>
      </span>
      <span v-if="item.nota" class="barra-secundari mono">{{ item.nota }}</span>
    </li>
  </ol>
</template>
