<script setup>
// L'estat de les dades: una pregunta per bloc, repartides en quatre vistes que
// van a l'adreça (`?vista=portals`) perquè es puguin enllaçar.
//
// Les xifres surten totes d'`estadistiques.json`, calculades amb el mateix
// denominador: aquí no se suma res que no vingui ja resolt.
import { computed, nextTick, onMounted, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { carregaEstadistiques } from '@/lib/estadistiques.js'
import { compta, formataData, formataDecimal, formataNombre, percentatge } from '@/lib/dades.js'
import { FRANGES_POBLACIO, anyDePlens, franjaPoblacio } from '@/lib/estat.js'
import { nomMunicipi, tipografia } from '@/lib/noms.js'
import { nomTipus } from '@/lib/tipus.js'
import Barres from '@/components/Barres.vue'
import Histograma from '@/components/Histograma.vue'
import Xifres from '@/components/Xifres.vue'

const VISTES = [
  { clau: 'resum', nom: 'Resum' },
  { clau: 'portals', nom: 'Portals' },
  { clau: 'plens', nom: 'Plens' },
  { clau: 'corpus', nom: 'Documents' },
]

const route = useRoute()
const router = useRouter()

const dades = ref(null)
const carregant = ref(true)

async function carrega() {
  carregant.value = true
  dades.value = await carregaEstadistiques()
  carregant.value = false
}
onMounted(carrega)

// ---- Pestanyes ----

const vista = computed(() => {
  const valor = [route.query.vista].flat()[0]
  return VISTES.some((v) => v.clau === valor) ? valor : 'resum'
})

function triaVista(clau) {
  router
    .replace({ query: { ...route.query, vista: clau === 'resum' ? undefined : clau } })
    .catch(() => {})
}

// Amb el teclat, una llista de pestanyes es recorre amb les fletxes.
function mou(event) {
  const pas = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
  if (!pas) return
  event.preventDefault()
  const actual = VISTES.findIndex((v) => v.clau === vista.value)
  const { clau } = VISTES[(actual + pas + VISTES.length) % VISTES.length]
  triaVista(clau)
  nextTick(() => document.getElementById(`pestanya-${clau}`)?.focus())
}

// ---- Peces comunes ----

const xifres = computed(() => dades.value?.xifres ?? {})
const ranquings = computed(() => dades.value?.ranquings ?? {})
const total = computed(() => xifres.value.municipis ?? 947)

const nom = (m) => nomMunicipi(m.nom, m.ine, { inici: true })
const habitants = (m) => compta(m.poblacio, 'habitant', 'habitants')
const lloc = (m) => [tipografia(m.comarca), habitants(m)].filter(Boolean).join(', ')
const part = (n, de) => (de ? (n / de) * 100 : 0)

// ---- Resum ----

const abast = computed(() => {
  const x = xifres.value
  return [
    { valor: formataNombre(x.revisats), etiqueta: 'municipis revisats' },
    { valor: formataNombre(x.documents), etiqueta: 'documents amb text' },
    { valor: formataNombre(x.pagines), etiqueta: 'pàgines llegides' },
    {
      valor: formataNombre(x.seccions_amb_contingut),
      etiqueta: 'seccions amb contingut',
      nota: `de ${formataNombre(x.seccions)} seccions dels portals`,
    },
  ]
})

const mitjanes = computed(() => {
  const d = xifres.value.dimensions ?? {}
  return [
    { valor: percentatge(d.cob, 1), etiqueta: 'cobertura', nota: 'seccions del portal amb documents que hem pogut llegir' },
    { valor: percentatge(d.fres, 1), etiqueta: 'actualització', nota: 'seccions amb l’últim document dins del termini' },
    { valor: percentatge(d.lect, 1), etiqueta: 'lectura', nota: 'documents enllaçats que hem pogut llegir' },
    { valor: formataDecimal(d.fonts), etiqueta: 'fonts per municipi', nota: 'fonts oficials amb algun document' },
  ]
})

const INDICADORS = [
  {
    clau: 'cob',
    nom: 'Cobertura',
    tant: true,
    desc: 'Percentatge de les 135 seccions del portal de transparència amb documents que hem pogut llegir.',
  },
  {
    clau: 'fres',
    nom: 'Actualització',
    tant: true,
    desc: 'Percentatge de seccions en què l’últim document és dins del període que els correspon.',
  },
  {
    clau: 'lect',
    nom: 'Lectura',
    tant: true,
    desc: 'Percentatge de documents enllaçats que hem pogut llegir. Depèn de MunicipIA, no de l’ajuntament.',
  },
  {
    clau: 'fonts',
    nom: 'Fonts',
    desc: 'Nombre de fonts oficials amb algun document: portal de transparència, conjunts de dades obertes, web municipal, butlletins, RPUC i plens.',
  },
  {
    clau: 'documents',
    nom: 'Documents',
    desc: 'Nombre de documents amb text. Per comparar municipis de mida semblant, filtra per població.',
  },
]

const clauIndicador = ref('cob')
const franja = ref('')
const comarca = ref('')
const indicador = computed(() => INDICADORS.find((i) => i.clau === clauIndicador.value))

const comarques = computed(() =>
  [...new Set((dades.value?.municipis ?? []).map((m) => m.comarca).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, 'ca')
  )
)

const filtrats = computed(() =>
  (dades.value?.municipis ?? []).filter(
    (m) =>
      m.documents > 0 &&
      (!franja.value || franjaPoblacio(m.poblacio)?.id === franja.value) &&
      (!comarca.value || m.comarca === comarca.value)
  )
)

const ranquing = computed(() => {
  const { clau, tant } = indicador.value
  return [...filtrats.value]
    .sort((a, b) => b[clau] - a[clau] || a.nom.localeCompare(b.nom, 'ca'))
    .slice(0, 10)
    .map((m) => ({
      clau: m.ine,
      nom: nom(m),
      valor: m[clau],
      maxim: tant ? 100 : undefined,
      text: tant ? percentatge(m[clau]) : formataNombre(m[clau]),
      nota: lloc(m),
      to: `/municipi/${m.ine}`,
    }))
})

function treuFiltres() {
  franja.value = ''
  comarca.value = ''
}

// ---- Portals ----

const seccions = computed(() => {
  const x = xifres.value
  const totes = x.seccions ?? 0
  const ambDocuments = x.seccions_amb_documents ?? 0
  const nomesPagina = (x.seccions_amb_contingut ?? 0) - ambDocuments
  const enBlanc = x.seccions_en_blanc ?? 0
  const fila = (nomFila, n, nota, buit = false) => ({
    nom: nomFila,
    valor: n,
    maxim: totes,
    text: percentatge(part(n, totes)),
    nota: `${formataNombre(n)} seccions${nota ? `, ${nota}` : ''}`,
    buit,
  })
  return [
    fila('Amb documents llegits', ambDocuments),
    fila('Només amb el text de la pàgina', nomesPagina),
    fila('En blanc', enBlanc, 'la pàgina hi és però no s’hi publica res', true),
    fila('Encara sense revisar o sense font', Math.max(0, totes - ambDocuments - nomesPagina - enBlanc)),
  ]
})

const perTipus = computed(() =>
  (dades.value?.per_tipus ?? []).slice(0, 8).map((t) => ({
    clau: t.id,
    nom: nomTipus(t.id),
    valor: t.documents,
    text: formataNombre(t.documents),
    nota: `a ${compta(t.municipis, 'municipi', 'municipis')}`,
  }))
)

const dominants = computed(() =>
  (dades.value?.tipus_dominant ?? []).slice(0, 6).map((t) => ({
    clau: t.id,
    nom: nomTipus(t.id),
    valor: t.municipis,
    text: formataNombre(t.municipis),
    nota: `${percentatge(t.percentatge)} dels municipis`,
  }))
)

const manteniment = computed(() => dades.value?.manteniment ?? null)

const activitat = computed(() =>
  (manteniment.value?.per_any ?? []).slice(-12).map((a) => ({ etiqueta: a.any, n: a.municipis }))
)

const aturats = computed(() =>
  (ranquings.value.parats ?? []).map((m) => ({
    clau: m.ine,
    nom: nom(m),
    valor: m.pct_antigues,
    maxim: 100,
    text: percentatge(m.pct_antigues),
    nota: `${m.seccions_antigues} de ${m.seccions_amb_data} seccions tenen una data anterior al 2019`,
    to: `/municipi/${m.ine}`,
  }))
)

// ---- Plens ----

const plens = computed(() => dades.value?.plens ?? {})
const anyPlens = computed(() => plens.value.any ?? anyDePlens())

const perSota = computed(() =>
  (plens.value.llista ?? []).slice(0, 12).map((m) => ({
    clau: m.ine,
    nom: nom(m),
    valor: part(m.plens_any, m.plens_minim),
    maxim: 100,
    text: `${m.plens_any} de ${m.plens_minim}`,
    nota: `${lloc(m)}${m.plens_ultima ? `. Últim ple trobat: ${formataData(m.plens_ultima)}` : ''}`,
    to: `/municipi/${m.ine}/plens`,
  }))
)

function dies(a, b) {
  return Math.round((Date.parse(b) - Date.parse(a)) / 86400000)
}

const senseActa = computed(() =>
  (plens.value.llista_sense_acta ?? [])
    .filter((m) => m.plens_acta)
    .slice(0, 12)
    .map((m) => {
      const n = dies(m.plens_acta, m.plens_convocatoria)
      return {
        clau: m.ine,
        nom: nom(m),
        valor: n,
        text: compta(n, 'dia', 'dies'),
        nota: `Última acta: ${formataData(m.plens_acta)}. Convocatòria: ${formataData(m.plens_convocatoria)}`,
        to: `/municipi/${m.ine}/plens`,
      }
    })
)

// ---- Documents ----

const perHabitant = computed(() =>
  (ranquings.value.documents_per_mil ?? []).slice(0, 10).map((m) => ({
    clau: m.ine,
    nom: nom(m),
    valor: part(m.documents, m.poblacio) * 10,
    text: formataNombre(Math.round(part(m.documents, m.poblacio) * 10)),
    nota: `${compta(m.documents, 'document', 'documents')} per a ${habitants(m)}`,
    to: `/municipi/${m.ine}`,
  }))
)

const mesDocuments = computed(() =>
  (ranquings.value.documents ?? []).slice(0, 10).map((m) => ({
    clau: m.ine,
    nom: nom(m),
    valor: m.documents,
    text: formataNombre(m.documents),
    nota: lloc(m),
    to: `/municipi/${m.ine}`,
  }))
)

const planejament = computed(() => {
  const r = dades.value?.rpuc
  if (!r) return []
  return [
    { valor: formataNombre(r.expedients), etiqueta: 'expedients' },
    { valor: formataNombre(r.documents), etiqueta: 'documents registrats' },
    {
      valor: formataNombre(r.amb_text),
      etiqueta: 'documents amb text',
      nota: `${percentatge(part(r.amb_text, r.documents))} del total`,
    },
  ]
})
</script>

<template>
  <div class="marc">
    <header class="cap-pagina">
      <h1 class="titular">Estat de les dades</h1>
      <p class="entradeta">
        Què publiquen els {{ formataNombre(total) }} ajuntaments de Catalunya als
        portals de transparència, què hi falta i què n’hem pogut llegir.
      </p>
    </header>

    <p v-if="carregant" class="panell buit" role="status">Carregant les dades…</p>
    <div v-else-if="!dades" class="panell buit">
      <p>No s’han pogut carregar les dades.</p>
      <button type="button" class="boto" @click="carrega">Torna-ho a provar</button>
    </div>

    <template v-else>
      <div class="pestanyes" role="tablist" aria-label="Vistes de les dades" @keydown="mou">
        <button
          v-for="v in VISTES"
          :id="`pestanya-${v.clau}`"
          :key="v.clau"
          type="button"
          role="tab"
          class="pestanya"
          aria-controls="vista"
          :aria-selected="vista === v.clau"
          :tabindex="vista === v.clau ? 0 : -1"
          @click="triaVista(v.clau)"
        >
          {{ v.nom }}
        </button>
      </div>

      <div id="vista" :key="vista" role="tabpanel" class="vista" :aria-labelledby="`pestanya-${vista}`">
        <template v-if="vista === 'resum'">
          <Xifres :items="abast" />

          <section class="bloc" aria-labelledby="mitjanes-titol">
            <div class="bloc-cap">
              <h2 id="mitjanes-titol" class="subtitular">Quatre indicadors</h2>
              <p class="nota">
                Cobertura i actualització descriuen què publica l’ajuntament;
                lectura i fonts, què n’hem pogut llegir.
              </p>
            </div>
            <Xifres :items="mitjanes" />
            <p class="nota peu-bloc">
              Mitjanes dels municipis amb algun document. Més de la meitat de les
              seccions dels portals estan en blanc.
            </p>
          </section>

          <section class="bloc" aria-labelledby="ranquing-titol">
            <div class="bloc-cap">
              <h2 id="ranquing-titol" class="subtitular">Els deu primers de cada indicador</h2>
              <p class="nota">{{ indicador.desc }}</p>
            </div>

            <div class="filtres" role="group" aria-label="Indicador">
              <button
                v-for="i in INDICADORS"
                :key="i.clau"
                type="button"
                class="filtre"
                :aria-pressed="clauIndicador === i.clau"
                @click="clauIndicador = i.clau"
              >
                {{ i.nom }}
              </button>
            </div>

            <div class="eines">
              <label class="camp">
                <span class="etiqueta">Població</span>
                <select v-model="franja" class="entrada">
                  <option value="">Qualsevol població</option>
                  <option v-for="f in FRANGES_POBLACIO" :key="f.id" :value="f.id">{{ f.nom }}</option>
                </select>
              </label>
              <label class="camp">
                <span class="etiqueta">Comarca</span>
                <select v-model="comarca" class="entrada">
                  <option value="">Totes les comarques</option>
                  <option v-for="c in comarques" :key="c" :value="c">{{ tipografia(c) }}</option>
                </select>
              </label>
              <button v-if="franja || comarca" type="button" class="boto" @click="treuFiltres">
                Treu els filtres
              </button>
              <p class="recompte" role="status">{{ compta(filtrats.length, 'municipi', 'municipis') }}</p>
            </div>

            <Barres v-if="ranquing.length" :items="ranquing" :etiqueta="`Rànquing: ${indicador.nom}`" />
            <p v-else class="panell buit">Cap municipi coincideix amb els filtres.</p>
          </section>
        </template>

        <template v-else-if="vista === 'portals'">
          <section class="bloc" aria-labelledby="seccions-titol">
            <div class="bloc-cap">
              <h2 id="seccions-titol" class="subtitular">Què hi ha a les seccions dels portals</h2>
              <p class="nota">
                Cada portal de transparència té 135 seccions. Aquesta és la suma
                de tots els municipis.
              </p>
            </div>
            <Barres :items="seccions" etiqueta="Seccions dels portals segons el contingut" llargues :numerada="false" />
          </section>

          <div class="parella">
            <section aria-labelledby="tipus-titol">
              <div class="bloc-cap">
                <h2 id="tipus-titol" class="subtitular">Què publiquen els ajuntaments</h2>
                <p class="nota">
                  Documents per tipus. S’hi afegeixen
                  {{ formataNombre(xifres.documents_de_pagina) }} documents i
                  pàgines dels webs oficials, que no tenen tipus.
                </p>
              </div>
              <Barres :items="perTipus" etiqueta="Documents per tipus" />
            </section>

            <section aria-labelledby="dominant-titol">
              <div class="bloc-cap">
                <h2 id="dominant-titol" class="subtitular">Què publica més cada ajuntament</h2>
                <p class="nota">Nombre de municipis segons el tipus de document que més publiquen.</p>
              </div>
              <Barres :items="dominants" etiqueta="Municipis segons el tipus de document més freqüent" />
            </section>
          </div>

          <div class="parella">
            <section v-if="activitat.length" aria-labelledby="activitat-titol">
              <div class="bloc-cap">
                <h2 id="activitat-titol" class="subtitular">Última actualització de cada portal</h2>
                <p class="nota">
                  Municipis segons l’any de la secció més recent que actualitza
                  l’ajuntament, sense les que s’actualitzen automàticament.
                </p>
              </div>
              <Histograma :items="activitat" etiqueta="Municipis per any de l’última actualització" destaca="cap" />
            </section>

            <section v-if="manteniment" aria-labelledby="manteniment-titol">
              <div class="bloc-cap">
                <h2 id="manteniment-titol" class="subtitular">Seccions aturades abans del 2019</h2>
                <p class="nota">
                  Municipis segons la part de les seccions amb data que no
                  s’actualitza des d’abans del 2019. A
                  {{ formataNombre(xifres.portals_parats) }} en són més de la meitat.
                </p>
              </div>
              <Histograma :items="manteniment.franges" etiqueta="Municipis per proporció de seccions aturades" destaca="cap" />
            </section>
          </div>

          <section v-if="aturats.length" class="bloc" aria-labelledby="aturats-titol">
            <div class="bloc-cap">
              <h2 id="aturats-titol" class="subtitular">Els portals menys actualitzats</h2>
              <p class="nota">
                Percentatge de seccions amb una data anterior al 2019, entre els
                municipis que tenen data a vint seccions o més.
              </p>
            </div>
            <Barres :items="aturats" etiqueta="Municipis amb més seccions aturades" llargues />
          </section>
        </template>

        <template v-else-if="vista === 'plens'">
          <section class="bloc" aria-labelledby="minim-titol">
            <div class="bloc-cap">
              <h2 id="minim-titol" class="subtitular">Plens per sota del mínim legal</h2>
              <p class="nota">
                La Llei de bases del règim local (article 46.2.a) exigeix un ple
                ordinari cada mes als municipis de més de 20.000 habitants, cada
                dos mesos als de 5.001 a 20.000 i cada tres mesos a la resta. El
                {{ anyPlens }}, {{ compta(plens.no_arriben ?? 0, 'municipi està', 'municipis estan') }}
                per sota del mínim. Aquests són els que en tenen menys.
              </p>
            </div>
            <Barres v-if="perSota.length" :items="perSota" etiqueta="Municipis amb menys plens ordinaris que el mínim legal" llargues />
            <p class="nota peu-bloc">
              Només compten els plens publicats que hem trobat: un ajuntament pot
              haver fet el ple i no haver-ne penjat l’acta.
            </p>
          </section>

          <section v-if="senseActa.length" class="bloc" aria-labelledby="acta-titol">
            <div class="bloc-cap">
              <h2 id="acta-titol" class="subtitular">Convocatòries de ple sense acta publicada</h2>
              <p class="nota">
                {{ compta(plens.sense_acta ?? 0, 'municipi ha', 'municipis han') }}
                convocat un ple després de l’última acta publicada al portal. La
                barra mesura els dies que van d’una data a l’altra.
              </p>
            </div>
            <Barres :items="senseActa" etiqueta="Municipis amb una convocatòria de ple posterior a l’última acta" llargues />
            <p class="nota peu-bloc">
              La convocatòria pot ser recent i l’acta, encara pendent d’aprovar.
            </p>
          </section>
        </template>

        <template v-else>
          <div class="parella">
            <section aria-labelledby="habitant-titol">
              <div class="bloc-cap">
                <h2 id="habitant-titol" class="subtitular">Qui publica més, per habitant</h2>
                <p class="nota">Documents amb text per cada mil habitants.</p>
              </div>
              <Barres :items="perHabitant" etiqueta="Documents per mil habitants" />
            </section>

            <section aria-labelledby="documents-titol">
              <div class="bloc-cap">
                <h2 id="documents-titol" class="subtitular">Qui publica més documents</h2>
                <p class="nota">Nombre total de documents amb text.</p>
              </div>
              <Barres :items="mesDocuments" etiqueta="Municipis amb més documents amb text" />
            </section>
          </div>

          <section v-if="planejament.length" class="bloc" aria-labelledby="rpuc-titol">
            <div class="bloc-cap">
              <h2 id="rpuc-titol" class="subtitular">Planejament urbanístic</h2>
              <p class="nota">
                El POUM i les normes subsidiàries són al Registre de Planejament
                Urbanístic de Catalunya, de la Generalitat. N’hi ha dels
                {{ formataNombre(total) }} municipis.
              </p>
            </div>
            <Xifres :items="planejament" />
            <p class="nota peu-bloc">
              Moltes normes subsidiàries dels anys vuitanta són documents
              escanejats, sense text que es pugui seleccionar.
            </p>
          </section>
        </template>
      </div>

      <p class="nota peu-dades">
        Dades del {{ formataData(dades.generat) }}. També les pots
        <RouterLink to="/agents">consultar en obert des d’un programa o una IA</RouterLink>.
      </p>
    </template>
  </div>
</template>

<style scoped>
.vista > .bloc:first-child,
.vista > .parella:first-child {
  margin-top: 0;
}

.filtres {
  margin-bottom: var(--e-4);
}

.parella {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--e-8);
  align-items: start;
  margin-top: var(--e-8);
}

.peu-dades {
  margin-top: var(--e-8);
}

@media (max-width: 960px) {
  .parella {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 560px) {
  .eines > .camp {
    flex: 1 1 100%;
  }
}
</style>
