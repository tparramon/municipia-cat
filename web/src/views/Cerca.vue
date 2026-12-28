<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { formataData, formataNombre } from '@/lib/dades.js'
import EnllacExtern from '@/components/EnllacExtern.vue'
import {
  carregaIndex,
  carregaIndexGlobal,
  cercaDetallada,
  cercaGlobal,
  destaca,
  municipisAmbCerca,
  refinaAmbText,
} from '@/lib/cerca.js'

const route = useRoute()
const router = useRouter()

const municipis = ref([])
// Cadena buida = tot el corpus. No s'escull cap municipi sol: si no s'ha dit
// res, es busca a tot arreu, que és el que vol fer la majoria de la gent.
const ine = ref(String(route.query.municipi ?? ''))
const consulta = ref(String(route.query.q ?? ''))

const indexLocal = ref(null)
const indexGlobal = ref(null)
const carregant = ref(false)
const refinant = ref(false)
const errorIndex = ref(false)
const resultats = ref([])
const paraules = ref([])
const absents = ref([])
// 'frase' quan s'ha trobat l'expressió sencera («josep maria»), 'paraules' quan
// s'ha hagut de buscar cada paraula per separat, 'cap' sense consulta.
const mode = ref('')
const limit = ref(30)
// Cerques de mostra per quan encara no s'ha escrit res: totes donen resultats
// i ensenyen els dos casos que la gent no sap que existeixen (un nom sencer i
// una expressió amb apòstrof).
const exemples = ['josep maria', 'acta de ple', "pla d'igualtat", 'bonificació fotovoltaica']
const llistaResultats = ref(null)

