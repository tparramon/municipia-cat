<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { arbreDe, documentDe, seccionsDelArbre, textDe } from '@/lib/ooff.js'
import { actualitzaMetadades, ORIGEN } from '@/lib/seo.js'
import { renderitza } from '@/lib/markdown.js'
import directori from '@dades/municipis.json'
import { fontDe, formataNombre, pdfDe } from '@/lib/dades.js'
import EnllacExtern from '@/components/EnllacExtern.vue'

const props = defineProps({
  ine: { type: String, required: true },
  id: { type: String, required: true },
})

const route = useRoute()
const router = useRouter()

const doc = ref(null)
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

// Les adreces senceres al peu de procedència es partien per qualsevol lloc i
// el text quedava fet un manyoc de trossos d'URL. Es mostra l'amfitrió amb el camí escapçat a sota; l'adreça sencera va
// a l'enllaç i al `title`, i els lectors de pantalla la reben igual perquè
// l'el·lipsi és només visual.
function partsUrl(url) {
  if (!url) return null
  try {
    const u = new URL(url)
    const host = u.host.replace(/^www\./, '')
    const cami = decodeURI(u.pathname + u.search)
    return { host, cami: cami === '/' ? '' : cami }
  } catch {
    return { host: url, cami: '' }
  }
}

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
  amagaBadge(true)
  contingut.value = ''
  index.value = []
  totalPagines.value = 0
  pagina.value = 1
  const arbre = await arbreDe(props.ine)
  doc.value = await documentDe(props.ine, props.id)

  // Una pàgina del portal que no té text no és un document del catàleg: el que
  // hi ha és la secció, amb el motiu pel qual és buida o amb els documents que
  // en pengen. En comptes de dir «no s'ha trobat el document», hi anem.
  if (!doc.value && props.id.startsWith('pagina--')) {
    const slug = props.id.slice('pagina--'.length)
    const seccio = seccionsDelArbre(arbre).find((s) => s.slug === slug)
    if (seccio) {
      await router.replace(`/municipi/${props.ine}/seccio/${slug}`)
      return
    }
  }

  const text = doc.value?.fitxer
    ? await textDe(props.ine, props.id, doc.value.fitxer)
    : null
  contingut.value = text ? renderitza(text) : ''
  if (doc.value) {
    const nom = arbre?.municipi?.nom ?? ''
    actualitzaMetadades({
      title: `${doc.value.titol ?? doc.value.id}${nom ? ` · ${nom}` : ''} · MunicipIA`,
      description: `${doc.value.titol ?? doc.value.id} — document oficial de l’Ajuntament de ${nom}, en text consultable.`,
      url: `${ORIGEN}${window.location.pathname}`,
    })
  }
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

// ── Pàgina del text seleccionat ──
// El text transcrit porta marques de pàgina (`id="p12"`, `data-pagina="12"`).
// Quan se'n selecciona un tros, la pàgina és la de l'última marca que queda
// abans del punt on comença la selecció: no cal preguntar res al PDF.

const badge = ref(null) // { pagina, x, y }
const badgeEl = ref(null)
const potCopiar = ref(false)
const estatCopia = ref('')

let rangeSeleccio = null
let temporitzador = null
let temporitzadorCopia = null
// Tocar el badge al mòbil desfà la selecció abans que arribi el `click`: durant
// uns instants no s'amaga, perquè el clic es pugui completar.
let protegitFins = 0

onMounted(() => {
  potCopiar.value = Boolean(globalThis.navigator?.clipboard?.writeText)
  document.addEventListener('selectionchange', onSelectionChange)
  document.addEventListener('mouseup', onMouseUp)
  document.addEventListener('touchend', onTouchEnd)
  document.addEventListener('pointerdown', onPointerDown)
  document.addEventListener('keydown', onKeyDown)
  window.addEventListener('scroll', repositiona, { passive: true })
  window.addEventListener('resize', repositiona)
})

onBeforeUnmount(() => {
  document.removeEventListener('selectionchange', onSelectionChange)
  document.removeEventListener('mouseup', onMouseUp)
  document.removeEventListener('touchend', onTouchEnd)
  document.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('keydown', onKeyDown)
  window.removeEventListener('scroll', repositiona)
  window.removeEventListener('resize', repositiona)
  clearTimeout(temporitzador)
  clearTimeout(temporitzadorCopia)
  amagaBadge(true)
})

