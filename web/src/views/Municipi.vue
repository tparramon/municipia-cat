<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import directori from '@dades/municipis.json'
import { formataData, formataNombre } from '@/lib/dades.js'
import { documentsDe } from '@/lib/ooff.js'
import { nomTipus } from '@/lib/tipus.js'
import { nivellCobertura } from '@/lib/cobertura.js'

const props = defineProps({
  ine: { type: String, required: true },
})

const municipi = computed(() => directori.municipis.find((m) => m.ine === props.ine))
const dades = ref(null)
const carregat = ref(false)

onMounted(async () => {
  dades.value = await documentsDe(props.ine)
  carregat.value = true
})

const resum = computed(() => dades.value?.resum ?? null)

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
const maximPerTipus = computed(() => perTipus.value[0]?.n ?? 0)

// Mateixa vara que a la portada: cap municipi té tracte especial.
const nivell = computed(() => (resum.value ? nivellCobertura(resum.value) : null))
const families = computed(() =>
  (dades.value?.families ?? []).map((f) => {
    const seccions = f.blocs.flatMap((b) => b.seccions.map((s) => ({ ...s, bloc: b })))
    return {
      ...f,
      seccions,
      ambDades: seccions.filter((s) => s.estat === 'amb-dades').length,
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

        <p v-if="nivell" class="nivell-fitxa">
          <span class="nivell-etiqueta mono" :class="nivell.clau">{{ nivell.nom }}</span>
          <span class="nivell-text">
            {{ nivell.descripcio }}
            <span class="mono">· {{ nivell.cobertura }}% de les seccions</span>
          </span>
        </p>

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
            Les seccions que venen d'un dataset oficial es refresquen totes soles
            <template v-if="resum.actualitzat">
              (la més recent, {{ formataData(resum.actualitzat) }})
            </template>.
          </p>
          <p v-if="pctAntigues" class="manteniment">
            <strong>{{ pctAntigues }}%</strong> de les seccions amb data no s'han tocat des de
            2019
          </p>
        </div>
        <div
          class="barra"
          role="img"
          :aria-label="`${resum.amb_dades} de ${resum.seccions} seccions amb dades`"
        >
          <span :style="{ width: `${percent(resum.amb_dades, resum.seccions)}%` }"></span>
        </div>
        <p class="peu-cobertura mono">
          revisat {{ dades.revisat }} · les seccions sense dades s'enllacen al portal oficial
        </p>
      </section>

      <section v-if="perTipus.length" class="publica" aria-labelledby="publica-titol">
        <div class="publica-cap">
          <h2 id="publica-titol">Què hi ha publicat</h2>
          <p class="publica-nota">
            Documents amb text per tipus.
            <template v-if="resum.tipus_dominant">
              El més nombrós: <strong>{{ resum.tipus_dominant.nom }}</strong>
              ({{ formataNombre(resum.tipus_dominant.documents) }}).
            </template>
          </p>
        </div>
        <ol class="barres">
          <li v-for="t in perTipus" :key="t.id">
            <span class="barra-fila">
              <span class="barra-nom">{{ t.nom }}</span>
              <span class="barra-pista" aria-hidden="true">
                <span
                  class="barra"
                  :style="{ width: `${percent(t.n, maximPerTipus)}%` }"
                ></span>
              </span>
              <span class="barra-valor mono">{{ formataNombre(t.n) }}</span>
            </span>
          </li>
        </ol>
      </section>

      <section v-if="dades" class="portal">
        <header class="portal-cap">
          <h2>El portal, secció a secció</h2>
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
                    'amb-dades': seccio.estat === 'amb-dades',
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
                    {{ seccio.mode === 'taula' ? 'files' : 'docs' }}
                  </span>
                  <span v-else-if="seccio.estat === 'amb-pagina'" class="seccio-n mono">
                    text
                  </span>
                  <span v-else-if="seccio.estat === 'pagina-buida'" class="seccio-n mono buit">
                    en blanc
                  </span>
                  <span v-else-if="seccio.estat === 'sense-text'" class="seccio-n mono buit">
                    sense text
                  </span>
                  <span v-else class="seccio-n mono buit">—</span>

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
        <h2>Documents</h2>
        <div class="targeta buit">
          <p>
            Encara no hi ha documents indexats d'aquest municipi. La canonada
            d'ingesta ja té l'esquema definit, però no s'ha executat.
          </p>
        </div>
      </section>

      <section class="bloc">
        <h2>Dades oficials</h2>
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
        <h2>Contacte</h2>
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
        <h2>Per a agents</h2>
        <p class="entradeta">
          Aquest és el registre exacte que exposa el servidor MCP per a aquest
          municipi.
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
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.4rem 0.75rem;
  margin: 0.9rem 0 0;
  font-size: 0.85rem;
  color: var(--ink-soft);
}

.nivell-etiqueta {
  font-size: 0.66rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 0.15rem 0.45rem;
  border: 1px solid var(--rule-strong);
  font-weight: 600;
  white-space: nowrap;
}

.nivell-etiqueta.capdavanter {
  background: var(--vermell);
  border-color: var(--vermell);
  color: var(--blanc);
}

.nivell-etiqueta.amb-dades {
  background: var(--groc);
  border-color: var(--groc);
  color: var(--negre);
}

.nivell-etiqueta.primera-passa {
  border-color: var(--ink);
  color: var(--ink);
}

.nivell-etiqueta.sense-dades {
  border-style: dashed;
  color: var(--ink-faint);
}

.nivell-text .mono {
  color: var(--ink-faint);
  font-size: 0.78rem;
}

.accions-cap {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.boto-fort,
.boto-pla {
  display: inline-block;
  padding: 0.55rem 0.95rem;
  font-size: 0.9rem;
  text-decoration: none;
  border: 1px solid var(--ink);
}

.boto-fort {
  background: var(--ink);
  color: var(--paper);
}

.boto-fort:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--blanc);
}

.boto-pla {
  background: transparent;
  color: var(--ink);
}

.boto-pla:hover {
  border-color: var(--accent);
  color: var(--accent);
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
  font-size: 0.92rem;
  color: var(--ink-soft);
}

/* Manteniment: quan fa mes de tres anys que el portal no es toca, es un senyal. */
.cobertura-xifres p.manteniment.oblidat strong {
  color: var(--vermell);
}

.cobertura-xifres p.manteniment.nota {
  font-size: 0.85em;
  opacity: 0.75;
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

.barra {
  height: 6px;
  background: var(--rule);
  margin: 1rem 0 0.6rem;
  overflow: hidden;
}

.barra span {
  display: block;
  height: 100%;
  background: var(--groc);
  border-right: 1px solid var(--ink);
}

.peu-cobertura {
  margin: 0;
  font-size: 0.72rem;
  color: var(--ink-faint);
}

/* ---- Que hi ha publicat ---- */

.publica {
  padding: 1.75rem 0 2rem;
  border-bottom: var(--vora);
}

.publica-cap {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.35rem 2rem;
  margin-bottom: 1rem;
}

.publica-cap h2 {
  font-size: 1.05rem;
  margin: 0;
}

.publica-nota {
  margin: 0;
  max-width: 46ch;
  font-size: 0.8rem;
  color: var(--ink-faint);
}

.publica .barres {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 2px solid var(--ink);
}

.publica .barra-fila {
  display: grid;
  grid-template-columns: minmax(0, 16rem) minmax(0, 1fr) 4rem;
  align-items: center;
  gap: 0.6rem;
  padding: 0.32rem 0.2rem;
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 65%, transparent);
}

.publica .barra-nom {
  font-family: var(--display);
  font-weight: 600;
  font-size: 0.9rem;
}

.publica .barra-pista {
  display: block;
  height: 0.8rem;
  background: color-mix(in srgb, var(--rule) 45%, transparent);
}

.publica .barra {
  display: block;
  height: 100%;
  min-width: 1px;
  /* `.barra` també és la barra de cobertura d'aquesta pàgina, que porta marge:
     aquí la barra ha d'omplir la pista i res més. */
  margin: 0;
  overflow: hidden;
  background: var(--ink);
}

.publica li:first-child .barra {
  background: var(--vermell);
}

.publica .barra-valor {
  text-align: right;
  font-size: 0.78rem;
}

.portal {
  padding: 2.5rem 0 1rem;
}

.portal-cap h2 {
  font-size: 1.35rem;
  margin: 0 0 0.5rem;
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

.seccio-n.buit {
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

.bloc h2 {
  font-size: 1.35rem;
  margin-bottom: 1.25rem;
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
  max-width: 58ch;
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
