<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import directori from '@dades/municipis.json'
import resums from '@/dades/resum.json'
import estadistiques from '@/dades/estadistiques.json'
import { cercaMunicipis, formataNombre } from '@/lib/dades.js'
import { nivellCobertura, NIVELLS } from '@/lib/cobertura.js'

const consulta = ref('')
const comarca = ref('')
const nivell = ref('')

const municipis = computed(() =>
  cercaMunicipis(directori.municipis, {
    consulta: consulta.value,
    comarca: comarca.value,
  })
)

const resultats = computed(() => {
  if (!nivell.value) return municipis.value
  return municipis.value.filter((m) => {
    const resum = resums[String(m.ine)]
    return resum && nivellCobertura(resum).clau === nivell.value
  })
})

const filtrat = computed(() => Boolean(consulta.value || comarca.value || nivell.value))

function resumDe(ine) {
  return resums[String(ine)] ?? null
}

function nivellDe(ine) {
  const resum = resumDe(ine)
  return resum ? nivellCobertura(resum) : null
}

// Quants municipis hi ha a cada nivell: surt de la cobertura real de cada
// portal, no d'una llista feta a mà.
const comptesNivell = computed(() => {
  const comptes = Object.fromEntries(NIVELLS.map((n) => [n.clau, 0]))
  for (const resum of Object.values(resums)) {
    comptes[nivellCobertura(resum).clau] += 1
  }
  return comptes
})

// ---- Rànquing de documents ----

const topDocuments = computed(() => estadistiques.mes_documents.slice(0, 10))
const maximDocuments = computed(() => topDocuments.value[0]?.documents ?? 0)

// On el portal té la pàgina però no hi ha pujat res. És el forat més clar de
// transparència, i el podem mesurar perquè no el comptem com a informació.
const topEnBlanc = computed(() =>
  (estadistiques.mes_portal_en_blanc ?? [])
    .filter((m) => (m.pagina_buida ?? 0) > 0)
    .slice(0, 10)
)
const maximEnBlanc = computed(() => topEnBlanc.value[0]?.portal_en_blanc ?? 0)

function amplada(valor, maxim) {
  if (!maxim) return '0%'
  return `${Math.max(2, Math.round((valor / maxim) * 100))}%`
}

// ---- Cobertura per franges ----

const FRANGES = [
  { etiqueta: '0%', minim: 0, maxim: 0 },
  { etiqueta: '1–25%', minim: 1, maxim: 25 },
  { etiqueta: '26–50%', minim: 26, maxim: 50 },
  { etiqueta: '51–75%', minim: 51, maxim: 75 },
  { etiqueta: '76–100%', minim: 76, maxim: 100 },
]

const franges = computed(() => {
  const municipisIngerits = estadistiques.municipis ?? []
  const comptes = FRANGES.map((franga) => ({
    ...franga,
    n: municipisIngerits.filter(
      (m) => m.cobertura >= franga.minim && m.cobertura <= franga.maxim
    ).length,
  }))
  const maxim = Math.max(1, ...comptes.map((c) => c.n))
  return comptes.map((c) => ({ ...c, alcada: `${Math.round((c.n / maxim) * 100)}%` }))
})

// ---- Titular calculat amb les xifres ----

const decimal = new Intl.NumberFormat('ca-ES', { maximumFractionDigits: 1 })

const titular = computed(() => {
  const petits = estadistiques.menys_de_10k
  const municipisIngerits = estadistiques.municipis ?? []
  const ingerits = municipisIngerits.length || estadistiques.ingerits
  if (!petits || !ingerits) return null
  // Es calcula aquí i no s'agafa `pendents` tal qual: si les dues xifres del
  // fitxer no quadren, el titular no ha de dir una cosa i el contrari.
  const petitsIngerits = municipisIngerits.length
    ? municipisIngerits.filter((m) => (m.poblacio ?? 0) < 10000).length
    : ingerits
  return {
    percent: decimal.format((petitsIngerits / petits) * 100),
    petits,
    ingerits: petitsIngerits,
    pendents: Math.max(0, petits - petitsIngerits),
  }
})

// Quantes de les seccions revisades tenen contingut propi (documents o text de
// la pàgina). És la mesura que fa entendre què vol dir «ingerit».
const seccions = computed(() => {
  const municipisIngerits = estadistiques.municipis ?? []
  const total = municipisIngerits.reduce((n, m) => n + (m.seccions ?? 0), 0)
  const ambDades = municipisIngerits.reduce((n, m) => n + (m.amb_dades ?? 0), 0)
  const paginaBuida = municipisIngerits.reduce((n, m) => n + (m.pagina_buida ?? 0), 0)
  if (!total) return null
  return {
    total,
    ambDades,
    paginaBuida,
    percent: decimal.format((ambDades / total) * 100),
    percentBuida: decimal.format((paginaBuida / total) * 100),
  }
})

