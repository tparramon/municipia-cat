<script setup>
// Els plens i les juntes de govern de qualsevol ajuntament, amb la mateixa
// forma. Cada ajuntament ho publica com vol (una DataTable, una llista per
// anys, una carpeta de PDFs); el que es veu aqui surt de `plens.json`, que ja
// ha passat per la plantilla d'estandarditzacio.
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import directori from '@dades/municipis.json'
import { formataData, formataNombre } from '@/lib/dades.js'
import { minimLegalPlens, normalitzaOrgan, teActa, NOMS_ORGAN } from '@/lib/estat.js'
import { carregaJson } from '@/lib/carrega.js'
import { actualitzaMetadades, ORIGEN } from '@/lib/seo.js'
import EnllacExtern from '@/components/EnllacExtern.vue'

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

const municipi = computed(() => directori.municipis.find((m) => m.ine === props.ine))
const anyActual = new Date().getFullYear()

onMounted(async () => {
  try {
    dades.value = await carregaJson(`/text/${props.ine}/plens.json`)
  } catch (e) {
    error.value = String(e)
  } finally {
    carregant.value = false
  }
  if (municipi.value) {
    const nom = municipi.value.nom
    actualitzaMetadades({
      title: `Plens i sessions de ${nom} (${municipi.value.comarca}) · MunicipIA`,
      description: `Les sessions del Ple i dels òrgans de govern de ${nom} (${municipi.value.comarca}): dates, tipus de sessió, documents enllaçats i el mínim legal de l’article 46.2.a LBRL.`,
      url: `${ORIGEN}/municipi/${props.ine}/plens`,
    })
  }
})

const sessions = computed(() => dades.value?.sessions ?? [])
const nom = computed(() => dades.value?.municipi?.nom ?? '')
const anyos = computed(() => Object.keys(dades.value?.resum?.anys ?? {}).filter((a) => /^\d{4}$/.test(a)))
// L'òrgan arriba normalitzat de l'índex (`ple`, `junta-govern`, `comissio`,
// `altre`); el text original es conserva per si no hi és.
function organDe(sessio) {
  return sessio.organ_normalitzat ?? normalitzaOrgan(sessio.organ)
}

const organs = computed(() => {
  const vistos = new Set(sessions.value.map((s) => organDe(s)))
  return [...vistos].sort()
})

function nomOrgan(organ) {
  return NOMS_ORGAN[organ] ?? organ
}

// El mínim legal de l'article 46.2.a LBRL depèn de la població del municipi.
const poblacio = computed(() => Number(municipi.value?.poblacio) || 0)
const minimLegal = computed(() => minimLegalPlens(poblacio.value))

// Només les sessions amb acta compten per al mínim legal: l'índex també porta
// les convocatòries, que són sessions convocades i no pas celebrades.
const sessionsPleAnyActual = computed(
  () =>
    sessions.value.filter(
      (s) =>
        organDe(s) === 'ple' &&
        teActa(s) &&
        s.any === String(anyActual) &&
        !/extraord|urgent/i.test(String(s.tipus ?? ''))
    ).length
)

const ultimaSessioPle = computed(() => {
  const dates = sessions.value
    .filter(
      (s) =>
        organDe(s) === 'ple' &&
        teActa(s) &&
        /^\d{4}-\d{2}-\d{2}$/.test(String(s.data ?? ''))
    )
    .map((s) => s.data)
    .sort()
  return dates.at(-1) ?? null
})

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
    if (filtreOrgan.value && organDe(s) !== filtreOrgan.value) return false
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

// ---- Cronologia per any i mes (issue #72) ----
//
// Un punt per sessió del Ple: negre si és ordinària, groc si és extraordinària.
// La línia vermella és el mínim legal de sessions ordinàries de l'any.
const MESOS = ['gen', 'feb', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'oct', 'nov', 'des']

const cronologia = computed(() => {
  const perAny = new Map()
  for (const s of sessions.value) {
    if (organDe(s) !== 'ple' || !teActa(s)) continue
    if (!/^\d{4}$/.test(String(s.any ?? ''))) continue
    const any = String(s.any)
    const mes = Number(String(s.data ?? '').slice(5, 7)) - 1
    if (mes < 0 || mes > 11) continue
    if (!perAny.has(any)) {
      perAny.set(any, {
        any,
        mesos: Array.from({ length: 12 }, () => ({ ordinaria: 0, extraordinaria: 0 })),
        ordinaries: 0,
        total: 0,
      })
    }
    const entrada = perAny.get(any)
    const extraordinaria = /extraord|urgent/i.test(String(s.tipus ?? ''))
    entrada.mesos[mes][extraordinaria ? 'extraordinaria' : 'ordinaria'] += 1
    if (extraordinaria) entrada.total += 1
    else {
      entrada.ordinaries += 1
      entrada.total += 1
    }
  }
  return [...perAny.values()]
    .sort((a, b) => b.any.localeCompare(a.any))
    .slice(0, 14)
    .map((a) => ({ ...a, compleix: a.ordinaries >= minimLegal.value }))
})

