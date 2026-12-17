<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import directori from '@dades/municipis.json'
import { resums } from '@/lib/resums.js'
import { estadistiques } from '@/lib/estadistiques.js'
import { cercaMunicipis, formataNombre } from '@/lib/dades.js'
import { nivellCobertura, NIVELLS } from '@/lib/cobertura.js'
import { resumPerComarca } from '@/lib/comarques.js'
import { visitats } from '@/lib/memoria.js'
import Xifres from '@/components/Xifres.vue'
import Barres from '@/components/Barres.vue'

const route = useRoute()
const router = useRouter()

const consulta = ref('')
const comarca = ref('')
const nivell = ref('')

const municipis = computed(() =>
  cercaMunicipis(directori.municipis, {
    consulta: consulta.value,
    comarca: comarca.value,
  })
)

const resultats = computed(() => {
  if (!nivell.value) return municipis.value
  return municipis.value.filter((m) => {
    const resum = resums[String(m.ine)]
    return resum && nivellCobertura(resum).clau === nivell.value
  })
})

const filtrat = computed(() => Boolean(consulta.value || comarca.value || nivell.value))

function resumDe(ine) {
  return resums[String(ine)] ?? null
}

// ---- Ordenació del llistat ----
//
// En entrar, l'ordre és el del directori, com sempre. Cada encapçalament ordena
// pel seu camp i, si es torna a clicar, inverteix el sentit. Un enllaç pot
// arribar ja ordenat: `?ordre=poblacio` (de menys a més) o `?ordre=poblacio-desc`
// (de més a menys). La URL es manté al dia sense recarregar ni moure la pàgina.

// Claus ordenables, en el mateix ordre que les columnes.
const RETOLS = {
  codi: 'codi',
  nom: 'municipi',
  comarca: 'comarca',
  poblacio: 'població',
  documents: 'documents',
  cobertura: 'cobertura',
}

function llegeixOrdre(valor) {
  const text = String((Array.isArray(valor) ? valor[0] : valor) ?? '')
  const trobat = /^(codi|nom|comarca|poblacio|documents|cobertura)(-desc)?$/.exec(text)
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

// El text visible (▲/▼) és decoratiu; el nom del botó ja diu l'estat.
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
  // Columna nova: de menys a més. La mateixa: primer s'inverteix i, al tercer
  // clic, es torna a l'ordre del directori (i el paràmetre desapareix de la URL).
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
  // El `scrollBehavior` de l'encaminador torna a dalt a cada navegació, i aquí
  // no volem moure la pàgina: es desa la posició i es restaura abans que es
  // pinti el fotograma.
  const y = window.scrollY
  router
    .replace({ query })
    .catch(() => {})
    .then(() => {
      // Al fotograma següent, l'encaminador ja ha fet el seu `scrollTo`: es
      // torna a la posició de partida abans que el navegador pinti res.
      requestAnimationFrame(() => {
        window.scrollTo({ top: y, left: 0, behavior: 'auto' })
      })
    })
}

// Si l'ordre canvia des de fora (enrere/endavant del navegador), s'aplica igual.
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

// Els valors que falten (sense població, sense documents, portal encara no
// revisat) van al final tant si s'ordena de menys a més com de més a menys.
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

// Cada fila porta les xifres que es mostren i que serveixen per ordenar: així
// el comparador no les ha de recalcular a cada comparació.
const files = computed(() => {
  const llista = resultats.value.map((municipi) => {
    const resum = resumDe(municipi.ine)
    const nivellMunicipi = resum ? nivellCobertura(resum) : null
    return {
      ...municipi,
      resum,
      nivell: nivellMunicipi,
      poblacioOrdenable: numero(municipi.poblacio),
      documents: resum ? numero(resum.documents) : null,
      cobertura: nivellMunicipi ? nivellMunicipi.cobertura : null,
    }
  })
  const actual = ordre.value
  if (!actual) return llista
  const factor = actual.sentit === 'desc' ? -1 : 1
  return llista.sort((a, b) => compara(actual.clau, a, b, factor))
})

function percentatge(valor) {
  return valor === null || valor === undefined ? '—' : `${valor}%`
}

