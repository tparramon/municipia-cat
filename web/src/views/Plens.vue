<script setup>
// Els plens i les juntes de govern de qualsevol ajuntament, amb la mateixa
// forma. Cada ajuntament ho publica com vol (una taula, una llista per anys,
// una carpeta de PDF); el que es veu aquí surt de `plens.json`, que ja ho porta
// tot amb els mateixos camps.
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { compta, formataData, formataNombre, normalitza } from '@/lib/dades.js'
import {
  anyDePlens,
  esExtraordinaria,
  minimLegalPlens,
  normalitzaOrgan,
  NOMS_ORGAN,
  teActa,
  uneixSessions,
} from '@/lib/estat.js'
import { carregaJson, haFallat } from '@/lib/carrega.js'
import { deNom, nomMunicipi, tipografia } from '@/lib/noms.js'
import { arbreDe } from '@/lib/ooff.js'
import { titolNet } from '@/lib/titols.js'
import { actualitzaMetadades, metadadesRuta, ORIGEN } from '@/lib/seo.js'
import EnllacExtern from '@/components/EnllacExtern.vue'

const props = defineProps({
  ine: { type: String, required: true },
})

const PAS = 40
const MESOS = ['gener', 'febrer', 'març', 'abril', 'maig', 'juny', 'juliol', 'agost', 'setembre', 'octubre', 'novembre', 'desembre']
const INICIALS = ['G', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']

const municipi = ref(null)
const dades = ref(null)
// 'carregant', 'error', 'desconegut' o 'fet'.
const estat = ref('carregant')
const filtreAny = ref('')
const filtreOrgan = ref('')
const consulta = ref('')
const limit = ref(PAS)

const nom = computed(() => nomMunicipi(municipi.value?.nom, props.ine, { inici: true }))
const denom = computed(() => deNom(municipi.value?.nom, props.ine))

// ---- Càrrega ----

let peticio = 0

async function carrega() {
  const meva = ++peticio
  const { ine } = props
  const cami = `/text/${ine}/plens.json`
  estat.value = 'carregant'
  filtreAny.value = ''
  filtreOrgan.value = ''
  consulta.value = ''

  const [arbre, plens] = await Promise.all([arbreDe(ine), carregaJson(cami)])
  if (meva !== peticio) return
  municipi.value = arbre?.municipi ?? plens?.municipi ?? null
  dades.value = plens

  if (haFallat(cami)) estat.value = 'error'
  else estat.value = municipi.value ? 'fet' : 'desconegut'

  if (!municipi.value) {
    actualitzaMetadades(metadadesRuta({ name: 'no-trobada' }))
    return
  }
  const lloc = `${nom.value} (${tipografia(municipi.value.comarca)})`
  actualitzaMetadades({
    title: `Plens: ${lloc} · MunicipIA`,
    description: `Plens i òrgans de govern: ${lloc}. Dates, tipus de sessió, documents i mínim legal de plens.`,
    url: `${ORIGEN}/municipi/${ine}/plens`,
  })
}

watch(() => props.ine, carrega, { immediate: true })

// ---- Sessions ----

const organDe = (sessio) => sessio.organ_normalitzat ?? normalitzaOrgan(sessio.organ)
const nomOrgan = (organ) => NOMS_ORGAN[organ] ?? organ

const sessions = computed(() => uneixSessions(dades.value?.sessions))
const organs = computed(() => [...new Set(sessions.value.map(organDe))].sort())
const anys = computed(() =>
  [...new Set(sessions.value.map((s) => s.any).filter((a) => /^\d{4}$/.test(String(a ?? ''))))]
    .map(String)
    .sort()
    .reverse()
)

const resum = computed(() => {
  const n = sessions.value.length
  if (!n) return ''
  const documents = sessions.value.reduce((t, s) => t + (s.documents?.length ?? 0), 0)
  const ordres = sessions.value.filter((s) => s.ordre_del_dia).length
  const periode = anys.value.length
    ? anys.value.length > 1
      ? ` entre el ${anys.value.at(-1)} i el ${anys.value[0]}`
      : ` del ${anys.value[0]}`
    : ''
  const amb = [documents ? compta(documents, 'document', 'documents') : 'cap document']
  if (ordres) amb.push(`l’ordre del dia ${ordres === 1 ? 'd’una' : `de ${formataNombre(ordres)}`}`)
  return `${compta(n, 'sessió', 'sessions')}${periode}, amb ${amb.join(' i ')}.`
})

const visibles = computed(() => {
  const agulla = normalitza(consulta.value)
  return sessions.value.filter((s) => {
    if (filtreAny.value && String(s.any) !== filtreAny.value) return false
    if (filtreOrgan.value && organDe(s) !== filtreOrgan.value) return false
    if (!agulla) return true
    return normalitza(
      [s.numero, s.lloc, s.tipus, s.ordre_del_dia, ...(s.documents ?? []).map((d) => d.titol)].join(' ')
    ).includes(agulla)
  })
})

const hiHaFiltres = computed(() => Boolean(filtreAny.value || filtreOrgan.value || consulta.value.trim()))

// Per anys, perquè es pugui seguir la sèrie.
const perAny = computed(() => {
  const grups = new Map()
  for (const sessio of visibles.value) {
    const any = sessio.any ? String(sessio.any) : 'Sense data'
    if (!grups.has(any)) grups.set(any, { any, total: 0, sessions: [] })
    grups.get(any).total += 1
  }
  for (const sessio of visibles.value.slice(0, limit.value)) {
    grups.get(sessio.any ? String(sessio.any) : 'Sense data').sessions.push(sessio)
  }
  return [...grups.values()].filter((g) => g.sessions.length)
})

watch([filtreAny, filtreOrgan, consulta], () => {
  limit.value = PAS
})

function netejaFiltres() {
  filtreAny.value = ''
  filtreOrgan.value = ''
  consulta.value = ''
}

function titolSessio(sessio) {
  const organ = organDe(sessio)
  const base = organ === 'altre' ? tipografia(sessio.organ || 'Sessió') : nomOrgan(organ)
  const tipus = String(sessio.tipus ?? '').toLowerCase()
  if (!/^(ordin|extraord|urgent|constitu)/.test(tipus)) return base
  // «Ple» és masculí; la junta i la comissió, femenines, com ve a les dades.
  const masculi = { ordinària: 'ordinari', extraordinària: 'extraordinari', constitutiva: 'constitutiu' }
  return `${base} ${organ === 'ple' ? tipus.replace(/\p{L}+/gu, (p) => masculi[p] ?? p) : tipus}`
}

// Hi ha ajuntaments que pengen dos o tres fitxers amb el mateix nom.
function documentsDe(sessio) {
  const vistos = new Map()
  return (sessio.documents ?? []).map((d) => {
    const titol = titolNet(d.titol, { url: d.url })
    const n = (vistos.get(titol) ?? 0) + 1
    vistos.set(titol, n)
    return { ...d, titol: n > 1 ? `${titol} (${n})` : titol }
  })
}

function detallSessio(sessio) {
  return [
    sessio.numero && `núm. ${sessio.numero}`,
    sessio.hora && `${sessio.hora} h`,
    sessio.lloc && tipografia(sessio.lloc),
    !teActa(sessio) && 'només convocatòria',
  ]
    .filter(Boolean)
    .join(', ')
}

// ---- El calendari ----
//
// Només hi compten els plens amb acta: l'índex també porta convocatòries, que
// són sessions convocades i no pas celebrades.

const minim = computed(() => minimLegalPlens(municipi.value?.poblacio))
const anyTancat = anyDePlens()

const plensAmbActa = computed(() =>
  sessions.value.filter((s) => organDe(s) === 'ple' && teActa(s) && /^\d{4}-\d{2}-\d{2}$/.test(String(s.data ?? '')))
)

const ultimPle = computed(() => plensAmbActa.value.map((s) => s.data).sort().at(-1) ?? null)

const calendari = computed(() => {
  const files = new Map()
  for (const s of plensAmbActa.value) {
    const any = s.data.slice(0, 4)
    if (!files.has(any)) {
      files.set(any, { any, ordinaris: 0, extraordinaris: 0, mesos: MESOS.map(() => ({ o: 0, e: 0 })) })
    }
    const fila = files.get(any)
    const extra = esExtraordinaria(s)
    fila.mesos[Number(s.data.slice(5, 7)) - 1][extra ? 'e' : 'o'] += 1
    fila[extra ? 'extraordinaris' : 'ordinaris'] += 1
  }
  return [...files.values()]
    .sort((a, b) => b.any.localeCompare(a.any))
    .map((f) => ({ ...f, falten: Number(f.any) <= anyTancat && f.ordinaris < minim.value }))
})

const algunAnyCurt = computed(() => calendari.value.some((f) => f.falten))

function diuMes({ o, e }) {
  const parts = []
  if (o) parts.push(compta(o, 'ordinari', 'ordinaris'))
  if (e) parts.push(compta(e, 'extraordinari', 'extraordinaris'))
  return parts.join(' i ') || 'cap ple'
}

function punts({ o, e }) {
  return [...Array(o).fill('ordinari'), ...Array(e).fill('extraordinari')]
}

function triaAny(any) {
  filtreAny.value = filtreAny.value === any ? '' : any
}
</script>

<template>
  <div class="marc">
    <header class="cap-pagina">
      <nav v-if="municipi" aria-label="On ets">
        <ol class="engrunes">
          <li><RouterLink to="/">Municipis</RouterLink></li>
          <li><RouterLink :to="`/municipi/${ine}`">{{ nom }}</RouterLink></li>
        </ol>
      </nav>
      <h1 class="titular">{{ municipi ? `Plens ${denom}` : 'Plens' }}</h1>
      <p v-if="resum" class="entradeta">
        {{ resum }}
        <template v-if="ultimPle">L’últim ple amb acta és del {{ formataData(ultimPle) }}.</template>
      </p>
    </header>

    <p v-if="estat === 'carregant'" class="buit" role="status">Carregant les sessions…</p>

    <div v-else-if="estat === 'error'" class="buit" role="alert">
      <p>No s’han pogut carregar les sessions.</p>
      <button type="button" class="boto" @click="carrega">Torna-ho a provar</button>
    </div>

    <div v-else-if="estat === 'desconegut'" class="buit">
      <p>No tenim cap municipi amb el codi {{ ine }}.</p>
      <RouterLink class="boto" to="/">Consulta tots els municipis</RouterLink>
    </div>

    <div v-else-if="!sessions.length" class="buit panell">
      <p>
        Encara no tenim cap ple d’aquest municipi. Pot ser que el portal no els publiqui o que no els hàgim pogut
        llegir.
      </p>
      <RouterLink class="boto" :to="`/municipi/${ine}`">Torna a la fitxa {{ denom }}</RouterLink>
    </div>

    <template v-else>
      <section v-if="calendari.length" class="bloc" aria-labelledby="calendari-titol">
        <div class="bloc-cap">
          <h2 id="calendari-titol" class="subtitular">Calendari dels plens</h2>
          <p class="nota">
            La llei demana un mínim de {{ minim }} plens ordinaris l’any a un municipi
            {{ municipi.poblacio ? `de ${formataNombre(municipi.poblacio)} habitants` : 'd’aquesta mida' }}.
            <template v-if="algunAnyCurt">En vermell, els anys en què no n’hem trobat prou de publicats.</template>
          </p>
        </div>

        <div class="panell taula-marc">
          <table class="calendari">
            <caption class="sr-only">Plens amb acta publicada, per any i mes</caption>
            <thead>
              <tr>
                <th scope="col"><span class="sr-only">Any</span></th>
                <th v-for="(mes, i) in MESOS" :key="mes" scope="col">
                  <abbr :title="mes"><span aria-hidden="true">{{ INICIALS[i] }}</span><span class="sr-only">{{ mes }}</span></abbr>
                </th>
                <th scope="col" class="dreta">Ordinaris</th>
                <th scope="col" class="dreta extra">Extraordinaris</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="fila in calendari" :key="fila.any" :class="{ triat: filtreAny === fila.any }">
                <th scope="row">
                  <button
                    type="button"
                    class="boto-text"
                    :aria-pressed="filtreAny === fila.any"
                    :title="`Filtra les sessions del ${fila.any}`"
                    @click="triaAny(fila.any)"
                  >
                    {{ fila.any }}
                  </button>
                </th>
                <td v-for="(mes, i) in fila.mesos" :key="i" :title="`${MESOS[i]} del ${fila.any}: ${diuMes(mes)}`">
                  <span class="punts" aria-hidden="true">
                    <i v-for="(tipus, n) in punts(mes)" :key="n" class="punt" :class="tipus"></i>
                  </span>
                  <span class="sr-only">{{ diuMes(mes) }}</span>
                </td>
                <td class="dreta" :class="{ curt: fila.falten }">{{ fila.ordinaris }}</td>
                <td class="dreta extra">{{ fila.extraordinaris }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="llegenda">
          <span><i class="punt ordinari" aria-hidden="true"></i> Ordinari</span>
          <span><i class="punt extraordinari" aria-hidden="true"></i> Extraordinari o urgent</span>
        </p>
      </section>

      <section class="bloc" aria-labelledby="sessions-titol">
        <div class="bloc-cap">
          <h2 id="sessions-titol" class="subtitular">Sessions i documents</h2>
        </div>

        <div class="eines">
          <label class="camp creix">
            <span class="etiqueta">Cerca a les sessions</span>
            <input v-model="consulta" class="entrada" type="search" placeholder="Número, lloc, ordre del dia…" />
          </label>
          <label class="camp">
            <span class="etiqueta">Any</span>
            <select v-model="filtreAny" class="entrada">
              <option value="">Tots els anys</option>
              <option v-for="any in anys" :key="any" :value="any">{{ any }}</option>
            </select>
          </label>
          <label v-if="organs.length > 1" class="camp">
            <span class="etiqueta">Òrgan</span>
            <select v-model="filtreOrgan" class="entrada">
              <option value="">Tots els òrgans</option>
              <option v-for="organ in organs" :key="organ" :value="organ">{{ nomOrgan(organ) }}</option>
            </select>
          </label>
          <p class="recompte" role="status">
            <template v-if="hiHaFiltres">
              {{ formataNombre(visibles.length) }} de {{ compta(sessions.length, 'sessió', 'sessions') }}
            </template>
            <template v-else>{{ compta(sessions.length, 'sessió', 'sessions') }}</template>
          </p>
        </div>

        <div v-if="!visibles.length" class="buit panell">
          <p>Cap sessió no compleix aquests filtres.</p>
          <button type="button" class="boto" @click="netejaFiltres">Treu els filtres</button>
        </div>

        <section v-for="grup in perAny" :key="grup.any" class="any" :aria-label="`Sessions: ${grup.any}`">
          <h3 class="any-titol">
            {{ grup.any }} <span class="recompte">{{ compta(grup.total, 'sessió', 'sessions') }}</span>
          </h3>
          <ul class="files panell">
            <li v-for="sessio in grup.sessions" :key="sessio.id" class="sessio">
              <p class="sessio-data">{{ sessio.data ? formataData(sessio.data) : 'Sense data' }}</p>
              <div class="sessio-cos">
                <p class="sessio-titol">{{ titolSessio(sessio) }}</p>
                <p v-if="detallSessio(sessio)" class="document-meta">{{ detallSessio(sessio) }}</p>
                <ul v-if="sessio.documents?.length" class="sessio-documents">
                  <li v-for="fitxer in documentsDe(sessio)" :key="fitxer.url">
                    <RouterLink v-if="fitxer.id" :to="`/municipi/${ine}/document/${encodeURIComponent(fitxer.id)}`">
                      {{ fitxer.titol }}
                    </RouterLink>
                    <EnllacExtern v-else :href="fitxer.url">{{ fitxer.titol }}</EnllacExtern>
                  </li>
                </ul>
                <details v-if="sessio.ordre_del_dia" class="ordre">
                  <summary>Ordre del dia</summary>
                  <p v-for="(linia, i) in sessio.ordre_del_dia.split('\n').filter((l) => l.trim())" :key="i">
                    {{ tipografia(linia) }}
                  </p>
                </details>
              </div>
            </li>
          </ul>
        </section>

        <p v-if="visibles.length > limit" class="mes">
          <button type="button" class="boto" @click="limit += PAS * 2">
            Mostra més sessions ({{ formataNombre(visibles.length - limit) }})
          </button>
        </p>

        <p class="nota peu-bloc">
          Cada ajuntament publica els plens a la seva manera. Aquí tots tenen els mateixos camps, amb l’enllaç al
          document original.
        </p>
      </section>
    </template>
  </div>
</template>

<style scoped>
.calendari {
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
  font-size: var(--t-s);
}

.calendari th,
.calendari td {
  height: 2.25rem;
  padding: var(--e-1);
  font-weight: 400;
  text-align: center;
  border-left: var(--vora);
}

.calendari thead th {
  font-size: var(--t-xs);
  color: var(--ink-soft);
  border-bottom: var(--vora-forta);
}

.calendari abbr {
  text-decoration: none;
}

.calendari tbody tr + tr > * {
  border-top: var(--vora);
}

.calendari :is(th, td):first-child {
  width: 4.5rem;
  padding-left: var(--e-5);
  text-align: left;
  border-left: 0;
}

.calendari .dreta {
  width: 7.5rem;
  padding-right: var(--e-5);
  text-align: right;
}

.calendari tbody .dreta {
  font-weight: 600;
}

.calendari tbody .extra {
  font-weight: 400;
  color: var(--ink-soft);
}

.calendari .triat {
  background: var(--tria);
}

.calendari .curt {
  color: var(--vermell);
}

.punts {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 3px;
}

.punt {
  display: inline-block;
  width: 0.625rem;
  height: 0.625rem;
  border: 1px solid var(--ink);
  border-radius: 50%;
}

.punt.ordinari {
  background: var(--ink);
}

.punt.extraordinari {
  background: var(--groc);
}

.llegenda {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-1) var(--e-5);
  margin-top: var(--e-3);
  font-size: var(--t-s);
  color: var(--ink-soft);
}

.llegenda .punt {
  margin-right: var(--e-1);
}

.any + .any {
  margin-top: var(--e-6);
}

.any-titol {
  margin-bottom: var(--e-2);
  font-size: var(--t-l);
}

.any-titol .recompte {
  margin-left: var(--e-1);
  font-weight: 400;
  letter-spacing: 0;
}

.sessio {
  display: grid;
  grid-template-columns: 11rem minmax(0, 1fr);
  gap: var(--e-1) var(--e-5);
  padding: var(--e-3) var(--e-5);
}

.sessio-data {
  font-size: var(--t-s);
  line-height: 1.7;
  color: var(--ink-soft);
}

/* Les adreces llargues de les convocatòries (canals de vídeo, seus) no han
   de sortir de la fitxa ni tallar el text. */
.sessio-cos {
  min-width: 0;
  overflow-wrap: anywhere;
}

.sessio-titol {
  font-weight: 600;
}

.sessio-documents {
  padding: 0;
  list-style: none;
}

.sessio-documents li {
  margin-top: var(--e-1);
  font-size: var(--t-s);
  overflow-wrap: anywhere;
}

.ordre {
  margin-top: var(--e-2);
  font-size: var(--t-s);
}

.ordre p {
  max-width: var(--mesura);
  margin-top: var(--e-2);
  color: var(--ink-soft);
}

.mes {
  margin-top: var(--e-5);
  text-align: center;
}

@media (max-width: 640px) {
  .calendari :is(th, td) {
    padding: 2px 0;
  }

  .calendari :is(th, td):first-child {
    width: 3.25rem;
    padding-left: var(--e-3);
  }

  .calendari .dreta {
    width: 4.25rem;
    padding-right: var(--e-3);
  }

  .calendari .extra {
    display: none;
  }

  .punts {
    gap: 2px;
  }

  .punt {
    width: 0.5rem;
    height: 0.5rem;
  }

  .sessio {
    grid-template-columns: minmax(0, 1fr);
    padding-inline: var(--e-4);
  }
}
</style>
