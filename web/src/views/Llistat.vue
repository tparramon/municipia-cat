<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { carregaJson } from '@/lib/carrega.js'
import { carregaResumsCurt } from '@/lib/resums.js'
import { carregaXifres } from '@/lib/estadistiques.js'
import { cercaMunicipis, formataData, formataNombre } from '@/lib/dades.js'
import { resumPerComarca } from '@/lib/comarques.js'
import { visitats } from '@/lib/memoria.js'
import { nomTipus } from '@/lib/tipus.js'
import Xifres from '@/components/Xifres.vue'
import Barres from '@/components/Barres.vue'
import EnllacExtern from '@/components/EnllacExtern.vue'

const route = useRoute()
const router = useRouter()

// Les dades són actius estàtics: arriben després de pintar la pàgina (issue #69).
const resums = ref(null)
const dadesXifres = ref(null)
const novetatsSetmana = ref(null)

const consulta = ref('')
const comarca = ref('')

// El directori de la portada surt de `resums-curt.json`, que porta municipi,
// comarca, província i població. Així la portada no baixa el mòdul
// `municipis.js` (90 KB comprimit) a l'arrencar (issue #69); les vistes que
// necessiten adreça, web o gentilici el continuen important.
// L'ordre del directori és l'alfabètic català del nom, igual que a
// `dades/municipis.json`.
const municipisDirectori = computed(() =>
  resums.value
    ? Object.entries(resums.value)
        .map(([ine, r]) => ({ ...r, ine }))
        .sort((a, b) => a.nom.localeCompare(b.nom, 'ca'))
    : []
)

const comarquesDirectori = computed(() =>
  [...new Set(municipisDirectori.value.map((m) => m.comarca).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, 'ca')
  )
)

const municipis = computed(() =>
  cercaMunicipis(municipisDirectori.value, {
    consulta: consulta.value,
    comarca: comarca.value,
  })
)

const filtrat = computed(() => Boolean(consulta.value || comarca.value))

function resumDe(ine) {
  return resums.value?.[String(ine)] ?? null
}

// ---- Ordenació del llistat ----
//
// En entrar, l'ordre és el del directori, com sempre. Cada encapçalament ordena
// pel seu camp i, si es torna a clicar, inverteix el sentit. Un enllaç pot
// arribar ja ordenat: `?ordre=poblacio` (de menys a més) o `?ordre=poblacio-desc`
// (de més a menys). La URL es manté al dia sense recarregar ni moure la pàgina.

const RETOLS = {
  nom: 'municipi',
  comarca: 'comarca',
  poblacio: 'població',
  documents: 'documents',
}

// Les quatre columnes del directori. Les mateixes claus que `RETOLS`.
const COLUMNES = [
  { clau: 'nom', retol: 'Municipi' },
  { clau: 'comarca', retol: 'Comarca' },
  { clau: 'poblacio', retol: 'Població', dreta: true },
  { clau: 'documents', retol: 'Documents', dreta: true },
]

// Un enllaç vell pot portar `?ordre=codi` o `?ordre=cob`: es llegeix com a
// ordre desconegut i es queda el del directori, no pas com un error.
function llegeixOrdre(valor) {
  const text = String((Array.isArray(valor) ? valor[0] : valor) ?? '')
  const trobat = /^(nom|comarca|poblacio|documents)(-desc)?$/.exec(text)
  if (!trobat) return null
  return { clau: trobat[1], sentit: trobat[2] ? 'desc' : 'asc' }
}

function textOrdre(valor) {
  if (!valor) return ''
  return valor.sentit === 'desc' ? `${valor.clau}-desc` : valor.clau
}

const ordre = ref(llegeixOrdre(route.query.ordre))
const valorOrdre = computed(() => textOrdre(ordre.value))

function esActiva(clau) {
  return ordre.value?.clau === clau
}

function ariaSort(clau) {
  if (!esActiva(clau)) return 'none'
  return ordre.value.sentit === 'asc' ? 'ascending' : 'descending'
}

function fletxa(clau) {
  if (!esActiva(clau)) return '↕'
  return ordre.value.sentit === 'asc' ? '▲' : '▼'
}

