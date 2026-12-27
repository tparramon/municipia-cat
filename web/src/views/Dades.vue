<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { carregaEstadistiques } from '@/lib/estadistiques.js'
import { formataData, formataDecimal, formataNombre } from '@/lib/dades.js'
import { FRANGES_POBLACIO, franjaPoblacio } from '@/lib/estat.js'
import Xifres from '@/components/Xifres.vue'
import Barres from '@/components/Barres.vue'
import Histograma from '@/components/Histograma.vue'

// L'estat del corpus, amb una secció per pregunta. Les xifres surten totes de
// `estadistiques.json`, que les calcula amb el mateix denominador: aquí no es
// suma ni es divideix res que no vingui ja resolt. El fitxer és un actiu
// estàtic que es demana en obrir la vista (issue #69), no en arrencar l'app.
const dades = ref(null)
const carregant = ref(true)

onMounted(async () => {
  dades.value = await carregaEstadistiques()
  carregant.value = false
})

const estadistiques = computed(() => dades.value ?? {})
const xifres = computed(() => estadistiques.value.xifres ?? {})
const totals = computed(() => estadistiques.value.totals ?? {})
const ingerits = computed(() => estadistiques.value.ingerits ?? 0)

function percentatge(part, total) {
  if (!total) return 0
  return Math.round((part / total) * 100)
}

// ---- Les quatre xifres de capçalera ----

const capcalera = computed(() => {
  const x = xifres.value
  return [
    {
      valor: formataNombre(x.revisats ?? ingerits.value),
      etiqueta: 'municipis revisats',
      nota: `de ${formataNombre(x.municipis ?? 0)}`,
    },
    { valor: formataNombre(x.documents ?? 0), etiqueta: 'documents amb text' },
    { valor: formataNombre(x.pagines ?? 0), etiqueta: 'pàgines transcrites' },
    {
      valor: formataNombre(x.seccions_amb_contingut ?? 0),
      etiqueta: 'seccions del portal amb contingut',
      nota: `de ${formataNombre(x.seccions ?? 0)} revisades`,
    },
  ]
})

// ---- Les quatre dimensions ----

const xifresDimensions = computed(() => {
  const d = xifres.value.dimensions ?? {}
  return [
    {
      valor: `${d.cob ?? 0}%`,
      etiqueta: 'cobertura mitjana',
      nota: 'apartats del portal amb documents llegits',
    },
    {
      valor: `${d.fres ?? 0}%`,
      etiqueta: 'frescor mitjana',
      nota: 'apartats amb l’últim document dins del termini',
    },
    {
      valor: `${d.lect ?? 0}%`,
      etiqueta: 'lectura mitjana',
      nota: 'documents enllaçats que n’hem pogut llegir',
    },
    {
      valor: formataDecimal(d.fonts ?? 0),
      etiqueta: 'fonts per municipi',
      nota: 'fonts oficials amb algun document',
    },
  ]
})

// ---- Rànquings per dimensió, filtrables per franja i comarca (issue #74) ----

const DIMENSIONS = [
  {
    clau: 'cob',
    nom: 'Cobertura',
    unitat: '%',
    desc: 'Percentatge dels 135 apartats del portal de transparència on l’ajuntament ha publicat documents que n’hem pogut llegir. És el que publica l’ajuntament.',
    filtre: (m) => m.documents > 0,
  },
  {
    clau: 'fres',
    nom: 'Frescor',
    unitat: '%',
    desc: 'Apartats amb data en què l’últim document és dins del període que els toca. Un portal pot tenir molts documents i estar aturat: això ho diu la frescor.',
    filtre: (m) => m.documents > 0,
  },
  {
    clau: 'lect',
    nom: 'Lectura',
    unitat: '%',
    desc: 'Percentatge de documents enllaçats que n’hem pogut llegir. És l’única dimensió que depèn de nosaltres: un percentatge baix no diu res dolent de l’ajuntament.',
    filtre: (m) => m.documents > 0,
  },
  {
    clau: 'fonts',
    nom: 'Fonts',
    unitat: '',
    desc: 'Quantitat de fonts oficials que han aportat algun document: portal de l’AOC, datasets oberts, web municipal, butlletins, RPUC i sessions del Ple.',
    filtre: () => true,
  },
  {
    clau: 'documents',
    nom: 'Documents',
    unitat: '',
    desc: 'Documents amb text transcrit, en absolut. No és comparable entre municipis de mides diferents; per això hi ha el filtre de franja de població.',
    filtre: () => true,
  },
]

