<script setup>
// Quines ordenances fiscals té cada municipi. Són 37 ordenances: totes de cop
// no es poden llegir en cap pantalla, i es miren per grups.
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { carregaJson } from '@/lib/carrega.js'
import { compta, formataNombre, normalitza } from '@/lib/dades.js'
import { nomMunicipi, tipografia } from '@/lib/noms.js'

const SECCIO = 'accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-fiscals'
const PAS = 50

const GRUPS = [
  { id: 'impostos', nom: 'Impostos i normes generals', families: ['impostos', 'contribucions', 'general'] },
  { id: 'via-publica', nom: 'Via pública', families: ['via-publica'] },
  { id: 'territori', nom: 'Residus, aigua i activitats', families: ['residus-i-aigua', 'activitats-i-territori'] },
  { id: 'persones', nom: 'Serveis a les persones', families: ['serveis-a-les-persones'] },
  { id: 'altres', nom: 'Altres serveis', families: ['serveis-generals'] },
]

// Els noms oficials no caben en una columna.
const CURTS = {
  IBI: 'Béns immobles (IBI)',
  IAE: 'Activitats (IAE)',
  IVTM: 'Vehicles (IVTM)',
  ICIO: 'Obres (ICIO)',
  IIVTNU: 'Plusvàlua (IIVTNU)',
  IEET: 'Recàrrec turístic',
  CE: 'Contribucions especials',
  OGGIR: 'Gestió i recaptació',
  'TX-RESIDUS': 'Residus',
  'TX-CLAVEGUERAM': 'Clavegueram',
  'TX-AIGUA': 'Aigua',
  'TX-CEMENTIRI': 'Cementiri',
  'TX-DOCUMENTS': 'Expedició de documents',
  'TX-URBANISME': 'Llicències d’obres',
  'TX-ACTIVITATS': 'Llicències d’activitats',
  'TX-GUALS': 'Guals',
  'TX-TAULES': 'Terrasses',
  'TX-OVP-MATERIALS': 'Runes i bastides',
  'TX-PARADES': 'Parades i mercat',
  'TX-SUBMINISTRAMENTS': 'Empreses de serveis',
  'TX-RASES': 'Rases',
  'TX-GRUA': 'Grua',
  'TX-PUBLICITAT': 'Rètols i publicitat',
  'TX-ESTACIONAMENT': 'Zona blava',
  'TX-ESCOLA-BRESSOL': 'Escola bressol (taxa)',
  'TX-ESPORTS': 'Esports (taxa)',
  'TX-ENSENYAMENT': 'Escola de música i casals',
  'TX-AUTOTAXI': 'Taxi',
  'TX-ANIMALS': 'Animals',
  'TX-CASAMENTS': 'Casaments',
  'TX-EQUIPAMENTS': 'Ús d’equipaments (taxa)',
  'TX-SERVEIS-SOCIALS': 'Serveis socials',
  'TX-ESPECTACLES': 'Espectacles i transports',
  'PP-ESCOLA-BRESSOL': 'Escola bressol (preu públic)',
  'PP-ESPORTS': 'Esports (preu públic)',
  'PP-ACTIVITATS': 'Cultura (preu públic)',
  'PP-EQUIPAMENTS': 'Lloguer d’espais (preu públic)',
}

const route = useRoute()
const router = useRouter()
const deConsulta = (clau) => String([route.query[clau]].flat()[0] ?? '')

const estat = ref('carregant')
const files = ref([])
const ordenances = ref([])
const cerca = ref('')
const comarca = ref(deConsulta('comarca'))
const codi = ref(deConsulta('ordenanca'))
const grup = ref(GRUPS[0].id)
const limit = ref(PAS)

const grupDe = (codiOrdenanca) => {
  const familia = ordenances.value.find((o) => o.codi === codiOrdenanca)?.familia
  return GRUPS.find((g) => g.families.includes(familia))?.id ?? null
}

