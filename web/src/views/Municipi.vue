<script setup>
// Fitxa del municipi.
//
// L'ordre és el de qui hi arriba amb una pregunta: cercar dins dels documents,
// anar a les seccions que més es consulten, recórrer tot el portal secció per
// secció i, al final, saber fins a quin punt es pot refiar del que veu.
//
//   arbre.json     les 135 seccions, sense documents
//   estat.json     els quatre indicadors
//   novetats.json  els documents més recents
//   fonts.json     d'on surt cada document (només quan s'obre el desplegable)
//   enllacos.json  els enllaços trencats (només quan s'obre el desplegable)
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { compta, formataData, formataDataCurta, formataDecimal, formataNombre, percentatge } from '@/lib/dades.js'
import { deNom, nomMunicipi, tipografia } from '@/lib/noms.js'
import { titolNet } from '@/lib/titols.js'
import { contingutSeccio, nomSeccio } from '@/lib/seccions.js'
import { anyDePlens } from '@/lib/estat.js'
import { nomTipus } from '@/lib/tipus.js'
import { arbreDe, enllacosDe, estatDe, fontsDe, novetatsDe, seccionsDelArbre } from '@/lib/ooff.js'
import { comparacioSemblant } from '@/lib/comarques.js'
import { carregaResumsCurt } from '@/lib/resums.js'
import { actualitzaMetadades, metadadesMunicipi, metadadesRuta, ORIGEN } from '@/lib/seo.js'
import { desaVisitat } from '@/lib/memoria.js'
import EnllacExtern from '@/components/EnllacExtern.vue'
import FontsDades from '@/components/FontsDades.vue'

const props = defineProps({
  ine: { type: String, required: true },
})

const router = useRouter()

const arbre = ref(null)
const estat = ref(null)
const novetats = ref([])
const resums = ref(null)
const fonts = ref(null)
const enllacos = ref(null)
const carregant = ref(true)
const consulta = ref('')

const municipi = computed(() => arbre.value?.municipi ?? null)
const resum = computed(() => arbre.value?.resum ?? null)
const anyActual = new Date().getFullYear()
const anyComparat = anyDePlens()

const nomTitol = computed(() => nomMunicipi(municipi.value?.nom, props.ine, { inici: true }))
const denom = computed(() => deNom(municipi.value?.nom, props.ine))

// ---- Càrrega ----

let peticio = 0

async function carrega() {
  const meva = ++peticio
  const { ine } = props
  carregant.value = true
  arbre.value = null
  estat.value = null
  novetats.value = []
  resums.value = null
  fonts.value = null
  enllacos.value = null
  consulta.value = ''
  filtre.value = 'contingut'

  const resta = Promise.all([novetatsDe(ine), carregaResumsCurt()])
  const [a, e] = await Promise.all([arbreDe(ine), estatDe(ine)])
  if (meva !== peticio) return
  arbre.value = a
  estat.value = e
  carregant.value = false

  if (!a?.municipi) {
    actualitzaMetadades(metadadesRuta({ name: 'no-trobada' }))
    return
  }
  desaVisitat(ine, nomMunicipi(a.municipi.nom, ine, { inici: true }))
  const metadades = metadadesMunicipi({
    ...a.municipi,
    ine,
    documents: a.resum?.documents ?? 0,
    seccions: a.resum?.seccions ?? 135,
    amb_dades: a.resum?.amb_dades ?? 0,
  })
  actualitzaMetadades({ ...metadades, url: `${ORIGEN}/municipi/${ine}` })

  const [n, r] = await resta
  if (meva !== peticio) return
  novetats.value = n?.novetats ?? []
  resums.value = r
}

async function carregaFonts(esdeveniment) {
  if (!esdeveniment.target.open || fonts.value) return
  const { ine } = props
  const dades = await fontsDe(ine)
  if (ine === props.ine) fonts.value = dades ?? { fonts: [] }
}

async function carregaEnllacos(esdeveniment) {
  if (!esdeveniment.target.open || enllacos.value) return
  const { ine } = props
  const dades = await enllacosDe(ine)
  if (ine === props.ine) enllacos.value = dades ?? { enllacos: [] }
}

// ---- Capçalera ----

