<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import directori from '@dades/municipis.json'
import { carregaXifres } from '@/lib/estadistiques.js'
import { formataNombre } from '@/lib/dades.js'
import Xifres from '@/components/Xifres.vue'

// Les xifres són un actiu estàtic petit (`/dades/xifres.json`, uns quants KB):
// es demana en muntar la vista, no a l'arrencar l'aplicació (issue #69).
const dades = ref(null)

onMounted(async () => {
  dades.value = await carregaXifres()
})

// Les xifres surten de les estadístiques, no de sumar els municipis u a u:
// `resum.json` té una entrada per a tots els 947 (els que no tenen portal hi
// són amb zero) i comptar-ne les claus deia que els 947 estaven ingerits.
const documents = computed(() => dades.value?.totals?.documents ?? 0)
const pagines = computed(() => dades.value?.totals?.pagines ?? 0)
const ingressats = computed(() => dades.value?.ingerits ?? 0)
const rpuc = computed(() => dades.value?.rpuc ?? null)

const xifres = computed(() => [
  { valor: formataNombre(documents.value), etiqueta: 'documents del portal' },
  { valor: formataNombre(pagines.value), etiqueta: 'pàgines transcrites' },
  {
    valor: formataNombre(ingressats.value),
    etiqueta: 'municipis ingerits',
    nota: `de ${formataNombre(directori.meta.total_municipis)}`,
  },
  {
    valor: rpuc.value ? formataNombre(rpuc.value.documents) : '—',
    etiqueta: 'documents de planejament',
    nota: rpuc.value ? `${rpuc.value.municipis} municipis · RPUC` : '',
  },
])

// Les portes d'entrada, agrupades per com comencen: el mapa, el municipi i el
// que es pot anar seguint.
const portes = [
  {
    titol: 'Comença pel mapa',
    enllacos: [
      {
        url: '/llms.txt',
        text: 'Mapa general del corpus per a un model de llenguatge.',
      },
      {
        url: '/.well-known/municipia.json',
        text: 'Tots els endpoints, formats, llicència i com citar.',
      },
      {
        url: '/text/index.json',
        text: 'Municipis disponibles, amb INE, comarca i enllaç al resum.',
      },
    ],
  },
  {
    titol: 'Dins d’un municipi',
    enllacos: [
      {
        url: '/text/<ine>/llms.txt',
        text: 'Resum del municipi: portal, compte de documents i els més recents.',
      },
      {
        url: '/text/<ine>/index.json',
        text: 'Catàleg del municipi, amb la URL oficial de cada document.',
      },
      {
        url: '/text/<ine>/<id>.md',
        text: 'El text, en markdown amb frontmatter de procedència.',
      },
      {
        url: '/municipi/<ine>.md',
        text: 'La fitxa del municipi en markdown.',
      },
    ],
  },
  {
    titol: 'Segueix les novetats',
    enllacos: [
      {
        url: '/dades/<slug>/novetats.xml',
        text: 'Feed Atom de novetats del municipi (i un per comarca).',
      },
      {
        url: '/text/tothom/index.json',
        text: 'Índex de la cerca global.',
      },
      {
        url: '/robots.txt',
        text: 'Obert a tots els cercadors, amb els rastrejadors d’IA nomenats.',
      },
    ],
  },
]

// Preguntes que el corpus ha de poder respondre quan hi hagi un model de
// llenguatge al damunt (fase 2). Avui la feina és recollir-ho tot i deixar-ho
// net; aquestes són la raó per fer-ho.
const preguntes = [
  'Quines ordenances fiscals li falten al meu municipi respecte als de la comarca?',
  'A quants plens ha assistit aquesta regidora aquest mandat?',
  'Quin dia es va parlar del pla d’igualtat al ple, i què es va votar?',
  'Quins municipis de menys de 5.000 habitants han aprovat una taxa de residus per generació?',
]
</script>