function triaNivell(clau) {
  nivell.value = nivell.value === clau ? '' : clau
}

function neteja() {
  consulta.value = ''
  comarca.value = ''
  nivell.value = ''
}
</script>

<template>
  <div class="marc">
    <section class="presentacio">
      <p class="eyebrow">Directori · dades obertes</p>
      <h1 class="titular">Els 947 municipis de Catalunya, en un sol lloc</h1>
      <p class="entradeta">
        Les dades oficials de cada ajuntament amb l'enllaç al seu portal de
        transparència. Dels que ja hem revisat, aquí hi ha la documentació en
        text: es pot llegir, cercar i citar.
      </p>

      <p v-if="titular" class="titular-xifra">
        <span class="titular-numero mono">{{ titular.percent }}%</span>
        <span class="titular-text">
          dels {{ formataNombre(titular.petits) }} ajuntaments de menys de 10.000
          habitants ja té documents transcrits.
          <span class="titular-mata">
            {{ formataNombre(titular.ingerits) }} municipis fets, i
            {{ formataNombre(titular.pendents) }} per començar.
          </span>
        </span>
      </p>
    </section>

    <!-- Rànquing de transparència: tots els municipis es mesuren igual -->
    <section class="nivells" aria-labelledby="nivells-titol">
      <div class="nivells-cap">
        <h2 id="nivells-titol" class="subtitular">On és cada municipi</h2>
        <p class="nivells-nota">
          Nivell calculat amb la cobertura real del portal: seccions amb
          documents o text sobre el total de seccions revisades. Fes clic per
          filtrar el llistat.
        </p>
      </div>
      <ul class="nivells-llista">
        <li v-for="n in NIVELLS" :key="n.clau">
          <button
            type="button"
            class="nivell"
            :class="[n.clau, { actiu: nivell === n.clau }]"
            :aria-pressed="nivell === n.clau"
            :title="n.descripcio"
            @click="triaNivell(n.clau)"
          >
            <span class="nivell-xifra mono">{{ formataNombre(comptesNivell[n.clau]) }}</span>
            <span class="nivell-nom">{{ n.nom }}</span>
            <span class="nivell-desc">{{ n.descripcio }}</span>
          </button>
        </li>
      </ul>
    </section>

    <section class="visuals">
      <article class="visual">
        <h2 class="subtitular">Qui publica més documents</h2>
        <p class="visual-nota">
          Els deu municipis amb més documents transcrits, de {{ formataNombre(estadistiques.ingerits) }}
          revisats.
        </p>
        <ol class="barres" aria-label="Municipis amb més documents transcrits">
          <li v-for="(m, i) in topDocuments" :key="m.ine">
            <RouterLink class="barra-fila" :to="`/municipi/${m.ine}`">
              <span class="barra-posicio mono">{{ i + 1 }}</span>
              <span class="barra-nom">{{ m.nom }}</span>
              <span class="barra-pista" aria-hidden="true">
                <span class="barra" :style="{ width: amplada(m.documents, maximDocuments) }"></span>
              </span>
              <span class="barra-valor mono">{{ formataNombre(m.documents) }}</span>
            </RouterLink>
          </li>
        </ol>
        <p class="visual-peu mono">
          {{ formataNombre(estadistiques.totals.documents) }} documents ·
          {{ formataNombre(estadistiques.totals.pagines) }} pàgines transcrites
        </p>
      </article>

      <article class="visual">
        <h2 class="subtitular">Com es reparteix la cobertura</h2>
        <p class="visual-nota">
          Municipis revisats segons el percentatge de seccions amb contingut
          propi.
        </p>
        <ul class="histograma" aria-label="Municipis per franges de cobertura">
          <li v-for="franga in franges" :key="franga.etiqueta">
            <span class="histograma-xifra mono">{{ formataNombre(franga.n) }}</span>
            <span class="histograma-pista" aria-hidden="true">
              <span class="histograma-barra" :style="{ height: franga.alcada }"></span>
            </span>
            <span class="histograma-etiqueta mono">{{ franga.etiqueta }}</span>
          </li>
        </ul>
        <p v-if="seccions" class="visual-peu mono">
          {{ formataNombre(seccions.ambDades) }} de
          {{ formataNombre(seccions.total) }} seccions revisades tenen
          contingut propi ({{ seccions.percent }}%). I
          {{ formataNombre(seccions.paginaBuida) }} ({{ seccions.percentBuida }}%)
          tenen la pàgina en blanc.
        </p>
      </article>

      <article class="visual ample">
        <h2 class="subtitular">On el portal està en blanc</h2>
        <p class="visual-nota">
          Municipis amb més proporció de seccions on la pàgina oficial existeix
          però no s'hi ha publicat res: només la descripció de plantilla del
          portal. No ho comptem com a informació transcrita.
        </p>
        <ol class="barres" aria-label="Municipis amb més seccions en blanc">
          <li v-for="(m, i) in topEnBlanc" :key="m.ine">
            <RouterLink class="barra-fila" :to="`/municipi/${m.ine}`">
              <span class="barra-posicio mono">{{ i + 1 }}</span>
              <span class="barra-nom">{{ m.nom }}</span>
              <span class="barra-pista" aria-hidden="true">
                <span
                  class="barra"
                  :class="'buida'"
                  :style="{ width: amplada(m.portal_en_blanc, maximEnBlanc) }"
                ></span>
              </span>
              <span class="barra-valor mono">{{ m.portal_en_blanc }}%</span>
            </RouterLink>
          </li>
        </ol>
        <p class="visual-peu mono">
          {{ formataNombre(estadistiques.totals.pagina_buida ?? 0) }} seccions amb
          la pàgina en blanc de
          {{ formataNombre(estadistiques.totals.seccions ?? 0) }} revisades
        </p>
      </article>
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
                v-if="nivellDe(municipi.ine)"
                class="badge mono"
                :class="nivellDe(municipi.ine).clau"
                :title="`${nivellDe(municipi.ine).descripcio} Cobertura: ${nivellDe(municipi.ine).cobertura}%. ${formataNombre(resumDe(municipi.ine).documents)} documents.`"
              >
                {{ nivellDe(municipi.ine).nom }}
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
      <template v-if="nivell">
        · filtrat per nivell «{{ NIVELLS.find((n) => n.clau === nivell)?.nom }}»
      </template>
    </p>
  </div>
