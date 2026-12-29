<script setup>
// Una fila de xifres grans amb el nom a sota. És la peça que fa que la portada,
// la fitxa del municipi i l'estat de les dades ensenyin els números igual.
//
// `items` és una llista de { valor, etiqueta, nota? }. El valor ja arriba
// format (amb separador de milers): així el component no ha de decidir res.
defineProps({
  items: { type: Array, default: () => [] },
})
</script>

<template>
  <ul class="xifres">
    <li v-for="(xifra, i) in items" :key="xifra.etiqueta ?? i">
      <span class="xifra">{{ xifra.valor }}</span>
      <span class="xifra-nom">{{ xifra.etiqueta }}</span>
      <span v-if="xifra.nota" class="xifra-nota">{{ xifra.nota }}</span>
    </li>
  </ul>
</template>