// Quants municipis hi ha a cada nivell: surt de la cobertura real de cada
// portal, no d'una llista feta a mà.
const comptesNivell = computed(() => {
  const comptes = Object.fromEntries(NIVELLS.map((n) => [n.clau, 0]))
  for (const resum of Object.values(resums)) {
    comptes[nivellCobertura(resum).clau] += 1
  }
  return comptes
})


// ---- Les xifres de la portada ----
//
// Surten de `estadistiques.json`, que les calcula totes amb el mateix
// denominador. La vista no divideix res: si un número i el seu total no venen
// del mateix lloc, la portada acaba dient coses que no quadren.

const xifres = computed(() => estadistiques.xifres ?? null)

const totalMunicipis = computed(() => formataNombre(xifres.value?.municipis ?? directori.municipis.length))

const heroi = computed(() => {
  const x = xifres.value
  if (!x) return []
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


// ---- On començar ----
//
// Tres cerques que existeixen de debò al corpus i que ensenyen el que la gent no
// sap que hi és: l'acta del ple, el pressupost i el pla d'igualtat. Són les
// mateixes que proposa la pàgina de cerca, perquè no hi hagi dues llistes de
// suggeriments que diguin coses diferents.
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

// Un municipi a l'atzar, dels que ja tenen documents: és la manera més ràpida
// de veure què és això sense haver de triar res.
function atzar() {
  const ambDocuments = directori.municipis.filter(
    (m) => (resums[String(m.ine)]?.documents ?? 0) > 0
  )
  const llista = ambDocuments.length ? ambDocuments : directori.municipis
  const triat = llista[Math.floor(Math.random() * llista.length)]
  router.push(`/municipi/${triat.ine}`)
}

// ---- Torna-hi ----
//
// Els últims municipis oberts en aquest navegador. No hi ha compte: es desa al
// dispositiu i prou. Si no n'hi ha cap, la secció no surt.
const recents = ref([])

onMounted(() => {
  recents.value = visitats()
    .map((visitat) => {
      const municipi = directori.municipis.find((m) => m.ine === visitat.ine)
      if (!municipi) return null
      return {
        ...municipi,
        documents: resums[String(municipi.ine)]?.documents ?? 0,
      }
    })
    .filter(Boolean)
    .slice(0, 5)
})

// ---- Les comarques ----
//
// La mateixa dada de sempre, sumada per comarca. Serveix per respondre «on està
// més ben cobert el portal?» i per entrar-hi: cada barra filtra el llistat de
// sota.
const comarques = computed(() => resumPerComarca(directori.municipis, resums))

const barresComarques = computed(() =>
  [...comarques.value]
    .sort((a, b) => b.cobertura - a.cobertura || b.documents - a.documents)
    .slice(0, 8)
    .map((c) => ({
      nom: c.comarca,
      valor: c.cobertura,
      text: `${c.cobertura}%`,
      maxim: 100,
      actiu: comarca.value === c.comarca,
      nota: `${formataNombre(c.documents)} documents · ${c.revisats} de ${c.municipis} municipis amb contingut`,
    }))
)

function triaComarca(item) {
  comarca.value = comarca.value === item.nom ? '' : item.nom
  document.getElementById('directori')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// Els municipis que encara no tenen cap document: la xifra que diu quanta
// feina queda, no quants se n'han fet.
const senseDocuments = computed(() => {
  const x = xifres.value
  if (!x) return 0
  return Math.max(0, (x.municipis ?? 0) - (x.amb_documents ?? 0))
})


function triaNivell(clau) {
  nivell.value = nivell.value === clau ? '' : clau
}

function neteja() {
  consulta.value = ''
  comarca.value = ''
  nivell.value = ''
}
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

      <Xifres v-if="heroi.length" :items="heroi" class="xifres-portada" />

      <p class="accions-portada">
        <RouterLink class="boto-fort" to="/cerca">
          Cerca dins del text de tots els portals
        </RouterLink>
        <RouterLink class="boto-pla" to="/dades">Com està el corpus</RouterLink>
        <button type="button" class="boto-pla" @click="atzar">
          Un municipi a l’atzar
        </button>
      </p>

      <p v-if="senseDocuments" class="peu-portada mono">
        {{ formataNombre(senseDocuments) }} municipis encara no tenen cap document
        transcrit. La resta ja es pot llegir i cercar aquí.
      </p>
    </section>

    <!-- Tres portes d'entrada: el que la gent busca de debò i no sap que hi és. -->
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

    <section v-if="recents.length" class="recents" aria-labelledby="recents-titol">
      <h2 id="recents-titol" class="etiqueta">Torna-hi</h2>
      <ul class="recents-llista">
        <li v-for="municipi in recents" :key="municipi.ine">
          <RouterLink class="recents-enllac" :to="`/municipi/${municipi.ine}`">
            {{ municipi.nom }}
            <span class="recents-xifra mono">{{ formataNombre(municipi.documents) }}</span>
          </RouterLink>
        </li>
      </ul>
    </section>


    <!-- Rànquing de transparència: tots els municipis es mesuren igual -->
    <section class="nivells" aria-labelledby="nivells-titol">
      <div class="nivells-cap">
        <div>
          <h2 id="nivells-titol" class="subtitular">On és cada municipi</h2>
          <p class="nota-dades">
            Nivell calculat amb la cobertura real del portal: seccions amb
            documents o text sobre el total de seccions revisades. Fes clic per
            filtrar el llistat. L'últim grup són els portals que encara no hem
            pogut transcriure.
          </p>
        </div>
      </div>
      <ul class="nivells-llista">
        <li v-for="n in NIVELLS" :key="n.clau">
          <button
            type="button"
            class="nivell"
            :class="[n.clau, { actiu: nivell === n.clau }]"
            :aria-pressed="nivell === n.clau"
            :title="n.descripcio"
            @click="triaNivell(n.clau)"
          >
            <span class="nivell-xifra mono">{{ formataNombre(comptesNivell[n.clau]) }}</span>
            <span class="nivell-nom">{{ n.nom }}</span>
            <span class="nivell-desc">{{ n.descripcio }}</span>
          </button>
        </li>
      </ul>
    </section>

    <section class="comarques" aria-labelledby="comarques-titol">
      <div class="comarques-cap">
        <div>
          <h2 id="comarques-titol" class="subtitular">Les comarques amb més cobertura</h2>
          <p class="nota-dades">
            Seccions del portal amb documents o text sobre el total de seccions
            revisades de la comarca. Fes clic per veure només els seus municipis.
          </p>
        </div>
      </div>
      <Barres
        :items="barresComarques"
        etiqueta="Comarques per cobertura del portal"
        :clica="triaComarca"
        llargues
      />
      <p class="peu-dades">
        Les {{ formataNombre(comarques.length) }} comarques es mesuren igual: la
        xifra no és la mitjana de cada portal, sinó el total de la comarca. Un
        poble on encara no hem entrat no compta com un portal buit.
      </p>
    </section>

    <section id="directori" class="directori" aria-labelledby="directori-titol">
      <div class="directori-cap">
        <h2 id="directori-titol" class="subtitular">Tria un municipi</h2>
        <p class="nota-dades">
          La mateixa fitxa per a tots: el portal de transparència, secció a
          secció, i tot el text que se n'ha pogut transcriure.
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
            <option v-for="nom in directori.comarques" :key="nom" :value="nom">
              {{ nom }}
            </option>
          </select>
        </label>

        <!-- A la pantalla estreta no hi cap la capçalera de columnes: l'ordre
             es tria amb aquest desplegable. -->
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
            <option value="cobertura">Cobertura (de menys a més)</option>
            <option value="cobertura-desc">Cobertura (de més a menys)</option>
            <option value="comarca">Comarca (A–Z)</option>
            <option value="codi">Codi INE</option>
          </select>
        </label>

        <p class="recompte mono" aria-live="polite">
          {{ formataNombre(files.length) }} de
          {{ formataNombre(directori.municipis.length) }}
        </p>
      </div>

      <div class="registre" role="region" aria-label="Llistat de municipis">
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
          <span class="cela dreta" role="columnheader" :aria-sort="ariaSort('cobertura')">
            <button
              type="button"
              class="orden"
              :class="{ actiu: esActiva('cobertura') }"
              :aria-label="etiquetaOrdre('cobertura')"
              @click="ordena('cobertura')"
            >
              <span>Cobertura</span>
              <span class="fletxa" aria-hidden="true">{{ fletxa('cobertura') }}</span>
            </button>
          </span>
        </div>

        <ol class="llistat">
          <li v-for="municipi in files" :key="municipi.ine">
            <RouterLink class="fila" :to="`/municipi/${municipi.ine}`">
              <span class="codi mono">{{ municipi.ine }}</span>
              <span class="nom">
                {{ municipi.nom }}
                <span
                  v-if="municipi.nivell && municipi.nivell.clau !== 'sense-dades'"
                  class="badge mono"
                  :class="municipi.nivell.clau"
                  :title="`${municipi.nivell.descripcio} Cobertura: ${municipi.nivell.cobertura}%. ${formataNombre(municipi.resum.documents)} documents.`"
                >
                  {{ municipi.nivell.nom }}
                </span>
              </span>
              <span class="comarca">{{ municipi.comarca }}</span>
              <span class="poblacio mono">{{ formataNombre(municipi.poblacio) }}</span>
              <span class="documents mono">{{ formataNombre(municipi.documents) }}</span>
              <span class="cobertura mono">{{ percentatge(municipi.cobertura) }}</span>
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
        <template v-if="nivell">
          · filtrat per nivell «{{ NIVELLS.find((n) => n.clau === nivell)?.nom }}»
        </template>
      </p>
    </section>

    <p class="enllac-dades">
      <RouterLink to="/dades">
        Com està el corpus: cobertura, manteniment, què publiquen i planejament →
      </RouterLink>
    </p>
  </div>
</template>

<style scoped>
/* ---- Capçalera ---- */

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

/* La frase que diu quanta feina queda. És mono i petita: informa, no crida. */
.peu-portada {
  margin: 1.25rem 0 0;
  max-width: 60ch;
  font-size: 0.75rem;
  line-height: 1.5;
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
  font-size: 0.72rem;
  color: var(--accent);
}

.exemple-titol {
  font-family: var(--display);
  font-size: 1.02rem;
  font-weight: 700;
  line-height: 1.2;
}

.exemple-text {
  font-size: 0.82rem;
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
  padding: 0.2rem 0.55rem;
  font-size: 0.82rem;
  text-decoration: none;
  border: 1px solid var(--rule-strong);
  color: var(--ink);
}

.recents-enllac:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.recents-xifra {
  font-size: 0.7rem;
  color: var(--ink-faint);
}

/* ---- Nivells de transparència ---- */

.nivells {
  margin: 2.5rem 0;
}

.nivells-cap {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 2rem;
  margin-bottom: 1rem;
}

.nivells-llista {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0;
  list-style: none;
  margin: 0;
  padding: 0;
  border: 1px solid var(--ink);
}

.nivells-llista li + li {
  border-left: 1px solid var(--ink);
}

.nivell {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  width: 100%;
  height: 100%;
  font: inherit;
  text-align: left;
  padding: 0.9rem 1rem 1rem;
  background: var(--paper);
  color: var(--ink);
  border: 0;
  border-bottom: 6px solid transparent;
  cursor: pointer;
}

.nivell:hover {
  background: var(--paper-alt);
}

.nivell:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}

.nivell-xifra {
  font-size: 1.7rem;
  font-weight: 700;
  line-height: 1.1;
}

.nivell-nom {
  font-family: var(--display);
  font-weight: 700;
  font-size: 0.95rem;
}

.nivell-desc {
  font-size: 0.72rem;
  color: var(--ink-faint);
  line-height: 1.3;
}

.nivell.actiu {
  background: var(--ink);
  color: var(--paper);
}

.nivell.actiu .nivell-desc {
  color: color-mix(in srgb, var(--paper) 70%, var(--ink));
}

.nivell.capdavanter {
  border-bottom-color: var(--vermell);
}
.nivell.amb-dades {
  border-bottom-color: var(--groc);
}
.nivell.en-marxa {
  border-bottom-color: var(--ink-soft);
}
.nivell.primera-passa {
  border-bottom-color: var(--ink);
}
.nivell.sense-dades {
  border-bottom-color: var(--rule-strong);
}

/* ---- Comarques ---- */

.comarques {
  margin: 2.5rem 0 0;
}

.comarques-cap {
  margin-bottom: 1rem;
}

.comarques :deep(.barres.llargues .barra-fila) {
  grid-template-columns: 1.5rem minmax(0, 12rem) minmax(0, 1fr) 4rem;
}

@media (max-width: 640px) {
  /* A 375 px el nom de la comarca no pot ocupar 16rem o la barra desapareix. */
  .comarques :deep(.barres.llargues .barra-fila) {
    grid-template-columns: 1.25rem minmax(0, 7.5rem) minmax(0, 1fr) 3rem;
  }
}

/* ---- Directori ---- */

.directori {
  margin: 2.5rem 0 0;
}

.directori-cap {
  margin-bottom: 0.5rem;
}

/* L'ordre també es pot triar des d'aquí quan la capçalera de columnes no hi
   cap (pantalla estreta). */
.ordena-camp {
  display: none;
}

/* ---- Registre ---- */

.capçalera-registre,
.fila {
  display: grid;
  grid-template-columns: 5.5rem minmax(0, 1fr) 10.5rem 6.5rem 5.5rem 5rem;
  align-items: baseline;
  gap: 0.9rem;
}

.capçalera-registre {
  padding: 0.6rem 0.5rem;
  font-size: 0.7rem;
  color: var(--ink-faint);
  border-bottom: var(--vora);
}

/* Cada encapçalament és un botó: el primer clic ordena i el segon inverteix.
   És un botó de veritat, així que Enter i Espai ja funcionen. */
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
  gap: 0.3rem;
  min-width: 0;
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

.orden:hover .fletxa {
  color: var(--ink);
}

.orden.actiu .fletxa {
  color: var(--vermell);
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
  padding: 0.55rem 0.5rem;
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
  font-size: 0.8rem;
  color: var(--ink-faint);
}

.nom {
  font-family: var(--display);
  font-size: 1.02rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.3;
}

.comarca {
  font-size: 0.85rem;
  color: var(--ink-soft);
}

.poblacio {
  text-align: right;
  font-size: 0.82rem;
  color: var(--ink-soft);
}

.documents,
.cobertura {
  text-align: right;
  font-size: 0.78rem;
  color: var(--ink-soft);
}

.nota {
  margin-top: 1.25rem;
  font-size: 0.85rem;
}

.enllac-dades {
  margin: 2.5rem 0 0;
  padding-top: 1rem;
  border-top: var(--vora);
  font-size: 0.85rem;
}

@media (max-width: 720px) {
  .nivells-llista {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .nivells-llista li {
    border-left: 0;
    border-top: 1px solid var(--ink);
  }

  .nivells-llista li:nth-child(-n + 2) {
    border-top: 0;
  }

  .nivells-llista li:nth-child(even) {
    border-left: 1px solid var(--ink);
  }

  /* Cinc nivells en dues columnes: l'últim ocupa la fila sencera. */
  .nivells-llista li:last-child {
    grid-column: span 2;
  }

  /* Encara més estret: el codi INE cedeix l'espai al nom. */
  .capçalera-registre > .cela:first-child,
  .fila > .codi {
    display: none;
  }

  .capçalera-registre,
  .fila {
    grid-template-columns: minmax(0, 1fr) 7rem 5.5rem 5rem 4.5rem;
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

  /* El codi torna a la fila: aquí el nom ocupa dues columnes i dues línies. */
  .fila > .codi {
    display: block;
    grid-area: 1 / 1;
  }

  .nom {
    grid-area: 1 / 2 / 2 / 4;
  }

  .comarca {
    grid-area: 2 / 2;
    font-size: 0.8rem;
  }

  .poblacio {
    display: block;
    grid-area: 2 / 3;
    font-size: 0.78rem;
  }

  /* La cobertura ja la diu la insígnia del nom, i els documents no hi caben. */
  .documents,
  .cobertura {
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
