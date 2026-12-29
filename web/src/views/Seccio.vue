<script setup>
// Una secció del portal de transparència: les seves taules i els seus documents.
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import {
  compta,
  fontDe,
  formataData,
  formataDataCurta,
  formataNombre,
  normalitza,
  pdfDe,
} from '@/lib/dades.js'
import { deNom, nomMunicipi, tipografia } from '@/lib/noms.js'
import { comptaDocuments, nomSeccio } from '@/lib/seccions.js'
import { titolNet } from '@/lib/titols.js'
import {
  arbreDe,
  documentsDeSeccio,
  ESTATS,
  familiaDe,
  seccioDeArbre,
  seccioDeFamilia,
  taulaDe,
} from '@/lib/ooff.js'
import { actualitzaMetadades, metadadesRuta, ORIGEN } from '@/lib/seo.js'
import TaulaDades from '@/components/TaulaDades.vue'
import EnllacExtern from '@/components/EnllacExtern.vue'
import TaulaOoff from '@/components/TaulaOoff.vue'

const props = defineProps({
  ine: { type: String, required: true },
  slug: { type: String, required: true },
})

const PAS = 50
const RPUC = 'https://planejamenturbanisme.territori.gencat.cat/rpucportal/#/consulta/cerca'

const arbre = ref(null)
const seccio = ref(null)
const taules = ref([])
const carregant = ref(true)
const carregantTaules = ref(false)
const filtreAny = ref('')
const cerca = ref('')
const limits = ref({})

const municipi = computed(() => arbre.value?.municipi ?? null)
const nomDelMunicipi = computed(() => nomMunicipi(municipi.value?.nom, props.ine, { inici: true }))
const denom = computed(() => deNom(municipi.value?.nom, props.ine))
const titol = computed(() => nomSeccio(seccio.value))

// ---- Càrrega ----

let peticio = 0

async function carrega() {
  const meva = ++peticio
  const { ine, slug } = props
  carregant.value = true
  seccio.value = null
  taules.value = []
  filtreAny.value = ''
  cerca.value = ''
  limits.value = {}

  const a = await arbreDe(ine)
  const resum = seccioDeArbre(a, slug)
  const familia = resum ? await familiaDe(ine, resum.familiaId) : null
  if (meva !== peticio) return
  arbre.value = a
  seccio.value = familia ? seccioDeFamilia(familia, slug) : null
  carregant.value = false

  if (!seccio.value) {
    actualitzaMetadades(metadadesRuta({ name: 'no-trobada' }))
    return
  }
  const n = publicats.value.length
  actualitzaMetadades({
    title: `${titol.value}: ${nomDelMunicipi.value} · MunicipIA`,
    description: `${titol.value} (${nomDelMunicipi.value})${n ? `: ${comptaDocuments(n)}` : ''} del portal de transparència, amb l’enllaç a la font oficial.`,
    url: `${ORIGEN}/municipi/${ine}/seccio/${slug}`,
  })
  await carregaTaules(meva)
}

async function carregaTaules(meva) {
  const entrades = (seccio.value?.taules ?? []).map((t) => (typeof t === 'string' ? { id: t } : t))
  if (!entrades.length) return
  carregantTaules.value = true
  const carregades = await Promise.all(
    entrades.map(async (t) => ({ ...t, taula: await taulaDe(arbre.value.slug, t.id) }))
  )
  if (meva !== peticio) return
  taules.value = carregades.filter((t) => t.taula?.files?.length)
  carregantTaules.value = false
}

watch(() => [props.ine, props.slug], carrega, { immediate: true })

// ---- Documents ----

// El text de la pàgina del portal no és un document que hagi penjat
// l'ajuntament: es llista al final i no es compta.
const NOM_PAGINA = 'Text de la pàgina oficial'

const documents = computed(() => documentsDeSeccio(seccio.value))
const publicats = computed(() =>
  (seccio.value?.grups ?? []).filter((g) => g.nom !== NOM_PAGINA).flatMap((g) => g.documents ?? [])
)
const nomesPagina = computed(() => documents.value.length > 0 && !publicats.value.length)
const ambText = computed(() => publicats.value.filter(potObrir).length)
const pagines = computed(() => publicats.value.reduce((n, d) => n + (potObrir(d) ? (d.pagines ?? 0) : 0), 0))

