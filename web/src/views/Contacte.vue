<script setup>
import { RouterLink } from 'vue-router'
import Correu from '@/components/Correu.vue'
</script>

<template>
  <div class="marc">
    <header class="cap-pagina">
      <h1 class="titular">Contacte</h1>
      <p class="entradeta">
        Escriu-nos un correu. Els botons d’aquesta pàgina obren el teu programa de
        correu amb l’adreça posada.
      </p>
    </header>

    <article class="pagina-text">

      <section>
        <h2>Incidències, errors i supressió de dades</h2>
        <p>
          Per avisar d’un document que no es llegeix bé, d’una transcripció amb
          errors, d’un enllaç que ja no funciona o de qualsevol problema tècnic.
          També és el canal per demanar que s’esborri informació de MunicipIA.
        </p>
        <p>
          <Correu compte="incidencies" class="boto fort" />
        </p>
      </section>

      <section>
        <h2>Dubtes, col·laboració i mitjans</h2>
        <p>
          Per a ajuntaments que volen corregir alguna cosa o aportar una font
          nova, per a institucions i mitjans, i per a qui vulgui col·laborar o
          preguntar com reutilitzar els textos.
        </p>
        <p>
          <Correu compte="general" text="Escriu-nos un correu" class="boto" />
        </p>
      </section>

      <h2>Què pots demanar</h2>
      <ul>
        <li>
          Que esborrem de MunicipIA un document o una dada que t’afecta, o que el document deixi de sortir als cercadors.
        </li>
        <li>
          Que corregim un text mal llegit. Si pots, envia’ns l’enllaç del document i indica’ns el fragment.
        </li>
        <li>
          Que afegim una font oficial d’un ajuntament que encara no en té cap.
        </li>
        <li>Com reutilitzar les dades i amb quina llicència.</li>
      </ul>

      <p>
        Les dades personals que apareixen dins dels documents les publiquen els
        ajuntaments i la Generalitat: qui respon del tractament és l’organisme
        que les va publicar. Tot i això, podem retirar la nostra còpia. Ho
        expliquem a l’<RouterLink to="/avis-legal">avís legal</RouterLink> i a la pàgina de
        <RouterLink to="/privacitat">privacitat</RouterLink>.
      </p>

      <p class="revisio">Darrera revisió: 26 de desembre de 2026.</p>
    </article>
  </div>
</template>