const municipi = computed(() => municipis.value.find((m) => m.ine === ine.value) ?? null)
const hiHaConsulta = computed(() => consulta.value.trim().length > 1)
const aTothom = computed(() => ine.value === '')
const visibles = computed(() => resultats.value.slice(0, limit.value))
// Quants municipis diferents hi ha darrere dels resultats: en una cerca a tot
// el país, «42 documents» diu menys que «42 documents de 9 municipis».
const municipisAmbResultats = computed(
  () => new Set(resultats.value.map((d) => d.ine).filter(Boolean)).size
)
const ambFrase = computed(() => paraules.value.length > 1)
const consultaEscrita = computed(() => consulta.value.trim())
// Amb cometes, la persona demana l'expressió i prou; sense, si no hi és es
// busquen les paraules.
const entreCometes = computed(() => /["“”]/.test(consultaEscrita.value))
const fraseDeLaConsulta = computed(() => paraules.value.join(' '))
const llistaAbsents = computed(() => absents.value.map((p) => `«${p}»`).join(' ni '))

// Sense consulta, però amb un municipi triat, s'ensenya el seu catàleg: quants
// documents té i quins són. És la manera de llistar un municipi sense buscar
// res.
const cataleg = computed(() => {
  if (aTothom.value || !indexLocal.value) return []
  return [...(indexLocal.value.documents ?? [])]
    .filter((d) => d.titol)
    .sort((a, b) => String(b.data ?? '').localeCompare(String(a.data ?? '')))
})
const catalegVisible = computed(() => cataleg.value.slice(0, limit.value))

onMounted(async () => {
  municipis.value = await municipisAmbCerca()
  await preparaIndex()
  await busca()
})

// L'índex que cal segons l'abast: el del municipi (petit) o el de tot el
// corpus (gran, i per això només es baixa quan de debò s'ha de cercar a tot).
async function preparaIndex() {
  carregant.value = true
  if (aTothom.value) {
    indexGlobal.value = indexGlobal.value ?? (await carregaIndexGlobal())
    indexLocal.value = null
  } else {
    indexLocal.value = await carregaIndex(ine.value)
  }
  carregant.value = false
}

watch(ine, async () => {
  resultats.value = []
  limit.value = 30
  await router.replace({
    query: {
      ...route.query,
      municipi: ine.value || undefined,
      q: consulta.value || undefined,
    },
  })
  if (consulta.value.trim().length > 1) {
    // Cercar dins d'un municipi amb l'índex global dona el mateix resultat i
    // estalvia una baixada; però si l'usuari tria un municipi, el filtre és
    // immediat sobre el que ja tenim.
    if (!aTothom.value && resultats.value.length === 0) await preparaIndex()
  } else {
    await preparaIndex()
  }
  await busca()
})

let temporitzador = null
watch(consulta, () => {
  clearTimeout(temporitzador)
  limit.value = 30
  temporitzador = setTimeout(async () => {
    await router.replace({
      query: {
        ...route.query,
        q: consulta.value || undefined,
        municipi: ine.value || undefined,
      },
    })
    await busca()
  }, 250)
})

// Cada cerca té un número: si mentrestant n'ha començat una altra, el
// resultat que arriba tard es llença. Sense això, escrivint de pressa es
// veien resultats de la consulta anterior.
let torn = 0

async function busca() {
  const meu = ++torn
  const text = consulta.value.trim()

  if (text.length < 2) {
    resultats.value = []
    paraules.value = []
    absents.value = []
    mode.value = ''
    refinant.value = false
    if (aTothom.value) {
      indexGlobal.value = indexGlobal.value ?? (await carregaIndexGlobal())
    } else if (!indexLocal.value) {
      await preparaIndex()
    }
    return
  }

  if (aTothom.value && !indexGlobal.value) await preparaIndex()
  if (!aTothom.value && !indexLocal.value) await preparaIndex()
  if (meu !== torn) return

  // Si l'índex no s'ha pogut baixar, no es pot dir «cap resultat»: és un error
  // de càrrega, i s'ha de veure.
  errorIndex.value = aTothom.value ? !indexGlobal.value : !indexLocal.value
  if (errorIndex.value) {
    resultats.value = []
    refinant.value = false
    return
  }

  const trobat = aTothom.value
    ? await cercaGlobal(indexGlobal.value, text)
    : cercaDetallada(indexLocal.value, text)
  if (meu !== torn) return

  paraules.value = trobat.paraules
  absents.value = trobat.absents
  mode.value = trobat.mode ?? ''
  resultats.value = trobat.resultats
  limit.value = 30

  // El segon pas: mirar el text dels primers resultats. L'índex diu ON és la
  // paraula, no quantes vegades ni si la frase sencera hi és; el text sí. És
  // el que fa que el fragment ensenyi la pàgina i que els documents amb la
  // frase exacta surtin primer.
  if (trobat.resultats.length) {
    refinant.value = true
    const refinats = await refinaAmbText(trobat.resultats, text, aTothom.value ? 24 : 16)
    if (meu !== torn) return
    resultats.value = refinats
    refinant.value = false
  }
}

// Passa la consulta a mode expressió (entre cometes) sense tocar el camp de
// text: així el watcher de la consulta ja torna a buscar.
function buscaSolsFrase() {
  consulta.value = `"${consultaEscrita.value}"`
}

function teclesCamp(event) {
  if (event.key === 'Enter' || event.key === 'ArrowDown') {
    event.preventDefault()
    clearTimeout(temporitzador)
    busca()
    if (event.key === 'ArrowDown' || resultats.value.length) {
      requestAnimationFrame(() => {
        llistaResultats.value?.querySelector('a')?.focus()
      })
    }
  }
}

function trossos(text) {
  return destaca(text, consulta.value)
}

function enllac(doc) {
  return `/municipi/${doc.ine ?? ine.value}/document/${doc.id}`
}

// El mateix document pot ser al portal de diversos municipis (convenis i
// ordenances supramunicipals). Se'n diuen uns quants i prou.
function tambeA(doc) {
  const noms = doc.tambeA ?? []
  if (!noms.length) return ''
  if (noms.length <= 3) return noms.join(', ')
  return `${noms.slice(0, 3).join(', ')} i ${noms.length - 3} més`
}

function enllacPagina(doc, fragment) {
  const base = enllac(doc)
  return fragment?.pagina ? `${base}#p${fragment.pagina}` : base
}
</script>

<template>
  <div class="marc">
    <header class="cap">
      <p class="eyebrow">Cerca dins del text</p>
      <h1 class="titular">Què diuen els documents dels ajuntaments</h1>
      <p class="entrada">
        Busca dins del text transcrit dels portals de transparència. Si escrius
        més d'una paraula, primer es busca l'expressió sencera —«josep maria»
        troba el nom, no dos papers on surten per separat— i, si no consta, els
        documents que les contenen totes. Cada resultat diu en quina pàgina surt
        i enllaça el text i el document oficial.
      </p>
    </header>

    <div class="eines">
      <label class="camp cerca">
        <span class="etiqueta">Què busques</span>
        <input
          v-model="consulta"
          type="search"
          name="q"
          placeholder="per exemple, «josep maria» o bonificació fotovoltaica"
          autocomplete="off"
          autofocus
          aria-describedby="ajuda-cerca"
          @keydown="teclesCamp"
        />
      </label>
      <label class="camp">
        <span class="etiqueta">On</span>
        <select v-model="ine">
          <option value="">Tots els municipis</option>
          <option v-for="m in municipis" :key="m.ine" :value="m.ine">{{ m.nom }}</option>
        </select>
      </label>
    </div>

    <p id="ajuda-cerca" class="ajuda">
      Sense accents ni majúscules · el plural i el singular es troben · les
      cometes («josep maria») obliguen l'expressió exacta · Enter obre el primer
      resultat
    </p>

    <p v-if="carregant" class="carregant">Carregant l'índex…</p>

    <template v-else-if="hiHaConsulta">
      <p v-if="errorIndex" class="buit">
        No s'ha pogut carregar l'índex de cerca. Torna-ho a provar d'aquí a un
        moment o cerca dins d'un municipi concret.
      </p>

      <p v-if="!errorIndex" class="recompte" aria-live="polite">
        {{ formataNombre(resultats.length) }}
        {{ resultats.length === 1 ? 'document' : 'documents' }}
        <template v-if="mode === 'frase'"> amb l'expressió «{{ fraseDeLaConsulta }}» </template>
        <template v-else> amb totes les paraules </template>
        <template v-if="aTothom"> a tot el corpus </template>
        <template v-else-if="municipi"> a {{ municipi.nom }} </template>
        <template v-if="aTothom && municipisAmbResultats > 1">
          · de {{ formataNombre(municipisAmbResultats) }} municipis
        </template>
        <template v-if="resultats.length > visibles.length">
          · es mostren els {{ visibles.length }} primers
        </template>
        <template v-if="refinant"> · mirant el text dels primers…</template>
      </p>

      <p v-if="mode === 'paraules' && ambFrase" class="ajuda mono">
        No s'ha trobat «{{ fraseDeLaConsulta }}» com a expressió a l'índex: es
        mostren els documents que contenen les paraules per separat.
        <button type="button" class="enllac-boto" @click="buscaSolsFrase">
          Busca només l'expressió
        </button>
      </p>

      <ul v-if="visibles.length" ref="llistaResultats" class="resultats">
        <li v-for="doc in visibles" :key="`${doc.ine ?? ine}-${doc.id}`" class="resultat">
          <div class="resultat-cap">
            <RouterLink class="resultat-titol" :to="enllac(doc)">
              {{ doc.titol }}
            </RouterLink>
            <RouterLink v-if="aTothom && doc.municipi" class="resultat-municipi mono" :to="`/municipi/${doc.ine}`">
              {{ doc.municipi }}
            </RouterLink>
          </div>
          <p class="resultat-meta mono">
            <span v-if="doc.data">{{ formataData(doc.data) }}</span>
            <span v-if="doc.puntsText && doc.puntsText >= 80" class="frase">conté la frase</span>
            <EnllacExtern v-if="doc.fitxer" :href="doc.fitxer">Text pla</EnllacExtern>
          </p>

          <p v-if="doc.tambeA && doc.tambeA.length" class="tambe-a mono">
            També al portal de {{ tambeA(doc) }}
          </p>

          <template v-if="doc.fragments && doc.fragments.length">
            <p v-for="(fragment, i) in doc.fragments" :key="i" class="resultat-fragment">
              <RouterLink v-if="fragment.pagina" class="fragment-pagina mono" :to="enllacPagina(doc, fragment)">
                pàg. {{ fragment.pagina }}
              </RouterLink>
              <span>
                <template v-for="(tros, j) in trossos(fragment.texte)" :key="j">
                  <mark v-if="tros.fort">{{ tros.texte }}</mark>
                  <template v-else>{{ tros.texte }}</template>
                </template>
              </span>
            </p>
          </template>
        </li>
      </ul>

      <button
        v-if="resultats.length > visibles.length"
        type="button"
        class="boto-mes"
        @click="limit += 60"
      >
        Mostra'n {{ Math.min(60, resultats.length - visibles.length) }} més
      </button>

      <p v-if="resultats.length === 0 && !errorIndex" class="buit">
        <template v-if="mode === 'frase'">
          Cap document no conté l'expressió «{{ fraseDeLaConsulta }}»<template v-if="aTothom">
            a tot el corpus</template><template v-else-if="municipi"> a {{ municipi.nom }}</template>.
          Prova les paraules per separat, sense cometes.
        </template>
        <template v-else-if="absents.length">
          Cap document no conté
          <strong>{{ llistaAbsents }}</strong>
          <template v-if="aTothom"> a tot el corpus</template>
          <template v-else-if="municipi"> a {{ municipi.nom }}</template>.
          Prova una paraula més curta o una variant.
        </template>
        <template v-else-if="paraules.length === 0">
          La cerca no té en compte les paraules buides («de», «la», «per»…).
          Escriu una paraula amb contingut.
        </template>
        <template v-else>
          Cap document no conté totes aquestes paraules alhora:
          «{{ paraules.join(' ') }}».
          <template v-if="aTothom && ambFrase">
            Prova-ho dins d'un municipi concret, o amb menys paraules.
          </template>
        </template>
      </p>
    </template>

    <!-- Sense consulta: el catàleg del municipi triat, o l'abast de la cerca. -->
    <template v-else-if="!aTothom && municipi">
      <p class="recompte mono">
        {{ formataNombre(cataleg.length) }}
        {{ cataleg.length === 1 ? 'document amb text' : 'documents amb text' }}
        de {{ municipi.nom }}
      </p>
      <ul v-if="catalegVisible.length" class="cataleg">
        <li v-for="doc in catalegVisible" :key="doc.id" class="cataleg-fila">
          <RouterLink class="cataleg-titol" :to="`/municipi/${municipi.ine}/document/${doc.id}`">
            {{ doc.titol }}
          </RouterLink>
          <span class="cataleg-data mono">{{ formataData(doc.data) }}</span>
        </li>
      </ul>
      <button
        v-if="cataleg.length > catalegVisible.length"
        type="button"
        class="boto-mes"
        @click="limit += 60"
      >
        Mostra'n {{ Math.min(60, cataleg.length - catalegVisible.length) }} més
      </button>
      <p v-if="!cataleg.length" class="buit">
        Aquest municipi encara no té cap document amb text. Consulta el
        portal oficial des de la seva fitxa.
      </p>
    </template>

    <div v-else class="buit">
      <p>
        Escriu almenys dues lletres per cercar a tot el corpus, o tria un
        municipi per veure què hi ha publicat. La cerca és sobre el text
        transcrit, no sobre el títol: el fragment et mostra on surt la paraula i
        en quina pàgina.
      </p>
      <p class="suggeriments-titol mono">Per començar</p>
      <ul class="suggeriments">
        <li v-for="exemple in exemples" :key="exemple">
          <button type="button" class="boto" @click="consulta = exemple">
            {{ exemple }}
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.suggeriments-titol {
  margin: 1.5rem 0 0.6rem;
  font-size: var(--t-2xs);
  letter-spacing: 0.04em;
  color: var(--ink-faint);
}

.suggeriments {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.cap {
  margin: 0;
  padding: var(--e-6) 0 var(--e-5);
  border-bottom: 2px solid var(--ink);
}
.entrada {
  max-width: var(--mesura);
  margin: var(--e-5) 0 0;
  color: var(--ink-soft);
  font-size: var(--t-l);
  line-height: 1.55;
}
.eines {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-4) var(--e-5);
  align-items: end;
  margin-bottom: var(--e-2);
}
.camp {
  display: flex;
  flex-direction: column;
  gap: var(--e-2);
}
.camp.cerca {
  flex: 1 1 24rem;
}
input,
select {
  min-width: 12rem;
  min-height: 44px;
  font: inherit;
  font-size: var(--t-s);
  padding: 0.65rem 0.8rem;
  border: 1px solid var(--rule-strong);
  border-radius: var(--radi);
  background: var(--paper-alt);
  color: var(--ink);
}
input:focus-visible,
select:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 1px;
}
.ajuda {
  margin: 0 0 var(--e-5);
  font-size: var(--t-xs);
  line-height: 1.55;
  color: var(--ink-faint);
}
.recompte {
  font-size: var(--t-xs);
  color: var(--ink-faint);
  margin: 0 0 var(--e-3);
}
.resultats {
  list-style: none;
  margin: 0;
  padding: 0;
  background: var(--paper-alt);
  border: var(--vora);
  border-radius: var(--r-m);
  box-shadow: var(--ombra-1);
  overflow: hidden;
}
.resultat {
  padding: var(--e-4) var(--e-5);
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 70%, transparent);
}
.resultat:last-child {
  border-bottom: 0;
}
.resultat-cap {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  align-items: baseline;
  justify-content: space-between;
}
.resultat-titol {
  font-weight: 600;
  font-size: var(--t-m);
  text-decoration: none;
  color: var(--ink);
}
.resultat-titol:hover {
  color: var(--accent);
}
.resultat-municipi {
  font-size: var(--t-2xs);
  font-weight: 600;
  color: var(--ink-faint);
  text-decoration: none;
  border-bottom: 1px solid var(--rule);
}
.resultat-municipi:hover {
  color: var(--accent);
  border-color: var(--accent);
}
.resultat-meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-3);
  font-size: var(--t-2xs);
  color: var(--ink-faint);
  margin: var(--e-2) 0 0;
}
.tambe-a {
  margin: var(--e-2) 0 0;
  font-size: var(--t-2xs);
  color: var(--ink-faint);
}
.frase {
  color: var(--negre);
  background: var(--groc);
  padding: 0 0.35em;
}
.resultat-fragment {
  margin: var(--e-3) 0 0;
  max-width: var(--mesura);
  font-size: var(--t-s);
  line-height: 1.6;
  color: var(--ink-soft);
}
.fragment-pagina {
  font-size: var(--t-2xs);
  color: var(--ink-faint);
  text-decoration: none;
  border: 1px solid var(--rule);
  padding: 0.05rem 0.35rem;
  margin-right: var(--e-2);
  white-space: nowrap;
}
.fragment-pagina:hover {
  border-color: var(--accent);
  color: var(--accent);
}
.resultat-fragment mark {
  background: var(--groc);
  color: var(--negre);
  padding: 0 0.1em;
}
.cataleg {
  list-style: none;
  margin: 0;
  padding: 0;
  background: var(--paper-alt);
  border: var(--vora);
  border-radius: var(--r-m);
  box-shadow: var(--ombra-1);
  overflow: hidden;
}
.cataleg-fila {
  display: flex;
  gap: var(--e-4);
  justify-content: space-between;
  align-items: baseline;
  padding: var(--e-3) var(--e-5);
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 70%, transparent);
}
.cataleg-fila:last-child {
  border-bottom: 0;
}
.cataleg-titol {
  color: var(--ink);
  text-decoration: none;
}
.cataleg-titol:hover {
  color: var(--accent);
}
.cataleg-data {
  font-size: var(--t-2xs);
  color: var(--ink-faint);
  white-space: nowrap;
}
.boto-mes {
  font: inherit;
  font-family: var(--mono);
  font-size: var(--t-xs);
  margin-top: var(--e-4);
  padding: 0.55rem 1.1rem;
  background: var(--paper-alt);
  border: 1px solid var(--rule-strong);
  border-radius: var(--radi);
  cursor: pointer;
}
.boto-mes:hover {
  border-color: var(--ink);
  color: var(--ink);
  box-shadow: var(--ombra-1);
}
.buit {
  color: var(--ink-soft);
}
.carregant {
  color: var(--ink-faint);
  font-family: var(--mono);
  font-size: var(--t-s);
}
</style>
