<script setup>
import directori from '@dades/municipis.json'
import { estadistiques } from '@/lib/estadistiques.js'

// Les xifres surten de les estadístiques, no de sumar els municipis u a u:
// `resum.json` té una entrada per a tots els 947 (els que no tenen portal hi
// són amb zero) i comptar-ne les claus deia que els 947 estaven ingerits.
const documents = estadistiques.totals?.documents ?? 0
const pagines = estadistiques.totals?.pagines ?? 0
const ingressats = estadistiques.ingerits ?? 0
const rpuc = estadistiques.rpuc ?? null

const configuracio = JSON.stringify(
  {
    mcpServers: {
      municipia: {
        command: 'node',
        args: ['/ruta/a/municipia-cat/mcp/server.js'],
      },
    },
  },
  null,
  2
)

const eines = [
  {
    nom: 'municipia_cercar',
    descripcio:
      'Cerca municipis pel nom, la comarca, la provincia o el codi INE. Retorna una llista amb el codi i la comarca.',
  },
  {
    nom: 'municipia_municipi',
    descripcio:
      'Fitxa completa d’un municipi: població, comarca, provincia, web, correu i partit judicial.',
  },
  {
    nom: 'municipia_comarques',
    descripcio: 'Llista les comarques amb el nombre de municipis de cadascuna.',
  },
  {
    nom: 'municipia_portal',
    descripcio:
      'Arbre del portal de transparència d’un municipi: les 135 seccions amb l’estat (amb documents, només text de la pàgina o sense dades) i els enllaços a la font oficial.',
  },
  {
    nom: 'municipia_documents',
    descripcio:
      'Documents transcrits d’un municipi, amb l’estat de cadascun: text complet, dins d’un anunci, no publicat o il·legible, i el motiu. Inclou el planejament urbanístic del RPUC.',
  },
  {
    nom: 'municipia_document',
    descripcio:
      'Text pla d’un document pel seu identificador, amb la font oficial, el PDF i les pàgines. Els documents del planejament es poden demanar per finestra de pàgines.',
  },
  {
    nom: 'municipia_taula',
    descripcio:
      'Taules de dades obertes (pressupost, liquidació, plantilla, càrrecs) en files i columnes.',
  },
  {
    nom: 'municipia_cerca_documents',
    descripcio:
      'Cerca text dins dels documents transcrits d’un municipi i retorna els fragments amb el document i la pàgina.',
  },
  {
    nom: 'municipia_font',
    descripcio:
      'Metadades de la font oficial i de la llicencia, per citar l’origen de les dades.',
  },
]
</script>

<template>
  <div class="marc">
    <section class="presentacio">
      <p class="eyebrow">Servidor MCP · stdio</p>
      <h1 class="titular">Les dades dels ajuntaments, dins del teu agent</h1>
      <p class="entradeta">
        MunicipIA exposa el directori i els documents dels portals per MCP, de
        manera que un agent pot consultar-los sense navegar per cap portal: el
        text pla de cada document, amb la font oficial al costat. Hi ha també el
        planejament urbanístic, que ve del Registre de Planejament Urbanístic de
        la Generalitat i és igual als 947 municipis.
      </p>
    </section>

    <section class="bloc">
      <h2 class="subtitular">Eines disponibles</h2>
      <ul class="llista-eines">
        <li v-for="eina in eines" :key="eina.nom">
          <code class="nom-eina mono">{{ eina.nom }}</code>
          <p>{{ eina.descripcio }}</p>
        </li>
      </ul>
    </section>

    <section class="bloc">
      <h2 class="subtitular">Sense MCP: text pla</h2>
      <p class="text">
        El mateix corpus es publica com a fitxers de text, sense autenticació i
        sense JavaScript. Serveix per a un agent que no parli MCP, per a un
        cercador o per a una consulta a mà.
      </p>
      <ul class="enllacos">
        <li>
          <a href="/llms.txt" class="mono">/llms.txt</a> — mapa del corpus per a
          un agent.
        </li>
        <li>
          <a href="/text/index.json" class="mono">/text/index.json</a> — municipis
          disponibles.
        </li>
        <li>
          <code class="mono">/text/&lt;ine&gt;/index.json</code> — catàleg del
          municipi, amb la URL oficial de cada document.
        </li>
        <li>
          <code class="mono">/text/&lt;ine&gt;/&lt;id&gt;.md</code> — el text, en
          markdown amb frontmatter de procedència.
        </li>
      </ul>
    </section>

    <section class="bloc">
      <h2 class="subtitular">Com connectar-lo</h2>
      <p class="text">
        Al repositori, executa <code class="mono">npm install</code> i després
        afegeix aquest bloc a la configuració del teu client MCP. Canvia el camí
        pel lloc on tinguis el repositori.
      </p>
      <pre class="mono"><code>{{ configuracio }}</code></pre>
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

/* Cada eina, com una fitxa: el nom a l'esquerra i què fa a la dreta. Abans el
   nom anava a sobre i la descripció quedava en una columna de 62 caràcters amb
   mitja pàgina buida al costat. */
.llista-eines {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 2px solid var(--ink);
}

.llista-eines li {
  display: grid;
  grid-template-columns: minmax(0, 18rem) minmax(0, 1fr);
  gap: var(--e-2) var(--e-6);
  align-items: baseline;
  padding: var(--e-3) 0;
  border-bottom: var(--vora);
}

.nom-eina {
  font-size: var(--t-s);
  font-weight: 600;
  color: var(--ink);
}

.llista-eines p {
  margin: 0;
  color: var(--ink-soft);
  font-size: var(--t-s);
  max-width: var(--mesura);
}

@media (max-width: 900px) {
  .llista-eines li {
    grid-template-columns: minmax(0, 1fr);
  }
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

.text {
  max-width: var(--mesura);
  color: var(--ink-soft);
}

.text code {
  background: var(--paper-alt);
  border: 1px solid var(--rule);
  padding: 0.1rem 0.3rem;
  font-size: 0.85em;
}

pre {
  margin: 1.25rem 0 0;
  padding: 1.25rem;
  background: var(--paper-alt);
  border: var(--vora);
  overflow-x: auto;
  font-size: 0.78rem;
  line-height: 1.5;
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
