<script setup>
// Un enllaç que surt de MunicipIA. S'obre en una pestanya nova i ho diu als
// lectors de pantalla. La marca és un dibuix i no el caràcter ↗, que no és a
// l'Archivo i sortia amb la lletra del sistema.
defineProps({
  href: { type: String, required: true },
})
</script>

<template>
  <a :href="href" target="_blank" rel="noopener"
    ><slot /><span class="sr-only"> (s’obre en una pestanya nova)</span
    ><svg class="marca-externa" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M2 8 8 2M3.2 2H8v4.8" fill="none" stroke="currentColor" stroke-width="1.3" /></svg
  ></a>
</template>
