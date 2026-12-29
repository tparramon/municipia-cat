<script setup>
// Quan se selecciona un tros del text d'un document, diu a quina pàgina és i
// deixa copiar-ne l'enllaç. El text porta marques de pàgina (`data-pagina`): la
// pàgina de la selecció és la de l'última marca que queda abans del seu inici.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { formataNombre } from '@/lib/dades.js'

const props = defineProps({
  contenidor: { type: Object, default: null },
  total: { type: Number, default: 0 },
})

const avis = ref(null) // { pagina, x, y }
const caixa = ref(null)
const copia = ref('') // '', 'copiat' o 'error'
const potCopiar = Boolean(globalThis.navigator?.clipboard?.writeText)

let seleccionat = null
let temporitzador = null
let temporitzadorCopia = null
// Tocar l'avís al mòbil desfà la selecció abans que arribi el clic: durant uns
// instants no s'amaga, perquè el clic es pugui completar.
let protegitFins = 0

const textPagina = computed(() => {
  const n = formataNombre(avis.value?.pagina ?? 0)
  return props.total ? `Pàgina ${n} de ${formataNombre(props.total)}` : `Pàgina ${n}`
})
const textBoto = computed(
  () => ({ copiat: 'Copiat', error: 'No s’ha pogut copiar' })[copia.value] ?? 'Copia l’enllaç'
)

function amaga(forca = false) {
  if (!avis.value || (!forca && Date.now() < protegitFins)) return
  avis.value = null
  copia.value = ''
  seleccionat = null
}

function paginaDe(range) {
  let numero = 0
  for (const marca of props.contenidor.querySelectorAll('.marca-pagina')) {
    if (!(marca.compareDocumentPosition(range.startContainer) & Node.DOCUMENT_POSITION_FOLLOWING)) break
    numero = Number(marca.dataset.pagina) || numero
  }
  return numero
}

// Una selecció pot ocupar diverses línies: s'ancora a l'últim rectangle, que és
// on sol acabar el gest. Els navegadors n'afegeixen un de buit (el cursor).
function rectDe(range) {
  return [...range.getClientRects()].filter((r) => r.width > 1 && r.height > 1).at(-1) ?? null
}

function posa(pagina, rect) {
  const marge = 8
  const amplada = Math.min(320, window.innerWidth - marge * 2)
  const alcada = 48
  // La barra de sota és fixa: l'avís no hi ha de caure a sobre.
  const limit = window.innerHeight - 88
  let y = rect.bottom + marge
  if (y + alcada > limit) y = rect.top - marge - alcada
  avis.value = {
    pagina,
    x: Math.max(marge, Math.min(rect.left, window.innerWidth - amplada - marge)),
    y: Math.max(marge, Math.min(y, limit - alcada)),
  }
}

function mira() {
  const seleccio = document.getSelection()
  const range = seleccio?.rangeCount && !seleccio.isCollapsed ? seleccio.getRangeAt(0) : null
  if (!range || !props.contenidor?.contains(range.commonAncestorContainer) || !range.toString().trim()) {
    return amaga()
  }
  const pagina = paginaDe(range)
  const rect = rectDe(range)
  if (!pagina || !rect) return amaga()
  seleccionat = range.cloneRange()
  if (avis.value?.pagina !== pagina) copia.value = ''
  posa(pagina, rect)
}

function programa(espera) {
  clearTimeout(temporitzador)
  temporitzador = setTimeout(mira, espera)
}

function segueix() {
  const rect = avis.value && seleccionat ? rectDe(seleccionat) : null
  if (rect) posa(avis.value.pagina, rect)
}

function prem(event) {
  if (caixa.value?.contains(event.target)) protegitFins = Date.now() + 800
  else amaga(true)
}

async function copiaEnllac() {
  try {
    await navigator.clipboard.writeText(`${location.origin}${location.pathname}#p${avis.value.pagina}`)
    copia.value = 'copiat'
  } catch {
    copia.value = 'error'
  }
  clearTimeout(temporitzadorCopia)
  temporitzadorCopia = setTimeout(() => (copia.value = ''), 2200)
}

// `selectionchange` també salta amb el teclat i, al mòbil, els tiradors es mouen
// una estona després del dit: es deixa reposar abans de mesurar.
const escoltes = [
  [document, 'selectionchange', () => programa(100)],
  [document, 'mouseup', () => programa(0)],
  [document, 'touchend', () => programa(220)],
  [document, 'pointerdown', prem],
  [document, 'keydown', (event) => event.key === 'Escape' && amaga(true)],
  [window, 'scroll', segueix],
  [window, 'resize', segueix],
]
onMounted(() => escoltes.forEach(([on, que, fes]) => on.addEventListener(que, fes, { passive: true })))
onBeforeUnmount(() => {
  escoltes.forEach(([on, que, fes]) => on.removeEventListener(que, fes))
  clearTimeout(temporitzador)
  clearTimeout(temporitzadorCopia)
})
</script>

<template>
  <div v-if="avis" ref="caixa" class="seleccio" role="status" :style="{ left: `${avis.x}px`, top: `${avis.y}px` }">
    <span>{{ textPagina }}</span>
    <button v-if="potCopiar" type="button" class="boto petit" @mousedown.prevent @click="copiaEnllac">
      {{ textBoto }}
    </button>
  </div>
</template>

<style scoped>
.seleccio {
  position: fixed;
  z-index: 30;
  display: flex;
  align-items: center;
  gap: var(--e-3);
  padding: var(--e-1) var(--e-1) var(--e-1) var(--e-3);
  font-size: var(--t-s);
  white-space: nowrap;
  background: var(--paper-alt);
  border: 1px solid var(--ink);
  border-radius: var(--r-m);
  /* El text de sota ha de continuar rebent el gest de selecció. */
  pointer-events: none;
}

.seleccio .boto {
  pointer-events: auto;
}
</style>
