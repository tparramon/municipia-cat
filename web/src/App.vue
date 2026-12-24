<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import Simbol from './components/Simbol.vue'
import EnllacExtern from './components/EnllacExtern.vue'
import { carregaMeta } from './lib/directori.js'

const route = useRoute()
const meta = ref({})

onMounted(async () => {
  meta.value = (await carregaMeta()) ?? {}
})
</script>

<template>
  <a class="salta" href="#contingut">Salta al contingut</a>
  <div class="franja" aria-hidden="true"></div>
  <header class="capcalera">
    <div class="marc">
      <RouterLink to="/" class="marca">
        <Simbol class="marca-simbol" />
        <span class="marca-nom">MUNICIPIA</span>
      </RouterLink>
      <nav class="navegacio" aria-label="Principal">
        <RouterLink to="/" :aria-current="route.name === 'llistat' ? 'page' : null">
          Municipis
        </RouterLink>
        <RouterLink to="/dades" :aria-current="route.name === 'dades' ? 'page' : null">
          Dades
        </RouterLink>
        <RouterLink to="/cerca" :aria-current="route.name === 'cerca' ? 'page' : null">
          Cerca
        </RouterLink>
        <RouterLink
          to="/ordenances-fiscals"
          :aria-current="route.name === 'ordenances-fiscals' ? 'page' : null"
        >
          Ordenances
        </RouterLink>
        <RouterLink to="/agents" :aria-current="route.name === 'agents' ? 'page' : null">
          Per a la IA
        </RouterLink>
      </nav>
    </div>
  </header>

  <main id="contingut">
    <RouterView />
  </main>

  <footer class="peu">
    <div class="marc">
      <p>
        Els documents originals els publica cada ajuntament i conserven la
        llicència del seu portal.
      </p>
      <p>
        Per a agents d’IA i cercadors: <a href="/llms.txt">llms.txt</a>,
        <a href="/text/index.json">corpus en text pla</a> i
        <RouterLink to="/agents">com s’hi accedeix</RouterLink>.
      </p>
      <p class="mono">
        descarregat {{ meta.descarregat }} · {{ meta.total_municipis }} municipis ·
        {{ meta.total_comarques }} comarques
      </p>
      <!-- Aquest paràgraf arriba amb `meta.json`: va al final perquè, quan
           apareix, no empenyi cap altre element del peu (CLS). -->
      <p v-if="meta.nom">
        Directori generat a partir de
        <EnllacExtern :href="meta.url">{{ meta.nom }}</EnllacExtern>,
        {{ meta.organisme }}. Llicència {{ meta.llicencia }}.
      </p>
    </div>
  </footer>
</template>