const fetsMunicipi = computed(() => {
  const m = municipi.value
  if (!m) return []
  return [
    m.poblacio && {
      nom: 'Població',
      valor: `${formataNombre(m.poblacio)} habitants${m.any_poblacio ? ` (${m.any_poblacio})` : ''}`,
    },
    m.gentilici && { nom: 'Gentilici', valor: tipografia(m.gentilici) },
    m.codi_postal && { nom: 'Codi postal', valor: m.codi_postal },
    m.partit_judicial && { nom: 'Partit judicial', valor: tipografia(m.partit_judicial) },
  ].filter(Boolean)
})

function cerca() {
  const q = consulta.value.trim()
  router.push({ path: '/cerca', query: { ...(q ? { q } : {}), municipi: props.ine } })
}

// ---- Les seccions del portal ----

const cobertura = computed(() => estat.value?.ajuntament?.cobertura ?? null)
const frescor = computed(() => estat.value?.ajuntament?.frescor ?? null)
const lectura = computed(() => estat.value?.municipia?.lectura ?? null)
const plens = computed(() => frescor.value?.plens ?? null)

const ESTAT_PER_DEFECTE = {
  'amb-dades': 'amb-text',
  'amb-pagina': 'nomes-pagina',
  'pagina-buida': 'en-blanc',
}

const TEXT_ESTAT = {
  'publicat-no-llegit': 'pendent de llegir',
  'nomes-pagina': 'només una pàgina',
  'en-blanc': 'en blanc',
  'sense-font': 'sense font',
  'no-revisat': 'no revisada',
}

const seccions = computed(() => {
  const perSeccio = new Map((cobertura.value?.per_seccio ?? []).map((s) => [s.id, s.estat]))
  return seccionsDelArbre(arbre.value).map((s) => {
    const cob = perSeccio.get(s.id) ?? ESTAT_PER_DEFECTE[s.estat] ?? 'no-revisat'
    const contingut = contingutSeccio(s)
    return {
      ...s,
      cob,
      titol: nomSeccio(s),
      text: contingut || TEXT_ESTAT[cob] || '',
      teContingut: Boolean(contingut) || cob === 'amb-text',
    }
  })
})

const filtre = ref('contingut')

const FILTRES = {
  contingut: (s) => s.teContingut,
  blanc: (s) => s.cob === 'en-blanc',
  totes: () => true,
}

const filtres = computed(() =>
  [
    { id: 'contingut', nom: 'Amb contingut' },
    { id: 'blanc', nom: 'En blanc' },
    { id: 'totes', nom: 'Totes' },
  ]
    .map((f) => ({ ...f, n: seccions.value.filter(FILTRES[f.id]).length }))
    .filter((f) => f.n > 0)
)

const families = computed(() =>
  (arbre.value?.families ?? [])
    .map((familia) => {
      const propies = seccions.value.filter((s) => s.familiaId === familia.id)
      const visibles = propies.filter(FILTRES[filtre.value])
      const blocs = (familia.blocs ?? [])
        .map((bloc) => ({
          id: bloc.id,
          nom: tipografia(bloc.nom),
          seccions: visibles.filter((s) => s.blocId === bloc.id),
        }))
        .filter((bloc) => bloc.seccions.length)
      return {
        id: familia.id,
        nom: tipografia(familia.nom),
        total: propies.length,
        ambContingut: propies.filter((s) => s.teContingut).length,
        visibles: visibles.length,
        // Un bloc que és una sola secció amb el mateix nom no necessita títol.
        blocs: blocs.map((bloc) => ({
          ...bloc,
          ambTitol: blocs.length > 1 && !bloc.seccions.every((s) => s.titol === bloc.nom),
        })),
      }
    })
    .filter((familia) => familia.visibles)
)

function xifraFamilia(familia) {
  if (filtre.value === 'blanc') return `${familia.visibles} en blanc`
  return `${familia.ambContingut} de ${familia.total}`
}

// A l'escriptori tot el directori és obert; al mòbil les famílies es pleguen
// perquè es vegin totes sis d'un cop d'ull.
const obertes = ref(true)

function mailtoSeccio(s) {
  const correu = municipi.value?.correu
  if (!correu) return null
  const assumpte = `Secció en blanc al portal de transparència: ${s.titol}`
  const cos = `Bon dia,\n\nLa secció «${s.titol}» del vostre portal de transparència és en blanc${
    s.url ? ` (${s.url})` : ''
  }.\n\nHi podríeu publicar la informació que hi correspon?\n\nGràcies.`
  return `mailto:${correu}?subject=${encodeURIComponent(assumpte)}&body=${encodeURIComponent(cos)}`
}