function mesComplet(any, i) {
  return `${MESOS[i]} ${any}`
}

function ariaMes(any, i, cel) {
  const total = cel.ordinaria + cel.extraordinaria
  if (!total) return `${mesComplet(any, i)}: cap sessió`
  return `${mesComplet(any, i)}: ${cel.ordinaria} ordinàries i ${cel.extraordinaria} extraordinàries`
}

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
      <p class="eyebrow">Sessions del ple (INE {{ ine }})</p>
      <h1 class="titular">Plens i sessions {{ nom ? `de ${nom}` : '' }}</h1>
      <p v-if="dades?.resum" class="entradeta">
        {{ formataNombre(dades.resum.sessions) }} sessions
        <span class="mono">·</span>
        {{ formataNombre(dades.resum.documents) }} documents enllacats
        <span class="mono">·</span>
        {{ formataNombre(dades.resum.amb_ordre_del_dia) }} amb l'ordre del dia
        <template v-if="anyos.length">
          <span class="mono">·</span> {{ anyos[0] }}–{{ anyos[anyos.length - 1] }}
        </template>
      </p>
      <p v-if="ultimaSessioPle" class="minim">
        Últim ple: <strong>{{ formataData(ultimaSessioPle) }}</strong> ·
        {{ sessionsPleAnyActual }} {{ sessionsPleAnyActual === 1 ? 'sessió ordinària' : 'sessions ordinàries' }}
        el {{ anyActual }} (mínim legal: {{ minimLegal }}).
      </p>
      <p class="nota">
        Cada ajuntament publica els plens a la seva manera. Aquí els hem
        estandarditzat: òrgan, número, data, hora, lloc, tipus, ordre del dia i
        documents, amb l'enllaç al text transcrit de cada PDF.
      </p>
    </header>

    <section v-if="cronologia.length" class="cronologia" aria-labelledby="cronologia-titol">
      <div class="cap-seccio">
        <h2 id="cronologia-titol" class="subtitular">Cronologia dels plens</h2>
        <p class="nota-dades">
          Un punt per sessió del Ple, per mes: negre si és ordinària i groc si és
          extraordinària. La línia vermella de sota cada any és el mínim legal
          de sessions ordinàries segons la població ({{ formataNombre(poblacio) }}
          habitants: {{ minimLegal }} l’any).
        </p>
      </div>
      <ol class="crono-anys">
        <li v-for="any in cronologia" :key="any.any" :class="{ incompleix: !any.compleix }">
          <div class="crono-cap">
            <span class="crono-any mono">{{ any.any }}</span>
            <span class="crono-recompte mono">
              {{ any.ordinaries }} {{ any.ordinaries === 1 ? 'ordinària' : 'ordinàries' }}
              <template v-if="any.total - any.ordinaries">
                · {{ any.total - any.ordinaries }} extraordinàries
              </template>
            </span>
          </div>
          <ol class="crono-mesos">
            <li
              v-for="(cel, i) in any.mesos"
              :key="i"
              class="crono-mes"
              :aria-label="ariaMes(any.any, i, cel)"
              :title="ariaMes(any.any, i, cel)"
            >
              <span class="crono-punts" aria-hidden="true">
                <span
                  v-for="n in cel.ordinaria"
                  :key="`o${n}`"
                  class="punt ordinaria"
                ></span>
                <span
                  v-for="n in cel.extraordinaria"
                  :key="`e${n}`"
                  class="punt extraordinaria"
                ></span>
              </span>
              <span class="crono-mes-nom mono" aria-hidden="true">{{ MESOS[i] }}</span>
            </li>
          </ol>
          <div class="crono-minim" aria-hidden="true">
            <span class="crono-minim-marca"></span>
            <span class="crono-minim-text mono">mínim legal: {{ minimLegal }}</span>
          </div>
        </li>
      </ol>
    </section>

    <p v-if="carregant" class="buit" role="status">Carregant les sessions…</p>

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
            <option v-for="organ in organs" :key="organ" :value="organ">{{ nomOrgan(organ) }}</option>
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
            Neteja els filtres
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
                <EnllacExtern v-else class="boto-doc extern" :href="fitxer.url">
                  {{ fitxer.titol }}
                  <span class="mono text">PDF</span>
                </EnllacExtern>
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
  padding: var(--e-5) 0 var(--e-5);
  border-bottom: 2px solid var(--ink);
}

