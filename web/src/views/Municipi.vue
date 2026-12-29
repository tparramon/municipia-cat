<script setup>
// Fitxa del municipi (issues #66, #67, #68, #71, #72, #73, #74).
//
// Substitueix el «62/100» per quatre dimensions explicables: què publica
// l'ajuntament (cobertura i frescor) i què n'hem pogut llegir nosaltres
// (lectura i fonts). Tot surt de fitxers petits generats a la build:
//   arbre.json     les 135 seccions sense documents
//   estat.json     les quatre dimensions
//   fonts.json     d'on surt cada document
//   novetats.json  els documents més recents
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { formataData, formataNombre } from '@/lib/dades.js'
import { nomTipus } from '@/lib/tipus.js'
import { arbreDe, enllacosDe, estatDe, fontsDe, novetatsDe, seccionsDelArbre } from '@/lib/ooff.js'
import { comparacioSemblant } from '@/lib/comarques.js'
import { carregaResumsCurt } from '@/lib/resums.js'
import { actualitzaMetadades, metadadesMunicipi, ORIGEN } from '@/lib/seo.js'
import { desaVisitat } from '@/lib/memoria.js'
import EnllacExtern from '@/components/EnllacExtern.vue'
import FontsDades from '@/components/FontsDades.vue'

const props = defineProps({
  ine: { type: String, required: true },
})

// Les dades oficials del municipi (població, codi postal, gentilici, correu,
// web...) viatgen dins d'`arbre.json`: així la fitxa no ha de baixar el
// directori sencer de 458 KB (issue #69).
const municipi = computed(() => arbre.value?.municipi ?? null)

const arbre = ref(null)
const estat = ref(null)
const fonts = ref(null)
const novetats = ref([])
const enllacos = ref(null)
const resums = ref(null)
const carregant = ref(true)

const resum = computed(() => arbre.value?.resum ?? null)
const slug = computed(() => arbre.value?.slug ?? null)
const portal = computed(() => arbre.value?.portal ?? null)
const revisat = computed(() => arbre.value?.revisat ?? null)
const anyActual = new Date().getFullYear()

onMounted(() => carrega())

watch(
  () => props.ine,
  () => carrega()
)

let peticio = 0

async function carrega() {
  const meva = ++peticio
  carregant.value = true
  arbre.value = null
  estat.value = null
  fonts.value = null
  novetats.value = []
  enllacos.value = null
  resums.value = null

  // El que es veu per sobre la línia de flotació (capçalera i estat de les
  // dades) es demana tot alhora i es pinta de cop: així no hi ha salts de
  // maquetació pel mig. Els documents recents, les fonts i la comparació són
  // més avall i arriben després sense moure res del que ja es veu (LCP i CLS,
  // issue #69).
  const resta = Promise.all([
    novetatsDe(props.ine),
    fontsDe(props.ine),
    carregaResumsCurt(),
    enllacosDe(props.ine),
  ])
  const [a, e] = await Promise.all([arbreDe(props.ine), estatDe(props.ine)])
  if (meva !== peticio) return
  arbre.value = a
  estat.value = e
  carregant.value = false

  if (a && municipi.value) {
    desaVisitat(municipi.value.ine, municipi.value.nom)
    const m = metadadesMunicipi({
      ine: props.ine,
      nom: a.municipi?.nom ?? municipi.value.nom,
      comarca: a.municipi?.comarca ?? municipi.value.comarca,
      provincia: a.municipi?.provincia ?? municipi.value.provincia,
      poblacio: municipi.value.poblacio,
      documents: a.resum?.documents ?? 0,
      seccions: a.resum?.seccions ?? 135,
      amb_dades: a.resum?.amb_dades ?? 0,
    })
    if (m) actualitzaMetadades({ ...m, url: `${ORIGEN}/municipi/${props.ine}` })
  }

  const [n, f, r, en] = await resta
  if (meva !== peticio) return
  novetats.value = n?.novetats ?? []
  fonts.value = f
  enllacos.value = en
  // La comparació surt de `resums-curt.json`: arriba amb la resta de la fitxa
  // perquè la secció no aparegui després i mogui el contingut (CLS).
  resums.value = r
}

// ---- Estat de les dades: les quatre dimensions ----

const cobertura = computed(() => estat.value?.ajuntament?.cobertura ?? null)
const frescor = computed(() => estat.value?.ajuntament?.frescor ?? null)
const lectura = computed(() => estat.value?.municipia?.lectura ?? null)
const plens = computed(() => frescor.value?.plens ?? null)
const dimensions = computed(() => {
  if (!resum.value) return { cob: 0, fres: 0, lect: 0, fonts: 0 }
  return {
    cob: resum.value.cob ?? 0,
    fres: resum.value.fres ?? 0,
    lect: resum.value.lect ?? 0,
    fonts: resum.value.fonts ?? 0,
  }
})

const fontsAmbDocuments = computed(
  () => (fonts.value?.fonts ?? []).filter((f) => (f.documents ?? 0) > 0).length
)

const NOMS_HOST = {
  'ssl4.ddgi.cat': 'BOP de Girona',
  'bop.diba.cat': 'BOP de Barcelona',
  'diputaciolleida.cat': 'BOP de Lleida',
  'bopt.dipta.cat': 'BOP de Tarragona',
  'dogc.gencat.cat': 'DOGC',
  'cido.diba.cat': 'CIDO',
}

function nomHost(host) {
  return NOMS_HOST[host] ?? host
}

const totalErrors = computed(() =>
  (lectura.value?.errors ?? []).reduce((n, e) => n + (e.n ?? 0), 0)
)

// Primera frase: què ha publicat l'ajuntament. Segona: què n'hem llegit
// nosaltres. Mai no es barregen: el que és deute nostre no es diu que ho
// sigui de l'ajuntament.
const fraseAjuntament = computed(() => {
  const c = cobertura.value
  const nom = municipi.value?.nom ?? ''
  const trossos = []
  if (c?.total) {
    let text = `L’Ajuntament de ${nom} té documents a ${formataNombre(c.amb_text)} dels ${formataNombre(c.total)} apartats del portal de transparència`
    if (c.en_blanc) text += `; ${formataNombre(c.en_blanc)} són en blanc`
    if (c.publicat_no_llegit) text += ` i ${formataNombre(c.publicat_no_llegit)} tenen documents que encara no hem pogut llegir`
    if (c.nomes_pagina) text += ` i ${formataNombre(c.nomes_pagina)} només tenen el text de plantilla del portal`
    trossos.push(`${text}.`)
  } else {
    trossos.push(`Encara no hem revisat el portal de transparència de ${nom}.`)
  }
  return trossos.join(' ')
})

const frasePlens = computed(() => {
  const p = plens.value
  if (!p?.ultima_sessio) return null
  const any = p.per_any?.find((x) => x.any === anyActual)
  const sessions = any?.sessions ?? 0
  const text = `L’últim ple publicat és del ${formataData(p.ultima_sessio)} · ${sessions} ${
    sessions === 1 ? 'sessió ordinària' : 'sessions ordinàries'
  } el ${anyActual} (mínim legal: ${p.minim_legal_any}).`
  if (p.convocatoria_sense_acta && p.ultima_convocatoria) {
    return `${text} Després s’ha convocat el Ple del ${formataData(p.ultima_convocatoria)} i l’acta encara no consta publicada al portal.`
  }
  return text
})