// ---- El més consultat ----

const teTipus = (tipus) => (s) => (s.tipus ?? []).includes(tipus) && s.teContingut

const dreceres = computed(() => {
  const llista = []
  const sessions = resum.value?.sessions ?? 0
  if (sessions) {
    llista.push({
      titol: 'Plens',
      to: `/municipi/${props.ine}/plens`,
      detall: plens.value?.ultima_sessio
        ? `${compta(sessions, 'sessió', 'sessions')}. L’última: ${formataDataCurta(plens.value.ultima_sessio)}`
        : compta(sessions, 'sessió', 'sessions'),
    })
  }
  for (const [tipus, titol] of [
    ['pressupost', 'Pressupostos'],
    ['ordenances-fiscals', 'Ordenances fiscals'],
    ['ordenances-reguladores', 'Ordenances i reglaments'],
    ['planejament-rpuc', 'Urbanisme'],
    ['convocatories-personal', 'Convocatòries de personal'],
    ['convocatories-subvencions', 'Subvencions i ajuts'],
    ['cartipas', 'Cartipàs'],
  ]) {
    const seccio = seccions.value.find(teTipus(tipus))
    if (!seccio) continue
    const n = seccio.n ? compta(seccio.n, 'document', 'documents') : seccio.text
    llista.push({
      titol,
      to: `/municipi/${props.ine}/seccio/${seccio.slug}`,
      detall: n,
    })
  }
  return llista.slice(0, 6)
})

// ---- Documents recents ----

const recents = computed(() =>
  novetats.value.slice(0, 7).map((n) => {
    const interna = ['extret', 'publicada'].includes(n.estat) && n.id
    return {
      id: n.id ?? n.url,
      titol: titolNet(n.titol, { url: n.url, alternatiu: nomTipus(n.tipus) }),
      tipus: nomTipus(n.tipus),
      data: n.data,
      to: interna ? `/municipi/${props.ine}/document/${encodeURIComponent(n.id)}` : null,
      url: interna ? null : n.url,
    }
  })
)

// ---- Plens per any ----

const plensPerAny = computed(() => {
  const p = plens.value
  const anys = (p?.per_any ?? []).slice(-10)
  if (anys.length < 2) return null
  const minim = p.minim_legal_any ?? 0
  const maxim = Math.max(minim, ...anys.map((a) => a.sessions), 1)
  return {
    minim,
    alcadaMinim: `${(minim / maxim) * 100}%`,
    anys: anys.map((a) => ({
      ...a,
      alcada: `${(a.sessions / maxim) * 100}%`,
      // L'any en curs encara no es pot jutjar.
      curt: a.any !== anyActual && a.sessions < minim,
    })),
  }
})

// ---- Fins on arriben les dades ----

const indicadors = computed(() => {
  const r = resum.value
  const c = cobertura.value
  const f = frescor.value?.resum
  const l = lectura.value
  if (!r) return []
  return [
    {
      nom: 'Cobertura',
      valor: percentatge(r.cob ?? 0),
      detall: c?.total
        ? `${formataNombre(c.amb_text)} de les ${formataNombre(c.total)} seccions del portal tenen contingut`
        : 'Encara no hem revisat el portal',
    },
    {
      nom: 'Actualització',
      valor: percentatge(r.fres ?? 0),
      detall:
        f && (f.al_dia || f.endarrerit || f.aturat)
          ? `${compta(f.al_dia ?? 0, 'secció', 'seccions')} al dia, ${compta(f.endarrerit ?? 0, 'endarrerida', 'endarrerides')}, ${compta(f.aturat ?? 0, 'aturada', 'aturades')} i ${formataNombre(f.sense_data ?? 0)} sense data`
          : 'Cap secció té documents amb data',
    },
    {
      nom: 'Lectura',
      valor: percentatge(r.lect ?? 0),
      detall: l?.unics
        ? `Hem llegit ${formataNombre(l.extret)} dels ${compta(l.unics, 'document enllaçat', 'documents enllaçats')}`
        : 'No hi ha cap document enllaçat',
    },
    {
      nom: 'Fonts',
      valor: formataNombre(r.fonts ?? 0),
      detall: 'Fonts oficials que aporten algun document',
    },
  ]
})

