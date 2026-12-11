<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import directori from '@dades/municipis.json'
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
            <span class="nom">{{ municipi.nom }}</span>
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

  .recompte {
    margin-left: 0;
  }
}
</style>