function etiquetaOrdre(clau) {
  const retol = RETOLS[clau]
  if (!esActiva(clau)) return `Ordena per ${retol}`
  if (ordre.value.sentit === 'asc') {
    return `Ordena per ${retol}, ascendent. Torna a clicar per invertir-ho.`
  }
  return `Ordena per ${retol}, descendent. Torna a clicar per tornar a l'ordre del directori.`
}

function ordena(clau) {
  const actual = ordre.value
  if (!actual || actual.clau !== clau) return aplicaOrdre({ clau, sentit: 'asc' })
  if (actual.sentit === 'asc') return aplicaOrdre({ clau, sentit: 'desc' })
  return aplicaOrdre(null)
}

function aplicaOrdre(nou) {
  ordre.value = nou
  sincronitzaUrl()
}

function canviaOrdre(valor) {
  aplicaOrdre(llegeixOrdre(valor))
}

function sincronitzaUrl() {
  const valor = textOrdre(ordre.value) || undefined
  const actual = String(route.query.ordre ?? '') || undefined
  if (valor === actual) return
  const query = { ...route.query }
  if (valor) query.ordre = valor
  else delete query.ordre
  const y = window.scrollY
  router
    .replace({ query })
    .catch(() => {})
    .then(() => {
      requestAnimationFrame(() => {
        window.scrollTo({ top: y, left: 0, behavior: 'auto' })
      })
    })
}

watch(
  () => route.query.ordre,
  (valor) => {
    const nou = llegeixOrdre(valor)
    if (textOrdre(nou) === textOrdre(ordre.value)) return
    ordre.value = nou
  }
)

function numero(valor) {
  if (valor === null || valor === undefined || valor === '') return null
  const xifra = Number(valor)
  return Number.isFinite(xifra) ? xifra : null
}

function comparaText(a, b, factor) {
  return factor * String(a ?? '').localeCompare(String(b ?? ''), 'ca')
}

// Els valors que falten van al final tant si s'ordena de menys a més com de
// més a menys.
function comparaXifra(a, b, factor) {
  if (a === null || b === null) {
    if (a === b) return 0
    return a === null ? 1 : -1
  }
  return factor * (a - b)
}

function compara(clau, a, b, factor) {
  if (clau === 'nom') return factor * String(a.nom).localeCompare(String(b.nom), 'ca')
  if (clau === 'comarca') {
    return comparaText(a.comarca, b.comarca, factor) || comparaText(a.nom, b.nom, 1)
  }
  const camp = clau === 'poblacio' ? 'poblacioOrdenable' : clau
  return comparaXifra(a[camp], b[camp], factor) || comparaText(a.nom, b.nom, 1)
}

const files = computed(() => {
  const llista = municipis.value.map((municipi) => {
    const resum = resumDe(municipi.ine)
    return {
      ...municipi,
      resum,
      poblacioOrdenable: numero(municipi.poblacio),
      documents: resum ? numero(resum.documents) : null,
    }
  })
  const actual = ordre.value
  if (!actual) return llista
  const factor = actual.sentit === 'desc' ? -1 : 1
  return llista.sort((a, b) => compara(actual.clau, a, b, factor))
})

// ---- Les xifres de la portada ----

const xifres = computed(() => dadesXifres.value?.xifres ?? null)

const totalMunicipis = computed(() =>
  formataNombre(xifres.value?.municipis ?? (resums.value ? municipisDirectori.value.length : '—'))
)

// Mentre `xifres.json` no arriba, la reixeta ja ocupa el seu lloc amb les
// mateixes etiquetes: així, quan arriben els números, no empenyen les accions
// cap avall (CLS, issue #69).
const heroiBuit = [
  { valor: '—', etiqueta: 'municipis de Catalunya' },
  { valor: '—', etiqueta: 'amb documents', nota: '\u00a0' },
  { valor: '—', etiqueta: 'documents al corpus' },
  { valor: '—', etiqueta: 'pàgines transcrites' },
]