const dimensio = ref('cob')
const filtreFranja = ref('')
const filtreComarca = ref('')

const dimensioActual = computed(
  () => DIMENSIONS.find((d) => d.clau === dimensio.value) ?? DIMENSIONS[0]
)

const municipisDades = computed(() => estadistiques.value.municipis ?? [])

const comarques = computed(() => {
  const vistos = new Set(municipisDades.value.map((m) => m.comarca).filter(Boolean))
  return [...vistos].sort((a, b) => a.localeCompare(b, 'ca'))
})

const filtrats = computed(() =>
  municipisDades.value.filter((m) => {
    if (filtreFranja.value && franjaPoblacio(m.poblacio)?.id !== filtreFranja.value) return false
    if (filtreComarca.value && m.comarca !== filtreComarca.value) return false
    return true
  })
)

const barresDimensio = computed(() => {
  const d = dimensioActual.value
  const llista = filtrats.value
    .filter(d.filtre)
    .filter((m) => Number.isFinite(Number(m[d.clau])))
    .sort((a, b) => b[d.clau] - a[d.clau] || a.nom.localeCompare(b.nom, 'ca'))
    .slice(0, 10)
  return llista.map((m) => ({
    nom: m.nom,
    valor: m[d.clau],
    text: d.unitat ? `${m[d.clau]}${d.unitat}` : formataNombre(m[d.clau]),
    nota: `${m.comarca ?? '—'} · ${formataNombre(m.poblacio)} hab. · ${formataNombre(m.documents)} documents · cobertura ${m.cob}% · frescor ${m.fres}% · lectura ${m.lect}%`,
    to: `/municipi/${m.ine}`,
  }))
})

const quantsFiltrats = computed(() => {
  const d = dimensioActual.value
  return filtrats.value.filter(d.filtre).length
})

function netejaFiltres() {
  filtreFranja.value = ''
  filtreComarca.value = ''
}

// ---- Què hi ha a les seccions ----

const seccions = computed(() => {
  const x = xifres.value
  const ambDocuments = x.seccions_amb_documents ?? 0
  const ambPagina = (x.seccions_amb_contingut ?? 0) - ambDocuments
  const enBlanc = x.seccions_en_blanc ?? 0
  const total = x.seccions ?? 0
  const altres = Math.max(0, total - ambDocuments - ambPagina - enBlanc)
  return [
    {
      nom: 'Amb documents transcrits',
      valor: ambDocuments,
      text: formataNombre(ambDocuments),
      nota: `${percentatge(ambDocuments, total)}% de les seccions`,
    },
    {
      nom: 'Només amb el text de la pàgina oficial',
      valor: ambPagina,
      text: formataNombre(ambPagina),
      nota: `${percentatge(ambPagina, total)}% de les seccions`,
    },
    {
      nom: 'Amb la pàgina en blanc',
      valor: enBlanc,
      text: formataNombre(enBlanc),
      nota: `${percentatge(enBlanc, total)}% · la pàgina existeix però no hi ha res publicat`,
      buit: true,
    },
    {
      nom: 'Sense dades ni text',
      valor: altres,
      text: formataNombre(altres),
      nota: `${percentatge(altres, total)}% · ni documents ni pàgina`,
      buit: true,
    },
  ]
})

// ---- Què publiquen, per tipus ----

const barresTipus = computed(() =>
  (estadistiques.value.per_tipus ?? []).slice(0, 8).map((t) => ({
    nom: t.nom,
    valor: t.documents,
    text: formataNombre(t.documents),
    nota: `${formataNombre(t.municipis)} municipis (${t.cobertura}%) · ${formataDecimal(t.mitjana)} de mitjana`,
  }))
)

const documentsDeDades = computed(() => xifres.value.documents_de_dades ?? 0)
const documentsDePagina = computed(() => xifres.value.documents_de_pagina ?? 0)

