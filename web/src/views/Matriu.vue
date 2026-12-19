<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import directori from '@dades/municipis.json'
import { formataNombre } from '@/lib/dades.js'

const OOFF_SLUG =
  'accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-fiscals'

const carregant = ref(true)
const matriu = ref(null)
const cataleg = ref(null)
const error = ref(false)

const cerca = ref('')
const comarca = ref('')
const codiSeleccionat = ref('')

onMounted(async () => {
  try {
    const [m, c] = await Promise.all([
      fetch('/dades/ooff-matriu.json').then((r) => (r.ok ? r.json() : null)),
      fetch('/dades/ooff-cataleg.json').then((r) => (r.ok ? r.json() : null)),
    ])
    matriu.value = m
    cataleg.value = c
    if (!m || !c) error.value = true
  } catch {
    error.value = true
  } finally {
    carregant.value = false
  }
})

const perIne = new Map(directori.municipis.map((m) => [m.ine, m]))
const nomCodi = computed(
  () => new Map((cataleg.value?.entrades ?? []).map((e) => [e.codi, e]))
)

const codis = computed(() => (cataleg.value?.entrades ?? []).filter((e) => !e.generic))

const files = computed(() => {
  if (!matriu.value) return []
  const llistaCodis = matriu.value.codis ?? []
  return Object.entries(matriu.value.municipis ?? {})
    .map(([ine, indices]) => {
      const info = perIne.get(ine)
      if (!info) return null
      return {
        ine,
        info,
        codis: new Set(indices.map((i) => llistaCodis[i]).filter(Boolean)),
      }
    })
    .filter(Boolean)
})

const comarques = computed(() =>
  [...new Set(files.value.map((f) => f.info.comarca))].sort((a, b) =>
    String(a).localeCompare(String(b), 'ca')
  )
)

const recomptes = computed(() => {
  const r = {}
  for (const f of files.value) for (const c of f.codis) r[c] = (r[c] ?? 0) + 1
  return r
})