async function carrega() {
  estat.value = 'carregant'
  const [taula, cataleg, municipis] = await Promise.all([
    carregaJson('/dades/ooff-matriu.json'),
    carregaJson('/dades/ooff-cataleg.json'),
    carregaJson('/dades/resums-curt.json'),
  ])
  if (!taula || !cataleg || !municipis) {
    estat.value = 'error'
    return
  }
  files.value = Object.entries(taula.municipis ?? {})
    .filter(([ine]) => municipis[ine])
    .map(([ine, indexs]) => {
      const { nom, comarca: lloc } = municipis[ine]
      return {
        ine,
        ordre: nom,
        nom: nomMunicipi(nom, ine, { inici: true }),
        comarca: tipografia(lloc),
        clau: normalitza(`${nomMunicipi(nom, ine)} ${lloc} ${ine}`),
        codis: new Set(indexs.map((i) => taula.codis[i])),
      }
    })
    .sort((a, b) => a.ordre.localeCompare(b.ordre, 'ca'))
  const recompte = new Map()
  for (const f of files.value) for (const c of f.codis) recompte.set(c, (recompte.get(c) ?? 0) + 1)
  ordenances.value = (cataleg.entrades ?? [])
    .filter((e) => !e.generic)
    .map((e) => ({
      ...e,
      nom: tipografia(e.nom),
      curt: CURTS[e.codi] ?? tipografia(e.nom),
      municipis: recompte.get(e.codi) ?? 0,
    }))
  if (!ordenances.value.some((o) => o.codi === codi.value)) codi.value = ''
  grup.value = grupDe(codi.value) ?? grup.value
  estat.value = 'fet'
}

carrega()

const comarques = computed(() => [...new Set(files.value.map((f) => f.comarca))].sort((a, b) => a.localeCompare(b, 'ca')))
const columnes = computed(() => {
  const families = GRUPS.find((g) => g.id === grup.value).families
  return ordenances.value.filter((o) => families.includes(o.familia))
})

const filtrades = computed(() => {
  const agulla = normalitza(cerca.value)
  return files.value.filter(
    (f) =>
      (!comarca.value || f.comarca === comarca.value) &&
      (!codi.value || f.codis.has(codi.value)) &&
      (!agulla || f.clau.includes(agulla))
  )
})
const visibles = computed(() => filtrades.value.slice(0, limit.value))

const quants = (fila) => columnes.value.filter((c) => fila.codis.has(c.codi)).length

function triaGrup(id) {
  grup.value = id
  if (codi.value && grupDe(codi.value) !== id) codi.value = ''
}

function treuFiltres() {
  cerca.value = ''
  comarca.value = ''
  codi.value = ''
}

watch([cerca, comarca, codi], () => {
  limit.value = PAS
})

watch(codi, (nou) => {
  if (nou) grup.value = grupDe(nou) ?? grup.value
})

watch([comarca, codi], () => {
  if (route.name !== 'ordenances-fiscals') return
  router
    .replace({ query: { ...route.query, comarca: comarca.value || undefined, ordenanca: codi.value || undefined } })
    .catch(() => {})
})
</script>

