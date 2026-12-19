<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import directori from '@dades/municipis.json'
import { resums } from '@/lib/resums.js'
import { formataData, formataNombre } from '@/lib/dades.js'
import { documentsDe, metriquesDe } from '@/lib/ooff.js'
import { nomTipus } from '@/lib/tipus.js'
import { coberturaDe, nivellPuntuacio } from '@/lib/puntuacio.js'
import { contextComarca } from '@/lib/comarques.js'
import { desaVisitat } from '@/lib/memoria.js'
import Barres from '@/components/Barres.vue'

const props = defineProps({
  ine: { type: String, required: true },
})

const municipi = computed(() => directori.municipis.find((m) => m.ine === props.ine))
const dades = ref(null)
const carregat = ref(false)
const metriques = ref(null)

onMounted(async () => {
  dades.value = await documentsDe(props.ine)
  carregat.value = true
  // La cronologia va en un fitxer propi i petit: la genera una feina per
  // municipi quan canvien les seves dades, no el desplegament sencer. Si encara
  // no hi és, la secció no es pinta i la fitxa no queda a mitges.
  metriques.value = await metriquesDe(props.ine)
})

// La sèrie per any, a punt per a `Barres`: una barra per any i, si l'any no té
// cap document dins la sèrie, una barra ratllada (un forat, no un zero).
const anysPublicacio = computed(() => {
  const m = metriques.value
  if (!m || !m.anys?.length) return []
  const perAny = new Map(m.anys.map((x) => [x.any, x.documents]))
  const forats = new Set(m.forats ?? [])
  const items = []
  for (let any = m.anys[0].any; any <= m.anys[m.anys.length - 1].any; any += 1) {
    const n = perAny.get(any) ?? 0
    items.push({
      nom: String(any),
      valor: n,
      text: forats.has(any) ? 'cap' : formataNombre(n),
      buit: forats.has(any),
    })
  }
  return items
})

const resum = computed(() => dades.value?.resum ?? null)

// On és aquest municipi dins de la seva comarca: posició, mitjana i veïns. Surt
// del mateix resum que la resta de la fitxa, sumat per comarca.
const context = computed(() =>
  municipi.value
    ? contextComarca({
        ine: props.ine,
        comarca: municipi.value.comarca,
        municipis: directori.municipis,
        resums,
      })
    : null
)

// Els últims municipis oberts surten a la portada. Només es desa al navegador.
onMounted(() => {
  if (municipi.value) desaVisitat(municipi.value.ine, municipi.value.nom)
})

// Anys sencers des d'una data ISO. S'usa amb la data propia de l'ajuntament i
// amb la del portal sencer, que no sempre son la mateixa.
function anysDesDe(iso) {
  if (!iso) return null
  const [any, mes, dia] = iso.split('-').map(Number)
  const avui = new Date()
  let n = avui.getFullYear() - any
  if (avui.getMonth() + 1 < mes || (avui.getMonth() + 1 === mes && avui.getDate() < dia)) n -= 1
  return Math.max(n, 0)
}

const anys = computed(() => anysDesDe(resum.value?.actualitzat))
const anysPropi = computed(() => anysDesDe(resum.value?.actualitzat_propi))

const pctAntigues = computed(() => {
  const ambData = resum.value?.seccions_amb_data
  if (!ambData) return null
  return Math.round(((resum.value.seccions_antigues ?? 0) / ambData) * 100)
})

// Que hi ha publicat: els documents amb text de cada tipus, de mes a menys.
// Es la manera mes rapida de veure de que va aquest portal abans d'obrir res.
const perTipus = computed(() =>
  Object.entries(resum.value?.per_tipus ?? {})
    .map(([id, n]) => ({ id, nom: nomTipus(id), n }))
    .sort((a, b) => b.n - a.n)
)
// Les barres del component necessiten nom, valor i text; el màxim el calcula ell.
const barresTipus = computed(() =>
  perTipus.value.map((t) => ({ nom: t.nom, valor: t.n, text: formataNombre(t.n) }))
)