const heroi = computed(() => {
  const x = xifres.value
  if (!x) return heroiBuit
  return [
    { valor: formataNombre(x.municipis), etiqueta: 'municipis de Catalunya' },
    {
      valor: formataNombre(x.amb_documents),
      etiqueta: 'amb documents',
      nota: `${percentatgeDe(x.amb_documents, x.municipis)}% del total`,
    },
    { valor: formataNombre(x.documents), etiqueta: 'documents al corpus' },
    { valor: formataNombre(x.pagines), etiqueta: 'pàgines transcrites' },
  ]
})

function percentatgeDe(part, total) {
  if (!total) return 0
  return Math.round((part / total) * 100)
}

// ---- Aquesta setmana ----

const setmana = computed(() => novetatsSetmana.value?.setmana ?? null)
const novetatsRecents = computed(() => (novetatsSetmana.value?.novetats ?? []).slice(0, 8))

function enllacNovetat(n) {
  if (['extret', 'publicada'].includes(n.estat) && n.id) {
    return { to: `/municipi/${n.ine}/document/${encodeURIComponent(n.id)}`, externa: null }
  }
  return { to: null, externa: n.url ?? null }
}

// ---- La cerca de la portada ----

// El cercador de dalt de tot busca dins del text de tots els documents (la
// vista `/cerca`). El filtre del directori busca noms de municipi. Són dues
// coses diferents i cadascuna diu què fa.
const consultaGlobal = ref('')

const cerquesFrequents = ['acta de ple', 'pressupost', "pla d'igualtat"]

function cercaGlobal() {
  const q = consultaGlobal.value.trim()
  router.push({ path: '/cerca', query: q ? { q } : {} })
}

function atzar() {
  const tots = municipisDirectori.value
  if (!tots.length) return
  const ambDocuments = tots.filter((m) => (resumDe(m.ine)?.documents ?? 0) > 0)
  const llista = ambDocuments.length ? ambDocuments : tots
  const triat = llista[Math.floor(Math.random() * llista.length)]
  router.push(`/municipi/${triat.ine}`)
}

// ---- Torna-hi ----

const recents = ref([])

// ---- Les comarques ----

const comarques = computed(() =>
  resums.value ? resumPerComarca(municipisDirectori.value, resums.value) : []
)

const barresComarques = computed(() =>
  [...comarques.value]
    .sort((a, b) => b.cob - a.cob || b.lect - a.lect || b.documents - a.documents)
    .slice(0, 8)
    .map((c) => ({
      nom: c.comarca,
      valor: c.cob,
      text: `${c.cob}%`,
      maxim: 100,
      actiu: comarca.value === c.comarca,
      nota: `${formataNombre(c.documents)} documents · ${c.revisats} de ${c.municipis} municipis amb contingut · lectura ${c.lect}%`,
    }))
)

