<script setup>
// «D'on surten aquestes dades» (issue #67).
//
// Una taula per font oficial: què hi ha aportat, quant s'ha pogut llegir i
// quan es va revisar. Les fonts que no han aportat cap document no s'amaguen:
// es pleguen sota un desplegable perquè consti que s'han mirat.
import { computed } from 'vue'
import { formataData, formataNombre } from '@/lib/dades.js'
import EnllacExtern from './EnllacExtern.vue'

const props = defineProps({
  fonts: { type: Array, default: () => [] },
  teGraf: { type: Boolean, default: false },
  revisat: { type: String, default: null },
})

const NOMS = {
  'portal-aoc': 'Portal de transparència (AOC)',
  'dataset-aoc': 'Dataset de dades obertes',
  sede: 'Seu electrònica',
  'web-municipal': 'Web municipal',
  gestiona: 'Plataforma Gestiona',
  butlleti: 'Butlletí oficial',
  plens: 'Sessions del Ple i òrgans de govern',
  rpuc: 'Planejament urbanístic (RPUC)',
}

// Cada tipus té una icona geomètrica pròpia, decorativa: el nom sempre hi és.
const ICONES = {
  'portal-aoc': 'M3 20h18M5 20V8l7-4 7 4v12M9 20v-6h6v6',
  'dataset-aoc': 'M4 5h16v14H4zM4 10h16M10 10v9',
  sede: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
  'web-municipal': 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  gestiona: 'M4 4h16v16H4zM8 8h8v8H8z',
  butlleti: 'M4 5h13v14H4zM17 9h3v8a2 2 0 01-3 2M7 9h7M7 13h7M7 16h4',
  plens: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8v5M12 16h.01',
  rpuc: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
}

const ambDocuments = computed(() =>
  props.fonts
    .filter((f) => (f.documents ?? 0) > 0)
    .sort(
      (a, b) =>
        b.documents - a.documents ||
        String(a.nom).localeCompare(String(b.nom), 'ca')
    )
)

const buides = computed(() =>
  props.fonts
    .filter((f) => (f.documents ?? 0) === 0)
    .sort((a, b) => String(a.nom).localeCompare(String(b.nom), 'ca'))
)

function nomDe(font) {
  if (font.tipus === 'dataset-aoc') {
    const curt = String(font.nom ?? '').replace(/^Dataset de dades obertes\s*·\s*/, '')
    return {
      principal: NOMS['dataset-aoc'],
      detall: curt,
    }
  }
  return { principal: NOMS[font.tipus] ?? font.nom, detall: null }
}

// Errors de lectura d'un butlletí: són feina nostra i cal dir-ho així.
const errorsButlleti = computed(() =>
  props.fonts
    .filter((f) => f.tipus === 'butlleti' && (f.errors ?? 0) > 0)
    .sort((a, b) => b.errors - a.errors)
)
</script>

