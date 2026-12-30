<script setup>
// Un document: el text que n'hem llegit, amb la pàgina de l'original sempre a
// la vista per poder-ho comprovar.
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import EnllacExtern from '@/components/EnllacExtern.vue'
import PaginaSeleccio from '@/components/PaginaSeleccio.vue'
import { compta, fontDe, formataData, formataNombre, normalitza, pdfDe } from '@/lib/dades.js'
import { renderitza } from '@/lib/markdown.js'
import { deNom, nomMunicipi, tipografia } from '@/lib/noms.js'
import { arbreDe, documentDe, ESTATS, seccionsDelArbre, textDe } from '@/lib/ooff.js'
import { nomSeccio } from '@/lib/seccions.js'
import { actualitzaMetadades, metadadesRuta, ORIGEN } from '@/lib/seo.js'
import { titolNet } from '@/lib/titols.js'

const props = defineProps({
  ine: { type: String, required: true },
  id: { type: String, required: true },
})

const route = useRoute()
const router = useRouter()

const doc = ref(null)
const municipi = ref(null)
const contingut = ref('')
const carregant = ref(true)
const errorText = ref(false)
const carregantText = ref(false)

const nomDelMunicipi = computed(() => nomMunicipi(municipi.value?.nom, props.ine, { inici: true }))
const base = computed(() => `/municipi/${props.ine}`)
const titol = computed(() => titolNet(doc.value?.titol, { url: doc.value?.url, alternatiu: doc.value?.id }))

// ---- Càrrega ----

let peticio = 0

async function carrega() {
  const meva = ++peticio
  const { ine, id } = props
  carregant.value = true
  doc.value = null
  contingut.value = ''
  buida()

  const [arbre, trobat] = await Promise.all([arbreDe(ine), documentDe(ine, id)])
  if (meva !== peticio) return
  municipi.value = arbre?.municipi ?? null

  if (!trobat) {
    // Una pàgina del portal sense text no és al catàleg: el que hi ha és la
    // secció, amb els seus documents o amb el motiu pel qual és buida.
    const slug = id.startsWith('pagina--') ? id.slice('pagina--'.length) : ''
    if (slug && seccionsDelArbre(arbre).some((s) => s.slug === slug)) {
      router.replace(`/municipi/${ine}/seccio/${slug}`)
      return
    }
    carregant.value = false
    actualitzaMetadades(metadadesRuta({ name: 'no-trobada' }))
    return
  }

  doc.value = trobat
  carregant.value = false
  actualitzaMetadades({
    title: `${titol.value}: ${nomDelMunicipi.value} · MunicipIA`,
    description: `${titol.value}. Document oficial ${deNom(municipi.value?.nom, ine)}, en text que es pot cercar.`,
    url: `${ORIGEN}/municipi/${ine}/document/${encodeURIComponent(id)}`,
  })
  await carregaText(meva)
}

async function carregaText(meva = peticio) {
  errorText.value = false
  if (!doc.value?.fitxer) return
  carregantText.value = true
  try {
    const text = await textDe(props.ine, props.id, doc.value.fitxer)
    if (meva !== peticio) return
    contingut.value = text ? renderitza(text) : ''
  } catch {
    if (meva !== peticio) return
    errorText.value = true
  }
  carregantText.value = false
  await nextTick()
  if (meva !== peticio) return
  preparaIndex()
  preparaPagines()
  await nextTick()
  // Un enllaç amb `#p12` arriba abans que el text: s'hi va quan ja hi és.
  const desti = decodeURIComponent(route.hash.slice(1))
  if (desti) document.getElementById(desti)?.scrollIntoView({ block: 'start' })
}

// ---- Índex i pàgines ----

const contenidor = ref(null)
const index = ref([])
const pantallaAmpla = globalThis.matchMedia?.('(min-width: 1100px)').matches ?? false
const pagines = ref([])
const pagina = ref(0)
let observador = null

