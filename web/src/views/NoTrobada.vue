<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="marc">
    <header class="cap-pagina">
      <h1 class="titular">No trobem aquesta pàgina</h1>
      <p class="entradeta">L’adreça està mal escrita o la pàgina ja no hi és.</p>
      <p class="accions">
        <RouterLink class="boto fort" to="/">Consulta tots els municipis</RouterLink>
        <RouterLink class="boto" to="/cerca">Cerca als documents</RouterLink>
      </p>
    </header>
  </div>
</template>

<style scoped>
.accions {
  margin-top: var(--e-5);
}
</style>
