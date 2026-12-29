<script setup>
import { computed, onMounted, ref } from 'vue'
import { carregaXifres } from '@/lib/estadistiques.js'
import { formataNombre } from '@/lib/dades.js'
import Xifres from '@/components/Xifres.vue'

const dades = ref(null)

onMounted(async () => {
  dades.value = await carregaXifres()
})

const xifres = computed(() => {
  const d = dades.value
  if (!d) return []
  return [
    { valor: formataNombre(d.totals.documents), etiqueta: 'documents dels ajuntaments' },
    { valor: formataNombre(d.totals.pagines), etiqueta: 'pàgines llegides' },
    {
      valor: formataNombre(d.rpuc.documents),
      etiqueta: 'documents de planejament',
      nota: `Registre de Planejament Urbanístic, ${formataNombre(d.rpuc.amb_text)} amb text`,
    },
    { valor: formataNombre(d.ingerits), etiqueta: 'municipis revisats' },
  ]
})

// Les adreces d'accés, agrupades pel que es vol fer. Les que porten un
// paràmetre entre claus no són enllaços: només se n'explica la forma.
const grups = [
  {
    titol: 'Per començar',
    adreces: [
      { url: '/llms.txt', text: 'Guia general per a un model de llenguatge.' },
      {
        url: '/.well-known/municipia.json',
        text: 'Adreces d’accés, formats, llicència i com citar-ho.',
      },
      {
        url: '/text/index.json',
        text: 'Llista de municipis, amb el codi INE, la comarca i l’enllaç al resum.',
      },
    ],
  },
  {
    titol: 'D’un municipi',
    adreces: [
      {
        url: '/text/{ine}/llms.txt',
        exemple: '/text/08298/llms.txt',
        text: 'Resum: portal, nombre de documents i els més recents.',
      },
      {
        url: '/text/{ine}/index.json',
        exemple: '/text/08298/index.json',
        text: 'Catàleg de documents, amb l’adreça oficial de cadascun.',
      },
      {
        url: '/text/{ine}/{id}.md',
        text: 'El text d’un document en markdown, amb la procedència a la capçalera.',
      },
      {
        url: '/municipi/{ine}.md',
        exemple: '/municipi/08298.md',
        text: 'La fitxa del municipi en markdown.',
      },
    ],
  },
  {
    titol: 'Novetats i cerca',
    adreces: [
      {
        url: '/dades/{municipi}/novetats.xml',
        exemple: '/dades/vic/novetats.xml',
        text: 'Canal Atom amb les novetats del municipi. N’hi ha un per comarca.',
      },
      {
        url: '/text/tothom/index.json',
        text: 'Dades de la cerca a tots els municipis.',
      },
      { url: '/robots.txt', text: 'Quins rastrejadors hi poden accedir.' },
    ],
  },
]

const preguntes = [
  'Quines ordenances fiscals falten al meu municipi respecte dels altres de la comarca?',
  'A quants plens ha assistit aquesta regidora durant el mandat?',
  'Quin dia es va parlar del pla d’igualtat al ple, i què es va votar?',
  'Quins municipis de menys de 5.000 habitants han aprovat una taxa de residus per generació?',
]
</script>