function buida() {
  observador?.disconnect()
  observador = null
  index.value = []
  pagines.value = []
  pagina.value = 0
}

function preparaIndex() {
  // El primer encapçalament sol repetir el títol, que ja és a dalt de tot.
  const primer = contenidor.value?.querySelector('h1, h2')
  if (primer && normalitza(primer.textContent).endsWith(normalitza(titol.value))) primer.remove()
  const vistos = new Set()
  const entrades = []
  for (const node of contenidor.value?.querySelectorAll('h1, h2, h3, h4') ?? []) {
    const text = node.textContent.trim().replace(/\s+/g, ' ')
    const clau = text.toLowerCase()
    if (!text || text.length > 120 || vistos.has(clau)) continue
    vistos.add(clau)
    node.id = `s-${entrades.length + 1}`
    entrades.push({ id: node.id, text, nivell: Number(node.tagName.slice(1)) })
  }
  const minim = Math.min(...entrades.map((e) => e.nivell))
  index.value = entrades.map((e) => ({ ...e, sagnat: e.nivell - minim }))
}

// La pàgina que es llegeix és la de l'última marca que ha passat per sota de la
// capçalera. S'observa cada marca i es recalcula quan en creua la ratlla.
function preparaPagines() {
  const marques = [...(contenidor.value?.querySelectorAll('.marca-pagina') ?? [])]
  pagines.value = marques.map((m) => Number(m.dataset.pagina))
  if (!marques.length) return
  const recalcula = () => {
    let actual = marques[0]
    for (const marca of marques) {
      if (marca.getBoundingClientRect().top > window.innerHeight * 0.4) break
      actual = marca
    }
    pagina.value = Number(actual.dataset.pagina)
  }
  observador = new IntersectionObserver(recalcula, { rootMargin: '0px 0px -60% 0px' })
  marques.forEach((marca) => observador.observe(marca))
}

onBeforeUnmount(() => {
  peticio += 1
  observador?.disconnect()
})

const posicio = computed(() => pagines.value.indexOf(pagina.value))
const total = computed(() => Math.max(doc.value?.pagines ?? 0, pagines.value.at(-1) ?? 0))

function ves(salt) {
  const numero = pagines.value[posicio.value + salt]
  document.getElementById(`p${numero}`)?.scrollIntoView({ block: 'start' })
}

// ---- L'original ----

const FORMATS = {
  docx: { nom: 'Word', article: 'del' },
  doc: { nom: 'Word', article: 'del' },
  rtf: { nom: 'RTF', article: 'de l’' },
  odt: { nom: 'OpenDocument', article: 'de l’' },
  xlsx: { nom: 'full de càlcul', article: 'del' },
  html: { nom: 'pàgina web', article: 'de la' },
  pdf: { nom: 'PDF', article: 'del' },
}
const format = computed(() => FORMATS[doc.value?.format ?? 'pdf'] ?? FORMATS.pdf)
const esPdf = computed(() => format.value === FORMATS.pdf)

const font = computed(() => fontDe(doc.value))
const fitxerOriginal = computed(() => pdfDe(doc.value))
const original = computed(() => {
  const url = fitxerOriginal.value ?? font.value
  return url && esPdf.value && pagina.value ? `${url}#page=${pagina.value}` : url
})
const textOriginal = computed(() => {
  if (doc.value?.format === 'html') return 'Obre la pàgina oficial'
  return esPdf.value ? 'Obre el PDF original' : `Obre el ${format.value.nom} original`
})

const veuPdf = ref(false)
watch(() => props.id, () => (veuPdf.value = false))
// El PDF s'obre per la pàgina que s'està llegint, i no es torna a carregar a
// cada pàgina que passa.
const paginaPdf = ref(1)
const urlPdf = computed(() =>
  esPdf.value && (fitxerOriginal.value ?? font.value)
    ? `/api/pdf?url=${encodeURIComponent(fitxerOriginal.value ?? font.value)}#page=${paginaPdf.value}`
    : null
)

