<script setup>
import { RouterLink } from 'vue-router'
import Correu from '@/components/Correu.vue'
import EnllacExtern from '@/components/EnllacExtern.vue'
</script>

<template>
  <div class="marc">
    <header class="cap-pagina">
      <h1 class="titular">Privacitat</h1>
      <p class="entradeta">
        MunicipIA no recull dades per fer-te un perfil ni per vendre res: només
        les dades tècniques que calen perquè el lloc funcioni i el que ens
        envies si ens escrius. Aquí ho expliquem, i també què fem amb les dades
        personals que apareixen dins dels documents publicats.
      </p>
    </header>

    <div class="legal">
      <aside class="panell legal-index" aria-label="En aquesta pàgina">
        <h2>En aquesta pàgina</h2>
        <ol>
          <li><a href="#responsable">Qui és el responsable</a></li>
          <li><a href="#quines-dades-tractem">Quines dades tractem</a></li>
          <li><a href="#amb-qui-es-comparteixen">Amb qui es comparteixen</a></li>
          <li><a href="#quant-de-temps">Quant de temps les guardem</a></li>
          <li><a href="#menors-i-canvis">Menors i canvis</a></li>
        </ol>
      </aside>

      <article class="pagina-text">

        <h2 id="responsable">Qui és el responsable</h2>
      <p>
        El responsable de MunicipIA és el projecte MunicipIA, obert i
        col·laboratiu, que no té ànim de lucre. No publiquem dades personals
        de les persones que el mantenen. Per a qualsevol qüestió de privacitat o per
        exercir els teus drets, <Correu compte="incidencies" text="escriu-nos" />.
      </p>
      <p>
        Per a les dades personals que apareixen dins dels documents dels
        ajuntaments, el responsable és l’ajuntament o la institució que els va
        publicar. Ho detallem més avall i a l’<RouterLink to="/avis-legal"
          >avís legal</RouterLink
        >.
      </p>

        <h2 id="quines-dades-tractem">Quines dades tractem</h2>

      <h3>Navegació: dades tècniques</h3>
      <p>
        Quan visites municipia.cat, el proveïdor d’infraestructura (Cloudflare,
        Inc.) registra dades tècniques de la connexió —adreça IP, navegador,
        pàgina demanada, hora i codi de resposta— per servir el lloc, protegir-lo
        d’abusos i limitar l’accés massiu. No les fem servir per a publicitat ni
        per fer-te un perfil, i no les creuem amb altres fonts. La base jurídica és
        l’interès legítim en la seguretat i el funcionament del servei (article
        6.1.f del RGPD).
      </p>
      <p>
        No fem servir galetes de seguiment ni d’analítica. El navegador pot desar
        a la memòria local els municipis que has visitat, per
        mostrar-te’ls a «Visitats fa poc». Aquesta informació es queda al teu
        dispositiu i no s’envia mai a nosaltres.
      </p>

      <h3>Els correus que ens envies</h3>
      <p>
        Si escrius a qualsevol de les nostres adreces, rebem el teu correu i les
        dades que hi incloguis. Les fem servir només per respondre’t i atendre la
        teva petició, i les conservem el temps necessari per fer-ho i durant els terminis de responsabilitat aplicables. La base jurídica és el
        consentiment que dones en escriure’ns i l’interès legítim a respondre.
        No cedim els correus a tercers ni fem llistes comercials.
      </p>

      <h3>Dades personals dels documents publicats</h3>
      <p>
        MunicipIA conté documents —actes de ple, ordenances, pressupostos,
        contractes— que els ajuntaments i la Generalitat publiquen als seus
        portals i que poden contenir dades personals. MunicipIA no les crea: les
        transcriu d’informació que ja era pública a la font oficial, que s’enllaça a cada document, i les manté amb la mateixa finalitat de transparència i
        amb la mateixa base jurídica que la publicació original.
      </p>
      <p>
        Si una dada que t’afecta apareix en un document, pots exercir els drets
        d’accés, rectificació, supressió, oposició, limitació del tractament i
        portabilitat adreçant-te a l’organisme que la va publicar. També pots
        demanar-nos que la retirem de MunicipIA: <Correu
          compte="incidencies"
          text="escriu-nos"
        />, digues-nos quin document i quin fragment és, i indica si la teva petició es
        refereix a una dada que ja no és pública, a una resolució de supressió o a
        dades sensibles. Ho valorarem i, si escau, eliminarem la nostra còpia i farem que el document deixi de sortir als cercadors, i n’informarem l’administració que el va
        publicar.
      </p>
      <p>
        Si no acceptem la teva petició o creus que no hem tractat bé la
        teva informació, pots reclamar davant l’Agència Espanyola de Protecció de
        Dades (<EnllacExtern href="https://www.aepd.es">www.aepd.es</EnllacExtern
        >).
      </p>

        <h2 id="amb-qui-es-comparteixen">Amb qui es comparteixen</h2>
      <p>
        MunicipIA funciona amb serveis tècnics de tercers: Cloudflare, per
        allotjar el lloc i protegir el trànsit, i el proveïdor de correu del
        domini, per als missatges que ens envies. Aquests proveïdors poden
        tractar dades de connexió d’acord amb les seves condicions i amb les
        clàusules contractuals tipus de la Comissió Europea o garanties
        equivalents quan les dades surten de l’Espai Econòmic Europeu. Fora
        d’això no cedim dades a ningú, excepte si ho exigeix una llei.
      </p>

        <h2 id="quant-de-temps">Quant de temps les guardem</h2>
      <p>
        Els registres tècnics de Cloudflare es conserven segons la seva
        configuració habitual. Els correus que rebem es guarden mentre siguin
        necessaris per atendre la petició i, si generen un dret o una
        obligació, durant el termini de prescripció que correspongui. Les
        transcripcions de documents públics es conserven mentre l’organisme que
        els va publicar els mantingui publicats.
      </p>

        <h2 id="menors-i-canvis">Menors i canvis</h2>
      <p>
        El lloc no s’adreça específicament a menors de 14 anys i no demana cap
        dada d’identificació. Aquesta política es pot actualitzar; la data de la
        darrera revisió és aquí sota i els canvis importants s’indicaran en aquesta
        pàgina.
      </p>

        <p class="revisio">Darrera revisió: 26 de desembre de 2026.</p>
      </article>
    </div>
  </div>
</template>