const fraseLectura = computed(() => {
  const l = lectura.value
  if (!l) return null
  const trossos = [
    `Nosaltres n’hem llegit ${formataNombre(l.extret)} de ${formataNombre(l.unics)} documents${
      l.duplicats ? ` (${formataNombre(l.duplicats)} repetits que comptem un sol cop)` : ''
    }.`,
  ]
  const primer = l.errors?.[0]
  if (totalErrors.value) {
    const on = primer?.host ? `, sobretot del ${nomHost(primer.host)}` : ''
    trossos.push(
      `${formataNombre(totalErrors.value)} encara no ${
        totalErrors.value === 1 ? 'l’hem pogut obrir' : 'els hem pogut obrir'
      }${on}: és feina nostra, no de l’ajuntament.`
    )
  }
  if (l.pendent_ocr) {
    trossos.push(
      `${formataNombre(l.pendent_ocr)} són escaneigs pendents d’OCR: també és feina nostra.`
    )
  }
  return trossos.join(' ')
})

// ---- Enllaços trencats ----
//
// Documents que l'ajuntament enllaça i que el servidor ja no serveix (404 o
// 410), i edictes que el tauler ha retirat. No són errors de lectura nostres:
// són enllaços publicats que apunten a un fitxer que ja no hi és, i el motor
// no els torna a provar. La xifra arriba amb `estat.json` (per pintar-la a
// dalt de tot) i la llista amb `enllacos.json`.

const enllacosResum = computed(() => estat.value?.ajuntament?.enllacos ?? null)
const enllacosTrencats = computed(() => enllacosResum.value?.trencats ?? 0)
const enllacosRetirats = computed(() => enllacosResum.value?.retirats ?? 0)
const enllacosHosts = computed(() => enllacosResum.value?.hosts ?? [])
const enllacosLlista = computed(() => enllacos.value?.enllacos ?? [])
const enllacosVisibles = computed(() => enllacosLlista.value.slice(0, 40))
const enllacosOmes = computed(() =>
  Math.max(0, enllacosTrencats.value - enllacosVisibles.value.length)
)

const fraseEnllacos = computed(() => {
  const e = enllacosResum.value
  if (!e || (!e.trencats && !e.retirats)) return null
  const trossos = []
  if (e.trencats) {
    trossos.push(
      `El portal també publica ${formataNombre(e.trencats)} ${
        e.trencats === 1 ? 'enllaç trencat' : 'enllaços trencats'
      }: documents que enllaça i que ja no existeixen.`
    )
  }
  if (e.retirats) {
    trossos.push(
      `${e.trencats ? 'I ' : 'El portal també enllaça '}${formataNombre(e.retirats)} ${
        e.retirats === 1
          ? 'edicte que el tauler ja ha retirat'
          : 'edictes que el tauler ja ha retirat'
      }.`
    )
  }
  return trossos.join(' ')
})

const mesAmbDocuments = computed(() => {
  const docs = resum.value?.per_tipus ?? {}
  const entrades = Object.entries(docs)
  if (!entrades.length) return null
  entrades.sort((a, b) => b[1] - a[1])
  return { id: entrades[0][0], nom: nomTipus(entrades[0][0]), n: entrades[0][1] }
})

const rajoles = computed(() => {
  const d = dimensions.value
  const c = cobertura.value
  const f = frescor.value
  const l = lectura.value
  const p = plens.value
  const fr = f?.resum ?? {}
  const ambData = (fr.al_dia ?? 0) + (fr.endarrerit ?? 0) + (fr.aturat ?? 0)
  return [
    {
      clau: 'cob',
      titol: 'Cobertura',
      valor: `${d.cob}%`,
      frase: c
        ? `${formataNombre(c.amb_text)} de ${formataNombre(c.total)} apartats amb documents`
        : 'encara no revisat',
      calcul:
        'Percentatge dels 135 apartats del portal de transparència on l’ajuntament ha publicat documents que n’hem pogut llegir. Els apartats en blanc compten com a forat; la pàgina de plantilla de l’AOC no és un document.',
    },
    {
      clau: 'fres',
      titol: 'Frescor',
      valor: `${d.fres}%`,
      frase: ambData
        ? `${formataNombre(fr.al_dia ?? 0)} al dia, ${formataNombre(fr.endarrerit ?? 0)} endarrerits i ${formataNombre(fr.aturat ?? 0)} aturats`
        : 'cap apartat amb data de document',
      calcul:
        'Per a cada apartat es mira la data de l’últim document i la periodicitat que li toca (cada sessió, trimestral, anual, per mandat o puntual). Al dia si és dins d’1,5 vegades el període; endarrerit fins a 3 vegades; aturat per sobre. Els plens es comparen amb el mínim de l’article 46.2.a LBRL: 4 sessions ordinàries l’any fins a 5.000 habitants, 6 fins a 20.000 i 12 per sobre.',
    },
    {
      clau: 'lect',
      titol: 'Lectura',
      valor: `${d.lect}%`,
      frase: l
        ? `${formataNombre(l.extret)} de ${formataNombre(l.unics)} documents llegits`
        : 'cap document enllaçat',
      calcul:
        'Documents enllaçats pels portals, comptats un sol cop quan són el mateix fitxer o la mateixa URL. «Llegit» vol dir que n’hem extret el text, amb text natiu o amb OCR. Els errors i els escaneigs pendents són feina nostra.',
    },
    {
      clau: 'fonts',
      titol: 'Fonts',
      valor: formataNombre(fontsAmbDocuments.value),
      frase: fontsAmbDocuments.value === 1 ? 'font oficial amb documents' : 'fonts oficials amb documents',
      calcul:
        'Fonts oficials que han aportat algun document: portal de l’AOC, datasets oberts, web municipal, butlletins oficials (BOP, DOGC), registre de planejament (RPUC) i les sessions del Ple. El detall és a «D’on surten aquestes dades».',
    },
  ]
})

// ---- Per on començar ----

const seccions = computed(() => seccionsDelArbre(arbre.value))

const coberturaPerSeccio = computed(
  () => new Map((cobertura.value?.per_seccio ?? []).map((x) => [x.id, x]))
)
const frescorPerSeccio = computed(
  () => new Map((frescor.value?.seccions ?? []).map((x) => [x.id, x]))
)

function trobaSeccio(predicats) {
  for (const p of predicats) {
    const trobada = seccions.value.find(p)
    if (trobada) return trobada
  }
  return null
}

const teTipus = (s, tipus) => (s.tipus ?? []).includes(tipus)
const teAlSlug = (s, text) => String(s.slug ?? '').includes(text)