// Mateixa vara que a la portada: cap municipi té tracte especial.
const nivell = computed(() => (resum.value ? nivellPuntuacio(resum.value) : null))

// Percentatge de seccions amb documents. És una dada de context (quant s'ha
// cobert del catàleg), no el número que ordena: això són els punts.
const cobertura = computed(() => (resum.value ? coberturaDe(resum.value) : 0))

// El detall dels punts, en paraules: un 87 de profunditat no diu res si no és
// al costat del que mesura.
const mitjanaPerSeccio = computed(() => {
  const seccions = resum.value?.amb_dades ?? 0
  if (!seccions) return '0'
  return (Math.round(((resum.value?.documents ?? 0) / seccions) * 10) / 10)
    .toString()
    .replace('.', ',')
})

const textActualitat = computed(() => {
  const n = anysPropi.value
  if (n === null) return 'sense data declarada'
  if (n === 0) return 'publica aquest any'
  return n === 1 ? 'fa 1 any' : `fa ${n} anys`
})
// Una secció té text quan l'índex diu `amb-dades`. Comptar-la només perquè té
// documents enllistats (el planejament del RPUC en té 135 a tots els municipis,
// sense transcriure) feia que la suma de les famílies no quadrés amb el resum.
function teText(seccio) {
  return seccio.estat === 'amb-dades'
}

// Té documents enllistats encara que no n'hagi pogut transcriure cap. La fitxa
// l'ha de poder obrir: la secció d'urbanisme de qualsevol municipi seria morta
// tot i tenir-hi quaranta documents transcrits.
function teDocuments(seccio) {
  return (seccio.n ?? 0) > 0
}

const families = computed(() =>
  (dades.value?.families ?? []).map((f) => {
    const seccions = f.blocs.flatMap((b) => b.seccions.map((s) => ({ ...s, bloc: b })))
    return {
      ...f,
      seccions,
      ambDades: seccions.filter(teText).length,
    }
  })
)

function percent(part, total) {
  if (!total) return 0
  return Math.round((part / total) * 100)
}

const json = computed(() =>
  municipi.value ? JSON.stringify(municipi.value, null, 2) : ''
)
const copiat = ref(false)

async function copia() {
  try {
    await navigator.clipboard.writeText(json.value)
    copiat.value = true
    setTimeout(() => {
      copiat.value = false
    }, 2000)
  } catch {
    copiat.value = false
  }
}

// Compartir la fitxa: l'enllaç és la mateixa adreça, no cal cap servei.
const enllacCopiat = ref(false)

async function copiaEnllac() {
  try {
    await navigator.clipboard.writeText(window.location.href)
    enllacCopiat.value = true
    setTimeout(() => {
      enllacCopiat.value = false
    }, 2000)
  } catch {
    enllacCopiat.value = false
  }
}
</script>

