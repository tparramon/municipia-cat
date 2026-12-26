<script setup>
// Un correu de MunicipIA que no es pot copiar de la pàgina.
//
// No hi ha cap text amb l'adreça ni cap enllaç `mailto:` al DOM: el botó
// construeix l'adreça en el moment del clic i obre el programa de correu. Els
// comptes es guarden com a codis de caràcter, partits, així que tampoc no
// surten en clar a l'HTML, als atributs ni al codi de la web. Ni un rastrejador
// ni algú que seleccioni el text i el copiï no n'obté res.
import { computed } from 'vue'

const COMPTES = {
  // incidències: errors, documents trencats, supressió de dades
  incidencies: [[110, 101, 120, 117, 115], [109, 117, 110, 105, 99, 105, 112, 105, 97], [99, 97, 116]],
  // general: dubtes, col·laboració, ajuntaments i mitjans
  general: [[105, 110, 102, 111], [109, 117, 110, 105, 99, 105, 112, 105, 97], [99, 97, 116]],
}

const props = defineProps({
  compte: { type: String, default: 'general' },
  // Text del botó. Si no es passa, un de genèric segons el compte.
  text: { type: String, default: '' },
})

function descodifica(codis) {
  return String.fromCharCode(...codis)
}

function adreca(compte) {
  const parts = COMPTES[compte] ?? COMPTES.general
  return `${descodifica(parts[0])}\u0040${descodifica(parts[1])}.${descodifica(parts[2])}`
}

const visible = computed(() => {
  if (props.text) return props.text
  return props.compte === 'incidencies' ? 'Escriu-nos sobre una incidència' : 'Escriu-nos'
})

function obre() {
  window.location.href = `mailto:${adreca(props.compte)}`
}
</script>

<template>
  <button type="button" class="correu" @click="obre">{{ visible }}</button>
</template>
