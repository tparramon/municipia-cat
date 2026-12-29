<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { fontDe, formataData, formataNombre, pdfDe } from '@/lib/dades.js'
import {
  arbreDe,
  documentsDeSeccio,
  familiaDe,
  seccioDeArbre,
  seccioDeFamilia,
  taulaDe,
} from '@/lib/ooff.js'
import { actualitzaMetadades, ORIGEN } from '@/lib/seo.js'
import TaulaDades from '@/components/TaulaDades.vue'
import EnllacExtern from '@/components/EnllacExtern.vue'
import TaulaOoff from '@/components/TaulaOoff.vue'

const props = defineProps({
  ine: { type: String, required: true },
  slug: { type: String, required: true },
})

const arbre = ref(null)
const seccio = ref(null)
const carregant = ref(true)
const taules = ref([])
const carregantTaula = ref(false)
// La data pot venir d'un dataset que refresca sol (presidència, Hisenda, AOC).
// En aquest cas no diu quan va tocar la secció l'ajuntament, i la fitxa no ho
// ha de fer semblar: es diu de qui és la data.
const fontExterna = computed(() => {
  const font = seccio.value?.fontEns
  return Boolean(font) && !/^\s*propi/i.test(font)
})
const documents = computed(() => documentsDeSeccio(seccio.value))
const mode = computed(() => seccio.value?.mode ?? (seccio.value?.taules?.length ? 'taula' : 'documents'))

onMounted(async () => {
  await carregaSeccio()
})

// El component es reutilitza en passar d'una secció a una altra: cal tornar a
// carregar les dades i buidar les taules de la secció anterior.
watch(
  () => [props.ine, props.slug],
  async () => {
    taules.value = []
    await carregaSeccio()
  }
)

async function carregaSeccio() {
  carregant.value = true
  seccio.value = null
  arbre.value = await arbreDe(props.ine)
  const resum = seccioDeArbre(arbre.value, props.slug)
  if (resum) {
    const familia = await familiaDe(props.ine, resum.familiaId)
    seccio.value = familia ? seccioDeFamilia(familia, props.slug) : null
  }
  carregant.value = false
  if (seccio.value) {
    const nom = arbre.value?.municipi?.nom ?? ''
    actualitzaMetadades({
      title: `${seccio.value.nom}${nom ? ` · ${nom}` : ''} · MunicipIA`,
      description: `${seccio.value.nom} del portal de transparència de ${nom}: ${seccio.value.n ?? 0} documents${
        seccio.value.actualitzat ? `, actualitzada el ${seccio.value.actualitzat}` : ''
      }.`,
      url: `${ORIGEN}${window.location.pathname}`,
    })
  }
  if (mode.value === 'taula') await carregaTaules()
}

watch(mode, async (m) => {
  if (m === 'taula' && !taules.value.length) await carregaTaules()
})

function idDe(entrada) {
  return typeof entrada === 'string' ? entrada : entrada?.id
}

function nomDe(entrada) {
  return typeof entrada === 'string' ? null : (entrada?.nom ?? null)
}

// Una seccio pot tenir mes d'una taula (per exemple, dades generals i dades
// d'e-administracio). Es carreguen totes i es mostren en ordre. Si mentrestant
// s'ha obert una altra secció, el resultat que arriba tard es descarta.
let versioTaules = 0

async function carregaTaules() {
  const slug = arbre.value?.slug
  if (!slug) return
  const versio = ++versioTaules
  const entrades = seccio.value?.taules ?? []
  const ids = entrades.length ? entrades.map(idDe) : [seccio.value?.tipus?.[0]]
  carregantTaula.value = true
  const carregades = []
  try {
    for (const [index, id] of ids.filter(Boolean).entries()) {
      const taula = await taulaDe(slug, id)
      if (taula) carregades.push({ id, nom: nomDe(entrades[index]) ?? null, taula })
    }
    if (versio === versioTaules) taules.value = carregades
  } finally {
    if (versio === versioTaules) carregantTaula.value = false
  }
}

// ---- Documents ----

const anysDocuments = computed(() => {
  const anys = documents.value.map((d) => Number(String(d.data ?? '').slice(0, 4)) || null)
  return [...new Set(anys.filter(Boolean))].sort((a, b) => b - a)
})

const filtreAny = ref(null)
const cercaDocs = ref('')

function passaFiltres(d) {
  if (filtreAny.value && !String(d.data ?? '').startsWith(String(filtreAny.value))) return false
  const agulla = cercaDocs.value.trim().toLowerCase()
  if (!agulla) return true
  return (
    String(d.titol ?? '').toLowerCase().includes(agulla) ||
    d.id.toLowerCase().includes(agulla)
  )
}

