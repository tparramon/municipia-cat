<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { documentPerId, documentsDe, textDe } from '@/lib/ooff.js'
import { renderitza } from '@/lib/markdown.js'
import directori from '@dades/municipis.json'
import { formataNombre } from '@/lib/dades.js'

const props = defineProps({
  ine: { type: String, required: true },
  id: { type: String, required: true },
})

const route = useRoute()

const dades = ref(null)
const doc = computed(() => documentPerId(dades.value, props.id))
const municipi = computed(() => directori.municipis.find((m) => m.ine === props.ine))

const contingut = ref('')
const carregant = ref(true)
const pagina = ref(1)
const totalPagines = ref(0)
const contenidor = ref(null)
const index = ref([])
const panellPdf = ref(false)
const iframePdf = ref(null)

let observador = null

const slug = (text, i) =>
  `s-${String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 50)}-${i}`

onMounted(() => carrega())

// El mateix component serveix tots els documents: si es passa d'un document a
// un altre sense desmuntar-lo (historial, enllaços), el text s'ha de tornar a
// carregar; si no, es veu el document anterior.
watch(
  () => [props.ine, props.id],
  () => carrega()
)

async function carrega() {
  carregant.value = true
  observador?.disconnect()
  observador = null
  contingut.value = ''
  index.value = []
  totalPagines.value = 0
  pagina.value = 1
  dades.value = await documentsDe(props.ine)
  const text = doc.value?.ruta ? await textDe(props.ine, props.id) : null
  contingut.value = text ? renderitza(text) : ''
  carregant.value = false
  await nextTick()
  preparaIndex()
  preparaPagines()
  saltaAHash()
}

// Un enllaç directe amb `#seccio` arriba abans que el text sigui al DOM: el
// router no pot desplaçar-s'hi, així que es fa quan els encapçalaments ja hi
// són.
function saltaAHash() {
  const id = decodeURIComponent(route.hash.slice(1))
  if (!id) return
  document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'smooth' })
}

onBeforeUnmount(() => observador?.disconnect())

function preparaIndex() {
  const nodes = [...(contenidor.value?.querySelectorAll('h1, h2, h3, h4') ?? [])]
  const vistos = new Set()
  const llista = []
  nodes.forEach((node, i) => {
    const text = node.textContent.trim().replace(/\s+/g, ' ')
    if (!text || text.length > 120) return
    const clau = text.toLowerCase()
    if (vistos.has(clau)) return
    vistos.add(clau)
    const id = slug(text, i)
    node.id = id
    llista.push({ id, text, nivell: Number(node.tagName.slice(1)) })
  })
  // El primer encapçalament sol repetir el títol del document.
  index.value = llista.length > 1 ? llista.slice(1) : llista
}

function preparaPagines() {
  const marques = [...(contenidor.value?.querySelectorAll('.marca-pagina') ?? [])]
  totalPagines.value = marques.length
  if (marques.length === 0) return
  pagina.value = Number(marques[0].dataset.pagina) || 1
  observador = new IntersectionObserver(
    (entrades) => {
      for (const entrada of entrades) {
        if (entrada.isIntersecting) {
          pagina.value = Number(entrada.target.dataset.pagina) || 1
        }
      }
    },
    { rootMargin: '-45% 0px -45% 0px' }
  )
  marques.forEach((marca) => observador.observe(marca))
}