const portes = computed(() => {
  const llista = []
  const p = plens.value
  if (p || (resum.value?.sessions ?? 0) > 0) {
    llista.push({
      clau: 'plens',
      titol: 'Plens i sessions',
      text: 'Les actes, les convocatòries i els acords del Ple, any a any.',
      to: `/municipi/${props.ine}/plens`,
      nota: p?.ultima_sessio
        ? `Últim ple: ${formataData(p.ultima_sessio)}`
        : `${formataNombre(resum.value?.sessions ?? 0)} sessions`,
    })
  }
  const pressupost = trobaSeccio([
    (s) => teTipus(s, 'pressupost'),
    (s) => teAlSlug(s, 'pressupost'),
  ])
  if (pressupost) {
    llista.push({
      clau: 'pressupost',
      titol: 'Pressupostos',
      text: 'El que aprova cada any l’ajuntament, amb la plantilla i les modificacions.',
      to: `/municipi/${props.ine}/seccio/${pressupost.slug}`,
      nota: `${formataNombre(pressupost.n ?? 0)} documents`,
    })
  }
  const ordenances =
    trobaSeccio([(s) => teTipus(s, 'ordenances-fiscals')]) ??
    trobaSeccio([(s) => teTipus(s, 'ordenances-reguladores'), (s) => teAlSlug(s, 'ordenances')])
  if (ordenances) {
    llista.push({
      clau: 'ordenances',
      titol: 'Ordenances',
      text: 'Les ordenances fiscals i els reglaments que aprova el ple.',
      to: `/municipi/${props.ine}/seccio/${ordenances.slug}`,
      nota: `${formataNombre(ordenances.n ?? 0)} documents`,
    })
  }
  const urbanisme = trobaSeccio([
    (s) => teTipus(s, 'planejament-rpuc'),
    (s) => teAlSlug(s, 'planejament-urbanistic'),
  ])
  if (urbanisme) {
    llista.push({
      clau: 'urbanisme',
      titol: 'Urbanisme',
      text: 'El planejament urbanístic del registre de la Generalitat (RPUC).',
      to: `/municipi/${props.ine}/seccio/${urbanisme.slug}`,
      nota: `${formataNombre(urbanisme.n ?? 0)} documents`,
    })
  }
  llista.push({
    clau: 'cerca',
    titol: 'Cerca dins del text',
    text: 'Troba una paraula o una frase en tots els documents del municipi.',
    to: `/cerca?municipi=${props.ine}`,
    nota: null,
  })
  return llista.slice(0, 5)
})

// ---- Novetats ----

const novetatsRecents = computed(() => novetats.value.slice(0, 10))

function novetatEnllac(n) {
  if (['extret', 'publicada'].includes(n.estat) && n.id) {
    return { interna: `/municipi/${props.ine}/document/${encodeURIComponent(n.id)}`, externa: null }
  }
  return { interna: null, externa: n.url ?? null }
}

// ---- Plens per any amb el mínim legal ----

const plensAnys = computed(() => {
  const p = plens.value
  if (!p?.per_any?.length) return []
  const anys = p.per_any.slice(-10)
  const maxim = Math.max(1, ...anys.map((a) => a.sessions))
  const minim = p.minim_legal_any ?? 0
  return {
    minim,
    max: maxim,
    files: anys.map((a) => ({
      any: a.any,
      sessions: a.sessions,
      pct: Math.round((a.sessions / maxim) * 100),
      minimPct: Math.min(100, Math.round((minim / maxim) * 100)),
      compleix: a.sessions >= minim,
    })),
  }
})

// ---- Mapa del portal i llista de 135 apartats ----

const ESTATS_COBERTURA = {
  'amb-text': {
    nom: 'Amb documents',
    classe: 'amb-text',
    curt: 'l’ajuntament hi ha publicat documents que n’hem pogut llegir',
  },
  'publicat-no-llegit': {
    nom: 'Pendent de llegir',
    classe: 'pendent',
    curt: 'hi ha documents publicats que encara no hem pogut obrir (feina nostra)',
  },
  'nomes-pagina': {
    nom: 'Només la pàgina',
    classe: 'nomes-pagina',
    curt: 'la pàgina té text de plantilla, cap document',
  },
  'en-blanc': {
    nom: 'En blanc',
    classe: 'en-blanc',
    curt: 'la pàgina oficial existeix però és buida',
  },
  'sense-font': {
    nom: 'Sense font',
    classe: 'sense-font',
    curt: 'no sabem on publica aquest apartat',
  },
  'no-revisat': {
    nom: 'No revisat',
    classe: 'no-revisat',
    curt: 'encara no hem mirat aquest apartat',
  },
}

function estatCoberturaDe(s) {
  return coberturaPerSeccio.value.get(s.id)?.estat ?? derivatDe(s.estat)
}

function derivatDe(estat) {
  if (estat === 'amb-dades') return 'amb-text'
  if (estat === 'amb-pagina') return 'nomes-pagina'
  if (estat === 'pagina-buida') return 'en-blanc'
  return 'no-revisat'
}

const seccionsAmbEstat = computed(() =>
  seccions.value.map((s) => {
    const cob = estatCoberturaDe(s)
    const info = ESTATS_COBERTURA[cob] ?? ESTATS_COBERTURA['no-revisat']
    return {
      ...s,
      cob,
      cobNom: info.nom,
      cobClasse: info.classe,
      cobCurt: info.curt,
      n: s.n ?? coberturaPerSeccio.value.get(s.id)?.n ?? 0,
      frescor: frescorPerSeccio.value.get(s.id)?.estat ?? null,
    }
  })
)

const familiesMapa = computed(() => {
  const perFamilia = new Map((cobertura.value?.per_familia ?? []).map((f) => [f.id, f]))
  return (arbre.value?.families ?? []).map((familia) => ({
    id: familia.id,
    nom: familia.nom,
    recompte: perFamilia.get(familia.id) ?? null,
    seccions: seccionsAmbEstat.value.filter((s) => s.familiaId === familia.id),
  }))
})

const llegenda = computed(() => {
  const c = cobertura.value
  if (!c) return []
  return [
    { classe: 'amb-text', nom: 'Amb documents', n: c.amb_text },
    { classe: 'pendent', nom: 'Pendent de llegir (nostre)', n: c.publicat_no_llegit },
    { classe: 'en-blanc', nom: 'En blanc (ajuntament)', n: c.en_blanc },
    { classe: 'nomes-pagina', nom: 'Només la pàgina', n: c.nomes_pagina },
    { classe: 'sense-font', nom: 'Sense font', n: c.sense_font },
  ]
})

const mapaObert = ref(false)
const llistaOberta = ref(false)
const filtreLlista = ref('')

const filtresLlista = computed(() => [
  { id: '', nom: 'Tots', n: seccionsAmbEstat.value.length },
  { id: 'amb', nom: 'Amb documents', n: seccionsAmbEstat.value.filter((s) => s.cob === 'amb-text').length },
  { id: 'blanc', nom: 'En blanc', n: seccionsAmbEstat.value.filter((s) => s.cob === 'en-blanc').length },
  {
    id: 'pendent',
    nom: 'Pendents de llegir',
    n: seccionsAmbEstat.value.filter((s) => s.cob === 'publicat-no-llegit').length,
  },
])

const seccionsFiltrades = computed(() => {
  const f = filtreLlista.value
  if (!f) return seccionsAmbEstat.value
  if (f === 'amb') return seccionsAmbEstat.value.filter((s) => s.cob === 'amb-text')
  if (f === 'blanc') return seccionsAmbEstat.value.filter((s) => s.cob === 'en-blanc')
  if (f === 'pendent') return seccionsAmbEstat.value.filter((s) => s.cob === 'publicat-no-llegit')
  return seccionsAmbEstat.value
})

function ariaCela(s) {
  return `${s.nom} (${s.familiaNom}): ${s.cobNom}. ${s.n ? `${s.n} documents.` : ''}`
}

// ---- Què falta ----