// ---- Manteniment ----

const manteniment = computed(() => estadistiques.value.manteniment ?? null)

const barresDominants = computed(() =>
  (estadistiques.value.tipus_dominant ?? []).slice(0, 6).map((t) => ({
    nom: t.nom,
    valor: t.municipis,
    text: formataNombre(t.municipis),
    nota: `${t.percentatge}% dels municipis amb algun document · ${formataDecimal(t.mitjana)} de mitjana`,
  }))
)

const barresParats = computed(() =>
  (estadistiques.value.ranquings?.parats ?? []).slice(0, 6).map((m) => ({
    nom: m.nom,
    valor: m.pct_antigues,
    text: `${m.pct_antigues}%`,
    nota: `${formataNombre(m.seccions_antigues)} de ${formataNombre(m.seccions_amb_data)} seccions amb data són anteriors al 2019`,
    to: `/municipi/${m.ine}`,
  }))
)

// ---- Planejament ----

const rpuc = computed(() => estadistiques.value.rpuc ?? null)

const xifresRpuc = computed(() => {
  const r = rpuc.value
  if (!r) return []
  return [
    { valor: formataNombre(r.municipis), etiqueta: 'municipis amb expedients' },
    { valor: formataNombre(r.expedients), etiqueta: 'expedients' },
    { valor: formataNombre(r.documents), etiqueta: 'documents enllistats' },
    {
      valor: formataNombre(r.amb_text),
      etiqueta: 'amb el text transcrit',
      nota: `${percentatge(r.amb_text, r.documents)}% del total`,
    },
  ]
})

// ---- Qui publica més ----

const barresDocuments = computed(() =>
  (estadistiques.value.ranquings?.documents ?? []).slice(0, 10).map((m) => ({
    nom: m.nom,
    valor: m.documents,
    text: formataNombre(m.documents),
    nota: `${m.comarca ?? '—'} · ${formataNombre(m.poblacio)} hab. · cobertura ${m.cob}%`,
    to: `/municipi/${m.ine}`,
  }))
)

const barresPerHabitant = computed(() =>
  (estadistiques.value.ranquings?.documents_per_mil ?? []).slice(0, 10).map((m) => ({
    nom: m.nom,
    valor: m.documents_per_mil,
    text: formataDecimal(m.documents_per_mil),
    nota: `${formataNombre(m.documents)} documents per a ${formataNombre(m.poblacio)} habitants · ${m.comarca ?? '—'}`,
    to: `/municipi/${m.ine}`,
  }))
)

// ---- Plens que no arriben al mínim legal (issue #72) ----

const plens = computed(() => estadistiques.value.plens ?? null)
const anyActual = new Date().getFullYear()

const barresPlens = computed(() =>
  (plens.value?.llista ?? []).slice(0, 12).map((m) => ({
    nom: m.nom,
    valor: Math.max(0, m.plens_minim - m.plens_any),
    text: `${m.plens_any}/${m.plens_minim}`,
    nota: `${m.comarca ?? '—'} · ${formataNombre(m.poblacio)} hab. · ${formataNombre(m.plens_total)} sessions al corpus${
      m.plens_ultima ? ` · última: ${m.plens_ultima}` : ''
    }`,
    to: `/municipi/${m.ine}/plens`,
  }))
)

// ---- Convocatòries de Ple sense acta publicada ----
//
// El senyal que el mínim legal de l'any no dona: l'ajuntament ha convocat una
// sessió posterior a l'última acta publicada. La barra fa els dies que fa que
// el forat és obert (de l'última acta a la convocatòria).
function diesEntre(a, b) {
  const da = Date.parse(`${a}T00:00:00Z`)
  const db = Date.parse(`${b}T00:00:00Z`)
  if (Number.isNaN(da) || Number.isNaN(db)) return null
  return Math.round((db - da) / 86400000)
}

