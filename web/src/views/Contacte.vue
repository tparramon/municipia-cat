<script setup>
import { RouterLink } from 'vue-router'
import Correu from '@/components/Correu.vue'
import EnllacExtern from '@/components/EnllacExtern.vue'
</script>

<template>
  <div class="marc">
    <article class="pagina-text">
      <p class="eyebrow">Contacte</p>
      <h1 class="titular">Escriu-nos</h1>
      <p class="entradeta">
        MunicipIA és un projecte obert i col·laboratiu. No té formularis perquè
        no recollim dades: per parlar amb nosaltres es fa per correu electrònic
        o pel repositori públic del codi.
      </p>

      <div class="contacte-bloc">
        <h2>Incidències, errors i supressió de dades</h2>
        <p><Correu compte="incidencies" /></p>
        <p>
          Per avisar d’un document que no es llegeix bé, d’una transcripció amb
          errors, d’un enllaç que ja no funciona o de qualsevol problema tècnic.
          També és l’adreça per demanar que s’esborri informació de MunicipIA.
        </p>
      </div>

      <div class="contacte-bloc">
        <h2>Dubtes, col·laboració i mitjans</h2>
        <p><Correu compte="general" /></p>
        <p>
          Per a ajuntaments que volen corregir alguna cosa o aportar una font
          nova, per a institucions i mitjans, i per a qui vulgui col·laborar o
          preguntar com reutilitzar el corpus.
        </p>
      </div>

      <div class="contacte-bloc">
        <h2>Codi i incidències públiques</h2>
        <p>
          El generador del corpus, la web i els textos són en un repositori
          públic:
          <EnllacExtern href="https://github.com/tparramon/municipia-cat"
            >tparramon/municipia-cat</EnllacExtern
          >. Si prefereixes deixar constància pública d’una errada o d’una
          proposta, obre-hi una incidència.
        </p>
      </div>

      <h2>Què pots demanar</h2>
      <ul>
        <li>
          Que esborrem de MunicipIA un document o una dada que t’afecta, o que
          el desindexem dels cercadors.
        </li>
        <li>
          Que corregim una transcripció mal llegida. Si pots, enllaça el
          document i digues-nos el fragment.
        </li>
        <li>
          Que afegim una font oficial d’un ajuntament que encara no en té cap.
        </li>
        <li>Com reutilitzar les dades i amb quina llicència.</li>
      </ul>

      <p>
        Les dades personals que apareixen dins dels documents les publiquen els
        ajuntaments i la Generalitat: qui respon del tractament és l’organisme
        que les va publicar. Tot i així, podem retirar la nostra còpia. Ho
        expliquem a l’<RouterLink to="/avis-legal">avís legal</RouterLink> i a
        la <RouterLink to="/privacitat">privacitat</RouterLink>.
      </p>

      <p class="meta-pagina">Revisat el 26 de desembre de 2026.</p>
    </article>
  </div>
</template>