function mailtoApartat(s) {
  const correu = municipi.value?.correu
  if (!correu) return null
  const assumpte = `Apartat en blanc al portal de transparència: ${s.nom}`
  const cos = `Hola,\n\nHem vist que l’apartat «${s.nom}» del vostre portal de transparència és buit${
    s.url ? ` (${s.url})` : ''
  }.\n\nA MunicipIA recollim en text la documentació que publiquen els ajuntaments. Si hi pengeu els documents d’aquest apartat, es podran cercar i citar com la resta del portal.\n\nGràcies.`
  return `mailto:${correu}?subject=${encodeURIComponent(assumpte)}&body=${encodeURIComponent(cos)}`
}

const seccionsEnBlanc = computed(() => seccionsAmbEstat.value.filter((s) => s.cob === 'en-blanc'))
const seccionsPendents = computed(() =>
  seccionsAmbEstat.value.filter((s) => s.cob === 'publicat-no-llegit')
)
const seccionsEnBlancVisibles = computed(() => seccionsEnBlanc.value.slice(0, 12))
const mesEnBlanc = computed(() => Math.max(0, seccionsEnBlanc.value.length - 12))

// ---- Comparació amb municipis semblants ----

const municipisResums = computed(() =>
  Object.entries(resums.value ?? {}).map(([ine, m]) => ({ ...m, ine }))
)

const comparacio = computed(() => {
  if (!resums.value || !municipi.value) return null
  return comparacioSemblant({
    ine: props.ine,
    municipi: municipi.value,
    municipis: municipisResums.value,
    resums: resums.value,
  })
})

const filesComparacio = computed(() => {
  const c = comparacio.value
  const r = resum.value
  if (!c || !r) return []
  return [
    {
      ine: props.ine,
      nom: municipi.value?.nom ?? '',
      propi: true,
      cob: r.cob ?? 0,
      fres: r.fres ?? 0,
      lect: r.lect ?? 0,
      fonts: r.fonts ?? 0,
      plens_any: r.plens_any ?? 0,
    },
    ...c.veins.map((v) => ({ ...v, propi: false })),
  ]
})

const periodePlens = computed(() => anyActual)

// ---- Estats buits ----

const aparcat = computed(() => arbre.value?.ingesta ?? null)
const teArbre = computed(() => Boolean(arbre.value))
const tePortal = computed(() => Boolean(portal.value?.url))

function enllacPortal() {
  return portal.value?.url ?? municipi.value?.web ?? null
}
</script>

