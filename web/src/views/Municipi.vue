<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import directori from '@dades/municipis.json'
import { formataNombre } from '@/lib/dades.js'

const props = defineProps({
  ine: { type: String, required: true },
})

const municipi = computed(() =>
  directori.municipis.find((m) => m.ine === props.ine)
)

const json = computed(() =>
  municipi.value ? JSON.stringify(municipi.value, null, 2) : ''
)

const copiat = ref(false)

async function copia() {
  try {
    await navigator.clipboard.writeText(json.value)
    copiat.value = true
    setTimeout(() => {
      copiat.value = false
    }, 2000)
  } catch {
    copiat.value = false
  }
}
</script>

<template>
  <div class="marc">
    <p class="tornar">
      <RouterLink to="/">Torna al directori</RouterLink>
    </p>

    <template v-if="municipi">
      <header class="fitxa-cap">
        <p class="eyebrow">Municipi · codi INE {{ municipi.ine }}</p>
        <h1 class="titular">{{ municipi.nom }}</h1>
        <p class="ubicacio">
          {{ municipi.comarca }} · {{ municipi.provincia }}
        </p>
      </header>

      <section class="bloc">
        <h2>Dades oficials</h2>
        <dl class="graella">
          <div>
            <dt>Població</dt>
            <dd>
              {{ formataNombre(municipi.poblacio) }}
              <span v-if="municipi.any_poblacio" class="any">
                ({{ municipi.any_poblacio }})
              </span>
            </dd>
          </div>
          <div>
            <dt>Comarca</dt>
            <dd>{{ municipi.comarca }}</dd>
          </div>
          <div>
            <dt>Província</dt>
            <dd>{{ municipi.provincia }}</dd>
          </div>
          <div>
            <dt>Codi postal</dt>
            <dd class="mono">{{ municipi.codi_postal ?? '—' }}</dd>
          </div>
          <div>
            <dt>Partit judicial</dt>
            <dd>{{ municipi.partit_judicial ?? '—' }}</dd>
          </div>
          <div>
            <dt>Gentilici</dt>
            <dd>{{ municipi.gentilici ?? '—' }}</dd>
          </div>
        </dl>
      </section>

      <section class="bloc">
        <h2>Contacte</h2>
        <ul class="contacte">
          <li v-if="municipi.web">
            <span class="etiqueta">Web</span>
            <a :href="municipi.web" target="_blank" rel="noopener">
              {{ municipi.web.replace(/^https?:\/\//, '') }}
            </a>
          </li>
          <li v-if="municipi.correu">
            <span class="etiqueta">Correu</span>
            <a :href="`mailto:${municipi.correu}`">{{ municipi.correu }}</a>
          </li>
        </ul>
      </section>

      <section class="bloc">
        <h2>Documents</h2>
        <div class="targeta buit">
          <p>
            Encara no hi ha documents indexats d'aquest municipi. La canonada
            d'ingesta ja té l'esquema definit, però no s'ha executat.
          </p>
          <p class="mono">
            estat: pendent · documents: 0 · fonts: <a href="/mcp">MCP</a>
          </p>
        </div>
      </section>

      <section class="bloc">
        <h2>Per a agents</h2>
        <p class="entradeta">
          Aquest és el registre exacte que exposa el servidor MCP per a aquest
          municipi.
        </p>
        <div class="codi-capsa">
          <button type="button" class="boto" @click="copia">
            {{ copiat ? 'Copiat' : 'Copia el JSON' }}
          </button>
          <pre class="mono"><code>{{ json }}</code></pre>
        </div>
      </section>
    </template>

    <template v-else>
      <h1 class="titular">No hi ha cap municipi amb el codi {{ ine }}</h1>
      <p class="entradeta">
        Comprova el codi o torna al directori per triar-ne un.
      </p>
    </template>
  </div>
</template>

<style scoped>
.tornar {
  margin: 2.5rem 0 0;
  font-size: 0.85rem;
}

.fitxa-cap {
  padding: 2rem 0 2rem;
  border-bottom: 2px solid var(--ink);
}

.ubicacio {
  margin: 0.6rem 0 0;
  color: var(--ink-soft);
  font-family: var(--display);
  font-size: 1.05rem;
  font-weight: 500;
}

.bloc {
  padding: 2.5rem 0;
  border-bottom: var(--vora);
}

.bloc h2 {
  font-size: 1.35rem;
  margin-bottom: 1.25rem;
}

.graella {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
  gap: 1.5rem 2rem;
  margin: 0;
}

.graella dt {
  font-family: var(--mono);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  color: var(--ink-faint);
  margin-bottom: 0.25rem;
}

.graella dd {
  margin: 0;
  font-size: 1.1rem;
}

.any {
  color: var(--ink-faint);
  font-size: 0.85rem;
}

.contacte {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1rem;
}

.contacte li {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: baseline;
}

.etiqueta {
  font-family: var(--mono);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  color: var(--ink-faint);
  min-width: 5rem;
}

.buit p {
  margin: 0 0 0.75rem;
  color: var(--ink-soft);
  max-width: 58ch;
}

.buit p.mono {
  font-size: 0.75rem;
  color: var(--ink-faint);
  margin: 0;
}

.codi-capsa {
  position: relative;
  margin-top: 1.25rem;
}

.boto {
  font: inherit;
  font-size: 0.85rem;
  cursor: pointer;
  background: var(--paper-alt);
  border: 1px solid var(--rule-strong);
  padding: 0.4rem 0.8rem;
  color: var(--ink);
  position: absolute;
  top: 0.6rem;
  right: 0.6rem;
}

.boto:hover {
  border-color: var(--accent);
  color: var(--accent);
}

pre {
  margin: 0;
  padding: 1.25rem;
  background: var(--paper-alt);
  border: var(--vora);
  overflow-x: auto;
  font-size: 0.78rem;
  line-height: 1.5;
}

.buit {
  margin-top: 0.5rem;
}
</style>