<template>
  <div class="marc">
    <p class="tornar">
      <RouterLink to="/">Torna al directori</RouterLink>
    </p>

    <template v-if="municipi">
      <header class="fitxa-cap">
        <p class="eyebrow">Municipi · codi INE {{ municipi.ine }}</p>
        <h1 class="titular">{{ municipi.nom }}</h1>
        <p class="ubicacio">
          {{ municipi.comarca }} · {{ municipi.provincia }}
          <span v-if="municipi.poblacio">
            · {{ formataNombre(municipi.poblacio) }} habitants
            <span v-if="municipi.any_poblacio" class="any">({{ municipi.any_poblacio }})</span>
          </span>
        </p>

        <div v-if="nivell" class="nivell-fitxa">
          <p class="nivell-linia">
            <span class="nivell-etiqueta mono" :class="nivell.clau">{{ nivell.nom }}</span>
            <span class="nivell-punts mono">{{ nivell.punts }}<span class="sobre">/100</span></span>
            <span class="nivell-text">{{ nivell.descripcio }}</span>
          </p>
          <dl class="nivell-detall">
            <div>
              <dt>Amplada</dt>
              <dd><span class="mono">{{ nivell.amplada }}</span> {{ resum.amb_dades }} de {{ resum.seccions }} seccions</dd>
            </div>
            <div>
              <dt>Profunditat</dt>
              <dd><span class="mono">{{ nivell.profunditat }}</span> {{ mitjanaPerSeccio }} documents per secció</dd>
            </div>
            <div>
              <dt>Volum</dt>
              <dd><span class="mono">{{ nivell.volum }}</span> {{ formataNombre(resum.documents) }} documents</dd>
            </div>
            <div>
              <dt>Actualitat</dt>
              <dd><span class="mono">{{ nivell.actualitat }}</span> {{ textActualitat }}</dd>
            </div>
          </dl>
        </div>

        <div class="accions-cap">
          <a
            v-if="dades"
            class="boto-fort"
            :href="dades.portal.url"
            target="_blank"
            rel="noopener"
          >
            Portal de transparència oficial ↗
          </a>
          <a
            v-if="municipi.web"
            class="boto-pla"
            :href="municipi.web"
            target="_blank"
            rel="noopener"
          >
            Web de l'ajuntament ↗
          </a>
          <RouterLink
            v-if="resum?.sessions"
            class="boto-fort"
            :to="`/municipi/${municipi.ine}/plens`"
          >
            Plens i sessions ({{ formataNombre(resum.sessions) }})
          </RouterLink>
          <RouterLink
            v-if="resum?.documents"
            class="boto-pla"
            :to="`/cerca?municipi=${municipi.ine}`"
          >
            Cerca dins del text
          </RouterLink>
          <button type="button" class="boto-pla" @click="copiaEnllac">
            {{ enllacCopiat ? 'Enllaç copiat' : 'Comparteix aquesta fitxa' }}
          </button>
        </div>
      </header>

      <section v-if="resum" class="cobertura">
        <div class="cobertura-xifres">
          <p>
            <strong>{{ formataNombre(resum.documents) }}</strong> documents amb text
          </p>
          <p>
            <strong>{{ resum.amb_dades }}</strong> de {{ resum.seccions }} seccions amb documents
          </p>
          <p v-if="resum.amb_pagina">
            <strong>{{ resum.amb_pagina }}</strong> més només amb text de la pàgina oficial
          </p>
          <p v-if="resum.pagina_buida" class="forat">
            <strong>{{ formataNombre(resum.pagina_buida) }}</strong> amb la pàgina oficial en
            blanc
          </p>
          <p>
            <strong>{{ formataNombre(resum.pagines) }}</strong> pàgines transcrites
          </p>
          <!-- La data que importa es la que posa l'ajuntament. La del portal
               sencer la sol fixar un dataset que es refresca sol. -->
          <p
            v-if="resum.actualitzat_propi"
            class="manteniment"
            :class="{ oblidat: anysPropi >= 3 }"
          >
            <strong>{{ formataData(resum.actualitzat_propi) }}</strong>
            darrera actualització feta per l'ajuntament
            <span v-if="anysPropi >= 1" class="anys">(fa {{ anysPropi }} anys)</span>
          </p>
          <p v-else-if="resum.actualitzat" class="manteniment" :class="{ oblidat: anys >= 3 }">
            <strong>{{ formataData(resum.actualitzat) }}</strong>
            darrera actualització del portal
            <span v-if="anys >= 1" class="anys">(fa {{ anys }} anys)</span>
          </p>
          <p
            v-if="resum.actualitzat_extern && resum.actualitzat_extern !== resum.actualitzat_propi"
            class="manteniment nota"
          >
            Les seccions que venen d'un dataset oficial es refresquen totes soles<template
              v-if="resum.actualitzat"
            > (la més recent, {{ formataData(resum.actualitzat) }})</template>.
          </p>
          <p v-if="pctAntigues" class="manteniment">
            <strong>{{ pctAntigues }}%</strong> de les seccions amb data no s'han tocat des de
            2019
          </p>
        </div>
        <div
          class="portal-barra"
          role="img"
          :aria-label="`${resum.amb_dades} de ${resum.seccions} seccions amb dades`"
        >
          <span :style="{ width: `${percent(resum.amb_dades, resum.seccions)}%` }"></span>
        </div>
        <p class="peu-cobertura mono">
          revisat {{ formataData(dades.revisat) }} · les seccions sense dades s'enllacen al portal oficial
        </p>
      </section>

      <section v-if="metriques" class="cronologia" aria-labelledby="cronologia-titol">
        <header class="cap-seccio">
          <h2 id="cronologia-titol" class="subtitular">Quan publica</h2>
          <p class="cronologia-nota">
            Documents amb data, any a any, del primer a l'últim.
            <template v-if="metriques.sense_data">
              {{ formataNombre(metriques.sense_data) }} dels
              {{ formataNombre(metriques.total) }} no porten data i no entren a la sèrie.
            </template>
          </p>
        </header>
        <div class="cobertura-xifres">
          <p v-if="metriques.primer">
            <strong>{{ metriques.primer.slice(0, 4) }}</strong> primer document
          </p>
          <p v-if="metriques.ultim">
            <strong>{{ metriques.ultim.slice(0, 4) }}</strong> darrer document
          </p>
          <p>
            <strong>{{ Math.round((metriques.cobertura_data ?? 0) * 100) }}%</strong> dels
            documents porten data
          </p>
          <p v-if="metriques.forats?.length" class="forat">
            <strong>{{ metriques.forats.length }}</strong> any(s) sense cap document:
            <span class="mono">{{ metriques.forats.join(', ') }}</span>
          </p>
        </div>
        <Barres :items="anysPublicacio" llargues etiqueta="Documents publicats per any" />
      </section>

      <section v-if="context && resum" class="context" aria-labelledby="context-titol">
        <div class="cap-seccio">
          <div class="context-cap">
            <p class="etiqueta">La comarca</p>
            <h2 id="context-titol" class="subtitular">{{ context.comarca }}</h2>
          </div>
          <p class="nota-dades">
            Les mateixes xifres que a dalt, comparades amb els
            {{ formataNombre(context.ambDocuments) }} municipis de la comarca
            que tenen documents transcrits. No és un rànquing de mèrits: és per
            saber si aquest portal és com els del costat o fa una altra cosa.
          </p>
        </div>

        <dl class="context-xifres">
          <div v-if="context.ambDocuments > 1">
            <dt>Documents</dt>
            <dd class="context-valor mono">{{ formataNombre(resum.documents) }}</dd>
            <dd class="context-nota">
              mitjana de la comarca: {{ formataNombre(context.mitjanaDocuments) }}
            </dd>
          </div>
          <div v-if="nivell">
            <dt>Cobertura</dt>
            <dd class="context-valor mono">{{ cobertura }}%</dd>
            <dd v-if="context.revisats > 1" class="context-nota">
              mitjana: {{ context.mitjanaCobertura }}%
            </dd>
            <dd v-else class="context-nota">cap altre portal de la comarca revisat</dd>
          </div>
          <div v-if="context.posicio && context.ambDocuments > 2">
            <dt>Posició</dt>
            <dd class="context-valor mono">
              {{ context.posicio }}<span class="de"> de {{ context.ambDocuments }}</span>
            </dd>
            <dd class="context-nota">municipis de la comarca amb documents</dd>
          </div>
        </dl>

        <div v-if="context.veins.length" class="context-veins">
          <p class="etiqueta">A la mateixa comarca, amb documents</p>
          <ul>
            <li v-for="vei in context.veins" :key="vei.ine">
              <RouterLink :to="`/municipi/${vei.ine}`">
                {{ vei.nom }}
                <span class="mono">{{ formataNombre(vei.documents) }}</span>
              </RouterLink>
            </li>
          </ul>
        </div>
      </section>

      <section v-if="perTipus.length" class="publica" aria-labelledby="publica-titol">
        <div class="cap-seccio">
          <h2 id="publica-titol" class="subtitular">Què hi ha publicat</h2>
          <p class="nota-dades">
            Documents amb text per tipus.
            <template v-if="resum.tipus_dominant">
              El més nombrós: <strong>{{ resum.tipus_dominant.nom }}</strong>
              ({{ formataNombre(resum.tipus_dominant.documents) }}).
            </template>
          </p>
        </div>
        <Barres :items="barresTipus" etiqueta="Documents per tipus" llargues />
      </section>

      <section v-if="dades" class="portal">
        <header class="portal-cap">
          <h2 class="subtitular">El portal, secció a secció</h2>
          <p class="entradeta">
            La mateixa estructura que el portal de transparència de l'Ajuntament.
            Quan tenim el text, s'obre aquí; quan no, hi ha l'enllaç a la font oficial.
          </p>
        </header>

        <details
          v-for="familia in families"
          :key="familia.id"
          class="familia"
          :open="familia.ambDades > 0"
        >
          <summary>
            <span class="familia-nom">{{ familia.nom }}</span>
            <span class="familia-recompte mono">
              <template v-if="familia.ambDades">
                {{ familia.ambDades }}/{{ familia.seccions.length }} amb dades
              </template>
              <template v-else>sense dades</template>
            </span>
          </summary>

          <div class="familia-cos">
            <div v-for="bloc in familia.blocs" :key="bloc.id" class="bloc-portal">
              <h3 class="bloc-nom">{{ bloc.nom }}</h3>
              <ul class="seccions">
                <li
                  v-for="seccio in bloc.seccions"
                  :key="seccio.id"
                  class="seccio"
                  :class="{
                    'amb-dades': teText(seccio),
                    'amb-documents': teDocuments(seccio),
                    'amb-pagina': seccio.estat === 'amb-pagina',
                    'pagina-buida': seccio.estat === 'pagina-buida',
                    'sense-text': seccio.estat === 'sense-text',
                  }"
                >
                  <RouterLink
                    v-if="seccio.estat !== 'sense-dades'"
                    class="seccio-nom"
                    :to="`/municipi/${ine}/seccio/${seccio.slug}`"
                  >
                    {{ seccio.nom }}
                  </RouterLink>
                  <span v-else class="seccio-nom">{{ seccio.nom }}</span>

                  <span v-if="seccio.n" class="seccio-n mono">
                    {{ formataNombre(seccio.n) }}
                    {{ seccio.mode === 'taula' ? (seccio.n === 1 ? 'fila' : 'files') : seccio.n === 1 ? 'doc' : 'docs' }}
                  </span>
                  <span v-else-if="seccio.estat === 'amb-pagina'" class="seccio-n mono">
                    text
                  </span>
                  <span v-else-if="seccio.estat === 'pagina-buida'" class="seccio-n mono forat">
                    en blanc
                  </span>
                  <span v-else-if="seccio.estat === 'sense-text'" class="seccio-n mono forat">
                    sense text
                  </span>
                  <span v-else class="seccio-n mono forat">—</span>

                  <a
                    class="seccio-fora"
                    :href="seccio.url"
                    target="_blank"
                    rel="noopener"
                    :aria-label="`${seccio.nom} al portal oficial`"
                  >
                    ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </details>
      </section>

      <section v-else-if="carregat" class="bloc">
        <h2 class="subtitular">Documents</h2>
        <div class="targeta buit">
          <p>
            Encara no hi ha documents indexats d'aquest municipi. La canonada
            d'ingesta ja té l'esquema definit, però no s'ha executat.
          </p>
        </div>
      </section>

      <section class="bloc">
        <h2 class="subtitular">Dades oficials</h2>
        <dl class="graella">
          <div>
            <dt>Població</dt>
            <dd>
              {{ formataNombre(municipi.poblacio) }}
              <span v-if="municipi.any_poblacio" class="any">({{ municipi.any_poblacio }})</span>
            </dd>
          </div>
          <div>
            <dt>Comarca</dt>
            <dd>{{ municipi.comarca }}</dd>
          </div>
          <div>
            <dt>Província</dt>
            <dd>{{ municipi.provincia }}</dd>
          </div>
          <div>
            <dt>Codi postal</dt>
            <dd class="mono">{{ municipi.codi_postal ?? '—' }}</dd>
          </div>
          <div>
            <dt>Partit judicial</dt>
            <dd>{{ municipi.partit_judicial ?? '—' }}</dd>
          </div>
          <div>
            <dt>Gentilici</dt>
            <dd>{{ municipi.gentilici ?? '—' }}</dd>
          </div>
        </dl>
      </section>

      <section class="bloc">
        <h2 class="subtitular">Contacte</h2>
        <ul class="contacte">
          <li v-if="municipi.web">
            <span class="etiqueta">Web</span>
            <a :href="municipi.web" target="_blank" rel="noopener">
              {{ municipi.web.replace(/^https?:\/\//, '') }}
            </a>
          </li>
          <li v-if="municipi.correu">
            <span class="etiqueta">Correu</span>
            <a :href="`mailto:${municipi.correu}`">{{ municipi.correu }}</a>
          </li>
        </ul>
      </section>

      <section class="bloc">
        <h2 class="subtitular">Per a agents</h2>
        <p class="entradeta">
          Aquest és el registre del municipi tal com el llegeix un agent d’IA:
          el mateix que hi ha al corpus en text pla.
        </p>
        <div class="codi-capsa">
          <button type="button" class="boto" @click="copia">
            {{ copiat ? 'Copiat' : 'Copia el JSON' }}
          </button>
          <pre class="mono"><code>{{ json }}</code></pre>
        </div>
      </section>
    </template>

    <template v-else>
      <h1 class="titular">No hi ha cap municipi amb el codi {{ ine }}</h1>
      <p class="entradeta">Comprova el codi o torna al directori per triar-ne un.</p>
    </template>
  </div>
</template>

<style scoped>
.tornar {
  margin: 2.5rem 0 0;
  font-size: 0.85rem;
}

.fitxa-cap {
  padding: 2rem 0 1.5rem;
}

.ubicacio {
  margin: 0.6rem 0 0;
  color: var(--ink-soft);
  font-family: var(--display);
  font-size: 1.05rem;
  font-weight: 500;
}

.any {
  color: var(--ink-faint);
  font-size: 0.85rem;
}

.nivell-fitxa {
  margin: var(--e-4) 0 0;
  padding: var(--e-4) 0 0;
  border-top: var(--vora);
}

.nivell-linia {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--e-2) var(--e-3);
  margin: 0;
}

.nivell-etiqueta {
  font-size: var(--t-2xs);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 0.15rem 0.45rem;
  border: 1px solid var(--rule-strong);
  font-weight: 600;
  white-space: nowrap;
}

.nivell-etiqueta.capdavanter {
  background: var(--groc);
  border-color: var(--groc);
  color: var(--negre);
}

.nivell-etiqueta.consolidat {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--paper);
}

.nivell-etiqueta.en-marxa {
  border-color: var(--ink);
  color: var(--ink);
}

.nivell-etiqueta.primera-passa {
  border-color: var(--rule-strong);
  color: var(--ink-soft);
}

.nivell-etiqueta.pendent {
  border-style: dashed;
  border-color: var(--rule-strong);
  color: var(--ink-faint);
}

.nivell-punts {
  font-size: var(--t-xl);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.02em;
}

.nivell-punts .sobre {
  font-size: var(--t-xs);
  font-weight: 400;
  color: var(--ink-faint);
  margin-left: 0.1rem;
}

.nivell-text {
  font-size: var(--t-s);
  color: var(--ink-soft);
  flex: 1 1 22rem;
}

.nivell-detall {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  gap: var(--e-3) var(--e-5);
  margin: var(--e-4) 0 0;
  padding: 0;
}

.nivell-detall div {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.nivell-detall dt {
  font-family: var(--mono);
  font-size: var(--t-2xs);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-faint);
}

.nivell-detall dd {
  margin: 0;
  font-size: var(--t-xs);
  color: var(--ink-soft);
}

.nivell-detall dd .mono {
  display: block;
  font-size: var(--t-m);
  font-weight: 700;
  color: var(--ink);
}

.accions-cap {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.cronologia {
  margin: 2.5rem 0;
}

.cronologia-nota {
  margin: 0 0 var(--e-4);
  max-width: var(--mesura);
  color: var(--ink-soft);
  font-size: var(--t-s);
}

.cobertura {
  border-top: 2px solid var(--ink);
  border-bottom: var(--vora);
  padding: 1.25rem 0 1.5rem;
}

.cobertura-xifres {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 2.5rem;
}

.cobertura-xifres p {
  margin: 0;
  font-size: var(--t-s);
  color: var(--ink-soft);
}

/* Manteniment: quan fa mes de tres anys que el portal no es toca, es un senyal. */
.cobertura-xifres p.manteniment.oblidat strong {
  color: var(--vermell);
}

/* Abans era `opacity: 0.75`, que baixa el contrast per sota d'AA. */
.cobertura-xifres p.manteniment.nota {
  font-size: var(--t-xs);
  color: var(--ink-faint);
}

.cobertura-xifres p.manteniment .anys {
  color: var(--ink-faint);
}

/* El forat: la pagina oficial hi es pero no hi ha pujat res. */
.cobertura-xifres p.forat strong {
  color: var(--vermell);
}

.cobertura-xifres strong {
  font-family: var(--display);
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--ink);
  margin-right: 0.25rem;
}

/* La barra de seccions cobertes del portal. No es diu `.barra` perquè aquest
   nom ja és la barra de dins de cada rànquing al full d'estil global. */
.portal-barra {
  height: 6px;
  background: var(--rule);
  margin: var(--e-4) 0 var(--e-3);
  overflow: hidden;
}

.portal-barra span {
  display: block;
  height: 100%;
  background: var(--groc);
  border-right: 1px solid var(--ink);
}

.peu-cobertura {
  margin: 0;
  font-size: var(--t-2xs);
  color: var(--ink-faint);
}

/* ---- Que hi ha publicat ---- */
.publica {
  padding: 1.75rem 0 2rem;
  border-bottom: var(--vora);
}

/* ---- Context de comarca ---- */

.context {
  padding: 1.75rem 0 2rem;
  border-bottom: var(--vora);
}

.context-cap {
  margin: 0;
}

.context-cap .etiqueta {
  margin: 0 0 var(--e-1);
}

.context-xifres {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem 3rem;
  margin: 0;
}

.context-xifres div {
  min-width: 8rem;
}

.context-xifres dt {
  font-family: var(--mono);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  color: var(--ink-faint);
}

.context-xifres dd {
  margin: 0.15rem 0 0;
}

.context-valor {
  font-family: var(--display);
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.1;
}

.context-valor .de {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--ink-soft);
}