<template>
  <div class="marc">
    <p class="tornar">
      <RouterLink to="/">Torna al directori</RouterLink>
    </p>

    <p v-if="carregant" class="buit buit-fitxa" role="status">Carregant la fitxa…</p>

    <template v-else-if="!municipi">
      <header class="fitxa-cap">
        <p class="eyebrow">Codi INE {{ ine }}</p>
        <h1 class="titular">No hi ha cap municipi amb el codi {{ ine }}</h1>
      </header>
      <p class="entradeta">
        Comprova el codi o
        <RouterLink to="/">torna al directori</RouterLink> per triar-ne un.
      </p>
    </template>

    <template v-else>
      <header class="fitxa-cap">
        <p class="eyebrow">
          {{ municipi.comarca ?? 'Catalunya' }}<template v-if="municipi.provincia">
            ({{ municipi.provincia }})</template
          >
        </p>
        <h1 class="titular">{{ municipi.nom }}</h1>

        <dl class="dades-oficials">
          <div v-if="municipi.poblacio">
            <dt>Població</dt>
            <dd>
              {{ formataNombre(municipi.poblacio) }} habitants<span
                v-if="municipi.any_poblacio"
                class="any"
              >
                ({{ municipi.any_poblacio }})</span
              >
            </dd>
          </div>
          <div v-if="municipi.codi_postal">
            <dt>CP</dt>
            <dd>{{ municipi.codi_postal }}</dd>
          </div>
          <div v-if="municipi.gentilici">
            <dt>Gentilici</dt>
            <dd>{{ municipi.gentilici }}</dd>
          </div>
          <div v-if="municipi.partit_judicial">
            <dt>Partit judicial</dt>
            <dd>{{ municipi.partit_judicial }}</dd>
          </div>
        </dl>

        <div class="accions-cap">
          <EnllacExtern v-if="enllacPortal()" class="boto-fort" :href="enllacPortal()">
            Portal de transparència
          </EnllacExtern>
          <EnllacExtern v-if="municipi.web" class="boto-pla" :href="municipi.web">
            Web municipal
          </EnllacExtern>
          <a v-if="municipi.correu" class="boto-pla" :href="`mailto:${municipi.correu}`">
            Escriu a l’ajuntament
          </a>
          <RouterLink
            v-if="resum?.sessions"
            class="boto-pla"
            :to="`/municipi/${municipi.ine}/plens`"
          >
            Plens ({{ formataNombre(resum.sessions) }})
          </RouterLink>
        </div>
      </header>

      <!-- Municipi aparcat: no hi ha dades del portal, però el RPUC sí que hi és -->
      <section v-if="!teArbre" class="bloc targeta buit-fitxa">
        <h2 class="subtitular">Encara no hem pogut llegir aquest portal</h2>
        <p>
          <template v-if="aparcat?.motiu">
            El motiu és: {{ aparcat.motiu }}.
          </template>
          <template v-else>
            No hi ha cap dada transcrita d’aquest ajuntament.
          </template>
          Mentrestant, el planejament urbanístic del municipi sí que és al registre
          de la Generalitat.
        </p>
      </section>

      <!-- 1. Estat de les dades -->
      <section v-if="estat" class="estat" aria-labelledby="estat-titol">
        <div class="cap-seccio">
          <h2 id="estat-titol" class="subtitular">Estat de les dades</h2>
          <div class="estat-textos">
            <p>{{ fraseAjuntament }}</p>
            <p v-if="frasePlens">{{ frasePlens }}</p>
            <p v-if="fraseEnllacos">{{ fraseEnllacos }}</p>
            <p v-if="fraseLectura" class="nostre">{{ fraseLectura }}</p>
          </div>
        </div>

        <ul class="rajoles">
          <li v-for="r in rajoles" :key="r.clau" class="rajola" :class="`rajola-${r.clau}`">
            <span class="rajola-titol">{{ r.titol }}</span>
            <span class="rajola-valor mono">{{ r.valor }}</span>
            <span class="rajola-frase">{{ r.frase }}</span>
            <details class="rajola-calcul">
              <summary>Com es calcula</summary>
              <p>{{ r.calcul }}</p>
            </details>
          </li>
        </ul>
      </section>

      <!-- 2. Per on començar -->
      <section class="portes" aria-labelledby="portes-titol">
        <h2 id="portes-titol" class="etiqueta">Per on començar</h2>
        <ul class="portes-llista">
          <li v-for="porta in portes" :key="porta.clau">
            <RouterLink class="porta" :to="porta.to">
              <span class="porta-titol">{{ porta.titol }}</span>
              <span class="porta-text">{{ porta.text }}</span>
              <span v-if="porta.nota" class="porta-nota">{{ porta.nota }}</span>
            </RouterLink>
          </li>
        </ul>
      </section>

      <!-- 3. Novetats i plens per any -->
      <div v-if="novetatsRecents.length || plensAnys.files?.length" class="dues-columnes">
        <section v-if="novetatsRecents.length" class="novetats" aria-labelledby="novetats-titol">
          <div class="cap-seccio compacte">
            <h2 id="novetats-titol" class="subtitular">Novetats</h2>
            <p class="nota-dades">
              Els documents amb data més recent del portal.
              <a
                v-if="slug"
                class="enllac-feed"
                :href="`/dades/${slug}/novetats.xml`"
              >Segueix aquest municipi (Atom)</a>
            </p>
          </div>
          <ol class="novetats-llista">
            <li v-for="n in novetatsRecents" :key="n.id">
              <span class="nova-data mono">{{ formataData(n.data) }}</span>
              <span class="nova-cos">
                <RouterLink
                  v-if="novetatEnllac(n).interna"
                  class="nova-titol"
                  :to="novetatEnllac(n).interna"
                >
                  {{ n.titol }}
                </RouterLink>
                <EnllacExtern
                  v-else-if="novetatEnllac(n).externa"
                  class="nova-titol"
                  :href="novetatEnllac(n).externa"
                >
                  {{ n.titol }}
                </EnllacExtern>
                <span v-else class="nova-titol">{{ n.titol }}</span>
                <span class="nova-meta mono">
                  {{ nomTipus(n.tipus) }}
                  <template v-if="n.estat === 'error'"> · pendent de llegir</template>
                  <template v-else-if="n.estat === 'sense-text'"> · sense text llegible</template>
                </span>
              </span>
            </li>
          </ol>
        </section>

        <section v-if="plensAnys.files?.length" class="plens-anys" aria-labelledby="plens-titol">
          <div class="cap-seccio compacte">
            <h2 id="plens-titol" class="subtitular">Plens per any</h2>
            <p class="nota-dades">
              Sessions ordinàries del Ple {{ plensAnys.files[0].any }}–{{
                plensAnys.files[plensAnys.files.length - 1].any
              }}. La línia vermella és el mínim legal: {{ plensAnys.minim }} l’any.
            </p>
          </div>
          <ul class="plens-grafic">
            <li v-for="f in plensAnys.files" :key="f.any">
              <span class="plens-any mono">{{ f.any }}</span>
              <span class="plens-pista">
                <span
                  class="plens-barra"
                  :class="{ insuficient: !f.compleix }"
                  :style="{ width: `${f.pct}%` }"
                ></span>
                <span
                  class="plens-minim"
                  :style="{ left: `${f.minimPct}%` }"
                  aria-hidden="true"
                ></span>
              </span>
              <span class="plens-xifra mono">{{ f.sessions }}</span>
            </li>
          </ul>
          <p class="peu-dades">
            Una sessió no publicada pot voler dir que l’acta no és enlloc del
            portal, no que no s’hagi fet. El mínim surt de l’article 46.2.a de la
            Llei de bases del règim local.
          </p>
        </section>
      </div>

      <!-- 4. Mapa del portal -->
      <section v-if="teArbre" class="mapa" aria-labelledby="mapa-titol">
        <h2 id="mapa-titol" class="etiqueta">Mapa del portal</h2>
        <details class="mapa-plegat" @toggle="mapaObert = $event.target.open">
          <summary>
            <span class="mapa-resum-nom">El portal, apartat a apartat</span>
            <span class="mapa-resum-xifra mono">
              {{ formataNombre(cobertura?.amb_text ?? 0) }} de
              {{ formataNombre(cobertura?.total ?? 135) }} amb documents ·
              {{ formataNombre(cobertura?.en_blanc ?? 0) }} en blanc
            </span>
          </summary>

          <div class="mapa-cos">
            <ul class="llegenda" aria-label="Llegenda del mapa">
              <li v-for="l in llegenda" :key="l.classe">
                <span class="mostra" :class="l.classe" aria-hidden="true"></span>
                {{ l.nom }} <span class="mono">{{ formataNombre(l.n) }}</span>
              </li>
            </ul>

            <div v-for="familia in familiesMapa" :key="familia.id" class="mapa-familia">
              <h3 class="mapa-familia-nom">
                {{ familia.nom }}
                <span class="mono mapa-familia-xifra">
                  {{ familia.recompte?.amb_text ?? 0 }}/{{ familia.recompte?.total ?? familia.seccions.length }}
                </span>
              </h3>
              <ul class="mapa-celes">
                <li v-for="s in familia.seccions" :key="s.id">
                  <RouterLink
                    class="cela"
                    :class="s.cobClasse"
                    :to="`/municipi/${ine}/seccio/${s.slug}`"
                    :aria-label="ariaCela(s)"
                    :title="ariaCela(s)"
                  ></RouterLink>
                </li>
              </ul>
            </div>

            <details
              class="llista-plegada"
              @toggle="llistaOberta = $event.target.open"
            >
              <summary>
                Llista dels {{ formataNombre(seccionsAmbEstat.length) }} apartats
                amb filtres
              </summary>
              <div v-if="llistaOberta" class="llista-seccions">
                <div class="filtres-seccio" role="group" aria-label="Filtra els apartats">
                  <button
                    v-for="f in filtresLlista"
                    :key="f.id"
                    type="button"
                    class="boto-filtre"
                    :aria-pressed="filtreLlista === f.id"
                    @click="filtreLlista = f.id"
                  >
                    {{ f.nom }} <span class="mono">{{ formataNombre(f.n) }}</span>
                  </button>
                </div>
                <ul class="seccions-llista">
                  <li v-for="s in seccionsFiltrades" :key="s.id">
                    <RouterLink class="seccio-fila" :to="`/municipi/${ine}/seccio/${s.slug}`">
                      <span class="mostra" :class="s.cobClasse" aria-hidden="true"></span>
                      <span class="seccio-nom">
                        {{ s.nom }}
                        <span class="seccio-bloc">{{ s.familiaNom }}</span>
                      </span>
                      <span class="seccio-estat">{{ s.cobNom }}</span>
                      <span class="seccio-n mono">{{ s.n ? formataNombre(s.n) : '—' }}</span>
                    </RouterLink>
                  </li>
                </ul>
              </div>
            </details>
          </div>
        </details>
      </section>

      <!-- 5. Comparat amb municipis semblants -->
      <section class="comparacio" aria-labelledby="comparacio-titol">
        <div class="cap-seccio">
          <h2 id="comparacio-titol" class="subtitular">Comparat amb municipis semblants</h2>
          <p class="nota-dades">
            <template v-if="comparacio">
              Només municipis de la mateixa comarca ({{ comparacio.comarca }}) i
              de la mateixa franja de població ({{ comparacio.franja.nom }}). Una
              dimensió per columna, sense posició global.
            </template>
            <template v-else>
              No hi ha prou municipis comparables a la mateixa comarca i franja
              de població.
            </template>
          </p>
        </div>

        <div v-if="comparacio && comparacio.ambDocuments" class="taula-comparacio-embolcall">
          <table class="taula-dades taula-comparacio">
            <caption class="sr-only">
              Comparació amb municipis de {{ comparacio.comarca }} de la franja
              {{ comparacio.franja.nom }}
            </caption>
            <thead>
              <tr>
                <th scope="col">Municipi</th>
                <th scope="col" class="dreta">Cobertura</th>
                <th scope="col" class="dreta">Frescor</th>
                <th scope="col" class="dreta">Lectura</th>
                <th scope="col" class="dreta">Fonts</th>
                <th scope="col" class="dreta">Plens {{ periodePlens }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="f in filesComparacio" :key="f.ine" :class="{ propi: f.propi }">
                <th scope="row">
                  <RouterLink v-if="!f.propi" :to="`/municipi/${f.ine}`">{{ f.nom }}</RouterLink>
                  <span v-else>{{ f.nom }} <span class="mono">(aquest)</span></span>
                </th>
                <td class="dreta mono">{{ f.cob }}%</td>
                <td class="dreta mono">{{ f.fres }}%</td>
                <td class="dreta mono">{{ f.lect }}%</td>
                <td class="dreta mono">{{ formataNombre(f.fonts) }}</td>
                <td class="dreta mono">{{ formataNombre(f.plens_any) }}</td>
              </tr>
              <tr v-if="comparacio.ambDocuments" class="mitjana">
                <th scope="row">Mitjana dels {{ comparacio.ambDocuments }} amb documents</th>
                <td class="dreta mono">{{ comparacio.mitjanes.cob }}%</td>
                <td class="dreta mono">{{ comparacio.mitjanes.fres }}%</td>
                <td class="dreta mono">{{ comparacio.mitjanes.lect }}%</td>
                <td class="dreta mono">{{ comparacio.mitjanes.fonts }}</td>
                <td class="dreta mono">{{ comparacio.mitjanes.plens_any }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p v-else-if="comparacio" class="nota-dades">
          Encara no hi ha cap altre municipi de {{ comparacio.comarca }} i de
          {{ comparacio.franja.nom.toLowerCase() }} amb documents transcrits.
        </p>
      </section>

      <!-- 6. Què falta -->
      <section v-if="teArbre" class="falta" aria-labelledby="falta-titol">
        <div class="cap-seccio">
          <h2 id="falta-titol" class="subtitular">Què falta</h2>
          <p class="nota-dades">
            <template v-if="seccionsEnBlanc.length">
              {{ formataNombre(seccionsEnBlanc.length) }} apartats del portal
              tenen la pàgina oficial en blanc, sense cap document. No és culpa
              nostra: és informació que l’ajuntament encara no ha publicat.
            </template>
            <template v-else>
              El portal no té cap apartat en blanc dels que revisem.
            </template>
            <template v-if="seccionsPendents.length">
              A més, hi ha {{ formataNombre(seccionsPendents.length) }} apartats
              amb documents publicats que encara no hem pogut obrir: això és
              feina nostra.
            </template>
          </p>
        </div>

        <ul v-if="seccionsEnBlanc.length" class="falta-llista">
          <li v-for="s in seccionsEnBlancVisibles" :key="s.id">
            <span class="falta-nom">{{ s.nom }}</span>
            <span class="falta-accions">
              <EnllacExtern v-if="s.url" class="falta-enllac" :href="s.url">
                Pàgina oficial
              </EnllacExtern>
              <a v-if="mailtoApartat(s)" class="falta-enllac" :href="mailtoApartat(s)">
                Demana-ho a l’ajuntament
              </a>
            </span>
          </li>
        </ul>
        <p v-if="mesEnBlanc" class="nota-dades">
          I {{ mesEnBlanc }} apartats més en blanc, al mapa del portal.
        </p>
        <p v-if="seccionsEnBlanc.length && !municipi.correu" class="peu-dades">
          L’ajuntament no té cap correu al directori oficial; el text per
          demanar-ho és el mateix que a la resta de municipis.
        </p>
      </section>

      <!-- 7. Enllaços trencats -->
      <section
        v-if="enllacosTrencats || enllacosRetirats"
        class="enllacos"
        aria-labelledby="enllacos-titol"
      >
        <div class="cap-seccio">
          <h2 id="enllacos-titol" class="subtitular">Enllaços trencats</h2>
          <p class="nota-dades">
            <template v-if="enllacosTrencats">
              L’ajuntament enllaça {{ formataNombre(enllacosTrencats) }}
              {{
                enllacosTrencats === 1
                  ? 'document que ja no existeix'
                  : 'documents que ja no existeixen'
              }}: el portal o la web municipal els publiquen, però el servidor respon 404 o 410
              quan els demanem. Són enllaços morts, no documents buits, i no els tornem a
              provar.
            </template>
            <template v-if="enllacosRetirats">
              {{ enllacosTrencats ? 'A més, el' : 'El' }} tauler electrònic ja no serveix
              {{ formataNombre(enllacosRetirats) }}
              {{ enllacosRetirats === 1 ? 'edicte' : 'edictes' }} que el portal encara
              enllaça: els edictes es retiren quan acaba el termini.
            </template>
          </p>
        </div>

        <ul v-if="enllacosHosts.length" class="enllacos-hosts">
          <li v-for="h in enllacosHosts" :key="h.host">
            <span class="mono">{{ formataNombre(h.n) }}</span>
            {{ nomHost(h.host) }}
          </li>
        </ul>

        <details v-if="enllacosLlista.length" class="enllacos-plegat">
          <summary>
            <template v-if="enllacosOmes">
              Veure els primers {{ formataNombre(enllacosVisibles.length) }} enllaços
            </template>
            <template v-else>
              Veure {{ enllacosLlista.length === 1 ? 'l’enllaç' : 'els enllaços' }}
              ({{ formataNombre(enllacosLlista.length) }})
            </template>
          </summary>
          <ul class="enllacos-llista">
            <li v-for="e in enllacosVisibles" :key="e.id ?? e.url">
              <span class="enllac-titol">{{ e.titol ?? e.url }}</span>
              <span class="enllac-meta mono">
                {{ nomTipus(e.tipus) }}<template v-if="e.data">
                  · {{ formataData(e.data) }}</template
                >
                · {{ nomHost(e.host) }}
              </span>
              <a
                v-if="e.url"
                class="enllac-url mono"
                :href="e.url"
                target="_blank"
                rel="noopener nofollow"
              >{{ e.url }}</a>
            </li>
          </ul>
          <p v-if="enllacosOmes" class="nota-dades">
            I {{ formataNombre(enllacosOmes) }} enllaços més que no llistem aquí.
          </p>
        </details>

        <p class="peu-dades">
          Comprovat el {{ formataData(enllacos.value?.generat ?? estat?.generat) }}. No
          compten com a documents ni com a errors de lectura: són enllaços que l’ajuntament
          encara té publicats.
        </p>
      </section>

      <!-- 8. D'on surten aquestes dades -->
      <section v-if="fonts" class="fonts-bloc" aria-labelledby="fonts-titol">
        <div class="cap-seccio">
          <h2 id="fonts-titol" class="subtitular">D’on surten aquestes dades</h2>
          <p class="nota-dades">
            Cada font oficial que alimenta la fitxa, amb els documents que hi ha
            aportat, quants n’hem pogut llegir i quan es va revisar.
          </p>
        </div>
        <FontsDades
          :fonts="fonts.fonts ?? []"
          :te-graf="Boolean(fonts.te_graf)"
          :revisat="fonts.revisat ?? revisat"
        />
      </section>

      <!-- 9. Per a la IA -->
      <section class="per-ia" aria-labelledby="ia-titol">
        <div class="cap-seccio">
          <h2 id="ia-titol" class="subtitular">Per a la IA i els cercadors</h2>
          <p class="nota-dades">
            Tot el text d’aquest municipi també és en text pla:
            <a class="mono" :href="`/text/${ine}/index.json`">/text/{{ ine }}/index.json</a>
            (catàleg amb la font oficial de cada document) i
            <a class="mono" href="/llms.txt">/llms.txt</a> (mapa del corpus).
          </p>
        </div>
      </section>

      <footer class="fitxa-peu mono">
        <span>Municipi INE {{ municipi.ine }}</span>
        <span v-if="revisat">· portal revisat el {{ formataData(revisat) }}</span>
        <span v-if="estat?.generat">· dades generades el {{ formataData(estat.generat) }}</span>
        <span v-if="resum?.documents">· {{ formataNombre(resum.documents) }} documents transcrits</span>
      </footer>
    </template>
  </div>
</template>

<style scoped>
.tornar {
  margin: var(--e-4) 0 0;
  font-size: var(--t-s);
}

.fitxa-cap {
  padding: var(--e-5) 0 var(--e-4);
  border-bottom: 2px solid var(--ink);
}

.dades-oficials {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-2) var(--e-5);
  margin: var(--e-4) 0 0;
  font-size: var(--t-s);
}

.dades-oficials div {
  display: flex;
  align-items: baseline;
  gap: var(--e-2);
}

.dades-oficials dt {
  font-size: var(--t-xs);
  font-weight: 600;
  color: var(--ink-faint);
}

.dades-oficials dd {
  margin: 0;
}

.any {
  color: var(--ink-faint);
  font-size: var(--t-xs);
}

.accions-cap {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-3);
  margin-top: var(--e-5);
}

