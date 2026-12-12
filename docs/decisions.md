# Decisions

Un fitxer, una decisió. Cadascuna diu què es va decidir, per què i què costaria
canviar-ho.

## 1. Dades obertes de l'AOC en lloc de scraping del portal

**Decisió.** La ingesta llegeix l'API CKAN de `dadesobertes.seu-e.cat` (la
mateixa font que alimenta el portal de transparència), no l'HTML del portal.

**Per què.** El portal és Liferay amb portlets i les taules es carreguen per
JavaScript: l'HTML inicial no porta enllaços a documents. L'API dóna secció,
títol, data i URL del document de manera estable, i val per a qualsevol municipi
de la plataforma amb un sol codi (`CODI_ENS`).

**Cost de canviar-ho.** Si un municipi té portal propi, caldrà una segona
canonada. L'arquitectura ho permet perquè les dades es desen per tipus i
municipi, no per scraper.

## 2. El repositori és la font de veritat

**Decisió.** El text transcrit i les metadades es versionen a
`dades/<tipus>/<municipi>/`. Supabase no és obligatori per publicar.

**Per què.** Cada canvi de transcripció queda en un diff revisable, la web es pot
reconstruir sempre i no hi ha cap dependència de credencials per veure les
dades. L'esquema de Supabase queda per a la cerca compartida quan calgui.

**Cost de canviar-ho.** Amb molts municipis el repositori creixerà; aleshores la
base de dades passa a ser la font i el repositori un mirall.

## 3. Cap document binari al repositori

**Decisió.** No es versiona cap PDF, DOC ni imatge de document. Sí que es
versiona el text extret, el hash i les metadades.

**Per què.** Els documents no són nostres, no es relicencien i poden canviar o
desaparèixer del portal. El text és el que fa falta per cercar i llegir; la prova
documental és l'enllaç oficial.

## 4. Proxy de PDF en lloc de PDF.js

**Decisió.** `functions/api/pdf.js` serveix els PDFs oficials des del nostre
origen, amb llista blanca d'hosts i sense desar res.

**Per què.** Els PDFs arriben amb `X-Frame-Options: SAMEORIGIN` i no es poden
incrustar. El proxy és una desena de línies, manté el visor del navegador i
respecta el `Content-Type`. PDF.js hauria estat més codi per al mateix resultat.

**Cost de canviar-ho.** Si algun dia cal anotar o cercar dins del PDF, PDF.js
torna a tenir sentit.

## 5. OCR només quan no hi ha text

**Decisió.** Primer text natiu; OCR (Tesseract, català, 300 dpi) només a les
pàgines sense capa de text.

**Per què.** És molt més ràpid i més fidel. Una mostra de deu actes de Balenyà
tenia zero pàgines sense text; l'OCR és l'excepció, no el camí.

## 6. Butlletins del BOP: només les pàgines del municipi

**Decisió.** Quan l'enllaç oficial és el número sencer del BOP, es transcreuen
les pàgines que parlen del municipi (i la de davant) i s'avisa.

**Per què.** Un número del BOP té 200 pàgines d'altres ajuntaments. Transcriure'l
sencer multiplica el corpus per soroll i fa la cerca pitjor. Les marques de
pàgina conserven la numeració original, així el text i el PDF continuen
coincidint i el lector pot verificar-ho.

## 7. Formats antics també es transcriuen

**Decisió.** `.docx`, `.odt` i `.rtf` amb codi propi; `.doc` amb el convertidor
que hi hagi al sistema.

**Per què.** Setze actes de Balenyà (2010-2011) només existeixen en Word i RTF.
Deixar-les fora seria un forat a l'arxiu, no una decisió editorial.

## 8. La web mostra tot el portal, no només el que tenim

**Decisió.** Les 135 seccions apareixen sempre; les que no tenen documents
transcrits porten l'enllaç al portal oficial.

**Per què.** Un mirall honest diu què hi ha i què no. Amagar les seccions buides
faria pensar que el portal és més petit del que és.

## 9. La contractació s'enllaça, no es raspa

**Decisió.** Les seccions de contractació (22 de les 135) no tenen text
transcrit: la web les mostra amb l'enllaç a la secció oficial i al perfil del
contractant.

**Per què.** El portal no publica els contractes com a dades obertes de l'AOC;
viuen a la Plataforma de contractació pública, amb el seu propi cercador i els
seus propis formats. Raspar-los seria mantenir un scraper per plataforma i
duplicar una font que canvia sovint. El que sí que és viable —i ja es fa— és
enllaçar-la i mantenir un sol criteri: si un dia el portal publica el dataset,
entra per la mateixa canonada.

## 10. Un dataset pot alimentar dues seccions

**Decisió.** El pressupost i la liquidació es filtren per `TIPUS_PARTIDA`
(despesa/ingrés) i `TIPUS_CLASSIF` (programa/econòmica) abans de desar-los, i
cada combinació va a la seva secció.

**Per què.** El portal publica les tres coses a la mateixa taula. Sense filtre,
"Despeses per programa" ensenyava ingressos i partides econòmiques barrejades:
un mirall que enganya. El filtre viu al catàleg (`TIPUS_PER_SECCIO`), no al codi
de la web, i la clau de memòria cau inclou els filtres.
