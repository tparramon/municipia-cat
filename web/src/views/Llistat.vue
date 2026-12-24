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
  codi: 'codi',
  nom: 'municipi',
  comarca: 'comarca',
  poblacio: 'població',
  documents: 'documents',
  cob: 'cobertura',
  fres: 'frescor',
  lect: 'lectura',
}

function llegeixOrdre(valor) {
  const text = String((Array.isArray(valor) ? valor[0] : valor) ?? '')
  const trobat = /^(codi|nom|comarca|poblacio|documents|cob|fres|lect)(-desc)?$/.exec(text)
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
  if (clau === 'codi') return factor * (Number(a.ine) - Number(b.ine))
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
      cob: resum ? numero(resum.cob) : null,
      fres: resum ? numero(resum.fres) : null,
      lect: resum ? numero(resum.lect) : null,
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
// ni els exemples cap avall (CLS, issue #69).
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
const novetatsRecents = computed(() => (novetatsSetmana.value?.novetats ?? []).slice(0, 10))

function enllacNovetat(n) {
  if (['extret', 'publicada'].includes(n.estat) && n.id) {
    return { to: `/municipi/${n.ine}/document/${encodeURIComponent(n.id)}`, externa: null }
  }
  return { to: null, externa: n.url ?? null }
}

// ---- On començar ----

const exemples = [
  {
    consulta: 'acta de ple',
    titol: 'L’acta de l’últim ple',
    text: 'Les sessions plenàries, amb els acords i els vots.',
  },
  {
    consulta: 'pressupost',
    titol: 'El pressupost municipal',
    text: 'El que aprova cada ajuntament, any a any, en xifres.',
  },
  {
    consulta: "pla d'igualtat",
    titol: 'El pla d’igualtat',
    text: 'Els documents que no surten a les notícies i sí als portals.',
  },
]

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
    <section class="presentacio">
      <p class="eyebrow">Directori · dades obertes</p>
      <h1 class="titular">Els {{ totalMunicipis }} municipis de Catalunya, en un sol lloc</h1>
      <p class="entradeta">
        La documentació que publica cada ajuntament, en text: es pot llegir,
        cercar i citar. Cada document enllaça la seva font oficial.
      </p>

      <Xifres :items="heroi" class="xifres-portada" />

      <p class="accions-portada">
        <RouterLink class="boto-fort" to="/cerca">
          Cerca dins del text de tots els portals
        </RouterLink>
        <RouterLink class="boto-pla" to="/dades">Com està el corpus</RouterLink>
        <button type="button" class="boto-pla" @click="atzar">
          Un municipi a l’atzar
        </button>
      </p>

      <!-- Sempre ocupa el lloc de la nota perquè, quan arriba la xifra, no
           mogui el que hi ha a sota. -->
      <p class="peu-portada mono" :class="{ invisible: !xifres }">
        {{ formataNombre(senseDocuments) }} municipis encara no tenen cap document
        transcrit. La resta ja es pot llegir i cercar aquí.
      </p>
    </section>

    <section class="exemples" aria-labelledby="exemples-titol">
      <h2 id="exemples-titol" class="sr-only">Què hi pots trobar</h2>
      <ul class="exemples-llista">
        <li v-for="exemple in exemples" :key="exemple.consulta">
          <RouterLink class="exemple" :to="`/cerca?q=${encodeURIComponent(exemple.consulta)}`">
            <span class="exemple-consulta mono">«{{ exemple.consulta }}»</span>
            <span class="exemple-titol">{{ exemple.titol }}</span>
            <span class="exemple-text">{{ exemple.text }}</span>
          </RouterLink>
        </li>
      </ul>
    </section>

    <!-- Aquesta setmana: què ha canviat (issue #73) -->
    <section v-if="setmana && setmana.documents" class="setmana" aria-labelledby="setmana-titol">
      <div class="cap-seccio">
        <h2 id="setmana-titol" class="subtitular">Aquesta setmana</h2>
        <p class="nota-dades">
          <strong class="mono">{{ formataNombre(setmana.documents) }}</strong>
          documents nous a
          <strong class="mono">{{ formataNombre(setmana.municipis) }}</strong>
          municipis, del {{ formataData(setmana.desde) }} al {{ formataData(setmana.fins) }}.
          Sortint dels que han publicat coses noves.
        </p>
      </div>
      <ol class="setmana-llista">
        <li v-for="n in novetatsRecents" :key="`${n.ine}-${n.id}`">
          <span class="setmana-data mono">{{ formataData(n.data) }}</span>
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
            <span class="setmana-meta mono">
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
            <span v-if="municipi.documents" class="recents-xifra mono">
              {{ formataNombre(municipi.documents) }}
            </span>
          </RouterLink>
        </li>
      </ul>
    </section>

    <!-- Les quatre dimensions, cadascuna explicable (issue #66) -->
    <section v-if="xifres?.dimensions" class="dimensions" aria-labelledby="dimensions-titol">
      <div class="cap-seccio">
        <h2 id="dimensions-titol" class="subtitular">Què mesura cada fitxa</h2>
        <p class="nota-dades">
          Cada municipi té quatre xifres separades, sense cap nota global:
          quantes seccions del portal tenen documents (cobertura), si l’últim
          document és dins del termini (frescor), quants documents n’hem pogut
          llegir (lectura) i quantes fonts oficials l’alimenten (fonts). Els
          rànquings per dimensió són a
          <RouterLink to="/dades">Com està el corpus</RouterLink>.
        </p>
      </div>
      <ul class="dimensions-llista">
        <li>
          <span class="etiqueta">Cobertura</span>
          <span class="dimensions-xifra mono">{{ xifres.dimensions.cob }}%</span>
          <span class="dimensions-text">mitjana d’apartats del portal amb documents</span>
        </li>
        <li>
          <span class="etiqueta">Frescor</span>
          <span class="dimensions-xifra mono">{{ xifres.dimensions.fres }}%</span>
          <span class="dimensions-text">mitjana d’apartats amb l’últim document dins del termini</span>
        </li>
        <li>
          <span class="etiqueta">Lectura</span>
          <span class="dimensions-xifra mono">{{ xifres.dimensions.lect }}%</span>
          <span class="dimensions-text">mitjana de documents enllaçats que n’hem pogut llegir</span>
        </li>
        <li>
          <span class="etiqueta">Fonts</span>
          <span class="dimensions-xifra mono">{{ xifres.dimensions.fonts }}</span>
          <span class="dimensions-text">mitjana de fonts oficials amb documents per municipi</span>
        </li>
      </ul>
    </section>

    <section v-if="barresComarques.length" class="comarques" aria-labelledby="comarques-titol">
      <div class="cap-seccio">
        <h2 id="comarques-titol" class="subtitular">Les comarques amb més cobertura</h2>
        <p class="nota-dades">
          Mitjana de la cobertura dels municipis de la comarca que ja tenen
          documents. Fes clic per veure només els seus municipis.
        </p>
      </div>
      <Barres
        :items="barresComarques"
        etiqueta="Comarques per cobertura dels portals"
        :clica="triaComarca"
        llargues
      />
      <p class="peu-dades">
        La xifra de cada comarca és la mitjana dels seus municipis amb
        documents, no el total: sumar documents afavoriria sempre la comarca més
        poblada. Un poble on encara no hem entrat no compta com un portal buit.
      </p>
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
          <span class="etiqueta">Cercar</span>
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
            <option value="cob">Cobertura (de menys a més)</option>
            <option value="cob-desc">Cobertura (de més a menys)</option>
            <option value="fres">Frescor (de menys a més)</option>
            <option value="fres-desc">Frescor (de més a menys)</option>
            <option value="lect">Lectura (de menys a més)</option>
            <option value="lect-desc">Lectura (de més a menys)</option>
            <option value="comarca">Comarca (A–Z)</option>
            <option value="codi">Codi INE</option>
          </select>
        </label>

        <p class="recompte mono" aria-live="polite">
          {{ formataNombre(files.length) }} de
          {{ resums ? formataNombre(municipisDirectori.length) : '—' }}
        </p>
      </div>

      <p v-if="!resums" class="buit" role="status">Carregant el directori…</p>
      <div v-else class="registre" role="region" aria-label="Llistat de municipis">
        <div class="capçalera-registre mono" role="row">
          <span class="cela" role="columnheader" :aria-sort="ariaSort('codi')">
            <button
              type="button"
              class="orden"
              :class="{ actiu: esActiva('codi') }"
              :aria-label="etiquetaOrdre('codi')"
              @click="ordena('codi')"
            >
              <span>Codi</span>
              <span class="fletxa" aria-hidden="true">{{ fletxa('codi') }}</span>
            </button>
          </span>
          <span class="cela" role="columnheader" :aria-sort="ariaSort('nom')">
            <button
              type="button"
              class="orden"
              :class="{ actiu: esActiva('nom') }"
              :aria-label="etiquetaOrdre('nom')"
              @click="ordena('nom')"
            >
              <span>Municipi</span>
              <span class="fletxa" aria-hidden="true">{{ fletxa('nom') }}</span>
            </button>
          </span>
          <span class="cela" role="columnheader" :aria-sort="ariaSort('comarca')">
            <button
              type="button"
              class="orden"
              :class="{ actiu: esActiva('comarca') }"
              :aria-label="etiquetaOrdre('comarca')"
              @click="ordena('comarca')"
            >
              <span>Comarca</span>
              <span class="fletxa" aria-hidden="true">{{ fletxa('comarca') }}</span>
            </button>
          </span>
          <span class="cela dreta" role="columnheader" :aria-sort="ariaSort('poblacio')">
            <button
              type="button"
              class="orden"
              :class="{ actiu: esActiva('poblacio') }"
              :aria-label="etiquetaOrdre('poblacio')"
              @click="ordena('poblacio')"
            >
              <span>Població</span>
              <span class="fletxa" aria-hidden="true">{{ fletxa('poblacio') }}</span>
            </button>
          </span>
          <span class="cela dreta" role="columnheader" :aria-sort="ariaSort('documents')">
            <button
              type="button"
              class="orden"
              :class="{ actiu: esActiva('documents') }"
              :aria-label="etiquetaOrdre('documents')"
              @click="ordena('documents')"
            >
              <span>Documents</span>
              <span class="fletxa" aria-hidden="true">{{ fletxa('documents') }}</span>
            </button>
          </span>
          <span
            class="cela dreta dim"
            role="columnheader"
            :aria-sort="ariaSort('cob')"
            title="Cobertura: percentatge d’apartats del portal amb documents"
          >
            <button
              type="button"
              class="orden"
              :class="{ actiu: esActiva('cob') }"
              :aria-label="etiquetaOrdre('cob')"
              @click="ordena('cob')"
            >
              <span>Cob.</span>
              <span class="fletxa" aria-hidden="true">{{ fletxa('cob') }}</span>
            </button>
          </span>
          <span
            class="cela dreta dim"
            role="columnheader"
            :aria-sort="ariaSort('fres')"
            title="Frescor: apartats amb l’últim document dins del termini"
          >
            <button
              type="button"
              class="orden"
              :class="{ actiu: esActiva('fres') }"
              :aria-label="etiquetaOrdre('fres')"
              @click="ordena('fres')"
            >
              <span>Fres.</span>
              <span class="fletxa" aria-hidden="true">{{ fletxa('fres') }}</span>
            </button>
          </span>
          <span
            class="cela dreta dim"
            role="columnheader"
            :aria-sort="ariaSort('lect')"
            title="Lectura: documents enllaçats que n’hem pogut llegir"
          >
            <button
              type="button"
              class="orden"
              :class="{ actiu: esActiva('lect') }"
              :aria-label="etiquetaOrdre('lect')"
              @click="ordena('lect')"
            >
              <span>Lect.</span>
              <span class="fletxa" aria-hidden="true">{{ fletxa('lect') }}</span>
            </button>
          </span>
        </div>

        <ol class="llistat">
          <li v-for="municipi in files" :key="municipi.ine">
            <RouterLink class="fila" :to="`/municipi/${municipi.ine}`">
              <span class="codi mono">{{ municipi.ine }}</span>
              <span class="nom">{{ municipi.nom }}</span>
              <span class="comarca">{{ municipi.comarca }}</span>
              <span class="poblacio mono">{{ formataNombre(municipi.poblacio) }}</span>
              <span class="documents mono">{{ formataNombre(municipi.documents) }}</span>
              <span class="dim-valor mono">{{ municipi.cob === null ? '—' : `${municipi.cob}%` }}</span>
              <span class="dim-valor mono">{{ municipi.fres === null ? '—' : `${municipi.fres}%` }}</span>
              <span class="dim-valor mono">{{ municipi.lect === null ? '—' : `${municipi.lect}%` }}</span>
            </RouterLink>
          </li>
        </ol>

        <div v-if="files.length === 0" class="buit">
          <p>Cap municipi coincideix amb aquesta cerca.</p>
          <button type="button" class="boto" @click="neteja">Neteja els filtres</button>
        </div>
      </div>

      <p v-if="filtrat" class="nota">
        <button type="button" class="enllac-boto" @click="neteja">
          Torna al llistat complet
        </button>
      </p>
    </section>

    <p class="enllac-dades">
      <RouterLink to="/dades">
        Com està el corpus: cobertura, frescor, lectura, manteniment i planejament →
      </RouterLink>
    </p>
  </div>
</template>

<style scoped>
.presentacio {
  padding: 3.5rem 0 2.5rem;
  border-bottom: 2px solid var(--ink);
  position: relative;
}

.presentacio::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -5px;
  height: 1px;
  background: var(--ink);
}

.xifres-portada {
  margin-top: 2rem;
}

.accions-portada {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin: 1.5rem 0 0;
}

.peu-portada {
  margin: var(--e-4) 0 0;
  max-width: var(--mesura);
  font-size: var(--t-xs);
  line-height: 1.5;
  color: var(--ink-faint);
}

/* ---- Aquesta setmana ---- */

.setmana {
  margin: 2rem 0 0;
}

.setmana-llista {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 2px solid var(--ink);
}

.setmana-llista li {
  display: grid;
  grid-template-columns: 6.5rem minmax(0, 1fr);
  gap: var(--e-3);
  padding: var(--e-2) 0;
  border-bottom: var(--vora);
}

.setmana-data {
  font-size: var(--t-2xs);
  color: var(--ink-faint);
  padding-top: 0.15rem;
}

.setmana-cos {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
}

.setmana-titol {
  font-size: var(--t-s);
  line-height: 1.35;
}

.setmana-meta {
  font-size: var(--t-2xs);
  color: var(--ink-faint);
}

/* ---- Portes d'entrada ---- */

.exemples {
  margin: 2rem 0 0;
}

.exemples-llista {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  gap: 1px;
  list-style: none;
  margin: 0;
  padding: 0;
  background: var(--rule);
  border: 1px solid var(--rule);
}

.exemple {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  height: 100%;
  padding: 1.1rem 1.2rem;
  background: var(--paper);
  color: var(--ink);
  text-decoration: none;
}

.exemple:hover {
  background: var(--paper-alt);
  color: var(--ink);
}

.exemple-consulta {
  font-size: var(--t-xs);
  color: var(--accent);
}

.exemple-titol {
  font-family: var(--display);
  font-size: 1.02rem;
  font-weight: 700;
  line-height: 1.2;
}

.exemple-text {
  font-size: var(--t-s);
  line-height: 1.45;
  color: var(--ink-soft);
}

/* ---- Torna-hi ---- */

.recents {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.5rem 1rem;
  margin: 1.5rem 0 0;
}

.recents h2 {
  margin: 0;
}

.recents-llista {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.recents-enllac {
  display: inline-flex;
  align-items: baseline;
  gap: 0.4rem;
  min-height: 44px;
  padding: 0.2rem 0.55rem;
  font-size: var(--t-s);
  text-decoration: none;
  border: 1px solid var(--rule-strong);
  color: var(--ink);
}

.recents-enllac:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.recents-xifra {
  font-size: var(--t-xs);
  color: var(--ink-faint);
}

/* ---- Les quatre dimensions ---- */

.dimensions {
  margin: 2.5rem 0 0;
}

.dimensions-llista {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0;
  list-style: none;
  margin: 0;
  padding: 0;
  border: 1px solid var(--ink);
}

.dimensions-llista li {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding: 0.9rem 1rem 1rem;
}

.dimensions-llista li + li {
  border-left: 1px solid var(--ink);
}

.dimensions-xifra {
  font-size: 1.7rem;
  font-weight: 700;
  line-height: 1.1;
}

.dimensions-text {
  font-size: var(--t-xs);
  line-height: 1.4;
  color: var(--ink-soft);
}

/* ---- Comarques ---- */

.comarques {
  margin: 2.5rem 0 0;
}

.comarques :deep(.barres.llargues .barra-fila) {
  grid-template-columns: 1.5rem minmax(0, 12rem) minmax(0, 1fr) 4rem;
}

@media (max-width: 640px) {
  .comarques :deep(.barres.llargues .barra-fila) {
    grid-template-columns: 1.25rem minmax(0, 7.5rem) minmax(0, 1fr) 3rem;
  }
}

/* ---- Directori ---- */

.directori {
  margin: 2.5rem 0 0;
}

.ordena-camp {
  display: none;
}

/* ---- Registre ---- */

.capçalera-registre,
.fila {
  display: grid;
  grid-template-columns: 4.75rem minmax(0, 1fr) 9rem 5rem 4.5rem 3.25rem 3.25rem 3.25rem;
  align-items: baseline;
  gap: 0.6rem;
}

.capçalera-registre {
  padding: 0.6rem 0.5rem;
  font-size: var(--t-2xs);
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

.dreta {
  text-align: right;
}

.llistat {
  list-style: none;
  margin: 0;
  padding: 0;
}

.fila {
  min-height: 44px;
  padding: 0.5rem 0.5rem;
  color: var(--ink);
  text-decoration: none;
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 65%, transparent);
  transition: background-color 120ms ease;
}

.fila:hover,
.fila:focus-visible {
  background: var(--paper-alt);
  color: var(--ink);
}

.fila:hover .codi {
  color: var(--accent);
}

.codi {
  font-size: var(--t-xs);
  color: var(--ink-faint);
}

.nom {
  font-family: var(--display);
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.3;
}

.comarca {
  font-size: var(--t-s);
  color: var(--ink-soft);
}

.poblacio {
  text-align: right;
  font-size: var(--t-xs);
  color: var(--ink-soft);
}

.documents,
.dim-valor {
  text-align: right;
  font-size: var(--t-xs);
  color: var(--ink-soft);
}

.dim-valor {
  font-size: var(--t-2xs);
}

.nota {
  margin-top: 1.25rem;
  font-size: var(--t-s);
}

.enllac-dades {
  margin: 2.5rem 0 0;
  padding-top: 1rem;
  border-top: var(--vora);
  font-size: var(--t-s);
}

@media (max-width: 900px) {
  .dimensions-llista {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dimensions-llista li:nth-child(3) {
    border-left: 0;
    border-top: 1px solid var(--ink);
  }

  .dimensions-llista li:nth-child(4) {
    border-top: 1px solid var(--ink);
  }

  .capçalera-registre,
  .fila {
    grid-template-columns: minmax(0, 1fr) 7.5rem 5rem 4.5rem 3.25rem 3.25rem 3.25rem;
  }

  .capçalera-registre > .cela:first-child,
  .fila > .codi {
    display: none;
  }
}

@media (max-width: 720px) {
  .dim {
    display: none;
  }

  .capçalera-registre,
  .fila {
    grid-template-columns: minmax(0, 1fr) 6.5rem 4.5rem 4rem;
  }

  .setmana-llista li {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.1rem;
  }
}

@media (max-width: 640px) {
  .presentacio {
    padding-top: 2.5rem;
  }

  .capçalera-registre {
    display: none;
  }

  .fila {
    grid-template-columns: 4.25rem minmax(0, 1fr) 4.75rem;
    gap: 0.25rem 0.75rem;
    padding: 0.7rem 0.25rem;
  }

  .fila > .codi {
    display: block;
    grid-area: 1 / 1;
  }

  .nom {
    grid-area: 1 / 2 / 2 / 4;
  }

  .comarca {
    grid-area: 2 / 2;
    font-size: var(--t-xs);
  }

  .poblacio {
    display: block;
    grid-area: 2 / 3;
    font-size: var(--t-xs);
  }

  .documents {
    display: none;
  }

  .ordena-camp {
    display: flex;
  }

  .recompte {
    margin-left: 0;
  }
}
</style>
