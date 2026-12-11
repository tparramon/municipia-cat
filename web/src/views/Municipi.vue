<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import directori from '@dades/municipis.json'
import { formataNombre } from '@/lib/dades.js'
import { documentsDe } from '@/lib/ooff.js'

const props = defineProps({
  ine: { type: String, required: true },
})

const municipi = computed(() =>
  directori.municipis.find((m) => m.ine === props.ine)
)

const ooff = ref(null)
const carregat = ref(false)

onMounted(async () => {
  ooff.value = await documentsDe(props.ine)
  carregat.value = true
})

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

      <section v-if="ooff" class="bloc">
        <h2>Ordenances fiscals</h2>
        <p class="resum">
          {{ ooff.resum.publicades }} de {{ ooff.resum.slots }} publicades ·
          {{ ooff.resum.anuncis }} anuncis de modificació ·
          {{ formataNombre(ooff.resum.pagines) }} pàgines transcrites.
          <span class="mono">revisat {{ ooff.revisat }}</span>
        </p>

        <ul class="llista-ooff">
          <li v-for="d in ooff.ooff" :key="d.id">
            <RouterLink
              v-if="d.estat === 'publicada'"
              class="fila-ooff"
              :to="`/municipi/${ine}/document/${d.id}`"
            >
              <span class="codi mono">{{ d.id }}</span>
              <span class="nom-ooff">{{ d.titol }}</span>
              <span class="detall mono">{{ d.pagines }} p.</span>
            </RouterLink>

            <RouterLink
              v-else-if="d.estat === 'dins-anunci' || d.estat === 'modificada'"
              class="fila-ooff parcial"
              :to="`/municipi/${ine}/document/${d.dins_de}`"
            >
              <span class="codi mono">{{ d.id }}</span>
              <span class="nom-ooff">Dins de l'anunci {{ d.dins_de }}</span>
              <span class="detall mono">
                {{ d.estat === 'modificada' ? 'només modificació' : 'text complet' }}
              </span>
            </RouterLink>

            <div v-else class="fila-ooff manca">
              <span class="codi mono">{{ d.id }}</span>
              <span class="nom-ooff">No publicada al portal</span>
              <span class="detall mono">absent</span>
            </div>
          </li>
        </ul>

        <template v-if="ooff.exercicis?.length">
          <h3 class="subtitol">Resums per exercici</h3>
          <ul class="llista-ooff">
            <li v-for="e in ooff.exercicis" :key="e.exercici">
              <a class="fila-ooff" :href="e.cido" target="_blank" rel="noopener">
                <span class="codi mono">{{ e.exercici }}</span>
                <span class="nom-ooff">
                  {{ e.resum ?? `Ordenances fiscals per a l'any ${e.exercici}` }}
                </span>
                <span class="detall mono">{{ e.data_publicacio }}</span>
              </a>
            </li>
          </ul>
        </template>

        <h3 class="subtitol">Anuncis de modificació</h3>
        <ul class="llista-ooff">
          <li v-for="a in ooff.anuncis" :key="a.id">
            <RouterLink class="fila-ooff" :to="`/municipi/${ine}/document/${a.id}`">
              <span class="codi mono">{{ a.id }}</span>
              <span class="nom-ooff">{{ a.titol }}</span>
              <span class="detall mono">{{ a.pagines }} p.</span>
            </RouterLink>
          </li>
        </ul>
      </section>

      <section v-else-if="carregat" class="bloc">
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

.resum {
  margin: 0 0 1.5rem;
  color: var(--ink-soft);
  font-size: 0.9rem;
  max-width: 62ch;
}

.resum .mono {
  color: var(--ink-faint);
  font-size: 0.75rem;
}

.subtitol {
  margin: 2.5rem 0 0.75rem;
  font-size: 1.05rem;
}

.llista-ooff {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: var(--vora);
}

.fila-ooff {
  display: grid;
  grid-template-columns: 4.5rem minmax(0, 1fr) 6rem;
  align-items: baseline;
  gap: 1rem;
  padding: 0.6rem 0.25rem;
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 70%, transparent);
  text-decoration: none;
  color: var(--ink);
}

a.fila-ooff:hover {
  background: var(--paper-alt);
  color: var(--ink);
}

a.fila-ooff:hover .codi {
  color: var(--accent);
}

.fila-ooff .codi {
  font-size: 0.78rem;
  color: var(--ink-faint);
}

.nom-ooff {
  font-size: 0.98rem;
  line-height: 1.35;
}

.detall {
  text-align: right;
  font-size: 0.72rem;
  color: var(--ink-faint);
}

.manca {
  color: var(--ink-faint);
}

.manca .nom-ooff {
  text-decoration: line-through;
  text-decoration-color: var(--rule-strong);
}

.buit {
  margin-top: 0.5rem;
}
</style>