function vesAPagina(numero) {
  const desti = contenidor.value?.querySelector(`.marca-pagina[data-pagina="${numero}"]`)
  desti?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const potNavegar = computed(() => totalPagines.value > 0)

function obrePdf() {
  const url = doc.value?.pdf ?? doc.value?.url
  if (!url) return
  window.open(`${url}#page=${pagina.value}`, '_blank', 'noopener')
}

const esPdf = computed(() => !doc.value || (doc.value.format ?? 'pdf') === 'pdf')

const textOriginal = computed(() =>
  doc.value?.format === 'html'
    ? 'Obre la pàgina oficial'
    : `Obre el ${nomFormat.value.toLowerCase()} original`
)

const urlPdf = computed(() => {
  if (!esPdf.value) return null
  const url = doc.value?.pdf ?? doc.value?.url
  if (!url) return null
  return `/api/pdf?url=${encodeURIComponent(url)}#page=${pagina.value}`
})

const FORMATS = {
  docx: 'Word',
  doc: 'Word antic',
  rtf: 'RTF',
  odt: 'OpenDocument',
  html: 'Pàgina web',
}
const nomFormat = computed(() => FORMATS[doc.value?.format] ?? 'PDF')

const estatText = computed(() => {
  if (!doc.value) return ''
  if (doc.value.estat === 'publicada') return 'Publicada'
  if (doc.value.estat === 'extret') return 'Text complet'
  if (doc.value.estat === 'dins-anunci') return `Dins de l'anunci ${doc.value.dins_de}`
  if (doc.value.estat === 'duplicat') return 'Ja transcrit'
  if (doc.value.estat === 'sense-text') return 'Sense text llegible'
  return 'No publicada'
})

const metode = computed(() => {
  const m = String(doc.value?.extraccio ?? '')
  if (!m) return null
  if (m === 'ocr') return 'OCR'
  if (m === 'mixt') return 'text del PDF + OCR'
  if (m === 'text-natiu') return 'text del PDF'
  if (m.startsWith('doc')) return `text del ${FORMATS.doc.toLowerCase()}`
  if (m === 'docx') return 'text del Word'
  if (m === 'rtf') return 'text del RTF'
  if (m === 'odt') return 'text de l\'OpenDocument'
  return m
})
</script>

<template>
  <div class="marc" :class="{ 'amb-panell': panellPdf }">
    <p class="tornar">
      <RouterLink :to="`/municipi/${ine}/seccio/${doc?.seccio?.slug ?? ''}`">
        Torna a {{ doc?.seccio?.nom ?? municipi?.nom ?? 'la fitxa' }}
      </RouterLink>
    </p>

    <div v-if="carregant" class="carregant">Carregant…</div>

    <template v-else-if="doc">
      <div class="disposicio">
        <div class="columna-text">
          <header class="cap">
            <p class="eyebrow">
              {{ municipi?.nom }}
              <template v-if="doc.grup"> · {{ doc.grup }}</template>
              <template v-if="doc.data"> · {{ doc.data }}</template>
            </p>
            <h1 class="titol">{{ doc.titol ?? `${doc.id} — no publicada` }}</h1>
            <p class="meta">
              <span class="estat" :class="doc.estat">{{ estatText }}</span>
              <span v-if="doc.pagines" class="mono">{{ doc.pagines }} pàgines</span>
              <span v-if="metode" class="mono">{{ metode }}</span>
              <span v-if="!esPdf" class="mono">{{ nomFormat }}</span>
            </p>
          </header>

          <p v-if="doc.estat === 'no-publicada'" class="avis">
            Aquesta ordenança no consta al portal de transparència ni dins de cap dels
            documents revisats. El text de sota recull què s'ha comprovat i quan, perquè
            no es confongui una absència amb un error de lectura.
          </p>

          <p v-else-if="doc.estat === 'duplicat'" class="avis">
            Aquest document és exactament el mateix que ja tenim transcrit
            (<span class="mono">{{ doc.dins_de }}</span>). Aquí enllacem la font
            original per no duplicar el text al repositori.
          </p>

          <p v-else-if="doc.estat === 'dins-anunci' && !doc.url" class="avis">
            El text vigent d'aquesta ordenança és dins de l'anunci {{ doc.dins_de }},
            que no té un enllaç directe al portal.
          </p>

          <details v-if="index.length >= 3" class="index-doc">
            <summary class="mono">Índex del document ({{ index.length }})</summary>
            <ol>
              <li
                v-for="entrada in index"
                :key="entrada.id"
                :class="`nivell-${entrada.nivell}`"
              >
                <a :href="`#${entrada.id}`">{{ entrada.text }}</a>
              </li>
            </ol>
          </details>

          <article ref="contenidor" class="text" v-html="contingut" />

          <p v-if="!contingut && doc.estat !== 'no-publicada'" class="avis">
            D'aquest document no en tenim el text transcrit. La font oficial
            enllaçada a sota és l'única que el conté.
          </p>

          <footer class="procedencia">
            <h2>D'on surt aquest text</h2>
            <dl>
              <div v-if="doc.url">
                <dt>Font oficial</dt>
                <dd>
                  <a :href="doc.url" target="_blank" rel="noopener">{{ doc.url }}</a>
                </dd>
              </div>
              <div v-if="doc.estat === 'extret' || doc.estat === 'duplicat'">
                <dt>Text pla</dt>
                <dd>
                  <a :href="`/text/${ine}/${doc.id}.md`" target="_blank" rel="noopener">
                    Descarrega el text (markdown)
                  </a>
                  — per citar-lo o perquè el llegeixi un agent.
                </dd>
              </div>
              <div v-if="doc.rpuc">
                <dt>Expedient urbanístic</dt>
                <dd>
                  <a :href="doc.rpuc" target="_blank" rel="noopener">
                    RPUC, expedient {{ doc.rpuc_expedient ?? '—' }} ↗
                  </a>
                  — el registre oficial on consten els documents aprovats.
                </dd>
              </div>
              <div v-if="doc.pdf && doc.pdf !== doc.url">
                <dt>{{ nomFormat }}</dt>
                <dd><a :href="doc.pdf" target="_blank" rel="noopener">{{ doc.pdf }}</a></dd>
              </div>
              <div v-if="doc.estat !== 'publicada'">
                <dt>Transcripció</dt>
                <dd>
                  Automàtica{{ metode ? ` (${metode})` : '' }}. El document
                  oficial és el {{ nomFormat.toLowerCase() }}; el text serveix per cercar i
                  llegir, no substitueix la font.
                </dd>
              </div>
            </dl>
          </footer>
        </div>

        <aside v-if="panellPdf" class="panell-pdf" aria-label="PDF original">
          <div class="panell-cap">
            <span class="mono">PDF oficial · pàg. {{ pagina }}</span>
            <button type="button" class="tanca" @click="panellPdf = false">Tanca</button>
          </div>
          <iframe
            v-if="urlPdf"
            ref="iframePdf"
            :src="urlPdf"
            title="Document PDF original"
          ></iframe>
        </aside>
      </div>

      <div class="verificador">
        <div class="marc verificador-interior">
          <p v-if="potNavegar" class="paginacio mono">
            <button type="button" class="fletxa" :disabled="pagina <= 1" @click="vesAPagina(pagina - 1)">
              ←
            </button>
            pàgina {{ formataNombre(pagina) }} de {{ formataNombre(totalPagines) }}
            <button
              type="button"
              class="fletxa"
              :disabled="pagina >= totalPagines"
              @click="vesAPagina(pagina + 1)"
            >
              →
            </button>
          </p>
          <p v-else class="paginacio mono">Text transcrit</p>

          <div class="accions">
            <button
              v-if="esPdf"
              type="button"
              class="boto-pdf pla"
              :aria-pressed="panellPdf"
              @click="panellPdf = !panellPdf"
            >
              {{ panellPdf ? 'Amaga el PDF' : 'PDF al costat' }}
            </button>
            <button type="button" class="boto-pdf" @click="obrePdf">
              {{ textOriginal }}
            </button>
          </div>
        </div>
      </div>
    </template>

    <template v-else>
      <h1 class="titol">No s'ha trobat el document {{ id }}</h1>
      <p class="entradeta">
        <RouterLink :to="`/municipi/${ine}`">Torna a la fitxa del municipi</RouterLink>.
      </p>
    </template>
  </div>
</template>

<style scoped>
.tornar {
  margin: 2.5rem 0 0;
  font-size: 0.85rem;
}

.disposicio {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0;
}

.amb-panell .disposicio {
  grid-template-columns: minmax(0, 1fr) minmax(22rem, 45%);
  gap: 2rem;
}

.cap {
  padding: 1.5rem 0 1.75rem;
  border-bottom: 2px solid var(--ink);
}

.titol {
  font-size: clamp(1.6rem, 3.2vw, 2.3rem);
  line-height: 1.15;
  max-width: 32ch;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin: 0.9rem 0 0;
  font-size: 0.8rem;
  color: var(--ink-soft);
}

.estat {
  font-family: var(--mono);
  font-size: 0.7rem;
  letter-spacing: 0.03em;
  padding: 0.2rem 0.45rem;
  border: 1px solid var(--rule-strong);
}

.estat.extret,
.estat.publicada {
  border-color: var(--ink);
}

.estat.dins-anunci {
  background: var(--groc);
  border-color: var(--groc);
  color: var(--negre);
}

.avis {
  margin: 1.5rem 0 0;
  padding: 1rem 1.15rem;
  background: var(--paper-alt);
  border-left: 3px solid var(--groc);
  color: var(--ink-soft);
  max-width: 66ch;
}

.carregant {
  padding: 3rem 0;
  color: var(--ink-faint);
}

.index-doc {
  margin-top: 1.5rem;
  border: var(--vora);
  background: var(--paper-alt);
  padding: 0.75rem 1rem;
  max-width: 46rem;
}

.index-doc summary {
  cursor: pointer;
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--ink-faint);
}