const normalitza = (t) =>
  String(t ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

const filesFiltrades = computed(() => {
  const agulla = normalitza(cerca.value.trim())
  return files.value
    .filter((f) => {
      if (comarca.value && f.info.comarca !== comarca.value) return false
      if (codiSeleccionat.value && !f.codis.has(codiSeleccionat.value)) return false
      if (agulla && !normalitza(`${f.info.nom} ${f.info.comarca} ${f.ine}`).includes(agulla))
        return false
      return true
    })
    .sort((a, b) => a.info.nom.localeCompare(b.info.nom, 'ca'))
})
</script>

<template>
  <div class="marc">
    <header class="cap-pagina">
      <p class="engrunes mono">Ordenances fiscals</p>
      <h1 class="titular">Qui té quina ordenança fiscal</h1>
      <p class="entradeta">
        Matriu de Catalunya amb les ordenances fiscals que hem identificat a cada
        municipi, classificades amb el catàleg canònic
        <template v-if="cataleg">(versió {{ cataleg.versio }})</template>.
        Cada punt indica que el municipi té el text d'aquella ordenança (publicat
        o dins d'un anunci de modificació); el nom del municipi enllaça a la
        seva secció d'ordenances.
      </p>
    </header>

    <div v-if="carregant" class="carregant">Carregant la matriu…</div>
    <p v-else-if="error" class="buit">
      No s'ha pogut carregar la matriu d'ordenances fiscals.
    </p>

    <template v-else>
      <section class="eines matriu-eines" aria-label="Filtres">
        <label class="camp cerca">
          <span class="etiqueta">Cercar municipi</span>
          <input v-model="cerca" type="search" placeholder="Municipi, comarca o INE…" />
        </label>
        <label class="camp">
          <span class="etiqueta">Comarca</span>
          <select v-model="comarca">
            <option value="">Totes</option>
            <option v-for="c in comarques" :key="c" :value="c">{{ c }}</option>
          </select>
        </label>
        <label class="camp">
          <span class="etiqueta">Ordenança</span>
          <select v-model="codiSeleccionat">
            <option value="">Totes les ordenances</option>
            <option v-for="c in codis" :key="c.codi" :value="c.codi">
              {{ c.codi }} — {{ c.nom }} ({{ recomptes[c.codi] ?? 0 }})
            </option>
          </select>
        </label>
      </section>

      <p class="recompte mono" aria-live="polite">
        {{ formataNombre(filesFiltrades.length) }} de
        {{ formataNombre(files.length) }} municipis amb ordenances identificades
      </p>

      <div class="taula-matriu-embolcall">
        <table class="matriu">
          <thead>
            <tr>
              <th scope="col" class="col-municipi">Municipi</th>
              <th
                v-for="c in codis"
                :key="c.codi"
                scope="col"
                class="col-codi mono"
                :class="{ seleccionat: codiSeleccionat === c.codi }"
                :title="`${c.codi} — ${c.nom}`"
              >
                <span>{{ c.codi }}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="f in filesFiltrades" :key="f.ine">
              <th scope="row" class="col-municipi">
                <RouterLink :to="`/municipi/${f.ine}/seccio/${OOFF_SLUG}`">
                  {{ f.info.nom }}
                </RouterLink>
                <span class="comarca">{{ f.info.comarca }}</span>
              </th>
              <td
                v-for="c in codis"
                :key="c.codi"
                class="cel·la mono"
                :class="{
                  te: f.codis.has(c.codi),
                  seleccionat: codiSeleccionat === c.codi,
                }"
                :title="`${f.info.nom} · ${c.codi} — ${c.nom}`"
              >
                {{ f.codis.has(c.codi) ? '●' : '·' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p class="nota-peu">
        Només hi surten les ordenances classificades amb un codi específic del
        catàleg (els calaixos genèrics «altres taxes» i «preus públics» no
        compten). Els documents són als portals oficials i al corpus de
        MunicipIA; la matriu és orientativa i no substitueix la consulta a la
        font original.
      </p>
    </template>
  </div>
</template>

<style scoped>
.engrunes {
  margin: 2.5rem 0 0;
  font-size: 0.75rem;
  color: var(--ink-faint);
}

.cap-pagina {
  padding: var(--e-5) 0 var(--e-6);
  border-bottom: 2px solid var(--ink);
}

.cap-pagina .titular {
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  margin: 0;
}

.matriu-eines {
  margin: 1.5rem 0 1rem;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: flex-end;
}

.matriu-eines .camp {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  flex: 0 1 18rem;
}

.matriu-eines select,
.matriu-eines input {
  font: inherit;
  font-size: var(--t-s);
}

.taula-matriu-embolcall {
  overflow-x: auto;
  border-top: 2px solid var(--ink);
  margin-bottom: 1rem;
}

.matriu {
  border-collapse: collapse;
  font-size: var(--t-2xs);
  min-width: 100%;
}

.matriu th,
.matriu td {
  padding: 0.35rem 0.45rem;
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 60%, transparent);
  white-space: nowrap;
}

.matriu thead th {
  position: sticky;
  top: 0;
  background: var(--paper);
  z-index: 1;
  font-weight: 500;
  font-size: 0.62rem;
  color: var(--ink-soft);
  text-align: center;
}

.col-municipi {
  text-align: left !important;
  position: sticky;
  left: 0;
  background: var(--paper);
  z-index: 2;
  min-width: 11rem;
  font-weight: 400;
  white-space: normal ch;
}

.matriu thead .col-municipi {
  z-index: 3;
}

.col-municipi a {
  color: var(--ink);
}

.col-municipi .comarca {
  display: block;
  color: var(--ink-faint);
  font-size: 0.62rem;
  font-family: var(--mono);
}

.cel·la {
  text-align: center;
  color: var(--ink-faint);
  font-size: 0.7rem;
}

.cel·la.te {
  color: var(--accent);
}

.seleccionat {
  background: color-mix(in srgb, var(--accent) 10%, transparent);
}

.nota-peu {
  margin-top: var(--e-4);
  font-size: var(--t-xs);
  color: var(--ink-faint);
  max-width: var(--mesura);
}
</style>
