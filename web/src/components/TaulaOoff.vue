<script setup>
// Les ordenances fiscals d'un municipi, en el mateix ordre i amb els mateixos
// noms a tots els ajuntaments (vegeu `cataleg/ooff.yaml`).
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { compta } from '@/lib/dades.js'
import { tipografia } from '@/lib/noms.js'
import { ESTATS } from '@/lib/ooff.js'
import { titolNet } from '@/lib/titols.js'
import EnllacExtern from './EnllacExtern.vue'

const props = defineProps({
  ooff: { type: Object, required: true },
  ine: { type: String, required: true },
})

// Els mateixos anuncis surten a moltes ordenances i tots són a la llista de sota.
const MAX_DOCS = 2

const NATURESES = [
  ['impost', 'Impostos'],
  ['taxa', 'Taxes'],
  ['preu-public', 'Preus públics'],
  ['contribucio', 'Contribucions especials'],
  ['general', 'Ordenança general'],
]

const ESTATS_OOFF = {
  ...ESTATS,
  publicada: 'Text complet',
  'nomes-modificacio': 'Només la modificació',
  referenciada: 'Citada en un anunci',
}

const grups = computed(() =>
  NATURESES.map(([clau, nom]) => ({
    clau,
    nom,
    entrades: (props.ooff.entrades ?? []).filter((e) => e.naturalesa === clau),
  })).filter((g) => g.entrades.length)
)

const resum = computed(() => {
  const r = props.ooff.resum ?? {}
  const parts = [`${compta(r.publiques ?? 0, 'té', 'tenen')} el text publicat`]
  if (r.referenciades) parts.push(`${compta(r.referenciades, 'només surt citada', 'només surten citades')} en un anunci`)
  return `Hem identificat ${compta(r.trobades ?? 0, 'ordenança', 'ordenances')}: ${parts.join(' i ')}.`
})
</script>

<template>
  <section class="bloc" aria-labelledby="ooff-titol">
    <div class="bloc-cap">
      <h2 id="ooff-titol" class="subtitular">Ordenança per ordenança</h2>
      <p class="nota">{{ resum }} El número és el que hi posa l’ajuntament.</p>
    </div>

    <div class="panell">
      <table class="taula-dades taula-ooff">
        <thead>
          <tr>
            <th scope="col">Ordenança</th>
            <th scope="col">Núm.</th>
            <th scope="col">Estat</th>
            <th scope="col">Documents</th>
          </tr>
        </thead>
        <tbody v-for="grup in grups" :key="grup.clau">
          <tr class="grup">
            <th scope="colgroup" colspan="4">{{ grup.nom }}</th>
          </tr>
          <tr v-for="e in grup.entrades" :key="e.codi">
            <th scope="row">{{ tipografia(e.nom) }}</th>
            <td>
              <template v-if="e.numeros?.length"><span class="nomes-mobil">Núm. </span>{{ e.numeros.join(', ') }}</template>
            </td>
            <td>
              <span class="badge" :class="{ ple: ['publicada', 'dins-anunci'].includes(e.estat) }">{{
                ESTATS_OOFF[e.estat] ?? e.estat
              }}</span>
            </td>
            <td>
              <ul class="docs">
                <li v-for="d in e.docs.slice(0, MAX_DOCS)" :key="d.id">
                  <RouterLink v-if="d.ruta" :to="`/municipi/${ine}/document/${encodeURIComponent(d.id)}`">{{
                    titolNet(d.titol, { url: d.url, alternatiu: d.id })
                  }}</RouterLink>
                  <EnllacExtern v-else-if="d.url" :href="d.url">{{
                    titolNet(d.titol, { url: d.url, alternatiu: d.id })
                  }}</EnllacExtern>
                  <template v-else>{{ titolNet(d.titol, { alternatiu: d.id }) }}</template>
                </li>
                <li v-if="e.n > MAX_DOCS" class="mes">
                  i {{ compta(e.n - MAX_DOCS, 'document més', 'documents més') }} a la llista de sota
                </li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <details v-if="ooff.registre?.length" class="panell desplegable original">
      <summary>
        Llista original del portal
        <span class="desplegable-xifra">{{ compta(ooff.registre.length, 'ordenança', 'ordenances') }}</span>
      </summary>
      <div class="desplegable-cos">
        <ul class="registre">
          <li v-for="s in ooff.registre" :key="s.id">
            <span>{{ s.id }}</span>
            <span>{{ s.titol ? tipografia(s.titol) : 'Sense títol' }}</span>
            <span>{{ ESTATS_OOFF[s.estat] ?? s.estat }}</span>
          </li>
        </ul>
      </div>
    </details>
  </section>
</template>

<style scoped>
.taula-ooff tbody th {
  width: 34%;
  font-weight: 400;
}

.taula-ooff .grup th {
  padding-top: var(--e-5);
  font-weight: 600;
}

.taula-ooff tbody + tbody .grup th {
  border-top: var(--vora);
}

.nomes-mobil {
  display: none;
}

/* El número local, en una línia («0f, 28» no ha de quedar partit). */
@media (min-width: 721px) {
  .taula-ooff td:nth-child(2) {
    white-space: nowrap;
  }
}

.docs {
  display: grid;
  gap: var(--e-1);
  padding: 0;
  list-style: none;
}

.docs li {
  overflow-wrap: anywhere;
}

.docs a {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.docs .mes {
  color: var(--ink-faint);
}

.original {
  margin-top: var(--e-4);
  overflow: hidden;
}

.registre {
  padding: 0;
  list-style: none;
  font-size: var(--t-s);
}

.registre li {
  display: grid;
  grid-template-columns: 4rem minmax(0, 1fr) auto;
  gap: var(--e-3);
  padding: var(--e-2) 0;
}

.registre li + li {
  border-top: var(--vora);
}

.registre span:not(:nth-child(2)) {
  color: var(--ink-faint);
}

@media (max-width: 720px) {
  .taula-ooff,
  .taula-ooff tbody,
  .taula-ooff tr,
  .taula-ooff th,
  .taula-ooff td {
    display: block;
    width: auto;
  }

  .taula-ooff thead {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }

  .taula-ooff tbody tr {
    padding: var(--e-3) var(--e-4);
  }

  .taula-ooff tbody tr + tr {
    border-top: var(--vora);
  }

  .taula-ooff tbody tr > * {
    width: auto;
    padding: var(--e-1) 0;
    border: 0;
  }

  .taula-ooff tbody td:empty {
    display: none;
  }

  .taula-ooff tbody + tbody {
    border-top: var(--vora);
  }

  .taula-ooff tbody .grup th {
    padding: var(--e-2) 0 0;
    border: 0;
  }

  .taula-ooff tbody tr:not(.grup) > th {
    font-weight: 600;
  }

  .nomes-mobil {
    display: inline;
  }
}
</style>