.index-doc ol {
  margin: 0.75rem 0 0;
  padding-left: 1.1rem;
  font-size: 0.85rem;
}

.index-doc li {
  margin-bottom: 0.25rem;
}

.index-doc li.nivell-2 {
  margin-left: 0.8rem;
}

.index-doc li.nivell-3 {
  margin-left: 1.6rem;
}

.index-doc li.nivell-4 {
  margin-left: 2.2rem;
}

.index-doc a {
  color: var(--ink-soft);
  text-decoration: none;
}

.index-doc a:hover {
  color: var(--accent);
}

.text {
  max-width: 70ch;
  padding: 2rem 0 7rem;
  line-height: 1.65;
}

.text :deep(h1),
.text :deep(h2),
.text :deep(h3) {
  font-size: 1.15rem;
  margin: 2rem 0 0.75rem;
  scroll-margin-top: 1rem;
}

.text :deep(p) {
  margin: 0 0 0.9rem;
}

.text :deep(ol),
.text :deep(ul) {
  margin: 0 0 1rem;
  padding-left: 1.4rem;
}

.text :deep(li) {
  margin-bottom: 0.35rem;
}

.text :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 1.25rem 0;
  font-size: 0.875rem;
}

.text :deep(th),
.text :deep(td) {
  border-bottom: 1px solid var(--rule);
  padding: 0.4rem 0.6rem;
  text-align: left;
  vertical-align: top;
}