function programa(delay) {
  clearTimeout(temporitzador)
  if (delay === 0) {
    actualitzaSeleccio()
    return
  }
  temporitzador = setTimeout(actualitzaSeleccio, delay)
}

// `selectionchange` també salta amb el teclat: es deixa reposar perquè el
// navegador acabi d'ajustar el `Range` abans de mesurar-lo.
function onSelectionChange() {
  programa(100)
}

function onMouseUp() {
  programa(0)
}

// Al mòbil, els tiradors de la selecció es mouen una estona després del dit.
function onTouchEnd() {
  programa(220)
}

function onPointerDown(event) {
  if (!badge.value) return
  if (badgeEl.value?.contains(event.target)) {
    protegitFins = Date.now() + 800
    return
  }
  amagaBadge(true)
}

function onKeyDown(event) {
  if (event.key === 'Escape') amagaBadge()
}

function actualitzaSeleccio() {
  const seleccio = document.getSelection()
  if (!contenidor.value || !seleccio || seleccio.isCollapsed || seleccio.rangeCount === 0) {
    amagaBadge()
    return
  }
  const range = seleccio.getRangeAt(0)
  if (!contenidor.value.contains(range.commonAncestorContainer) || !range.toString().trim()) {
    amagaBadge()
    return
  }
  const numero = paginaDelRange(range)
  const rect = rectDelRange(range)
  if (!numero || !rect) {
    amagaBadge()
    return
  }
  rangeSeleccio = range.cloneRange()
  if (!badge.value || badge.value.pagina !== numero) estatCopia.value = ''
  posaBadge(numero, rect)
}

// Les marques surten en ordre de document: la pàgina és la de l'última que
// queda abans de l'inici de la selecció. Si la selecció comença dins d'una
// marca (l'usuari ha seleccionat «pàg. 12»), també compta.
function paginaDelRange(range) {
  const article = contenidor.value
  if (!article || !article.contains(range.startContainer)) return 0
  let numero = 0
  for (const marca of article.querySelectorAll('.marca-pagina')) {
    const relacio = marca.compareDocumentPosition(range.startContainer)
    if (!(relacio & Node.DOCUMENT_POSITION_FOLLOWING)) break
    numero = Number(marca.dataset.pagina) || numero
  }
  if (numero) return numero
  // Xarxa de seguretat: un bloc amb `data-pagina` val tant com una marca.
  let node =
    range.startContainer.nodeType === Node.ELEMENT_NODE
      ? range.startContainer
      : range.startContainer.parentElement
  while (node && node !== article) {
    const valor = Number(node.dataset?.pagina)
    if (valor) return valor
    node = node.parentElement
  }
  return 0
}

// Una selecció pot ocupar diverses línies: s'ancora a l'últim rectangle, que és
// on sol acabar el gest del ratolí o del dit.
function rectDelRange(range) {
  // Els navegadors afegeixen un rectangle buit al final de la selecció (el
  // cursor); no ha de fer d'àncora.
  const rects = [...range.getClientRects()].filter((r) => r.width > 1 && r.height > 1)
  if (rects.length) return rects[rects.length - 1]
  const rect = range.getBoundingClientRect()
  return rect.width || rect.height ? rect : null
}

function posaBadge(numero, rect) {
  const marge = 8
  const amplada = Math.min(300, window.innerWidth - marge * 2)
  const alcada = 42
  // La barra de verificació és fixa a baix: el badge no hi ha de caure a sobre.
  const limit = window.innerHeight - 76
  const x = Math.max(marge, Math.min(rect.left, window.innerWidth - amplada - marge))
  let y = rect.bottom + marge
  if (y + alcada > limit) y = rect.top - marge - alcada
  y = Math.max(marge, Math.min(y, Math.max(marge, limit - alcada)))
  badge.value = { pagina: numero, x, y }
}

// Si es fa scroll amb la selecció viva, el badge segueix el text.
function repositiona() {
  if (!badge.value || !rangeSeleccio) return
  const rect = rectDelRange(rangeSeleccio)
  if (rect) posaBadge(badge.value.pagina, rect)
}

