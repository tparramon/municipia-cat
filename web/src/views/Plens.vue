<script setup>
// Els plens i les juntes de govern de qualsevol ajuntament, amb la mateixa
// forma. Cada ajuntament ho publica com vol (una DataTable, una llista per
// anys, una carpeta de PDFs); el que es veu aqui surt de `plens.json`, que ja
// ha passat per la plantilla d'estandarditzacio.
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { formataData, formataNombre } from '@/lib/dades.js'

const props = defineProps({
  ine: { type: String, required: true },
})

const dades = ref(null)
const carregant = ref(true)
const error = ref(null)
const filtreAny = ref(null)
const filtreOrgan = ref(null)
const consulta = ref('')
const oberts = ref(new Set())

onMounted(async () => {
  try {
    const resposta = await fetch(`/text/${props.ine}/plens.json`)
    if (!resposta.ok) {
      dades.value = null
      return
    }
    dades.value = await resposta.json()
  } catch (e) {
    error.value = String(e)
  } finally {
    carregant.value = false
  }
})

const sessions = computed(() => dades.value?.sessions ?? [])
const nom = computed(() => dades.value?.municipi?.nom ?? '')
const anyos = computed(() => Object.keys(dades.value?.resum?.anys ?? {}).filter((a) => /^\d{4}$/.test(a)))
const organs = computed(() => [...new Set(sessions.value.map((s) => s.organ).filter(Boolean))].sort())