.context-nota {
  font-size: 0.75rem;
  color: var(--ink-faint);
}

.context-veins {
  margin-top: 1.5rem;
}

.context-veins .etiqueta {
  margin: 0 0 0.4rem;
}

.context-veins ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.context-veins a {
  display: inline-flex;
  align-items: baseline;
  gap: 0.4rem;
  padding: 0.2rem 0.55rem;
  font-size: 0.82rem;
  text-decoration: none;
  border: 1px solid var(--rule-strong);
}

.context-veins a:hover {
  border-color: var(--accent);
}

.context-veins .mono {
  font-size: 0.7rem;
  color: var(--ink-faint);
}



/* Les barres de `.publica` són el component `Barres` i porten l'estil del full
   d'estil: aquí no se'n sobreescriu res. (Les regles que hi havia aquí no
   arribaven mai al component, perquè l'estil és `scoped`.) */

.portal {
  padding: 2.5rem 0 1rem;
}

.portal-cap .subtitular {
  margin: 0 0 var(--e-2);
}

.familia {
  border-top: var(--vora);
}

.familia > summary {
  list-style: none;
  cursor: pointer;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 0;
}

.familia > summary::-webkit-details-marker {
  display: none;
}

.familia > summary::before {
  content: '＋';
  font-family: var(--mono);
  font-size: 0.8rem;
  color: var(--ink-faint);
  margin-right: 0.6rem;
  width: 1rem;
}

