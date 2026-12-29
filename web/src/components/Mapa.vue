<script setup>
// Els 947 municipis, un punt cadascun, sobre les siluetes de les 43 comarques
// (ICGC, vegeu `comarques-mapa.js`). És una drecera visual: tot el que s'hi
// pot fer amb el ratolí també es pot fer al cercador i al directori, i per això
// el dibuix i el peu queden fora de l'arbre d'accessibilitat.
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { comptaDocuments } from '@/lib/seccions.js'
import { COMARQUES_MAPA } from '@/lib/comarques-mapa.js'
import { COSTAT, radi } from '@/lib/mapa.js'
import { nomMunicipi, tipografia } from '@/lib/noms.js'

const comarques = Object.entries(COMARQUES_MAPA)

const props = defineProps({
  municipis: { type: Array, required: true },
  comarca: { type: String, default: '' },
})

const router = useRouter()
const dibuix = ref(null)
const triat = ref(null)

const punts = computed(() => {
  const maxim = Math.max(1, ...props.municipis.map((m) => m.documents ?? 0))
  return props.municipis
    .filter((m) => Number.isFinite(m.x) && Number.isFinite(m.y))
    .map((m) => ({ ...m, r: radi(m.documents, maxim) }))
    // Els grans a sota: si no, taparien els veïns.
    .sort((a, b) => b.r - a.r)
})

const marcada = computed(() => triat.value?.comarca ?? props.comarca)

function mesProxim(event) {
  const caixa = dibuix.value.getBoundingClientRect()
  const escala = COSTAT / caixa.width
  const x = (event.clientX - caixa.left) * escala
  const y = (event.clientY - caixa.top) * escala
  let millor = null
  let distancia = 40 ** 2
  for (const p of punts.value) {
    const d = (p.x - x) ** 2 + (p.y - y) ** 2
    if (d < distancia) {
      millor = p
      distancia = d
    }
  }
  return millor
}

function mou(event) {
  triat.value = mesProxim(event)
}

// Amb el dit, el primer toc ensenya quin municipi és i el segon l'obre.
let abans = null
function clica(event) {
  const p = mesProxim(event)
  const tactil = event.pointerType === 'touch'
  if (p && (!tactil || abans === p.ine)) router.push(`/municipi/${p.ine}`)
  abans = p?.ine ?? null
  triat.value = p
}

function surt(event) {
  if (event.pointerType !== 'touch') triat.value = null
}
</script>

<template>
  <figure class="mapa">
    <svg
      ref="dibuix"
      aria-hidden="true"
      :viewBox="`0 0 ${COSTAT} ${COSTAT}`"
      :class="{ sobre: triat }"
      @pointermove="mou"
      @pointerleave="surt"
      @click="clica"
    >
      <g class="comarques">
        <path
          v-for="[nom, cami] in comarques"
          :key="nom"
          :d="cami"
          :class="{ comarca: marcada && nom === marcada }"
        />
      </g>
      <circle
        v-for="p in punts"
        :key="p.ine"
        :cx="p.x"
        :cy="p.y"
        :r="p.r"
        :class="{ comarca: marcada && p.comarca === marcada }"
      />
      <circle v-if="triat" class="triat" :cx="triat.x" :cy="triat.y" :r="Math.max(triat.r, 12)" />
    </svg>
    <figcaption aria-hidden="true">
      <template v-if="triat">
        <strong>{{ nomMunicipi(triat.nom, triat.ine, { inici: true }) }}</strong>
        ({{ tipografia(triat.comarca) }}), {{ comptaDocuments(triat.documents) }}
      </template>
      <template v-else-if="punts.length">
        Cada punt és un municipi: com més gran, més documents seus hi trobaràs. Darrere seu, el
        contorn de cada comarca.
      </template>
    </figcaption>
    <p class="credits">Contorns de les comarques: ICGC.</p>
  </figure>
</template>

<style scoped>
.mapa {
  margin: 0;
}

svg {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  overflow: visible;
  touch-action: manipulation;
}

svg.sobre {
  cursor: pointer;
}

.comarques path {
  fill: color-mix(in srgb, var(--ink) 4%, var(--paper));
  stroke: color-mix(in srgb, var(--ink) 22%, var(--paper));
  stroke-width: 1;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}

.comarques path.comarca {
  fill: color-mix(in srgb, var(--groc) 28%, var(--paper));
  stroke: var(--ink);
  stroke-width: 1.25;
}

circle {
  fill: var(--ink);
  stroke: var(--paper);
  stroke-width: 2;
}

circle.comarca {
  fill: var(--groc);
  stroke: var(--ink);
}

circle.triat {
  fill: var(--vermell);
  stroke: var(--paper);
  stroke-width: 4;
}

figcaption {
  min-height: 2.6rem;
  margin-top: var(--e-2);
  font-size: var(--t-s);
  line-height: 1.45;
  text-align: center;
  color: var(--ink-soft);
}

figcaption strong {
  color: var(--ink);
}

.credits {
  margin-top: var(--e-1);
  font-size: var(--t-2xs);
  text-align: center;
  color: var(--ink-faint);
}
</style>
