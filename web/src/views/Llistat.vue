<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import directori from '@dades/municipis.json'
import resums from '@/dades/resum.json'
import estadistiques from '@/dades/estadistiques.json'
import { cercaMunicipis, formataDecimal, formataNombre } from '@/lib/dades.js'
import { nivellCobertura, NIVELLS } from '@/lib/cobertura.js'

const route = useRoute()
const router = useRouter()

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

// ---- Ordenació del llistat ----
//
// En entrar, l'ordre és el del directori, com sempre. Cada encapçalament ordena
// pel seu camp i, si es torna a clicar, inverteix el sentit. Un enllaç pot
// arribar ja ordenat: `?ordre=poblacio` (de menys a més) o `?ordre=poblacio-desc`
// (de més a menys). La URL es manté al dia sense recarregar ni moure la pàgina.

// Claus ordenables, en el mateix ordre que les columnes.
const RETOLS = {
  codi: 'codi',
  nom: 'municipi',
  comarca: 'comarca',
  poblacio: 'població',
  documents: 'documents',
  cobertura: 'cobertura',
}

function llegeixOrdre(valor) {
  const text = String((Array.isArray(valor) ? valor[0] : valor) ?? '')
  const trobat = /^(codi|nom|comarca|poblacio|documents|cobertura)(-desc)?$/.exec(text)
  if (!trobat) return null
  return { clau: trobat[1], sentit: trobat[2] ? 'desc' : 'asc' }
}

function textOrdre(valor) {
  if (!valor) return ''
  return valor.sentit === 'desc' ? `${valor.clau}-desc` : valor.clau
}

const ordre = ref(llegeixOrdre(route.query.ordre))
const valorOrdre = computed(() => textOrdre(ordre.value))

function esActiva(clau) {
  return ordre.value?.clau === clau
}

function ariaSort(clau) {
  if (!esActiva(clau)) return 'none'
  return ordre.value.sentit === 'asc' ? 'ascending' : 'descending'
}

function fletxa(clau) {
  if (!esActiva(clau)) return '↕'
  return ordre.value.sentit === 'asc' ? '▲' : '▼'
}

// El text visible (▲/▼) és decoratiu; el nom del botó ja diu l'estat.
function etiquetaOrdre(clau) {
  const retol = RETOLS[clau]
  if (!esActiva(clau)) return `Ordena per ${retol}`
  if (ordre.value.sentit === 'asc') {
    return `Ordena per ${retol}, ascendent. Torna a clicar per invertir-ho.`
  }
  return `Ordena per ${retol}, descendent. Torna a clicar per tornar a l'ordre del directori.`
}

function ordena(clau) {
  const actual = ordre.value
  // Columna nova: de menys a més. La mateixa: primer s'inverteix i, al tercer
  // clic, es torna a l'ordre del directori (i el paràmetre desapareix de la URL).
  if (!actual || actual.clau !== clau) return aplicaOrdre({ clau, sentit: 'asc' })
  if (actual.sentit === 'asc') return aplicaOrdre({ clau, sentit: 'desc' })
  return aplicaOrdre(null)
}

function aplicaOrdre(nou) {
  ordre.value = nou
  sincronitzaUrl()
}

function canviaOrdre(valor) {
  aplicaOrdre(llegeixOrdre(valor))
}

function sincronitzaUrl() {
  const valor = textOrdre(ordre.value) || undefined
  const actual = String(route.query.ordre ?? '') || undefined
  if (valor === actual) return
  const query = { ...route.query }
  if (valor) query.ordre = valor
  else delete query.ordre
  // El `scrollBehavior` de l'encaminador torna a dalt a cada navegació, i aquí
  // no volem moure la pàgina: es desa la posició i es restaura abans que es
  // pinti el fotograma.
  const y = window.scrollY
  router
    .replace({ query })
    .catch(() => {})
    .then(() => {
      // Al fotograma següent, l'encaminador ja ha fet el seu `scrollTo`: es
      // torna a la posició de partida abans que el navegador pinti res.
      requestAnimationFrame(() => {
        window.scrollTo({ top: y, left: 0, behavior: 'auto' })
      })
    })
}