.familia[open] > summary::before {
  content: '−';
}

.familia-nom {
  font-family: var(--display);
  font-size: 1.15rem;
  font-weight: 700;
  flex: 1;
}

.familia-recompte {
  font-size: 0.72rem;
  color: var(--ink-faint);
  white-space: nowrap;
}

.familia-cos {
  padding: 0 0 1.5rem 1.6rem;
}

.bloc-portal {
  margin-bottom: 1.25rem;
}

.bloc-nom {
  font-family: var(--mono);
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-faint);
  margin: 0 0 0.4rem;
  font-weight: 400;
}

.seccions {
  list-style: none;
  margin: 0;
  padding: 0;
}

.seccio {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 5rem 1.5rem;
  align-items: baseline;
  gap: 0.75rem;
  padding: 0.35rem 0;
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 55%, transparent);
}

.seccio-nom {
  font-size: 0.95rem;
  color: var(--ink-faint);
  text-decoration: none;
}

.amb-dades .seccio-nom,
.amb-pagina .seccio-nom {
  color: var(--ink);
  text-decoration: underline;
  text-decoration-color: var(--rule-strong);
  text-decoration-thickness: 0.06em;
  text-underline-offset: 0.2em;
}

/* Té documents enllistats però cap de transcrit: es pot obrir, però no és
   informació publicada per l'ajuntament (el planejament ve del RPUC). */