function normalitza(text) {
  return String(text ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
}

const visibles = computed(() => {
  const agulla = normalitza(consulta.value.trim())
  return sessions.value.filter((s) => {
    if (filtreAny.value && s.any !== filtreAny.value) return false
    if (filtreOrgan.value && s.organ !== filtreOrgan.value) return false
    if (!agulla) return true
    const palla = normalitza(
      [s.numero, s.lloc, s.tipus, s.ordre_del_dia, ...(s.documents ?? []).map((d) => d.titol)].join(' ')
    )
    return palla.includes(agulla)
  })
})

// Les sessions s'agrupen per any perque es pugui seguir la serie d'un ple any
// a any, que es el que fa un huma quan mira un tauler d'anuncis.
const perAny = computed(() => {
  const grups = new Map()
  for (const sessio of visibles.value) {
    const any = sessio.any ?? 'Sense data'
    if (!grups.has(any)) grups.set(any, [])
    grups.get(any).push(sessio)
  }
  return [...grups.entries()].map(([any, llista]) => ({ any, sessions: llista }))
})

function alterna(id) {
  const nou = new Set(oberts.value)
  if (nou.has(id)) nou.delete(id)
  else nou.add(id)
  oberts.value = nou
}

function curtaData(sessio) {
  if (!sessio.data) return '—'
  return formataData(sessio.data)
}

function teOrdre(sessio) {
  return Boolean(sessio.ordre_del_dia)
}
</script>

<template>
  <div class="marc">
    <p class="tornar">
      <RouterLink :to="`/municipi/${ine}`">Torna a la fitxa del municipi</RouterLink>
    </p>

    <header class="cap">
      <p class="eyebrow">Sessions · codi INE {{ ine }}</p>
      <h1 class="titular">Plens i sessions {{ nom ? `de ${nom}` : '' }}</h1>
      <p v-if="dades?.resum" class="entradeta">
        {{ formataNombre(dades.resum.sessions) }} sessions
        <span class="mono">·</span>
        {{ formataNombre(dades.resum.documents) }} documents enllacats
        <span class="mono">·</span>
        {{ formataNombre(dades.resum.amb_ordre_del_dia) }} amb l'ordre del dia
        <template v-if="anyos.length">
          <span class="mono">·</span> {{ anyos[anyos.length - 1] }}–{{ anyos[0] }}
        </template>
      </p>
      <p class="nota">
        Cada ajuntament publica els plens a la seva manera. Aquí els hem
        estandarditzat: òrgan, número, data, hora, lloc, tipus, ordre del dia i
        documents, amb l'enllaç al text transcrit de cada PDF.
      </p>
    </header>

    <p v-if="carregant" class="buit">Carregant les sessions…</p>

    <template v-else-if="!sessions.length">
      <p class="buit">
        <template v-if="error">
          No s'han pogut carregar les sessions ({{ error }}).
        </template>
        <template v-else>
          Aquest municipi encara no té cap sessió estandarditzada. Pot ser que
          el portal no publiqui els plens en una taula, o que no els publiqui.
          <RouterLink :to="`/municipi/${ine}`">Torna a la fitxa</RouterLink>.
        </template>
      </p>
    </template>

    <template v-else>
      <div class="filtres">
        <div class="anys" role="group" aria-label="Filtra per any">
          <button
            type="button"
            class="any-boto"
            :class="{ actiu: filtreAny === null }"
            @click="filtreAny = null"
          >
            Tots
          </button>
          <button
            v-for="any in anyos"
            :key="any"
            type="button"
            class="any-boto"
            :class="{ actiu: filtreAny === any }"
            @click="filtreAny = filtreAny === any ? null : any"
          >
            {{ any }}
          </button>
        </div>

        <label v-if="organs.length > 1" class="selector">
          <span class="sr-only">Òrgan</span>
          <select v-model="filtreOrgan">
            <option :value="null">Tots els òrgans</option>
            <option v-for="organ in organs" :key="organ" :value="organ">{{ organ }}</option>
          </select>
        </label>

        <label class="cerca">
          <span class="sr-only">Cerca dins de les sessions</span>
          <input v-model="consulta" type="search" placeholder="Cerca número, lloc, ordre del dia…" />
        </label>
      </div>

      <p class="recompte mono">
        {{ visibles.length }} de {{ sessions.length }} sessions
        <template v-if="filtreAny || filtreOrgan || consulta">
          · <button type="button" class="net" @click="filtreAny = null; filtreOrgan = null; consulta = ''">
            treu els filtres
          </button>
        </template>
      </p>

      <section v-for="grup in perAny" :key="grup.any" class="grup">
        <h2 class="any-capitol">
          {{ grup.any }}
          <span class="mono recompte-any">{{ grup.sessions.length }}</span>
        </h2>

        <ul class="sessions">
          <li v-for="sessio in grup.sessions" :key="sessio.id" class="sessio">
            <div class="fila">
              <span class="data mono">{{ curtaData(sessio) }}</span>
              <span v-if="sessio.hora" class="hora mono">{{ sessio.hora }}</span>
              <span class="organ">
                {{ sessio.organ ?? 'Sessió' }}
                <span v-if="sessio.numero" class="numero mono">núm. {{ sessio.numero }}</span>
              </span>
              <span v-if="sessio.tipus" class="tipus" :class="{ extraordinaria: sessio.tipus.includes('extraordin') }">
                {{ sessio.tipus }}
              </span>
              <span v-if="sessio.lloc" class="lloc">{{ sessio.lloc }}</span>
            </div>

            <ul v-if="sessio.documents?.length" class="fitxers">
              <li v-for="fitxer in sessio.documents" :key="fitxer.url">
                <RouterLink
                  v-if="fitxer.id"
                  class="boto-doc"
                  :to="`/municipi/${ine}/document/${encodeURIComponent(fitxer.id)}`"
                >
                  {{ fitxer.titol }}
                  <span class="mono text">text</span>
                </RouterLink>
                <a v-else class="boto-doc extern" :href="fitxer.url" target="_blank" rel="noopener">
                  {{ fitxer.titol }}
                  <span class="mono text">PDF ↗</span>
                </a>
              </li>
            </ul>

            <template v-if="teOrdre(sessio)">
              <button
                type="button"
                class="obre-ordre"
                :aria-expanded="oberts.has(sessio.id)"
                @click="alterna(sessio.id)"
              >
                {{ oberts.has(sessio.id) ? 'Amaga' : 'Mostra' }} l'ordre del dia
              </button>
              <div v-if="oberts.has(sessio.id)" class="ordre">
                <p v-for="(linia, i) in sessio.ordre_del_dia.split('\n')" :key="i">{{ linia }}</p>
              </div>
            </template>
          </li>
        </ul>
      </section>
    </template>
  </div>
</template>

<style scoped>
.tornar {
  margin: 0;
  padding: var(--e-5) 0 0;
  font-size: var(--t-s);
}

.cap {
  padding: var(--e-4) 0 var(--e-5);
  border-bottom: 2px solid var(--ink);
}

.cap .titular {
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  margin: 0.15rem 0 0.6rem;
}

.nota {
  max-width: var(--mesura);
  margin: 0.75rem 0 0;
  font-size: 0.85rem;
  color: var(--ink-soft);
  line-height: 1.5;
}

/* No es diu `.barra`: al full d'estil global `.barra` és la barra d'un
   rànquing, que és negra i fa tota l'alçada, i aquí pintava una banda negra
   darrere els filtres. */
.filtres {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-4);
  align-items: center;
  justify-content: space-between;
  margin: var(--e-5) 0 var(--e-2);
}