const resumSeccio = computed(() => {
  const n = publicats.value.length
  if (!n) return ''
  const parts = [comptaDocuments(n)]
  if (ambText.value < n) parts.push(`${formataNombre(ambText.value)} amb text`)
  if (pagines.value) parts.push(compta(pagines.value, 'pàgina', 'pàgines'))
  return parts.join(', ')
})

// La data pot venir d'una font que s'actualitza sola (Presidència, Hisenda,
// AOC): llavors no diu quan va tocar la secció l'ajuntament.
const dataExterna = computed(() => {
  const font = seccio.value?.fontEns
  return Boolean(font) && !/^\s*propi/i.test(font)
})

const deRpuc = computed(() => documents.value.some((d) => d.tipus === 'planejament-rpuc'))

const anys = computed(() => {
  const trobats = documents.value.map((d) => String(d.data ?? d.any ?? '').slice(0, 4))
  return [...new Set(trobats.filter((a) => /^\d{4}$/.test(a)))].sort().reverse()
})

const agulla = computed(() => normalitza(cerca.value))

function passaFiltres(d) {
  if (filtreAny.value && !String(d.data ?? d.any ?? '').startsWith(filtreAny.value)) return false
  return !agulla.value || normalitza(`${titolDe(d)} ${d.id}`).includes(agulla.value)
}

const grups = computed(() =>
  (seccio.value?.grups ?? [])
    .map((grup) => ({
      nom: grup.nom === NOM_PAGINA ? 'Text de la pàgina del portal' : tipografia(grup.nom),
      documents: (grup.documents ?? []).filter(passaFiltres),
    }))
    .filter((grup) => grup.documents.length)
)
const nVisibles = computed(() => grups.value.reduce((n, g) => n + g.documents.length, 0))

function limit(grup) {
  return limits.value[grup.nom] ?? PAS
}

function mostraMes(grup) {
  limits.value = { ...limits.value, [grup.nom]: limit(grup) + PAS * 2 }
}

// El que decideix si es pot llegir és si en tenim el text, no l'estat: una
// ordenança fiscal és `publicada` i un document corrent és `extret`.
function potObrir(d) {
  return !d.extern && Boolean(d.fitxer) && d.estat !== 'sense-text'
}

function titolDe(d) {
  return titolNet(d.titol, { url: d.url, alternatiu: d.id })
}

function original(d) {
  return pdfDe(d) ?? fontDe(d)
}

function metaDe(d) {
  const parts = []
  if (d.data ?? d.any) parts.push(formataDataCurta(d.data ?? d.any))
  if (d.pagines) parts.push(compta(d.pagines, 'pàgina', 'pàgines'))
  if (!potObrir(d) && ESTATS[d.estat] && !['extret', 'publicada'].includes(d.estat)) {
    parts.push(ESTATS[d.estat].toLowerCase())
  }
  const text = parts.join(', ')
  return text.charAt(0).toUpperCase() + text.slice(1)
}
</script>

