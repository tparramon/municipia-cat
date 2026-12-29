<script setup>
import { RouterLink } from 'vue-router'
import Correu from '@/components/Correu.vue'

// El model d'accés, explicat sense terminis ni preus: la capa pública de
// consulta i els nivells amb compte que la completen quan hi hagi usuaris.
const plans = [
  {
    clau: 'public',
    nom: 'Públic',
    resum: 'Per a qualsevol persona.',
    punts: [
      'Directori dels 947 municipis de Catalunya',
      'Xifres i estat de les dades',
      'Cercador dins del text dels documents',
      'Documentació recent i ordenances vigents',
      'Text pla per a agents: llms.txt, catàlegs i canals Atom',
    ],
  },
  {
    clau: 'compte',
    nom: 'Compte',
    resum: 'Per seguir el teu municipi.',
    destacat: true,
    punts: [
      'Tot el que inclou l’accés públic',
      'Període més ampli de documents',
      'Municipis i seccions desades',
      'Alertes quan un ajuntament publica alguna cosa nova',
      'Historial de cerques',
    ],
  },
  {
    clau: 'professional',
    nom: 'Professional',
    resum: 'Per a empreses i professionals.',
    punts: [
      'Històric complet de documents',
      'Exportacions en CSV, JSON i markdown',
      'Comparatives entre municipis i sectors',
      'Cerca avançada i API amb clau',
      'Suport prioritari',
    ],
  },
  {
    clau: 'entitats',
    nom: 'Entitats',
    resum: 'Per a ajuntaments, mitjans i recerca.',
    punts: [
      'Accés complet per a tot l’equip',
      'Exportacions de dades en bloc',
      'Integracions i actualitzacions a mida',
      'Condicions i acord de servei',
    ],
  },
]
</script>

<template>
  <div class="marc">
    <header class="cap-pagina">
      <h1 class="titular">Accés a MunicipIA</h1>
      <p class="entradeta">
        MunicipIA té un accés públic de consulta i comptes per a qui hi treballa
        cada dia. El directori, les xifres i la cerca són públics; els comptes hi
        afegeixen seguiment, historial i eines d’exportació.
      </p>
    </header>

    <section aria-labelledby="plans-titol">
      <h2 id="plans-titol" class="sr-only">Tipus d’accés</h2>
      <ul class="plans panell">
        <li v-for="pla in plans" :key="pla.clau" :class="{ destacat: pla.destacat }">
          <h3 class="subtitular">{{ pla.nom }}</h3>
          <p class="nota">{{ pla.resum }}</p>
          <ul class="punts">
            <li v-for="punt in pla.punts" :key="punt">{{ punt }}</li>
          </ul>
        </li>
      </ul>
    </section>

    <section class="bloc" aria-labelledby="model-titol">
      <div class="bloc-cap">
        <h2 id="model-titol" class="subtitular">Com funciona</h2>
        <p class="nota">
          La consulta bàsica ha de ser senzilla: qui vol saber com està el seu
          ajuntament hi ha de poder arribar directament. El seguiment i les eines
          de treball justifiquen tenir un compte.
        </p>
      </div>
      <dl class="principis">
        <div>
          <dt>Les xifres són públiques</dt>
          <dd>
            Cobertura, actualització, lectura, plens i planejament mostren l’estat
            real de les dades sense demanar res a canvi.
          </dd>
        </div>
        <div>
          <dt>Els documents recents, a mà</dt>
          <dd>
            La documentació recent es pot llegir i cercar des de l’accés públic.
            El compte amplia el període i dona accés a l’històric complet.
          </dd>
        </div>
        <div>
          <dt>La font oficial preval</dt>
          <dd>
            Cada document enllaça amb el PDF original de l’ajuntament o de la
            Generalitat, que continua sent públic al seu portal.
          </dd>
        </div>
        <div>
          <dt>El text pla, per als agents</dt>
          <dd>
            Els catàlegs, el markdown i els canals Atom mantenen el mateix format
            i la llicència CC BY 4.0.
          </dd>
        </div>
      </dl>
    </section>

    <section class="bloc" aria-labelledby="contacte-titol">
      <div class="bloc-cap">
        <h2 id="contacte-titol" class="subtitular">Parlem-ne</h2>
        <p class="nota">
          Per a dubtes sobre l’accés, col·laboracions o un acord per a la teva
          entitat, escriu-nos i en parlem.
        </p>
      </div>
      <p class="accions">
        <Correu compte="general" text="Escriu-nos un correu" class="boto fort" />
        <RouterLink class="boto" to="/dades">Consulta l’estat de les dades</RouterLink>
        <RouterLink class="boto" to="/agents">Consulta l’accés per a agents d’IA</RouterLink>
      </p>
    </section>
  </div>
</template>

<style scoped>
/* Un sol panell partit en quatre: es comparen de costat. */
.plans {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  padding: 0;
  overflow: hidden;
  list-style: none;
  background: var(--rule);
}

.plans > li {
  padding: var(--e-5) var(--e-5) var(--e-6);
  background: var(--paper-alt);
}

.plans > li.destacat {
  background: var(--tria);
  box-shadow: inset 0 4px 0 var(--groc);
}

.punts {
  margin-top: var(--e-4);
  padding: 0;
  list-style: none;
  font-size: var(--t-s);
}

.punts li {
  padding: var(--e-2) 0;
  border-top: var(--vora);
}

.principis {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 var(--e-8);
}

.principis > div {
  padding: var(--e-4) 0;
  border-top: var(--vora);
}

.principis dt {
  font-weight: 600;
}

.principis dd {
  max-width: var(--mesura);
  margin-top: var(--e-1);
  font-size: var(--t-s);
  color: var(--ink-soft);
}

@media (max-width: 1024px) {
  .plans {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .plans,
  .principis {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