const errorsLectura = computed(() => {
  const l = lectura.value
  if (!l) return null
  const errors = (l.errors ?? []).reduce((n, e) => n + (e.n ?? 0), 0)
  const parts = []
  if (errors) parts.push(`${formataNombre(errors)} que no s’han pogut obrir`)
  if (l.sense_document) parts.push(`${formataNombre(l.sense_document)} enllaços sense cap document`)
  if (l.sense_text) parts.push(`${formataNombre(l.sense_text)} sense text llegible`)
  if (l.pendent_ocr) parts.push(`${formataNombre(l.pendent_ocr)} escanejats que encara hem de llegir`)
  if (!parts.length) return null
  const ultim = parts.pop()
  return `Què ens falta per llegir: ${parts.length ? `${parts.join(', ')} i ${ultim}` : ultim}.`
})

const enllacosResum = computed(() => estat.value?.ajuntament?.enllacos ?? null)
const nEnllacos = computed(
  () => (enllacosResum.value?.trencats ?? 0) + (enllacosResum.value?.retirats ?? 0)
)

const comparacio = computed(() => {
  if (!resums.value || !municipi.value) return null
  const c = comparacioSemblant({
    ine: props.ine,
    municipi: municipi.value,
    municipis: Object.entries(resums.value).map(([ine, m]) => ({ ...m, ine })),
    resums: resums.value,
  })
  return c?.ambDocuments ? c : null
})

const filesComparacio = computed(() => {
  const c = comparacio.value
  const r = resum.value
  if (!c || !r) return []
  const fila = (x) => ({
    cob: percentatge(x.cob ?? 0),
    fres: percentatge(x.fres ?? 0),
    lect: percentatge(x.lect ?? 0),
    fonts: formataDecimal(x.fonts ?? 0),
    plens: formataDecimal(x.plens_any ?? 0),
  })
  return [
    { clau: props.ine, nom: nomTitol.value, propi: true, ...fila(r) },
    ...c.veins.map((v) => ({
      clau: v.ine,
      nom: nomMunicipi(v.nom, v.ine, { inici: true }),
      to: `/municipi/${v.ine}`,
      ...fila(v),
    })),
    { clau: 'mitjana', nom: 'Mitjana dels semblants', ...fila(c.mitjanes) },
  ]
})

onMounted(() => {
  obertes.value = window.matchMedia('(min-width: 861px)').matches
  carrega()
})
watch(() => props.ine, carrega)
</script>

