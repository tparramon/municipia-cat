<script setup>
import { RouterLink } from 'vue-router'
import Correu from '@/components/Correu.vue'

// Els plans descriuen el model d'accés que es posarà en marxa quan hi hagi
// comptes. Avui no hi ha cap límit ni cap registre: això es diu a dalt de tot
// perquè ningú no es pensi que ha de pagar per veure el que ja és obert.
const plans = [
  {
    clau: 'obert',
    nom: 'Obert',
    preu: '0 €',
    resum: 'Per a tothom, sense compte.',
    estat: 'Disponible ara',
    actiu: true,
    punts: [
      'Directori dels 947 municipis de Catalunya',
      'Mètriques i estadístiques del corpus',
      'Cercador dins del text de tots els documents',
      'Documents dels últims 6 mesos',
      'Ordenances fiscals i planejament vigent',
      'Text pla per a agents: llms.txt, catàlegs i feeds Atom',
    ],
  },
  {
    clau: 'compte',
    nom: 'Compte gratuït',
    preu: '0 €',
    resum: 'Per seguir el teu municipi.',
    estat: 'Properament',
    destacat: true,
    punts: [
      'Tot el de l’accés obert',
      'Històric de documents dels últims 12 mesos',
      'Guardar municipis i seccions favorites',
      'Alertes quan un ajuntament publica alguna cosa nova',
      'Historial de cerques',
    ],
  },
  {
    clau: 'pro',
    nom: 'Pro',
    preu: 'De pagament',
    resum: 'Per a empreses i professionals.',
    estat: 'Properament',
    punts: [
      'Històric complet de documents des del 2019',
      'Exportacions en CSV, JSON i markdown',
      'Comparatives entre municipis i sectors',
      'Cerca avançada i API amb clau',
      'Suport prioritari',
    ],
  },
  {
    clau: 'entitats',
    nom: 'Entitats i mitjans',
    preu: 'A mida',
    resum: 'Ajuntaments, mitjans i recerca.',
    estat: 'Properament',
    punts: [
      'Accés complet per a tot l’equip',
      'Descàrrega de dades en bloc',
      'Actualitzacions i integracions a mida',
      'Facturació i acord de servei',
    ],
  },
]
</script>