const documentsVisibles = computed(() => documents.value.filter(passaFiltres))

// Quan el tipus té una font oficial més enllà del portal (per exemple el RPUC
// per al planejament urbanístic), la secció la destaca al capdamunt.
const RPUC_PORTAL = 'https://planejamenturbanisme.territori.gencat.cat/rpucportal/#/consulta/cerca'
const rpuc = computed(() => {
  const explicit = documents.value.find((d) => d.rpuc)?.rpuc
  if (explicit) return explicit
  // El planejament no el publica l'ajuntament: viu al registre de la
  // Generalitat. Si tota la secció ve d'allà, s'ha de dir, perquè el lector
  // sàpiga de qui és el document i on és l'original.
  return documents.value.some((d) => d.tipus === 'planejament-rpuc') ? RPUC_PORTAL : null
})

// Els grups es mantenen separats: "Documents de la pàgina oficial" (els que el
// portal enllaça a mà) i "Text de la pàgina oficial" no son el mateix que les
// taules o els documents d'un dataset.
const grupsVisibles = computed(() =>
  (seccio.value?.grups ?? [])
    .map((grup) => ({
      nom: grup.nom,
      documents: (grup.documents ?? []).filter(passaFiltres),
    }))
    .filter((grup) => grup.documents.length > 0)
)

// El recompte del capçal ha de dir les dues coses: quants documents hi ha i
// quants tenen el text. Una secció pot llistar 180 documents del RPUC i encara
// no tenir-ne cap de transcrit; dir-ne «0 documents» seria mentir sobre el que
// es veu a sota.
const compteSeccio = computed(() => {
  if (!seccio.value) return ''
  if (mode.value === 'taula') return seccio.value.n ? `${formataNombre(seccio.value.n)} files` : ''
  const total = documents.value.length
  const ambText = seccio.value.n ?? 0
  if (!total && !ambText) return ''
  if (total > ambText) return `${formataNombre(total)} documents · ${formataNombre(ambText)} amb text`
  return `${formataNombre(ambText || total)} documents`
})

// El que mana és si tenim el text desat, no l'estat: les ordenances fiscals i
// les NNSS estan `publicada` i també s'han de poder llegir.
function potObrir(d) {
  return !d.extern && Boolean(d.fitxer)
}

function externUrl(d) {
  return pdfDe(d) ?? fontDe(d)
}
</script>