const plensSenseActa = computed(() =>
  (plens.value?.llista_sense_acta ?? []).slice(0, 12).map((m) => {
    const dies = m.plens_acta ? diesEntre(m.plens_acta, m.plens_convocatoria) : null
    return {
      nom: m.nom,
      valor: dies ?? 0,
      text: dies === null ? 'cap acta' : `${formataNombre(dies)} dies`,
      nota: `${m.comarca ?? '—'} · ${formataNombre(m.poblacio)} hab. · convocatòria del ${formataData(m.plens_convocatoria)}${
        m.plens_acta ? ` · última acta: ${formataData(m.plens_acta)}` : ' · cap acta al corpus'
      }`,
      to: `/municipi/${m.ine}/plens`,
    }
  })
)

// ---- Quan es va tocar el portal ----

const activitat = computed(() =>
  (manteniment.value?.per_any ?? []).slice(-12).map((a) => ({
    etiqueta: a.any,
    n: a.municipis,
  }))
)
</script>

<template>
  <div class="marc">
    <header class="cap-dades">
      <p class="eyebrow">Estat del corpus</p>
      <h1 class="titular">Com està el corpus, sense adornos</h1>
      <p class="entradeta">
        Què s’ha pogut transcriure dels portals de transparència dels
        {{ formataNombre(xifres.municipis ?? 0) }} municipis, què s’hi publica i
        què continua sent una pàgina buida. Totes les xifres surten de la
        mateixa revisió dels portals.
      </p>
      <Xifres v-if="dades" :items="capcalera" />
    </header>

    <p v-if="carregant" class="buit" role="status">Carregant les dades del corpus…</p>

    <template v-else>
      <section class="bloc-dades" aria-labelledby="dimensions-titol">
        <div class="cap-seccio">
          <h2 id="dimensions-titol" class="subtitular">Quatre dimensions, sense nota global</h2>
          <p class="nota-dades">
            Cada municipi té quatre xifres separades que es poden explicar una a
            una: què publica l’ajuntament (cobertura i frescor) i què n’hem
            pogut llegir nosaltres (lectura i fonts). No hi ha cap índex
            compost ni cap número de 0 a 100 que les barregi. Cada rànquing va
            per una dimensió i es pot filtrar per població i comarca.
          </p>
        </div>
        <Xifres :items="xifresDimensions" />
        <p class="peu-dades">
          Les mitjanes són sobre els 944 municipis amb algun document. La
          cobertura i la frescor ({{ xifres.dimensions?.cob ?? 0 }}% i
          {{ xifres.dimensions?.fres ?? 0 }}%) són baixes perquè gairebé la
          meitat dels apartats dels portals estan en blanc: és el que publiquen
          els ajuntaments. La lectura ({{ xifres.dimensions?.lect ?? 0 }}%) i
          les fonts depenen de nosaltres.
        </p>
      </section>

      <!-- Rànquings per dimensió -->
      <section class="bloc-dades" aria-labelledby="ranquings-titol">
        <div class="cap-seccio">
          <h2 id="ranquings-titol" class="subtitular">Rànquings per dimensió</h2>
          <p class="nota-dades">
            Tria una dimensió i, si vols, una franja de població o una comarca.
            Mai no es comparen municipis de franges diferents quan es mira la
            cobertura o la lectura.
          </p>
        </div>

        <div class="pestanyes" role="group" aria-label="Dimensió del rànquing">
          <button
            v-for="d in DIMENSIONS"
            :key="d.clau"
            type="button"
            class="pestanya"
            :aria-pressed="dimensio === d.clau"
            @click="dimensio = d.clau"
          >
            {{ d.nom }}
          </button>
        </div>

        <div class="eines filtres-ranquing">
          <label class="camp">
            <span class="etiqueta">Franja de població</span>
            <select v-model="filtreFranja">
              <option value="">Totes les franges</option>
              <option v-for="f in FRANGES_POBLACIO" :key="f.id" :value="f.id">
                {{ f.nom }}
              </option>
            </select>
          </label>
          <label class="camp">
            <span class="etiqueta">Comarca</span>
            <select v-model="filtreComarca">
              <option value="">Totes les comarques</option>
              <option v-for="c in comarques" :key="c" :value="c">{{ c }}</option>
            </select>
          </label>
          <button
            v-if="filtreFranja || filtreComarca"
            type="button"
            class="boto"
            @click="netejaFiltres"
          >
            Treu els filtres
          </button>
          <p class="recompte mono" aria-live="polite">
            {{ formataNombre(quantsFiltrats) }} municipis
          </p>
        </div>

        <p class="nota-dimensio">{{ dimensioActual.desc }}</p>

        <Barres
          v-if="barresDimensio.length"
          :items="barresDimensio"
          :etiqueta="`Rànquing de ${dimensioActual.nom}`"
          llargues
        />
        <p v-else class="buit">No hi ha cap municipi amb aquests filtres.</p>
        <p class="peu-dades">
          El rànquing només mostra els deu primers del filtre triat i cap
          posició global barreja dimensions. Les xifres de cada fila són les
          mateixes quatre de la fitxa del municipi.
        </p>
      </section>

      <section class="bloc-dades" aria-labelledby="seccions-titol">
        <div class="cap-seccio">
          <h2 id="seccions-titol" class="subtitular">Què hi ha a cada secció del portal</h2>
          <p class="nota-dades">
            Cada portal de transparència té les mateixes
            {{ formataNombre(estadistiques.totals?.seccions ? Math.round(estadistiques.totals.seccions / ingerits) : 0) }}
            seccions. Aquesta és la suma de les dels
            {{ formataNombre(ingerits) }} municipis revisats.
          </p>
        </div>
        <Barres :items="seccions" etiqueta="Seccions del portal per estat" llargues :numerada="false" />
        <p class="peu-dades">
          Una secció amb la pàgina en blanc no és informació: és un forat de
          transparència. Les que només tenen el text de la pàgina tampoc no ho
          són: hi ha la descripció de què hi hauria d’haver, no el document.
        </p>
      </section>

      <section class="bloc-dades" aria-labelledby="tipus-titol">
        <div class="cap-seccio">
          <h2 id="tipus-titol" class="subtitular">Què publiquen els ajuntaments</h2>
          <p class="nota-dades">
            Documents dels conjunts de dades oberts, per tipus, sumats als
            {{ formataNombre(ingerits) }} municipis revisats. La nota de sota diu
            a quants municipis arriba cada tipus i quants documents en publica
            cadascun.
          </p>
        </div>
        <Barres :items="barresTipus" etiqueta="Documents per tipus" llargues />
        <p class="peu-dades">
          {{ formataNombre(documentsDeDades) }} documents venen dels conjunts de
          dades (actes, pressupostos, ordenances…) i
          {{ formataNombre(documentsDePagina) }} són documents i pàgines de la
          web oficial, que no tenen un tipus comú.
        </p>
      </section>

      <section v-if="barresDominants.length" class="bloc-dades" aria-labelledby="dominant-titol">
        <div class="cap-seccio">
          <h2 id="dominant-titol" class="subtitular">De què va cada portal</h2>
          <p class="nota-dades">
            El tipus de document que cada ajuntament publica més, comptat per
            municipis. No és el mateix que la llista de dalt: un ajuntament amb
            tres mil actes pot fer pujar el total sense que les actes siguin el
            que més es publica al país.
          </p>
        </div>
        <Barres :items="barresDominants" etiqueta="Tipus dominant de cada municipi" llargues :numerada="false" />
      </section>

      <section class="bloc-dades" aria-labelledby="plens-titol">
        <div class="cap-seccio">
          <h2 id="plens-titol" class="subtitular">Plens que consten per sota del mínim legal</h2>
          <p class="nota-dades">
            L’article 46.2.a de la Llei de bases del règim local demana al ple
            una sessió ordinària cada mes als municipis de més de 20.000
            habitants, cada dos mesos fins a 20.000 i cada tres mesos fins a
            5.000. {{ formataNombre(plens?.no_arriben ?? 0) }} municipis amb
            plens al corpus consten el {{ anyActual }} per sota del mínim.
          </p>
        </div>
        <Barres
          v-if="barresPlens.length"
          :items="barresPlens"
          etiqueta="Municipis amb menys sessions ordinàries del Ple que el mínim legal"
          llargues
        />
        <p class="peu-dades">
          Això diu el que consta publicat, no el que passa a l’ajuntament: un
          portal pot no penjar les actes o pot ser que nosaltres no les hàgim
          trobat. De {{ formataNombre(plens?.total_amb_dades ?? 0) }} municipis
          amb alguna sessió al corpus, aquests són els que més lluny queden del
          mínim.
        </p>
      </section>

      <section
        v-if="plensSenseActa.length"
        class="bloc-dades"
        aria-labelledby="sense-acta-titol"
      >
        <div class="cap-seccio">
          <h2 id="sense-acta-titol" class="subtitular">
            Convocatòries de Ple sense acta publicada
          </h2>
          <p class="nota-dades">
            Municipis que han convocat el Ple després de l’última acta que el
            portal té publicada. L’acta s’aprova a la sessió següent, així que
            una convocatòria posterior vol dir que hi ha hagut una sessió de la
            qual encara no consta l’acta. {{ formataNombre(plens?.sense_acta ?? 0) }}
            municipis. La barra són els dies entre l’última acta i la
            convocatòria.
          </p>
        </div>
        <Barres
          :items="plensSenseActa"
          etiqueta="Municipis amb convocatòria de Ple posterior a l'última acta"
          llargues
        />
        <p class="peu-dades">
          És un senyal, no una acusació: la convocatòria pot ser d’una sessió
          recent i l’acta encara no haver-se aprovat, o el portal pot no
          publicar les actes. Es mira abans que el mínim legal de l’any surti
          incomplert, i també quan ja no es veu (una sessió de desembre sense
          acta no es nota fins l’any següent).
        </p>
      </section>

      <section v-if="barresPerHabitant.length" class="bloc-dades" aria-labelledby="habitant-titol">
        <div class="cap-seccio">
          <h2 id="habitant-titol" class="subtitular">Qui publica més, per habitant</h2>
          <p class="nota-dades">
            Documents transcrits per cada mil habitants. En absolut sempre
            guanyen les ciutats; per habitant es veu l’esforç de qui té menys
            gent i menys pressupost.
          </p>
        </div>
        <Barres :items="barresPerHabitant" etiqueta="Documents per mil habitants" llargues />
      </section>

      <section v-if="manteniment" class="bloc-dades" aria-labelledby="manteniment-titol">
        <div class="cap-seccio">
          <h2 id="manteniment-titol" class="subtitular">Portals que no es mantenen</h2>
          <p class="nota-dades">
            De les seccions que declaren una data, quantes no s’han tocat des
            del 2019. Dels {{ formataNombre(manteniment.amb_contingut ?? ingerits) }}
            municipis amb contingut, els {{ formataNombre(manteniment.amb_data) }}
            que en declaren alguna.
          </p>
        </div>
        <Histograma
          :items="manteniment.franges"
          etiqueta="Municipis per proporció de seccions parades"
          destaca="primera"
        />
        <p class="peu-dades">
          {{ formataNombre(xifres.portals_parats ?? 0) }} municipis tenen més de
          la meitat de les seccions datades aturades. La data més recent del
          portal no serveix per a això: les seccions que alimenta un dataset es
          refresquen totes soles. Els altres
          {{ formataNombre(manteniment.sense_data) }} dels
          {{ formataNombre(manteniment.amb_contingut ?? ingerits) }} no
          declaren cap data: no se’n pot dir res.
        </p>
      </section>

      <section v-if="activitat.length" class="bloc-dades" aria-labelledby="activitat-titol">
        <div class="cap-seccio">
          <h2 id="activitat-titol" class="subtitular">Quan van tocar el portal per última vegada</h2>
          <p class="nota-dades">
            Municipis segons l’any de la secció datada més recent que manté
            l’ajuntament. Les seccions que alimenta un dataset oficial es
            refresquen totes soles i no diuen res de qui les manté.
          </p>
        </div>
        <Histograma
          :items="activitat"
          etiqueta="Municipis per any de la darrera actualització pròpia"
          destaca="cap"
        />
        <p class="peu-dades">
          {{ formataNombre(manteniment?.amb_data_propia ?? 0) }} municipis
          declaren alguna data pròpia. La resta no en declaren cap: no vol dir
          que el portal estigui aturat, vol dir que no ho podem saber.
        </p>
      </section>

      <section class="bloc-dades" aria-labelledby="parats-titol">
        <div class="cap-seccio">
          <h2 id="parats-titol" class="subtitular">Els portals més parats</h2>
          <p class="nota-dades">
            Municipis amb més proporció de seccions amb data anterior al 2019,
            entre els que tenen almenys vint seccions datades.
          </p>
        </div>
        <Barres :items="barresParats" etiqueta="Municipis amb més seccions parades" llargues />
      </section>

      <section v-if="rpuc" class="bloc-dades" aria-labelledby="rpuc-titol">
        <div class="cap-seccio">
          <h2 id="rpuc-titol" class="subtitular">El planejament urbanístic de tots els municipis</h2>
          <p class="nota-dades">
            El POUM o les normes subsidiàries no els publica l’ajuntament: són al
            Registre de Planejament Urbanístic de Catalunya, que és de la
            Generalitat. És l’única cosa que hi ha als 947 municipis.
          </p>
        </div>
        <Xifres :items="xifresRpuc" />
        <p class="peu-dades">
          El planejament municipal és on hi ha els escaneigs: les NNSS dels
          vuitanta no tenen capa de text. La transcripció hi va per tandes, i el
          que queda pendent s’apunta a l’informe d’OCR.
        </p>
      </section>

      <section class="bloc-dades" aria-labelledby="publica-titol">
        <div class="cap-seccio">
          <h2 id="publica-titol" class="subtitular">Qui publica més documents</h2>
          <p class="nota-dades">
            Els deu municipis amb més documents transcrits, de
            {{ formataNombre(ingerits) }} revisats. La nota diu la comarca i la
            població.
          </p>
        </div>
        <Barres :items="barresDocuments" etiqueta="Municipis amb més documents transcrits" llargues />
        <p class="peu-dades">
          {{ formataNombre(totals.documents) }} documents i
          {{ formataNombre(totals.pagines) }} pàgines en total. Un ajuntament
          petit amb un portal complet en pot tenir més que un de gran que no hi
          penja res.
        </p>
      </section>

      <p class="enllac-dades">
        <RouterLink to="/">Torna al directori</RouterLink> ·
        <RouterLink to="/cerca">Cerca dins del text</RouterLink>
      </p>
    </template>
  </div>
