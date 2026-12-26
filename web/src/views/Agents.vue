<script setup>
import { computed, onMounted, ref } from 'vue'
import directori from '@dades/municipis.json'
import { carregaXifres } from '@/lib/estadistiques.js'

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
        MunicipIA recull el que publiquen els 947 ajuntaments de Catalunya i ho
        deixa en text pla, amb la font oficial al costat de cada document. Així
        una persona, un cercador o un model de llenguatge el pot llegir sense
        navegar per cap portal. Hi ha també el planejament urbanístic, que ve del
        Registre de Planejament Urbanístic de la Generalitat i és igual als 947
        municipis.
      </p>
    </section>

    <section class="bloc">
      <h2 class="subtitular">Text pla, sense autenticació</h2>
      <p class="text">
        El corpus es publica com a fitxers de text, sense autenticació i sense
        JavaScript. És la porta per a qualsevol agent d’IA, cercador o consulta a
        mà.
      </p>
      <ul class="enllacos">
        <li>
          <a href="/llms.txt" class="mono">/llms.txt</a> — mapa general del corpus
          per a un model de llenguatge.
        </li>
        <li>
          <a href="/.well-known/municipia.json" class="mono">/.well-known/municipia.json</a>
          — tots els endpoints, formats, llicència i com citar.
        </li>
        <li>
          <a href="/text/index.json" class="mono">/text/index.json</a> — municipis
          disponibles, amb INE, comarca i enllaç al resum.
        </li>
        <li>
          <code class="mono">/text/&lt;ine&gt;/llms.txt</code> — resum del
          municipi per a un model: portal, compte de documents i els més recents.
        </li>
        <li>
          <code class="mono">/text/&lt;ine&gt;/index.json</code> — catàleg del
          municipi, amb la URL oficial de cada document.
        </li>
        <li>
          <code class="mono">/text/&lt;ine&gt;/&lt;id&gt;.md</code> — el text, en
          markdown amb frontmatter de procedència.
        </li>
        <li>
          <code class="mono">/municipi/&lt;ine&gt;.md</code> — la fitxa del
          municipi en markdown.
        </li>
        <li>
          <code class="mono">/dades/&lt;slug&gt;/novetats.xml</code> — feed Atom
          de novetats del municipi (i un per comarca).
        </li>
        <li>
          <code class="mono">/text/tothom/index.json</code> — índex de la cerca
          global.
        </li>
      </ul>
    </section>

    <section class="bloc">
      <h2 class="subtitular">Rastrejadors i models</h2>
      <p class="text">
        <a href="/robots.txt" class="mono">/robots.txt</a> obre el lloc a tots
        els cercadors i nomena un a un els rastrejadors i cercadors d’IA
        (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot,
        PerplexityBot, Google-Extended, CCBot i companyia). El corpus es publica
        amb CORS obert, sense autenticació i amb el tipus de contingut correcte:
        markdown per als documents, text pla per als resums i JSON per als
        catàlegs. La fitxa de cada municipi anuncia les seves versions
        alternatives amb <code class="mono">rel="alternate"</code> i capçaleres
        <code class="mono">Link</code>, i el JSON-LD descriu el municipi i el seu
        <code class="mono">Dataset</code>.
      </p>
    </section>

    <section class="bloc">
      <h2 class="subtitular">Com citar-ho</h2>
      <p class="text">
        Si fas servir el text en una resposta, una publicació o un informe, cita
        MunicipIA i, quan puguis, la font oficial de cada document:
      </p>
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

    <section class="bloc">
      <h2 class="subtitular">Què s’hi podrà preguntar</h2>
      <p class="text">
        Ara la prioritat és tenir gairebé tota la informació de tots els
        municipis, ben ordenada i al dia. Quan hi sigui, la segona fase hi posarà
        al damunt un model de llenguatge perquè secretaris, interventors,
        regidors i periodistes hi puguin fer preguntes com aquestes, amb la font
        citada a cada resposta:
      </p>
      <ul class="preguntes">
        <li v-for="pregunta in preguntes" :key="pregunta">{{ pregunta }}</li>
      </ul>
    </section>

    <section class="bloc">
      <h2 class="subtitular">Estat</h2>
      <div class="targeta">
        <p>
          El directori té {{ directori.meta.total_municipis }} municipis i
          {{ directori.meta.total_comarques }} comarques, amb dades de
          {{ directori.meta.organisme }}.
        </p>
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
    </section>
  </div>
</template>

<style scoped>
.presentacio {
  padding: 3.5rem 0 2.5rem;
  border-bottom: 2px solid var(--ink);
}

.bloc {
  padding: 2.5rem 0;
  border-bottom: var(--vora);
}

.bloc .subtitular {
  margin-bottom: var(--e-5);
}

.enllacos {
  list-style: none;
  margin: 1rem 0 0;
  padding: 0;
  display: grid;
  gap: 0.6rem;
  max-width: var(--mesura);
}

.enllacos li {
  color: var(--ink-soft);
}

.enllacos a {
  color: var(--ink);
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

/* Les preguntes van com a cites curtes, una per línia, amb la barra groga de
   la paleta: són exemples, no enllaços. */
.preguntes {
  list-style: none;
  margin: 1.25rem 0 0;
  padding: 0;
  display: grid;
  gap: var(--e-3);
  max-width: var(--mesura);
}

.preguntes li {
  padding-left: var(--e-4);
  border-left: 4px solid var(--groc);
  color: var(--ink);
}

.text {
  max-width: var(--mesura);
  color: var(--ink-soft);
}

.cita {
  max-width: var(--mesura);
  margin: 1.25rem 0;
  padding: var(--e-3) var(--e-4);
  border-left: 4px solid var(--groc);
  color: var(--ink);
  font-size: var(--t-s);
  line-height: 1.5;
  overflow-x: auto;
}

.targeta p {
  margin: 0 0 var(--e-3);
  max-width: var(--mesura);
}

.estat {
  font-size: 0.75rem;
  color: var(--ink-faint);
  margin: 0;
}
</style>