<template>
  <div class="marc">
    <section class="presentacio">
      <p class="eyebrow">Per a agents d’IA i cercadors</p>
      <h1 class="titular">Les dades dels ajuntaments, a punt per a la intel·ligència artificial</h1>
      <p class="entradeta">
        El que publiquen els 947 ajuntaments de Catalunya, en text pla i amb la
        font oficial al costat de cada document. Sense autenticació i sense
        JavaScript: un <code class="mono">fetch</code> i prou.
      </p>
      <Xifres v-if="dades" :items="xifres" />
    </section>

    <section class="bloc" aria-labelledby="portes-titol">
      <div class="cap-seccio">
        <h2 id="portes-titol" class="subtitular">Text pla, sense autenticació</h2>
        <p class="nota-dades">
          El corpus es publica com a fitxers de text. És la porta per a
          qualsevol agent d’IA, cercador o consulta a mà.
        </p>
      </div>
      <div class="portes">
        <div v-for="grup in portes" :key="grup.titol" class="targeta porta">
          <h3 class="porta-titol">{{ grup.titol }}</h3>
          <ul class="porta-llista">
            <li v-for="e in grup.enllacos" :key="e.url">
              <a
                v-if="e.url.startsWith('/') && !e.url.includes('<')"
                :href="e.url"
                class="mono porta-url"
                >{{ e.url }}</a
              >
              <code v-else class="mono porta-url">{{ e.url }}</code>
              <span class="porta-text">{{ e.text }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="bloc" aria-labelledby="rastrejadors-titol">
      <div class="cap-seccio">
        <h2 id="rastrejadors-titol" class="subtitular">Rastrejadors i models</h2>
        <p class="nota-dades">
          <a href="/robots.txt" class="mono">/robots.txt</a> obre el lloc a tots
          els cercadors i nomena un a un els rastrejadors i cercadors d’IA
          (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot,
          PerplexityBot, Google-Extended, CCBot i companyia).
        </p>
      </div>
      <p class="text">
        El corpus es publica amb CORS obert, sense autenticació i amb el tipus de
        contingut correcte: markdown per als documents, text pla per als resums i
        JSON per als catàlegs. La fitxa de cada municipi anuncia les seves
        versions alternatives amb <code class="mono">rel="alternate"</code> i
        capçaleres <code class="mono">Link</code>, i el JSON-LD descriu el
        municipi i el seu <code class="mono">Dataset</code>.
      </p>
    </section>

    <section class="bloc" aria-labelledby="citar-titol">
      <div class="cap-seccio">
        <h2 id="citar-titol" class="subtitular">Com citar-ho</h2>
        <p class="nota-dades">
          Si fas servir el text en una resposta, una publicació o un informe, cita
          MunicipIA i, quan puguis, la font oficial de cada document.
        </p>
      </div>
      <p class="cita mono">
        MunicipIA (municipia.cat), «Nom del municipi»,
        https://municipia.cat/municipi/&lt;ine&gt; · dades CC-BY 4.0.
      </p>
      <p class="text">
        La llicència de les metadades i del text extret és CC-BY 4.0; els
        documents originals són dels ajuntaments i de la Generalitat, i cada
        entrada del catàleg enllaça la seva font oficial.
      </p>
    </section>

    <section class="bloc" aria-labelledby="preguntes-titol">
      <div class="cap-seccio">
        <h2 id="preguntes-titol" class="subtitular">Què s’hi podrà preguntar</h2>
        <p class="nota-dades">
          Quan el corpus estigui complet, la segona fase hi posarà al damunt un
          model de llenguatge perquè secretaris, interventors, regidors i
          periodistes hi puguin fer preguntes com aquestes, amb la font citada a
          cada resposta.
        </p>
      </div>
      <ul class="preguntes">
        <li v-for="pregunta in preguntes" :key="pregunta">{{ pregunta }}</li>
      </ul>
    </section>

    <section class="bloc bloc-final" aria-labelledby="estat-titol">
      <div class="cap-seccio">
        <h2 id="estat-titol" class="subtitular">Estat</h2>
        <p class="nota-dades">
          El directori té {{ directori.meta.total_municipis }} municipis i
          {{ directori.meta.total_comarques }} comarques, amb dades de
          {{ directori.meta.organisme }}.
        </p>
      </div>
      <div class="targeta estat-targeta">
        <p class="mono estat">
          {{ documents.toLocaleString('ca') }} documents del portal ·
          {{ pagines.toLocaleString('ca') }} pàgines ·
          {{ ingressats.toLocaleString('ca') }} municipi{{ ingressats === 1 ? '' : 's' }}
          ingerit{{ ingressats === 1 ? '' : 's' }}
        </p>
        <p v-if="rpuc" class="mono estat">
          Planejament del RPUC: {{ rpuc.expedients.toLocaleString('ca') }} expedients ·
          {{ rpuc.documents.toLocaleString('ca') }} documents ·
          {{ rpuc.amb_text.toLocaleString('ca') }} amb text ·
          {{ rpuc.municipis }} municipis
        </p>
        <p class="mono estat">font: {{ directori.meta.id }}</p>
      </div>
      <p class="enllac-agents">
        <RouterLink class="boto-pla" to="/dades">Veure les xifres del corpus</RouterLink>
        <RouterLink class="boto-pla" to="/plans">Plans i accés</RouterLink>
      </p>
    </section>
  </div>
</template>

<style scoped>
.presentacio {
  padding: 3.5rem 0 2.5rem;
  border-bottom: 2px solid var(--ink);
  background: radial-gradient(
    46rem 24rem at 90% -10%,
    color-mix(in srgb, var(--groc) 28%, transparent),
    transparent 70%
  );
  margin: 0 calc(var(--e-5) * -1);
  padding-left: var(--e-5);
  padding-right: var(--e-5);
}

.presentacio .titular {
  max-width: 20ch;
}

.presentacio .entradeta {
  max-width: 58ch;
}

.bloc {
  padding: var(--e-6) 0;
  border-bottom: var(--vora);
}

.bloc-final {
  border-bottom: 0;
}

.portes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(19rem, 1fr));
  gap: var(--e-4);
}