</template>

<style scoped>
.cap-dades {
  padding: 3.5rem 0 2.5rem;
  border-bottom: 2px solid var(--ink);
}

.cap-dades .xifres {
  margin-top: 2rem;
}

.bloc-dades {
  padding: var(--e-6) 0;
  border-bottom: var(--vora);
}

.bloc-dades > .xifres,
.bloc-dades > .barres,
.bloc-dades > .histograma {
  margin-top: 0;
}

.bloc-dades .barres + .peu-dades,
.bloc-dades .histograma + .peu-dades,
.bloc-dades .xifres + .peu-dades {
  margin-top: var(--e-4);
}

/* ---- Pestanyes i filtres del rànquing ---- */

.pestanyes {
  display: flex;
  flex-wrap: wrap;
  gap: 0;
  border: 1px solid var(--ink);
  margin-bottom: var(--e-3);
}

.pestanya {
  flex: 1 1 auto;
  min-height: 44px;
  padding: 0.5rem 0.9rem;
  font: inherit;
  font-size: var(--t-s);
  background: var(--paper-alt);
  color: var(--ink);
  border: 0;
  border-right: 1px solid var(--ink);
  cursor: pointer;
}

.pestanya:last-child {
  border-right: 0;
}

.pestanya[aria-pressed="true"] {
  background: var(--ink);
  color: var(--paper);
}

.filtres-ranquing {
  border-bottom: 0;
  padding-top: 0;
}

.nota-dimensio {
  max-width: var(--mesura);
  margin: 0 0 var(--e-3);
  font-size: var(--t-s);
  line-height: 1.5;
  color: var(--ink-soft);
}

.enllac-dades {
  margin: 2.5rem 0 0;
  font-size: var(--t-s);
}

@media (max-width: 640px) {
  .pestanya {
    flex: 1 1 40%;
    border-bottom: 1px solid var(--ink);
  }
}
</style>