<template>
  <div class="marc">
    <header class="cap-pagina">
      <h1 class="titular">Els documents dels ajuntaments, en text pla per a la IA</h1>
      <p class="entradeta">
        El que publiquen els 947 ajuntaments de Catalunya, en fitxers de text i
        amb la font oficial al costat de cada document.
      </p>
    </header>

    <Xifres v-if="dades" :items="xifres" />

    <section class="bloc" aria-labelledby="adreces-titol">
      <div class="bloc-cap">
        <h2 id="adreces-titol" class="subtitular">Adreces d’accés</h2>
        <p class="nota">
          Els documents se serveixen en markdown, els resums en text pla i els
          catàlegs en JSON. Es poden demanar des de qualsevol origen (CORS).
        </p>
      </div>
      <div class="panell taula-marc">
        <table class="adreces">
          <caption class="sr-only">Adreces d’accés als documents i a les dades</caption>
          <tbody v-for="grup in grups" :key="grup.titol">
            <tr>
              <th colspan="2" scope="rowgroup">{{ grup.titol }}</th>
            </tr>
            <tr v-for="a in grup.adreces" :key="a.url">
              <td>
                <a v-if="!a.url.includes('{')" :href="a.url" class="codi">{{ a.url }}</a>
                <code v-else class="codi">{{ a.url }}</code>
              </td>
              <td>
                {{ a.text }}
                <a v-if="a.exemple" :href="a.exemple">Exemple de Vic</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <div class="parella">
      <section class="bloc" aria-labelledby="citar-titol">
        <div class="bloc-cap">
          <h2 id="citar-titol" class="subtitular">Com citar-ho</h2>
          <p class="nota">
            Cita MunicipIA i, sempre que puguis, la font oficial del document.
          </p>
        </div>
        <p class="panell amb-aire">
          MunicipIA (municipia.cat), «Nom del municipi»,
          https://municipia.cat/municipi/08298, CC BY 4.0.
        </p>
        <p class="nota peu-bloc">
          Les metadades i el text extret tenen llicència CC BY 4.0. Els documents
          originals són dels ajuntaments i de la Generalitat, i cada entrada del
          catàleg enllaça amb la font oficial.
        </p>
      </section>

      <section class="bloc" aria-labelledby="rastrejadors-titol">
        <div class="bloc-cap">
          <h2 id="rastrejadors-titol" class="subtitular">Qui hi pot accedir</h2>
          <p class="nota">
            Ho diu el fitxer <a href="/robots.txt">robots.txt</a>.
          </p>
        </div>
        <dl class="panell acces">
          <div>
            <dt>Hi tenen accés</dt>
            <dd>
              Els cercadors i els assistents d’IA que citen la font:
              OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User,
              PerplexityBot, DuckAssistBot.
            </dd>
          </div>
          <div>
            <dt>No hi tenen accés</dt>
            <dd>
              Els rastrejadors que només entrenen models: GPTBot, ClaudeBot,
              Google-Extended, CCBot, Bytespider i similars.
            </dd>
          </div>
        </dl>
      </section>
    </div>

    <section class="bloc" aria-labelledby="preguntes-titol">
      <div class="bloc-cap">
        <h2 id="preguntes-titol" class="subtitular">Què s’hi podrà preguntar</h2>
        <p class="nota">
          Més endavant, un model de llenguatge respondrà preguntes com aquestes i
          citarà la font a cada resposta.
        </p>
      </div>
      <ul class="preguntes">
        <li v-for="pregunta in preguntes" :key="pregunta">{{ pregunta }}</li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.adreces {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--t-s);
}

.adreces :is(th, td) {
  padding: var(--e-3) var(--e-5);
  text-align: left;
  vertical-align: baseline;
  border-top: var(--vora);
}

.adreces tbody:first-of-type tr:first-child th {
  border-top: 0;
}

.adreces th {
  padding-top: var(--e-5);
  font-size: var(--t-m);
}

.adreces td:first-child {
  width: 24rem;
}

.adreces td:last-child {
  color: var(--ink-soft);
}

.parella {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 var(--e-8);
}

.acces > div {
  padding: var(--e-4) var(--e-5);
}

.acces > div + div {
  border-top: var(--vora);
}

.acces dt {
  font-weight: 600;
}

.acces dd {
  margin-top: var(--e-1);
  font-size: var(--t-s);
  color: var(--ink-soft);
}

.preguntes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 var(--e-8);
  padding: 0;
  list-style: none;
}

.preguntes li {
  padding: var(--e-4) 0;
  font-size: var(--t-l);
  line-height: 1.4;
  text-wrap: pretty;
  border-top: var(--vora);
}

@media (max-width: 800px) {
  .parella,
  .preguntes {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* Al mòbil, l'adreça a sobre i l'explicació a sota. */
@media (max-width: 640px) {
  .adreces :is(tbody, tr, th, td) {
    display: block;
    width: auto;
  }

  .adreces :is(th, td) {
    padding-inline: var(--e-4);
  }

  .adreces td:first-child {
    width: auto;
    padding-bottom: 0;
  }

  .adreces td:last-child {
    padding-top: var(--e-1);
    border-top: 0;
  }
}
</style>