<template>
  <div class="marc">
    <p v-if="carregant" class="buit" role="status">Carregant la fitxa…</p>

    <header v-else-if="!municipi" class="cap-pagina">
      <h1 class="titular">No trobem aquest municipi</h1>
      <p class="entradeta">
        No hi ha cap municipi amb el codi INE {{ ine }}, o no se n’han pogut
        carregar les dades.
      </p>
      <p class="accions accions-error">
        <RouterLink class="boto fort" to="/">Consulta tots els municipis</RouterLink>
        <button type="button" class="boto" @click="carrega">Torna-ho a provar</button>
      </p>
    </header>

    <template v-else>
      <header class="cap-pagina cap-municipi">
        <div>
          <ol class="engrunes">
            <li><RouterLink to="/">Municipis</RouterLink></li>
            <li v-if="municipi.comarca">
              <RouterLink :to="{ path: '/', query: { comarca: municipi.comarca } }">{{
                tipografia(municipi.comarca)
              }}</RouterLink>
            </li>
          </ol>
          <h1 class="titular nom-municipi">{{ nomTitol }}</h1>
          <dl class="fets">
            <div v-for="f in fetsMunicipi" :key="f.nom">
              <dt>{{ f.nom }}</dt>
              <dd>{{ f.valor }}</dd>
            </div>
          </dl>
        </div>

        <div class="cap-accions">
          <form class="cerca-municipi" role="search" @submit.prevent="cerca">
            <label class="etiqueta" for="cerca-municipi">Cerca als documents {{ denom }}</label>
            <div class="cerca-fila">
              <input
                id="cerca-municipi"
                v-model="consulta"
                class="entrada"
                type="search"
                name="q"
                autocomplete="off"
                enterkeyhint="search"
                placeholder="Una paraula, un nom, un carrer…"
              />
              <button type="submit" class="boto fort">Cerca</button>
            </div>
          </form>
          <p class="enllacos-oficials">
            <EnllacExtern v-if="arbre.portal?.url" :href="arbre.portal.url">Portal de transparència</EnllacExtern>
            <EnllacExtern v-if="municipi.web" :href="municipi.web">Web municipal</EnllacExtern>
            <a v-if="municipi.correu" :href="`mailto:${municipi.correu}`">Escriu a l’ajuntament</a>
          </p>
        </div>
      </header>

      <p v-if="arbre.ingesta?.motiu" class="avis avis-ingesta">
        Encara no hem pogut llegir el portal de transparència {{ denom }}. De
        moment, només hi ha el planejament urbanístic del registre de la
        Generalitat.
      </p>

      <nav v-if="dreceres.length" aria-label="El més consultat">
        <ul class="xifres dreceres">
          <li v-for="d in dreceres" :key="d.to">
            <RouterLink :to="d.to">
              <span class="drecera-titol">{{ d.titol }}</span>
              <span class="xifra-nota">{{ d.detall }}</span>
            </RouterLink>
          </li>
        </ul>
      </nav>

      <div class="cos">
        <section class="directori" aria-labelledby="directori-titol">
          <div class="bloc-cap">
            <h2 id="directori-titol" class="subtitular">Tot el que publica l’ajuntament</h2>
            <p class="nota">
              Les seccions del portal de transparència {{ denom }}, en el mateix
              ordre que a la resta de municipis.
            </p>
          </div>

          <div class="filtres" role="group" aria-label="Quines seccions es mostren">
            <button
              v-for="f in filtres"
              :key="f.id"
              type="button"
              class="filtre"
              :aria-pressed="filtre === f.id"
              @click="filtre = f.id"
            >
              {{ f.nom }} ({{ formataNombre(f.n) }})
            </button>
          </div>

          <p v-if="filtre === 'blanc'" class="nota nota-blanc">
            La pàgina oficial existeix, però l’ajuntament no hi ha publicat
            res.<template v-if="municipi.correu">
              Pots demanar-li que ho faci: el correu ja surt redactat.</template
            >
          </p>

          <div class="panell families">
            <details
              v-for="familia in families"
              :key="`${ine}-${familia.id}`"
              class="desplegable"
              :open="obertes"
            >
              <summary>
                {{ familia.nom }}
                <span class="desplegable-xifra">{{ xifraFamilia(familia) }}</span>
              </summary>
              <div class="desplegable-cos">
                <section v-for="bloc in familia.blocs" :key="bloc.id" class="bloc-seccions">
                  <h3 v-if="bloc.ambTitol">{{ bloc.nom }}</h3>
                  <ul>
                    <li v-for="s in bloc.seccions" :key="s.id" :class="{ apagada: !s.teContingut }">
                      <RouterLink :to="`/municipi/${ine}/seccio/${s.slug}`">{{ s.titol }}</RouterLink>
                      <a
                        v-if="filtre === 'blanc' && mailtoSeccio(s)"
                        class="seccio-dada"
                        :href="mailtoSeccio(s)"
                        :aria-label="`Demana a l’ajuntament que publiqui: ${s.titol}`"
                        >Demana-ho</a
                      >
                      <span v-else class="seccio-dada">{{ s.text }}</span>
                    </li>
                  </ul>
                </section>
              </div>
            </details>
          </div>
        </section>

        <aside class="lateral">
          <section v-if="recents.length" aria-labelledby="recents-titol">
            <h2 id="recents-titol" class="subtitular">Documents recents</h2>
            <ol class="recents">
              <li v-for="n in recents" :key="n.id">
                <RouterLink v-if="n.to" :to="n.to">{{ n.titol }}</RouterLink>
                <EnllacExtern v-else-if="n.url" :href="n.url">{{ n.titol }}</EnllacExtern>
                <span v-else>{{ n.titol }}</span>
                <span class="recent-meta">{{ formataDataCurta(n.data) }}, {{ n.tipus.toLowerCase() }}</span>
              </li>
            </ol>
            <p class="nota peu-bloc">
              <a :href="`/dades/${arbre.slug}/novetats.xml`">Segueix les novetats (canal Atom)</a>
            </p>
          </section>

          <section v-if="plensPerAny" aria-labelledby="plens-titol">
            <h2 id="plens-titol" class="subtitular">Plens ordinaris per any</h2>
            <div class="columnes" :style="{ '--minim': plensPerAny.alcadaMinim }">
              <ol>
                <li v-for="a in plensPerAny.anys" :key="a.any">
                  <span class="columna-xifra">{{ a.sessions }}</span>
                  <span class="columna-pista">
                    <span class="columna" :class="{ curta: a.curt }" :style="{ height: a.alcada }"></span>
                  </span>
                  <span class="columna-any"><span class="sr-only">plens el </span>{{ a.any }}</span>
                </li>
              </ol>
            </div>
            <p class="nota peu-bloc">
              La línia marca el mínim legal, {{ plensPerAny.minim }} l’any.
              Només hi comptem els plens que hem trobat publicats.
              <RouterLink :to="`/municipi/${ine}/plens`">Consulta tots els plens</RouterLink>
            </p>
          </section>
        </aside>
      </div>

      <section v-if="estat" class="bloc" aria-labelledby="estat-titol">
        <div class="bloc-cap">
          <h2 id="estat-titol" class="subtitular">Fins on arriben aquestes dades</h2>
          <p class="nota">
            La cobertura i l’actualització depenen de l’ajuntament; la lectura i
            les fonts, de MunicipIA.
          </p>
        </div>

        <ul class="xifres">
          <li v-for="i in indicadors" :key="i.nom">
            <span class="xifra-nom">{{ i.nom }}</span>
            <span class="xifra">{{ i.valor }}</span>
            <span class="xifra-nota">{{ i.detall }}</span>
          </li>
        </ul>

        <div class="panell detalls">
          <details class="desplegable">
            <summary>Com es calculen els indicadors</summary>
            <div class="desplegable-cos">
              <dl class="calcul">
                <dt>Cobertura</dt>
                <dd>
                  Percentatge de les 135 seccions del portal amb documents o
                  taules que hem pogut llegir.
                </dd>
                <dt>Actualització</dt>
                <dd>
                  Comparem la data de l’últim document de cada secció amb la
                  periodicitat que li correspon. És al dia fins a 1,5 vegades el
                  període, endarrerida fins a 3 i aturada a partir d’aquí. Les
                  seccions sense data compten com a no actualitzades.
                </dd>
                <dt>Lectura</dt>
                <dd>
                  Percentatge dels documents enllaçats que hem pogut llegir,
                  comptant un sol cop els repetits. {{ errorsLectura }}
                </dd>
                <dt>Mínim de plens</dt>
                <dd>
                  L’article 46.2.a de la Llei de bases del règim local exigeix 4
                  plens ordinaris l’any fins a 5.000 habitants, 6 fins a 20.000 i
                  12 a partir d’aquí.
                </dd>
              </dl>
            </div>
          </details>

          <details class="desplegable" @toggle="carregaFonts">
            <summary>
              D’on surten les dades
              <span class="desplegable-xifra">{{ compta(resum?.fonts ?? 0, 'font', 'fonts') }}</span>
            </summary>
            <div class="desplegable-cos">
              <p v-if="!fonts" class="nota" role="status">Carregant les fonts…</p>
              <FontsDades v-else :fonts="fonts.fonts ?? []" :te-graf="Boolean(fonts.te_graf)" />
            </div>
          </details>

          <details v-if="nEnllacos" class="desplegable" @toggle="carregaEnllacos">
            <summary>
              Enllaços trencats
              <span class="desplegable-xifra">{{ formataNombre(nEnllacos) }}</span>
            </summary>
            <div class="desplegable-cos">
              <p class="nota">
                L’ajuntament encara enllaça aquests documents, però ja no són al
                servidor.<template v-if="enllacosResum.retirats">
                  {{
                    enllacosResum.retirats === 1
                      ? 'Un és un edicte retirat del tauler'
                      : `${formataNombre(enllacosResum.retirats)} són edictes retirats del tauler`
                  }}
                  en acabar el termini.</template
                >
              </p>
              <p v-if="!enllacos" class="nota" role="status">Carregant els enllaços…</p>
              <ul v-else class="llista-enllacos">
                <li v-for="e in (enllacos.enllacos ?? []).slice(0, 40)" :key="e.id ?? e.url">
                  <EnllacExtern v-if="e.url" :href="e.url">{{
                    titolNet(e.titol, { url: e.url, alternatiu: nomTipus(e.tipus) })
                  }}</EnllacExtern>
                  <span class="seccio-dada">{{ e.host }}</span>
                </li>
              </ul>
              <p v-if="(enllacos?.enllacos ?? []).length > 40" class="nota peu-bloc">
                Es mostren els 40 primers.
              </p>
            </div>
          </details>

          <details v-if="comparacio" class="desplegable">
            <summary>
              Comparació amb municipis semblants
              <span class="desplegable-xifra">{{ tipografia(comparacio.comarca) }}</span>
            </summary>
            <div class="desplegable-cos">
              <p id="comparacio-nota" class="nota">
                Municipis de la mateixa comarca i de la mateixa franja de
                població ({{ comparacio.franja.nom.toLowerCase() }}).
              </p>
              <div
                class="taula-marc"
                role="region"
                tabindex="0"
                aria-label="Comparació amb municipis semblants"
              >
                <table class="taula-dades taula-comparacio" aria-describedby="comparacio-nota">
                  <thead>
                    <tr>
                      <th scope="col">Municipi</th>
                      <th scope="col" class="dreta">Cobertura</th>
                      <th scope="col" class="dreta">Actualització</th>
                      <th scope="col" class="dreta">Lectura</th>
                      <th scope="col" class="dreta">Fonts</th>
                      <th scope="col" class="dreta">Plens {{ anyComparat }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="f in filesComparacio" :key="f.clau" :class="{ propi: f.propi }">
                      <th scope="row">
                        <RouterLink v-if="f.to" :to="f.to">{{ f.nom }}</RouterLink>
                        <template v-else>{{ f.nom }}</template>
                      </th>
                      <td class="dreta">{{ f.cob }}</td>
                      <td class="dreta">{{ f.fres }}</td>
                      <td class="dreta">{{ f.lect }}</td>
                      <td class="dreta">{{ f.fonts }}</td>
                      <td class="dreta">{{ f.plens }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </details>

          <details class="desplegable">
            <summary>Les dades {{ denom }} en text pla</summary>
            <div class="desplegable-cos">
              <ul class="llista-enllacos">
                <li>
                  <a class="codi" :href="`/text/${ine}/index.json`">/text/{{ ine }}/index.json</a>
                  <span class="seccio-dada">catàleg de documents</span>
                </li>
                <li>
                  <a class="codi" :href="`/text/${ine}/llms.txt`">/text/{{ ine }}/llms.txt</a>
                  <span class="seccio-dada">resum per a models de llenguatge</span>
                </li>
                <li>
                  <a class="codi" :href="`/municipi/${ine}.md`">/municipi/{{ ine }}.md</a>
                  <span class="seccio-dada">aquesta fitxa en markdown</span>
                </li>
              </ul>
            </div>
          </details>
        </div>

        <p class="nota peu-bloc">
          Codi INE: {{ municipi.ine
          }}<template v-if="arbre.revisat">. Última revisió del portal: {{ formataData(arbre.revisat) }}</template
          >.
        </p>
      </section>
    </template>
  </div>
</template>

<style scoped>
.accions-error {
  margin-top: var(--e-5);
}

.cap-municipi {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 28rem);
  gap: var(--e-5) var(--e-8);
  align-items: end;
}

.nom-municipi {
  font-size: var(--t-hero);
  letter-spacing: -0.035em;
  line-height: 1.05;
}

.fets {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-2) var(--e-6);
  margin-top: var(--e-4);
  font-size: var(--t-s);
}