// Si l'ordre canvia des de fora (enrere/endavant del navegador), s'aplica igual.
watch(
  () => route.query.ordre,
  (valor) => {
    const nou = llegeixOrdre(valor)
    if (textOrdre(nou) === textOrdre(ordre.value)) return
    ordre.value = nou
  }
)

function numero(valor) {
  if (valor === null || valor === undefined || valor === '') return null
  const xifra = Number(valor)
  return Number.isFinite(xifra) ? xifra : null
}

function comparaText(a, b, factor) {
  return factor * String(a ?? '').localeCompare(String(b ?? ''), 'ca')
}

// Els valors que falten (sense població, sense documents, portal encara no
// revisat) van al final tant si s'ordena de menys a més com de més a menys.
function comparaXifra(a, b, factor) {
  if (a === null || b === null) {
    if (a === b) return 0
    return a === null ? 1 : -1
  }
  return factor * (a - b)
}

function compara(clau, a, b, factor) {
  if (clau === 'codi') return factor * (Number(a.ine) - Number(b.ine))
  if (clau === 'nom') return factor * String(a.nom).localeCompare(String(b.nom), 'ca')
  if (clau === 'comarca') {
    return comparaText(a.comarca, b.comarca, factor) || comparaText(a.nom, b.nom, 1)
  }
  const camp = clau === 'poblacio' ? 'poblacioOrdenable' : clau
  return comparaXifra(a[camp], b[camp], factor) || comparaText(a.nom, b.nom, 1)
}

// Cada fila porta les xifres que es mostren i que serveixen per ordenar: així
// el comparador no les ha de recalcular a cada comparació.
const files = computed(() => {
  const llista = resultats.value.map((municipi) => {
    const resum = resumDe(municipi.ine)
    const nivellMunicipi = resum ? nivellCobertura(resum) : null
    return {
      ...municipi,
      resum,
      nivell: nivellMunicipi,
      poblacioOrdenable: numero(municipi.poblacio),
      documents: resum ? numero(resum.documents) : null,
      cobertura: nivellMunicipi ? nivellMunicipi.cobertura : null,
    }
  })
  const actual = ordre.value
  if (!actual) return llista
  const factor = actual.sentit === 'desc' ? -1 : 1
  return llista.sort((a, b) => compara(actual.clau, a, b, factor))
})