.text :deep(th) {
  font-weight: 700;
  border-bottom-color: var(--ink);
}

.text :deep(blockquote) {
  margin: 1.25rem 0;
  padding-left: 1rem;
  border-left: 2px solid var(--rule-strong);
  color: var(--ink-soft);
}

.text :deep(.marca-pagina) {
  display: inline-block;
  font-family: var(--mono);
  font-size: 0.68rem;
  color: var(--ink-faint);
  border-left: 2px solid var(--groc);
  padding-left: 0.5rem;
  letter-spacing: 0.03em;
  scroll-margin-top: 1rem;
}

.procedencia {
  border-top: var(--vora);
  padding: 1.5rem 0 7rem;
  max-width: 70ch;
}

.procedencia h2 {
  font-size: 0.95rem;
  margin: 0 0 0.75rem;
}

.procedencia dl {
  margin: 0;
  font-size: 0.8rem;
}

.procedencia div {
  display: grid;
  grid-template-columns: 7rem minmax(0, 1fr);
  gap: 0.75rem;
  padding: 0.4rem 0;
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 60%, transparent);
}

.procedencia dt {
  font-family: var(--mono);
  font-size: 0.68rem;
  color: var(--ink-faint);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.procedencia dd {
  margin: 0;
  color: var(--ink-soft);
  overflow-wrap: anywhere;
}

.panell-pdf {
  position: sticky;
  top: 1rem;
  align-self: start;
  height: calc(100vh - 8rem);
  display: flex;
  flex-direction: column;
  border: 1px solid var(--rule-strong);
  background: var(--paper-alt);
}

.panell-cap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.4rem 0.6rem;
  border-bottom: var(--vora);
  font-size: 0.7rem;
  color: var(--ink-faint);
}

.tanca {
  font: inherit;
  font-size: 0.72rem;
  background: none;
  border: 0;
  cursor: pointer;
  color: var(--ink-soft);
}

.tanca:hover {
  color: var(--accent);
}

.panell-pdf iframe {
  flex: 1;
  width: 100%;
  border: 0;
}

.verificador {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 20;
  background: var(--ink);
  color: var(--paper);
}

.verificador-interior {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 0.6rem;
  padding-bottom: 0.6rem;
}

.paginacio {
  margin: 0;
  font-size: 0.78rem;
  color: var(--paper);
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.fletxa {
  font: inherit;
  background: transparent;
  border: 1px solid color-mix(in srgb, var(--paper) 35%, transparent);
  color: var(--paper);
  cursor: pointer;
  width: 1.6rem;
  height: 1.6rem;
  line-height: 1;
}

.fletxa:disabled {
  opacity: 0.3;
  cursor: default;
}

.fletxa:not(:disabled):hover {
  background: var(--groc);
  color: var(--negre);
  border-color: var(--groc);
}

.accions {
  display: flex;
  gap: 0.5rem;
}

.boto-pdf {
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  background: var(--groc);
  color: var(--negre);
  border: 1px solid var(--groc);
  padding: 0.45rem 0.8rem;
}

.boto-pdf.pla {
  background: transparent;
  color: var(--paper);
  border-color: color-mix(in srgb, var(--paper) 35%, transparent);
  font-weight: 400;
}

.boto-pdf:hover {
  background: var(--paper);
  color: var(--negre);
  border-color: var(--paper);
}

@media (max-width: 900px) {
  .amb-panell .disposicio {
    grid-template-columns: minmax(0, 1fr);
  }

  .panell-pdf {
    position: relative;
    height: 70vh;
    margin-bottom: 6rem;
  }
}

@media (max-width: 640px) {
  .verificador-interior {
    flex-direction: column;
    align-items: stretch;
    gap: 0.5rem;
  }

  .accions {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  .boto-pdf {
    width: 100%;
  }
}
</style>