.fets dt {
  font-size: var(--t-xs);
  color: var(--ink-faint);
}

.cerca-fila {
  display: flex;
  gap: var(--e-2);
  margin-top: var(--e-1);
}

.enllacos-oficials {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-1) var(--e-5);
  margin-top: var(--e-3);
  font-size: var(--t-s);
}

.avis-ingesta {
  margin-bottom: var(--e-5);
}

/* El més consultat */
.dreceres {
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
}

.dreceres li {
  padding: 0;
}

.dreceres a {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: var(--e-4) var(--e-5);
  text-decoration: none;
}

.dreceres a:hover {
  background: var(--tria);
}

.dreceres a:focus-visible {
  outline-offset: -2px;
}

.drecera-titol {
  font-weight: 600;
}


.families {
  margin-top: var(--e-4);
  overflow: hidden;
}

.nota-blanc {
  margin-top: var(--e-3);
}

.families .desplegable > summary {
  font-size: var(--t-l);
}

.bloc-seccions + .bloc-seccions {
  margin-top: var(--e-5);
}

.bloc-seccions h3 {
  margin-bottom: var(--e-1);
  font-size: var(--t-s);
  letter-spacing: 0;
  color: var(--ink-soft);
}

.bloc-seccions ul,
.llista-enllacos {
  padding: 0;
  list-style: none;
}