.anys {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
}

.any-boto,
.net {
  font: inherit;
  font-family: var(--mono);
  font-size: 0.75rem;
  cursor: pointer;
  background: transparent;
  border: 1px solid var(--rule);
  padding: 0.25rem 0.6rem;
  color: var(--ink-soft);
}

.net {
  border: 0;
  padding: 0;
  color: var(--ink);
  text-decoration: underline;
  text-decoration-color: var(--rule-strong);
}

.any-boto.actiu {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--paper);
}

.selector select,
.cerca input {
  font: inherit;
  font-size: 0.85rem;
  padding: 0.35rem 0.6rem;
  border: 1px solid var(--rule-strong);
  background: var(--paper-alt);
  color: var(--ink);
}

.cerca input {
  min-width: 18rem;
}

.selector select:focus,
.cerca input:focus {
  outline: 2px solid var(--groc);
  outline-offset: 1px;
}

.recompte {
  font-size: 0.72rem;
  color: var(--ink-faint);
  margin: 0 0 1.5rem;
}

.grup {
  margin-bottom: 2.5rem;
}

.any-capitol {
  font-size: 0.8rem;
  font-family: var(--mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-faint);
  border-bottom: 1px solid var(--rule);
  padding-bottom: 0.4rem;
  margin: 0 0 0.75rem;
}

.recompte-any {
  margin-left: 0.5rem;
  font-weight: 400;
}

.sessions {
  list-style: none;
  margin: 0;
  padding: 0;
}

.sessio {
  padding: 0.85rem 0;
  border-bottom: 1px solid var(--rule);
}

.fila {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.35rem 0.85rem;
}

.data {
  font-size: 0.8rem;
  min-width: 9.5rem;
  color: var(--ink);
}

.hora {
  font-size: 0.8rem;
  color: var(--ink-soft);
}

.organ {
  font-weight: 600;
  font-size: 0.95rem;
}

.numero {
  font-weight: 400;
  font-size: 0.75rem;
  color: var(--ink-faint);
  margin-left: 0.35rem;
}

.tipus {
  font-family: var(--mono);
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  border: 1px solid var(--rule-strong);
  padding: 0.05rem 0.4rem;
  color: var(--ink-soft);
}

.tipus.extraordinaria {
  background: var(--groc);
  border-color: var(--groc);
  color: var(--negre);
}

.lloc {
  font-size: 0.8rem;
  color: var(--ink-faint);
}

.fitxers {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 0.5rem 0 0;
  padding: 0;
}

.boto-doc {
  display: inline-flex;
  align-items: baseline;
  gap: 0.4rem;
  font-size: 0.8rem;
  color: var(--ink);
  border-bottom: 1px solid var(--rule-strong);
  text-decoration: none;
  padding-bottom: 0.1rem;
}

.boto-doc:hover {
  border-bottom-color: var(--accent);
}

.boto-doc .text {
  font-size: 0.65rem;
  color: var(--ink-faint);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.obre-ordre {
  font: inherit;
  font-family: var(--mono);
  font-size: 0.7rem;
  background: transparent;
  border: 0;
  padding: 0.35rem 0 0;
  color: var(--ink-faint);
  text-decoration: underline;
  cursor: pointer;
}

.ordre {
  margin: 0.6rem 0 0;
  padding: 0.75rem 0.9rem;
  background: var(--paper-alt);
  border-left: 3px solid var(--groc);
  font-size: 0.85rem;
  line-height: 1.55;
}

.ordre p {
  margin: 0 0 0.35rem;
}

.ordre p:last-child {
  margin-bottom: 0;
}

.buit {
  padding: 2rem 0;
  color: var(--ink-soft);
}

</style>