<template>
  <div class="marc">
    <div v-if="carregant" class="carregant">Carregant…</div>

    <template v-else-if="seccio">
      <nav class="engrunes" aria-label="Ubicació">
        <RouterLink :to="`/municipi/${ine}`">Municipi</RouterLink>
        <span>/</span>
        <span>{{ seccio.familia.nom }}</span>
        <span>/</span>
        <span>{{ seccio.bloc.nom }}</span>
      </nav>

      <header class="cap-pagina">
        <h1 class="titular">{{ seccio.nom }}</h1>
        <p class="meta">
          <span v-if="compteSeccio">{{ compteSeccio }}</span>
          <span v-if="seccio.resum?.pagines">{{ formataNombre(seccio.resum.pagines) }} pàgines</span>
          <!-- Nomes si la secció té contingut: la data del peu del portal
               també surt a les pàgines en blanc i allà no vol dir res. -->
          <span
            v-if="seccio.actualitzat && seccio.estat !== 'pagina-buida'"
            class="actualitzat"
          >
            actualitzada el {{ formataData(seccio.actualitzat) }}
            <template v-if="fontExterna"> (la data la posa la font oficial, no l'ajuntament)</template>
          </span>
          <EnllacExtern :href="seccio.url">Secció al portal oficial</EnllacExtern>
        </p>
        <p v-if="rpuc" class="font-rpuc">
          Els documents de planejament venen del
          <EnllacExtern :href="rpuc">Registre de Planejament
          Urbanístic de Catalunya (RPUC)</EnllacExtern>, el registre de la Generalitat on
          l'ajuntament diposita els plans aprovats. Cada document enllaça al seu
          expedient oficial; el text que llegiu aquí és la transcripció.
        </p>
      </header>

      <!-- Taules -->
      <section v-if="mode === 'taula'" class="bloc">
        <div v-if="carregantTaula" class="carregant">Carregant la taula…</div>
        <template v-else-if="taules.length">
          <article v-for="t in taules" :key="t.id" class="taula-seccio">
            <h2 v-if="taules.length > 1 && t.nom && t.nom !== seccio.nom" class="subtitular">{{ t.nom }}</h2>
            <TaulaDades :taula="t.taula" :nom="t.nom" />
          </article>

          <p class="nota-peu">
            Dades obertes de l'AOC, sense retocar. La font oficial és la secció
            enllaçada més amunt.
          </p>
        </template>
        <p v-else class="buit">Aquesta secció encara no té cap taula indexada.</p>
      </section>

      <template v-else>
        <TaulaOoff v-if="seccio.ooff" :ooff="seccio.ooff" :ine="ine" />
        <!-- Documents -->
        <section class="bloc">
        <div v-if="documents.length" class="eines">
          <div v-if="anysDocuments.length > 1" class="anys" role="tablist" aria-label="Any">
            <button
              type="button"
              class="any-boto"
              :class="{ actiu: filtreAny === null }"
              @click="filtreAny = null"
            >
              Tots
            </button>
            <button
              v-for="any in anysDocuments"
              :key="any"
              type="button"
              class="any-boto"
              :class="{ actiu: filtreAny === any }"
              @click="filtreAny = any"
            >
              {{ any }}
            </button>
          </div>
          <label class="camp cerca cerca-seccio">
            <span class="etiqueta">Cercar pel títol</span>
            <input v-model="cercaDocs" type="search" placeholder="Ordenances, pressupostos…" />
          </label>
        </div>

        <p class="recompte" aria-live="polite">
          <template v-if="documentsVisibles.length === documents.length">
            {{ formataNombre(documents.length) }} documents
          </template>
          <template v-else>
            {{ formataNombre(documentsVisibles.length) }} de
            {{ formataNombre(documents.length) }} documents
          </template>
        </p>

        <section v-for="grup in grupsVisibles" :key="grup.nom" class="grup-docs">
          <h2 v-if="grupsVisibles.length > 1" class="subtitular">
            {{ grup.nom }}
            <span class="recompte-grup">{{ formataNombre(grup.documents.length) }}</span>
          </h2>
        <ul class="docs">
          <li v-for="d in grup.documents" :key="d.id" class="doc">
            <RouterLink
              v-if="potObrir(d)"
              class="doc-enllac"
              :to="`/municipi/${ine}/document/${d.id}`"
            >
              <span class="doc-data">{{ formataData(d.data ?? d.any) }}</span>
              <span class="doc-titol">{{ d.titol ?? d.id }}</span>
              <span class="doc-meta">
                {{ d.pagines ? `${d.pagines} p.` : '' }}
                <template v-if="d.extraccio === 'ocr'">· OCR</template>
                <template v-else-if="d.extraccio === 'mixt'">· OCR parcial</template>
              </span>
            </RouterLink>
            <EnllacExtern
              v-if="potObrir(d) && externUrl(d)"
              class="doc-pdf"
              :href="externUrl(d)"
              :title="`Obre el document oficial de ${d.titol ?? d.id}`"
              >PDF</EnllacExtern
            >

            <EnllacExtern
              v-else-if="externUrl(d)"
              class="doc-enllac extern"
              :href="externUrl(d)"
            >
              <span class="doc-data">{{ formataData(d.data ?? d.any) }}</span>
              <span class="doc-titol">{{ d.titol ?? d.id }}</span>
              <span class="doc-meta">{{ d.extern ? 'Fitxa oficial' : 'PDF' }}</span>
            </EnllacExtern>

            <div v-else class="doc-enllac pendent">
              <span class="doc-data">{{ formataData(d.data ?? d.any) }}</span>
              <span class="doc-titol">{{ d.titol ?? d.id }}</span>
              <span class="doc-meta">{{ d.estat }}</span>
            </div>
          </li>
        </ul>
        </section>

        <p v-if="!documents.length" class="buit">
          <template v-if="seccio.estat === 'sense-dades'">
            El portal oficial no publica cap document ni cap text en aquesta
            secció. La podeu consultar directament a
            <EnllacExtern :href="seccio.url">la font oficial</EnllacExtern>.
          </template>
          <template v-else-if="seccio.estat === 'pagina-buida'">
            {{ seccio.motiu || 'La pàgina d\'aquesta secció existeix al portal, però no hi ha res publicat.' }}
            No comptem com a informació el que encara no hi és.
            <EnllacExtern :href="seccio.url">Comprova-ho al portal</EnllacExtern>
          </template>
          <template v-else>
            Encara no hi ha documents indexats en aquesta secció.
          </template>
        </p>
        </section>
      </template>
    </template>

    <template v-else>
      <header class="cap-pagina">
        <h1 class="titular">Secció no trobada</h1>
        <p class="entradeta">
          <RouterLink :to="`/municipi/${ine}`">Torna a la fitxa del municipi</RouterLink>.
        </p>
      </header>
    </template>
  </div>
</template>

<style scoped>
.engrunes {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-2);
  margin: var(--e-4) 0 0;
  font-size: var(--t-xs);
  color: var(--ink-faint);
}

