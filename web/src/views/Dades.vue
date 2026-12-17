<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { estadistiques } from '@/lib/estadistiques.js'
import { formataData, formataDecimal, formataNombre } from '@/lib/dades.js'
import Xifres from '@/components/Xifres.vue'
import Barres from '@/components/Barres.vue'
import Histograma from '@/components/Histograma.vue'

// L'estat del corpus, amb una secció per pregunta. Les xifres surten totes de
// `estadistiques.json`, que les calcula amb el mateix denominador: aquí no es
// suma ni es divideix res que no vingui ja resolt.
//
// Cada secció té la mateixa estructura (títol, nota, gràfic, peu) perquè la
// pàgina es pugui llegir de dalt a baix sense haver de desxifrar cada bloc.

const xifres = computed(() => estadistiques.xifres ?? {})
const totals = computed(() => estadistiques.totals ?? {})
const ingerits = computed(() => estadistiques.ingerits ?? 0)

function percentatge(part, total) {
  if (!total) return 0
  return Math.round((part / total) * 100)
}

// ---- Les quatre xifres de capçalera ----

const capcalera = computed(() => {
  const x = xifres.value
  return [
    {
      valor: formataNombre(x.revisats ?? ingerits.value),
      etiqueta: 'municipis revisats',
      nota: `de ${formataNombre(x.municipis ?? 0)}`,
    },
    { valor: formataNombre(x.documents ?? 0), etiqueta: 'documents amb text' },
    { valor: formataNombre(x.pagines ?? 0), etiqueta: 'pàgines transcrites' },
    {
      valor: formataNombre(x.seccions_amb_contingut ?? 0),
      etiqueta: 'seccions del portal amb contingut',
      nota: `de ${formataNombre(x.seccions ?? 0)} revisades`,
    },
  ]
})

// ---- Qui publica més informació ----
//
// És la mètrica que ordena tota la web, i per tant el primer bloc de la pàgina:
// si el número que surt a cada fitxa no s'explica aquí, no serveix de res.
const puntuacio = computed(() => estadistiques.puntuacio ?? null)

const xifresPuntuacio = computed(() => {
  const p = puntuacio.value
  if (!p) return []
  const nivell = (clau) => p.nivells?.find((n) => n.clau === clau)?.municipis ?? 0
  return [
    {
      valor: formataNombre(p.maxim),
      etiqueta: 'punts del portal més complet',
      nota: 'el màxim observat, no un ideal',
    },
    {
      valor: formataNombre(p.mitjana),
      etiqueta: 'punts de mitjana',
      nota: `sobre ${formataNombre(estadistiques.total_municipis ?? 947)} municipis`,
    },
    {
      valor: formataNombre(nivell('capdavanter')),
      etiqueta: 'municipis capdavanters',
      nota: '75 punts o més',
    },
    {
      valor: formataNombre(nivell('pendent')),
      etiqueta: 'sense cap document transcrit',
      nota: '0 punts',
    },
  ]
})

// El repartiment per nivells. La barra de baix és un forat i va ratllada: no és
// poc volum, és que no hi ha res.
const barresNivells = computed(() =>
  (puntuacio.value?.nivells ?? []).map((n) => ({
    clau: n.clau,
    nom: n.nom,
    valor: n.municipis,
    text: formataNombre(n.municipis),
    nota: n.descripcio,
    buit: n.clau === 'pendent',
  }))
)

// Els portals més complets. El número de la dreta són punts, i la nota diu
// d'on surten: seccions cobertes i documents, que és el que hi ha darrere.
const barresPunts = computed(() =>
  (estadistiques.mes_punts ?? []).slice(0, 10).map((m) => ({
    nom: m.nom,
    valor: m.punts,
    text: `${m.punts}`,
    nota: `${formataNombre(m.amb_dades)} de ${formataNombre(m.seccions)} seccions · ${formataNombre(m.documents)} documents · ${m.comarca ?? '—'}`,
    to: `/municipi/${m.ine}`,
  }))
)

// ---- Què hi ha a les seccions ----