<template>
  <div class="fonts-dades">
    <p v-if="!teGraf" class="nota-dades">
      Encara no hem fet el mapa de fonts d'aquest municipi: hi mirem el portal
      de l'AOC, els datasets oberts i el RPUC. El que hi ha a sota és el que ja
      hi hem trobat.
    </p>

    <p v-for="b in errorsButlleti" :key="b.id" class="nota-errors">
      <strong class="mono">{{ formataNombre(b.errors) }}</strong>
      {{ b.errors === 1 ? 'document' : 'documents' }} {{ b.nom ? `del ${b.nom}` : 'del butlletí' }}
      encara no {{ b.errors === 1 ? 'l’hem pogut obrir' : 'els hem pogut obrir' }}.
      És feina nostra, no de l’ajuntament.
    </p>

    <p v-if="!ambDocuments.length" class="nota-dades">
      Encara no hem trobat cap font oficial que aporti documents a aquest
      municipi.
    </p>

    <table v-else class="taula-dades taula-fonts">
      <caption class="sr-only">
        Fonts oficials d'aquest municipi, amb els documents que hi ha aportat
        cadascuna
      </caption>
      <thead>
        <tr>
          <th scope="col">Font</th>
          <th scope="col" class="dreta">Documents</th>
          <th scope="col" class="dreta">Amb text</th>
          <th scope="col">Revisat</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="font in ambDocuments" :key="`${font.tipus}-${font.id}`">
          <td>
            <span class="font-cela">
              <svg
                class="font-icona"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path :d="ICONES[font.tipus] ?? ICONES['web-municipal']" />
              </svg>
              <span class="font-nom">
                <template v-if="font.url">
                  <EnllacExtern :href="font.url">{{ nomDe(font).principal }}</EnllacExtern>
                </template>
                <template v-else>{{ nomDe(font).principal }}</template>
                <span v-if="nomDe(font).detall" class="font-detall mono">
                  {{ nomDe(font).detall }}
                </span>
              </span>
            </span>
          </td>
          <td class="dreta mono" data-etiqueta="Documents">
            {{ formataNombre(font.documents) }}
          </td>
          <td class="dreta mono" data-etiqueta="Amb text">
            {{ formataNombre(font.amb_text) }}
            <span v-if="(font.errors ?? 0) > 0" class="font-errors mono">
              · {{ formataNombre(font.errors) }} amb error
            </span>
          </td>
          <td class="mono font-revisat" data-etiqueta="Revisat">
            {{ font.revisat ? formataData(font.revisat) : '—' }}
          </td>
        </tr>
      </tbody>
    </table>

    <details v-if="buides.length" class="fonts-buides">
      <summary>
        També hi hem mirat {{ buides.length }}
        {{ buides.length === 1 ? 'font' : 'fonts' }} sense cap document
      </summary>
      <ul class="fonts-buides-llista">
        <li v-for="font in buides" :key="`${font.tipus}-${font.id}`">
          <span class="mono">{{ nomDe(font).detall ?? nomDe(font).principal }}</span>
          <span v-if="font.revisat" class="font-revisat mono">
            · revisat el {{ formataData(font.revisat) }}
          </span>
        </li>
      </ul>
    </details>

    <p class="peu-dades">
      Els documents no són nostres: s'enllacen a la font oficial. «Amb text»
      vol dir que n'hem pogut transcriure el contingut; el que no, és deute
      nostre.
    </p>
  </div>
</template>

<style scoped>
.fonts-dades {
  display: flex;
  flex-direction: column;
  gap: var(--e-3);
}

.nota-errors {
  max-width: var(--mesura);
  padding: var(--e-3) var(--e-4);
  border-left: 4px solid var(--vermell);
  background: var(--paper-alt);
  font-size: var(--t-s);
  line-height: 1.5;
}

.taula-fonts {
  border-top: 2px solid var(--ink);
}

.taula-fonts td {
  padding: var(--e-3) var(--e-2);
}

.font-cela {
  display: inline-flex;
  align-items: flex-start;
  gap: var(--e-2);
}

.font-icona {
  flex: none;
  width: 1.1rem;
  height: 1.1rem;
  margin-top: 0.15rem;
  color: var(--ink);
}

.font-nom {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.font-detall {
  font-size: var(--t-2xs);
  color: var(--ink-faint);
  overflow-wrap: anywhere;
}

.font-errors {
  color: var(--accent);
  font-size: var(--t-2xs);
}

.font-revisat {
  font-size: var(--t-xs);
  color: var(--ink-faint);
  white-space: nowrap;
}

.fonts-buides {
  margin-top: var(--e-2);
  font-size: var(--t-s);
}

.fonts-buides summary {
  min-height: 44px;
  display: flex;
  align-items: center;
  cursor: pointer;
  color: var(--ink-soft);
}

.fonts-buides-llista {
  margin: var(--e-2) 0 0;
  padding-left: var(--e-5);
  font-size: var(--t-xs);
  color: var(--ink-soft);
}

.fonts-buides-llista li {
  margin-bottom: var(--e-1);
}

@media (max-width: 640px) {
  .taula-fonts thead {
    display: none;
  }

  .taula-fonts,
  .taula-fonts tbody,
  .taula-fonts tr,
  .taula-fonts td {
    display: block;
    width: 100%;
  }

  .taula-fonts tr {
    padding: var(--e-3) 0;
    border-bottom: var(--vora);
  }

  .taula-fonts td {
    border: 0;
    padding: 0.1rem 0;
  }

  .taula-fonts td.dreta {
    text-align: left;
  }

  .taula-fonts td[data-etiqueta]::before {
    content: attr(data-etiqueta) " ";
    font-family: var(--mono);
    font-size: var(--t-2xs);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--ink-faint);
  }
}
</style>