// Les columnes canvien d'amplada: es torna al començament de la mateixa pàgina.
async function commutaPdf() {
  const numero = pagina.value
  paginaPdf.value = numero || 1
  veuPdf.value = !veuPdf.value
  await nextTick()
  if (numero > pagines.value[0]) document.getElementById(`p${numero}`)?.scrollIntoView({ block: 'start' })
}

// ---- Estat i procedència ----

const ESTATS_NORMALS = ['extret', 'publicada']
const estat = computed(() =>
  ESTATS_NORMALS.includes(doc.value?.estat) ? '' : (ESTATS[doc.value?.estat] ?? '')
)

const metadades = computed(() => {
  const parts = []
  if (doc.value.data) parts.push(formataData(doc.value.data))
  if (doc.value.pagines) parts.push(compta(doc.value.pagines, 'pàgina', 'pàgines'))
  if (doc.value.grup) parts.push(tipografia(doc.value.grup))
  return parts.join(', ')
})

const metode = computed(() => {
  const m = String(doc.value?.extraccio ?? '')
  if (m === 'ocr') return 'llegit amb OCR d’un document escanejat'
  if (m === 'mixt') return 'tret del PDF i, a les pàgines escanejades, llegit amb OCR'
  const { nom, article } = format.value
  return `tret ${article}${article.endsWith('’') ? '' : ' '}${nom}`
})

// L'adreça sencera no hi cap: es mostra el domini i el camí escapçat.
function partsUrl(url) {
  try {
    const u = new URL(url)
    const cami = decodeURI(u.pathname + u.search)
    return { domini: u.host.replace(/^www\./, ''), cami: cami === '/' ? '' : cami }
  } catch {
    return { domini: url, cami: '' }
  }
}

const adreces = computed(() => {
  const llista = []
  if (font.value) llista.push({ nom: 'Font oficial', url: font.value })
  if (fitxerOriginal.value && fitxerOriginal.value !== font.value) {
    llista.push({ nom: 'Fitxer original', url: fitxerOriginal.value })
  }
  return llista.map((a) => ({ ...a, ...partsUrl(a.url) }))
})

// Al final: `carrega` fa servir tot el d'amunt.
watch(() => [props.ine, props.id], carrega, { immediate: true })
</script>