const seccions = computed(() => {
  const x = xifres.value
  const ambDocuments = x.seccions_amb_documents ?? 0
  const ambPagina = (x.seccions_amb_contingut ?? 0) - ambDocuments
  const enBlanc = x.seccions_en_blanc ?? 0
  const total = x.seccions ?? 0
  const altres = Math.max(0, total - ambDocuments - ambPagina - enBlanc)
  return [
    {
      nom: 'Amb documents transcrits',
      valor: ambDocuments,
      text: formataNombre(ambDocuments),
      nota: `${percentatge(ambDocuments, total)}% de les seccions`,
    },
    {
      nom: 'Només amb el text de la pàgina oficial',
      valor: ambPagina,
      text: formataNombre(ambPagina),
      nota: `${percentatge(ambPagina, total)}% de les seccions`,
    },
    {
      nom: 'Amb la pàgina en blanc',
      valor: enBlanc,
      text: formataNombre(enBlanc),
      nota: `${percentatge(enBlanc, total)}% · la pàgina existeix però no hi ha res publicat`,
      buit: true,
    },
    {
      nom: 'Sense dades ni text',
      valor: altres,
      text: formataNombre(altres),
      nota: `${percentatge(altres, total)}% · ni documents ni pàgina`,
      buit: true,
    },
  ]
})

// ---- Què publiquen, per tipus ----

const tipus = computed(() => (estadistiques.per_tipus ?? []).slice(0, 8))

const barresTipus = computed(() =>
  tipus.value.map((t) => ({
    nom: t.nom,
    valor: t.documents,
    text: formataNombre(t.documents),
    nota: `${formataNombre(t.municipis)} municipis (${t.cobertura}%) · ${formataDecimal(t.mitjana)} de mitjana`,
  }))
)

const documentsDeDades = computed(() => xifres.value.documents_de_dades ?? 0)
const documentsDePagina = computed(() => xifres.value.documents_de_pagina ?? 0)

// ---- Manteniment ----

const manteniment = computed(() => estadistiques.manteniment ?? null)

const barresParats = computed(() =>
  (estadistiques.mes_parats ?? []).slice(0, 6).map((m) => ({
    nom: m.nom,
    valor: m.pct_antigues,
    text: `${m.pct_antigues}%`,
    nota: `${formataNombre(m.seccions_antigues)} de ${formataNombre(m.seccions_amb_data)} seccions amb data són anteriors al 2019`,
    to: `/municipi/${m.ine}`,
  }))
)

// ---- Planejament ----

const rpuc = computed(() => estadistiques.rpuc ?? null)

const xifresRpuc = computed(() => {
  const r = rpuc.value
  if (!r) return []
  return [
    { valor: formataNombre(r.municipis), etiqueta: 'municipis amb expedients' },
    { valor: formataNombre(r.expedients), etiqueta: 'expedients' },
    { valor: formataNombre(r.documents), etiqueta: 'documents enllistats' },
    {
      valor: formataNombre(r.amb_text),
      etiqueta: 'amb el text transcrit',
      nota: `${percentatge(r.amb_text, r.documents)}% del total`,
    },
  ]
})

// ---- Qui publica més ----

const barresDocuments = computed(() =>
  (estadistiques.mes_documents ?? []).slice(0, 10).map((m) => ({
    nom: m.nom,
    valor: m.documents,
    text: formataNombre(m.documents),
    nota: `${formataNombre(m.pagines)} pàgines · ${m.comarca ?? '—'}`,
    to: `/municipi/${m.ine}`,
  }))
)

// ---- De què va cada portal ----
//
// El tipus que cada ajuntament publica més, comptat per municipis. No és el
// mateix que el repartiment de documents: un sol ajuntament amb 3.000 actes pot
// dominar el total sense que els actes siguin el que més es publica al país.
const barresDominants = computed(() =>
  (estadistiques.tipus_dominant ?? []).slice(0, 6).map((t) => ({
    nom: t.nom,
    valor: t.municipis,
    text: formataNombre(t.municipis),
    nota: `${t.percentatge}% dels municipis amb algun document · ${formataDecimal(t.mitjana)} de mitjana`,
  }))
)

