<script setup>
// La portada: cercar dins dels documents, trobar un municipi i veure què hi ha
// de nou. Tot el que s'hi pinta són actius estàtics que arriben després del
// primer pintat (issue #69).
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { carregaJson } from '@/lib/carrega.js'
import { carregaResumsCurt } from '@/lib/resums.js'
import { carregaXifres } from '@/lib/estadistiques.js'
import { cercaMunicipis, compta, formataDataCurta, formataNombre, percentatge } from '@/lib/dades.js'
import { resumPerComarca } from '@/lib/comarques.js'
import { oblidaVisitats, visitats } from '@/lib/memoria.js'
import { nomMunicipi, tipografia } from '@/lib/noms.js'
import { comptaDocuments } from '@/lib/seccions.js'
import { nomTipus } from '@/lib/tipus.js'
import { titolNet } from '@/lib/titols.js'
import EnllacExtern from '@/components/EnllacExtern.vue'
import Mapa from '@/components/Mapa.vue'

const PAS = 30
const CERQUES = ['acta de ple', 'pressupost', 'pla d’igualtat']
const COLUMNES = [
  { clau: 'nom', nom: 'Municipi' },
  { clau: 'comarca', nom: 'Comarca' },
  { clau: 'poblacio', nom: 'Població', numero: true },
  { clau: 'documents', nom: 'Documents', numero: true },
]
const COLLATOR = new Intl.Collator('ca')

const route = useRoute()
const router = useRouter()

const resums = ref(null)
const xifres = ref(null)
const novetats = ref(null)
const carregant = ref(true)

const municipis = computed(() =>
  Object.entries(resums.value ?? {})
    .map(([ine, r]) => ({ ...r, ine, titol: nomMunicipi(r.nom, ine, { inici: true }) }))
    .sort((a, b) => COLLATOR.compare(a.nom, b.nom))
)
const total = computed(() => xifres.value?.municipis ?? 947)

async function carrega() {
  carregant.value = true
  const [r, x, n] = await Promise.all([
    carregaResumsCurt(),
    carregaXifres(),
    carregaJson('/dades/novetats-catalunya.json'),
  ])
  resums.value = r
  xifres.value = x?.xifres ?? null
  novetats.value = n
  carregant.value = false
  const perIne = new Map(municipis.value.map((m) => [m.ine, m]))
  recents.value = visitats()
    .map((v) => perIne.get(String(v.ine)))
    .filter(Boolean)
    .slice(0, 5)
}
onMounted(carrega)

// ---- El cercador ----

const consulta = ref('')

function cerca() {
  const q = consulta.value.trim()
  router.push({ path: '/cerca', query: q ? { q } : {} })
}

// Qui escriu el nom d'un poble el que vol és la seva fitxa, no els documents
// que l'esmenten.
const fitxes = computed(() => {
  const q = consulta.value.trim()
  if (q.length < 2) return []
  const trobats = cercaMunicipis(
    municipis.value.map((m) => ({ ...m, comarca: '', provincia: '' })),
    { consulta: q }
  )
  const inici = q.toLowerCase()
  return trobats
    .sort((a, b) => b.nom.toLowerCase().startsWith(inici) - a.nom.toLowerCase().startsWith(inici))
    .slice(0, 4)
})

// ---- El directori ----
//
// El filtre per comarca i l'ordre són a l'adreça (`?comarca=Osona`,
// `?ordre=poblacio-desc`): la fitxa hi enllaça i es poden compartir.

const filtre = ref('')
const limit = ref(PAS)

function deConsulta(clau) {
  const valor = route.query[clau]
  return String((Array.isArray(valor) ? valor[0] : valor) ?? '')
}

const comarca = computed({
  get: () => deConsulta('comarca'),
  set: (valor) => posa({ comarca: valor || undefined }),
})

const ordre = computed(() => {
  const trobat = /^(nom|comarca|poblacio|documents)(-desc)?$/.exec(deConsulta('ordre'))
  return trobat ? { clau: trobat[1], desc: Boolean(trobat[2]) } : { clau: 'nom', desc: false }
})
const valorOrdre = computed(() => `${ordre.value.clau}${ordre.value.desc ? '-desc' : ''}`)

function posa(canvis) {
  router.replace({ query: { ...route.query, ...canvis } }).catch(() => {})
}

// La primera vegada, els números van del més gran al més petit.
function ordena(col) {
  const desc = ordre.value.clau === col.clau ? !ordre.value.desc : Boolean(col.numero)
  posaOrdre(`${col.clau}${desc ? '-desc' : ''}`)
}

function posaOrdre(valor) {
  posa({ ordre: valor === 'nom' ? undefined : valor })
}

