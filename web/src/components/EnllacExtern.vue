<script setup>
// Un enllaç que surt de MunicipIA. Obre en una pestanya nova i ho diu als
// lectors de pantalla (issue #71): abans l'única pista era la fletxa visual.
defineProps({
  href: { type: String, required: true },
})
</script>

<template>
  <a :href="href" target="_blank" rel="noopener">
    <slot /><span class="sr-only"> (obre en una pestanya nova)</span><span
      class="enllac-extern-marca"
      aria-hidden="true"
      >↗</span
    >
  </a>
</template>