function triaComarca(item) {
  comarca.value = comarca.value === item.nom ? '' : item.nom
  document.getElementById('directori')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const senseDocuments = computed(() => {
  const x = xifres.value
  if (!x) return 0
  return Math.max(0, (x.municipis ?? 0) - (x.amb_documents ?? 0))
})

function neteja() {
  consulta.value = ''
  comarca.value = ''
}

onMounted(async () => {
  const [x, n, r] = await Promise.all([
    carregaXifres(),
    carregaJson('/dades/novetats-catalunya.json'),
    carregaResumsCurt(),
  ])
  dadesXifres.value = x
  novetatsSetmana.value = n
  resums.value = r

  // «Torna-hi»: els últims municipis visitats, amb les xifres ja carregades.
  recents.value = visitats()
    .map((visitat) => {
      const municipi = municipisDirectori.value.find(
        (m) => String(m.ine) === String(visitat.ine)
      )
      if (!municipi) return null
      return { ...municipi, documents: Number(resumDe(municipi.ine)?.documents ?? 0) }
    })
    .filter(Boolean)
    .slice(0, 5)
})
</script>

<template>
  <div class="marc">
    <section class="heroi">
      <p class="eyebrow">Informació pública dels ajuntaments de Catalunya</p>
      <h1 class="titular heroi-titular">
        Els {{ totalMunicipis }} municipis de Catalunya, en un sol lloc
      </h1>

      <div class="portada-cos">
        <p class="entradeta">
          La documentació que publica cada ajuntament, en text: es pot llegir,
          cercar i citar. Cada document enllaça la seva font oficial.
        </p>

        <form class="cerca-portada" role="search" @submit.prevent="cercaGlobal">
          <label class="sr-only" for="q-portada">
            Cerca dins del text dels documents de tots els ajuntaments
          </label>
          <input
            id="q-portada"
            v-model="consultaGlobal"
            type="search"
            name="q"
            placeholder="actes de ple, pressupostos, ordenances…"
            autocomplete="off"
          />
          <button type="submit" class="boto-fort">Cerca</button>
        </form>
      </div>

      <p class="suggeriments">
        Prova també
        <template v-for="(f, i) in cerquesFrequents" :key="f">
          <template v-if="i > 0">{{ i === cerquesFrequents.length - 1 ? ' o ' : ', ' }}</template>
          <RouterLink :to="`/cerca?q=${encodeURIComponent(f)}`">{{ f }}</RouterLink>
        </template>.
      </p>

      <Xifres :items="heroi" class="xifres-portada" />

      <p class="accions-portada">
        <RouterLink class="boto-pla" to="/dades">Com està el corpus</RouterLink>
        <button type="button" class="boto-pla" @click="atzar">
          Un municipi a l’atzar
        </button>
        <RouterLink class="boto-pla" to="/plans">Què hi haurà als comptes</RouterLink>
      </p>

      <!-- Sempre ocupa el lloc de la nota perquè, quan arriba la xifra, no
           mogui el que hi ha a sota. -->
      <p class="peu-portada" :class="{ invisible: !xifres }">
        {{ formataNombre(senseDocuments) }} municipis encara no tenen cap document
        transcrit. La resta ja es pot llegir i cercar aquí.
      </p>
    </section>

    <!-- Per a qui és: ciutadania, empreses i agents d'IA -->
    <section class="casos" aria-labelledby="casos-titol">
      <h2 id="casos-titol" class="subtitular">Què hi pots fer</h2>
      <div class="casos-graella">
        <RouterLink class="targeta targeta-enllac cas" to="/cerca">
          <span class="cas-etiqueta">Particulars</span>
          <h3 class="cas-titol">Saber què fa el teu ajuntament</h3>
          <p class="cas-text">
            Plens, pressupostos, ordenances i urbanisme en text clar, sense obrir
            cent trenta-cinc pestanyes ni baixar PDFs.
          </p>
          <span class="cas-accio">Cerca dins del text →</span>
        </RouterLink>

        <RouterLink class="targeta targeta-enllac cas" to="/ordenances-fiscals">
          <span class="cas-etiqueta">Empreses i professionals</span>
          <h3 class="cas-titol">Comparar municipis abans de decidir</h3>
          <p class="cas-text">
            Quines ordenances fiscals té cada ajuntament, quina cobertura
            publica i quin planejament urbanístic és vigent.
          </p>
          <span class="cas-accio">Veure ordenances fiscals →</span>
        </RouterLink>

        <RouterLink class="targeta targeta-enllac cas" to="/agents">
          <span class="cas-etiqueta">Agents d’IA</span>
          <h3 class="cas-titol">Text pla, llest per citar</h3>
          <p class="cas-text">
            Catàlegs JSON, documents en markdown, llms.txt i feeds Atom sense
            autenticació, amb la font oficial a cada entrada.
          </p>
          <span class="cas-accio">Com hi accedeix una IA →</span>
        </RouterLink>
      </div>
    </section>

    <!-- Ganxo per als comptes futurs: ara tot és obert i es diu així -->
    <section class="acces-band" aria-labelledby="acces-titol">
      <div>
        <p class="eyebrow">Accés</p>
        <h2 id="acces-titol" class="subtitular">Avui tot és obert. Properament, comptes.</h2>
        <p class="nota-dades">
          Les mètriques i el directori continuaran sent gratuïts i oberts. Els
          comptes serviran per guardar municipis, rebre alertes i desbloquejar
          l’històric complet de documents.
        </p>
      </div>
      <RouterLink class="boto-groc" to="/plans">Veure els plans</RouterLink>
    </section>

    <!-- Aquesta setmana: què ha canviat (issue #73) -->
    <section v-if="setmana && setmana.documents" class="setmana" aria-labelledby="setmana-titol">
      <div class="cap-seccio">
        <h2 id="setmana-titol" class="subtitular">Aquesta setmana</h2>
        <p class="nota-dades">
          <strong>{{ formataNombre(setmana.documents) }}</strong>
          documents nous a
          <strong>{{ formataNombre(setmana.municipis) }}</strong>
          municipis, del {{ formataData(setmana.desde) }} al {{ formataData(setmana.fins) }}.
        </p>
      </div>
      <ol class="setmana-llista">
        <li v-for="n in novetatsRecents" :key="`${n.ine}-${n.id}`">
          <span class="setmana-data">{{ formataData(n.data) }}</span>
          <span class="setmana-cos">
            <RouterLink
              v-if="enllacNovetat(n).to"
              class="setmana-titol"
              :to="enllacNovetat(n).to"
            >
              {{ n.titol }}
            </RouterLink>
            <EnllacExtern
              v-else-if="enllacNovetat(n).externa"
              class="setmana-titol"
              :href="enllacNovetat(n).externa"
            >
              {{ n.titol }}
            </EnllacExtern>
            <span v-else class="setmana-titol">{{ n.titol }}</span>
            <span class="setmana-meta">
              <RouterLink :to="`/municipi/${n.ine}`">{{ n.nom }}</RouterLink>
              · {{ nomTipus(n.tipus) }}
            </span>
          </span>
        </li>
      </ol>
    </section>

    <section v-if="recents.length" class="recents" aria-labelledby="recents-titol">
      <h2 id="recents-titol" class="etiqueta">Torna-hi</h2>
      <ul class="recents-llista">
        <li v-for="municipi in recents" :key="municipi.ine">
          <RouterLink class="recents-enllac" :to="`/municipi/${municipi.ine}`">
            {{ municipi.nom }}
            <span v-if="municipi.documents" class="recents-xifra">
              {{ formataNombre(municipi.documents) }}
            </span>
          </RouterLink>
        </li>
      </ul>
    </section>

    <section v-if="barresComarques.length" class="comarques" aria-labelledby="comarques-titol">
      <div class="cap-seccio">
        <h2 id="comarques-titol" class="subtitular">Les comarques amb més cobertura</h2>
        <p class="nota-dades">
          Mitjana dels municipis de la comarca que ja tenen documents. Fes clic
          per filtrar el directori.
        </p>
      </div>
      <Barres
        :items="barresComarques"
        etiqueta="Comarques per cobertura dels portals"
        :clica="triaComarca"
        llargues
      />
    </section>

    <section id="directori" class="directori" aria-labelledby="directori-titol">
      <div class="cap-seccio">
        <h2 id="directori-titol" class="subtitular">Tria un municipi</h2>
        <p class="nota-dades">
          La mateixa fitxa per a tots: el portal de transparència, secció a
          secció, i tot el text que se n’ha pogut transcriure.
        </p>
      </div>

      <div class="eines">
        <label class="camp cerca">
          <span class="etiqueta">Filtra el directori</span>
          <input
            v-model="consulta"
            type="search"
            name="consulta"
            placeholder="Nom del municipi o codi INE"
            autocomplete="off"
          />
        </label>

        <label class="camp">
          <span class="etiqueta">Comarca</span>
          <select v-model="comarca">
            <option value="">Totes les comarques</option>
            <option v-for="nom in comarquesDirectori" :key="nom" :value="nom">
              {{ nom }}
            </option>
          </select>
        </label>

        <label class="camp ordena-camp">
          <span class="etiqueta">Ordena per</span>
          <select :value="valorOrdre" @change="canviaOrdre($event.target.value)">
            <option value="">Ordre del directori</option>
            <option value="nom">Municipi (A–Z)</option>
            <option value="nom-desc">Municipi (Z–A)</option>
            <option value="poblacio">Població (de menys a més)</option>
            <option value="poblacio-desc">Població (de més a menys)</option>
            <option value="documents">Documents (de menys a més)</option>
            <option value="documents-desc">Documents (de més a menys)</option>
            <option value="comarca">Comarca (A–Z)</option>
          </select>
        </label>

        <p class="recompte" aria-live="polite">
          {{ formataNombre(files.length) }} de
          {{ resums ? formataNombre(municipisDirectori.length) : '—' }}
        </p>
      </div>

      <p v-if="!resums" class="buit" role="status">Carregant el directori…</p>
      <div v-else class="registre" role="region" aria-label="Llistat de municipis">
        <div class="capçalera-registre" role="row">
          <span
            v-for="c in COLUMNES"
            :key="c.clau"
            class="cela"
            :class="{ dreta: c.dreta }"
            role="columnheader"
            :aria-sort="ariaSort(c.clau)"
          >
            <button
              type="button"
              class="orden"
              :class="{ actiu: esActiva(c.clau) }"
              :aria-label="etiquetaOrdre(c.clau)"
              @click="ordena(c.clau)"
            >
              <span>{{ c.retol }}</span>
              <span class="fletxa" aria-hidden="true">{{ fletxa(c.clau) }}</span>
            </button>
          </span>
        </div>

        <ol class="llistat">
          <li v-for="municipi in files" :key="municipi.ine">
            <RouterLink class="fila" :to="`/municipi/${municipi.ine}`">
              <span class="nom">{{ municipi.nom }}</span>
              <span class="comarca">{{ municipi.comarca }}</span>
              <span class="poblacio">{{ formataNombre(municipi.poblacio) }}</span>
              <span class="documents">{{ formataNombre(municipi.documents) }}</span>
            </RouterLink>
          </li>
        </ol>

        <div v-if="files.length === 0" class="buit">
          <p>Cap municipi coincideix amb aquest filtre.</p>
          <button type="button" class="boto" @click="neteja">Neteja els filtres</button>
        </div>
      </div>

      <p v-if="filtrat" class="nota">
        <button type="button" class="enllac-boto" @click="neteja">
          Torna al llistat complet
        </button>
      </p>
    </section>
  </div>
</template>

<style scoped>
/* ---- Portada ---------------------------------------------------------- */

.heroi {
  position: relative;
  padding: var(--e-7) 0 var(--e-6);
  border-bottom: 2px solid var(--ink);
  background: radial-gradient(
      48rem 26rem at 88% -10%,
      color-mix(in srgb, var(--groc) 30%, transparent),
      transparent 70%
    );
  margin: 0 calc(var(--e-5) * -1);
  padding-left: var(--e-5);
  padding-right: var(--e-5);
}

.heroi-titular {
  font-size: var(--t-hero);
  max-width: 18ch;
  line-height: 0.98;
  letter-spacing: -0.04em;
}

/* El text de presentació i el cercador comparteixen fila: qui arriba ja sap
   què és la web i l'acció principal és a mà. Per sota de 900 px s'apila. */
.portada-cos {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 28rem);
  gap: var(--e-3) var(--e-6);
  align-items: end;
  margin-top: var(--e-5);
}

.portada-cos .entradeta {
  margin: 0;
}

.cerca-portada {
  display: flex;
  align-items: stretch;
  gap: var(--e-2);
  background: var(--paper-alt);
  border: 1px solid var(--ink);
  border-radius: var(--r-l);
  padding: 0.4rem;
  box-shadow: var(--ombra-2);
}

.cerca-portada input {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 3rem;
  font: inherit;
  font-size: var(--t-m);
  color: var(--ink);
  background: transparent;
  border: 0;
  border-radius: var(--r-m);
  padding: 0 var(--e-3);
}

.cerca-portada input::placeholder {
  color: var(--ink-faint);
}

.cerca-portada input:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 2px;
}