function amagaBadge(forca = false) {
  if (!badge.value || (!forca && Date.now() < protegitFins)) return
  badge.value = null
  estatCopia.value = ''
  rangeSeleccio = null
}

const textPagina = computed(() => {
  if (!badge.value) return ''
  const numero = formataNombre(badge.value.pagina)
  return totalPagines.value
    ? `pàg. ${numero} de ${formataNombre(totalPagines.value)}`
    : `pàg. ${numero}`
})

const textBoto = computed(() => {
  if (estatCopia.value === 'copiat') return 'Copiat'
  if (estatCopia.value === 'error') return "No s'ha pogut copiar"
  return 'Enllaçar aquesta pàgina'
})

async function copiaEnllac() {
  if (!badge.value || !potCopiar.value) return
  const url = `${location.origin}${location.pathname}#p${badge.value.pagina}`
  try {
    await navigator.clipboard.writeText(url)
    estatCopia.value = 'copiat'
  } catch {
    estatCopia.value = 'error'
  }
  clearTimeout(temporitzadorCopia)
  temporitzadorCopia = setTimeout(() => {
    estatCopia.value = ''
  }, 2200)
}

const potNavegar = computed(() => totalPagines.value > 0)

function obrePdf() {
  const url = pdfDe(doc.value) ?? fontDe(doc.value)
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
  const url = pdfDe(doc.value) ?? fontDe(doc.value)
  if (!url) return null
  return `/api/pdf?url=${encodeURIComponent(url)}#page=${pagina.value}`
})

const FORMATS = {
  docx: 'Word',
  doc: 'Word antic',
  rtf: 'RTF',
  odt: 'OpenDocument',
  xlsx: 'Full de càlcul',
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
  if (m === 'xlsx') return 'text del full de càlcul'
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
              <RouterLink :to="`/municipi/${ine}`">{{ municipi?.nom }}</RouterLink>
            </p>
            <h1 class="titol">{{ doc.titol ?? `${doc.id} — no publicada` }}</h1>
            <p class="meta">
              <span class="estat" :class="doc.estat">{{ estatText }}</span>
              <span v-if="doc.grup">{{ doc.grup }}</span>
              <span v-if="doc.data">{{ doc.data }}</span>
              <span v-if="doc.pagines">{{ doc.pagines }} pàgines</span>
              <span v-if="metode">{{ metode }}</span>
              <span v-if="!esPdf">{{ nomFormat }}</span>
            </p>
          </header>

          <p v-if="doc.estat === 'no-publicada'" class="avis">
            Aquesta ordenança no consta al portal de transparència ni dins de cap dels
            documents revisats. El text de sota recull què s'ha comprovat i quan, perquè
            no es confongui una absència amb un error de lectura.
          </p>

          <p v-else-if="doc.estat === 'duplicat'" class="avis">
            Aquest document és exactament el mateix que
            <RouterLink :to="`/municipi/${ine}/document/${doc.dins_de}`" class="mono">{{ doc.dins_de }}</RouterLink>,
            que ja tenim transcrit. Aquí enllacem la font original per no duplicar el text
            al repositori.
          </p>

          <p v-else-if="doc.estat === 'dins-anunci' && !fontDe(doc)" class="avis">
            El text vigent d'aquesta ordenança és dins de l'anunci {{ doc.dins_de }},
            que no té un enllaç directe al portal.
          </p>

          <details v-if="index.length >= 3" class="index-doc">
            <summary>Índex del document ({{ index.length }})</summary>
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
              <div v-if="fontDe(doc)">
                <dt>Font oficial</dt>
                <dd>
                  <EnllacExtern
                    :href="fontDe(doc)"
                    :title="fontDe(doc)"
                    class="url-curta"
                  >
                    <span class="url-host">{{ partsUrl(fontDe(doc))?.host }}</span>
                    <span v-if="partsUrl(fontDe(doc))?.cami" class="url-cami">{{
                      partsUrl(fontDe(doc)).cami
                    }}</span>
                  </EnllacExtern>
                </dd>
              </div>
              <div v-if="doc.estat === 'extret' || doc.estat === 'duplicat'">
                <dt>Text pla</dt>
                <dd>
                  <EnllacExtern :href="`/text/${ine}/${doc.id}.md`">
                    Descarrega el text (markdown)
                  </EnllacExtern>
                  — per citar-lo o perquè el llegeixi un agent.
                </dd>
              </div>
              <div v-if="doc.rpuc">
                <dt>Expedient urbanístic</dt>
                <dd>
                  <EnllacExtern :href="doc.rpuc">
                    RPUC, expedient {{ doc.rpuc_expedient ?? '—' }}
                  </EnllacExtern>
                  — el registre oficial on consten els documents aprovats.
                </dd>
              </div>
              <div v-if="pdfDe(doc) && pdfDe(doc) !== fontDe(doc)">
                <dt>{{ nomFormat }}</dt>
                <dd>
                  <EnllacExtern
                    :href="pdfDe(doc)"
                    :title="pdfDe(doc)"
                    class="url-curta"
                  >
                    <span class="url-host">{{ partsUrl(pdfDe(doc))?.host }}</span>
                    <span v-if="partsUrl(pdfDe(doc))?.cami" class="url-cami">{{
                      partsUrl(pdfDe(doc)).cami
                    }}</span>
                  </EnllacExtern>
                </dd>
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

    <div
      v-if="badge"
      ref="badgeEl"
      class="badge-seleccio"
      role="status"
      aria-live="polite"
      aria-atomic="true"
      :style="{ left: `${badge.x}px`, top: `${badge.y}px` }"
    >
      <span class="mono">{{ textPagina }}</span>
      <button
        v-if="potCopiar"
        type="button"
        class="boto-enllac"
        :class="estatCopia"
        @mousedown.prevent
        @click="copiaEnllac"
      >
        {{ textBoto }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.tornar {
  margin: 2.5rem 0 0;
  font-size: var(--t-s);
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
  padding: var(--e-5) 0 var(--e-5);
  border-bottom: 2px solid var(--ink);
}

.titol {
  font-size: clamp(1.625rem, 2.2vw, 2.125rem);
  line-height: 1.1;
  max-width: 42ch;
}

.cap .eyebrow a {
  color: inherit;
  text-decoration: none;
}

.cap .eyebrow a:hover {
  color: var(--ink);
  text-decoration: underline;
  text-decoration-color: var(--rule-strong);
}

.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--e-2) var(--e-4);
  margin: var(--e-4) 0 0;
  font-size: var(--t-s);
  color: var(--ink-soft);
}