function ariaSort(col) {
  if (ordre.value.clau !== col.clau) return 'none'
  return ordre.value.desc ? 'descending' : 'ascending'
}

const comarques = computed(() =>
  [...new Set(municipis.value.map((m) => m.comarca).filter(Boolean))].sort(COLLATOR.compare)
)

const files = computed(() => {
  const { clau, desc } = ordre.value
  const factor = desc ? -1 : 1
  const text = clau === 'nom' || clau === 'comarca'
  return cercaMunicipis(municipis.value, { consulta: filtre.value, comarca: comarca.value }).sort(
    (a, b) =>
      factor * (text ? COLLATOR.compare(a[clau], b[clau]) : (a[clau] ?? 0) - (b[clau] ?? 0)) ||
      COLLATOR.compare(a.nom, b.nom)
  )
})
const mostrades = computed(() => files.value.slice(0, limit.value))

watch([filtre, comarca, ordre], () => {
  limit.value = PAS
})

const resumComarca = computed(() => {
  if (!comarca.value) return ''
  const c = resumPerComarca(
    municipis.value.filter((m) => m.comarca === comarca.value),
    resums.value
  )[0]
  if (!c) return ''
  return `${tipografia(c.comarca)}: ${comptaDocuments(c.documents)}. De mitjana, els portals tenen contingut al ${percentatge(c.cob)} de les seccions.`
})

function neteja() {
  filtre.value = ''
  comarca.value = ''
}

function atzar() {
  const triat = municipis.value[Math.floor(Math.random() * municipis.value.length)]
  if (triat) router.push(`/municipi/${triat.ine}`)
}

// ---- El lateral ----

const recents = ref([])

function oblida() {
  oblidaVisitats()
  recents.value = []
}

const setmana = computed(() => {
  const s = novetats.value?.setmana
  if (!s?.documents) return ''
  return `${compta(s.documents, 'document nou', 'documents nous')} a ${compta(s.municipis, 'municipi', 'municipis')} des del ${formataDataCurta(s.desde)}.`
})

const nous = computed(() =>
  (novetats.value?.novetats ?? []).slice(0, 8).map((n) => {
    const interna = ['extret', 'publicada'].includes(n.estat) && n.id
    return {
      clau: `${n.ine}-${n.id}`,
      ine: n.ine,
      titol: titolNet(n.titol, { url: n.url, alternatiu: nomTipus(n.tipus) }),
      municipi: nomMunicipi(n.nom, n.ine, { inici: true }),
      data: formataDataCurta(n.data),
      to: interna ? `/municipi/${n.ine}/document/${encodeURIComponent(n.id)}` : null,
      url: interna ? null : n.url,
    }
  })
)
</script>