.cerca-portada .boto-fort {
  min-height: 3rem;
  padding: 0 var(--e-5);
  border-radius: var(--r-m);
  white-space: nowrap;
}

.suggeriments {
  margin: var(--e-3) 0 0;
  font-size: var(--t-s);
  color: var(--ink-soft);
}

.suggeriments a {
  color: var(--ink);
  font-weight: 500;
}

.xifres-portada {
  margin-top: var(--e-6);
}

.accions-portada {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-3);
  margin: var(--e-4) 0 0;
}

.peu-portada {
  margin: var(--e-4) 0 0;
  max-width: var(--mesura);
  font-size: var(--t-xs);
  line-height: 1.5;
  color: var(--ink-faint);
}

/* ---- Què hi pots fer --------------------------------------------------- */

.casos {
  margin: var(--e-7) 0 0;
}

.casos .subtitular {
  margin-bottom: var(--e-4);
}

.casos-graella {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--e-4);
}

.cas {
  padding: var(--e-5);
  gap: var(--e-2);
}

.cas-etiqueta {
  font-size: var(--t-2xs);
  font-weight: 700;
  color: var(--ink-faint);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.cas-titol {
  font-size: var(--t-l);
  letter-spacing: -0.02em;
}

.cas-text {
  font-size: var(--t-s);
  line-height: 1.5;
  color: var(--ink-soft);
  flex: 1;
}

.cas-accio {
  font-size: var(--t-s);
  font-weight: 700;
  color: var(--ink);
  border-bottom: 3px solid var(--groc);
  align-self: flex-start;
  padding-bottom: 0.1rem;
}

.cas:hover .cas-accio {
  color: var(--accent);
}

/* ---- Banda d'accés ----------------------------------------------------- */

.acces-band {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--e-4) var(--e-6);
  margin: var(--e-7) 0 0;
  padding: var(--e-5) var(--e-6);
  background: var(--ink);
  color: var(--crema);
  border-radius: var(--r-l);
}

