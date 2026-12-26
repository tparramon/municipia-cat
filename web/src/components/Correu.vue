<script setup>
// Un correu de MunicipIA que no arriba a l'HTML.
//
// L'adreça es munta al navegador quan el component ja és viu: l'HTML que envia
// el servidor només porta la paraula «contacte». Els comptes es guarden aquí,
// partits, i no com a text a les vistes, perquè tampoc no quedin en atributs
// del DOM ni al text de les pàgines. Un rastrejador que llegeix HTML (o que
// no executa JavaScript) no els pot collir.
import { computed, onMounted, ref } from 'vue'

const COMPTES = {
  // incidències: errors, documents trencats, supressió de dades
  incidencies: ['nexus', 'municipia', 'cat'],
  // general: dubtes, col·laboració, ajuntaments i mitjans
  general: ['info', 'municipia', 'cat'],
}

const props = defineProps({
  compte: { type: String, default: 'general' },
})

const muntat = ref(false)
onMounted(() => {
  muntat.value = true
})

const parts = computed(() => COMPTES[props.compte] ?? COMPTES.general)
const adreca = computed(() => `${parts.value[0]}\u0040${parts.value[1]}.${parts.value[2]}`)
</script>

<template>
  <a v-if="muntat" class="correu" :href="`mailto:${adreca}`" rel="nofollow">{{ adreca }}</a>
  <span v-else class="correu" aria-hidden="true">contacte</span>
</template>