.amb-documents:not(.amb-dades) .seccio-nom {
  color: var(--ink-soft);
  text-decoration: underline;
  text-decoration-color: var(--rule-strong);
  text-decoration-thickness: 0.06em;
  text-underline-offset: 0.2em;
}

.amb-pagina .seccio-nom {
  color: var(--ink-soft);
}

/* La pagina oficial hi es pero no hi ha pujat res. No es informacio: es
   llegeix com un forat, no com una seccio mes. */
.pagina-buida .seccio-nom {
  color: var(--ink-faint);
  text-decoration: none;
}

.pagina-buida .seccio-nom:hover {
  color: var(--accent);
  text-decoration: underline;
}

.amb-dades .seccio-nom:hover,
.amb-pagina .seccio-nom:hover {
  color: var(--accent);
}

.seccio-n {
  text-align: right;
  font-size: 0.72rem;
  color: var(--ink-soft);
}

/* No es diu `.buit`: al full d'estil global `.buit` és el bloc d'estat buit
   (amb 3rem de padding) i aquí això és una cel·la d'una fila. */
.seccio-n.forat {
  color: var(--rule-strong);
}

.seccio-fora {
  text-align: right;
  color: var(--ink-faint);
  text-decoration: none;
  font-size: 0.85rem;
}

