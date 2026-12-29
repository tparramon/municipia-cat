<script setup>
// Cerca dins del text dels documents. Tot passa al navegador: es baixa un índex
// (el del municipi triat o el de tot el país) i, dels primers resultats, el
// text, per ensenyar el fragment i la pàgina on surt el que s'ha cercat.
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import {
  ambFragments,
  carregaIndex,
  carregaIndexGlobal,
  cercaDetallada,
  cercaGlobal,
  destaca,
  fitxesGlobals,
  municipisAmbCerca,
  obligatoria,
} from '@/lib/cerca.js'
import { compta, formataDataCurta, formataNombre } from '@/lib/dades.js'
import { deNom, nomMunicipi, tipografia } from '@/lib/noms.js'
import { comptaDocuments } from '@/lib/seccions.js'
import { titolNet } from '@/lib/titols.js'

// Per a cada resultat que s'ensenya es baixa el text: una tanda no pot ser gaire
// llarga.
const PAS = 15
const PAS_CATALEG = 50
const EXEMPLES = ['acta de ple', 'pla d’igualtat', 'bonificació fotovoltaica', '«Josep Maria»']

const route = useRoute()
const router = useRouter()

const deConsulta = (clau) => String([route.query[clau]].flat()[0] ?? '')

const consulta = ref(deConsulta('q'))
// Cadena buida: tots els municipis.
const ine = ref(deConsulta('municipi'))
const municipis = ref([])

// 'inici' (no s'ha demanat res), 'carregant', 'error' o 'fet'.
const estat = ref('inici')
// Tot el que ha trobat la cerca, ja ordenat: documents dins d'un municipi,
// números de document a l'índex de tots els municipis.
const trobats = shallowRef([])
// Els que es veuen, amb la fitxa i els fragments.
const resultats = ref([])
const mesEstat = ref('') // '', 'carregant' o 'error'
const paraules = ref([])
const absents = ref([])
const mode = ref('')
const limit = ref(PAS_CATALEG)
const llista = ref(null)

const text = computed(() => consulta.value.trim())
const hiHaConsulta = computed(() => text.value.length > 1)
// El que s'ha cercat, tal com s'ha escrit i sense les cometes.
const cercat = ref('')

const municipi = computed(() => municipis.value.find((m) => m.ine === ine.value) ?? null)
const nomDe = computed(() => (municipi.value ? deNom(municipi.value.nom, ine.value) : ''))

// L'ordre és pel nom i l'article va al darrere («Escala, l’»), com a qualsevol
// índex: així el teclat del desplegable salta a la lletra que toca.
const opcions = computed(() =>
  municipis.value.map((m) => {
    const net = tipografia(m.nom)
    const article = nomMunicipi(m.nom, m.ine).slice(0, -net.length).trim()
    return { ine: m.ine, nom: article ? `${net}, ${article}` : net }
  })
)

const resum = computed(() => {
  const n = trobats.value.length
  const on = ine.value ? ` ${nomDe.value}` : ''
  const que =
    paraules.value.length < 2
      ? `«${cercat.value}»`
      : mode.value === 'frase'
        ? `l’expressió «${cercat.value}»`
        : 'totes les paraules'
  return `${comptaDocuments(n)}${on} ${n === 1 ? 'conté' : 'contenen'} ${que}.`
})

const senseResultats = computed(() => {
  const on = ine.value ? ` ${nomDe.value}` : ''
  if (!paraules.value.length) {
    return 'La cerca no té en compte paraules com «de», «la» o «per». Escriu-ne una altra.'
  }
  if (mode.value === 'frase') {
    return `Cap document${on} conté l’expressió «${cercat.value}». Prova-ho sense cometes.`
  }
  if (absents.value.length) {
    const quines = absents.value.map((p) => `«${p}»`).join(' ni ')
    return `Cap document${on} conté ${quines}. Prova una paraula més curta o una variant.`
  }
  return `Cap document${on} conté alhora ${paraules.value.map((p) => `«${p}»`).join(' i ')}. Prova amb menys paraules.`
})