<template>
  <div class="marc">
    <p v-if="carregant" class="buit" role="status">Carregant el document…</p>

    <header v-else-if="!doc" class="cap-pagina">
      <h1 class="titular">No trobem aquest document</h1>
      <p class="entradeta">
        L’adreça no correspon a cap document {{ municipi ? deNom(municipi.nom, ine) : 'del municipi' }}, o no
        se n’han pogut carregar les dades.
      </p>
      <p class="accions peu-cap">
        <RouterLink class="boto fort" :to="base">Torna a la fitxa del municipi</RouterLink>
        <button type="button" class="boto" @click="carrega">Torna-ho a provar</button>
      </p>
    </header>

    <template v-else>
      <header class="cap-pagina">
        <ol class="engrunes">
          <li><RouterLink to="/">Municipis</RouterLink></li>
          <li><RouterLink :to="base">{{ nomDelMunicipi }}</RouterLink></li>
          <li v-if="doc.seccio">
            <RouterLink :to="`${base}/seccio/${doc.seccio.slug}`">{{ nomSeccio(doc.seccio) }}</RouterLink>
          </li>
        </ol>
        <h1 class="titular titol">{{ titol }}</h1>
        <p v-if="metadades || estat" class="metadades">
          <span v-if="estat" class="badge">{{ estat }}</span>
          {{ metadades }}
        </p>

        <p v-if="doc.estat === 'no-publicada'" class="avis peu-cap">
          No hem trobat aquesta ordenança al portal de transparència ni als documents
          revisats. A sota hi ha què hem comprovat i quan.
        </p>
        <p v-else-if="doc.estat === 'duplicat' && doc.dins_de" class="avis peu-cap">
          Aquest document també és en una altra secció del portal.
          <RouterLink :to="`${base}/document/${encodeURIComponent(doc.dins_de)}`">Llegeix-ne el text</RouterLink>.
        </p>
        <p v-else-if="['dins-anunci', 'modificada'].includes(doc.estat) && doc.dins_de" class="avis peu-cap">
          {{
            doc.estat === 'modificada'
              ? 'Només se n’ha publicat la modificació, dins d’un anunci oficial.'
              : 'El text d’aquesta ordenança és dins d’un anunci oficial.'
          }}
          <RouterLink :to="`${base}/document/${encodeURIComponent(doc.dins_de)}`">Consulta l’anunci</RouterLink>.
        </p>
      </header>

      <div class="cos-document" :class="{ 'amb-pdf': veuPdf }">
        <details v-if="index.length > 2" class="panell desplegable index-document" :open="pantallaAmpla">
          <summary>
            Índex del document
            <span class="desplegable-xifra">{{ compta(index.length, 'apartat', 'apartats') }}</span>
          </summary>
          <ol class="desplegable-cos">
            <li v-for="e in index" :key="e.id" :style="{ paddingLeft: `${e.sagnat}rem` }">
              <a :href="`#${e.id}`">{{ e.text }}</a>
            </li>
          </ol>
        </details>

        <div class="text-document">
          <p v-if="carregantText" class="buit" role="status">Carregant el text…</p>
          <div v-else-if="errorText" class="panell buit" role="status">
            <p>No s’ha pogut carregar el text.</p>
            <button type="button" class="boto" @click="carregaText()">Torna-ho a provar</button>
          </div>
          <p v-else-if="!contingut" class="panell buit">
            No tenim el text d’aquest document.{{ font ? ' Consulta’l a la font oficial.' : '' }}
          </p>
          <!-- eslint-disable-next-line vue/no-v-html -->
          <article v-else ref="contenidor" class="text" v-html="contingut" />
        </div>

        <section class="procedencia" aria-labelledby="procedencia-titol">
          <h2 id="procedencia-titol" class="subtitular bloc-cap">D’on surt aquest text</h2>
          <dl class="panell">
            <div v-for="a in adreces" :key="a.url">
              <dt>{{ a.nom }}</dt>
              <dd>
                <EnllacExtern :href="a.url" :title="a.url">{{ a.domini }}</EnllacExtern>
                <span v-if="a.cami" class="cami">{{ a.cami }}</span>
              </dd>
            </div>
            <div v-if="doc.rpuc">
              <dt>Expedient urbanístic</dt>
              <dd>
                <EnllacExtern :href="doc.rpuc"
                  >Registre de Planejament Urbanístic{{
                    doc.rpuc_expedient ? `, expedient ${doc.rpuc_expedient}` : ''
                  }}</EnllacExtern
                >
              </dd>
            </div>
            <div v-if="doc.extraccio">
              <dt>Com s’ha llegit</dt>
              <dd>Text {{ metode }}. Pot contenir errors: només el document original té valor oficial.</dd>
            </div>
            <div v-if="contingut">
              <dt>Text pla</dt>
              <dd><EnllacExtern :href="doc.fitxer">Baixa’l en markdown</EnllacExtern></dd>
            </div>
          </dl>
        </section>

        <aside v-if="veuPdf && urlPdf" class="panell visor" aria-label="PDF original">
          <iframe :src="urlPdf" title="PDF original"></iframe>
        </aside>
      </div>

      <div v-if="original || pagines.length" class="verificador">
        <div class="marc verificador-cos">
          <p v-if="pagines.length" class="paginacio">
            <button
              type="button"
              class="pas"
              aria-label="Pàgina anterior"
              :disabled="posicio <= 0"
              @click="ves(-1)"
            >
              <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M6.5 1.5 3 5l3.5 3.5" /></svg>
            </button>
            <span><span class="nom-pagina">Pàgina </span>{{ formataNombre(pagina) }} de {{ formataNombre(total) }}</span>
            <button
              type="button"
              class="pas"
              aria-label="Pàgina següent"
              :disabled="posicio >= pagines.length - 1"
              @click="ves(1)"
            >
              <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M3.5 1.5 7 5 3.5 8.5" /></svg>
            </button>
          </p>
          <p v-else class="paginacio text-comprova">Comprova-ho a l’original</p>

          <p class="accions">
            <button v-if="urlPdf" type="button" class="boto petit costat" :aria-pressed="veuPdf" @click="commutaPdf">
              {{ veuPdf ? 'Amaga el PDF' : 'Mostra el PDF al costat' }}
            </button>
            <a v-if="original" class="boto petit principal" :href="original" target="_blank" rel="noopener"
              >{{ textOriginal }}<span class="sr-only"> (s’obre en una pestanya nova)</span></a
            >
          </p>
        </div>
      </div>

      <PaginaSeleccio :contenidor="contenidor" :total="total" />
    </template>
  </div>