<template>
  <div class="marc">
    <section class="cap-plans">
      <p class="eyebrow">Plans i accés</p>
      <h1 class="titular">Avui tot és obert. Els comptes arribaran aviat.</h1>
      <p class="entradeta">
        MunicipIA encara no té registre ni límits: tot el que hi ha a la web es
        pot llegir, cercar i descarregar. Aquesta pàgina explica el model
        d’accés que es posarà en marxa per sostenir el projecte.
      </p>
      <p class="avis-plans">
        <strong>Què funciona ara mateix:</strong> cap límit, cap compte i cap
        pagament. Els plans de sota són el disseny previst, no una condició
        actual.
      </p>
    </section>

    <section class="plans" aria-labelledby="plans-titol">
      <h2 id="plans-titol" class="sr-only">Plans</h2>
      <div class="plans-graella">
        <article
          v-for="pla in plans"
          :key="pla.clau"
          class="targeta pla"
          :class="{ destacat: pla.destacat }"
        >
          <header class="pla-cap">
            <span class="pla-estat" :class="{ actiu: pla.actiu }">{{ pla.estat }}</span>
            <h3 class="pla-nom">{{ pla.nom }}</h3>
            <p class="pla-preu">{{ pla.preu }}</p>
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
        <h2 id="model-titol" class="subtitular">Per què aquest model</h2>
        <p class="nota-dades">
          La documentació recent i les mètriques són la porta d’entrada: qui vol
          saber com està el seu ajuntament hi ha de poder arribar sense
          registrar-se. L’històric complet i les eines de treball són el que
          sosté el projecte amb els comptes de pagament.
        </p>
      </div>
      <div class="principis">
        <div class="targeta principi">
          <h3>Les mètriques sempre són obertes</h3>
          <p>
            Cobertura, frescor, lectura, plens i planejament són el ganxo del
            projecte: no es tanquen mai darrere d’un compte.
          </p>
        </div>
        <div class="targeta principi">
          <h3>Els documents recents, també</h3>
          <p>
            Els últims 6 mesos es poden llegir i cercar sense compte. L’accés
            amb compte amplia la finestra a 12 mesos i el pla Pro a tot
            l’històric.
          </p>
        </div>
        <div class="targeta principi">
          <h3>La font oficial mana</h3>
          <p>
            Cada document enllaça el PDF original de l’ajuntament o de la
            Generalitat, que continua sent gratuït i públic al seu portal.
          </p>
        </div>
        <div class="targeta principi">
          <h3>Els agents d’IA hi continuaran entrant</h3>
          <p>
            El text pla, els catàlegs i els feeds Atom es mantenen oberts per a
            cercadors i models, amb la mateixa llicència CC-BY 4.0.
          </p>
        </div>
      </div>
    </section>

    <section class="bloc-plans" aria-labelledby="avis-titol">
      <div class="cap-seccio">
        <h2 id="avis-titol" class="subtitular">Vols que t’avisem?</h2>
        <p class="nota-dades">
          Encara no hi ha comptes ni llista d’espera automàtica. Si vols que et
          diguem quan s’obrin, escriu-nos i ho apuntem.
        </p>
      </div>
      <p class="accions-plans">
        <Correu compte="general" text="Escriu-nos un correu" class="boto-groc" />
        <RouterLink class="boto-pla" to="/dades">Veure les dades obertes</RouterLink>
        <RouterLink class="boto-pla" to="/agents">Per a agents d’IA</RouterLink>
      </p>
    </section>
  </div>
</template>

<style scoped>
.cap-plans {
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

.cap-plans .titular {
  max-width: 22ch;
}

.avis-plans {
  margin: var(--e-5) 0 0;
  padding: var(--e-3) var(--e-4);
  max-width: var(--mesura);
  background: var(--paper-alt);
  border: var(--vora);
  border-left: 4px solid var(--groc);
  border-radius: var(--r-s);
  font-size: var(--t-s);
  color: var(--ink-soft);
}

.plans {
  padding: var(--e-7) 0 0;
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
  padding: var(--e-5);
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
  height: 6px;
  border-radius: var(--r-l) var(--r-l) 0 0;
  background: var(--groc);
}

.pla-cap {
  display: flex;
  flex-direction: column;
  gap: var(--e-1);
}

.pla-estat {
  font-size: var(--t-2xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--ink-faint);
}

.pla-estat.actiu {
  color: var(--negre);
  background: var(--groc);
  border-radius: var(--r-p);
  padding: 0.1rem 0.5rem;
  align-self: flex-start;
}

.pla-nom {
  font-size: var(--t-l);
  margin-top: var(--e-1);
}

.pla-preu {
  font-size: var(--t-xl);
  font-weight: 800;
  letter-spacing: -0.02em;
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
  gap: var(--e-2);
  font-size: var(--t-s);
  color: var(--ink-soft);
}

.pla-punts li {
  padding-left: 1.1rem;
  position: relative;
  line-height: 1.45;
}

.pla-punts li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.45em;
  width: 0.45rem;
  height: 0.45rem;
  border-radius: var(--r-p);
  background: var(--groc);
  box-shadow: inset 0 0 0 1px var(--ink);
}

.bloc-plans {
  padding: var(--e-6) 0 0;
}

.principis {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: var(--e-4);
}

.principi {
  padding: var(--e-5);
}

.principi h3 {
  font-size: var(--t-m);
  margin-bottom: var(--e-2);
}

.principi p {
  font-size: var(--t-s);
  line-height: 1.5;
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