<template>
  <div class="marc">
    <section class="heroi">
      <div>
        <h1 class="titular">Cerca en tot el que publiquen els {{ formataNombre(total) }} ajuntaments de Catalunya</h1>
        <p class="entradeta">
          Plens, pressupostos, ordenances i urbanisme, en text. Cada document
          enllaça amb la font oficial.
        </p>

        <form class="cercador" role="search" @submit.prevent="cerca">
          <label class="sr-only" for="q-portada">Cerca als documents de tots els ajuntaments</label>
          <input
            id="q-portada"
            v-model="consulta"
            class="entrada"
            type="search"
            name="q"
            autocomplete="off"
            enterkeyhint="search"
            placeholder="Paraula, nom o municipi"
          />
          <button type="submit" class="boto fort">Cerca</button>
        </form>

        <p class="suggeriments" aria-live="polite">
          <template v-if="fitxes.length">
            Obre la fitxa:
            <template v-for="(m, i) in fitxes" :key="m.ine"
              ><template v-if="i">, </template
              ><RouterLink :to="`/municipi/${m.ine}`">{{ m.titol }}</RouterLink></template
            >
          </template>
          <template v-else>
            Prova
            <template v-for="(f, i) in CERQUES" :key="f"
              ><template v-if="i">{{ i === CERQUES.length - 1 ? ' o ' : ', ' }}</template
              ><RouterLink :to="{ path: '/cerca', query: { q: f } }">{{ f }}</RouterLink></template
            >.
          </template>
        </p>

        <dl class="abast">
          <div>
            <dt>documents amb text</dt>
            <dd>{{ formataNombre(xifres?.documents) }}</dd>
          </div>
          <div>
            <dt>pàgines llegides</dt>
            <dd>{{ formataNombre(xifres?.pagines) }}</dd>
          </div>
        </dl>
      </div>

      <Mapa class="heroi-mapa" :municipis="municipis" :comarca="comarca" />
    </section>

    <div class="cos">
      <section id="directori" aria-labelledby="directori-titol">
        <div class="bloc-cap">
          <h2 id="directori-titol" class="subtitular">Tria un municipi</h2>
          <p class="nota">
            Obre’n la fitxa per veure què publica l’ajuntament, secció per secció,
            o <button type="button" class="boto-text" @click="atzar">obre’n una a l’atzar</button>.
          </p>
        </div>

        <div class="eines">
          <label class="camp creix">
            <span class="etiqueta">Nom o codi INE</span>
            <input v-model="filtre" class="entrada" type="search" name="consulta" autocomplete="off" />
          </label>
          <label class="camp">
            <span class="etiqueta">Comarca</span>
            <select v-model="comarca" class="entrada">
              <option value="">Totes les comarques</option>
              <option v-for="nom in comarques" :key="nom" :value="nom">{{ tipografia(nom) }}</option>
            </select>
          </label>
          <label class="camp ordre-mobil">
            <span class="etiqueta">Ordre</span>
            <select class="entrada" :value="valorOrdre" @change="posaOrdre($event.target.value)">
              <option value="nom">Municipi (A–Z)</option>
              <option value="nom-desc">Municipi (Z–A)</option>
              <option value="comarca">Comarca (A–Z)</option>
              <option value="poblacio-desc">Més població</option>
              <option value="poblacio">Menys població</option>
              <option value="documents-desc">Més documents</option>
              <option value="documents">Menys documents</option>
            </select>
          </label>
        </div>

        <p v-if="resumComarca" class="nota resum-comarca">{{ resumComarca }}</p>

        <p v-if="carregant" class="panell buit" role="status">Carregant els municipis…</p>
        <div v-else-if="!municipis.length" class="panell buit">
          <p>No s’ha pogut carregar la llista de municipis.</p>
          <button type="button" class="boto" @click="carrega">Torna-ho a provar</button>
        </div>
        <div v-else-if="!files.length" class="panell buit">
          <p>Cap municipi coincideix amb els filtres.</p>
          <button type="button" class="boto" @click="neteja">Treu els filtres</button>
        </div>
        <template v-else>
          <div class="panell">
            <table class="taula-dades taula-municipis">
              <thead>
                <tr>
                  <th
                    v-for="c in COLUMNES"
                    :key="c.clau"
                    scope="col"
                    :class="[c.clau, { dreta: c.numero }]"
                    :aria-sort="ariaSort(c)"
                  >
                    <button type="button" class="ordena" @click="ordena(c)">{{ c.nom }}</button>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="m in mostrades" :key="m.ine">
                  <th scope="row">
                    <RouterLink :to="`/municipi/${m.ine}`">{{ m.titol }}</RouterLink>
                    <span class="comarca-mobil">{{ tipografia(m.comarca) }}</span>
                  </th>
                  <td class="comarca">{{ tipografia(m.comarca) }}</td>
                  <td class="poblacio dreta">{{ formataNombre(m.poblacio) }}</td>
                  <td class="dreta">{{ formataNombre(m.documents) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="accions mes">
            <template v-if="files.length > limit">
              <button type="button" class="boto" @click="limit += PAS * 2">Mostra més municipis</button>
              <span class="recompte">{{ limit }} de {{ formataNombre(files.length) }}</span>
            </template>
            <span v-else class="recompte" role="status">{{ compta(files.length, 'municipi', 'municipis') }}</span>
          </p>
        </template>
      </section>

      <aside class="lateral">
        <section v-if="recents.length" aria-labelledby="recents-titol">
          <h2 id="recents-titol" class="subtitular">Visitats fa poc</h2>
          <ul class="recents">
            <li v-for="m in recents" :key="m.ine">
              <RouterLink :to="`/municipi/${m.ine}`">{{ m.titol }}</RouterLink>
              <span class="recent-meta">{{ comptaDocuments(m.documents) }}</span>
            </li>
          </ul>
          <p class="nota peu-bloc">
            <button type="button" class="boto-text" @click="oblida">Esborra aquesta llista</button>
          </p>
        </section>

        <section v-if="nous.length" aria-labelledby="setmana-titol">
          <h2 id="setmana-titol" class="subtitular">Publicat aquesta setmana</h2>
          <p v-if="setmana" class="nota">{{ setmana }}</p>
          <ol class="recents">
            <li v-for="n in nous" :key="n.clau">
              <RouterLink v-if="n.to" class="titol-nou" :to="n.to">{{ n.titol }}</RouterLink>
              <EnllacExtern v-else-if="n.url" class="titol-nou" :href="n.url">{{ n.titol }}</EnllacExtern>
              <span v-else>{{ n.titol }}</span>
              <span class="recent-meta">
                <RouterLink :to="`/municipi/${n.ine}`">{{ n.municipi }}</RouterLink
                >, {{ n.data }}
              </span>
            </li>
          </ol>
        </section>
      </aside>
    </div>

    <nav class="bloc" aria-labelledby="mes-titol">
      <h2 id="mes-titol" class="subtitular bloc-cap">Més maneres de fer servir les dades</h2>
      <ul class="xifres vies">
        <li>
          <RouterLink to="/ordenances-fiscals">
            <span class="via-titol">Compara ordenances fiscals</span>
            <span class="via-text">Quines ordenances d’impostos, taxes i preus públics té cada municipi.</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/dades">
            <span class="via-titol">Consulta l’estat de les dades</span>
            <span class="via-text">Què publica cada ajuntament, què falta i què n’hem pogut llegir.</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/agents">
            <span class="via-titol">Connecta-hi una IA</span>
            <span class="via-text">Els mateixos documents en text pla, amb la font a cada entrada.</span>
          </RouterLink>
        </li>
      </ul>
    </nav>
  </div>
</template>

<style scoped>
.heroi {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 29rem);
  gap: var(--e-6) var(--e-8);
  align-items: center;
  padding: var(--e-7) 0 var(--e-6);
}

.heroi .titular {
  max-width: 20ch;
  font-size: var(--t-hero);
  letter-spacing: -0.035em;
  line-height: 1.05;
}

.heroi .entradeta {
  max-width: 48ch;
}

.cercador {
  display: flex;
  gap: var(--e-2);
  max-width: 40rem;
  margin-top: var(--e-6);
}

.cercador .entrada,
.cercador .boto {
  min-height: 3.25rem;
  font-size: var(--t-m);
}

.cercador .entrada {
  padding-inline: var(--e-4);
  border-color: var(--ink);
}

.cercador .boto {
  padding-inline: var(--e-6);
}

.suggeriments {
  margin-top: var(--e-3);
  font-size: var(--t-s);
  color: var(--ink-soft);
}

.abast {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-4) var(--e-7);
  margin-top: var(--e-7);
}