.bloc-seccions li,
.llista-enllacos li {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--e-4);
  padding: var(--e-2) 0;
  font-size: var(--t-s);
  border-top: var(--vora);
}

.bloc-seccions li:first-child,
.llista-enllacos li:first-child {
  border-top: 0;
}

.bloc-seccions li > a:first-child {
  text-decoration-color: transparent;
}

.bloc-seccions li > a:first-child:hover {
  text-decoration-color: currentColor;
}

.apagada > a:first-child {
  color: var(--ink-soft);
}

.seccio-dada {
  flex: none;
  color: var(--ink-faint);
  text-align: right;
}

.llista-enllacos {
  margin-top: var(--e-2);
}

.llista-enllacos a {
  min-width: 0;
  overflow-wrap: anywhere;
}

.columnes ol {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: var(--e-1);
  margin-top: var(--e-3);
  padding: 0;
  list-style: none;
}

.columna-pista {
  position: relative;
  display: flex;
  align-items: flex-end;
  height: 8rem;
  border-bottom: 1px solid var(--ink);
}

/* La ratlla del mínim cobreix també el buit entre columnes. */
.columna-pista::after {
  content: "";
  position: absolute;
  inset: auto calc(var(--e-1) / -2) var(--minim);
  border-top: 2px solid var(--vermell);
}