.seccio-fora:hover {
  color: var(--accent);
}

.bloc {
  padding: 2.5rem 0;
  border-bottom: var(--vora);
}

.bloc .subtitular {
  margin-bottom: var(--e-5);
}

.graella {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
  gap: 1.5rem 2rem;
  margin: 0;
}

.graella dt {
  font-family: var(--mono);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  color: var(--ink-faint);
  margin-bottom: 0.25rem;
}

.graella dd {
  margin: 0;
  font-size: 1.1rem;
}

.contacte {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1rem;
}

.contacte li {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: baseline;
}

.etiqueta {
  font-family: var(--mono);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  color: var(--ink-faint);
  min-width: 5rem;
}

.buit p {
  margin: 0 0 0.75rem;
  color: var(--ink-soft);
  max-width: var(--mesura-text);
}

.codi-capsa {
  position: relative;
  margin-top: 1.25rem;
}

.boto {
  font: inherit;
  font-size: 0.85rem;
  cursor: pointer;
  background: var(--paper-alt);
  border: 1px solid var(--rule-strong);
  padding: 0.4rem 0.8rem;
  color: var(--ink);
  position: absolute;
  top: 0.6rem;
  right: 0.6rem;
}

.boto:hover {
  border-color: var(--accent);
  color: var(--accent);
}

pre {
  margin: 0;
  padding: 1.25rem;
  background: var(--paper-alt);
  border: var(--vora);
  overflow-x: auto;
  font-size: 0.78rem;
  line-height: 1.5;
}
</style>
