<script setup>
import { RouterLink } from 'vue-router'
import EnllacExtern from '@/components/EnllacExtern.vue'
</script>

<template>
  <div class="marc">
    <header class="cap-pagina">
      <h1 class="titular">Avís legal</h1>
      <p class="entradeta">
        MunicipIA aplega informació que els ajuntaments i la Generalitat ja
        publiquen als seus portals i la torna a publicar en un format
        reutilitzable. Aquest text diu qui hi ha al darrere, què s’hi pot
        trobar i quina responsabilitat té cadascú.
      </p>
    </header>

    <div class="legal">
      <aside class="panell legal-index" aria-label="En aquesta pàgina">
        <h2>En aquesta pàgina</h2>
        <ol>
          <li><a href="#que-es-municipia">Què és MunicipIA</a></li>
          <li><a href="#responsabilitat-de-les-dades">De qui és la responsabilitat de les dades</a></li>
          <li><a href="#transcripcions-automatiques">Les transcripcions són automàtiques</a></li>
          <li><a href="#reutilitzacio">Reutilització i propietat intel·lectual</a></li>
          <li><a href="#proteccio-de-dades">Protecció de dades</a></li>
          <li><a href="#enllacos-a-webs-de-tercers">Enllaços a webs de tercers</a></li>
          <li><a href="#normativa-aplicable">Normativa aplicable i modificacions</a></li>
        </ol>
      </aside>

      <article class="pagina-text">

        <h2 id="que-es-municipia">Què és MunicipIA</h2>
      <p>
        MunicipIA és un projecte obert i col·laboratiu, sense ànim de lucre, que
        recull la informació pública dels ajuntaments de Catalunya i del
        Registre de Planejament Urbanístic de la Generalitat, la transcriu a
        text i la publica en formats que es poden llegir, cercar i reutilitzar,
        també amb sistemes automàtics.
      </p>
      <p>
        No és una administració pública ni actua en nom de cap ajuntament. El
        titular del lloc és el mateix projecte, que no hi fa constar cap dada
        personal: les consultes s’atenen des de la pàgina de
        <RouterLink to="/contacte">contacte</RouterLink>.
      </p>

        <h2 id="responsabilitat-de-les-dades">De qui és la responsabilitat de les dades</h2>
      <p>
        Els documents originals els publiquen els ajuntaments i la Generalitat.
        La responsabilitat del seu contingut i del tractament de les dades que
        hi consten —també de les dades personals— és de l’organisme que els
        publica, no de MunicipIA.
      </p>
      <p>
        MunicipIA fa només de punt de recollida i de transformació tècnica
        d’informació ja publicada: no genera contingut propi sobre les persones,
        no canvia el sentit dels documents i no els fa servir per a cap
        finalitat diferent de la publicació i la reutilització.
      </p>
      <p>
        Cada document de MunicipIA enllaça amb la font oficial, i la fitxa de cada
        municipi enllaça amb el portal de transparència i el web de l’ajuntament. La font oficial és l’única que té valor jurídic: si hi ha
        una discrepància, preval el document publicat per l’ajuntament o per la
        Generalitat.
      </p>

        <h2 id="transcripcions-automatiques">Les transcripcions són automàtiques</h2>
      <p>
        El text que es llegeix a MunicipIA surt d’una transcripció automàtica
        dels documents originals, feta per cercar-los i llegir-los. Pot contenir
        errors de lectura, salts de pàgina mal posats o caràcters mal
        interpretats, i no substitueix el document oficial en cap cas.
      </p>
      <p>
        Tampoc no es garanteix que el text sigui complet ni que sigui la versió
        vigent: la versió vigent és la que publica l’organisme competent. Si
        trobes una errada, ens ho pots dir i la corregim.
      </p>

        <h2 id="reutilitzacio">Reutilització i propietat intel·lectual</h2>
      <p>
        El treball propi de MunicipIA —el web, el programari, la classificació
        dels documents, els resums i els textos de presentació— es publica sota
        la llicència
        <EnllacExtern href="https://creativecommons.org/licenses/by/4.0/"
          >Creative Commons BY 4.0</EnllacExtern
        >: es pot copiar, adaptar i reutilitzar amb el reconeixement de
        MunicipIA.
      </p>
      <p>
        Els documents originals no són nostres i conserven la llicència del
        portal que els publica. La seva reutilització es regeix per la
        <EnllacExtern
          href="https://www.boe.es/buscar/act.php?id=BOE-A-2007-19814"
          >Llei 37/2007, de 16 de novembre, de reutilització de la informació
          del sector públic</EnllacExtern
        >, i, pel que fa a drets d’autor, pel text refós de la Llei de propietat
        intel·lectual, que no considera objecte de propietat intel·lectual les
        disposicions legals ni els actes, els acords i les resolucions dels
        òrgans públics. MunicipIA enllaça sempre amb la font oficial i no n’altera
        el contingut.
      </p>

        <h2 id="proteccio-de-dades">Protecció de dades</h2>
      <p>
        MunicipIA no publica cap informació que no fos ja pública. Els documents
        poden contenir dades personals —noms, càrrecs, adreces, signatures o
        dades de salut— que l’organisme competent va publicar per a una finalitat
        pública i que MunicipIA es limita a reproduir i a distribuir en un altre
        format, en aplicació de la normativa de transparència i de reutilització
        de la informació del sector públic.
      </p>
      <p>
        Per a les persones que apareixen en aquests documents, el responsable
        del tractament és l’organisme que els va publicar. Si vols exercir els
        drets d’accés, rectificació, supressió, oposició, limitació o
        portabilitat sobre una dada, adreça’t preferentment a l’ajuntament o a
        l’organisme que la va publicar.
      </p>
      <p>
        També pots escriure-nos per demanar que s’esborri una dada de MunicipIA o que el document deixi de sortir als
        cercadors.
        Ho valorarem i, si escau, en retirarem la còpia i n’informarem
        l’administració que el va publicar. Els detalls són a la
        <RouterLink to="/privacitat">política de privacitat</RouterLink>.
      </p>

        <h2 id="enllacos-a-webs-de-tercers">Enllaços a webs de tercers</h2>
      <p>
        Els enllaços als portals oficials i als documents originals porten a
        webs d’altres organismes. MunicipIA no respon del seu contingut ni de si estan disponibles o canvien d’adreça.
      </p>

        <h2 id="normativa-aplicable">Normativa aplicable i modificacions</h2>
      <p>
        MunicipIA es regeix per la legislació espanyola i catalana, en
        particular per la Llei 37/2007, de reutilització de la informació del
        sector públic; la Llei 19/2014, de transparència, accés a la informació
        pública i bon govern de Catalunya; la Llei 34/2002, de serveis de la
        societat de la informació i del comerç electrònic; el Reglament (UE)
        2016/679 (RGPD) i la normativa que el desenvolupa. Aquest lloc no té
        activitat comercial ni publicitària.
      </p>
      <p>
        Aquest avís legal es pot actualitzar quan canviïn les circumstàncies del
        projecte o la normativa aplicable. La data de la darrera revisió és la
        que hi ha aquí sota.
      </p>

        <p class="revisio">Darrera revisió: 26 de desembre de 2026.</p>
      </article>
    </div>
  </div>
</template>