<template>
  <div class="marc">
    <header class="cap-pagina">
      <h1 class="titular">Quines ordenances fiscals té cada municipi</h1>
      <p class="entradeta">
        Els impostos, les taxes i els preus públics de cada ajuntament. Un punt vol dir que tenim el text d’aquella
        ordenança.
      </p>
    </header>

    <p v-if="estat === 'carregant'" class="buit" role="status">Carregant la taula…</p>

    <div v-else-if="estat === 'error'" class="buit" role="alert">
      <p>No s’ha pogut carregar la taula d’ordenances.</p>
      <button type="button" class="boto" @click="carrega">Torna-ho a provar</button>
    </div>

    <template v-else>
      <div class="eines">
        <label class="camp creix">
          <span class="etiqueta">Cerca un municipi</span>
          <input v-model="cerca" class="entrada" type="search" placeholder="Nom o codi INE" />
        </label>
        <label class="camp">
          <span class="etiqueta">Comarca</span>
          <select v-model="comarca" class="entrada">
            <option value="">Totes les comarques</option>
            <option v-for="c in comarques" :key="c" :value="c">{{ c }}</option>
          </select>
        </label>
        <label class="camp">
          <span class="etiqueta">Que tinguin l’ordenança</span>
          <select v-model="codi" class="entrada">
            <option value="">Qualsevol</option>
            <optgroup v-for="g in GRUPS" :key="g.id" :label="g.nom">
              <option
                v-for="o in ordenances.filter((e) => g.families.includes(e.familia))"
                :key="o.codi"
                :value="o.codi"
              >
                {{ o.nom }}
              </option>
            </optgroup>
          </select>
        </label>
      </div>

      <div class="filtres" role="group" aria-label="Grup d’ordenances">
        <button
          v-for="g in GRUPS"
          :key="g.id"
          type="button"
          class="filtre"
          :aria-pressed="grup === g.id"
          @click="triaGrup(g.id)"
        >
          {{ g.nom }}
        </button>
      </div>

      <p id="taula-titol" class="recompte resum" role="status">
        <template v-if="filtrades.length === files.length">{{ compta(files.length, 'municipi', 'municipis') }} amb alguna ordenança</template>
        <template v-else>{{ formataNombre(filtrades.length) }} de {{ compta(files.length, 'municipi', 'municipis') }}</template>
      </p>

      <div v-if="!filtrades.length" class="buit panell">
        <p>Cap municipi no compleix aquests filtres.</p>
        <button type="button" class="boto" @click="treuFiltres">Treu els filtres</button>
      </div>

      <div v-else class="panell taula-marc" tabindex="0" role="region" aria-labelledby="taula-titol">
        <table class="taula-dades ordenances">
          <thead>
            <tr>
              <th scope="col" class="municipi">Municipi</th>
              <th v-for="c in columnes" :key="c.codi" scope="col" :class="{ triada: c.codi === codi }" :title="c.nom">
                {{ c.curt }}
                <span class="columna-xifra">{{ formataNombre(c.municipis) }}<span class="sr-only"> municipis</span></span>
              </th>
              <th scope="col" class="dreta">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="f in visibles" :key="f.ine">
              <th scope="row" class="municipi">
                <RouterLink :to="`/municipi/${f.ine}/seccio/${SECCIO}`">{{ f.nom }}</RouterLink>
                <span class="comarca">{{ f.comarca }}</span>
              </th>
              <td v-for="c in columnes" :key="c.codi" :class="{ triada: c.codi === codi }">
                <i v-if="f.codis.has(c.codi)" class="punt" aria-hidden="true"></i>
                <span class="sr-only">{{ f.codis.has(c.codi) ? 'Sí' : 'No' }}</span>
              </td>
              <td class="dreta">{{ quants(f) }} de {{ columnes.length }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p v-if="filtrades.length > limit" class="mes">
        <button type="button" class="boto" @click="limit += PAS * 2">
          Mostra més municipis ({{ formataNombre(filtrades.length - limit) }})
        </button>
      </p>

      <p class="nota peu-bloc">
        La xifra de cada columna diu quants municipis tenen l’ordenança. No hi surten les genèriques («altres taxes» i
        «preus públics»). La taula és orientativa: comprova-ho sempre a la font oficial.
      </p>
    </template>
  </div>
</template>

<style scoped>
.resum {
  margin: var(--e-4) 0 var(--e-2);
}

.ordenances {
  min-width: 56rem;
}

.ordenances :is(th, td) {
  padding-inline: var(--e-2);
  text-align: center;
}

.ordenances thead th {
  min-width: 5.5rem;
  line-height: 1.3;
  vertical-align: bottom;
}

.columna-xifra {
  display: block;
  margin-top: var(--e-1);
  font-weight: 400;
  color: var(--ink-faint);
}

.ordenances .municipi {
  position: sticky;
  left: 0;
  z-index: 1;
  min-width: 13rem;
  padding-left: var(--e-5);
  text-align: left;
  background: var(--paper-alt);
}

.ordenances tbody .municipi {
  font-weight: 500;
}

.comarca {
  display: block;
  font-size: var(--t-xs);
  font-weight: 400;
  color: var(--ink-faint);
}

.ordenances .dreta {
  min-width: 5rem;
  padding-right: var(--e-5);
  text-align: right;
}

.ordenances td {
  vertical-align: middle;
}

.triada {
  background: var(--tria);
}

.punt {
  display: inline-block;
  width: 0.625rem;
  height: 0.625rem;
  vertical-align: middle;
  background: var(--ink);
  border-radius: 50%;
}

.mes {
  margin-top: var(--e-5);
  text-align: center;
}

@media (max-width: 640px) {
  .ordenances .municipi {
    min-width: 9.5rem;
    max-width: 9.5rem;
    padding-left: var(--e-4);
    border-right: var(--vora);
  }
}
</style>