.columna {
  flex: 1;
  background: var(--ink);
}

.columna.curta {
  background: color-mix(in srgb, var(--vermell) 45%, var(--paper));
}

.columna-xifra {
  display: block;
  margin-bottom: var(--e-1);
  font-size: var(--t-2xs);
  font-weight: 600;
  text-align: center;
}

.columna-any {
  display: block;
  margin-top: var(--e-1);
  font-size: var(--t-2xs);
  text-align: center;
  color: var(--ink-faint);
}

/* Estat de les dades */
.detalls {
  margin-top: var(--e-4);
  overflow: hidden;
}

.calcul {
  display: grid;
  grid-template-columns: 9rem minmax(0, var(--mesura));
  gap: var(--e-3) var(--e-5);
  font-size: var(--t-s);
}

.calcul dt {
  font-weight: 600;
}

.calcul dd {
  color: var(--ink-soft);
}

.detalls .taula-dades th[scope="row"] {
  font-weight: 400;
}

/* El nom del municipi, en una línia: la taula ja es desplaça de costat. */
.taula-comparacio th[scope="row"] {
  white-space: nowrap;
}

.detalls .taula-dades .propi > * {
  font-weight: 600;
  background: var(--tria);
}

@media (max-width: 860px) {
  .cap-municipi {
    grid-template-columns: minmax(0, 1fr);
  }

  .dreceres {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dreceres a {
    padding: var(--e-3) var(--e-4);
  }

  /* Amb un nombre senar de dreceres, l'última ocupa tota la fila en lloc de
     deixar una cel·la buida del color de la vora. */
  .dreceres li:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }
}

@media (max-width: 560px) {
  .calcul {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--e-1);
  }

  .calcul dd {
    margin-bottom: var(--e-3);
  }

  .bloc-seccions li {
    padding: var(--e-3) 0;
  }

  /* L'enllaç i la seva descripció, un sota l'altre: si van de costat, les
     adreces llargues es parteixen pel mig. */
  .llista-enllacos li {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--e-1);
  }

  .desplegable > summary,
  .desplegable-cos {
    padding-inline: var(--e-4);
  }
}
</style>