.porta {
  padding: var(--e-5);
}

.porta-titol {
  font-size: var(--t-m);
  margin-bottom: var(--e-3);
}

.porta-llista {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: var(--e-3);
}

.porta-llista li {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.porta-url {
  font-size: var(--t-xs);
  color: var(--ink);
  background: color-mix(in srgb, var(--groc) 24%, var(--paper));
  border-radius: var(--r-s);
  padding: 0.1rem 0.4rem;
  align-self: flex-start;
  text-decoration: none;
  word-break: break-all;
}

a.porta-url:hover {
  background: var(--groc);
  color: var(--negre);
}

.porta-text {
  font-size: var(--t-xs);
  line-height: 1.45;
  color: var(--ink-faint);
}

/* Les preguntes van com a cites curtes, una per línia, amb la barra groga de
   la paleta: són exemples, no enllaços. */
.preguntes {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: var(--e-3);
  max-width: var(--mesura);
}

.preguntes li {
  padding: var(--e-3) var(--e-4);
  background: var(--paper-alt);
  border: var(--vora);
  border-left: 4px solid var(--groc);
  border-radius: var(--r-s);
  color: var(--ink);
  font-size: var(--t-s);
}

.text {
  max-width: var(--mesura);
  color: var(--ink-soft);
}

.cita {
  max-width: var(--mesura);
  margin: 0 0 var(--e-4);
  padding: var(--e-3) var(--e-4);
  background: var(--ink);
  color: var(--crema);
  border-radius: var(--r-m);
  font-size: var(--t-s);
  line-height: 1.5;
  overflow-x: auto;
}

.estat-targeta p {
  margin: 0 0 var(--e-2);
}

.estat-targeta p:last-child {
  margin-bottom: 0;
}

.estat {
  font-size: var(--t-xs);
  color: var(--ink-soft);
}

.enllac-agents {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-3);
  margin: var(--e-4) 0 0;
}
</style>
