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
      'Mètriques i estat del corpus',
      'Cercador dins del text dels documents',
      'Documentació recent i ordenances vigents',
      'Text pla per a agents: llms.txt, catàlegs i feeds Atom',
    ],
  },
  {
    clau: 'compte',
    nom: 'Compte',
    resum: 'Per seguir el teu municipi.',
    destacat: true,
    punts: [
      'Tot el de l’accés públic',
      'Finestra més àmplia de documents',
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
    <header class="cap-pagina cap-plans">
      <p class="eyebrow">Accés</p>
      <h1 class="titular">Accés a MunicipIA</h1>
      <p class="entradeta">
        MunicipIA té una capa pública de consulta i un model de compte per a qui
        hi treballa cada dia. El directori, les xifres i la cerca són la porta
        d’entrada; els nivells amb compte hi afegeixen seguiment, historial i
        eines d’exportació.
      </p>
    </header>

    <section class="plans" aria-labelledby="plans-titol">
      <h2 id="plans-titol" class="sr-only">Tipus d’accés</h2>
      <div class="plans-graella">
        <article
          v-for="pla in plans"
          :key="pla.clau"
          class="targeta pla"
          :class="{ destacat: pla.destacat }"
        >
          <header class="pla-cap">
            <h3 class="pla-nom">{{ pla.nom }}</h3>
            <p class="pla-resum">{{ pla.resum }}</p>
          </header>
          <ul class="pla-punts">
            <li v-for="punt in pla.punts" :key="punt">{{ punt }}</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="bloc-plans" aria-labelledby="model-titol">
      <div class="cap-seccio">
        <h2 id="model-titol" class="subtitular">Com funciona</h2>
        <p class="nota-dades">
          La consulta bàsica ha de ser directa: qui vol saber com està el seu
          ajuntament hi ha de poder arribar sense passar per cap porta. El seguiment i les
          eines de treball són el que justifica un compte.
        </p>
      </div>
      <div class="principis">
        <div class="targeta principi">
          <h3>Les xifres són la porta d’entrada</h3>
          <p>
            Cobertura, frescor, lectura, plens i planejament són públics i
            expliquen la veritat del corpus sense demanar res a canvi.
          </p>
        </div>
        <div class="targeta principi">
          <h3>Una finestra recent, a mà</h3>
          <p>
            La documentació recent es pot llegir i cercar des de la capa
            pública. El compte amplia la finestra i dona accés a l’històric
            complet.
          </p>
        </div>
        <div class="targeta principi">
          <h3>La font oficial mana</h3>
          <p>
            Cada document enllaça el PDF original de l’ajuntament o de la
            Generalitat, que continua sent públic al seu portal.
          </p>
        </div>
        <div class="targeta principi">
          <h3>El text pla, per als agents</h3>
          <p>
            Els catàlegs, el markdown i els feeds Atom mantenen el mateix format
            i la llicència CC BY 4.0.
          </p>
        </div>
      </div>
    </section>

    <section class="bloc-plans" aria-labelledby="contacte-titol">
      <div class="cap-seccio">
        <h2 id="contacte-titol" class="subtitular">Parlem-ne</h2>
        <p class="nota-dades">
          Per a dubtes sobre l’accés, col·laboracions o un acord per a la teva
          entitat, escriu-nos i ho mirem.
        </p>
      </div>
      <p class="accions-plans">
        <Correu compte="general" text="Escriu-nos un correu" class="boto-groc" />
        <RouterLink class="boto-pla" to="/dades">Veure l’estat del corpus</RouterLink>
        <RouterLink class="boto-pla" to="/agents">Per a agents d’IA</RouterLink>
      </p>
    </section>
  </div>
</template>

<style scoped>
.cap-plans .titular {
  max-width: 20ch;
}

.plans {
  padding: var(--e-6) 0 0;
}

.plans-graella {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--e-4);
}

.pla {
  display: flex;
  flex-direction: column;
  gap: var(--e-4);
  padding: var(--e-5) var(--e-4);
  position: relative;
}

.pla.destacat {
  border-color: var(--ink);
  box-shadow: var(--ombra-2);
}

.pla.destacat::before {
  content: "";
  position: absolute;
  inset: 0 0 auto 0;
  height: 5px;
  border-radius: var(--r-l) var(--r-l) 0 0;
  background: var(--groc);
}

.pla-cap {
  display: flex;
  flex-direction: column;
  gap: var(--e-2);
}

.pla-nom {
  font-size: var(--t-xl);
  letter-spacing: -0.03em;
}

.pla-resum {
  font-size: var(--t-s);
  color: var(--ink-soft);
}

.pla-punts {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: var(--e-3);
  font-size: var(--t-s);
  color: var(--ink-soft);
}

.pla-punts li {
  padding-left: 1.15rem;
  position: relative;
  line-height: 1.55;
}

.pla-punts li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.5em;
  width: 0.45rem;
  height: 0.45rem;
  border-radius: var(--r-p);
  background: var(--groc);
  box-shadow: inset 0 0 0 1px var(--ink);
}

.bloc-plans {
  padding: var(--e-7) 0 0;
}

.principis {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
  gap: var(--e-4);
}

.principi {
  padding: var(--e-5) var(--e-4);
}

.principi h3 {
  font-size: var(--t-l);
  margin-bottom: var(--e-3);
}

.principi p {
  font-size: var(--t-s);
  line-height: 1.6;
  color: var(--ink-soft);
}

.accions-plans {
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-3);
  margin: 0;
}

@media (max-width: 1024px) {
  .plans-graella {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .plans-graella {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