.abast div {
  display: flex;
  flex-direction: column-reverse;
}

.abast dd {
  font-size: var(--t-2xl);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.abast dt {
  font-size: var(--t-s);
  color: var(--ink-soft);
}

.resum-comarca {
  max-width: none;
  margin-bottom: var(--e-3);
}

.ordre-mobil,
.comarca-mobil {
  display: none;
}

.taula-municipis {
  overflow: hidden;
}

/* Tota la fila porta a la fitxa. */
.taula-municipis tbody tr {
  position: relative;
}

.taula-municipis tbody tr:hover {
  background: var(--tria);
}

.taula-municipis tbody a {
  text-decoration: none;
}

.taula-municipis tbody a::after {
  content: "";
  position: absolute;
  inset: 0;
}

.taula-municipis tbody a:focus-visible {
  outline: 0;
}

.taula-municipis tbody a:focus-visible::after {
  outline: 2px solid var(--ink);
  outline-offset: -2px;
}

.taula-municipis td {
  color: var(--ink-soft);
}

.mes {
  margin-top: var(--e-4);
}

.titol-nou {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}

.recents + .peu-bloc {
  margin-top: 0;
}

.vies {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.vies li {
  padding: 0;
}

.vies a {
  flex: 1;
  padding: var(--e-5);
  text-decoration: none;
}

.vies a:hover {
  background: var(--tria);
}

.vies a:focus-visible {
  outline-offset: -2px;
}

.via-titol,
.via-text {
  display: block;
}

.via-titol {
  font-size: var(--t-l);
  font-weight: 600;
}

.via-text {
  margin-top: var(--e-1);
  font-size: var(--t-s);
  color: var(--ink-soft);
}

@media (max-width: 960px) {
  .heroi {
    grid-template-columns: minmax(0, 1fr);
    padding-top: var(--e-6);
  }

  .heroi-mapa {
    max-width: 26rem;
    margin-inline: auto;
    width: 100%;
  }
}

@media (max-width: 720px) {
  .vies {
    grid-template-columns: minmax(0, 1fr);
  }

  .ordre-mobil {
    display: flex;
  }

  .eines > .camp {
    flex: 1 1 100%;
  }

  .eines > .creix {
    flex-basis: 100%;
  }

  .eines select.entrada {
    min-width: 0;
  }

  .taula-municipis .comarca,
  .taula-municipis .poblacio {
    display: none;
  }

  .comarca-mobil {
    display: block;
    font-size: var(--t-xs);
    font-weight: 400;
    color: var(--ink-faint);
  }

  .cercador .boto {
    padding-inline: var(--e-4);
  }

  .abast {
    margin-top: var(--e-5);
  }
}
</style>