/* ---- Estat de les dades ---- */

.estat {
  padding: var(--e-5) 0 var(--e-4);
  border-bottom: var(--vora);
}

.estat-textos {
  display: flex;
  flex-direction: column;
  gap: var(--e-3);
  max-width: var(--mesura);
  font-size: var(--t-s);
  line-height: 1.6;
  color: var(--ink-soft);
}

.estat-textos .nostre {
  color: var(--ink);
}

.rajoles {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--e-4);
  list-style: none;
  margin: var(--e-5) 0 0;
  padding: 0;
}

.rajola {
  display: flex;
  flex-direction: column;
  gap: var(--e-2);
  padding: var(--e-5);
  background: var(--paper-alt);
  border: var(--vora);
  border-radius: var(--r-m);
  box-shadow: var(--ombra-1);
}

.rajola-titol {
  font-size: var(--t-xs);
  font-weight: 600;
  color: var(--ink-faint);
}

.rajola-valor {
  font-size: clamp(1.5rem, 2vw, 1.875rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.02em;
}

.rajola-frase {
  font-size: var(--t-xs);
  line-height: 1.5;
  color: var(--ink-soft);
}

.rajola-calcul {
  margin-top: var(--e-2);
  font-size: var(--t-2xs);
  color: var(--ink-soft);
}

.rajola-calcul summary {
  min-height: 44px;
  display: flex;
  align-items: center;
  cursor: pointer;
  color: var(--ink);
  text-decoration: underline;
  text-decoration-color: var(--rule-strong);
  text-underline-offset: 0.2em;
}

.rajola-calcul p {
  margin: var(--e-1) 0 0;
  line-height: 1.5;
}

/* ---- Per on començar ---- */

.portes {
  padding: var(--e-5) 0;
  border-bottom: var(--vora);
}

.portes-llista {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: var(--e-4);
  list-style: none;
  margin: var(--e-4) 0 0;
  padding: 0;
}

.porta {
  display: flex;
  flex-direction: column;
  gap: var(--e-1);
  height: 100%;
  padding: var(--e-5);
  background: var(--paper-alt);
  border: var(--vora);
  border-radius: var(--r-m);
  box-shadow: var(--ombra-1);
  color: var(--ink);
  text-decoration: none;
  transition: border-color 140ms ease, box-shadow 140ms ease,
    background-color 140ms ease;
}

.porta:hover {
  background: color-mix(in srgb, var(--groc) 22%, var(--paper-alt));
  border-color: var(--ink);
  box-shadow: var(--ombra-2);
  color: var(--ink);
}

.porta-titol {
  font-family: var(--display);
  font-weight: 700;
  font-size: var(--t-s);
  line-height: 1.2;
}

.porta-text {
  font-size: var(--t-xs);
  line-height: 1.5;
  color: var(--ink-soft);
}

.porta-nota {
  margin-top: auto;
  padding-top: var(--e-1);
  font-size: var(--t-2xs);
  color: var(--ink-faint);
}

/* ---- Novetats i plens ---- */

.dues-columnes {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: var(--e-6);
  padding: var(--e-5) 0 var(--e-4);
  border-bottom: var(--vora);
}

.cap-seccio.compacte {
  grid-template-columns: minmax(0, 1fr);
  gap: var(--e-2);
  margin-bottom: var(--e-4);
}

.cap-seccio.compacte > .subtitular,
.cap-seccio.compacte > .nota-dades {
  grid-column: 1;
}

.enllac-feed {
  display: inline-block;
  margin-left: 0.25rem;
  font-size: var(--t-xs);
  font-weight: 600;
}

.novetats-llista {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 2px solid var(--ink);
}

.novetats-llista li {
  display: grid;
  grid-template-columns: 10rem minmax(0, 1fr);
  gap: var(--e-3);
  padding: var(--e-3) 0;
  border-bottom: var(--vora);
}

.nova-data {
  font-size: var(--t-2xs);
  color: var(--ink-faint);
  white-space: nowrap;
}

.nova-cos {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.nova-titol {
  font-size: var(--t-s);
  line-height: 1.45;
  color: var(--ink);
}

a.nova-titol {
  text-decoration: underline;
  text-decoration-color: var(--rule-strong);
}

.nova-meta {
  font-size: var(--t-2xs);
  color: var(--ink-faint);
}

.plens-grafic {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 2px solid var(--ink);
}

.plens-grafic li {
  display: grid;
  grid-template-columns: 2.75rem minmax(0, 1fr) 2rem;
  align-items: center;
  gap: var(--e-2);
  padding: 0.22rem 0;
}

.plens-any {
  font-size: var(--t-2xs);
  color: var(--ink-faint);
}

.plens-pista {
  position: relative;
  display: block;
  height: 0.85rem;
  background: color-mix(in srgb, var(--rule) 55%, transparent);
}

.plens-barra {
  display: block;
  height: 100%;
  background: var(--ink);
}

.plens-barra.insuficient {
  background: repeating-linear-gradient(45deg, var(--vermell) 0 3px, transparent 3px 6px);
  box-shadow: inset 0 0 0 1px var(--vermell);
}

.plens-minim {
  position: absolute;
  top: -2px;
  bottom: -2px;
  width: 2px;
  background: var(--vermell);
}

.plens-xifra {
  font-size: var(--t-xs);
  text-align: right;
}

/* ---- Mapa del portal ---- */

.mapa {
  padding: var(--e-5) 0 var(--e-4);
  border-bottom: var(--vora);
}

.mapa-plegat {
  border-top: 2px solid var(--ink);
  border-bottom: var(--vora);
}

.mapa-plegat > summary,
.llista-plegada > summary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--e-2);
  min-height: 44px;
  padding: var(--e-2) 0;
  cursor: pointer;
}

