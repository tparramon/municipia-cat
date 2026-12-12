<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import directori from '@dades/municipis.json'
import resums from '@/dades/resum.json'
import estadistiques from '@/dades/estadistiques.json'
import { cercaMunicipis, formataNombre } from '@/lib/dades.js'

const consulta = ref('')
const comarca = ref('')

const resultats = computed(() =>
  cercaMunicipis(directori.municipis, {
    consulta: consulta.value,
    comarca: comarca.value,
  })
)

const filtrat = computed(() => Boolean(consulta.value || comarca.value))

// El municipi amb mes documents transcrits fa de porta d'entrada: es el que
// ensenya com sera la resta quan estiguin ingerits.
const pilot = computed(() => {
  const entrades = Object.entries(resums)
  if (entrades.length === 0) return null
  entrades.sort((a, b) => (b[1].documents ?? 0) - (a[1].documents ?? 0))
  const [ine, resum] = entrades[0]
  return { ine, ...resum }
})

function resumDe(ine) {
  return resums[String(ine)] ?? null
}

function neteja() {
  consulta.value = ''
  comarca.value = ''
}
</script>

<template>
  <div class="marc">
    <section class="presentacio">
      <p class="eyebrow">Directori · dades obertes</p>
      <h1 class="titular">Els 947 municipis de Catalunya, en un sol lloc</h1>
      <p class="entradeta">
        Les dades oficials de cada ajuntament amb l'enllaç al seu portal. Aquesta
        és la base sobre la qual s'indexarà la documentació dels portals de
        transparència.
      </p>

      <RouterLink v-if="pilot" class="pilot" :to="`/municipi/${pilot.ine}`">
        <span class="pilot-text">
          <span class="pilot-etiqueta mono">Municipi pilot</span>
          <span class="pilot-nom">{{ pilot.nom }}</span>
          <span class="pilot-xifres mono">
            {{ formataNombre(pilot.documents) }} documents ·
            {{ formataNombre(pilot.pagines) }} pàgines ·
            {{ pilot.amb_dades }} de {{ pilot.seccions }} seccions amb documents
          </span>
        </span>
        <span class="pilot-fletxa" aria-hidden="true">→</span>
      </RouterLink>
    </section>

    <section class="cobertura-home">
      <h2 class="subtitular">Què hi ha publicat avui</h2>
      <p class="cobertura-xifres">
        <strong>{{ formataNombre(estadistiques.ingerits) }}</strong> municipis ingerits
        de {{ formataNombre(estadistiques.total_municipis) }} ·
        <strong>{{ formataNombre(estadistiques.totals.documents) }}</strong> documents ·
        <strong>{{ formataNombre(estadistiques.totals.pagines) }}</strong> pàgines.
        <span class="cobertura-pendents">
          {{ formataNombre(estadistiques.pendents) }} municipis de menys de 10.000
          habitants encara per ingerir.
        </span>
      </p>

      <ol class="ranking" aria-label="Municipis amb més documents publicats">
        <li v-for="m in estadistiques.mes_documents.slice(0, 5)" :key="m.ine">
          <RouterLink :to="`/municipi/${m.ine}`" class="ranking-fila">
            <span class="ranking-nom">{{ m.nom }}</span>
            <span class="ranking-xifres mono">
              {{ formataNombre(m.documents) }} docs ·
              {{ formataNombre(m.pagines) }} pàg. ·
              {{ m.amb_dades }} de {{ m.seccions }} seccions
            </span>
          </RouterLink>
        </li>
      </ol>
    </section>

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

      <p class="recompte mono" aria-live="polite">
        {{ formataNombre(resultats.length) }} de
        {{ formataNombre(directori.municipis.length) }}
      </p>
    </div>

    <div class="registre" role="region" aria-label="Llistat de municipis">
      <div class="capçalera-registre mono" aria-hidden="true">
        <span>Codi</span>
        <span>Municipi</span>
        <span>Comarca</span>
        <span class="dreta">Població</span>
      </div>

      <ol class="llistat">
        <li v-for="municipi in resultats" :key="municipi.ine">
          <RouterLink class="fila" :to="`/municipi/${municipi.ine}`">
            <span class="codi mono">{{ municipi.ine }}</span>
            <span class="nom">
              {{ municipi.nom }}
              <span
                v-if="resumDe(municipi.ine)"
                class="badge mono"
                :title="`${formataNombre(resumDe(municipi.ine).documents)} documents transcrits`"
              >
                {{ formataNombre(resumDe(municipi.ine).documents) }} docs
              </span>
            </span>
            <span class="comarca">{{ municipi.comarca }}</span>
            <span class="poblacio mono">{{ formataNombre(municipi.poblacio) }}</span>
          </RouterLink>
        </li>
      </ol>

      <div v-if="resultats.length === 0" class="buit">
        <p>Cap municipi coincideix amb aquesta cerca.</p>
        <button type="button" class="boto" @click="neteja">Neteja els filtres</button>
      </div>
    </div>

    <p v-if="filtrat" class="nota">
      <button type="button" class="enllac-boto" @click="neteja">
        Torna al llistat complet
      </button>
    </p>
  </div>