<template>
  <div class="marc">
    <p v-if="carregant" class="buit" role="status">Carregant la secció…</p>

    <header v-else-if="!seccio" class="cap-pagina">
      <h1 class="titular">No trobem aquesta secció</h1>
      <p class="entradeta">L’adreça no correspon a cap secció del portal, o no se n’han pogut carregar les dades.</p>
      <p class="accions peu-cap">
        <RouterLink class="boto fort" :to="`/municipi/${ine}`">Torna a la fitxa del municipi</RouterLink>
        <button type="button" class="boto" @click="carrega">Torna-ho a provar</button>
      </p>
    </header>

    <template v-else>
      <header class="cap-pagina">
        <ol class="engrunes">
          <li><RouterLink to="/">Municipis</RouterLink></li>
          <li><RouterLink :to="`/municipi/${ine}`">{{ nomDelMunicipi }}</RouterLink></li>
          <li>{{ tipografia(seccio.familia.nom) }}</li>
        </ol>
        <h1 class="titular">{{ titol }}</h1>
        <p v-if="resumSeccio" class="entradeta">{{ resumSeccio }}</p>
        <p class="nota peu-cap">
          <!-- La data del peu del portal també surt a les pàgines en blanc, i
               allà no vol dir res. -->
          <template v-if="seccio.actualitzat && seccio.estat !== 'pagina-buida'">
            Última actualització: {{ formataData(seccio.actualitzat)
            }}{{ dataExterna ? ' (data de la font oficial)' : '' }}.
          </template>
          <EnllacExtern v-if="seccio.url" :href="seccio.url">Consulta la secció al portal</EnllacExtern>
        </p>
        <p v-if="deRpuc" class="avis peu-cap">
          Els documents de planejament venen del
          <EnllacExtern :href="RPUC">Registre de Planejament Urbanístic de Catalunya (RPUC)</EnllacExtern>,
          de la Generalitat. Cada document enllaça amb el seu expedient.
        </p>
      </header>

      <p v-if="carregantTaules" class="buit" role="status">Carregant la taula…</p>
      <section v-for="t in taules" :key="t.id" class="bloc" :aria-label="t.nom ? tipografia(t.nom) : titol">
        <h2 v-if="t.nom && tipografia(t.nom) !== titol" class="subtitular bloc-cap">{{ tipografia(t.nom) }}</h2>
        <TaulaDades :id="t.id" :taula="t.taula" :nom="t.nom ? tipografia(t.nom) : titol" />
      </section>
      <p v-if="taules.length" class="nota peu-bloc">Font: dades obertes del Consorci AOC.</p>

      <TaulaOoff v-if="seccio.ooff?.entrades?.length" :ooff="seccio.ooff" :ine="ine" />

      <section v-if="documents.length" class="bloc" aria-labelledby="documents-titol">
        <h2
          id="documents-titol"
          class="subtitular bloc-cap"
          :class="{ 'sr-only': !taules.length && !seccio.ooff?.entrades?.length }"
        >
          {{ nomesPagina ? 'Text de la pàgina del portal' : 'Documents' }}
        </h2>

        <div v-if="documents.length > 10" class="eines">
          <label class="camp creix">
            <span class="etiqueta">Cerca pel títol</span>
            <input v-model="cerca" class="entrada" type="search" autocomplete="off" />
          </label>
          <label v-if="anys.length > 1" class="camp">
            <span class="etiqueta">Any</span>
            <select v-model="filtreAny" class="entrada">
              <option value="">Tots els anys</option>
              <option v-for="a in anys" :key="a" :value="a">{{ a }}</option>
            </select>
          </label>
          <p class="recompte" role="status">{{ comptaDocuments(nVisibles) }}</p>
        </div>

        <p v-if="!nVisibles" class="panell buit">Cap document coincideix amb els filtres.</p>

        <div v-for="grup in grups" :key="grup.nom" class="grup">
          <h3 v-if="grups.length > 1" class="grup-nom">
            {{ grup.nom }} <span>({{ formataNombre(grup.documents.length) }})</span>
          </h3>
          <ul class="panell documents">
            <li v-for="d in grup.documents.slice(0, limit(grup))" :key="d.id">
              <div>
                <RouterLink
                  v-if="potObrir(d)"
                  class="document-titol"
                  :to="`/municipi/${ine}/document/${encodeURIComponent(d.id)}`"
                  >{{ titolDe(d) }}</RouterLink
                >
                <span v-else class="document-titol">{{ titolDe(d) }}</span>
                <span v-if="metaDe(d)" class="document-meta">{{ metaDe(d) }}</span>
              </div>
              <EnllacExtern
                v-if="original(d)"
                class="document-original"
                :href="original(d)"
                :aria-label="`Obre l’original: ${titolDe(d)} (s’obre en una pestanya nova)`"
                >Original</EnllacExtern
              >
            </li>
          </ul>
          <p v-if="grup.documents.length > limit(grup)" class="accions mes">
            <button type="button" class="boto" @click="mostraMes(grup)">Mostra més documents</button>
            <span class="recompte">{{ limit(grup) }} de {{ formataNombre(grup.documents.length) }}</span>
          </p>
        </div>
      </section>

      <div v-else-if="!taules.length && !carregantTaules" class="panell buit">
        <p v-if="['pagina-buida', 'sense-dades'].includes(seccio.estat)">
          L’ajuntament {{ denom }} no publica res en aquesta secció.
        </p>
        <p v-else>Encara no tenim cap document ni cap taula d’aquesta secció.</p>
        <EnllacExtern v-if="seccio.url" class="boto" :href="seccio.url">Comprova-ho al portal</EnllacExtern>
      </div>
    </template>
  </div>
</template>

<style scoped>
.peu-cap {
  max-width: none;
  margin-top: var(--e-3);
}

.grup + .grup {
  margin-top: var(--e-7);
}

.grup-nom {
  margin-bottom: var(--e-3);
  font-size: var(--t-m);
  letter-spacing: 0;
}

.grup-nom span {
  font-weight: 400;
  color: var(--ink-faint);
}

.mes {
  margin-top: var(--e-4);
}
</style>