</template>

<style scoped>
/* ---- Capçalera ---- */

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

.titular-xifra {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.4rem 1.25rem;
  margin: 2rem 0 0;
  padding-top: 1.5rem;
  border-top: 1px solid var(--rule);
  max-width: 52rem;
}

.titular-numero {
  font-size: clamp(2.4rem, 6vw, 3.6rem);
  font-weight: 700;
  line-height: 1;
  border-bottom: 4px solid var(--groc);
  padding-bottom: 0.1rem;
}

.titular-text {
  flex: 1 1 24rem;
  font-size: 1.05rem;
  line-height: 1.4;
  max-width: 40ch;
}

.titular-mata {
  display: block;
  margin-top: 0.3rem;
  font-size: 0.85rem;
  color: var(--ink-faint);
}

/* ---- Nivells de transparència ---- */

.nivells {
  margin: 2.5rem 0;
}

.nivells-cap {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 2rem;
  margin-bottom: 1rem;
}

.subtitular {
  margin: 0;
  font-size: 1.05rem;
}

.nivells-nota,
.visual-nota {
  margin: 0;
  max-width: 44ch;
  font-size: 0.8rem;
  color: var(--ink-faint);
}

.nivells-llista {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0;
  list-style: none;
  margin: 0;
  padding: 0;
  border: 1px solid var(--ink);
}

.nivells-llista li + li {
  border-left: 1px solid var(--ink);
}

.nivell {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  width: 100%;
  height: 100%;
  font: inherit;
  text-align: left;
  padding: 0.9rem 1rem 1rem;
  background: var(--paper);
  color: var(--ink);
  border: 0;
  border-bottom: 6px solid transparent;
  cursor: pointer;
}

.nivell:hover {
  background: var(--paper-alt);
}

.nivell:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}

.nivell-xifra {
  font-size: 1.7rem;
  font-weight: 700;
  line-height: 1.1;
}

.nivell-nom {
  font-family: var(--display);
  font-weight: 700;
  font-size: 0.95rem;
}

.nivell-desc {
  font-size: 0.72rem;
  color: var(--ink-faint);
  line-height: 1.3;
}

.nivell.actiu {
  background: var(--ink);
  color: var(--paper);
}

.nivell.actiu .nivell-desc {
  color: color-mix(in srgb, var(--paper) 70%, var(--ink));
}

.nivell.capdavanter {
  border-bottom-color: var(--vermell);
}
.nivell.amb-dades {
  border-bottom-color: var(--groc);
}
.nivell.primera-passa {
  border-bottom-color: var(--ink);
}
.nivell.sense-dades {
  border-bottom-color: var(--rule-strong);
}

/* ---- Visualitzacions ---- */

.visuals {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: 2.5rem;
  padding-bottom: 2.5rem;
  border-bottom: var(--vora);
}