.estat {
  font-family: var(--mono);
  font-size: var(--t-2xs);
  letter-spacing: 0.03em;
  padding: 0.2rem 0.55rem;
  border: 1px solid var(--rule-strong);
  border-radius: var(--r-p);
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
  margin: var(--e-5) 0 0;
  padding: var(--e-4) var(--e-5);
  background: var(--paper-alt);
  border: var(--vora);
  border-left: 4px solid var(--groc);
  border-radius: var(--r-s);
  color: var(--ink-soft);
  line-height: 1.6;
  max-width: var(--mesura);
}

.carregant {
  padding: 3rem 0;
  color: var(--ink-faint);
}

.index-doc {
  margin-top: 1.5rem;
  border: var(--vora);
  border-radius: var(--r-m);
  background: var(--paper-alt);
  box-shadow: var(--ombra-1);
  padding: 0.75rem 1rem;
  max-width: var(--mesura-text);
}

.index-doc summary {
  cursor: pointer;
  font-size: var(--t-s);
  font-weight: 600;
  color: var(--ink-soft);
}

.index-doc ol {
  margin: 0.75rem 0 0;
  padding-left: 1.1rem;
  font-size: var(--t-s);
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
  max-width: var(--mesura-text);
  padding: var(--e-5) 0 4.5rem;
  line-height: 1.65;
}

.text :deep(h1),
.text :deep(h2),
.text :deep(h3) {
  font-size: var(--t-l);
  margin: 2.25rem 0 0.85rem;
  scroll-margin-top: 1rem;
}

.text :deep(p) {
  margin: 0 0 1rem;
}

.text :deep(ol),
.text :deep(ul) {
  margin: 0 0 1rem;
  padding-left: 1.4rem;
}

.text :deep(li) {
  margin-bottom: 0.35rem;
}

/* Les taules del portal arriben com a taula markdown de veritat (calendari de
   conservació, plans territorials, ajuts atorgats...). Una graella de quatre
   columnes dins de 70ch no hi cap: es deixa fer-se ampla dins del marc i, si
   no hi ha lloc, es desplaça en horitzontal en lloc de trencar-se. */