.engrunes a {
  color: var(--ink-faint);
}

/* No es diu `.cap-seccio`: aquest nom és el patró global de títol+nota en dues
   columnes i aquí el que hi ha és la capçalera de la pàgina. */
.cap-pagina {
  padding-top: var(--e-4);
}

.cap-pagina .titular {
  font-size: clamp(1.625rem, 2.2vw, 2.125rem);
  max-width: 42ch;
  margin: 0;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-2) var(--e-5);
  margin: var(--e-4) 0 0;
  font-size: var(--t-xs);
  color: var(--ink-faint);
}

.grup-docs + .grup-docs {
  margin-top: var(--e-6);
}

.recompte-grup {
  margin-left: var(--e-2);
  font-size: var(--t-xs);
  color: var(--ink-faint);
  font-weight: 400;
}

.bloc {
  padding: var(--e-4) 0 var(--e-5);
}


/* La barra d'eines és la compartida (`.eines`); aquí només hi ha els anys. */

.anys {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
}

.any-boto {
  font: inherit;
  font-size: var(--t-xs);
  cursor: pointer;
  background: var(--paper-alt);
  border: 1px solid var(--rule-strong);
  border-radius: var(--r-p);
  padding: 0.35rem 0.8rem;
  color: var(--ink-soft);
}

.cerca-seccio {
  flex: 0 1 24rem;
  margin-left: auto;
}

.any-boto.actiu {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--paper);
}



.subtitular {
  font-size: var(--t-l);
  margin: 0 0 var(--e-4);
}

.taula-seccio + .taula-seccio {
  margin-top: var(--e-6);
}

































.nota-peu {
  margin-top: var(--e-5);
  font-size: var(--t-xs);
  color: var(--ink-faint);
  max-width: var(--mesura);
}

.docs {
  list-style: none;
  margin: 0;
  padding: 0;
  background: var(--paper-alt);
  border: var(--vora);
  border-radius: var(--r-m);
  box-shadow: var(--ombra-1);
  overflow: hidden;
}

.doc {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 70%, transparent);
}

.doc:last-child {
  border-bottom: 0;
}

/* El text és l'enllaç principal; el PDF oficial queda a la vora, petit. */
.doc-enllac {
  flex: 1 1 auto;
  min-width: 0;
}

.doc-pdf {
  flex: 0 0 auto;
  padding: 0.6rem 0.5rem 0.6rem 0;
  font-size: var(--t-xs);
  font-weight: 600;
  color: var(--ink-faint);
  text-decoration: none;
  white-space: nowrap;
}

.doc-pdf:hover {
  color: var(--accent);
}

.font-rpuc {
  margin: 0 0 1.5rem;
  padding: 0.7rem 0.9rem;
  border-left: 3px solid var(--accent);
  background: var(--paper-alt);
  font-size: var(--t-s);
}

.doc-enllac {
  display: grid;
  grid-template-columns: 10rem minmax(0, 1fr) 7rem;
  gap: var(--e-4);
  align-items: baseline;
  padding: 0.75rem var(--e-4);
  text-decoration: none;
  color: var(--ink);
}

a.doc-enllac:hover {
  background: color-mix(in srgb, var(--groc) 14%, var(--paper-alt));
}

a.doc-enllac:hover .doc-titol {
  color: var(--accent);
}

.doc-data {
  font-size: var(--t-2xs);
  color: var(--ink-faint);
  /* La data va en una línia: si parteix, la fila es fa el doble de alta. */
  white-space: nowrap;
}

.doc-titol {
  font-size: var(--t-s);
  line-height: 1.35;
}

.doc-meta {
  text-align: right;
  font-size: var(--t-2xs);
  color: var(--ink-faint);
}

.pendent {
  color: var(--ink-faint);
}

.buit {
  color: var(--ink-soft);
}

@media (max-width: 640px) {
  .doc-enllac {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.2rem;
  }

  .doc-meta {
    text-align: left;
  }
}
</style>