.acces-band .eyebrow {
  color: color-mix(in srgb, var(--crema) 70%, transparent);
}

.acces-band .subtitular {
  color: var(--blanc);
}

.acces-band .nota-dades {
  color: color-mix(in srgb, var(--crema) 78%, transparent);
  margin-top: var(--e-2);
  max-width: 52ch;
}

.acces-band .boto-groc {
  border-color: var(--groc);
  white-space: nowrap;
}

/* ---- Aquesta setmana ---- */

.setmana {
  margin: var(--e-7) 0 0;
}

.setmana-llista {
  list-style: none;
  margin: 0;
  padding: 0;
  background: var(--paper-alt);
  border: var(--vora);
  border-radius: var(--r-m);
  box-shadow: var(--ombra-1);
  overflow: hidden;
}

.setmana-llista li {
  display: grid;
  grid-template-columns: 10.5rem minmax(0, 1fr);
  gap: var(--e-3);
  padding: var(--e-3) var(--e-4);
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 70%, transparent);
}

.setmana-llista li:last-child {
  border-bottom: 0;
}

.setmana-data {
  font-size: var(--t-2xs);
  color: var(--ink-faint);
  white-space: nowrap;
  padding-top: 0.2rem;
}

.setmana-cos {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
}

.setmana-titol {
  font-size: var(--t-s);
  font-weight: 600;
  line-height: 1.35;
  text-decoration: none;
  color: var(--ink);
}