.text :deep(table) {
  border-collapse: collapse;
  margin: 1.4rem 0;
  font-size: var(--t-xs);
  font-variant-numeric: tabular-nums;
  display: block;
  width: max-content;
  max-width: 100%;
  overflow-x: auto;
}

.text :deep(thead) {
  background: var(--crema);
}

.text :deep(th),
.text :deep(td) {
  border-bottom: 1px solid var(--rule);
  padding: 0.45rem 0.65rem;
  text-align: left;
  vertical-align: top;
  min-width: 6rem;
}

.text :deep(th) {
  font-weight: 700;
  border-bottom-color: var(--ink);
  white-space: normal;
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
  font-size: var(--t-2xs);
  color: var(--ink-faint);
  border-left: 2px solid var(--groc);
  padding-left: 0.5rem;
  letter-spacing: 0.03em;
  scroll-margin-top: 1rem;
}

.procedencia {
  border-top: var(--vora);
  padding: 1.5rem 0 7rem;
  max-width: var(--mesura-text);
}

.procedencia h2 {
  font-size: var(--t-m);
  margin: 0 0 0.75rem;
}

.procedencia dl {
  margin: 0;
  font-size: var(--t-s);
}

.procedencia div {
  display: grid;
  grid-template-columns: 8.5rem minmax(0, 1fr);
  gap: var(--e-3);
  padding: var(--e-2) 0;
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 60%, transparent);
}

.procedencia dt {
  font-size: var(--t-xs);
  font-weight: 600;
  color: var(--ink-faint);
}

.procedencia dd {
  margin: 0;
  color: var(--ink-soft);
  line-height: 1.5;
}

/* Una adreça en dues peces: l'amfitrió a la primera i el camí escapçat a la
   segona. Així no es trenca mai a mig camí i l'amplada de la columna no
   depèn de la llargada de la URL. */
.url-curta {
  display: inline-flex;
  align-items: baseline;
  gap: 0 var(--e-2);
  max-width: 100%;
  text-decoration: none;
}

.url-host {
  flex: 0 1 auto;
  min-width: 4rem;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
  color: var(--ink);
  text-decoration: underline;
  text-decoration-color: var(--rule-strong);
  text-underline-offset: 0.2em;
}

.url-cami {
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--t-xs);
  color: var(--ink-faint);
}

.url-curta:hover .url-host,
.url-curta:hover .url-cami {
  color: var(--accent);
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
  font-size: var(--t-2xs);
  color: var(--ink-faint);
}

.tanca {
  font: inherit;
  font-size: var(--t-2xs);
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
  font-size: var(--t-xs);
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
  font-size: var(--t-xs);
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

.badge-seleccio {
  position: fixed;
  z-index: 30;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  max-width: min(18rem, calc(100vw - 1.5rem));
  padding: 0.3rem 0.45rem 0.3rem 0.55rem;
  background: var(--paper);
  border: 1px solid var(--ink);
  box-shadow: 0 2px 6px color-mix(in srgb, var(--ink) 16%, transparent);
  color: var(--ink);
  font-family: var(--mono);
  font-size: var(--t-2xs);
  letter-spacing: 0.02em;
  /* El text de sota ha de continuar rebent el gest de selecció i el scroll. */
  pointer-events: none;
  animation: apareix-badge 120ms ease-out;
}

.badge-seleccio > span {
  white-space: nowrap;
}

.boto-enllac {
  pointer-events: auto;
  font: inherit;
  font-size: var(--t-2xs);
  line-height: 1.2;
  padding: 0.22rem 0.4rem;
  background: var(--groc);
  color: var(--negre);
  border: 1px solid var(--groc);
  cursor: pointer;
  white-space: nowrap;
}

.boto-enllac:hover,
.boto-enllac:focus-visible {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--paper);
}

.boto-enllac.copiat {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--paper);
  cursor: default;
}

.boto-enllac.error {
  background: transparent;
  border-color: var(--rule-strong);
  color: var(--ink-soft);
}

@keyframes apareix-badge {
  from {
    opacity: 0;
    transform: translateY(2px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .badge-seleccio {
    animation: none;
  }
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