.mapa-resum-nom {
  font-family: var(--display);
  font-weight: 700;
  font-size: var(--t-m);
}

.mapa-resum-xifra {
  font-size: var(--t-xs);
  color: var(--ink-faint);
}

.mapa-cos {
  padding-bottom: var(--e-4);
}

.llegenda {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-2) var(--e-4);
  list-style: none;
  margin: 0 0 var(--e-3);
  padding: 0;
  font-size: var(--t-2xs);
  color: var(--ink-soft);
}

.llegenda li {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.mostra {
  display: inline-block;
  width: 0.85rem;
  height: 0.85rem;
  flex: none;
  border: 1px solid var(--ink-faint);
  background: var(--paper);
}

.mostra.amb-text,
.cela.amb-text {
  background: var(--ink);
  border-color: var(--ink);
}

.mostra.pendent,
.cela.pendent {
  background: repeating-linear-gradient(45deg, var(--ink) 0 2px, transparent 2px 5px);
  border-color: var(--ink);
}

.mostra.en-blanc,
.cela.en-blanc {
  background: var(--paper-alt);
  border: 2px solid var(--vermell);
}

.mostra.nomes-pagina,
.cela.nomes-pagina {
  background: var(--rule);
  border-color: var(--ink-faint);
}

.mostra.sense-font,
.cela.sense-font {
  background: var(--paper);
  border: 1px dashed var(--ink-faint);
}

.cela.no-revisat {
  background: var(--paper);
  border: 1px dotted var(--ink-faint);
}

.mapa-familia {
  margin-bottom: var(--e-3);
}

.mapa-familia-nom {
  display: flex;
  align-items: baseline;
  gap: var(--e-2);
  margin: 0 0 var(--e-1);
  font-size: var(--t-xs);
  font-weight: 700;
}

.mapa-familia-xifra {
  font-weight: 400;
  color: var(--ink-faint);
}

.mapa-celes {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.cela {
  display: block;
  width: 1.45rem;
  height: 1.45rem;
  border: 1px solid transparent;
}

.cela:hover,
.cela:focus-visible {
  outline: 2px solid var(--groc);
  outline-offset: 1px;
  box-shadow: 0 0 0 1px var(--ink);
}

/* ---- Llista plegada ---- */

.llista-plegada {
  margin-top: var(--e-3);
  border-top: var(--vora);
}

.llista-plegada > summary {
  font-size: var(--t-s);
  color: var(--ink-soft);
}

.filtres-seccio {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-2);
  margin-bottom: var(--e-3);
}

.boto-filtre {
  min-height: 44px;
  padding: 0.3rem 0.7rem;
  font: inherit;
  font-size: var(--t-xs);
  background: var(--paper-alt);
  border: 1px solid var(--rule-strong);
  color: var(--ink);
  cursor: pointer;
}

.boto-filtre[aria-pressed="true"] {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--paper);
}

