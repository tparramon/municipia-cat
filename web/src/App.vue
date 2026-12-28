<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import Simbol from './components/Simbol.vue'
import Correu from './components/Correu.vue'
import EnllacExtern from './components/EnllacExtern.vue'
import { carregaMeta } from './lib/directori.js'

const route = useRoute()
const meta = ref({})

onMounted(async () => {
  meta.value = (await carregaMeta()) ?? {}
})

// La navegació és la mateixa a tot el lloc. Each item porta les rutes que el
// marquen com a actuals: la fitxa, la secció i el document pengen de Municipis.
const navegacio = [
  { nom: 'Municipis', to: '/', rutes: ['llistat', 'municipi', 'seccio', 'document', 'plens'] },
  { nom: 'Cerca', to: '/cerca', rutes: ['cerca'] },
  { nom: 'Dades', to: '/dades', rutes: ['dades'] },
  { nom: 'Ordenances', to: '/ordenances-fiscals', rutes: ['ordenances-fiscals'] },
  { nom: 'Per a la IA', to: '/agents', rutes: ['agents'] },
]

function esActual(item) {
  return item.rutes.includes(route.name)
}
</script>

<template>
  <a class="salta" href="#contingut">Salta al contingut</a>
  <div class="franja" aria-hidden="true"></div>
  <header class="capcalera">
    <div class="marc">
      <RouterLink to="/" class="marca">
        <Simbol class="marca-simbol" />
        <span class="marca-text">
          <span class="marca-nom">MUNICIPIA</span>
          <span class="marca-lema">El que publiquen els ajuntaments</span>
        </span>
      </RouterLink>
      <nav class="navegacio" aria-label="Principal">
        <RouterLink
          v-for="item in navegacio"
          :key="item.to"
          :to="item.to"
          :aria-current="esActual(item) ? 'page' : null"
        >
          {{ item.nom }}
        </RouterLink>
        <RouterLink
          to="/contacte"
          class="navegacio-contacte"
          :aria-current="route.name === 'contacte' ? 'page' : null"
        >
          Contacte
        </RouterLink>
        <RouterLink
          to="/plans"
          class="navegacio-acces"
          :aria-current="route.name === 'plans' ? 'page' : null"
        >
          Accés
        </RouterLink>
      </nav>
    </div>
  </header>

  <main id="contingut">
    <RouterView />
  </main>

  <footer class="peu">
    <div class="marc">
      <div class="peu-graella">
        <div>
          <RouterLink to="/" class="peu-marca">
            <Simbol class="marca-simbol" />
            <span>MUNICIPIA</span>
          </RouterLink>
          <p>
            Projecte obert i col·laboratiu que aplega la informació que
            publiquen els ajuntaments de Catalunya i la deixa en text
            reutilitzable, amb l’enllaç a la font oficial de cada document.
          </p>
          <p>
            Els documents originals són de cada ajuntament i conserven la
            llicència del seu portal. El treball propi de MunicipIA és
            <EnllacExtern href="https://creativecommons.org/licenses/by/4.0/"
              >CC BY 4.0</EnllacExtern
            >.
          </p>
          <p>
            Per a agents d’IA i cercadors:
            <a href="/llms.txt">llms.txt</a>,
            <a href="/text/index.json">corpus en text pla</a> i
            <RouterLink to="/agents">com s’hi accedeix</RouterLink>.
          </p>
        </div>

        <div>
          <h2>Explora</h2>
          <ul>
            <li><RouterLink to="/">Els municipis</RouterLink></li>
            <li><RouterLink to="/cerca">Cerca dins del text</RouterLink></li>
            <li><RouterLink to="/dades">Com està el corpus</RouterLink></li>
            <li><RouterLink to="/ordenances-fiscals">Ordenances fiscals</RouterLink></li>
            <li><RouterLink to="/agents">Per a la IA</RouterLink></li>
            <li><RouterLink to="/plans">Plans i accés</RouterLink></li>
          </ul>
        </div>

        <div>
          <h2>Contacte i legal</h2>
          <ul>
            <li><RouterLink to="/contacte">Contacte</RouterLink></li>
            <li><RouterLink to="/avis-legal">Avís legal</RouterLink></li>
            <li><RouterLink to="/privacitat">Privacitat</RouterLink></li>
            <li><Correu compte="general" text="Escriu-nos un correu" /></li>
          </ul>
        </div>
      </div>

      <div class="peu-legal">
        <!-- Aquests paràgrafs arriben amb `meta.json`: van al final perquè,
             quan apareixen, no empenyin cap altre element del peu (CLS). -->
        <p v-if="meta.nom">
          Directori generat a partir de
          <EnllacExtern :href="meta.url">{{ meta.nom }}</EnllacExtern>,
          {{ meta.organisme }}. Llicència {{ meta.llicencia }}.
        </p>
        <p class="mono">
          descarregat {{ meta.descarregat }} · {{ meta.total_municipis }} municipis ·
          {{ meta.total_comarques }} comarques
        </p>
      </div>
    </div>
  </footer>
</template>