.visual {
  min-width: 0;
}

/* El retrat de les pagines en blanc ocupa tota l'amplada: es una llista
   llarga i compara municipis entre si. */
.visual.ample {
  grid-column: 1 / -1;
}

.visual .subtitular {
  margin-bottom: 0.35rem;
}

.visual-nota {
  max-width: 48ch;
  margin-bottom: 1rem;
}

.barres {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 2px solid var(--ink);
}

.barra-fila {
  display: grid;
  grid-template-columns: 1.5rem minmax(6rem, 11rem) minmax(0, 1fr) 4.5rem;
  align-items: center;
  gap: 0.6rem;
  padding: 0.35rem 0.2rem;
  color: var(--ink);
  text-decoration: none;
  border-bottom: 1px solid color-mix(in srgb, var(--rule) 65%, transparent);
}

.barra-fila:hover,
.barra-fila:focus-visible {
  background: var(--paper-alt);
}

.barra-posicio {
  font-size: 0.7rem;
  color: var(--ink-faint);
}

.barra-nom {
  font-family: var(--display);
  font-weight: 600;
  font-size: 0.9rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.barra-fila:hover .barra-nom {
  color: var(--accent);
}

.barra-pista {
  display: block;
  height: 0.85rem;
  background: color-mix(in srgb, var(--rule) 45%, transparent);
}

.barra {
  display: block;
  height: 100%;
  min-width: 1px;
  background: var(--ink);
}

.barres li:first-child .barra {
  background: var(--vermell);
}

/* Una barra de forat, no de volum: mateixa amplada, una altra textura. */
.barra.buida {
  background: repeating-linear-gradient(
    45deg,
    var(--rule-strong) 0 3px,
    transparent 3px 6px
  );
}

.barres li:first-child .barra.buida {
  background: repeating-linear-gradient(
    45deg,
    var(--vermell) 0 3px,
    transparent 3px 6px
  );
}

.barra-valor {
  text-align: right;
  font-size: 0.78rem;
}

.visual-peu {
  margin: 0.9rem 0 0;
  font-size: 0.7rem;
  color: var(--ink-faint);
  line-height: 1.5;
}

.histograma {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.4rem;
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 2px solid var(--ink);
}

.histograma li {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.3rem;
  height: 11rem;
  padding-top: 0.4rem;
}

.histograma-xifra {
  font-size: 0.78rem;
  font-weight: 700;
}

.histograma-pista {
  display: flex;
  flex: 1;
  align-items: flex-end;
  background: repeating-linear-gradient(
    to top,
    transparent 0,
    transparent calc(25% - 1px),
    color-mix(in srgb, var(--rule) 70%, transparent) calc(25% - 1px),
    color-mix(in srgb, var(--rule) 70%, transparent) 25%
  );
}

.histograma-barra {
  display: block;
  width: 100%;
  background: var(--ink);
}

.histograma li:last-child .histograma-barra {
  background: var(--groc);
  box-shadow: inset 0 0 0 1px var(--ink);
}

.histograma-etiqueta {
  font-size: 0.65rem;
  color: var(--ink-faint);
  text-align: center;
}

/* ---- Cercador del directori ---- */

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

/* ---- Registre ---- */

.badge {
  margin-left: 0.5rem;
  padding: 0.1rem 0.4rem;
  border: 1px solid var(--rule-strong);
  color: var(--ink-soft);
  font-size: 0.65rem;
  font-weight: 500;
  vertical-align: middle;
  white-space: nowrap;
}

.badge.capdavanter {
  border-color: var(--vermell);
  background: var(--vermell);
  color: var(--blanc);
}

.badge.amb-dades {
  border-color: var(--groc);
  background: var(--groc);
  color: var(--negre);
}

.badge.primera-passa {
  border-color: var(--ink);
  color: var(--ink);
}

.badge.sense-dades {
  border-style: dashed;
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

@media (max-width: 960px) {
  .visuals {
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
  }
}

@media (max-width: 720px) {
  .nivells-llista {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .nivells-llista li:nth-child(3) {
    border-left: 0;
  }

  .nivells-llista li:nth-child(n + 3) {
    border-top: 1px solid var(--ink);
  }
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

  .barra-fila {
    grid-template-columns: 1.3rem minmax(0, 1fr) 3.8rem;
    row-gap: 0.25rem;
  }

  .barra-posicio {
    grid-area: 1 / 1;
  }

  .barra-nom {
    grid-area: 1 / 2;
  }

  .barra-valor {
    grid-area: 1 / 3;
  }

  .barra-pista {
    grid-area: 2 / 1 / 3 / -1;
    height: 0.45rem;
  }
}
</style>