function percentatge(valor) {
  return valor === null || valor === undefined ? '—' : `${valor}%`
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
// Què publiquen els ajuntaments: el repartiment del corpus per tipus de
// document. Respon a «publiquen més actes de ple o ordenances fiscals?».
const tipus = computed(() => (estadistiques.per_tipus ?? []).slice(0, 8))
const maximTipus = computed(() => tipus.value[0]?.documents ?? 0)
// El tipus que arriba a més portals encara que no sigui el que té més volum:
// és una altra cosa (cobertura) i val la pena dir-ho a part.
const tipusMesEstes = computed(
  () => [...(estadistiques.per_tipus ?? [])].sort((a, b) => b.cobertura - a.cobertura)[0]
)

// De què va cada portal: quants ajuntaments tenen cada tipus com el més
// publicat. Un municipi compta un sol cop.
const dominant = computed(() => (estadistiques.tipus_dominant ?? []).slice(0, 6))
const maximDominant = computed(() => dominant.value[0]?.municipis ?? 0)

// Els portals amb més proporció de seccions parades: la cara concreta del
// manteniment, amb noms i cognoms, que és el que fa clicar.
const parats = computed(() => (estadistiques.mes_parats ?? []).slice(0, 8))

// El planejament no ve del portal de l'ajuntament sinó del registre de la
// Generalitat, i el tenen tots els municipis: és l'única cosa que es pot dir
// dels 947 alhora. Es mostra a part perquè no es confongui amb el que publica
// cada ajuntament.
const rpuc = computed(() => estadistiques.rpuc ?? null)

const manteniment = computed(() => estadistiques.manteniment ?? null)
const maximManteniment = computed(() =>
  Math.max(...(manteniment.value?.franges ?? []).map((f) => f.n), 1)
)
const alcadaManteniment = (n) =>
  `${Math.max(4, Math.round((n / maximManteniment.value) * 100))}%`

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

      <article v-if="rpuc" class="visual ample">
        <h2 class="subtitular">El planejament urbanístic de tots els municipis</h2>
        <p class="visual-nota">
          El POUM o les normes subsidiàries no els publica l'ajuntament: són al
          Registre de Planejament Urbanístic de Catalunya, que és de la
          Generalitat. Els hem indexat municipi a municipi, de manera que cada
          fitxa en té el bloc, en tingui o no portal propi.
        </p>
        <ul class="xifres">
          <li>
            <span class="xifra mono">{{ formataNombre(rpuc.municipis) }}</span>
            <span class="xifra-nom">municipis amb expedients al registre</span>
          </li>
          <li>
            <span class="xifra mono">{{ formataNombre(rpuc.expedients) }}</span>
            <span class="xifra-nom">expedients (plans, modificacions, PDU)</span>
          </li>
          <li>
            <span class="xifra mono">{{ formataNombre(rpuc.documents) }}</span>
            <span class="xifra-nom">documents enllistats, un a un</span>
          </li>
          <li>
            <span class="xifra mono">{{ formataNombre(rpuc.amb_text ?? 0) }}</span>
            <span class="xifra-nom">amb el text ja transcrit</span>
          </li>
        </ul>
        <p class="visual-peu mono">
          El planejament municipal és on hi ha els escaneigs: les NNSS dels
          vuitanta no tenen capa de text. La transcripció hi va per tandes, i el
          que queda pendent s'apunta a l'informe d'OCR.
        </p>
      </article>

      <article class="visual ample">
        <h2 class="subtitular">Què publiquen els ajuntaments</h2>
        <p class="visual-nota">
          Documents amb text per tipus, sumats als
          {{ formataNombre(estadistiques.ingerits) }} municipis revisats. La
          columna de la dreta diu en quants municipis apareix cada tipus.
        </p>
        <ol class="barres tipus" aria-label="Documents per tipus">
          <li v-for="(t, i) in tipus" :key="t.id">
            <span class="barra-fila">
              <span class="barra-posicio mono">{{ i + 1 }}</span>
              <span class="barra-nom">{{ t.nom }}</span>
              <span class="barra-pista" aria-hidden="true">
                <span class="barra" :style="{ width: amplada(t.documents, maximTipus) }"></span>
              </span>
              <span class="barra-valor mono">{{ formataNombre(t.documents) }}</span>
            </span>
            <span class="barra-secundari mono">
              {{ formataNombre(t.municipis) }} municipis ({{ t.cobertura }}%) ·
              {{ formataDecimal(t.mitjana) }} per municipi
            </span>
          </li>
        </ol>
        <p class="visual-peu mono">
          <template v-if="tipus.length">
            {{ tipus[0].nom }} encapçala el volum
            ({{ formataNombre(tipus[0].documents) }} documents a
            {{ formataNombre(tipus[0].municipis) }} municipis).
          </template>
          <template v-if="tipusMesEstes">
            {{ tipusMesEstes.nom }} és el que arriba a més portals
            ({{ tipusMesEstes.cobertura }}%), però amb pocs documents cadascun.
          </template>
        </p>
      </article>

      <article v-if="dominant.length" class="visual">
        <h2 class="subtitular">De què va cada portal</h2>
        <p class="visual-nota">
          El tipus de document que cada ajuntament publica més, explicat en
          municipis. Cada portal compta un sol cop, pel seu tipus més nombrós.
        </p>
        <ol class="barres dominant" aria-label="Tipus de document més publicat per municipi">
          <li v-for="(t, i) in dominant" :key="t.id">
            <span class="barra-fila">
              <span class="barra-posicio mono">{{ i + 1 }}</span>
              <span class="barra-nom">{{ t.nom }}</span>
              <span class="barra-pista" aria-hidden="true">
                <span class="barra" :style="{ width: amplada(t.municipis, maximDominant) }"></span>
              </span>
              <span class="barra-valor mono">{{ formataNombre(t.municipis) }}</span>
            </span>
            <span class="barra-secundari mono">
              {{ t.percentatge }}% dels portals ·
              {{ formataDecimal(t.mitjana) }} documents de
              mitjana
            </span>
          </li>
        </ol>
        <p class="visual-peu mono">
          {{ formataNombre(dominant[0].municipis) }} de
          {{ formataNombre(estadistiques.ingerits) }} municipis revisats tenen
          {{ dominant[0].nom.toLowerCase() }} com a document més publicat. La
          resta es reparteixen entre els altres tipus.
        </p>
      </article>

      <article v-if="manteniment && manteniment.amb_data > 20" class="visual">
        <h2 class="subtitular">Portals que no es mantenen</h2>
        <p class="visual-nota">
          De les seccions que declaren data, quantes no s'han tocat des de 2019.
          Només compten els {{ formataNombre(manteniment.amb_data) }} municipis
          que en declaren alguna.
        </p>
        <ul class="histograma" aria-label="Municipis per proporció de seccions parades">
          <li v-for="f in manteniment.franges" :key="f.etiqueta">
            <span class="histograma-xifra mono">{{ formataNombre(f.n) }}</span>
            <span class="histograma-pista" aria-hidden="true">
              <span class="histograma-barra" :style="{ height: alcadaManteniment(f.n) }"></span>
            </span>
            <span class="histograma-etiqueta mono">{{ f.etiqueta }}</span>
          </li>
        </ul>
        <p class="visual-peu mono">
          La data més recent no serveix per a això: el portal refresca sol les
          seccions de dades obertes. I {{ formataNombre(manteniment.sense_data) }}
          municipis no declaren cap data: no se'n pot dir res.
        </p>
      </article>

      <article v-if="parats.length" class="visual ample">
        <h2 class="subtitular">Els portals més parats</h2>
        <p class="visual-nota">
          Municipis amb més proporció de seccions amb data anterior al 2019,
          entre els que tenen almenys vint seccions datades.
        </p>
        <ol class="barres" aria-label="Municipis amb més seccions parades">
          <li v-for="(m, i) in parats" :key="m.ine">
            <RouterLink class="barra-fila" :to="`/municipi/${m.ine}`">
              <span class="barra-posicio mono">{{ i + 1 }}</span>
              <span class="barra-nom">{{ m.nom }}</span>
              <span class="barra-pista" aria-hidden="true">
                <span class="barra" :style="{ width: amplada(m.pct_antigues, 100) }"></span>
              </span>
              <span class="barra-valor mono">{{ m.pct_antigues }}%</span>
            </RouterLink>
            <span class="barra-secundari mono">
              {{ m.seccions_antigues }} de {{ m.seccions_amb_data }} seccions amb
              data són d'abans del 2019
            </span>
          </li>
        </ol>
        <p class="visual-peu mono">
          Una secció de 2017 vol dir que el document que hi ha penjat és el que
          hi havia fa vuit anys: a la fitxa del municipi s'hi pot anar i citar.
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

      <!-- A la pantalla estreta no hi cap la capçalera de columnes: l'ordre
           es tria amb aquest desplegable. -->
      <label class="camp ordena-camp">
        <span class="etiqueta">Ordena per</span>
        <select :value="valorOrdre" @change="canviaOrdre($event.target.value)">
          <option value="">Ordre del directori</option>
          <option value="nom">Municipi (A–Z)</option>
          <option value="nom-desc">Municipi (Z–A)</option>
          <option value="poblacio">Població (de menys a més)</option>
          <option value="poblacio-desc">Població (de més a menys)</option>
          <option value="documents">Documents (de menys a més)</option>
          <option value="documents-desc">Documents (de més a menys)</option>
          <option value="cobertura">Cobertura (de menys a més)</option>
          <option value="cobertura-desc">Cobertura (de més a menys)</option>
          <option value="comarca">Comarca (A–Z)</option>
          <option value="codi">Codi INE</option>
        </select>
      </label>

      <p class="recompte mono" aria-live="polite">
        {{ formataNombre(files.length) }} de
        {{ formataNombre(directori.municipis.length) }}
      </p>
    </div>

    <div class="registre" role="region" aria-label="Llistat de municipis">
      <div class="capçalera-registre mono" role="row">
        <span class="cela" role="columnheader" :aria-sort="ariaSort('codi')">
          <button
            type="button"
            class="orden"
            :class="{ actiu: esActiva('codi') }"
            :aria-label="etiquetaOrdre('codi')"
            @click="ordena('codi')"
          >
            <span>Codi</span>
            <span class="fletxa" aria-hidden="true">{{ fletxa('codi') }}</span>
          </button>
        </span>
        <span class="cela" role="columnheader" :aria-sort="ariaSort('nom')">
          <button
            type="button"
            class="orden"
            :class="{ actiu: esActiva('nom') }"
            :aria-label="etiquetaOrdre('nom')"
            @click="ordena('nom')"
          >
            <span>Municipi</span>
            <span class="fletxa" aria-hidden="true">{{ fletxa('nom') }}</span>
          </button>
        </span>
        <span class="cela" role="columnheader" :aria-sort="ariaSort('comarca')">
          <button
            type="button"
            class="orden"
            :class="{ actiu: esActiva('comarca') }"
            :aria-label="etiquetaOrdre('comarca')"
            @click="ordena('comarca')"
          >
            <span>Comarca</span>
            <span class="fletxa" aria-hidden="true">{{ fletxa('comarca') }}</span>
          </button>
        </span>
        <span class="cela dreta" role="columnheader" :aria-sort="ariaSort('poblacio')">
          <button
            type="button"
            class="orden"
            :class="{ actiu: esActiva('poblacio') }"
            :aria-label="etiquetaOrdre('poblacio')"
            @click="ordena('poblacio')"
          >
            <span>Població</span>
            <span class="fletxa" aria-hidden="true">{{ fletxa('poblacio') }}</span>
          </button>
        </span>
        <span class="cela dreta" role="columnheader" :aria-sort="ariaSort('documents')">
          <button
            type="button"
            class="orden"
            :class="{ actiu: esActiva('documents') }"
            :aria-label="etiquetaOrdre('documents')"
            @click="ordena('documents')"
          >
            <span>Documents</span>
            <span class="fletxa" aria-hidden="true">{{ fletxa('documents') }}</span>
          </button>
        </span>
        <span class="cela dreta" role="columnheader" :aria-sort="ariaSort('cobertura')">
          <button
            type="button"
            class="orden"
            :class="{ actiu: esActiva('cobertura') }"
            :aria-label="etiquetaOrdre('cobertura')"
            @click="ordena('cobertura')"
          >
            <span>Cobertura</span>
            <span class="fletxa" aria-hidden="true">{{ fletxa('cobertura') }}</span>
          </button>
        </span>
      </div>

      <ol class="llistat">
        <li v-for="municipi in files" :key="municipi.ine">
          <RouterLink class="fila" :to="`/municipi/${municipi.ine}`">
            <span class="codi mono">{{ municipi.ine }}</span>
            <span class="nom">
              {{ municipi.nom }}
              <span
                v-if="municipi.nivell"
                class="badge mono"
                :class="municipi.nivell.clau"
                :title="`${municipi.nivell.descripcio} Cobertura: ${municipi.nivell.cobertura}%. ${formataNombre(municipi.resum.documents)} documents.`"
              >
                {{ municipi.nivell.nom }}
              </span>
            </span>
            <span class="comarca">{{ municipi.comarca }}</span>
            <span class="poblacio mono">{{ formataNombre(municipi.poblacio) }}</span>
            <span class="documents mono">{{ formataNombre(municipi.documents) }}</span>
            <span class="cobertura mono">{{ percentatge(municipi.cobertura) }}</span>
          </RouterLink>
        </li>
      </ol>

      <div v-if="files.length === 0" class="buit">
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

.barres.tipus .barra-fila {
  grid-template-columns: 1.5rem minmax(0, 18rem) minmax(0, 1fr) 5rem;
}

/* Els noms dels tipus són llargs («Ordenances reguladores i reglaments»): en
   una columna estreta, millor dues línies que un títol tallat. */
.barres.dominant .barra-fila {
  grid-template-columns: 1.5rem minmax(0, 11rem) minmax(0, 1fr) 4.5rem;
}

.barres.dominant .barra-nom {
  white-space: normal;
  line-height: 1.25;
}

.barres li .barra-secundari {
  display: block;
  margin: 0.1rem 0 0 2.6rem;
  font-size: 0.68rem;
  color: var(--ink-faint);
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

/* Quatre xifres grans: el planejament és igual a tots els municipis i el que
   val la pena ensenyar és l'abast, no el rànquing. */
.xifres {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
  gap: 1px;
  list-style: none;
  margin: 1rem 0 0;
  padding: 0;
  background: var(--rule);
  border: 1px solid var(--rule);
}

.xifres li {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.9rem 1rem;
  background: var(--paper);
}

.xifra {
  font-size: 1.6rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.01em;
}

.xifra-nom {
  font-size: 0.74rem;
  color: var(--ink-faint);
  line-height: 1.35;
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

/* L'ordre també es pot triar des d'aquí quan la capçalera de columnes no hi
   cap (pantalla estreta). */
.ordena-camp {
  display: none;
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
  grid-template-columns: 5.5rem minmax(0, 1fr) 10.5rem 6.5rem 5.5rem 5rem;
  align-items: baseline;
  gap: 0.9rem;
}

.capçalera-registre {
  padding: 0.6rem 0.5rem;
  font-size: 0.7rem;
  color: var(--ink-faint);
  border-bottom: var(--vora);
}

/* Cada encapçalament és un botó: el primer clic ordena i el segon inverteix.
   És un botó de veritat, així que Enter i Espai ja funcionen. */
.cela {
  display: flex;
  align-items: baseline;
  min-width: 0;
}

.cela.dreta {
  justify-content: flex-end;
  text-align: right;
}

.orden {
  display: inline-flex;
  align-items: baseline;
  gap: 0.3rem;
  min-width: 0;
  margin: 0;
  padding: 0.1rem 0;
  font: inherit;
  letter-spacing: inherit;
  text-align: inherit;
  color: inherit;
  background: none;
  border: 0;
  border-bottom: 1px solid transparent;
  cursor: pointer;
}

.orden:hover {
  color: var(--ink);
  border-bottom-color: var(--ink-faint);
}

.orden:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 2px;
}

.orden.actiu {
  color: var(--ink);
  font-weight: 700;
  border-bottom-color: var(--groc);
}

.fletxa {
  font-size: 0.62rem;
  line-height: 1;
  color: var(--ink-faint);
}

.orden:hover .fletxa {
  color: var(--ink);
}

.orden.actiu .fletxa {
  color: var(--vermell);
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

.documents,
.cobertura {
  text-align: right;
  font-size: 0.78rem;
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

/* Les sis columnes hi caben, però justes: s'estrenyen abans de plegar-se. */
@media (max-width: 900px) {
  .capçalera-registre,
  .fila {
    grid-template-columns: 4.75rem minmax(0, 1fr) 8rem 5.75rem 4.75rem 4.25rem;
    gap: 0.7rem;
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

  /* Encara més estret: el codi INE cedeix l'espai al nom. */
  .capçalera-registre > .cela:first-child,
  .fila > .codi {
    display: none;
  }

  .capçalera-registre,
  .fila {
    grid-template-columns: minmax(0, 1fr) 7rem 5.5rem 5rem 4.5rem;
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
    grid-template-columns: 4.25rem minmax(0, 1fr) 4.75rem;
    gap: 0.25rem 0.75rem;
    padding: 0.7rem 0.25rem;
  }

  /* El codi torna a la fila: aquí el nom ocupa dues columnes i dues línies. */
  .fila > .codi {
    display: block;
    grid-area: 1 / 1;
  }

  .nom {
    grid-area: 1 / 2 / 2 / 4;
  }

  .comarca {
    grid-area: 2 / 2;
    font-size: 0.8rem;
  }

  .poblacio {
    display: block;
    grid-area: 2 / 3;
    font-size: 0.78rem;
  }

  /* La cobertura ja la diu la insígnia del nom, i els documents no hi caben. */
  .documents,
  .cobertura {
    display: none;
  }

  .ordena-camp {
    display: flex;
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