</template>

<style scoped>
.titol {
  max-width: 44ch;
}

.metadades {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--e-2) var(--e-3);
  margin-top: var(--e-3);
  color: var(--ink-soft);
}

.peu-cap {
  margin-top: var(--e-4);
}

.cos-document {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--e-6);
}

.visor {
  overflow: hidden;
}

.visor iframe {
  width: 100%;
  height: 100%;
  border: 0;
}

.index-document,
.text-document,
.procedencia {
  max-width: var(--mesura);
}

@media (min-width: 1100px) {
  .cos-document {
    grid-template: 'text procedencia' auto 'text index' 1fr / minmax(0, var(--mesura)) minmax(18rem, 28rem);
    justify-content: space-between;
    column-gap: var(--e-8);
  }

  .text-document {
    grid-area: text;
  }

  .procedencia {
    grid-area: procedencia;
  }

  .index-document {
    grid-area: index;
    position: sticky;
    top: var(--e-4);
    align-self: start;
  }

  /* Amb el PDF obert, la segona columna és per al PDF. */
  .cos-document.amb-pdf {
    grid-template: 'index visor' auto 'text visor' auto 'procedencia visor' auto / minmax(0, 1fr) minmax(0, 1fr);
    justify-content: stretch;
  }

  .amb-pdf .index-document {
    position: static;
  }

  .visor {
    grid-area: visor;
    position: sticky;
    top: var(--e-4);
    height: calc(100dvh - 6rem);
  }
}

.index-document ol {
  max-height: min(28rem, 50vh);
  overflow-y: auto;
  margin: 0;
  list-style: none;
  font-size: var(--t-s);
}

.index-document li + li {
  margin-top: var(--e-2);
}

.text {
  max-width: var(--mesura);
  line-height: 1.65;
  /* Una adreça sencera sense espais no es trenca a mig mot: si no hi cap, el
     text es desplaça horitzontalment en lloc de sortir de la pàgina. */
  overflow-x: auto;
}

.text :deep(:is(h1, h2, h3, h4, h5, h6)) {
  margin: var(--e-6) 0 var(--e-3);
  font-size: var(--t-l);
  line-height: 1.3;
  scroll-margin-top: var(--e-5);
}

.text :deep(:is(h1, h2, h3, h4, h5, h6) strong) {
  font-weight: inherit;
}

.text :deep(:is(h1, h2)) {
  font-size: var(--t-xl);
}

.text :deep(:is(p, ol, ul, blockquote)) {
  margin: 0 0 var(--e-4);
}

.text :deep(:is(ol, ul)) {
  padding-left: var(--e-6);
}

.text :deep(li + li) {
  margin-top: var(--e-1);
}

.text :deep(blockquote) {
  padding-left: var(--e-4);
  border-left: 1px solid var(--rule-strong);
  color: var(--ink-soft);
}