</template>

<style scoped>
.cobertura-home {
  margin: 2rem 0 2.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--rule);
}
.subtitular {
  margin: 0 0 0.6rem;
  font-size: 1.05rem;
}
.cobertura-xifres {
  margin: 0 0 1rem;
  max-width: 52rem;
  color: var(--ink-soft);
}
.cobertura-pendents {
  display: block;
  font-size: 0.85rem;
  color: var(--ink-faint);
}
.ranking {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 2px solid var(--ink);
}
.ranking li {
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 70%, transparent);
}
.ranking-fila {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.55rem 0.25rem;
  text-decoration: none;
  color: var(--ink);
}
.ranking-fila:hover {
  background: var(--paper-alt);
}
.ranking-xifres {
  font-size: 0.75rem;
  color: var(--ink-faint);
}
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

.eines {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 1rem;
  padding: 1.5rem 0;
  border-bottom: var(--vora);
}

.camp {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.camp.cerca {
  flex: 1 1 20rem;
}

.etiqueta {
  font-family: var(--mono);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  color: var(--ink-faint);
}

input,
select {
  font: inherit;
  color: var(--ink);
  background: var(--paper-alt);
  border: 1px solid var(--rule-strong);
  padding: 0.55rem 0.7rem;
  border-radius: 0;
  width: 100%;
}

select {
  min-width: 13rem;
}

.pilot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  margin-top: 2rem;
  padding: 1.1rem 1.25rem;
  background: var(--ink);
  color: var(--paper);
  text-decoration: none;
  border: 1px solid var(--ink);
}

.pilot:hover,
.pilot:focus-visible {
  background: var(--paper);
  color: var(--ink);
}

.pilot-text {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.35rem 0.9rem;
}

.pilot-etiqueta {
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
}

.pilot-nom {
  font-family: var(--display);
  font-size: 1.25rem;
  font-weight: 700;
}

.pilot-xifres {
  font-size: 0.78rem;
  opacity: 0.8;
}

.pilot-fletxa {
  font-size: 1.4rem;
}

.badge {
  margin-left: 0.5rem;
  padding: 0.1rem 0.4rem;
  border: 1px solid var(--accent);
  color: var(--accent);
  font-size: 0.68rem;
  font-weight: 500;
  vertical-align: middle;
  white-space: nowrap;
}

.recompte {
  margin: 0 0 0.55rem auto;
  font-size: 0.78rem;
  color: var(--ink-faint);
}

.capçalera-registre,
.fila {
  display: grid;
  grid-template-columns: 5.5rem minmax(0, 1fr) 12rem 7rem;
  align-items: baseline;
  gap: 1rem;
}

.capçalera-registre {
  padding: 0.6rem 0.5rem;
  font-size: 0.7rem;
  color: var(--ink-faint);
  border-bottom: var(--vora);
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

.buit {
  padding: 3rem 0.5rem;
  text-align: center;
  color: var(--ink-soft);
}

.boto,
.enllac-boto {
  font: inherit;
  cursor: pointer;
  background: none;
  border: 1px solid var(--rule-strong);
  padding: 0.45rem 0.9rem;
  color: var(--ink);
}

.boto:hover,
.enllac-boto:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.enllac-boto {
  border: 0;
  border-bottom: 1px solid var(--rule-strong);
  padding: 0 0 0.1rem;
}

.nota {
  margin-top: 1.25rem;
  font-size: 0.85rem;
}

@media (max-width: 640px) {
  .presentacio {
    padding-top: 2.5rem;
  }

  .capçalera-registre {
    display: none;
  }

  .fila {
    grid-template-columns: 4.25rem minmax(0, 1fr);
    gap: 0.25rem 0.75rem;
    padding: 0.7rem 0.25rem;
  }

  .comarca {
    grid-column: 2;
    font-size: 0.8rem;
  }

  .poblacio {
    display: none;
  }

  .pilot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  margin-top: 2rem;
  padding: 1.1rem 1.25rem;
  background: var(--ink);
  color: var(--paper);
  text-decoration: none;
  border: 1px solid var(--ink);
}

.pilot:hover,
.pilot:focus-visible {
  background: var(--paper);
  color: var(--ink);
}

.pilot-text {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.35rem 0.9rem;
}

.pilot-etiqueta {
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
}

.pilot-nom {
  font-family: var(--display);
  font-size: 1.25rem;
  font-weight: 700;
}

.pilot-xifres {
  font-size: 0.78rem;
  opacity: 0.8;
}

.pilot-fletxa {
  font-size: 1.4rem;
}

.badge {
  margin-left: 0.5rem;
  padding: 0.1rem 0.4rem;
  border: 1px solid var(--accent);
  color: var(--accent);
  font-size: 0.68rem;
  font-weight: 500;
  vertical-align: middle;
  white-space: nowrap;
}

.recompte {
    margin-left: 0;
  }
}
</style>