// ---- Per habitant ----
//
// El que publica cada ajuntament en relació amb la seva població. És l'única
// manera de comparar un poble de 200 habitants amb una ciutat: en absolut
// sempre guanyen les ciutats.
const barresPerHabitant = computed(() =>
  (estadistiques.mes_per_habitant ?? []).slice(0, 10).map((m) => ({
    nom: m.nom,
    valor: m.documents_per_mil,
    text: formataDecimal(m.documents_per_mil),
    nota: `${formataNombre(m.documents)} documents per a ${formataNombre(m.poblacio)} habitants · ${m.comarca ?? '—'}`,
    to: `/municipi/${m.ine}`,
  }))
)

// ---- Quan es va tocar el portal ----
//
// Només compta la data de les seccions que manté l'ajuntament: les que alimenta
// un dataset es refresquen totes soles i dirien que tothom està al dia.
const activitat = computed(() =>
  (estadistiques.manteniment?.per_any ?? []).slice(-12).map((a) => ({
    etiqueta: a.any,
    n: a.municipis,
  }))
)</script>

<template>
  <div class="marc">
    <header class="cap-dades">
      <p class="eyebrow">Dades · estat del corpus</p>
      <h1 class="titular">Com està el corpus, sense adornos</h1>
      <p class="entradeta">
        Què s'ha pogut transcriure dels portals de transparència dels
        {{ formataNombre(xifres.municipis ?? 0) }} municipis, què s'hi publica i
        què continua sent una pàgina buida. Totes les xifres surten de la
        mateixa revisió dels portals.
      </p>
      <Xifres :items="capcalera" />
    </header>

    <section v-if="puntuacio" class="bloc-dades" aria-labelledby="puntuacio-titol">
      <div class="cap-seccio">
        <h2 id="puntuacio-titol" class="subtitular">Qui publica més informació, i qui no</h2>
        <p class="nota-dades">
          Un número per municipi, de 0 a 100, que combina quatre coses: quantes
          seccions del portal tenen documents, quants documents té cada secció,
          quants en té en total i quan va publicar l'últim. Les quatre es
          <strong>multipliquen</strong>, no se sumen: qui té molt d'una cosa i res
          de la resta no puja. Només compta el que ha penjat l'ajuntament; la
          pàgina de plantilla del portal no és informació publicada.
        </p>
      </div>
      <Xifres :items="xifresPuntuacio" />
      <Barres :items="barresNivells" etiqueta="Municipis a cada nivell de documentació" llargues :numerada="false" />
      <p class="peu-dades">
        Els talls no són rodons: surten de la distribució real dels 947
        municipis. 75 punts és el 5 % més alt, 55 el quart més alt i 28 el 40 %.
        Un municipi amb molts documents però en quatre seccions no arriba a
        capdavanter, i un que té totes les seccions però amb un document cadascuna
        tampoc: el que es premia és publicar de tot, amb regularitat i fa poc.
      </p>
    </section>

    <section v-if="barresPunts.length" class="bloc-dades" aria-labelledby="complets-titol">
      <div class="cap-seccio">
        <h2 id="complets-titol" class="subtitular">Els portals més complets</h2>
        <p class="nota-dades">
          Els deu municipis amb més punts. Són portals que cobreixen desenes de
          seccions i hi tenen centenars de documents, no pas els que tenen un sol
          tipus de document penjat moltes vegades.
        </p>
      </div>
      <Barres :items="barresPunts" etiqueta="Municipis amb més punts de documentació" llargues />
      <p class="peu-dades">
        La nota de cada fila diu d'on surten els punts: seccions amb documents
        sobre el total del catàleg, documents transcrits i comarca. La fitxa de
        cada municipi desglossa les quatre dimensions per separat.
      </p>
    </section>

    <section class="bloc-dades" aria-labelledby="seccions-titol">
      <div class="cap-seccio">
        <h2 id="seccions-titol" class="subtitular">Què hi ha a cada secció del portal</h2>
        <p class="nota-dades">
          Cada portal de transparència té les mateixes {{ formataNombre(estadistiques.totals?.seccions ? Math.round(estadistiques.totals.seccions / ingerits) : 0) }}
          seccions. Aquesta és la suma de les dels
          {{ formataNombre(ingerits) }} municipis revisats.
        </p>
      </div>
      <Barres :items="seccions" etiqueta="Seccions del portal per estat" llargues :numerada="false" />
      <p class="peu-dades">
        Una secció amb la pàgina en blanc no és informació: és un forat de
        transparència. Les que només tenen el text de la pàgina tampoc no ho són:
        hi ha la descripció de què hi hauria d'haver, no el document. Cap de les
        dues no compta per als punts de documentació; només compta la secció que
        té documents transcrits. El portal, però, existeix a totes: el que falta
        és el contingut.
      </p>
    </section>

    <section class="bloc-dades" aria-labelledby="tipus-titol">
      <div class="cap-seccio">
        <h2 id="tipus-titol" class="subtitular">Què publiquen els ajuntaments</h2>
        <p class="nota-dades">
          Documents dels conjunts de dades oberts, per tipus, sumats als
          {{ formataNombre(ingerits) }} municipis revisats. La nota de sota diu a
          quants municipis arriba cada tipus i quants documents en publica cadascun.
        </p>
      </div>
      <Barres :items="barresTipus" etiqueta="Documents per tipus" llargues />
      <p class="peu-dades">
        {{ formataNombre(documentsDeDades) }} documents venen dels conjunts de
        dades (actes, pressupostos, ordenances…) i
        {{ formataNombre(documentsDePagina) }} són documents i pàgines de la web
        oficial, que no tenen un tipus comú. Els actes de ple són el tipus més
        nombrós perquè els portals en publiquen un per sessió.
      </p>
    </section>

    <section v-if="barresDominants.length" class="bloc-dades" aria-labelledby="dominant-titol">
      <div class="cap-seccio">
        <h2 id="dominant-titol" class="subtitular">De què va cada portal</h2>
        <p class="nota-dades">
          El tipus de document que cada ajuntament publica més, comptat per
          municipis. No és el mateix que la llista de dalt: un ajuntament amb tres
          mil actes pot fer pujar el total sense que les actes siguin el que més
          es publica al país.
        </p>
      </div>
      <Barres :items="barresDominants" etiqueta="Tipus dominant de cada municipi" llargues :numerada="false" />
      <p class="peu-dades">
        Els actes de ple dominen on el portal és ple de veritat: qui penja les
        sessions també penja la resta. On domina el pressupost o una dada oberta,
        el portal sol tenir les dades però gairebé cap document explicatiu.
      </p>
    </section>

    <section v-if="barresPerHabitant.length" class="bloc-dades" aria-labelledby="habitant-titol">
      <div class="cap-seccio">
        <h2 id="habitant-titol" class="subtitular">Qui publica més, per habitant</h2>
        <p class="nota-dades">
          Documents transcrits per cada mil habitants. En absolut sempre guanyen
          les ciutats; per habitant es veu l'esforç de qui té menys gent i menys
          pressupost.
        </p>
      </div>
      <Barres :items="barresPerHabitant" etiqueta="Documents per mil habitants" llargues />
      <p class="peu-dades">
        No és cap mèrit en si mateix: un poble de cent habitants que penja cent
        documents en té mil per mil. Serveix per trobar portals petits i
        complets, que és on el corpus és més útil.
      </p>
    </section>

    <section v-if="manteniment" class="bloc-dades" aria-labelledby="manteniment-titol">
      <div class="cap-seccio">
        <h2 id="manteniment-titol" class="subtitular">Portals que no es mantenen</h2>
        <p class="nota-dades">
          De les seccions que declaren una data, quantes no s'han tocat des del
          2019. Dels {{ formataNombre(manteniment.amb_contingut ?? ingerits) }}
          municipis amb contingut, els {{ formataNombre(manteniment.amb_data) }}
          que en declaren alguna.
        </p>
      </div>
      <Histograma
        :items="manteniment.franges"
        etiqueta="Municipis per proporció de seccions parades"
        destaca="primera"
      />
      <p class="peu-dades">
        {{ formataNombre(xifres.portals_parats ?? 0) }} municipis tenen més de la
        meitat de les seccions datades aturades. La data més recent del portal no
        serveix per a això: les seccions que alimenta un dataset es refresquen
        totes soles. Els altres {{ formataNombre(manteniment.sense_data) }}
        dels {{ formataNombre(manteniment.amb_contingut ?? ingerits) }} no
        declaren cap data: no se'n pot dir res.
      </p>
    </section>

    <section v-if="activitat.length" class="bloc-dades" aria-labelledby="activitat-titol">
      <div class="cap-seccio">
        <h2 id="activitat-titol" class="subtitular">Quan van tocar el portal per última vegada</h2>
        <p class="nota-dades">
          Municipis segons l'any de la secció datada més recent que manté
          l'ajuntament. Les seccions que alimenta un dataset oficial es refresquen
          totes soles i no diuen res de qui les manté.
        </p>
      </div>
      <Histograma
        :items="activitat"
        etiqueta="Municipis per any de la darrera actualització pròpia"
        destaca="cap"
      />
      <p class="peu-dades">
        {{ formataNombre(manteniment?.amb_data_propia ?? 0) }} municipis declaren
        alguna data pròpia. La resta no en declaren cap: no vol dir que el portal
        estigui aturat, vol dir que no ho podem saber.
      </p>
    </section>

    <section class="bloc-dades" aria-labelledby="parats-titol">
      <div class="cap-seccio">
        <h2 id="parats-titol" class="subtitular">Els portals més parats</h2>
        <p class="nota-dades">
          Municipis amb més proporció de seccions amb data anterior al 2019, entre
          els que tenen almenys vint seccions datades.
        </p>
      </div>
      <Barres :items="barresParats" etiqueta="Municipis amb més seccions parades" llargues />
      <p class="peu-dades">
        Una secció de 2017 vol dir que el document que hi ha penjat és el que hi
        havia fa vuit anys: a la fitxa del municipi s'hi pot anar i citar.
      </p>
    </section>

    <section v-if="rpuc" class="bloc-dades" aria-labelledby="rpuc-titol">
      <div class="cap-seccio">
        <h2 id="rpuc-titol" class="subtitular">El planejament urbanístic de tots els municipis</h2>
        <p class="nota-dades">
          El POUM o les normes subsidiàries no els publica l'ajuntament: són al
          Registre de Planejament Urbanístic de Catalunya, que és de la
          Generalitat. És l'única cosa que hi ha als 947 municipis.
        </p>
      </div>
      <Xifres :items="xifresRpuc" />
      <p class="peu-dades">
        El planejament municipal és on hi ha els escaneigs: les NNSS dels
        vuitanta no tenen capa de text. La transcripció hi va per tandes, i el
        que queda pendent s'apunta a l'informe d'OCR.
      </p>
    </section>

    <section class="bloc-dades" aria-labelledby="publica-titol">
      <div class="cap-seccio">
        <h2 id="publica-titol" class="subtitular">Qui publica més documents</h2>
        <p class="nota-dades">
          Els deu municipis amb més documents transcrits, de
          {{ formataNombre(ingerits) }} revisats. La nota diu quantes pàgines són i
          de quina comarca.
        </p>
      </div>
      <Barres :items="barresDocuments" etiqueta="Municipis amb més documents transcrits" llargues />
      <p class="peu-dades">
        {{ formataNombre(totals.documents) }} documents i
        {{ formataNombre(totals.pagines) }} pàgines en total. Un ajuntament petit
        amb un portal complet en pot tenir més que un de gran que no hi penja res.
      </p>
    </section>

    <p class="enllac-dades">
      <RouterLink to="/">Torna al directori</RouterLink> ·
      <RouterLink to="/cerca">Cerca dins del text</RouterLink>
    </p>
  </div>
</template>

<style scoped>
.cap-dades {
  padding: 3.5rem 0 2.5rem;
  border-bottom: 2px solid var(--ink);
}

.cap-dades .xifres {
  margin-top: 2rem;
}

/* Cada bloc és el mateix patró que `.cap-seccio`: títol a l'esquerra, nota a la
   dreta, i el gràfic i el peu a amplada completa. Abans la nota anava sota el
   títol dins d'una columna de 52 caràcters i deixava mitja pàgina buida. */
.bloc-dades {
  padding: var(--e-6) 0;
  border-bottom: var(--vora);
}

.bloc-dades > .xifres,
.bloc-dades > .barres,
.bloc-dades > .histograma {
  margin-top: 0;
}

.bloc-dades .barres + .peu-dades,
.bloc-dades .histograma + .peu-dades,
.bloc-dades .xifres + .peu-dades {
  margin-top: var(--e-4);
}

.enllac-dades {
  margin: 2.5rem 0 0;
  font-size: 0.85rem;
}
</style>
