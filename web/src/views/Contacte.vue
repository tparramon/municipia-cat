<script setup>
import { RouterLink } from 'vue-router'
import Correu from '@/components/Correu.vue'
</script>

<template>
  <div class="marc">
    <header class="cap-pagina">
      <h1 class="titular">Contacte</h1>
      <p class="entradeta">
        Escriu-nos un correu. Els botons d’aquesta pàgina obren el teu programa
        de correu amb l’adreça ja posada.
      </p>
    </header>

    <div class="contacte">
      <section aria-labelledby="escriu-titol">
        <div class="bloc-cap">
          <h2 id="escriu-titol" class="subtitular">Escriu-nos</h2>
          <p class="nota">Tria el motiu i s’obre el correu amb el compte que li toca.</p>
        </div>
        <ul class="panell files opcions">
          <li>
            <div class="opcio-text">
              <h3>Incidències i errors</h3>
              <p>
                Per avisar d’un document que no es llegeix bé, d’una transcripció
                amb errors, d’un enllaç que ja no funciona o de qualsevol problema
                tècnic.
              </p>
            </div>
            <Correu
              compte="incidencies"
              text="Escriu-nos sobre una incidència"
              class="boto fort"
            />
          </li>
          <li>
            <div class="opcio-text">
              <h3>Supressió de dades</h3>
              <p>
                Per demanar que s’esborri informació de MunicipIA o que un
                document deixi de sortir als cercadors.
              </p>
            </div>
            <Correu compte="incidencies" text="Demanar una supressió" class="boto" />
          </li>
          <li>
            <div class="opcio-text">
              <h3>Dubtes, col·laboració i mitjans</h3>
              <p>
                Per a ajuntaments que volen corregir alguna cosa o aportar una
                font nova, per a institucions i mitjans, i per a qui vulgui
                col·laborar o preguntar com reutilitzar els textos.
              </p>
            </div>
            <Correu compte="general" text="Escriu-nos un correu" class="boto" />
          </li>
        </ul>
      </section>

      <aside class="contacte-lateral" aria-label="Informació pràctica">
        <section class="panell amb-aire">
          <h2 class="subtitular">Què pots demanar</h2>
          <ul class="contacte-llista">
            <li>
              Que esborrem de MunicipIA un document o una dada que t’afecta, o que
              el document deixi de sortir als cercadors.
            </li>
            <li>
              Que corregim un text mal llegit. Si pots, envia’ns l’enllaç del
              document i indica’ns el fragment.
            </li>
            <li>
              Que afegim una font oficial d’un ajuntament que encara no en té cap.
            </li>
            <li>Com reutilitzar les dades i amb quina llicència.</li>
          </ul>
        </section>

        <section>
          <h2 class="subtitular">Informació útil</h2>
          <ul class="contacte-enllacos">
            <li><RouterLink to="/avis-legal">Avís legal</RouterLink></li>
            <li><RouterLink to="/privacitat">Privacitat</RouterLink></li>
            <li><RouterLink to="/dades">Estat de les dades</RouterLink></li>
            <li><RouterLink to="/agents">Per a agents d’IA</RouterLink></li>
          </ul>
        </section>

        <p class="nota">
          Les dades personals que apareixen dins dels documents les publiquen els
          ajuntaments i la Generalitat: qui respon del tractament és l’organisme
          que les va publicar. Tot i això, podem retirar la nostra còpia. Ho
          expliquem a l’<RouterLink to="/avis-legal">avís legal</RouterLink> i a la
          pàgina de <RouterLink to="/privacitat">privacitat</RouterLink>.
        </p>
      </aside>
    </div>

    <p class="revisio">Darrera revisió: 26 de desembre de 2026.</p>
  </div>
</template>

<style scoped>
.contacte {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 22rem);
  gap: var(--e-8);
  align-items: start;
}

.opcions > li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: var(--e-3) var(--e-6);
  align-items: center;
  padding: var(--e-5);
}

.opcio-text h3 {
  font-size: var(--t-l);
}

.opcio-text p {
  margin-top: var(--e-1);
  font-size: var(--t-s);
  color: var(--ink-soft);
}

.contacte-lateral {
  display: grid;
  gap: var(--e-7);
}

.contacte-lateral .subtitular {
  font-size: var(--t-l);
}

.contacte-llista {
  margin-top: var(--e-3);
  padding-left: var(--e-5);
  font-size: var(--t-s);
  color: var(--ink-soft);
}

.contacte-llista li + li {
  margin-top: var(--e-2);
}

.contacte-enllacos {
  margin-top: var(--e-3);
  padding: 0;
  list-style: none;
  font-size: var(--t-s);
}

.contacte-enllacos li + li {
  margin-top: var(--e-2);
}

@media (max-width: 900px) {
  .contacte {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--e-7);
  }
}

@media (max-width: 640px) {
  .opcions > li {
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
  }
}
</style>