.seccions-llista {
  list-style: none;
  margin: 0;
  padding: 0;
  columns: 2;
  column-gap: var(--e-5);
}

.seccions-llista li {
  break-inside: avoid;
}

.seccio-fila {
  display: grid;
  grid-template-columns: 0.85rem minmax(0, 1fr) auto 2.2rem;
  align-items: center;
  gap: var(--e-2);
  min-height: 44px;
  padding: 0.2rem 0;
  border-bottom: var(--vora);
  font-size: var(--t-xs);
  color: var(--ink);
  text-decoration: none;
}

.seccio-fila:hover {
  background: var(--paper-alt);
}

.seccio-nom {
  display: flex;
  flex-direction: column;
  line-height: 1.3;
}

.seccio-bloc {
  color: var(--ink-faint);
  font-size: var(--t-2xs);
}

.seccio-estat {
  color: var(--ink-soft);
  white-space: nowrap;
}

.seccio-n {
  text-align: right;
  color: var(--ink-soft);
}

/* ---- Comparació ---- */

.comparacio {
  padding: var(--e-5) 0 var(--e-4);
  border-bottom: var(--vora);
}

.taula-comparacio-embolcall {
  overflow-x: auto;
}

.taula-comparacio {
  border-top: 2px solid var(--ink);
}

.taula-comparacio th,
.taula-comparacio td {
  padding: 0.35rem var(--e-2);
  white-space: nowrap;
}

.taula-comparacio tbody th {
  font-family: var(--sans);
  font-size: var(--t-s);
  font-weight: 400;
  text-transform: none;
  letter-spacing: 0;
  color: var(--ink);
}

.taula-comparacio tr.propi {
  background: color-mix(in srgb, var(--groc) 26%, var(--paper));
}

.taula-comparacio tr.propi th {
  font-weight: 700;
}

.taula-comparacio tr.mitjana {
  color: var(--ink-soft);
}

.taula-comparacio tr.mitjana th {
  color: var(--ink-soft);
  font-size: var(--t-xs);
}

/* ---- Què falta ---- */

.falta {
  padding: var(--e-5) 0 var(--e-4);
  border-bottom: var(--vora);
}

.falta-llista {
  list-style: none;
  margin: 0;
  padding: 0;
  columns: 2;
  column-gap: var(--e-5);
  border-top: 2px solid var(--ink);
}

.falta-llista li {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--e-1) var(--e-2);
  padding: var(--e-2) 0;
  border-bottom: var(--vora);
  break-inside: avoid;
}

.falta-nom {
  font-size: var(--t-s);
}

.falta-accions {
  display: inline-flex;
  flex-wrap: wrap;
  gap: var(--e-2);
}

.falta-enllac {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: var(--t-xs);
}

/* ---- Enllaços trencats ---- */

.enllacos {
  padding: var(--e-5) 0 var(--e-4);
  border-bottom: var(--vora);
}

.enllacos-hosts {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-2);
  list-style: none;
  margin: 0 0 var(--e-4);
  padding: 0;
}

.enllacos-hosts li {
  display: inline-flex;
  align-items: baseline;
  gap: var(--e-2);
  padding: var(--e-1) var(--e-3);
  border: var(--vora);
  border-radius: var(--r-p);
  font-size: var(--t-xs);
}

.enllacos-plegat {
  border-top: 2px solid var(--ink);
  border-bottom: var(--vora);
}

.enllacos-plegat > summary {
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: var(--e-2) 0;
  cursor: pointer;
  font-size: var(--t-s);
  font-weight: 600;
}

.enllacos-llista {
  list-style: none;
  margin: 0;
  padding: 0;
}

.enllacos-llista li {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: var(--e-2) 0;
  border-top: var(--vora);
}

.enllac-titol {
  font-size: var(--t-s);
  font-weight: 600;
}

.enllac-meta {
  font-size: var(--t-2xs);
  color: var(--ink-faint);
}

.enllac-url {
  font-size: var(--t-2xs);
  color: var(--ink-faint);
  overflow-wrap: anywhere;
  text-decoration: underline;
}

/* ---- Fonts ---- */

.fonts-bloc {
  padding: var(--e-5) 0 var(--e-4);
  border-bottom: var(--vora);
}

/* ---- Per a la IA ---- */

.per-ia {
  padding: var(--e-4) 0;
}

.fitxa-peu {
  padding: var(--e-4) 0 var(--e-5);
  font-size: var(--t-2xs);
  color: var(--ink-faint);
}

.buit-fitxa {
  margin-top: var(--e-5);
  /* Mentre carrega, el peu no ha de ser dins la primera pantalla: quan arriba
     la fitxa, el contingut empeny el peu cap avall i això comptaria com a
     desplaçament de disseny (CLS, issue #69). */
  min-height: calc(100vh - 4rem);
}

@media (max-width: 900px) {
  .rajoles {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .portes-llista {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dues-columnes {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--e-5);
  }

  .seccions-llista,
  .falta-llista {
    columns: 1;
  }
}

@media (max-width: 560px) {
  .rajoles {
    grid-template-columns: minmax(0, 1fr);
  }

  .portes-llista {
    grid-template-columns: minmax(0, 1fr);
  }

  .novetats-llista li {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.1rem;
  }

  .cela {
    width: 1.6rem;
    height: 1.6rem;
  }
}
</style>