a.setmana-titol:hover {
  color: var(--accent);
}

.setmana-meta {
  font-size: var(--t-2xs);
  color: var(--ink-faint);
}

/* ---- Torna-hi ---- */

.recents {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--e-2) var(--e-4);
  margin: var(--e-5) 0 0;
}

.recents h2 {
  margin: 0;
}

.recents-llista {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-2);
  list-style: none;
  margin: 0;
  padding: 0;
}

.recents-enllac {
  display: inline-flex;
  align-items: baseline;
  gap: 0.4rem;
  min-height: 44px;
  padding: 0.3rem 0.75rem;
  font-size: var(--t-s);
  text-decoration: none;
  background: var(--paper-alt);
  border: 1px solid var(--rule-strong);
  border-radius: var(--r-p);
  color: var(--ink);
}

.recents-enllac:hover {
  border-color: var(--ink);
  color: var(--ink);
  box-shadow: var(--ombra-1);
}

.recents-xifra {
  font-size: var(--t-xs);
  color: var(--ink-faint);
}

/* ---- Comarques ---- */

.comarques {
  margin: var(--e-7) 0 0;
}

.comarques :deep(.barres.llargues .barra-fila) {
  grid-template-columns: 1.5rem minmax(0, 14rem) minmax(0, 1fr) 4rem;
}