.cap .titular {
  font-size: clamp(1.625rem, 2.2vw, 2.125rem);
  margin: 0;
}

.nota {
  max-width: var(--mesura);
  margin: var(--e-4) 0 0;
  font-size: var(--t-s);
  color: var(--ink-soft);
  line-height: 1.6;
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
  font-size: var(--t-xs);
  cursor: pointer;
  background: var(--paper-alt);
  border: 1px solid var(--rule-strong);
  border-radius: var(--r-p);
  padding: 0.35rem 0.8rem;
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
  font-size: var(--t-s);
  min-height: 44px;
  padding: 0.55rem 0.8rem;
  border: 1px solid var(--rule-strong);
  border-radius: var(--radi);
  background: var(--paper-alt);
  color: var(--ink);
}

.cerca input {
  min-width: 20rem;
}

.selector select:focus-visible,
.cerca input:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 1px;
}

.recompte {
  font-size: var(--t-xs);
  color: var(--ink-faint);
  margin: 0 0 var(--e-5);
}

.grup {
  margin-bottom: var(--e-6);
}

.any-capitol {
  font-size: var(--t-m);
  font-weight: 700;
  color: var(--ink);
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
  padding: var(--e-4) 0;
  border-bottom: 1px solid var(--rule);
}

.fila {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.35rem 0.85rem;
}

.data {
  font-size: var(--t-xs);
  min-width: 9.5rem;
  color: var(--ink);
}

.hora {
  font-size: var(--t-xs);
  color: var(--ink-soft);
}

.organ {
  font-weight: 600;
  font-size: var(--t-m);
}

.numero {
  font-weight: 400;
  font-size: var(--t-xs);
  color: var(--ink-faint);
  margin-left: 0.35rem;
}

.tipus {
  font-size: var(--t-2xs);
  font-weight: 600;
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
  font-size: var(--t-xs);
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
  font-size: var(--t-xs);
  color: var(--ink);
  border-bottom: 1px solid var(--rule-strong);
  text-decoration: none;
  padding-bottom: 0.1rem;
}

.boto-doc:hover {
  border-bottom-color: var(--accent);
}

.boto-doc .text {
  font-size: var(--t-2xs);
  font-weight: 600;
  color: var(--ink-faint);
}

.obre-ordre {
  font: inherit;
  font-family: var(--mono);
  font-size: var(--t-2xs);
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
  font-size: var(--t-s);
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


/* ---- Cronologia ---- */

.cronologia {
  margin: var(--e-5) 0 0;
}

.minim {
  margin: 0.75rem 0 0;
  font-size: var(--t-s);
  color: var(--ink);
}

.crono-anys {
  list-style: none;
  margin: 0;
  padding: 0;
}

.crono-anys > li {
  padding: var(--e-3) 0;
  border-bottom: var(--vora);
}

.crono-cap {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--e-3);
  margin-bottom: var(--e-1);
}

.crono-any {
  font-weight: 700;
  font-size: var(--t-s);
}

.crono-recompte {
  font-size: var(--t-2xs);
  color: var(--ink-faint);
}

.crono-anys > li.incompleix .crono-recompte {
  color: var(--accent);
}

.crono-mesos {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 2px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.crono-mes {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  min-height: 2.4rem;
  padding: 2px 1px;
  background: color-mix(in srgb, var(--rule) 35%, transparent);
}

.crono-punts {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2px;
  min-height: 0.85rem;
  align-content: flex-start;
}

.punt {
  display: block;
  width: 0.55rem;
  height: 0.55rem;
  border: 1px solid var(--ink);
}

.punt.ordinaria {
  background: var(--ink);
}

.punt.extraordinaria {
  background: var(--groc);
}

.crono-mes-nom {
  font-size: var(--t-2xs);
  color: var(--ink-faint);
  line-height: 1;
}

.crono-minim {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--e-2);
  margin-top: 3px;
}

.crono-minim-marca {
  flex: 1;
  height: 0;
  border-top: 2px solid var(--vermell);
}

.crono-minim-text {
  font-size: var(--t-2xs);
  color: var(--accent);
  white-space: nowrap;
}

.crono-anys > li.compleix .crono-minim-marca {
  border-color: var(--rule-strong);
}

.crono-anys > li.compleix .crono-minim-text {
  color: var(--ink-faint);
}

@media (max-width: 640px) {
  .crono-mes-nom {
    display: none;
  }

  .crono-mes {
    min-height: 1.2rem;
  }

  .any-boto {
    min-height: 44px;
  }
}
</style>
