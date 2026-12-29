<script setup>
// D'on surten les dades d'un municipi: una fila per font oficial.
//
// Els conjunts de dades obertes de l'AOC poden ser una trentena i cadascun és
// una sola secció: van agrupats, amb el nom de la secció que omplen i no amb
// l'identificador tècnic. Els que alimenten una taula no tenen documents i es
// diu «taula», perquè «0 documents» semblaria que hi falta alguna cosa.
import { computed } from 'vue'
import { formataDataCurta, formataNombre } from '@/lib/dades.js'
import { nomTipus } from '@/lib/tipus.js'
import EnllacExtern from './EnllacExtern.vue'

const props = defineProps({
  fonts: { type: Array, default: () => [] },
  teGraf: { type: Boolean, default: false },
})

const NOMS = {
  'portal-aoc': 'Portal de transparència',
  sede: 'Seu electrònica',
  'web-municipal': 'Web municipal',
  gestiona: 'Plataforma Gestiona',
  plens: 'Plens i òrgans de govern',
  rpuc: 'Registre de planejament urbanístic (RPUC)',
}

const DATASETS = {
  'iio-p-convocatories-personal': 'convocatories-personal',
  'ge-p-pressupostos-i-plantilles': 'pressupost',
  'iio-p-convocatories-personal-resultats': 'resultats-personal',
  'agn-n-ordenances-reguladores-i-reglaments': 'ordenances-reguladores',
  'registre-de-convenis-de-col-laboracio-i-cooperacio': 'convenis-col-laboracio',
  'agn-ag-actes-de-ple': 'actes-de-ple',
  'cc-c-convocatories-subvencions-i-ajuts': 'convocatories-subvencions',
  'iio-op-cartipas': 'cartipas',
  'agn-ag-calendaris-i-padrons-fiscals': 'calendaris-padrons',
  'agn-n-ordenances-fiscals': 'ordenances-fiscals',
  'agn-n-estatuts': 'estatuts',
  'iio-p-convenis-funcionarials-laborals-sindicals': 'convenis-personal',
  'agn-n-plecs-de-clausules-generals': 'plecs-clausules',
  'agn-npp-tipus-impositius': 'tipus-impositius',
  'cc-c-concessions-subvencions-i-ajuts-minhap': 'subvencions-atorgades',
  'ge-ge-cost-efectiu-serveis-minhap': 'cost-efectiu',
  'ge-ge-endeutament': 'endeutament',
  'ge-ge-termini-pagament-proveidors': 'pmp',
  'ge-p-compliment-obj-estabilitat-pressupostaria': 'estabilitat',
  'ge-p-liquidacions-per-principals-ingressos-tributaris': 'liquidacio-ingressos',
  'ge-p-liquidacions-per-programes-detallat': 'liquidacio-despeses',
  'ge-p-pressupostos-per-principals-ingressos-tributaris': 'pressupost-ingressos',
  'ge-p-pressupostos-per-programes-detallat': 'pressupost-despeses',
  'iio-ii-dades-eadministracio-ens': 'dades-administracio',
  'iio-ii-dades-generals-ens': 'dades-generals',
  'iio-ii-padro-municipal-habitants-per-municipi-any-i-sexe': 'padro-habitants',
  'iio-op-carrecs-electes': 'carrecs-electes',
  'liquidacio-del-pressupost-execucio-per-capitols': 'liquidacio-capitols',
  'resum-indicadors-economics-ens': 'indicadors-economics',
}

const NOMES_DOCUMENTS = new Set(['agn-n-plecs-de-clausules-generals'])

function nomDataset(font) {
  if (String(font.id).includes('organismes')) return nomTipus('organismes')
  return nomTipus(
    DATASETS[font.id],
    String(font.nom ?? font.id).replace(/^(?:Dataset|Conjunt) de dades obertes\s*·\s*/, '')
  )
}

const perDocuments = (a, b) =>
  (b.documents ?? 0) - (a.documents ?? 0) || String(a.titol).localeCompare(String(b.titol), 'ca')

const principals = computed(() =>
  props.fonts
    .filter((f) => f.tipus !== 'dataset-aoc' && (f.documents ?? 0) > 0)
    .map((f) => ({ ...f, titol: f.tipus === 'butlleti' ? f.nom : (NOMS[f.tipus] ?? f.nom) }))
    .sort(perDocuments)
)

const datasets = computed(() =>
  props.fonts
    .filter((f) => f.tipus === 'dataset-aoc')
    .map((f) => ({
      ...f,
      titol: nomDataset(f),
      // Una llista d'ids separats per comes no és cap adreça que existeixi.
      url: String(f.id).includes(',') ? null : f.url,
    }))
    .sort(perDocuments)
)

const buides = computed(() =>
  props.fonts
    .filter((f) => f.tipus !== 'dataset-aoc' && !(f.documents > 0))
    .map((f) => (f.tipus === 'butlleti' ? f.nom : (NOMS[f.tipus] ?? f.nom)))
)

function text(font) {
  if (font.documents) return `${formataNombre(font.amb_text ?? 0)} de ${formataNombre(font.documents)}`
  return NOMES_DOCUMENTS.has(font.id) ? 'cap document' : 'taula'
}
</script>

<template>
  <div class="fonts">
    <p class="nota">
      Documents llegits de cada font. Un mateix document pot ser a més d’una
      font i per això les xifres no se sumen.<template v-if="!teGraf">
        De moment, d’aquest municipi només revisem el portal de transparència,
        les dades obertes i el registre de planejament.</template
      >
    </p>

    <table v-if="principals.length || datasets.length" class="taula-dades">
      <thead>
        <tr>
          <th scope="col">Font</th>
          <th scope="col" class="dreta">Llegits</th>
          <th scope="col" class="dreta revisio">Revisió</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="f in principals" :key="`${f.tipus}-${f.id}`">
          <th scope="row">
            <EnllacExtern v-if="f.url" :href="f.url">{{ f.titol }}</EnllacExtern>
            <template v-else>{{ f.titol }}</template>
          </th>
          <td class="dreta">{{ text(f) }}</td>
          <td class="dreta revisio">{{ formataDataCurta(f.revisat) }}</td>
        </tr>
      </tbody>
      <tbody v-if="datasets.length">
        <tr class="grup">
          <th colspan="3" scope="colgroup">Dades obertes del Consorci AOC</th>
        </tr>
        <tr v-for="f in datasets" :key="f.id">
          <th scope="row">
            <EnllacExtern v-if="f.url" :href="f.url">{{ f.titol }}</EnllacExtern>
            <template v-else>{{ f.titol }}</template>
          </th>
          <td class="dreta">{{ text(f) }}</td>
          <td class="dreta revisio">{{ formataDataCurta(f.revisat) }}</td>
        </tr>
      </tbody>
    </table>

    <p v-if="buides.length" class="nota">
      També hem revisat, sense trobar-hi cap document: {{ buides.join(', ') }}.
    </p>
  </div>
</template>

<style scoped>
.fonts {
  display: grid;
  gap: var(--e-3);
}

.taula-dades {
  max-width: 48rem;
}

.taula-dades :is(th, td) {
  padding: var(--e-2) var(--e-4) var(--e-2) 0;
}

.taula-dades :is(th, td):last-child {
  padding-right: 0;
}

.taula-dades tbody th {
  font-weight: 400;
}

.taula-dades .grup th {
  padding-top: var(--e-5);
  font-weight: 600;
}

.revisio {
  color: var(--ink-faint);
}

@media (max-width: 560px) {
  .revisio {
    display: none;
  }
}
</style>