@media (max-width: 640px) {
  .comarques :deep(.barres.llargues .barra-fila) {
    grid-template-columns: 1.25rem minmax(0, 7.5rem) minmax(0, 1fr) 3rem;
  }
}

/* ---- Directori ---- */

.directori {
  margin: var(--e-7) 0 0;
}

.ordena-camp {
  display: none;
}

/* ---- Registre: quatre columnes ---- */

.capçalera-registre,
.fila {
  display: grid;
  grid-template-columns: minmax(0, 26rem) minmax(0, 1fr) 7rem 7rem;
  align-items: baseline;
  gap: var(--e-3);
}

.capçalera-registre {
  padding: var(--e-2) var(--e-4);
  font-size: var(--t-xs);
  color: var(--ink-faint);
  border-bottom: var(--vora);
}

.cela {
  display: flex;
  align-items: baseline;
  min-width: 0;
}

.cela.dreta {
  justify-content: flex-end;
  text-align: right;
}

.orden {
  display: inline-flex;
  align-items: baseline;
  gap: 0.25rem;
  min-width: 0;
  min-height: 44px;
  margin: 0;
  padding: 0.1rem 0;
  font: inherit;
  letter-spacing: inherit;
  text-align: inherit;
  color: inherit;
  background: none;
  border: 0;
  border-bottom: 1px solid transparent;
  cursor: pointer;
}

.orden:hover {
  color: var(--ink);
  border-bottom-color: var(--ink-faint);
}

.orden:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 2px;
}

.orden.actiu {
  color: var(--ink);
  font-weight: 700;
  border-bottom-color: var(--groc);
}

.fletxa {
  font-size: 0.62rem;
  line-height: 1;
  color: var(--ink-faint);
}

.orden:hover .fletxa,
.orden.actiu .fletxa {
  color: var(--ink);
}

.llistat {
  list-style: none;
  margin: 0;
  padding: 0;
  background: var(--paper-alt);
  border: var(--vora);
  border-radius: var(--r-m);
  box-shadow: var(--ombra-1);
  overflow: hidden;
}

.fila {
  min-height: 44px;
  padding: 0.55rem var(--e-4);
  color: var(--ink);
  text-decoration: none;
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 65%, transparent);
  transition: background-color 120ms ease;
}

.llistat li:last-child .fila {
  border-bottom: 0;
}

.fila:hover,
.fila:focus-visible {
  background: color-mix(in srgb, var(--groc) 14%, var(--paper-alt));
  color: var(--ink);
}

.nom {
  font-family: var(--display);
  font-size: var(--t-m);
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.3;
}

.comarca {
  font-size: var(--t-s);
  color: var(--ink-soft);
}

.poblacio,
.documents {
  text-align: right;
  font-size: var(--t-s);
  color: var(--ink-soft);
  font-variant-numeric: tabular-nums;
}

.nota {
  margin-top: var(--e-5);
  font-size: var(--t-s);
}

@media (max-width: 900px) {
  .portada-cos {
    grid-template-columns: minmax(0, 1fr);
  }

  .casos-graella {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 720px) {
  .ordena-camp {
    display: flex;
  }

  .recompte {
    margin-left: 0;
  }

  .setmana-llista li {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.1rem;
  }

  .acces-band {
    padding: var(--e-5);
  }
}

@media (max-width: 640px) {
  .heroi {
    padding-top: var(--e-6);
  }

  .capçalera-registre {
    display: none;
  }

  .fila {
    grid-template-columns: minmax(0, 1fr) 4.5rem;
    grid-template-rows: auto auto;
    gap: 0.1rem var(--e-3);
    padding: 0.65rem var(--e-3);
  }

  .nom {
    grid-column: 1;
    grid-row: 1;
  }

  .documents {
    grid-column: 2;
    grid-row: 1;
  }

  .comarca {
    grid-column: 1 / 3;
    grid-row: 2;
    font-size: var(--t-xs);
    color: var(--ink-faint);
  }

  .poblacio {
    display: none;
  }
}
</style>