// Amb un municipi triat i sense consulta, s'ensenyen els seus documents.
const cataleg = ref([])

// ---- L'adreça ----

// La darrera consulta que hem escrit nosaltres a l'adreça: si en canvia una
// altra cosa (el menú, el botó d'enrere), el formulari l'ha de seguir.
let escrita = ''
const clauQuery = (q, m) => `${q}|${m}`

function desaAdreca() {
  escrita = clauQuery(text.value, ine.value)
  return router
    .replace({ query: { ...route.query, q: text.value || undefined, municipi: ine.value || undefined } })
    .catch(() => {})
}

watch(
  () => clauQuery(deConsulta('q'), deConsulta('municipi')),
  (nova) => {
    if (nova === escrita || route.name !== 'cerca') return
    escrita = nova
    consulta.value = deConsulta('q')
    ine.value = deConsulta('municipi')
    cerca()
  }
)

// ---- La cerca ----

// Cada cerca té un número: la que arriba tard es llença.
let torn = 0
let temporitzador = null

async function cerca() {
  clearTimeout(temporitzador)
  const meu = ++torn
  const vigent = () => meu === torn
  const demanat = text.value
  const lloc = ine.value

  mesEstat.value = ''
  limit.value = PAS_CATALEG
  if (demanat.length < 2 && !lloc) {
    estat.value = 'inici'
    return
  }

  estat.value = 'carregant'
  try {
    const index = lloc ? await carregaIndex(lloc) : await carregaIndexGlobal()
    if (!vigent()) return
    if (!index) throw new Error('Sense índex')

    if (demanat.length < 2) {
      cataleg.value = [...index.documents].sort((a, b) =>
        String(b.data ?? '').localeCompare(String(a.data ?? ''))
      )
      estat.value = 'fet'
      return
    }

    const trobat = lloc ? cercaDetallada(index, demanat) : await cercaGlobal(index, demanat)
    const ordre = trobat.resultats ?? trobat.indexos
    let primers = await fitxesDe(index, ordre.slice(0, PAS), lloc)
    // L'índex sap quins documents tenen totes les paraules, però no si van
    // juntes: això ho diu el text, i s'ordenen abans d'ensenyar-los perquè la
    // llista no es mogui mentre es llegeix.
    const calText = trobat.mode === 'paraules' && trobat.paraules.length > 1
    if (calText) {
      primers = await ambFragments(primers, demanat)
      primers.sort((a, b) => b.puntsText - a.puntsText)
    }
    if (!vigent()) return

    cercat.value = demanat.replace(/["«»“”]/g, '').trim()
    paraules.value = trobat.paraules
    absents.value = trobat.absents
    mode.value = trobat.mode ?? ''
    trobats.value = ordre
    resultats.value = primers
    estat.value = 'fet'
    if (!calText) posaFragments(0, vigent)
  } catch {
    if (vigent()) estat.value = 'error'
  }
}

async function fitxesDe(index, ordre, lloc) {
  return lloc ? ordre.map((doc) => ({ ...doc, ine: lloc })) : fitxesGlobals(index, ordre)
}

// Els fragments arriben quan els resultats ja es veuen.
async function posaFragments(desde, vigent) {
  const amb = await ambFragments(resultats.value.slice(desde), text.value)
  if (vigent()) resultats.value = [...resultats.value.slice(0, desde), ...amb]
}

async function mostraMes() {
  const meu = torn
  const vigent = () => meu === torn
  const desde = resultats.value.length
  mesEstat.value = 'carregant'
  try {
    const index = ine.value ? null : await carregaIndexGlobal()
    const nous = await fitxesDe(index, trobats.value.slice(desde, desde + PAS), ine.value)
    if (!vigent()) return
    resultats.value = [...resultats.value, ...nous]
    mesEstat.value = ''
    posaFragments(desde, vigent)
  } catch {
    if (vigent()) mesEstat.value = 'error'
  }
}

function envia() {
  desaAdreca()
  cerca()
}

function escriu() {
  clearTimeout(temporitzador)
  temporitzador = setTimeout(envia, 700)
}

function posa(valor) {
  consulta.value = valor
  envia()
}

function baixaALaLlista() {
  llista.value?.querySelector('a')?.focus()
}

onMounted(async () => {
  escrita = clauQuery(deConsulta('q'), deConsulta('municipi'))
  cerca()
  municipis.value = await municipisAmbCerca()
})

onBeforeUnmount(() => {
  clearTimeout(temporitzador)
  torn += 1
})

// ---- Els resultats ----

const enllac = (doc) => `/municipi/${doc.ine ?? ine.value}/document/${encodeURIComponent(doc.id)}`
const trossos = (fragment) => destaca(fragment, text.value)

// El mateix document pot ser al portal de diversos municipis.
function tambeA(doc) {
  const noms = [...new Set(doc.tambeA ?? [])].map(tipografia)
  if (!noms.length) return ''
  const primers = noms.slice(0, 3)
  const resta = noms.length - primers.length
  if (resta) return `${primers.join(', ')} i ${resta} més`
  return primers.length > 1 ? `${primers.slice(0, -1).join(', ')} i ${primers.at(-1)}` : primers[0]
}
</script>

<template>
  <div class="marc">
    <header class="cap-pagina">
      <h1 class="titular">Cerca als documents</h1>
      <p class="entradeta">
        Cerca paraules, noms o expressions. Cada resultat indica la pàgina on
        surt i enllaça amb el document oficial.
      </p>

      <form class="eines" role="search" @submit.prevent="envia">
        <label class="camp creix">
          <span class="etiqueta">Què vols cercar</span>
          <input
            v-model="consulta"
            class="entrada"
            type="search"
            name="q"
            autocomplete="off"
            enterkeyhint="search"
            autofocus
            aria-describedby="ajuda-cerca"
            @input="escriu"
            @keydown.down.prevent="baixaALaLlista"
          />
        </label>
        <label class="camp">
          <span class="etiqueta">On</span>
          <select v-model="ine" class="entrada" @change="envia">
            <option value="">Tots els municipis</option>
            <option v-for="m in opcions" :key="m.ine" :value="m.ine">{{ m.nom }}</option>
          </select>
        </label>
        <button type="submit" class="boto fort">Cerca</button>
      </form>

      <p id="ajuda-cerca" class="nota">
        No cal posar accents ni majúscules. Posa l’expressió entre cometes
        («Josep Maria») per cercar-la exacta.
      </p>
    </header>

    <p v-if="estat === 'carregant'" class="panell buit" role="status">Cercant…</p>

    <div v-else-if="estat === 'error'" class="panell buit" role="status">
      <p>No s’ha pogut carregar la cerca.</p>
      <button type="button" class="boto" @click="cerca">Torna-ho a provar</button>
    </div>

    <div v-else-if="estat === 'inici'" class="panell buit">
      <p>Escriu almenys dues lletres o tria un municipi per veure’n els documents.</p>
      <p class="exemples">
        Per exemple:
        <template v-for="(e, i) in EXEMPLES" :key="e"
          ><template v-if="i">, </template
          ><button type="button" class="boto-text" @click="posa(e)">{{ e }}</button></template
        >.
      </p>
    </div>

    <template v-else-if="hiHaConsulta">
      <template v-if="resultats.length">
        <p class="recompte resum" role="status">
          {{ resum }}
        </p>
        <p v-if="mode === 'paraules' && paraules.length > 1 && !obligatoria(text)" class="avis">
          No s’ha trobat l’expressió «{{ cercat }}». Es mostren els documents que
          contenen totes les paraules, encara que no vagin juntes.
        </p>

        <ol ref="llista" class="documents panell">
          <li v-for="doc in resultats" :key="`${doc.ine}-${doc.id}`" class="resultat">
            <div>
              <RouterLink class="document-titol" :to="enllac(doc)">{{ titolNet(doc.titol) }}</RouterLink>
              <p class="document-meta">
                <RouterLink v-if="!ine && doc.municipi" :to="`/municipi/${doc.ine}`">{{
                  nomMunicipi(doc.municipi, doc.ine, { inici: true })
                }}</RouterLink
                ><template v-if="!ine && doc.municipi && doc.data">, </template
                ><template v-if="doc.data">{{ formataDataCurta(doc.data) }}</template
                ><template v-if="tambeA(doc)">. També al portal de {{ tambeA(doc) }}</template>
              </p>
              <p v-for="(f, i) in doc.fragments ?? []" :key="i" class="fragment">
                <template v-for="(tros, j) in trossos(f.texte)" :key="j"
                  ><mark v-if="tros.fort">{{ tros.texte }}</mark
                  ><template v-else>{{ tros.texte }}</template></template
                >{{ ' '
                }}<RouterLink v-if="f.pagina" class="fragment-pagina" :to="`${enllac(doc)}#p${f.pagina}`"
                  >pàg. {{ f.pagina }}</RouterLink
                >
              </p>
            </div>
          </li>
        </ol>
        <p v-if="trobats.length > resultats.length" class="accions mes">
          <button type="button" class="boto" :disabled="mesEstat === 'carregant'" @click="mostraMes">
            Mostra més resultats
          </button>
          <span class="nota" role="status">{{
            mesEstat === 'error'
              ? 'No s’han pogut carregar. Torna-ho a provar.'
              : `Se’n veuen ${formataNombre(resultats.length)} de ${formataNombre(trobats.length)}`
          }}</span>
        </p>
      </template>

      <div v-else class="panell buit" role="status">
        <p>{{ senseResultats }}</p>
        <button v-if="ine && paraules.length" type="button" class="boto" @click="((ine = ''), envia())">
          Cerca a tots els municipis
        </button>
      </div>
    </template>

    <template v-else>
      <p class="recompte resum" role="status">
        {{ compta(cataleg.length, 'document amb text', 'documents amb text') }} {{ nomDe }}, del més recent al
        més antic.
      </p>
      <ol v-if="cataleg.length" ref="llista" class="documents panell">
        <li v-for="doc in cataleg.slice(0, limit)" :key="doc.id">
          <RouterLink class="document-titol" :to="enllac(doc)">{{ titolNet(doc.titol) }}</RouterLink>
          <span class="document-original">{{ doc.data ? formataDataCurta(doc.data) : 'sense data' }}</span>
        </li>
      </ol>
      <div v-else class="panell buit">
        <p>Encara no tenim cap document amb text {{ nomDe }}.</p>
        <RouterLink class="boto" :to="`/municipi/${ine}`">Obre’n la fitxa</RouterLink>
      </div>
      <p v-if="cataleg.length > limit" class="accions mes">
        <button type="button" class="boto" @click="limit += PAS_CATALEG">Mostra més documents</button>
      </p>
    </template>
  </div>
</template>

<style scoped>
.eines {
  max-width: 56rem;
  margin: var(--e-6) 0 var(--e-2);
}

.resum {
  margin-bottom: var(--e-3);
}

.avis {
  margin-bottom: var(--e-4);
}

.exemples {
  margin-top: var(--e-3);
}

.resultat {
  padding-block: var(--e-4);
}

.fragment {
  max-width: 80ch;
  margin-top: var(--e-2);
  font-size: var(--t-s);
  color: var(--ink-soft);
  overflow-wrap: anywhere;
}

.fragment mark {
  padding: 0 0.1em;
  color: var(--negre);
  background: color-mix(in srgb, var(--groc) 55%, transparent);
  border-radius: 2px;
}

.fragment-pagina {
  white-space: nowrap;
}

.document-original {
  color: var(--ink-faint);
}

.mes {
  margin-top: var(--e-4);
}

@media (max-width: 560px) {
  .eines > .camp,
  .eines > .boto {
    flex: 1 1 100%;
  }
}
</style>