.text :deep(hr) {
  margin: var(--e-6) 0;
  border: 0;
  border-top: var(--vora);
}

.text :deep(img) {
  max-width: 100%;
  height: auto;
}

.text :deep(:is(pre, code)) {
  font-family: inherit;
  white-space: pre-wrap;
}

/* Una taula de moltes columnes es desplaça dins seu (el marc el posa
   `renderitza`): així les dates i les xifres no es parteixen. */
.text :deep(.taula-marc) {
  margin: var(--e-5) 0;
}

.text :deep(.taula-marc table) {
  width: max-content;
  min-width: 100%;
  border-collapse: collapse;
  font-size: var(--t-s);
  font-variant-numeric: tabular-nums;
  background: var(--paper-alt);
  border: var(--vora);
  border-radius: var(--r-m);
}

.text :deep(:is(th, td)) {
  min-width: 6rem;
  max-width: 24rem;
  padding: var(--e-2) var(--e-3);
  text-align: left;
  vertical-align: top;
  border-bottom: var(--vora);
}

.text :deep(tbody tr:last-child td) {
  border-bottom: 0;
}

/* El número de pàgina, amb una ratlla: és on comença la pàgina de l'original. */
.text :deep(.marca-pagina) {
  display: flex;
  align-items: center;
  gap: var(--e-3);
  margin: var(--e-5) 0 var(--e-3);
  font-size: var(--t-xs);
  line-height: 1.4;
  color: var(--ink-faint);
  scroll-margin-top: var(--e-4);
}

.text :deep(.marca-pagina)::after {
  content: '';
  flex: 1;
  border-top: var(--vora);
}

.text :deep(> :first-child),
.text :deep(p:first-child .marca-pagina) {
  margin-top: 0;
}

.procedencia dl {
  margin: 0;
  font-size: var(--t-s);
}

.procedencia dl > div {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--e-1);
  padding: var(--e-3) var(--e-5);
}

.procedencia dl > div + div {
  border-top: var(--vora);
}

.procedencia dt {
  color: var(--ink-faint);
}

.procedencia dd {
  margin: 0;
}

.cami {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--ink-faint);
}

.verificador {
  position: fixed;
  inset: auto 0 0;
  z-index: 20;
  color: var(--crema);
  background: var(--ink);
}

.verificador-cos {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--e-3);
  padding-block: var(--e-3);
}

.paginacio {
  display: flex;
  align-items: center;
  gap: var(--e-3);
  font-size: var(--t-s);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.pas {
  display: grid;
  place-items: center;
  width: var(--control-petit);
  height: var(--control-petit);
  padding: 0;
  color: inherit;
  background: none;
  border: 1px solid color-mix(in srgb, var(--crema) 40%, transparent);
  border-radius: var(--r-m);
  cursor: pointer;
}

.pas svg {
  width: 0.75rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
}

.pas:not(:disabled):hover {
  color: var(--negre);
  background: var(--groc);
  border-color: var(--groc);
}

.pas:disabled {
  opacity: 0.4;
  cursor: default;
}

.verificador .boto.costat {
  color: var(--crema);
  border-color: color-mix(in srgb, var(--crema) 40%, transparent);
}

.verificador .boto.costat:hover {
  background: color-mix(in srgb, var(--crema) 14%, transparent);
}

.verificador .boto {
  white-space: nowrap;
}

.verificador .boto.principal {
  color: var(--negre);
  background: var(--groc);
  border-color: var(--groc);
}

.verificador .boto.principal:hover {
  background: var(--crema);
  border-color: var(--crema);
}

.verificador :focus-visible {
  outline-color: var(--groc);
}

/* Sense prou amplada, el PDF al costat no es llegeix: s'obre a part. */
@media (max-width: 1099px) {
  .visor,
  .costat {
    display: none;
  }
}

@media (max-width: 560px) {
  .nom-pagina,
  .text-comprova {
    display: none;
  }
}
</style>
