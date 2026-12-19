<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { formataNombre } from '@/lib/dades.js'

const props = defineProps({
  ooff: { type: Object, required: true },
  ine: { type: String, required: true },
})

const NATURESES = [
  ['impost', 'Impostos'],
  ['taxa', 'Taxes'],
  ['preu-public', 'Preus públics'],
  ['contribucio', 'Contribucions especials'],
  ['general', 'Ordenança general'],
]

const ESTATS = {
  publicada: 'Publicada',
  'dins-anunci': "Dins d'un anunci",
  'nomes-modificacio': 'Només la modificació',
  referenciada: 'Citada en un anunci',
  'no-publicada': 'No publicada',
}

const grups = computed(() =>
  NATURESES.map(([clau, nom]) => ({
    clau,
    nom,
    entrades: (props.ooff.entrades ?? []).filter((e) => e.naturalesa === clau),
  })).filter((g) => g.entrades.length > 0)
)
</script>

<template>
  <section class="bloc ooff" aria-labelledby="ooff-titol">
    <div class="cap-ooff">
      <h2 id="ooff-titol" class="subtitular">Ordenances fiscals estandarditzades</h2>
      <p class="nota-ooff">
        {{ formataNombre(ooff.resum?.trobades ?? 0) }} ordenances identificades
        · {{ formataNombre(ooff.resum?.publiques ?? 0) }} amb el text publicat
        <template v-if="ooff.resum?.referenciades">
          · {{ formataNombre(ooff.resum.referenciades) }} només citades en un anunci</template
        >. Cada fila és un codi del catàleg canònic (versió {{ ooff.versio }}) i
        enllaça al document que l'acompanya; el número és el que li dona
        l'ajuntament quan el document el fa constar.
      </p>
    </div>

    <div v-for="grup in grups" :key="grup.clau" class="grup-ooff">
      <h3 class="grup-nom mono">
        {{ grup.nom }}
        <span class="recompte-grup">{{ grup.entrades.length }}</span>
      </h3>
      <table class="taula-ooff">
        <thead>
          <tr>
            <th scope="col">Codi</th>
            <th scope="col">Núm.</th>
            <th scope="col">Ordenança</th>
            <th scope="col">Estat</th>
            <th scope="col">Document</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="e in grup.entrades" :key="e.codi">
            <td class="mono codi">{{ e.codi }}</td>
            <td class="mono num-local">{{ e.numeros?.join(', ') ?? '—' }}</td>
            <td>
              {{ e.nom }}
              <span v-if="e.generic" class="generic mono">genèrica</span>
            </td>
            <td>
              <span class="estat mono" :class="e.estat">{{ ESTATS[e.estat] ?? e.estat }}</span>
            </td>
            <td class="docs">
              <template v-for="d in e.docs" :key="d.id">
                <RouterLink
                  v-if="d.ruta"
                  :to="`/municipi/${ine}/document/${d.id}`"
                  class="doc-ref"
                >
                  {{ d.titol ?? d.id }}
                </RouterLink>
                <a
                  v-else-if="d.url"
                  :href="d.url"
                  target="_blank"
                  rel="noopener"
                  class="doc-ref"
                >
                  {{ d.titol ?? d.id }} ↗
                </a>
                <span v-else class="doc-ref pendent">{{ d.titol ?? d.id }}</span>
              </template>
              <span v-if="e.n > e.docs.length" class="mes mono">+{{ e.n - e.docs.length }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="ooff.registre?.length" class="registre">
      <h3 class="grup-nom mono">
        Registre original
        <span class="recompte-grup">{{ ooff.registre.length }} posicions</span>
      </h3>
      <p class="nota-ooff">
        Les posicions amb què el portal publica les ordenances, tal com són a
        l'índex original, amb la classificació que els ha donat el catàleg.
      </p>
      <ul class="slots">
        <li v-for="s in ooff.registre" :key="s.id" class="slot">
          <span class="mono slot-id">{{ s.id }}</span>
          <span class="mono slot-estat">{{ ESTATS[s.estat] ?? s.estat }}</span>
          <span class="slot-titol">{{ s.titol ?? '—' }}</span>
          <span v-if="s.codis?.length" class="mono slot-codis">{{ s.codis.join(', ') }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.ooff {
  padding: 2rem 0;
  border-bottom: 1px solid var(--rule);
}

.cap-ooff {
  margin-bottom: 1.5rem;
}

.nota-ooff {
  margin: 0.4rem 0 0;
  max-width: 60rem;
  color: var(--ink-soft);
  font-size: var(--t-xs);
}

.grup-ooff + .grup-ooff {
  margin-top: 2rem;
}

.grup-nom {
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-faint);
  margin: 0 0 0.6rem;
  font-weight: 500;
}

.grup-nom .recompte-grup {
  margin-left: 0.4rem;
  font-weight: 400;
}

.taula-ooff {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--t-s);
}

.taula-ooff thead th {
  text-align: left;
  font-family: var(--mono);
  font-size: 0.65rem;
  font-weight: 400;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-faint);
  padding: 0.35rem 0.6rem 0.35rem 0;
  border-bottom: 2px solid var(--ink);
}

.taula-ooff td {
  padding: 0.5rem 0.6rem 0.5rem 0;
  vertical-align: baseline;
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 65%, transparent);
}

.codi {
  font-size: 0.72rem;
  white-space: nowrap;
  color: var(--ink-soft);
}

.num-local {
  font-size: 0.68rem;
  white-space: nowrap;
  color: var(--ink-faint);
}

.generic {
  font-size: 0.62rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--ink-faint);
  margin-left: 0.35rem;
}

.estat {
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  white-space: nowrap;
  color: var(--ink-faint);
}

.estat.publicada {
  color: var(--accent);
}

.docs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.15rem 0.7rem;
}

.doc-ref {
  font-size: var(--t-2xs);
}

.doc-ref.pendent,
.mes {
  color: var(--ink-faint);
}

.registre {
  margin-top: 2.5rem;
}

.slots {
  list-style: none;
  margin: 0.8rem 0 0;
  padding: 0;
  border-top: 1px solid var(--rule);
}

.slot {
  display: grid;
  grid-template-columns: 4.5rem 8.5rem minmax(0, 1fr) auto;
  gap: 0.6rem;
  align-items: baseline;
  padding: 0.35rem 0;
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 55%, transparent);
  font-size: var(--t-2xs);
}

.slot-id {
  font-size: 0.7rem;
}

.slot-estat,
.slot-codis {
  color: var(--ink-faint);
  font-size: 0.66rem;
}

@media (max-width: 720px) {
  .slot {
    grid-template-columns: 4rem minmax(0, 1fr);
  }

  .slot-codis {
    grid-column: 2;
  }

  .taula-ooff,
  .taula-ooff tbody,
  .taula-ooff tr,
  .taula-ooff td {
    display: block;
  }

  .taula-ooff thead {
    display: none;
  }

  .taula-ooff tr {
    border-bottom: 1px solid var(--rule);
    padding: 0.5rem 0;
  }

  .taula-ooff td {
    border: 0;
    padding: 0.15rem 0;
  }
}
</style>
