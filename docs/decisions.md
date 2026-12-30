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

## 11. Les pàgines del portal també es transcriuen

**Decisió.** A més dels datasets de l'AOC, la ingesta baixa les 135 pàgines del
portal (`python -m municipia.cli pagines <ine>`) i en desa el text propi
(`dades/pagina-portal/<municipi>/`). Cada pàgina declara a quina secció
pertany, perquè un sol tipus cobreixi tot el catàleg.

**Per què.** L'API de dades obertes no ho té tot. Hi ha seccions que el portal
publica només com a pàgina: competències i funcions, inventaris, memòries de
projectes normatius, i sobretot **documents enllaçats a mà** (decrets
d'alcaldia, acords de junta de govern, convocatòries de ple) que Liferay serveix
com a PDF sense extensió a la URL. Sense això, el mirall ensenyava 103 seccions
buides que al portal tenen contingut.

**Com.** Es llegeixen només els blocs `journal-content-article` (on Liferay
deixa el contingut de l'ens, no la plantilla), es treu la cuina del portal
(avisos d'actualització, indicadors, peu de navegació) i es conserven els
enllaços en markdown. Un bloc de menys de 100 caràcters útils és plantilla.

## 12. Els documents enllaçats es transcriven i es dedupliquen per hash

**Decisió.** Els enllaços de cada pàgina que són documents (PDF, Word, ODT, RTF,
full de càlcul, o qualsevol `seu-e.cat/documents/…`) es baixen i es passen pel
mateix motor d'extracció que la resta (`text-natiu`, `mixt` o `ocr`). Si el
`sha256` del text ja existeix en aquell municipi, no es desa dues vegades: es
marca `duplicat` amb l'id on és.

**Per què.** És la diferència entre un índex i un mirall. I la deduplicació és
el que fa possible transcriure sense por: el mateix PDF pot sortir a la pàgina
d'ordenances fiscals, a la de pressupostos i a l'API alhora.

## 13. Estats de secció: el que hi ha, el que només és plantilla i el que no hi és

**Decisió.** Una secció pot ser `amb-dades` (documents o taules transcrites),
`amb-pagina` (només el text propi que en publica el portal), `pagina-buida` (la
pàgina existeix però no hi ha pujat res: només la descripció de plantilla de
l'AOC) o `sense-dades` (el portal no hi publica res). El recompte de cobertura
en diu les xifres, i `pagina_buida` no hi suma.

**La quarta.** El portal de l'AOC posa a cada pàgina una descripció fixa
(`div.indicador-descripcio`) idèntica a tots els ajuntaments que tenen aquella
secció. Comptar-la com a text de la pàgina feia que 5.984 pàgines en blanc
semblessin informació transcrita i apujava la cobertura de 72 municipis alhora.
Una pàgina en blanc és un forat de transparència i s'ha de veure com a tal, no
dissimular-se amb la plantilla de qui presta el servei.

**Per què.** Dir que una pàgina amb text és "amb dades" inflaria la cobertura;
dir que no en té amagaria el que sí que hi és. L'agent i la persona han de poder
distingir "aquí hi ha documents per llegir" de "aquí el portal només explica
què hi hauria d'haver".

## 14. El corpus també es publica en text pla, i una passada fallida no es desa

**Decisió.** `npm run publica` genera `web/public/text/` amb un índex per
municipi i un fitxer markdown per document, més `llms.txt`, `robots.txt` i
`sitemap.xml`. El text no s'ha de llegir del bundle de Vue ni cal instal·lar el
MCP: un agent el baixa amb `curl`.

**Per què.** L'objectiu és que el corpus serveixi tant a persones com a agents.
Un bundle JavaScript no és una API, i el MCP exigeix un client que el sàpiga
arrencar. Un fitxer markdown amb frontmatter sí que és el mínim comú.

**I la segona part.** Si una passada de `pagines` no aconsegueix llegir cap
pàgina (el portal respon 403 des d'una IP de datacenter), `sincronitza` peta
abans d'escriure res. Abans, la passada reescrivia l'índex amb 135 errors i
esborrava els `.md` no referenciats: una fallada de xarxa podia destruir la
feina. Ara, a més, una pàgina que abans es llegia i ara falla conserva la
versió anterior.

## 15. El text es serveix des del repositori, no es copia al desplegament

**Decisió.** El desplegament de Cloudflare Pages no porta ni un fitxer per
document. `npm run indexa` desa a cada entrada la `ruta` del `.md` dins de
`dades/` i la web demana el text a `/text/<ine>/<id>.md`, que serveix
`functions/text/[[path]].js` llegint el catàleg del municipi i tornant el
markdown des del repositori (primari) o des de jsDelivr (alternatiu), amb caché
d'edge d'un dia.

**Per què.** Amb 36 municipis el desplegament ja tenia 20.000 fitxers i el
desplegament fallava: el límit de Pages és de 20.000 fitxers. Un fitxer HTML
pre-renderitzat per document no escala a 947 municipis ni de bon tros. Amb
aquesta decisió el desplegament té un `index.json` i un `cerca.json` per
municipi (uns 2.900 fitxers amb tots), i el text té un sol lloc de veritat.

**Conseqüències.** El markdown es renderitza al navegador (`web/src/lib/markdown.js`,
amb el mateix reflow que feia el build), així que el text que veu una persona és
exactament el que baixa un agent. Si el corpus creix fins que el repositori no
sigui un bon CDN, només cal canviar la variable `CORPUS_BASE` que llegeix la
funció: el contracte públic (`/text/<ine>/<id>.md`) no es toca.

## 16. La recopilació massiva s'arrenca a mà i no instal·la res al sistema

**Decisió.** L'escombrat dels ~815 municipis petits es fa amb
`npm run recull` (workers locals), i s'atura amb `npm run recull:atura`. No hi
ha cap servei de `launchd`, cap dimoni ni cap fitxer fora del repositori: els
logs i les marques viuen a `.ingesta/`, que no es versiona.

**Per què.** L'ordinador és de l'empresa i no ha de quedar-hi res instal·lat ni
res que s'arrenqui sol. I per a l'escombrat llarg, la màquina de casa és més
barata que GitHub: no té el límit de 6 hores per job i el portal deixa llegir
sense el proxy que necessiten els runners. El núvol queda per a tandes puntuals
(`ingesta-nuvol.yml`) i per desplegar.

**Conseqüències.** El progrés no depèn del procés sinó de `dades/`: el bucle és
reprensible i un municipi a mitges es refà sencer. Els commits són per tandes
(cada `PUBLICA_MINUTOS`, 20 de sèrie) i el push cada `PUSH_MINUTOS` (30), perquè
800 municipis no han de ser 800 pushes ni 800 desplegaments.

## 17. Adquisició i producte se separen en dos repositoris

**Decisió.** El motor de recopilació (paquet Python `ingest/`, cua de municipis,
índex d'URLs per municipi, runners i workflows d'ingesta) viu al repositori
privant `tparramon/municipia-cat-ops`. En aquest repositori hi queda el que cal
per **servir i construir** el producte: web, MCP, `dades/`, derivadors
(`indexa-web`, `publica-text`, `indexa-cerca`, `estadistiques`), `functions/` i
els workflows de CI i desplegament.

**Per què.** El criteri és adquisició contra consum. Un agent o un ciutadà no ha
de saber com esquivem un 403 ni quin OCR fem servir; i el know-how d'adquisició
és el que canvia quan un ajuntament canvia de portal. Alhora, els derivadors no
són adquisició: sense ells el repositori no es pot construir i el desplegament
no pot publicar res.

**Conseqüències.** Les dades continuen aquí i versionades (és l'històric que
volem), però les escriu un motor que viu a ops. La ingesta al núvol, per tant,
necessita `MUNICIPIA_TOKEN` (PAT amb `contents: write` sobre aquest repositori)
per poder comitejar-hi: sense token, els workflows d'ingesta no fan res i tot es
fa en local. El paquet Python llegeix `MUNICIPIA_CAT` per saber on són les
dades, així el mateix motor val per als dos repositoris.

## 18. El graf de fonts per municipi

**Decisió.** Cada municipi té un fitxer `dades/portals/<slug>.yaml` amb els
nodes on publica —portal de l'AOC, web municipal, Gestiona, eTauler, sede,
datasets de l'AOC i Wayback— i les arengades que uneixen cada secció del
catàleg amb el node que li correspon: mètode (`dataset`, `enllac-manual`,
`crawl-web`, `wayback`), URL i confiança (`verificat` o `deduit`). El fitxer no
copia el catàleg: `base: cataleg` fa que les seccions sense arengada es resolguin
amb el mapeig global, i només s'hi escriuen les desviacions. El contracte és a
`dades/portals/README.md` i el model a `docs/graf-portals.md`.

**Per què.** La mateixa secció no viu al mateix lloc a tots els municipis:
Centelles publica les ordenances fiscals al web propi i Balenyà al portal. Un
directori de webs no ho pot dir. El graf és l'única peça que pot respondre "on
miro per a aquesta secció d'aquest municipi" sense tornar a investigar, i ho pot
fer amb la data i la confiança de cada dada. És per municipi perquè la resolució
és local, encara que el catàleg sigui global: el catàleg diu quin dataset toca;
el graf diu si en aquest municipi el document és al dataset, en un enllaç manual,
al web o enlloc.

**Alternativa descartada.** Una llista global d'URLs, una versió ampliada
d'`urls-municipis.json` amb totes les seus i tots els webs. Descartada perquè diu
on és el municipi, no on és cada secció; no pot guardar el mètode ni la
confiança; barreja municipis i s'ha de llegir sencera per saber què falta; i
convida a tornar a crawlejar tot el que ja sabíem.

**Conseqüència.** Cada municipi nou comença per escriure el seu graf, encara que
sigui per dir "base: cataleg i cap desviació". La ingesta el llegeix abans de
tornar a buscar i només crawleja el que el graf no resol. El que és `deduit` es
veu com a pendent, no com a fet. `urls-municipis.json` queda com a llavor del
directori, no com a graf.

## 19. La cerca és a tot el corpus i mira el text, no només l'índex

**La decisió.** La cerca té dos indexos i dos passos. Un índex per municipi
(petit, per acotar) i un índex global retallat en porcions per les dues primeres
lletres del terme (`npm run cerca:global`). El primer pas creua les paraules de
la consulta i dona els documents candidats; el segon baixa el text dels primers
resultats i els reordena: primer els que tenen la frase exacta, després els que
la tenen més vegades, i el fragment ensenya el paràgraf amb la pàgina.

**Per què.** L'índex invertit és de nivell de document i sense freqüències: diu
on és una paraula, no quantes vegades ni si la frase sencera hi és. Amb aquesta
informació, «josep maria» retornava sis mil documents on els dos noms apareixen
per separat (les signatures de les actes) i el fragment ensenyava un tros que no
hi tenia res a veure. El text és l'única font que pot dir si la frase hi és i en
quina pàgina.

**Alternatives descartades.** Carregar un índex global d'un sol fitxer (massa
pes: el corpus sencer són desenes de MB i creix); posar un servei de cerca al
darrere (trenca la promesa que tot és estàtic i gratuït, i afegeix una peça que
es pot caure); indexar frases senceres (explota el nombre de termes).

**Conseqüència.** El manifest global (tots els documents del directori) és el
que fa que la primera cerca a tot el corpus costi una mica més; per això no es
baixa en entrar a la pàgina sinó quan de debò es busca. Cada desplegament
reconstrueix els dos indexos: són generats i no es versionen.

## 20. El slug del portal no es dedueix del nom; es verifica

**Decisió.** El slug del portal de l'AOC es desa verificat a
`dades/urls-municipis.json` (`portal`, `portal_slug`, `portal_verificat`) i la
ingesta el llegeix d'allà. `npm run portals` (a `municipia-cat-ops`) el
comprova contra `seu-e.cat` i el desa.

**Per què.** El portal no segueix cap regla deduïble del nom: no porta guions
(«Vilanova de Sau» → `vilanovadesau`, «Sant Llorenç de la Muga» →
`santllorencdelamuga`), conserva els articles («La Vajol» → `lavajol`, «El Pont
de Bar» → `elpontdebar`), manté el guió propi d'alguns noms («Puig-reig» →
`puig-reig`) i, en set casos, el nom no hi té res a veure (`Caldes d'Estrac` →
`caldetes`, `Sant Cebrià de Vallalta` → `stcebria`, `Palau-solità i Plegamans` →
`palau-solitaiplegamans`).

Deduir-lo amb el mateix slug que fem servir per als noms de carpeta (amb
guions) donava 404 i el municipi sencer es comptava com a «sense portal»: 156
municipis descartats per aquest error. Cap dels 148 ingerits tenia el nom
compost — el símptoma que ho va destapar.

**Alternatives descartades.** Continuar provant variants del nom a cada
execució (lentes, i no troben mai els set casos sense relació); canviar el slug
de les carpetes locals pel del portal (trencaria les rutes de la web i l'històric
de git per un detall de presentació).

**Conseqüència.** `municipia-cat-ops/scripts/urls-municipis.mjs` no sobreescriu
un portal verificat; `ingesta.slug()` continua manant en els noms de carpeta i
`url_portal()` en les URLs. Dels 947 municipis, **944 tenen portal a
`seu-e.cat`** i **3 tenen portal propi** (Barcelona
`seuelectronica.ajuntament.barcelona.cat`, Terrassa `seuelectronica.terrassa.cat`
—amb `aoberta.terrassa.cat/normativa/` com a segona font— i Puigcerdà
`puigcerda.eadministracio.cat`), desats a `portal_propi` + `extra`. Aquests tres
necessiten una arengada `crawl-web` al graf de fonts; mentrestant queden a
`dades/ingesta-errors.json` amb el motiu.

El verificador té tres xarxes: candidats a partir del nom (prefixos d'article,
primera paraula, sense connectors, amb guions, `ajuntamentde…`), cerca del
`seu-e.cat/ca/web/…` dins la web municipal, i no esborrar mai un portal que
encara respon 200. Amb això la comprovació completa dels 947 dona 0 canvis.

## 21. La data d'actualització del portal és una dada, no decoració

**Decisió.** Cada pàgina del portal desa `data` (la que declara el peu de la
taula, `Actualització: 07/06/2017 | Font: Propi ens`) i `font_ens`. El resum del
municipi en treu `actualitzat`, `seccions_amb_data` i `seccions_antigues`, i la
fitxa ensenya quants anys fa que el portal no es toca.

**Per què.** És l'únic senyal de manteniment que dona l'ajuntament. Un portal
amb 69 seccions datades i 28 sense tocar des de 2019 diu més que qualsevol
índex de cobertura: pot tenir molta informació i estar abandonat, o poca i
estar viu. Sense la data, MunicipIA només podia dir «hi ha» o «no hi ha», i
confonia el forat amb el desert.

**El bug que ho amagava.** `ACTUALITZACIO` és un regex ancorat (`^…$`) pensat
per treure la línia del text, i es feia servir amb `.search()` sobre l'HTML
sencer: no podia casar mai. Tots els documents de `pagina-portal` tenien
`data: null`. Ara es busca amb un regex sense àncores (`ACTUALITZACIO_HTML`) i
es captura també la font.

**Conseqüència.** `scripts/repara-data-portal.py` (`npm run dates`) omple les
dates del corpus ja transcrit sense tornar a transcriure res: baixa la pàgina,
en treu el peu i reescriu la capçalera del `.md`. Respecta les reserves de la
recopilació (`dades/.reserves`) i escriu l'índex de manera atòmica, perquè pot
córrer mentre el recol·lector treballa.

`seccions_antigues` compta les pàgines amb data anterior a 2019: és un llindar
de treball, no una llei. El que importa és la data, no el tall.

## 22. Les taules del portal es transcriuen, siguin on siguin

**La decisió.** A més del text dels articles (`div.journal-content-article`), la
transcripció desa **totes** les `<table>` de la pàgina, en markdown, amb els
enllaços de cada cel·la. El contingut de la taula entra al `.md` de la pàgina
(compta com a text, entra a la cerca, es pot contrastar) i, a part, es passa pel
model de sessions.

**Per què.** Torà tenia 90 convocatòries de ple en una DataTable i el `.md` de la
pàgina tenia 759 paraules: només l'acord de ple del 2022. El portlet `101` de
Liferay (l'*asset publisher*) **no és dins de cap `journal-content-article`**, i
el parser només capturava dins d'aquell `div`. La pèrdua era estructural, no un
filtre de soroll: cap dels 15 PDFs de la taula es transcrigué. Amb les taules,
la mateixa pàgina passa a 12.389 paraules i 150 documents.

**Alternatives descartades.** Fer una excepció per al portlet `101` (el mateix
patró apareix en altres portlets i en webs que no són Liferay: el problema no és
el portlet, és que el contingut no és al lloc on el parser mirava). Desar la
taula només com a estructura i no com a text (llavors la informació no és
buscable ni contrastable, que és el motiu de ser del corpus).

**Conseqüència.** `ingest/municipia/taules.py` llegeix `<table>` de tot l'HTML,
descarta les taules d'una sola columna (maquetació) i sap dir si un enllaç és un
document. `taules.md` i `plens.py` en depenen.

## 23. Els plens són un tipus de dades propi, amb una plantilla de columnes

**La decisió.** Cada ajuntament publica els plens com vol, però **un ple és
sempre el mateix objecte**: algú es reuneix un dia, a una hora, en un lloc, per
tractar uns punts i deixar uns documents. La ingesta el desa a
`dades/plens/<municipi>/_index.json` amb un model únic (òrgan, número, data,
hora, hora de fi, lloc, tipus, ordre del dia, documents) i la web el publica a
`/municipi/<ine>/plens`, llegint només aquest índex.

La «plantilla» no és una llista d'ajuntaments ni un selector per municipi: és un
diccionari de sinònims d'encapçalament de columna (`Òrgan`, `Número de sessió`,
`Data d'inici de la sessió`, `Hora`, `Lloc`, `Tipus`, `Ordre del dia`,
`Documents`, `Acords`, `Enllaç`, `Assumptes`, `Punts del dia`…) i uns
normalitzadors de data, hora i tipus. Quan un encapçalament no es reconeix, **la
fila es desa igual** i l'encapçalament queda a `avisos`: així el recol·lector es
va nodrint del que troba sense que nosaltres hàgim d'anar afegint municipis.

**Per què.** Si el model visqués dins de `pagina-portal`, la web i la IA haurien
de saber com publica cada ajuntament. Amb un índex estandarditzat només han de
llegir un fitxer. I el número de sessió és l'únic que lliga la convocatòria amb
l'acta del mateix ple.

**Tres detalls que costaven sessions de més o de menys.**

1. **El mateix ple pot sortir dues vegades** amb el número escrit de dues
   maneres (`16/2022` a la taula d'actes i `2022/16` a la de convocatòries). Es
   fusiona comparant nombre i any, no text: Torà passa de 181 files a 162
   sessions sense perdre cap dels 137 documents.
2. **Dos documents el mateix dia no són el mateix ple.** Trenta decrets
   d'alcaldia del mateix dia s'haurien convertit en una sola sessió amb trenta
   documents. Només es fusiona si hi ha data **i** (òrgan **o** número).
3. **L'òrgan pot no ser enlloc de la fila.** Moltes taules no el porten i el títol
   de la secció sí (`Actes de Ple` → Ple). Deduir-lo fa que la convocatòria i
   l'acta del mateix ple es trobin.

Els documents es recullen de **totes** les cel·les de la fila (filtrats per si
són documents), no només de la columna «Documents»: hi ha taules que posen
l'acta a «Enllaç» i la deixa buida a la fila.

**Alternatives descartades.** Un extractor per ajuntament (no escala a 947 i
caduca a la primera mudança de plantilla); deixar els plens només al text del
`.md` (és llegible però no es pot ordenar, filtrar ni comptar); un model amb
camps lliures (la gràcia és que tots els municipis responguin el mateix).

**Conseqüència.** `ingest/municipia/plens.py` no té cap llista d'ajuntaments. Els
municipis ja ingerits es repassen amb `npm run repassa` (o
`refes-pagines.sh`, `SALTA_FETS=plens ORDRE=poblacio`), que a més descobreix els
PDFs de les taules que abans no es veien.

## 24. Què publica cada ajuntament, i el manteniment mesurat per proporció

**Decisió.** Cada municipi desa `per_tipus` (documents amb text de cada tipus) i
`tipus_dominant` (el tipus que en publica més, amb nom). Les estadístiques en
treuen dos blocs de portada: el volum per tipus a tot el corpus i **quants
ajuntaments tenen cada tipus com el més publicat**. La fitxa del municipi
ensenya el mateix repartiment en barres.

**Per què.** «Publiquen més actes de ple o ordenances fiscals?» té dues
respostes diferents i totes dues són útils: en volum guanyen els actes de ple
(13.819 documents en 144 municipis), però el tipus que quasi tots pengen és un
altre (les ordenances fiscals arriben al 92% dels portals amb dos o tres
documents). La segona pregunta és la que fa parlar un veí: el seu ajuntament
penja plens o només el mínim legal.

**El manteniment no es pot mesurar amb la data més recent.** El portal de l'AOC
refresca sol les seccions que venen de dades obertes: quan el recull acaba de
passar, tots els municipis amb data en declaren una d'avui. La data màxima diu
«actualitzat» de tothom i no distingeix res. El que sí que distingeix és
**quantes seccions amb data són anteriors a 2019**, que és el que l'ajuntament
ha de tocar a mà. Per això la portada reparteix els municipis per aquesta
proporció (cap de parada, fins a 1/5, d'1/5 a la meitat, més de la meitat) i no
per anys des de la data màxima.
La fitxa continua ensenyant la data concreta, perquè una secció de 2017 és una
prova que es pot citar.

**Conseqüència.** `NOMS_TIPUS` viu en un sol lloc, `web/src/lib/tipus.js`, i el
fan servir `indexa-web.mjs`, `estadistiques.mjs` i la web. Abans hi havia tres
mapes que divergien: un tipus nou sortia amb nom a una pàgina i amb
l'identificador a una altra. Un test comprova que cada carpeta de `dades/` té
nom visible.

## 25. Els workflows d'ingesta viuen només al repositori d'operació

**El que va passar.** Quan el motor d'adquisició va marxar a
`municipia-cat-ops` (entrada 17), els workflows `ingesta.yml` i
`ingesta-nuvol.yml` es van quedar aquí. Ja no podien funcionar: el primer pas
demana `ingest/` i `scripts/cua.mjs`, que aquest repositori no té ni ha de
tenir. La tanda programada de les 03:10 UTC hauria fallat cada nit sense que
ningú la mirés, perquè l'error surt en un repo que només hauria d'estar verd.

**Decisió.** S'esborren del repositori públic. Les còpies bones són a `ops`,
que és on viu el motor i on hi ha `scripts/cua.mjs`. El README i aquest mateix
fitxer ja deien que hi viuen allà; ara el codi també ho diu.

**Conseqüències.** Al repositori públic hi queden dos workflows i tots dos són
de producte: `ci.yml` (tests) i `desplega.yml` (derivats, tests, build i
Cloudflare Pages, a cada push i cada 12 h). Si algun dia cal ingerir al núvol,
s'engega des de `ops` i necessita el secret `MUNICIPIA_TOKEN` (un PAT amb
`contents: write` aquí).

**I el push del bucle local.** Si la ingesta al núvol o qualsevol altra cosa
puja un commit, el `git push` del bucle es rebota i, com que el bucle no torna
a llegir mai, es quedaria rebotat per sempre. Ara `publica()` reintenta un sol
cop amb `git pull --rebase --autostash` i, si el rebase no va, l'avorta i ho
deixa per a la tanda següent.

## 26. El planejament urbanístic no és de l'ajuntament: és del RPUC, i hi va a tots

**El problema.** La secció «Planejament urbanístic» del catàleg existeix a tots
els 947 municipis i és buida a gairebé tots: l'ajuntament no hi penja el POUM ni
les NNSS, perquè el planejament vigent es registra a la Generalitat, al Registre
de Planejament Urbanístic de Catalunya (RPUC). Sense això, la secció que més
distingeix un municipi d'un altre —què s'hi pot construir— no es pot ni llegir ni
cercar.

**Decisió.** S'ingereix el RPUC sencer, per municipi, i es desa com un tipus propi
(`planejament-rpuc`) que penja de la secció estàndard
`accio-de-govern-i-normativa/urbanisme/planejament-urbanistic`. Així tots els
municipis tenen el mateix bloc, amb contingut o sense, i no cal inventar una
secció nova per a uns quants.

L'API és la del propi portal (Angular), sense autenticació:

```
/RPUC-portal/rest/consulta/basica?municipi=<INE>      expedients que l'afecten
/RPUC-portal/rest/consulta/arbre?codiExpedient=<codi>  arbre de documents
/RPUC-portal/rest/consulta/documents?documentId=<id>   el PDF
```

**Què es desa.** Metadades de cada expedient (instrument, tema, rang, vigència,
data) i de cada document (nom, branca, enllaç al visor oficial del RPUC), i el
text del PDF quan en té capa de text. Els PDFs no es guarden mai (invariant 1).

**Dos detalls que estalvien molt d'espai i de feina:**

1. **Els plans supramunicipals es transcreuen un sol cop.** Un pla territorial
   afecta centenars de municipis; si es desés a cada carpeta, el mateix text
   pesaria 400 vegades. Els documents d'expedients que no són del municipi van a
   `dades/planejament-rpuc/_compartits/` i tots els índexs hi apunten.
2. **Primer metadades, després text.** La metadada és barata (tres peticions per
   municipi) i dona la base estructurada a tots els 947 de cop. El text és car
   (desenes de milers de PDFs, alguns de centenars de pàgines) i es fa per tandes,
   començant pels municipis ja ingerits. L'ordre és el que demana el producto:
   primer saber què hi ha, després poder-lo cercar.

**Conseqüències.** La fitxa de cada municipi ensenya els expedients que
l'afecten, quins són seus i quins són supramunicipals, i enllaça al visor del
RPUC, que és la font oficial. Quan el text s'ha pogut extreure, el document es
llegeix i es cerca com qualsevol altre. L'endpoint del RPUC és intern del seu
front-end: si canvia, es notarà perquè el crawler deixa d'escriure expedients.

## 27. Una norma no és un document: és una fitxa amb les seves publicacions

**El problema.** Mitja Catalunya penja la normativa al CIDO, el cercador de la
Diputació de Barcelona. La pàgina del portal diu «Ordenances fiscals per a
l'any 2026» i enllaca la fitxa; el text aprovat, però, no és a la fitxa: és a
l'anunci del butlletí, i la fitxa n'apunta set (aprovació inicial, definitiva,
correcció d'errades, modificació d'un preu públic...). Llegint només el portal,
aquell municipi semblava que no publiqués res.

**Decisió.** El motor desplega les fitxes del CIDO. Quan una pàgina del portal
o una fila d'un dataset apunten a `cido.diba.cat/normativa_local/<id>`, es
llegeix la taula d'adjunts de la fitxa i cada publicació (BOP de Barcelona, de
Lleida, de Girona, DOGC o tauler electrònic) passa a ser un document del
municipi, amb la seva data, el seu butlletí i la seva descripció. El text
s'extreu amb el mateix motor que la resta: si l'anunci és un PDF amb capa de
text, es llegeix; si és un escaneig, va a OCR.

**Per què així i no d'una altra manera.** La fitxa és el mapa, no el destí: no
es desa cap HTML del CIDO, només l'enllaç a la publicació oficial i el text
transcrit (invariant 1). I no s'inventa cap jerarquia nova: la publicació és un
document com qualsevol altre, de manera que la web, la cerca, el MCP i les
estadístiques la tracten igual que un PDF penjat al portal.

**Conseqüències.** Tres coses que abans no passaven: les ordenances fiscals tenen
una entrada per any i butlletí (el 2026 de Santa Maria de Palautordera en té set,
no una); les pàgines del portal que només eren un enllaç deixen de ser un forat;
i `sense-document` vol dir de veritat que la fitxa no té cap publicació, no que
no hàgim sabut seguir l'enllaç. El cost és que els identificadors dels documents
del CIDO canvien (abans penjaven de la fitxa, ara de l'anunci): és un canvi de
transcripció, i va en un commit propi.

## 28. Un enllaç a un butlletí oficial és un document, encara que la URL no ho digui

**El problema.** El motor decidia si un enllaç era un document mirant la URL:
extensió (`.pdf`, `.docx`...) o `/documents/` del portal. Però mitja Catalunya
no penja el PDF: penja l'anunci. `bop.diba.cat/anunci/4003270`,
`bop.diputaciolleida.cat/faces/.../donarEdicte/?id=2019_114_4170`,
`portaldogc.gencat.cat/.../PdfProviderServlet?documentId=...`: cap no té
extensió, tots porten el document a dins. Aquells documents no entraven mai al
corpus.

**Decisió.** A més del fitxer, compta com a document qualsevol enllaç a una font
oficial on viu el document: el BOP de cada diputació, el DOGC i el CIDO
(`FONTS_OFICIALS` a `extraccio.py`). Qui decideix si la URL és el document és el
contingut: si respon un PDF, és el document; si respon HTML, se segueixen els
seus enllaços fins al PDF.

**Què en queda fora, i per què.** El `boe.es`, perquè la llei de bases del règim
local i companyia són normativa de l'Estat: transcriure-les ompliria els 947
municipis amb la mateixa llei. I la closca del DOGC (`document-del-dogc`) i
l'eTauler, perquè són JavaScript i no s'hi pot llegir res; l'eTauler es queda
com a `sense-document` amb el motiu, que és informació.

**Conseqüències.** Un enllaç de més a un butlletí ja no és un forat; i una pàgina
que només enllaca l'anunci oficial deixa de comptar com a pàgina que «només
remet a un altre lloc», perquè el document és a dins. El cost és que el corpus
depèn d'un llistat de dominis: si una diputació canvia de domini, s'hi afegeix
una línia i es torna a passar.

## 29. Quan el dataset porta una fila per publicació, cada fila es queda la seva

**El problema.** L'expansió de les fitxes del CIDO donava per fet que el dataset
porta una fila per norma. Però hi ha ens que en porten una per publicació, totes
apuntant a la mateixa fitxa. Amb aquell supòsit, la fila de l'aprovació
definitiva es quedava el text de la inicial, amb la data de la definitiva: el
pitjor error possible, perquè el text és fidel i la data menteix.

**Decisió.** Cada fila tria la publicació amb la data més propera a la seva i
conserva el títol del dataset. Les altres publicacions de la fitxa s'afegeixen
amb la data i el títol del butlletí, i es deduplica per URL perquè les
expansions de les files següents no tornin a afegir el que ja hi és.

**Conseqüències.** Tres files del dataset que apunten a una fitxa de tres
publicacions donen tres documents, no nou. I el títol que llegeix una persona
(resum de l'ens) i el text que es transcriu parlen de la mateixa publicació.

## 30. El planejament s'ha de transcriure en dues passades: primer sense OCR, i la cua d'OCR és el resultat

**El problema.** El planejament municipal és el document que més distingeix un
municipi d'un altre, i és el pitjor digitalitzat: les NNSS dels anys vuitanta i
noranta són escaneigs. Provant-ho sobre municipis ja ingerits, el resultat va ser
contundent: a Centelles, 16 expedients propis i vigents i **cap** document amb
capa de text; a Castellfollit de Riubregós, el mateix. El text natiu que sí que
hi ha és el dels plans de la Generalitat (pla territorial, PDU), que sumen milers
de pàgines. Una passada «sense OCR» sobre el planejament propi, doncs, dona molt
poc text. Però no és feina perduda: és l'única manera barata de **saber quins
PDFs són escanejats**, i sense això la cua d'OCR és una endevinalla.

**Decisió.** Dues passades, en aquest ordre i sense barrejar-les.

1. **Text natiu** (`rpuc.mjs --tots --docs --propis --prioritari`): baixa el PDF,
   n'extreu el text amb pymupdf i desa `pagines` sempre, tingui text o no. Un
   document que en surt amb 0 paraules queda `sense-text` **amb el nombre de
   pàgines**, que és exactament el que necessita qui faci OCR després.
2. **OCR**: agafa aquests `sense-text` amb pàgines (els llistats a
   `docs/ocr-pendents.md`, que genera `npm run informa:ocr` a partir del mateix
   corpus) i els passa per Tesseract. No cal cap llista feta a mà.

**Per què no OCR directament a tot.** Perquè el 2-3% que té capa de text no
necessita OCR (és més lent i pitjor que el text natiu), i perquè el volum és
enorme: 83.597 documents als expedients vigents. Fer-ho tot seria mesos de màquina
per documents que no aporten res a un cercador.

**Què es transcriu primer, i per què això és la meitat de la feina.** Dins d'un
expedient de planejament hi ha de tot. Amb `--prioritari` només entren els
documents que poden contenir el text que obliga o l'explica: **normativa
(10.162 documents amb el «document unitari» i el «DUN», que són text refós) i
memòria (7.460)**. Queden fora 48.145 acords d'aprovació, resolucions i
notificacions, i 17.899 plànols, que són imatges i no tenen res a cercar. La
classificació viu a `classificaDocumentRpuc()` (`web/src/lib/tipus.js`) perquè és
la mateixa que ordena la secció a la web: si un títol nou queda mal classificat,
es canvia la regla i es regenera l'índex.

**El titular de l'expedient no es pot comparar amb `===`.** El registre escriu el
nom oficial («L'Ametlla de Mar», «Sant Carles de la Ràpita») i el directori el nom
curt («Ametlla de Mar», «Ràpita»): la comparació literal deixava **142 municipis
sense cap planejament propi**, i eren justament els que tenen NNSS antigues amb
article. Es compara normalitzat (sense accents, sense apòstrof, sense article,
acceptant abreujaments i entitats fusionades). Amb la regla bona, **942 dels 947**
tenen pla propi vigent; els 5 restants (Canejan, Meranges, Riu de Cerdanya,
Granyena de Segarra, Sant Guim de la Plana) els cobreix un pla plurimunicipal, que
compta com a vigent igualment.

**Conseqüències.** La secció de planejament deixa de ser una llista plana de 480
documents sense cap criteri: s'agrupa igual a tots els municipis (vigent, propi
anterior, supramunicipal) i dins de cada grup mana la normativa, després la
memòria i al final els plànols. I el text del planejament, quan arriba, arriba
amb pàgines: la cua d'OCR no és una llista d'opinions, és el que ha quedat buit.

## 31. El web municipal és una segona passada, no un rastrejador de webs

**El problema.** A molts ajuntaments el portal de transparència i el web de
sempre són dues caixes mig buides que juntes fan una de plena. Centelles és el
cas extrem: la pàgina d'ordenances fiscals del portal és sense-text, el dataset
només porta el resum anual (2025, 2026, 2027) i els 32 PDFs són a
`centelles.cat/ajuntament/informacio-oficial/ordenances-municipals`. Amb el
crawler mirant només el portal, aquell ajuntament no té ordenances.

**Decisió.** Una segona passada sobre les webs municipals (`pagina-web`), que no
endevina on mirar: llegeix les arengades `metode: crawl-web` del graf de fonts
del municipi i rastreja la pàgina que declaren. Tres regles la fan segura:

1. **Només la carpeta de la pàgina de l'arengada.** El menú d'una web municipal
   és a totes les pàgines i enllaca PDFs d'altres seccions. A Centelles, la
   capçalera porta les quatre guies turístiques: sense aquesta regla, la secció
   d'ordenances fiscals s'omplia de guies de màgia. I no s'accepten documents
   d'un altre domini: si un document és en un altre lloc, l'arengada ha
   d'apuntar a la pàgina que el publica.
2. **Només la branca, tampoc cap al directori pare.** D'`.../ordenances-municipals`
   no se surt cap a `informacio-oficial`, perquè el planejament urbanístic
   d'aquella mateixa web s'atribuiria a les ordenances.
3. **Si els documents són fora de la carpeta, error i no silenci.** L'arengada
   no pot quedar-se curta sense que ningú ho sàpiga.

**Alternatives descartades.** (a) Rastrejar el domini sencer i filtrar per
paraules clau: les webs municipals tenen milers de pàgines i la meitat no són
documents oficials; el resultat seria soroll amb aire de cobertura. (b) Guardar
els documents del web dins de `pagina-portal`: es perdria d'on surten, que és
justament el que fa auditable el corpus. (c) Un adaptador per plataforma
(WordPress, gestors de diputació): n'hi ha tantes com ajuntaments.

**Conseqüències.** Centelles passa de 3 resums anuals a 32 documents amb text
(111.792 paraules, 294 pàgines) a la seva secció, en un grup propi, «Documents
del web municipal», perquè es vegi que no venen del portal. Un municipi sense
arengada `crawl-web` no es toca: no saber on mirar no és el mateix que no
haver-hi res.

## 32. El text dels butlletins no és enlloc: el transcrivim nosaltres

**El problema.** Els anuncis del BOP són milers cada any. Si algú ja hagués
transcrit aquell text, fer-lo nosaltres seria duplicar feina; si no, és l'única
manera de tenir-lo.

**Decisió.** Comprovat font per font (`docs/fonts-butlletins.md`, 2026-12-13):
el que hi ha en obert és **l'índex, no el text**. El BOP de Barcelona publica
l'anunci com una pàgina amb el resum d'una línia i el PDF; el dataset de dades
obertes de la Diputació són RSS del butlletí del dia segmentats per emissor; el
CIDO dona la taula de publicacions de cada norma; el DOGC té text complet però
només de la secció 1 (normativa), no dels anuncis dels ens locals; el BOE té API
amb text però és normativa de l'Estat i queda fora a posta (decisió 28). Cap
repositori ni projecte publica el text dels anuncis del BOP.

Per tant: es transcriu el PDF, que és on viu el text, i de l'obert s'aprofita la
**descoberta** —el CIDO, els datasets de l'AOC i, si cal, el RSS diari del
BOPB— per no rastrejar el butlletí sencer.

**Conseqüències.** No es repeteix feina de ningú perquè no n'hi ha. I si algun
dia apareix un corpus aliè, l'adaptador és petit i va on avui es baixa el PDF:
abans de `extraccio.extreu_url`, mirar si l'anunci ja té text i desar-ne la
procedència. La idea de publicar nosaltres aquell corpus (per anunci, amb el
mapa anunci → municipi i la cobertura declarada) queda a
`docs/fonts-butlletins.md` com a línia de treball, no com a feina feta.

## 33. Un pla que afecta quatre-cents municipis no es transcriu quatre-centes vegades

**El problema.** El RPUC té 210.908 documents, però no són 210.908 documents
diferents: els plans de la Generalitat (pla territorial, plans directors, PDU)
surten a l'expedient de cada municipi que afecten, amb el mateix `documentId`. Si
cada carpeta de municipi en guardés el text, el mateix pla territorial seria al
disc 400 vegades, apareixeria 400 vegades a la cerca de cada municipi i 400
vegades al sitemap. I el pitjor: quan el registre publiqués una versió nova,
caldria tornar a transcriure el mateix PDF 400 vegades.

**Decisió.** Un document no propi (o d'un expedient plurimunicipal) es transcriu
**un sol cop** a `dades/planejament-rpuc/_compartits/documents/<id>.md`. L'índex
de cada municipi hi apunta amb `fitxer: "../_compartits/documents/<id>.md"`, de
manera que el text es llegeix des de Cadaqués o des de Barcelona sense cap còpia
al mig. `--religa` és qui fa aquesta lligadura: recorre els 947 índexs i assigna
cada document al `.md` que ja és al disc.

**Conseqüències.** Dels 210.908 documents del registre n'hi ha **1.481 d'únics**
(1.461 per transcriure): la resta són el mateix fitxer vist des de municipis
diferents. Els derivadors ho respecten: `indexa-cerca` i `publica` no posen els
compartits a l'índex ni al sitemap de cada municipi, perquè es troben per la
cerca global i el text s'obre des de la fitxa. I `--compartits` i `--ocr
--propis` no poden treballar el mateix fitxer alhora: el que acaba `sense-text`
guanyaria el text bo.

## 34. Les URL del RPUC no es desen: es reconstrueixen

**El problema.** Cada document del registre té tres URL (el visor de l'expedient,
el PDF i el fitxer intern). Posar-les a l'índex derivat són uns 40 MB de JSON que
repeteixen el mateix patró 210.000 vegades, i el bundle de la web els ha de
carregar.

**Decisió.** L'índex no desa cap URL del RPUC. L'`id` del document ja és
`RPUC-<documentId>` i el `codi` de l'expedient ja hi és: `pdfDe(doc)` i
`fontDe(doc)`, a `web/src/lib/dades.js`, en tornen el PDF i el visor. Són les
mateixes funcions que fa servir la web, el MCP i les proves, i no hi ha dues
maneres de construir la URL.

**Conseqüències.** L'índex derivat baixa de mida i el MCP pot citar la font d'un
POUM com cita la d'una acta. El risc és que el registre canviï el format de la
URL: llavors es canvia una funció i no 210.000 files. Les proves comproven que
l'`id` ben format dona les dues URL, i que un document sense expedient no en
inventa cap.

## 35. El planejament no és cobertura del portal

**El problema.** Quan el RPUC va entrar al corpus, la portada va passar a dir
«947 municipis ingerits de 947» i 1.155.494 pàgines. Les dues xifres eren
mentida: cap dels 947 tenia el portal llegit i 740.000 pàgines eren planejament.
Un municipi no és «ingerit» perquè tingui RPUC, perquè el RPUC el tenen tots.

**Decisió.** `scripts/indexa-web.mjs` separa el portal del planejament:
`nDocumentsRpuc` es resta de `documentsTotals` i `paginesTotals`, i el resum de
pàgines surt d'un `resumPortal` que no inclou `planejament-rpuc`. Un municipi
passa a «amb dades» quan té documents **del portal**. El planejament té el seu
propi agregat a `estadistiques.json` (`rpuc`: municipis, expedients, documents i
documents amb text) i la seva targeta a la portada i a `/mcp`.

**Conseqüències.** La portada diu el que és cert (uns 270 municipis de 947, unes
415.000 pàgines del portal) i el planejament es llegeix com el que és: una capa
que hi és a tots, no una fita assolida per uns quants. `per_tipus` tampoc no
barreja els dos mons: una secció de la fitxa és del portal, i el planejament és
una secció a part.

## 36. L'OCR no torna a demanar metadades: la cua és l'índex

**El problema.** La segona onada havia de saber quins documents són escanejats.
Tornar a preguntar-ho al registre és lent, i pitjor: el crawler de text i el
d'OCR podrien escriure el mateix índex alhora i trepitjar-se.

**Decisió.** `node scripts/rpuc.mjs --ocr` no fa cap crida de metadades. Llegeix
els 947 `_index.json`, agafa els documents `sense-text` **amb pàgines** i per
sota de `--max-pagines` (120 per defecte), els ordena per pàgines ascendents
(curts primer, per tenir senyal de seguida), baixa el `pdf` que ja consta a
l'índex i el passa per `scripts/rpuc-ocr.py`: pymupdf per pàgina, i si en surt
menys de 20 caràcters, rasteritza a 300 dpi i Tesseract `-l cat --psm 3`. El
`.md` queda amb `extraccio: "ocr"`.

Tres guardes la fan segura:

1. Si el `.md` de destí ja existeix, se salta (l'OCR no trepitja text ja bo).
2. Si l'índex ha canviat de `mtime` mentre es feia el document, no es desa: el
   crawler mana i la propera passada ho repesca.
3. `--propis` i `--compartits` no toquen el mateix fitxer alhora.

**Conseqüències.** La cua del planejament són **739 documents i 17.786 pàgines**
(els curts), resumible en tandes amb `--limit` i ampliable amb `--tots`. Un cop
feta, `--religa` reparteix el text a tots els municipis que hi apunten. El cost
mesurat és d'uns 5-6 segons per pàgina escanejada, i per això el pla és buidar-la
de mica en mica i no prometre un dia.

## 37. La cerca global de l'MCP no recorre el planejament

**El problema.** `municipia_cerca_documents` sense `ine` trigava **44 segons**:
l'agent demanava una paraula i el servidor obria 210.000 documents de
planejament, que són més que tot el portal.

**Decisió.** Sense `ine`, la cerca es queda al portal. El planejament (que és
gros i igual a tots) només s'hi inclou quan l'agent diu de quin municipi parla.
A més, la resposta té un topall de 3.000 fragments amb el camp `truncat`: un
resultat no pot ser una llista infinita ni una promesa que no es pot complir.

**Conseqüències.** La cerca global passa de 44 s a **1,3 s**, i un agent que vol
urbanisme fa dues crides (`municipia_cercar` i després la cerca amb `ine`), que
és exactament l'ordre que descriu `AGENTS.md`. El topall no amaga res: diu que ha
truncat i per on continuar.

## 38. La marca no porta blau

**El problema.** El primer esbós de la identitat tenia un blau fosc com a color
de suport. Amb el vermell de la senyera al costat, el conjunt llegia com a
blaugrana; amb el camp blanc, com un escut d'equip.

**Decisió.** Paleta tancada de cinc colors, tots de la senyera o del paper:
`#14120F` negre, `#FFCD00` groc, `#DA121A` vermell, `#F7F3EA` crema i `#FFFFFF`
blanc. **Cap blau**, ni com a gris de suport: si cal un to intermedi, es deriva
del negre. La senyera és camp groc amb quatre barres vermelles, sempre quatre.
Tipografia única, Archivo (800 al wordmark, 700 als títols, 400 al text).

**Conseqüències.** Els actius es generen des de `scripts/genera-identitat.mjs` i
no s'editen a mà; `npm run identitat` els torna a exportar i la CI comprova que
no quedin desfasats. Les normes d'ús (marge, mides mínimes, fons) són a
`identitat/README.md`, i qualsevol superfície nova ha de sortir d'aquí.

## 39. Una pàgina en blanc no és activitat, encara que porti data

**El problema.** La cobertura sortia alta en ajuntaments que no publiquen res:
el portal escriu una descripció fixa a cada secció (la mateixa a tots els
ajuntaments), i molts hi deixen només una frase de punter, una URL escrita tal
qual o el botó d'indicadors. Com que el peu «Actualització: dd/mm/aaaa | Font:
…» també hi és, aquelles pàgines comptaven com a text **i** com a manteniment.

**Decisió.** Tres regles, a `ingest/municipia/portal.py`:

1. **Navegació no és contingut.** Els paràgrafs que només són un enllaç o una
   URL es descarten abans de decidir. Les frases de plantilla de l'AOC
   («Les diverses formes de contactar…», «Dades que evaluen aspectes…») entren a
   la llista de punters genèrics.
2. **Una pàgina buida no compta com a data.** `resum_dates` mira només les
   pàgines amb `estat: extret`. Sense això, un portal abandonat sortia
   «actualitzat avui» perquè la pàgina buida d'actes de ple la refresca el
   dataset de la Generalitat.
3. **La data pròpia va separada de l'externa.** El peu diu qui alimenta la
   secció: `Propi ens` o una URL (CIDO, presidència, Hisenda, AOC). El resum
   desa `actualitzat_propi` i `seccions_propies_amb_data` a part d'
   `actualitzat`/`actualitzat_extern`: les pàgines que s'omplen soles des d'un
   dataset no diuen si l'ajuntament treballa.

**Conseqüències.** `estadistiques.json` té el rànquing `mes_actius` /
`menys_actius` i l'histograma `manteniment.per_any` (quants municipis van tocar
el portal per última vegada cada any, comptant només el que mantenen ells), que
és la base de la gràfica d'activitat. Les pàgines en blanc passen a
`pagina-buida` amb el `motiu` (punter o plantilla) visible a la fitxa de la
secció, i no compten a la cobertura. Al corpus: 863 pàgines més marcades com a
buides, 543.451 → 531.722 paraules de pàgina.

## 40. Una taula del portal és una taula, també dins del text

**El problema.** La pàgina del calendari de conservació de Santa Maria de
Palautordera té una graella de quatre columnes (codi, sèrie, TAAD i criteri) i al
document es llegia com una llista de paraules soltes: «Codi Classificació»,
«Títol sèrie», «TAAD»… una per paràgraf, i a més la mateixa taula sortia dues
vegades, la segona sense la fila de guions que fa que el markdown sigui una
taula. Una secció de transparència que ningú no pot llegir no és un document.

**Decisió.** Tres regles, a `portal.py` i `taules.py`:

1. **Dins d'una taula el text va a la cel·la.** El parser de blocs tallava el
   paràgraf a cada `<p>`, i dins d'una cel·la n'hi ha un per línia. Ara, quan hi
   ha una taula oberta, el text només omple la cel·la.
2. **Markdown vàlid o res.** `markdown_de` sempre escriu capçalera i la fila de
   guions (`| --- |`). Sense ella no és una taula, és text amb barres.
3. **Una empremta per no duplicar.** `signatura()` compara taules sense espais
   ni puntuació, perquè el parser de blocs i `taules.taules_de` veuen la mateixa
   i el document no ha de quedar duplicat.

Què fa de capçalera: la primera fila només si va tota en negreta (el portal marca
els títols amb `<td><b>`) o si hi ha `<thead>`. Si no, la capçalera surt buida.
Convertir la primera fila de dades en títol és pitjor que una franja buida: als
ajuts atorgats de Torà la taula passaria a dir que la capçalera és «Associació de
Joves | 850,00€». I una fila d'una sola cel·la en una taula ampla és un títol de
secció («Calendari d'accés»), no una fila: surt com a paràgraf.

**Conseqüències.** `MOTOR_PAGINA` puja a 5 i les pàgines es tornen a transcriure
(`scripts/refes-pagines.sh`). El visor deixa la taula ampla dins del marc i la
desplaça en horitzontal si no hi cap (`web/src/views/Document.vue`). I com que
una mateixa pàgina en blanc no és l'únic soroll del portal: el peu de navegació
(`#prefooter`) i el bloc de contacte (`accessdirecte_element`) ja no compten com
a contingut de l'ens.

## 41. Un PDF que surt a tres seccions es transcriu una vegada i es llegeix des de les tres

**El problema.** A Centelles, els quatre PDFs de l'inventari de béns estan
transcrits amb OCR (2.904, 505, 2.862 i 451 paraules) i, en canvi, la secció
«Inventari de vehicles oficials» semblava buida: només hi havia els enllaços. El
motiu és que el portal enllaca el mateix PDF des de tres seccions de patrimoni i
la ingesta es quedava el document a la primera que el crawler trobava
(`informacio-relativa-a-la-gestio-del-patrimoni`).

**Decisió.** El document té una secció de casa (`seccio`, on viu el `.md` i el
seu `id`) i una llista de les altres que l'enllacen (`seccions`). L'índex derivat
el reparteix a totes, i els comptes del municipi el compten una vegada: les
paraules i els documents amb text es deduïen per `ruta` i per secció de casa.

**Per què no es transcriu tres vegades.** Tres còpies del mateix text entrarien
tres vegades a l'índex de cerca del municipi, i el corpus és el que és perquè
cada document hi és un cop.

**Cost de canviar-ho.** Si algun dia un document ha de tenir metadades diferents
per a cada secció, `seccions` no n'hi ha prou i caldrà una entrada per secció.

## 42. Els derivats es fan en dues onades, i la cerca no rellegeix el text compartit

**El problema.** El desplegament trigava 18 minuts, i el pas que els gastava
(«Regenera els derivats») anava creixent sol: 3,6 minuts al matí, 17 a la tarda,
a mesura que el corpus s'omplia. Dues causes, totes dues de disseny:

1. Els cinc generadors anaven en sèrie (`indexa && publica && cerca &&
   cerca:global && estadistiques`) quan només hi ha dues dependències reals.
2. `indexa-cerca-global.mjs` llegia el text de cada document una vegada per
   municipi on consta. Amb el planejament del RPUC això són 43.709 ocurrències
   per a 785 fitxers: 9,4 GB llegits i tokenitzats on n'hi ha 1,5.

**Decisió.** `scripts/deriva.mjs` llança els generadors en dues onades —`indexa` i
`publica` alhora; després `cerca` i `cerca:global` alhora— i l'índex global
agrupa les ocurrències per fitxer: cada fitxer es llegeix i es tokenitza un cop i
els seus termes s'apunten a totes les ocurrències. Perquè les llistes de postings
continuïn sent creixents (el client les desxifra amb deltes), els documents que
comparteixen fitxer van seguits al manifest; l'ordre del manifest és intern i el
client només el fa servir per numerar els resultats.

De passada, la tokenització (`scripts/lib/termes.mjs`) fa servir una classe de
diacrítics literal en lloc de `\p{Diacritic}` (115 MB/s contra 36) i deduplica
abans de normalitzar. `tests/termes.test.js` comprova que els termes són
exactament els de `normalitza()`, amb documents reals del corpus.

**Per què no es pot encadenar.** `cerca` i `indexa` no comparteixen res; `cerca`
només necessita la sortida de `publica`. Encadenar-los no és més segur, només és
més lent. I `estadistiques` ja s'executa al final d'`indexa-web`, així que el pas
explícit que hi havia al workflow era una segona passada per res.

**Què costaria canviar-ho.** Res: `npm run indexa`, `npm run publica`… continuen
existint un a un. L'única cosa que no s'ha de fer és tornar a fer servir
`\p{Diacritic}` sobre el text sencer ni tornar a comptar ocurrències com a
fitxers.

## 43. El text servit no es pot quedar vell encara que la cache vagi de pressa

**El problema.** Es va tornar a transcriure el calendari de conservació de Santa
Maria de Palautordera (654 paraules amb el text duplicat i la taula trencada a
360 paraules amb la taula ben feta) i el web va continuar ensenyant la versió
vella. No era el desplegament: `main` ja tenia el text nou. Eren dues caches, i
les dues tapaven el mateix senyal:

1. La resposta de `/text/<ine>/<id>.md` sortia amb `max-age=3600`.
2. La crida a `raw.githubusercontent.com`, amb `cf: { cacheTtl: 86400 }`, també
   passava per la cache d'edge. Una retranscripció no es veia fins a l'endemà.

**Decisió.** La cache compartida de la resposta és de 30 segons i la del
navegador de dos minuts, i la URL que es demana al repositori porta la versió
del document (`?v=<paraules>-<pàgines>-<data>-<motor>`), que surt del catàleg.
La versió fa de clau: quan el text canvia, canvia la URL encaixada i la cache no
té res a servir.

**Per què no n'hi ha prou amb un TTL curt sol.** Amb 30 segons n'hi hauria prou
per a la resposta, però no per a la crida interna de 24 hores; i apujar-la a 300
no garanteix res: el text també pot canviar sense que canviï el recompte de
paraules. La clau ho resol sense haver de purgar res a mà.

**Cost de canviar-ho.** Si el catàleg deixa de portar `paraules`, `pàgines`,
`data` o `motor`, la versió s'empobreix i el text pot quedar-se vell fins que
caduca la cache. `tests/` no ho pot veure: és una propietat del catàleg, no del
codi de la funció.

**Correcció (13 de desembre).** `<paraules>-<pàgines>-<data>-<motor>` no era una
clau prou bona: `paraules` no canvia quan es corregeix una paraula per una altra
i, en els documents transcrits a mà, ni tan sols hi és. Les normes de Balenyà
van continuar sortint amb la nota de transcripció que ja havíem tret, amb el
mateix `0-232--municipia`. La clau és ara l'**empremta del fitxer**, que
`publica-text.mjs` calcula (sha256, 12 caràcters) quan escriu el catàleg: si una
paraula del `.md` canvia, la clau canvia, i si no canvia res no es torna a
demanar. Costa 20 segons de desplegament i fa impossible el cas.

## 44. Les files d'una taula del PDF es tornen a juntar en llegir, no al fitxer

**El problema.** El text de les actes de ple, dels calendaris de padrons i dels
pressupostos no ve d'una taula HTML: ve d'un PDF on cada fila és un paràgraf.
El que es desa al `.md`, doncs, té una línia en blanc entre fila i fila —i
markdown talla la taula a cada línia en blanc—, i el visor pintava una pila de
taules d'una fila. Són 1.713 fitxers amb 36.632 talls, i només se n'havia vist
un.

**Decisió.** `reflueix()` reagrupa els blocs que comencen amb una fila de taula
abans de netejar-los: si tenen les mateixes columnes i el bloc següent no torna
a obrir capçalera amb separador, és la mateixa taula. Es fa en llegir i no al
fitxer perquè aquí no hi ha cap error a la font: al PDF no hi ha taula, hi ha
frases. Amb la decisió 40 (una taula HTML del portal és una taula i es desa com
a taula) no es contradiuen: allà la taula existeix a l'origen i es desa; aquí no
existeix enlloc i es reconstrueix.

**Cost de canviar-ho.** El `.md` continua tenint les files separades, així que
qualsevol lector que no passi per `reflueix()` —el MCP, per exemple— veu les
files com a paràgrafs. Si algun dia molesta, es pot fer la unió al `publica` i
desar el text pla ja unit, però llavors el fitxer versionat deixa de ser la
transcripció literal del PDF.

## 45. Una fitxa oficial enllaçada no omple una secció

**El problema.** Els resums anuals d'ordenances fiscals del dataset de l'AOC no
porten el text: porten la data de publicació, si és vigent i un enllaç a la
fitxa del CIDO. `indexa-web` els comptava com a documents de la secció, i
seccions que només tenien aquests enllaços sortien com a `amb-dades`. És la
mateixa trampa que la plantilla del portal i el peu de contacte: una secció que
només assenyala on és la informació no és una secció transcrita. Eren 170
seccions de 170 municipis diferents, gairebé sempre les ordenances fiscals
d'ajuntaments petits, que així guanyaven un punt de cobertura sense tenir-ne cap
document.

**Decisió.** Un document `extern` (una fitxa oficial, no un text) es continua
llistant a la secció —el ciutadà hi ha de poder anar— però no compta per a
`amb-dades`. El recompte del capçal de la secció ja separa les dues coses
(«2 documents · 0 amb text»), i el resum del municipi només suma el que té
text. Per a comptar, un document ha de tenir `estat: extret`, `publicada` o
`duplicat`, i no ser `extern`.

**Cost de canviar-ho.** La cobertura de 170 municipis baixa (una secció de 135
cadascun) i la dels municipis petits és la que més ho nota, que és exactament on
la xifra era més enganyosa. Si algun dia es transcriu el contingut de les fitxes
del CIDO, aquests documents deixaran de ser `extern` i comptaran sols.

## 46. La cerca per nom és una expressió, no un AND de paraules

**El problema.** L'índex invertit és a nivell de document: diu que «josep» i
«maria» són al mateix document, però no si van junts. Buscar «josep maria»
retornava 13.875 documents —la majoria «Santa Maria de Palautordera» amb un
Josep a qualsevol pàgina— i el nom que la persona buscava quedava enterrat. A
més, les variants morfològiques es feien amb «la paraula sense l'última
lletra», i «maria» arrossegava «marit», «marina» i «marisc».

**Decisió.** Dues peces, totes dues al mateix índex:

1. **Parelles de noms propis.** `parellesDe()` (a `scripts/lib/termes.mjs`)
   desa com un terme més cada parella de paraules seguides que comencen amb
   majúscula («josep·maria», «santa·maria», «pla·territorial»), separades només
   per espais. No calen posicions de totes les paraules —multiplicarien l'índex
   per vint— i cobreix el cas que importa. El punt volat no surt mai del
   tokenitzador, així que no xoca amb cap terme normal.
2. **Variants de plural, no arrels.** `variantsDe()` (a `web/src/lib/cerca.js`)
   genera les formes regulars del català (ordenança/ordenances,
   pressupost/pressupostos, bonificació/bonificacions) i només les fa servir si
   són a l'índex. El prefix queda només per a les arrels escrites a mitges
   («bonific»), i només quan la paraula sencera no hi és.

La consulta prova primer l'expressió sencera. Si hi és, aquell és el resultat i
la interfície ho diu. Si no hi és, es busquen les paraules per separat i també
es diu. Amb cometes, l'expressió és obligatòria i no es cau a la cerca solta.

**Cost de canviar-ho.** L'índex creix unes desenes de MB (parelles) i el
desplegament uns segons. El que no es pot fer és prometre la frase quan la
paraula és en minúscula al text: la parella no hi és i es torna al AND, que és
el que la interfície explica.

## 47. Les estadístiques es calculen una vegada i les pàgines les expliquen

**El problema.** La portada tenia nou blocs de gràfics i el llistat de municipis
al final, després de tres pantalles de dades. Dues seccions mesuraven el mateix
(histograma de cobertura i nivells), una altra ensenyava un rànquing dominat per
municipis que gairebé no s'havien ingerit («99% de pàgines en blanc» amb un sol
document), i les xifres no quadraven: 56.676 documents al titular i 47.605 a la
suma per tipus, sense dir per què.

**Decisió.** La portada és el directori: capçalera amb quatre xifres, els nivells
de cobertura i el llistat per buscar. Les dades de context viuen a `/dades`, amb
una secció per pregunta i la mateixa estructura a totes (títol, nota, gràfic,
peu). `estadistiques.json` porta un bloc `xifres` amb els numeradors i els
denominadors ja calculats, i la diferència entre documents de conjunts de dades
i documents de la pàgina oficial. Els nivells es tornen a tallar amb la
distribució real (50/30/10/1): amb talls de 95 i 75, les dues primeres
categories eren sempre buides. Els rànquings de pàgines en blanc només inclouen
portals amb contingut; si no, classifiquen la nostra feina, no la del
ajuntament.

**Cost de canviar-ho.** `/dades` és una pàgina nova i `estadistiques.json` té
camps que abans no hi eren. Qui llegeixi el JSON directament (el MCP del
navegador) ha de fer servir `xifres` per a les xifres de capçalera.

## 48. La fusteria de pàgina es queda una vegada, al principi

**El problema.** Un PDF oficial repeteix a cada full el mateix capçal («Normes
Subsidiàries de Planejament de Balenyà»), el mateix peu del butlletí («Pàg. 3-5»,
«CVE 2020031915», «Data 12-11-2020», l'adreça del BOP), el número i la data del
DOGC o l'identificador digital del document. En un PDF de 200 pàgines, això són
1.000 línies que no diuen res de nou, allarguen el text i embruten la cerca: qui
busca «CVE 2020031915» el troba 40 vegades al mateix document.

**Decisió.** `ingest/municipia/furnitura.py` treu la repetició durant
l'extracció, i `scripts/neta-furnitura.py` la treu dels 64.000 fitxers que ja hi
havia (13.776 fitxers, 470.597 línies). La regla és estreta a posta:

- Només es miren les **vores** de cada pàgina (les tres primeres línies i les
  quatre últimes). Una frase que es repeteix al mig d'un text és contingut.
- La línia ha de sortir a la **vora del 60% de les pàgines** o més, i el
  document ha de tenir com a mínim quatre fulls.
- Es compara **sense els números** («Pàg. 3-5» i «Pàg. 12-5» són la mateixa
  línia), i es queda la **primera aparició**, que és al principi del document.
- No es toca res que comenci per `|`, `#`, `>` o guionet (taules, títols,
  cites, llistes) ni cap línia sense cap lletra: els números sols poden ser una
  dada del final del full.

**Cost de canviar-ho.** El recompte de paraules del text baixa (a Balenyà, unes
500 per document). `scripts/recompta-paraules.py` torna a comptar el que s'ha
tocat, perquè la fitxa i l'índex no diguin un número que ja no és. Un document
sense fusteria no canvia: el procés és idempotent.

## 49. El PDF es deduplica pel sha256, no pel nom ni per la URL

**El problema.** El mateix PDF arriba per camins diferents: dos ids del registre
per al mateix document adjunt a dos expedients, el mateix document publicat per
deu ajuntaments, o un PDF que ja s'havia transcrit a mà i que viu en un altre
tipus de `dades/`. El RPUC no calculava cap hash, així que la cua d'OCR hi
tornava: les 241 pàgines de les normes de Balenyà eren a la cua tot i que el
text ja era al corpus (transcrit a mà), i el web ensenyava el mateix pla dues
vegades.

**Decisió.** `scripts/rpuc.mjs` calcula el `sha256` del PDF abans de
transcriure'l (16 caràcters, el mateix format que la ingesta del portal) i el
desa a l'entrada. Abans de passar-hi Tesseract mira si aquell hash ja és al
corpus; si hi és, el document queda `duplicat`, amb `dins_de` apuntant a l'altre
i el motiu escrit. Les transcripcions a mà declaren `sha256_pdf` a la capçalera
perquè també comptin. Un `duplicat` no té fitxer propi però **no compta com a
feina pendent** (`resum.sense_text` el descompta), i el crawler no el torna a
baixar a cada passada.

**Cost de canviar-ho.** L'índex del RPUC porta un camp més per document (16
bytes). La deduplicació és per contingut: dos documents amb el mateix hash i
textos diferents no existeixen, però si mai n'hi hagués, el segon es marcaria
com a duplicat i caldria `--forca`.

## 50. Una pàgina d'una frase no és text, i una llista repetida no és plantilla

Dues coses que comptaven com a feina feta i no ho eren, i una reparació que va
fer mal.

**Una pàgina d'una frase.** El portal deixa publicada una pàgina per secció
encara que l'ajuntament no hi posi res: queda la frase «Tota la informació, al
web municipal», o una resposta d'una línia («no disposa de cap responsable de
comunicació»). Eren `extret` perquè tenien text, i `indexa-web` comptava
qualsevol `extret` com a `amb-pagina`: 1.487 pàgines de 3.574, el 41%, que
sumaven cobertura. La reparació anterior (netejar la plantilla) no les tocava
perquè no són plantilla sinó text propi, curt.

**Decisió.** `MIN_PARAULES_PAGINA = 25` a `portal.py`. Per sota, la pàgina queda
`sense-text` amb `MOTIU_MINIM` («només té una frase o un enllaç»): existeix, es
pot anar a veure, però no compta com a contingut. S'aplica a l'ingesta (motor de
pàgina 6), a la reparació del corpus ja desat (`scripts/neta-pagines-buides.py`,
a ops) i, com a segona guarda, a `indexa-web.mjs`: ni una dada antiga ni un
índex editat a mà no poden tornar a inflar la cobertura. Efecte: la cobertura
mitjana dels 282 municipis ingerits passa del 23,1% al 21,3%, el màxim del 67%
al 59% (Sora) i els municipis per sobre del 50% de 9 a 3. No és un descens
gran perquè la majoria d'aquestes pàgines eren en seccions que ja tenien
documents; el que canvia és que una secció amb només una frase ara diu
`pagina-buida` i no «amb text de la pàgina».

**I una lliçó.** La neteja de plantilla de la decisió 39 va esborrar 6.149
línies de 248 fitxers perquè un paràgraf idèntic a tres municipis comptava com a
plantilla. Entre elles hi havia «- El Ple.» i la taula de tècnics de l'ens: el
model de l'AOC és el mateix a tots els ajuntaments, però la llista d'òrgans i
els noms de la gent són contingut. El test `les pagines transcriuen el portal,
no la plantilla` ho va detectar i el commit es va revertir sencer.

Ara la regla és més estreta i no destructiva: mai no es toca una llista, un
títol ni una línia curta; de taules, només les que genera l'AOC com a
descripció de la secció (la del planejament, la del registre de tractament) i
mai una taula de personal. I una pàgina que, treta la plantilla, encara diu
alguna cosa seva **no es reescriu**: només es marca buida quan no queda res.
Si es torna a executar, dona el mateix resultat.

## 51. Una paraula per a cada cosa, i un badge només quan diu alguna cosa

**El problema.** La mateixa cosa tenia tres noms segons la pàgina («documents
transcrits», «documents amb text», «documents al corpus»), la fitxa del municipi
ensenyava la data de revisió en ISO mentre la resta de dates anaven en català, i
el llistat penjava 675 insígnies «Sense dades» seguides. A més, el mateix PDF
sortia dues vegades als resultats quan el portal el té en dues seccions
(`preparaGlobal()` deduplicava per id, i aquests dos fitxers tenen ids
diferents), i a la gràfica de manteniment les franges es deien «cap de parada» i
«fins a 1/5».

**Decisió.**

- **Vocabulari.** El corpus és «el text transcrit»; el que se suma és «documents
  amb text» i «pàgines transcrites». No es diu «documents al corpus».
- **El cinquè nivell es diu «Pendent»**, no «Sense dades»: el portal no és buit,
  és que encara no l'hem transcrit. I al llistat l'etiqueta no es pinta quan el
  nivell és aquest, perquè repetir 675 vegades el mateix no informa.
- **Un document, una entrada.** La deduplicació té dues claus: `id|títol|data`
  (el mateix fitxer penjat a diversos portals → «També al portal de…») i
  `municipi|títol|data` (el mateix PDF en dues seccions del mateix portal → es
  queda una entrada, sense nota). Amb la primera clau, «josep maria» passava de
  4.379 a 4.157 resultats i la primera pàgina deixava de repetir el mateix
  document.
- **Una sola barra d'eines.** Les pàgines amb filtres fan servir `.eines`,
  `.camp` i `.recompte` (definides a `styles.css`), i `.sr-only` viu allà i no
  copiat a tres components. A la secció, el camp de cerca no creix: un filtre de
  títol no ha d'ocupar mitja pantalla.
- **Les franges es diuen en paraules**: «cap secció aturada», «fins a una de
  cinc», «una de cinc a la meitat», «més de la meitat».

**Cost de canviar-ho.** Cap dada nova. El que canvia és el que es llegeix: menys
soroll a les taules i una sola paraula per a cada cosa a tot el lloc.

## 52. El que ja és a la cua d'OCR no es torna a baixar

**El problema.** La passada de text natiu del RPUC descarregava cada PDF a cada
volta. Amb 8.600 documents sense capa de text i 407.000 pàgines, això volia dir
tornar a baixar centenars de gigues d'escaneig que ja sabíem que no donarien
text, i la passada anava a 80 segons per municipi. A més, com que `rpuc.mjs` es
carrega en arrencar, un job que porta hores corrent reescriu els índexs amb el
codi vell: el 13-14 de desembre va deixar 2.416 documents que tenien el `.md` al
disc com a `sense-text` i va esborrar el `duplicat` de Balenyà.

**Decisió.**

- Si l'índex anterior ja té el nombre de pàgines d'un document `sense-text`,
  l'entrada es conserva i no es baixa res. Baixar només serveix per saber quantes
  pàgines té, i això ja ho diu.
- La capçalera del `.md` és l'única font de veritat de si un text és natiu o de
  Tesseract i de quantes pàgines fa. `--religa` la llegeix **sempre**, no només
  en lligar un document nou, i treu el `motiu` dels documents que ja tenen text.
- `--religa --forca` no salta els índexs escrits fa menys de quinze minuts, per
  poder recompondre just després d'aturar un crawler.

**Cost de canviar-ho.** La passada baixa de 80 s a 6 s per municipi. Els índexs
del corpus s'han de reescriure una vegada perquè `extraccio` i `motiu` quedin bé
(ho fa `--religa`). Els documents que ja tenien text no es tornen a baixar mai
més, i el que no es pot recuperar sense baixar és el `sha256` dels PDFs que es
van descarregar amb el codi vell: aquells no es deduplicaran fins que una passada
amb `--forca` els torni a llegir.

## 53. `main` es protegeix i els workers entren per una branca amb pull request

**El problema.** La feina automàtica (ingesta, OCR, crawlers) comitejava
directament a `main`, i la feina humana hi comitejava igual. Res impedia que una
sessió amb el codi vell, o un `git add -A` de pressa, deixés a `main` un índex
a mitges o 30.000 fitxers barrejats. Amb 407.000 pàgines d'OCR repartides entre
diverses màquines, el risc ja no és teòric.

**Decisió.**

- `main` té una regla de protecció: pull request obligatòria, una aprovació,
  converses resoltes, sense *force push* i sense esborrar la branca. **Cap actor
  pot saltar-se-la**, administradors inclosos: el que entra a `main` passa per
  una persona.
- Els workers **no empenyen a `main`**. Comitejen a la branca `dades`, que no
  està protegida, amb una clau SSH de desplegament del repositori (no el compte
  de ningú). El workflow `Recull de dades` posa `dades` al dia amb `main` i obre
  o actualitza la pull request.
- La pull request l'obre el bot i no el worker, perquè GitHub no deixa aprovar
  la pròpia pull request. Si la obrís el compte de la persona, mai no es podria
  aprovar.
- La fusió es fa amb **Merge commit**, no amb *Squash*: si s'escatés, `dades` i
  `main` divergirien i el recull següent arrossegaria conflictes a cada fitxer.
- La cua de feina viu fora del repositori (Worker + D1, `municipia-cua`) perquè
  el que ha de ser atòmic és la reclamació d'un municipi, i un `git push` no és
  una bona cua: cada reserva seria un commit.

**Per què la unitat de feina és el municipi.** `_index.json` és un sol fitxer
per municipi i no admet dos escriptors (decisió 52, regla 1). Reclamar el
municipi sencer fa que la regla es compleixi per construcció, i la mida és raonable:
mediana de 546 pàgines, uns vint minuts per tasca.

**Cost de canviar-ho.** Tota la feina automàtica queda pendent d'una aprovació.
Com que el volum de dades és gran, la pull request de `dades` és gran i no es pot
llegir sencera: es revisa pel resum de commits i pel fet que la CI i els tests
passen. Si algun dia es vol fusionar automàticament quan la CI estigui verda,
s'ha de treure l'aprovació obligatòria de la regla, i llavors `main` torna a
acceptar canvis sense ulls humans.

## 54. El manifest de la cerca global va partit en blocs

**El problema.** `text/tothom/index.json` portava una entrada per document
(`m`, `n`, `i`, `t`, `d`, `k`) perquè el navegador pogués traduir l'índex d'un
resultat en un document sense cap altra baixada. Amb 170.458 documents el fitxer
feia 26,9 MB. Cloudflare Pages no accepta cap fitxer de més de 25 MiB, i el
desplegament del 16 de desembre va morir amb `Pages only supports files up to 25
MiB in size` després de vuit minuts de regenerar derivats i construir el bundle:
tota la feina de la CI llençada per un sol fitxer.

No és un cas que s'hagués de resoldre posant el fitxer sota el topall un altre
cop: la ingesta encara ha d'afegir municipis i la segona onada d'OCR encara ha
d'afegir documents, així que el manifest havia de créixer.

**Decisió.** El manifest (`index.json`) queda petit: generació, municipis,
documents, porcions, `perBloc` i `blocs`. Els documents van a
`tothom/docs-<n>.json`, de 10.000 en 10.000 i en el mateix ordre que abans, de
manera que l'índex d'una porció continua apuntant al mateix document i el bloc
d'un índex és `Math.floor(i / perBloc)`. El navegador baixa només els blocs on
cauen els documents que han coincidit i els desa en memòria durant la sessió.

Dins de cada bloc, el codi INE i el nom del municipi van una sola vegada en una
taula i cada document hi apunta per posició. Eren 37 bytes repetits 170.000
vegades: el manifest passa de 158 a 102 bytes per document, un 35% menys, i el
bloc més gran fa 1,3 MiB.

**Per què no s'ha fet servir res més.** Comprimir no serveix: el topall és del
fitxer en disc, no del que viatja. Servir el manifest des d'una Pages Function
tampoc: el Worker no té el corpus. Retallar títols o dates sí que reduiria el
fitxer, però són el que fa que la cerca ordeni bé i el que es veu al resultat.

**Cost de canviar-ho.** Una consulta molt comuna («pressupost») toca gairebé tots
els blocs i acaba baixant el mateix volum que abans, repartit en divuit
peticions paral·leles i cachejables; una de concreta en baixa un o dos. El
generador i el client han de canviar alhora, i per això hi ha un test que
comprova que la suma de tots els blocs és exactament `manifest.documents` i que
cap fitxer de `tothom/` passa de 25 MiB. El desplegament també ho mira abans de
publicar, per no tornar a cremar vuit minuts de CI per res.

## 55. Les dades derivades surten del bundle

**El problema.** Fins ara `indexa-web.mjs` escrivia a `web/src/dades/`, i per tant
els JSON derivats eren *mòduls del bundle*: Vite els havia de resoldre, compilar
i empaquetar a cada build. Amb 947 fitxers de municipi més les taules, el build
importava 8.529 mòduls, passava dels 8 GB de heap (la CI va morir dues vegades
amb `Ineffective mark-compacts near heap limit`) i trigava 125 s en calent. Canviar
una dada obligava a recompilar-ho tot, quan el que ha canviat és un JSON.

**Decisió.** Els derivats van a `web/public/dades/` i es demanen amb `fetch` des
de mòduls petits (`web/src/lib/directori.js`, `estadistiques.js`, `resums.js`,
`ooff.js`). `web/public/` és còpia literal de fitxers: Vite no els mira, els
copia. El preu és que fa falta `top-level await` perquè les vistes trobin les
dades carregades en muntar-se, i això obliga a `build.target: 'es2022'` al
`vite.config.js` (el `es2020` per defecte el rebutja). El preu és petit i el
guany és que el build passa de 125 s i 8.529 mòduls a 4,6 s i 66 mòduls.

`ooff.js` és el cas extrem: abans feia `import.meta.glob` de les ordenances de
tots els municipis; ara la llista ve de `index.json` i cada fitxer es demana quan
cal, memoritzat en un `Map` de promeses. `estadistiques.json` (5,3 MB) i
`resum.json` (676 KB) només els baixen les rutes que els fan servir.

**Conseqüència per a qui llegeixi el codi.** A `web/src/dades/` ja no hi ha res;
si un `import` d'allà falla, és que s'ha quedat enrere.

## 56. Desplegament de dades i mètriques, separats

**El problema.** Cada push a `main` regenerava els cinc derivats. Dels 27 minuts
que trigava el desplegament (run 49978576212: checkout 1m42, derivats 21m11,
tests 1m13, build 2m05, pujada 41 s), vint eren `cerca` (629 s) i `cerca:global`
(1.216 s): els dos passos que més memòria i CPU demanen. L'ingesta fa un push
cada 20-30 minuts, o sigui que el web anava sempre mitja hora endarrerit i cada
push cremava 20 minuts de runner per recalcular uns índexs que gairebé no havien
canviat.

**Decisió.** Dues portes.

- `desplega.yml` (cada push): `indexa`, i després `publica` i `estadistiques`
  alhora. És el que depèn de `dades/` i és barat: 72 s en local, 80 en un runner.
  Després build i publicació.
- `metriques.yml` (cron cada 6 h i a mà): els cinc passos sencers, desa els
  índexs de cerca a la cau d'`actions/cache` i desplega.

Els índexs de cerca viatgen per la cau perquè `publica` esborra
`web/public/text/` sencer quan arrenca: la restauració va *després* de
`publica`, mai abans. La cau és un sol `tar` (uns 200 MB comprimits) perquè
`actions/cache` no accepta patrons, i el workflow de mètriques esborra les
entrades velles deixant-ne dues: la quota és de 10 GB i cada passada n'afegeix
una.

**Què queda desfasat, i per què no és incorrecte.** Entre una passada de
mètriques i la següent, la llista de documents d'un municipi i el percentatge de
cobertura són al dia, però la cerca no troba els documents nous. No dona
resultats falsos: cada `cerca.json` porta dins seu la llista de documents i les
referències hi apunten per posició, i el mateix passa amb el manifest de la cerca
global — que viatja a la cau amb els seus blocs `docs-<n>.json`. O sigui que la
fotografia és coherent amb si mateixa i només és més vella.

**Per què no s'ha fet cap altra cosa.** Fer els índexs incrementals (només els
municipis que han canviat) estalviaria encara més, però el runner arrenca sense
estat: caldria restaurar la sortida sencera de `publica` de la cau, i això és més
feina i més punts de fallada que recalcular-la en 54 s. L'optimització que queda
pels propers dies és el checkout (1m42 per 4,8 GB i 156.878 `.md`): mentre el
corpus sencer hagi de ser a disc per generar els catàlegs, el desplegament no
baixarà gaire més dels 4 minuts.

**Xarxa de seguretat.** Si un desplegament de dades no troba la cau (el primer
cop, o si s'esgota la quota), refà els índexs i els desa ell mateix: la cerca no
queda mai trencada, només triga un cop.

## 57. Els punts de documentació substitueixen el percentatge de seccions

**El problema.** La mètrica anterior era `(seccions amb documents + seccions amb
el text de la pàgina) / 135`. Tenia dos vicis que la feien mentir:

- **Comptava la plantilla.** Una secció amb només el text de l'AOC és la
  descripció de què hi hauria d'haver, no informació publicada. Un ajuntament que
  no penja res de res podia arribar al 100 % de cobertura només perquè les 135
  pàgines existien.
- **Tot pesava igual.** Una secció amb un document valia el mateix que una amb
  quatre-cents, i el volum del corpus no hi entrava enlloc.

El resultat era el que es veia a la web: municipis amb la insígnia de
«capdavanter» que no havien publicat pràcticament res, i municipis amb milers de
documents sense distinció. Bigues i Riells del Fai (08023) n'és el cas que va
fer saltar l'avís: sortia a dalt de tot amb zero documents transcrits, perquè el
seu resum tenia 2,5 milions de paraules del RPUC (que després es van separar a
`paraules_rpuc`) i moltes pàgines de plantilla.

**Decisió.** Un índex compost de quatre dimensions, cadascuna entre 0 i 1, en
**mitjana geomètrica**:

| Dimensió | Què mesura | Normalització |
|---|---|---|
| amplada | seccions amb documents | / 53 (màxim observat) |
| profunditat | documents per secció coberta | log1p / log1p(113) |
| volum | documents transcrits | log1p / log1p(1.644) |
| actualitat | anys des de l'última publicació pròpia | 1 fins a 1 any, 0,2 als 8 |

La mitjana geomètrica és la part que importa: amb una mitjana aritmètica, qui
destaca en una dimensió compensa les altres i el rànquing menteix. Amb la
geomètrica, un zero enfonsa el total, que és exactament el que volem dir. És el
criteri del *Handbook on Constructing Composite Indicators* (OECD/JRC, 2008)
per als índexs on les dimensions no són intercanviables.

Els sostres són la frontera observada al corpus el 2026, no un ideal: 100 punts
vol dir «com el millor portal que tenim». Els talls dels nivells (75 / 55 / 28)
són el p95, el p75 i el p40 de la distribució dels 947 municipis, comptant-hi els
que no tenen res: 43 capdavanters, 204 consolidats, 275 en marxa, 104 en primera
passa i 203 pendents.

**Què s'ha descartat, i per què.**

- **Normalitzar per població** (`documents per mil habitants` com a dimensió):
  els pobles de 38 habitants donen 7.718 documents per mil i el que mesuren és
  el soroll del denominador. Es queda com a dada de context a `/dades`.
- **Bandes per quantils calculats a cada build**: la insígnia ballaria entre
  desplegaments i la fitxa del municipi no tindria la distribució a mà per
  explicar-se. Els talls són fixos i documentats.
- **Un exponent de calibratge** (`score^1.5`) per fer baixar els valors alts: és
  un retoc que no es pot explicar. Si el rànquing no convenç, es canvia una
  dimensió o un sostre, no un exponent.

**Conseqüències.** `web/src/lib/puntuacio.js` és l'única font de la mètrica (la
fan servir l'índex, les estadístiques i les vistes). `coberturaDe()` queda com a
dada de context i només compta `amb_dades`: el percentatge de seccions cobertes
no és el rànquing. El planejament del RPUC continua fora de la puntuació (el
tenen tots els municipis) i té el seu agregat a part.

## 58. MunicipIA no és un servidor MCP: és un corpus per a models de llenguatge

**El problema.** Des del principi el projecte es va presentar com «un servidor
MCP»: la pàgina `/mcp`, l'enllaç «MCP» del menú, el `llms.txt` i la primera
porta d'`AGENTS.md`. Era una confusió de concepte. El que es vol és que la
informació dels ajuntaments la pugui llegir i citar una intel·ligència
artificial, perquè un secretari, un interventor, un regidor o un periodista hi
pugui preguntar «quines ordenances fiscals em falten», «a quants plens ha
assistit aquesta persona» o «quin dia es va parlar del pla d'igualtat». Això és
un model de llenguatge amb recuperació de documents al damunt del corpus, no un
protocol. I el servidor MCP que hi ha llegeix `dades/` d'un clon local de 6 GB:
cap usuari final no el pot fer servir.

**Decisió.**

- **Fase 1, ara: el corpus.** La prioritat és rastrejar els 947 municipis, tenir
  gairebé el 100 % del que publiquen, ordenat i al dia. La porta per a la IA és
  el text pla sense autenticació (`/llms.txt`, `/text/`), que qualsevol model
  pot llegir.
- **Fase 2, després: el model de llenguatge.** Preguntes i respostes amb la font
  citada (web, bot de missatgeria). Es treballa en una issue pròpia.
- La pàgina `/mcp` passa a ser `/agents` («Per a la IA») i explica el text pla i
  la fase 2. `/mcp` redirigeix a `/agents` perquè hi ha enllaços fora.
- `mcp/` es queda com a **eina de desenvolupament**: és la manera més ràpida de
  provar el corpus des d'un client d'agent i té tests que arrenquen el servidor
  de veritat. No surt a la web ni es presenta com el producte. Si a la fase 2 es
  decideix oferir un connector remot, partirà d'aquí; si no, s'esborra.

**Què no s'ha tocat.** Les decisions anteriors que parlen del MCP (37 i altres)
expliquen el que es va fer en el seu moment i no es reescriuen. El paquet
`@municipia/mcp`, `npm run mcp` i el job de CI continuen igual.

## 59. Ordenances fiscals: catàleg canònic, classificació versionada i vista estandarditzada

**El problema.** Les ordenances fiscals són el document que més vegades es
demana («quines ordenances té aquest ajuntament?», «qui té IBI?», «què li falta
a Balenyà?») i eren justament on hi havia menys estructura comuna. Cada
municipi les publica com vol —un dataset anual amb posicions `OF-01`…, PDFs al
web municipal, anuncis del BOP, o res— i els documents de les quatre fonts
(`ordenances-fiscals`, `pagina-portal`, `pagina-web`, `pagina-sede`) no tenien
cap camp que digués de quina ordenança parlaven. La resposta depenia de llegir
títols i endevinar; no hi havia ni una vista igual a tots els municipis ni una
manera de comparar-los.

**Decisió.**

1. **Un catàleg canònic versionat** (`cataleg/ooff.yaml`, issue #75): els codis
   que importen (IBI, IAE, IVTM, ICIO, IIVTNU, IEET, CE, OGGIR i les taxes i
   preus públics amb entitat pròpia), amb naturalesa, família, obligatorietat,
   base legal verificada al TRLRHL i expressions regulars d'`alias`/`exclou`.
   Els calaixos de sastre porten `generic: true` i no compten com a resposta
   específica.
2. **Un classificador determinista i compartit.** Les regles viuen al catàleg;
   el motor és `classifica.py` a `municipia-cat-ops` i el seu mirall
   `scripts/lib/ooff-classifica.mjs` aquí. Un joc d'or de 300 títols
   estratificats de les quatre fonts (`tests/fixtures/ooff-or.json`) fixa els
   llindars (precisió ≥95 %, cobertura ≥85 %) i es comprova als dos
   repositoris. El classificador desempata per la paraula de naturalesa del
   títol, resol les ordenances enllaçades per claus, i salta els resums de
   paquets («4 ordenances sobre impostos, 7 sobre taxes…»), que no diuen cap
   ordenança concreta.
3. **La classificació es desa a l'índex, no al text.** Cada entrada de
   `_index.json` porta `classificacio {codis, metode, versio_cataleg,
   confianca, fase, exercici, modificacio, butlleti}`. Així la vista no ha de
   classificar a cada build, els `.md` continuen sent transcripció fidel i el
   procés de refactorització és explícit: es puja `versio`, es passa
   `npm run classifica` (`--tots`) sobre tot el corpus i el test
   `tests/ooff-classificacio-dades.test.js` falla si queda qualque índex amb la
   versió vella. Aquest és el model que també caldrà per a les altres seccions
   (issue #77).
4. **Vista estandarditzada i matriu** (issue #76). `indexa-web` tradueix la
   classificació a `seccio.ooff`: per a cada municipi, una fila per codi del
   catàleg amb estat (`publicada`, `dins-anunci`, `nomes-modificacio`,
   `no-publicada`) i els documents; el registre antic de Balenyà (37 posicions)
   es conserva sencer al costat i es pot verificar. La mateixa passada genera
   `web/public/dades/ooff-matriu.json` (INE → codis publicats; ~13 KB) i
   `ooff-cataleg.json`; la ruta `/ordenances-fiscals` (`Matriu.vue`) permet
   cercar per municipi, comarca o ordenança.

**Què s'ha descartat.** Classificar a la vista (repetiria la feina a cada build
i no deixaria rastre de la versió del catàleg), desar la classificació dins
dels `.md` (barreja text i metadades derivades), i posar a la matriu els codis
genèrics (inflaria la cobertura amb «altres taxes» sense dir res).

**Conseqüències.** El catàleg i el classificador són el punt on s'afegeixen
regles noves quan aparegui un cas; no es toca la vista per fer-ho. Els tests
dels dos repositoris han de passar abans de fusionar un canvi de catàleg, i el
workflow d'ingesta continua classificant en escriure cada índex gràcies a
`classifica_index`.

## 60. Ordenances fiscals: intel·ligència documental sobre el text i catàleg versió 2

**El problema.** La classificació v1 mirava gairebé només el títol. Als
municipis reals el títol no sempre diu l'ordenança («Ord_22», «Ordenança fiscal
5», un enllaç truncat) i, quan sí que la diu, el document pot ser una cosa molt
diferent: el text propi de l'ordenança, un anunci que només la cita, un anunci
que porta el text complet annex, un resum anual o una ordenança reguladora que
no és fiscal. A més, el número que un ajuntament posa a la seva ordenança
(«Ordenança fiscal núm. 11») només té sentit dins d'aquell municipi i sovint la
ordenança publicada porta un altre número o un altre títol.

**Decisió.**

1. **El classificador llegeix el text sencer, no només el títol**
   (`analitza_document` a `classifica.py`). Neteja frontmatter, HTML i
   markdown, detecta encapçalaments i articles, troba mencions numerades
   («ordenança fiscal núm. X reguladora de…»), encapçalaments fiscals sense la
   paraula ordenança («IMPOST SOBRE BÉNS IMMOBLES», «TAXA PER…»), i continua
   les mencions tallades en dues línies. El mapa local número → codi es
   construeix per municipi amb totes les fonts alhora: només s'accepta si és
   unànime i, si dues ordenances es disputen un número, s'ignora.
2. **Cada document declara quin paper fa** a `classificacio.contingut`:
   `base` (text propi → `publicada`), `annex` (text complet dins d'un anunci →
   `dins-anunci`), `anunci` (només el cita → `referenciada`), `resum` (resum o
   paquet sense text propi) i `fora` (no és una ordenança fiscal, p. ex.
   ordenances de soroll, camins o administració electrònica). La rellevància es
   decideix per la substància fiscal del text, no perquè el títol digui
   «ordenança fiscal». El text sencer es classifica amb aquesta llista de
   papers, mai s'amaga una ordenança citada.
3. **El número local s'emmagatzema per codi** a `classificacio.numeros`
   (p. ex. `{"TX-RESIDUS": ["11"]}`), no al títol; la vista el mostra a la
   columna «Núm.». Quan el tema no encaixa amb cap codi específic però el cos
   diu clarament que és una taxa o un preu públic, va al calaix corresponent
   (`TX-GENERAL`, `PP-GENERAL`) amb el número local.
4. **Catàleg versió 2** (`cataleg/ooff.yaml`): s'han revisat i ampliat els
   àlies i les exclusions amb els casos reals del corpus (p. ex. «sala de
   vetlles», «terrenys de naturalesa urbana», errades d'OCR com
   «intal·lacions», «utilització d'espais», preus públics patrimonials) i els
   calaixos `TX-GENERAL`/`PP-GENERAL` porten `calaix: true`. La vista tradueix
   `contingut` als estats `publicada`, `dins-anunci`, `nomes-modificacio`,
   `referenciada` i `no-publicada`, esborra de la taula els `resum` i `fora`, i
   la matriu compta els codis amb text complet (`publicada` o `dins-anunci`).
   `indexa-web` deduplica els documents repetits de les pàgines del portal/web.
5. **El mateix procés de refactorització**: pujar `versio`, `npm run
   classifica`, `npm run classifica:comprova`, tests dels dos repositoris i PR.
   El test de dades continua sent el guardià que cap índex queda amb la versió
   anterior.

**Què s'ha descartat.** Assignar un codi només perquè el títol diu «ordenança
fiscal» (ompliria la taula de normes que no són fiscals), desar el número local
com un camp del títol (es perdria en canviar la font), i fer que la vista
decideixi la rellevància: això és feina del classificador i queda versionat a
l'índex.

## 61. L'OCR pendent és del portal, no del RPUC, i es fa a trossos

**El problema.** `docs/ocr-pendents.md` deia 2.157 documents i 13.209 pàgines
sense llegir (348 municipis). Semblava la mateixa feina que la cua de l'RPUC i
no ho és. El 21 de desembre es va reiniciar la cua `ocr` sencera (814 tasques)
per empaitar aquest passiu i el resultat va ser zero pàgines: cada tasca va dir
«0 documents, 0 pàgines amb OCR». El motiu és que `cua.mjs` encua el
planejament (`rpuc.mjs --ocr`), i tot el que surt a `ocr-pendents` és del
portal: pàgines de transparència, ordenances reguladores, actes, seu
electrònica. Són dues canonades diferents (`rpuc.mjs` i `municipia.cli`).

**Decisió.**

1. **El topall és per document i per passada**, no per corpus: `extraccio.py`
   fa OCR com a molt de `MAX_OCR_PAGINES` (150) fulls i `MAX_OCR_SEGONS` (900 s)
   per document. El que queda es marca `pendent_ocr` i el document torna a la
   passada següent: `sincronitza <ine> --reintenta`, que és el que fa
   `ingesta-loop.sh` a cada municipi. Per això el pendent baixa a poc a poc en
   lloc de desaparèixer, i per això una passada nova mai no ha de tornar a
   començar de zero.
2. **La cua de l'RPUC no s'hi ha de tocar.** Reiniciar `ocr`/`ocr-llarg` només
   val la pena quan hi ha documents del registre sense text; per al pendent del
   portal no fa res i gasta hores de no-ops. El senyal bo és
   `npm run informa:ocr` (que llegeix els `_index.json`), no la cua.
3. **Qui vulgui accelerar-ho** ho ha de fer sobre `municipia.cli`, municipi a
   municipi i amb un topall més alt (`MAX_OCR_PAGINES=600`), començant pels
   municipis amb més pàgines pendents a `dades/ocr-pendents.json`. No cal cap
   canvi al motor: el topall ja és una variable d'entorn.
4. **El repartiment de la feina pesada** segueix sent el de sempre: l'RPUC per
   la cua de D1 (una tasca per municipi), el portal pel recol·lector local
   (`npm run recull`), que és l'únic que sap recórrer un portal sencer sense
   trepitjar-se amb si mateix.

**Què s'ha descartat.** Comptar les tasques de la cua com si fossin el pendent
real (la columna `pàgines` d'una tasca és l'estimació del municipi sencer quan
es va encuar, no el que queda), i apujar `MAX_OCR_PAGINES` de manera global:
un sol PDF de 900 fulls escanejats bloquejaria un worker mitja tarda i la
resta del municipi no avançaria.

## 62. L'estat de les dades substitueix la puntuació composta (substitueix la 57)

**El problema.** La fitxa deia «Consolidat 62/100» alhora que «30 de 135
seccions» i «93 en blanc». El número sortia de multiplicar quatre factors amb
sostres que eren màxims observats, barrejant què publica l'ajuntament amb què
n'hem pogut llegir nosaltres (els errors del BOP baixaven la nota com si fossin
forats de l'ajuntament) i calculant-se dos cops amb «avui» diferents.

**Decisió.**

1. **Fora la puntuació composta.** S'elimina `web/src/lib/puntuacio.js` (i el
   seu test). Cap vista ni cap rànquing no combina dimensions.
2. **Quatre dimensions separades i explicables**, cadascuna amb el seu
   «Com es calcula» a la fitxa:
   - **cobertura** (ajuntament): de les 135 seccions, quantes tenen documents
     llegits, quantes només pàgina, quantes en blanc, quantes tenen documents
     que no hem pogut llegir i quantes no hem revisat;
   - **frescor** (ajuntament): per secció, la data de l'últim document contra
     la periodicitat del catàleg (al dia / endarrerit / aturat / sense data), i
     les sessions ordinàries del Ple contra el mínim legal de l'article 46.2.a
     LBRL (4 l'any fins a 5.000 habitants, 6 fins a 20.000, 12 per sobre);
   - **lectura** (MunicipIA): documents enllaçats únics, quants n'hem extret,
     per mètode, errors agrupats per host i motiu, OCR pendent i duplicats;
   - **fonts** (MunicipIA): quantes fonts oficials han aportat algun document.
3. **Al resum només hi ha quatre xifres** (`cob`, `fres`, `lect`, `fonts`) per
   al llistat i els rànquings. Cada dimensió s'ordena sola: no hi ha índex
   compost ni posició global. Els rànquings de `/dades` es filtren per franja de
   població i comarca.
4. **Tot es calcula un sol cop**, a `indexa-web` (`estat.json` per municipi),
   amb el mateix «avui» i la mateixa data de revisió. La vista només llegeix.

**Què s'ha descartat.** Un número de 0 a 100 amb una escala de nivells, encara
que sigui més fàcil d'ordenar: no es pot explicar en una frase i sempre compararà
amb el millor portal en lloc del que caldria publicar.

## 63. Les fonts oficials es publiquen a `fonts.json`

`indexa-web` genera `web/public/dades/<slug>/fonts.json` amb una fila per font:
`tipus` (`portal-aoc`, `dataset-aoc`, `sede`, `web-municipal`, `gestiona`,
`butlleti`, `plens`, `rpuc`), `id`, `nom`, `url`, `documents`, `amb_text`,
`errors`, `revisat`, `metode`, `confianca` i `seccions`. Els butlletins es
classifiquen pel host de la URL (BOP de Barcelona, Girona, Lleida, DOGC, CIDO).
El graf de fonts (`dades/portals/<slug>.yaml`) completa el mapa sense duplicar
les fonts ja calculades. `FontsDades.vue` pinta la taula, diu quan no hi ha graf
i separa el deute nostre («N documents del BOP de Girona encara no els hem pogut
obrir») del que publica l'ajuntament.

## 64. Els duplicats es compten un sol cop als derivats

`indexa-web`, `publica-text` i la cerca dedupliquen per `sha256` i per URL
dins del municipi, preferint sempre el tipus de dataset sobre les pàgines del
portal/web/seu. `publica-text` publica una sola `documents[]` per municipi (el
catàleg de `/text/<ine>/index.json`) i la cerca llegeix aquest catàleg, de
manera que no hi ha resultats repetits ni cal cap filtre a part.
`scripts/marca-duplicats.mjs` és l'eina d'una sola vegada per deixar escrit
`estat: "duplicat"` i `veure: "<tipus>/<id>"` als `_index.json` sense esborrar
cap text (per defecte només informa; `--aplica` escriu).

## 65. Novetats per municipi i fil Atom estàtic

`indexa-web` genera `novetats.json` (30 documents més recents amb data ISO
plausible, no futura ni posterior a la revisió) i `novetats.xml` (Atom) per
municipi, un Atom per comarca a `dades/comarques/<slug>.xml` i un resum global
`novetats-catalunya.json` amb la setmana en curs (des de dilluns fins a avui).
La portada en mostra els 10 més recents. Els fils són estàtics: no gasten cap
invocació de Function i es poden subscriure amb qualsevol lector RSS.

## 66. SEO: metadades per ruta, Function a `/municipi/:ine` i sitemap index

1. `web/src/lib/seo.js` concentra les metadades pures (títol, descripció,
   canonical, OG i JSON-LD `GovernmentOrganization` + `Dataset`) i el router
   les aplica a cada navegació; Municipi, Seccio, Document i Plens les refinen
   quan ja tenen el nom.
2. `functions/municipi/[ine].js` injecta amb `HTMLRewriter` el títol,
   descripció, canonical, OG i JSON-LD a l'HTML de la fitxa a partir de
   `dades/seo.json`, amb `Cache-Control` a l'edge. No genera cap fitxer al
   desplegament (topall de 20.000 fitxers).
3. `publica-text` genera `sitemap-index.xml` (i la còpia `sitemap.xml`),
   `sitemaps/pagines.xml` i un sitemap per província amb els documents en rutes
   SPA (`/municipi/<ine>/document/<id>`, no `.md`), amb `lastmod` real (data del
   document o del `revisat` de la font) i talls de 45.000 URLs.

## 67. Quota de Functions: `_routes.json` i cau de `/dades/*`

`web/public/_routes.json` fa que les Pages Functions només s'invoquin per al que
les necessita: `include: ["/text/*", "/api/*", "/municipi/*"]` i
`exclude: ["/text/*.json", "/text/*.bin", "/municipi/*/seccio/*",
"/municipi/*/document/*", "/municipi/*/plens"]`. Els comodins `*` de Cloudflare
cobreixen qualsevol nombre de segments i les exclusions sempre guanyen.
`_headers` dona `Cache-Control: public, max-age=300, stale-while-revalidate=86400`
a `/dades/*`.

## 68. Rendiment: fitxers petits i càrrega mandrosa

1. Les dues rutes grans (`Llistat` i `Municipi`) són mandroses i cap mòdul de
   `lib/` fa top-level await: cada vista demana el que necessita amb
   `carregaJson`, que comprova el `content-type` i cacheja la promesa.
2. `/dades/<slug>/index.json` (fins a 2,4 MB) desapareix: la fitxa llegeix
   `arbre.json` (135 seccions sense documents) i `estat.json`/`fonts.json`/
   `novetats.json`; les vistes de secció i document baixen una de les sis
   `families/<id>.json` (agrupades per família per no superar el topall de
   fitxers) i el catàleg de text.
3. `estadistiques.json` passa de 8,5 MB a uns 560 KB: una sola llista compacta
   de municipis amb dimensions, rànquings top-10 i plens per sota del mínim.
   `xifres.json` (un fitxer petit) dona les xifres de portada i `/agents`.

## 69. Model de dades: esquemes a la CI i slugs duals

`cataleg/esquemes/` té tres JSON Schema (draft-07): `_index.json`,
`_municipi.yaml` i `portals/*.yaml`. `scripts/valida-esquemes.mjs --des
origin/main --fins HEAD` valida només els fitxers de dades canviats a la PR
(`--tot` per al corpus sencer). Per posar-ho en marxa es van corregir les dades
amb errors reals (4 `ine` sense cometes, 3 `confianca: probable` → `deduit`) i
es van migrar els 2 INEs amb dos slugs (`cru-lles-…` i `vilaju-ga`) amb
`scripts/migra-slugs-duals.mjs`, que també pot afegir redireccions 301 a
`_redirects`. Ara zero slugs duals.

## 70. Plens: òrgan normalitzat i cronologia amb el mínim legal

`publica-text` afegeix `organ_normalitzat` (`ple | junta-govern | comissio |
altre`) a cada sessió de `plens.json` fent servir `normalitzaOrgan()`, que
només accepta «junta» com a paraula sencera (per no confondre «Ajuntament
Ple»). La fitxa i `/municipi/:ine/plens` mostren la cronologia per any i mes
(negre ordinària, groc extraordinària), filtren per òrgan normalitzat i només
compten les ordinàries del Ple per al mínim legal; la Junta de Govern no hi
compta. A `/dades` els municipis per sota del mínim surten amb redactat
prudent: diu el que consta publicat, no que no es facin plens.

## 71. Accessibilitat AA

Els contrastos i les zones tàctils compleixen AA: els textos no baixen de
4,5:1 (`--ink-faint` 4,99:1, i la vora forta ja no es fa servir per a text),
l'escala mínima puja a 0,75 rem, botons, enllaços de navegació, camps, files del
llistat i desplegables tenen 44 px d'alçada mínima, els enllaços externs porten
un avís per a lectors de pantalla (`EnllacExtern.vue`) i els marcapàgines dels
`summary` són els natius (cap `::before` que es llegeixi com a text).

## 72. Duplicats: una sola clau i un sol guanyador entre derivats

El `sha256` d'un document del portal pot arribar escurçat a 16 caràcters i el
del mateix PDF al dataset sencer: la clau de duplicat compara els primers 16
(`keyDe`, `clauDocument`, `clauDe`), i la URL es normalitza sense barra final i
en minúscules. `publica-text` i `indexa-web` trien el mateix guanyador (tipus de
dataset abans que pàgina; després tipus i id per ordre alfabètic) de manera que
la fitxa no enlaci cap id que el catàleg de text pla ha descartat. La coincidència
es va veure al 17212: el catàleg tenia `AP-2026-7b9810` i la secció enllacia
`AP-2026-a4ea59`, que el catàleg havia retirat com a duplicat.

## 73. Rendiment de la portada i la fitxa: res en sèrie abans del primer pintat

El criteri de la issue #69 és que la portada i la fitxa no baixin
`estadistiques.json` sencer (<300 KB inicials) i que el LCP de la fitxa en 4G
simulat sigui <2,5 s. Per aconseguir-ho:

- `resums-curt.json` (237 KB en lloc de 1,2 MB) substitueix `resum.json` a la
  portada i a la comparació de la fitxa; `Llistat.vue` en treu el directori
  (nom, comarca, província, població, xifres) i deixa de carregar
  `municipis.json` al bundle (90 KB comprimits menys a l'arrencada).
- Archivo viu a `web/public/fonts/` i `index.html` la precarrega: el canvi de
  tipografia no mou la capçalera ni torna a pintar el text gran (CLS 0, LCP
  estable). `@fontsource-variable/archivo` deixa de ser dependència.
- `functions/municipi/[ine].js` injecta `<meta name="municipia-slug">` (la
  fitxa no ha de demanar `dades/index.json` per saber el slug), precarrega
  `arbre.json` i `estat.json`, i amb `manifest.json` (de Vite) fa
  `modulepreload` del chunk de `Municipi.vue` i del seu CSS.
- La fitxa pinta amb `arbre.json` + `estat.json`; novetats, fonts i comparació
  arriben després (són més avall i no mouen res). A la portada, l'esquelet de
  les xifres ocupa el lloc des del primer pintat i «Aquesta setmana» va després
  dels exemples perquè, quan arriba, no empeny el que ja es veu.

Mesurat amb Lighthouse 12 a `wrangler pages dev` (mòbil 4G simulat): portada
95/100, LCP 2,3 s, CLS 0, 174 KiB; fitxa 98/100, LCP 2,2 s, CLS 0, 213 KiB;
totes les rutes amb accessibilitat, bones pràctiques i SEO a 100.

## 74. Fora el servidor MCP local

La decisió 58 ja va deixar clar que MunicipIA no és un servidor MCP sinó un
corpus per a models de llenguatge, i va mantenir `mcp/` com a eina de
desenvolupament. El que ha passat després ho fa inútil: la porta per a qualsevol
agent és el text pla HTTP, que no necessita cap client especial, i `mcp/` era un
segon lloc on mantenir consultes, esquemes i tests que ningú més no feia servir.
S'elimina `mcp/` (codi, README, workspace de `package.json`, script `npm run mcp`
i el seu test), el job de CI passa a dir-se `web` i la documentació deixa de
parlar-ne. Es manté la redirecció `/mcp → /agents` perquè hi ha enllaços antics
fora. Les decisions anteriors que citen el MCP són història i no es reescriuen.

## 75. SEO de les IA: que ChatGPT, Claude i companyia trobin i citin MunicipIA

La feina de SEO general (issue #70) i el corpus en text pla ja hi eren, però
faltava tot el que un model de llenguatge o un rastrejador d'IA mira abans de
llegir una pàgina. Es deixa estàndard i sense autenticació:

- **`robots.txt`** nomena un a un els rastrejadors i cercadors d'IA (`GPTBot`,
  `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`,
  `Claude-User`, `anthropic-ai`, `PerplexityBot`, `Perplexity-User`,
  `Google-Extended`, `Applebot-Extended`, `CCBot`, `meta-externalagent`,
  `Amazonbot`, `cohere-ai`, `MistralAI-User`, `DuckAssistBot`) amb `Allow: /`,
  a més del grup `*`.
- **`/llms.txt`** explica, a més del corpus, els resums per municipi, la fitxa
  en markdown, els feeds Atom, com citar i el manifest. Cada municipi té el seu
  **`/text/<ine>/llms.txt`** amb portal, compte de documents, adreces de lectura
  i els 20 documents més recents (generat per `publica-text`; 947 fitxers més,
  dins del topall de 20.000 de Pages).
- **`/.well-known/municipia.json`** és el manifest de descobriment: endpoints,
  formats, llicència CC-BY 4.0, citació, política de robots i compte del corpus.
- **`/municipi/<ine>.md`** torna la fitxa en markdown (mateixa Function que
  l'HTML; URL pròpia i no negociació per `Accept`, perquè la cau d'edge no
  barregi HTML i markdown). Les pàgines HTML incorporen `<link rel="alternate">`
  i `Link` headers cap al markdown, el catàleg JSON, el resum de text i
  `llms.txt`.
- **JSON-LD complet**: `index.html` porta `WebSite`, `Organization` i el
  `Dataset` del corpus; la fitxa hi afegeix `identifier` (INE), `sameAs` (portal
  i web oficial) i un `Dataset` amb `inLanguage`, `spatialCoverage`,
  `dateModified`, `keywords` i tres `distribution` (catàleg JSON, resum de text
  i fitxa markdown).
- **`_headers`**: tipus de contingut i CORS per a `llms.txt`, els resums per
  municipi i el manifest; `Link` headers a les pàgines que no passen per
  Function.
- La pàgina `/agents` documenta totes les portes i com citar.

Es verifica amb tests (metadades, `municipiMarkdown`, generació de `llms.txt`,
robots i manifest), `npm run build`, `npm test`, `wrangler pages dev` i
`curl` a cada URL nova. A la zona de Cloudflare (`municipia.cat`) es comprova
que el bot management no bloqueja res: `fight_mode: false`, `ai_bots_protection:
disabled`, `ai_training: disabled`, WAF apagat i `robots.txt` no gestionat per
Cloudflare, o sigui que mana el nostre.

## 76. Rastrejadors d'IA: cerca sí, entrenament no

La 75 va obrir la porta a tots els rastrejadors d'IA per igual. El 2026-12-26
es parteix en dos: els que **cerquen i citen** (benvinguts) i els que **només
entrenen models** (fora). El corpus continua sent obert i gratuït per llegir-lo
i citar-lo, però no és matèria primera il·limitada.

- **`robots.txt`** (`publica-text`): el grup `*` permet tot; `OAI-SearchBot`,
  `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`,
  `Perplexity-User` i `DuckAssistBot` tenen grup propi amb `Allow: /`;
  `GPTBot`, `ClaudeBot`, `anthropic-ai`, `Google-Extended`, `Applebot-Extended`,
  `CCBot`, `meta-externalagent`, `Amazonbot`, `cohere-ai`, `MistralAI-User`,
  `Bytespider`, `ImagesiftBot`, `Omgilibot` i `Diffbot` tenen `Disallow: /`.
- **Cloudflare** (zona `municipia.cat`, pla gratuït):
  `bot_management.ai_training = block` (els mateixos rastrejadors reben 403
  sense passar pel robots.txt), `crawler_protection = enabled` (laberint de
  pàgines enllaçades falses per als scrapers d'IA) i una regla de *rate
  limiting* a `/text/*` i `/dades/*` de 60 peticions per 10 s i IP (una regla,
  la del pla gratuït; `mitigation_timeout` ha de ser 10).
- **Canvia** un punt de la 75: el manifest `.well-known/municipia.json` ja no
  diu que tots els agents d'IA són benvinguts; nomena els de cerca i hi afegeix
  `entrenament: "no"` amb la llista.
- **S'hi podrà afegir** quan arribi la monetització: API amb clau i quotes,
  comptes d'usuari i plans per àmbit territorial (issue #85).


## 77. Frontend: menys xifres per pantalla, cerca a la portada i pàgines legals

El 2026-12-26 es fa una passada de disseny i de producte a tota la web. No és
un canvi de paleta ni de tipografia (la identitat no es toca) sinó de
jerarquia: cada pàgina ha de dir una sola cosa i les dades que no ajuden a
decidir fora.

- **Portada**: el cercador és l'acció principal i és a dalt de tot (formulari
  → `/cerca?q=`); l'entradeta i el cercador comparteixen fila. Les 3
  «portes» en targeta es queden en una línia de cerques freqüents i el bloc
  «Què mesura cada fitxa» marxa a `/dades`, que ja és el seu lloc. El
  directori passa de 8 columnes (codi, nom, comarca, població, documents,
  cobertura, frescor, lectura) a 4 (municipi, comarca, població, documents):
  les dimensions es miren a la fitxa i als rànquings, no en una taula de 947
  files. `?ordre=` antic (`codi`, `cob`, `fres`, `lect`) es llegeix com a ordre
  desconegut i no error.
- **Capçalera**: el símbol amb el nom i el lema («El que publiquen els
  ajuntaments»), la navegació amb Contacte com a botó, i a la pantalla petita
  la capçalera deixa d'enganxar-se (dues files sticky menjaven massa finestra).
- **Fitxa del municipi**: el codi INE baixa al peu; la comarca i la província
  són el sobretítol i la població no es repeteix (surt un sol cop, amb l'any).
- **Document**: les adreces del peu de procedència ja no es mostren senceres
  amb `overflow-wrap: anywhere` (feien manyoc): es veu l'amfitrió i el camí
  escapçat, amb l'adreça completa a l'enllaç i al `title`. La barra del
  verificador deixa lloc al peu (`body:has(.verificador)`).
- **Títols, dates i etiquetes**: fora el mono en majúscules
  (`text-transform: uppercase` + `letter-spacing`) que hi havia a les
  capçaleres de taula, als sobretítols i a les etiquetes: eren el tic que més
  feia llegir la web com una plantilla. El sobretítol (`eyebrow`) és una frase
  amb la barra groga al davant, i les dates de les llistes tenen amplada fixa
  perquè no es parteixin en dues línies.
- **Pàgines noves**: `/contacte`, `/avis-legal` i `/privacitat` (vistes
  mandroses, amb metadades a `seo.js`). L'avís legal diu que MunicipIA és un
  agregador, que la responsabilitat del tractament de les dades és de cada
  ajuntament, que les transcripcions són automàtiques i que cada document
  enllaça la font oficial; també com demanar la supressió d'una dada. La
  privacitat diu què es tracta (registres tècnics de Cloudflare, correus
  rebuts, `localStorage` dels visitats) i els drets. Els textos els ha de
  revisar el propietari abans de donar-los per tancats (issue #86).
- **Correus ofuscats**: `Correu.vue` munta l'adreça al navegador
  (`onMounted`) i els comptes són dins del component, partits; l'HTML del
  servidor només porta la paraula «contacte». Els comptes són
  `nexus@municipia.cat` (incidències i supressió de dades) i
  `info@municipia.cat` (general i col·laboració), i falten per crear a
  Cloudflare Email Routing.
- **Peu**: tres columnes (projecte i llicència CC BY 4.0, explora, contacte i
  legal) amb la procedència del directori (`meta.json`) a sota.
- **Textos de la interfície**: es retallen les explicacions que repetien el
  que ja diu el títol; les notes de secció es queden en una frase.

Es verifica amb `npm run build`, `npm test`, i una passada de captures en
escriptori i mòbil (portada, fitxa, secció, document, cerca, contacte, avís
legal, privacitat) amb `agent-browser` sobre `vite preview`.


## 78. La web no enllaça el repositori i els correus no es poden copiar

La 77 va publicar el contacte amb el correu muntat al navegador, però el text
de l'adreça encara es podia seleccionar i copiar, i la web enllaçava el
repositori de GitHub des del peu, des de la pàgina de contacte, des de l'avís
legal i des del `sameAs` del JSON-LD. El 2026-12-26 es treu tot rastre del
repositori de la part pública i es tanca del tot la porta als correus.

- **Fora GitHub de tot el que serveix la web**: peu, pàgines de contacte, avís
  legal i privacitat, `sameAs` del JSON-LD de `index.html`, el manifest
  `.well-known/municipia.json` (es queda només `contacte: /contacte`) i
  `llms.txt` (on el 403 del `pages.dev` ja no remet a cap altra adreça). Els
  `User-Agent` que la web envia als portals oficials diuen
  `MunicipIA/0.1 (+https://municipia.cat)`. El repositori continua sent públic
  i la Pages Function de `/text/` continua llegint el corpus d'allà: és codi de
  servidor, no surt a cap pàgina.
- **Fora el pla B de desenvolupament cap a `raw.githubusercontent.com`**:
  `web/src/lib/text-fetch.js` ja no coneix cap adreça externa. El text en
  desenvolupament el serveix un middleware de `vite.config.js` que fa la mateixa
  feina que la Function de producció llegint el corpus local.
- **`Correu.vue` ja no pinta l'adreça**: és un botó que construeix el `mailto:`
  en el moment del clic, amb els comptes guardats com a codis de caràcter i
  partits. No hi ha text amb l'adreça ni cap `href` al DOM, i el bundle no
  conté l'adreça en clar. A la pàgina de contacte els botons són l'acció
  («Escriu-nos sobre una incidència» i «Escriu-nos un correu»); a la privacitat
  i al peu són enllaços-botó. Els textos legals ja no nomenen les adreces: hi
  apunten la pàgina de contacte.
- **Cost**: qui faci servir un webmail sense programa de correu configurat no
  tindrà el botó resolt; el text de la pàgina de contacte ho diu clarament («els
  botons obren el teu programa de correu amb l'adreça ja posada»). És el preu de
  no deixar l'adreça a la vista, i s'accepta.


## 79. Fora el trencament de paraules forçat a tota la web

El disseny de la 77 va deixar propietats que trenquen el text a mig mot o que
retallen les línies per quadrar-les: `text-wrap: balance` als títols,
`text-wrap: pretty` a les entradetes i notes, `overflow-wrap: anywhere` a la
fitxa, al detall de fonts i a la citació, i `overflow-wrap: break-word` a les
taules dels documents. El 2026-12-26 es treuen totes. El text torna a fer el
salt de línia natural, només entre paraules.

- **Cap propietat de trencament a `web/src`**: ni `text-wrap`, ni
  `overflow-wrap`, ni `word-wrap`, ni `word-break`. També es corregeix el
  `white-space: normal ch` invàlid de la matriu d'ordenances, que era un valor
  que el navegador descartava.
- **Els contenidors s'adapten al contingut, no al revés**: les fitxes de
  dades generals (amb adreces senceres de MUNICAT, visors i seus) van dins d'un
  marc que es desplaça horitzontalment si no hi cap; la citació de `/agents`
  baixa de cos i també té desplaçament horitzontal de reserva. Les taules
  grans ja tenien el seu marc amb `overflow-x: auto`.
- **Els documents transcrits** mantenen el seu format de lectura, però tampoc
  no cal forçar-hi el trencament: les taules ja es desplacen dins del marc.
- Es verifica amb `rg` (cap declaració a `web/src`), `npm run build`,
  `node --test tests/seo.test.js tests/publica.test.js` i una passada de
  captures en escriptori i mòbil comprovant que no hi hagi desbordament
  horitzontal de pàgina.


## 80. El detector de plens mira la convocatòria, no només el mínim de l'any

El 2026-12-27 es revisa Balenyà perquè l'usuari troba a faltar plens. No és
cap fallada de la ingesta: el portal de l'AOC (`agn-ag-actes-de-ple`) i la
pàgina «Actes de Ple» acaben al ple del 25 de maig de 2026, i la web municipal
(`balenya.cat/ajuntament/ple-municipal`) també; els dos PDFs de les actes del
30 de març i del 25 de maig que enllacen ja donen 404. El que sí que publica
l'ajuntament són les convocatòries: 27 de juliol, 28 de setembre, 26 d'octubre
(extraordinari) i 30 de novembre de 2026, totes al portal. L'ajuntament convoca
el ple i no penja l'acta.

**Per què no s'havia detectat.** El senyal que hi havia era el mínim legal de
l'article 46.2.a LBRL (`plens_any < plens_minim`), que a Balenyà dona 3 de 4.
Però `scripts/estadistiques.mjs` publicava `llista: plensNoArriben.slice(0, 20)`
i Balenyà quedava fora de les vint primeres (hi ha 490 municipis per sota del
mínim); el web, a més, només en pintava deu. El que faltava de debò era un
senyal que miri el que el portal diu de si mateix: si hi ha convocatòria de
Ple posterior a l'última acta publicada, la sessió s'ha convocat i l'acta encara
no ha arribat. Passa a 105 municipis de Catalunya, 48 amb acta publicada i
convocatòria posterior (Balenyà, Roda de Ter, Malla, Tavertet, Vidrà, Puig-reig,
Franqueses del Vallès...).

Què canvia:

- **`estat.json`** (frescor dels plens): `ultima_convocatoria`,
  `ultima_acta`, `convocatoria_sense_acta` i la llista de les sis últimes
  `convocatories_sense_acta`. La data de la convocatòria surt del camp `data`
  i, si el portal només hi posa l'any (Balenyà hi posa «2026»), del títol
  («Convocatòria Ple 27 de juliol 2026»): `dataDeTitol()` i
  `dataDeConvocatoria()` a `scripts/lib/estat-municipi.mjs`.
- **Una convocatòria no és una sessió.** L'índex de plens (`dades/plens/`) ja
  aplega les convocatòries com a sessions (origen `taules`). Fins ara
  comptaven per al mínim legal i per a «l'últim ple publicat», cosa que inflava
  la xifra de Roda de Ter, Sant Vicenç de Torelló, Malla, Tavertet i Vidrà.
  `teActa()` (`web/src/lib/estat.js`) separa les dues coses: una sessió compta
  si té document d'acta (una sessió fusionada convocatòria+acta també compta).
  El mínim legal de `estat.json` i la cronologia de `Plens.vue` només compten
  sessions amb acta; les convocatòries continuen sortint a la llista de sessions.
- **`estadistiques.json`**: la llista de `plens.llista` ja no es talla a 20, i
  hi ha un bloc nou `plens.sense_acta` amb `llista_sense_acta` (els municipis
  amb acta publicada primer, ordenats pels dies de forat; els que només tenen
  convocatòries al final).
- **`/dades`** té un bloc nou «Convocatòries de Ple sense acta publicada», amb
  la barra en dies entre l'última acta i la convocatòria, i el peu diu que és un
  senyal i no una acusació (l'acta s'aprova a la sessió següent). La fitxa del
  municipi ho diu a la frase dels plens: «Després s'ha convocat el Ple del X i
  l'acta encara no consta publicada al portal».
- **Proves**: `tests/estat-municipi.test.js` cobreix `dataDeTitol`,
  `dataDeConvocatoria`, el forat (amb Balenyà) i que una convocatòria no
  compta com a sessió.

## 81. El BOP de Girona es baixa per un mirall propi, no per la IP de casa

Els 57.000 errors de `ssl4.ddgi.cat` no eren una caiguda del servei. El 16/12 a
les 20:10 UTC el BOP de la Diputació de Girona va començar a tancar la connexió
amb `connection refused` —després de 1.500 peticions en un dia des de la mateixa
IP— i el tallacircuits ho va convertir en 57.000 documents perduts: 39.000 a
`pagina-portal`, 23.000 a `pressupost`, 11.000 a `calendaris-padrons` i la resta
repartits. Des d'una altra xarxa el mateix PDF respon 200.

La sortida no és reintentar més fort ni esperar que torni: és **demanar-ho des
d'una altra xarxa, amb compte i amb un sol amfitrió**. El mirall és un Worker
propi (`municipia-mirall`, a `municipia-cat-ops/mirall/`) amb tres límits:

1. **Un sol amfitrió permès** (`AMFITRIONS`). Afegir-ne un és una decisió.
2. **Testimoni obligatori** (`x-mirall`): no és un proxy obert.
3. **Ritme baix**: el repàs va amb dues peticions alhora i pausa per amfitrió,
   perquè el que va fer saltar el tall va ser el volum.

L'URL que es desa al corpus continua sent l'oficial de l'origen; el mirall
només canvia a qui es demana. El semàfor, el registre i el tallacircuits també
continuen sent del host de l'origen, però un host que surt pel mirall **no** es
queda bloquejat per la via directa: el bloqueig és persistent i, sense això, el
mirall no s'arribava a provar mai (va passar en la primera tongada).

Wayback no serveix per a això (0 de 25 mostres), i `dibaaps.diba.cat` és un
altre cas: el host respon, però els URLs de 2004–2011 donen 404 d'IIS perquè
l'arxiu ha canviat de lloc. Allò no es recupera amb cap mirall.

De passada, l'auditoria del conjunt (`scripts/audita-corpus.py` a ops) ha
trobat 1.100 entrades repetides en 36 municipis: el dataset de vegades porta la
mateixa fila dos cops (Artes 08010 té el calendari de padrons tres vegades) i
l'índex la desava tres vegades. Ara es deduplica per id abans de processar i en
escriure l'índex.

## 82. El que l'auditoria del conjunt veu i un sol worker no

Una passada de `scripts/audita-corpus.py` (a ops) mira el corpus sencer, no un
municipi: compara el `resum` de cada `_index.json` amb les seves entrades, els
`.md` amb els índexs i les dates amb el calendari. Sobre 1,5 milions de
documents i 32.652 índexs va deixar cinc coses, cap greu i totes reals, que cap
worker podia veure tot sol:

1. **196 entrades repetides al web de Tremp (25234).** Quan totes les arengades
   d'un municipi cauen (12 amb 503 el 27/12), els documents de l'índex es
   conserven i el descobriment per sitemap torna a proposar els mateixos
   enllaços: la mateixa fila entrava dues vegades. `web._unics_per_id` deixa una
   fila per id abans d'escriure l'índex, amb preferència per la que té text.
2. **Dates amb l'any a zero** («0018-10-18» a Albesa, «0011-02-10» a Palamós,
   «0005-12-21» a Tivissa): les dades obertes i el RPUC donen l'any amb dos
   dígits encoixinat a zero. `dates.normalitza_data` el llegeix com del segle
   XXI i descarta el que continua sent impossible. El mínim d'una data ja
   desada és 1950 (un PGOU de 1976 és un document de debò; el 1979 de
   `dates.ANY_MIN` és només per a dates tretes del text).
3. **Un espai codificat no és una data.** `acta%2027-01-11` a l'acteca de
   seu-e és «acta 27-01-11», però el parser hi llegia el 2027-01-11: 114 actes
   amb data de l'any que ve. `dates.data_de_url` desfà el percentatge abans de
   mirar la URL, i els límits de les dates miren només els dígits, perquè una
   lletra enganxada (`Acta Ple 2016-04-07E.pdf`) tampoc no amagui la data. Al
   corpus, 583 dates que havien quedat només amb l'any es van restaurar i més de
   21.000 que només en tenien l'any van passar a data completa quan la URL la
   dona.
4. **El resum del RPUC comptava els errors dins de `sense_text`**: 12 municipis
   deien 97 sense text quan eren 94 i 3 errors. Ara `errors` és un camp propi.
5. **87 carpetes de `pagina-sede` sense `_municipi.yaml`**: el portal
   d'espublico, quan no troba cap document, torna abans d'escriure el yaml. Ara
   `_desa_buit` també el deixa.

I una cosa que l'auditoria marcava i no és error: `publicada`,
`dins-anunci`, `modificada` i `no-publicada` són estats propis del planejament
urbanístic (`scripts/importa-recull.mjs`), no estats desconeguts. L'auditoria
també admet les dates de l'any que ve, com el motor: els pressupostos de 2027 es
publiquen el 2026.

Queda pendent a posta el `sha_repetit` (49.585 documents amb el mateix hash en
dos tipus del mateix municipi): els derivats ja no els compten dos cops i
`marca-duplicats` no els ha de marcar si no és que es vol canviar l'estat.

## 83. Els enllaços antics de dibaaps ja no serveixen cap document

`dibaaps.diba.cat` és el servidor de documents del CIDO (Diputació de
Barcelona): les fitxes `cido.diba.cat/normativa_local/<id>` hi pengen les
publicacions als butlletins de Barcelona, Girona, Lleida i Tarragona i al DOGC.
Al corpus hi apunten 143.997 documents: 55.520 tenen text i **87.938 són a
`error`** (43.449 a `pagina-portal`, 24.875 a `pressupost`, 11.099 a
`ordenances-reguladores`, 7.763 a `calendaris-padrons`, i la resta a tipus
petits). És el segon grup d'errors després del BOP de Girona, i el més gran que
no ve de cap amfitrió tallat per IP.

La comprovació del 27/12 diu que no és cosa nostra. Des del mirall (una petició
feta des de la xarxa de Cloudflare, no des de casa) el host respon 200 amb la
pàgina `vnis/pendent/pendent.htm` —«No s'ha trobat el document sol·licitat»— o
un 404 d'IIS, i ho fa per a tots els URLs provats, també per a documents que fa
mesos que vam transcriure bé (BOPB del 2009, DOGC del 2008). El `.asp` redirigeix
a `.aspx` i el `.aspx` ja no troba el fitxer: l'arxiu ha canviat de lloc o s'ha
buidat. Les fitxes del CIDO encara hi enllacen, amb testimonis nous cada
setmana, o sigui que el CIDO encara no ha actualitzat els enllaços.

No es recupera amb cap mirall (el mirall només canvia qui demana; l'origen ja no
té el document) ni amb Wayback (no hi ha cap captura d'aquests URLs). Els
documents es queden a `error` amb el seu motiu i els que ja teníem transcrits es
conserven. El mirall torna a tenir un sol amfitrió, `ssl4.ddgi.cat`: afegir-hi
dibaaps per provar-ho es va desfer el mateix dia.

De passada, el mirall fa unes 1.000 peticions l'hora (analítica del Worker, 27/12
a la tarda): molt per sota del límit gratuït de 100.000 al dia i del que va fer
saltar el tall de Girona (1.500 peticions en un dia des de la mateixa IP).

## 84. La transcripció és literal: una credencial publicada no es censura

El 28/12 el GitHub Secret Scanning va obrir una alerta al repositori: una clau
temporal d'AWS (`ASIA…`) dins del document de Vacarisses
`pagina-portal/vacarisses/documents/…actes-administratius-amb-incidencia-al-domini-public-i-als-serveis-publics.md`.
Era una URL signada de S3 que l'Ajuntament de Vacarisses publica al seu portal
de transparència per enllaçar el projecte del poliesportiu
(`X-Amz-Date=20260616T090837Z`, `X-Amz-Expires=3600`). S3 ja respon **403
«Request has expired»**: la credencial és morta, i la clau `ASIA…` és temporal
d'STS (vida màxima 12 h).

El corpus **no censura** el que publiquen les administracions. El text desat és
la transcripció literal de la pàgina, també quan conté una credencial, un
telèfon, un DNI o qualsevol dada que algú preferiria que no hi fos: si és a la
web pública, és al corpus; i si l'ajuntament la retira, desapareix a la passada
següent. Retocar el text obre la porta a decidir cada dia què s'amaga, i el que
es publica ha de ser auditable contra la font. La regla val per a tot el motor
de la ingesta: no hi ha cap filtre que esborri res del que transcriu.

El procediment quan salta una alerta de Secret Scanning és:

1. Mirar de quina pàgina ve i què és (aquí, una URL presigned d'un portal).
2. Verificar si la credencial és viva (demanar-la: S3 respon 403 «Request has
   expired») i si és temporal (les `ASIA…` són d'STS, com a molt 12 h; les
   `AKIA…` són de llarga durada i aleshores sí que cal avisar).
3. Resoldre l'alerta a GitHub amb la comprovació (aquí `revoked`, amb el
   comentari de la data de caducitat i la resposta de S3).
4. No tocar el text. Si la credencial fos viva, l'acció seria avisar
   l'administració que l'ha publicada, no esborrar-la del corpus.

La neteja de la query de les URLs signades que es va fer aquell mateix dia
(PR #71 a `municipia-cat-ops`, commit `72ed4d5537` a `dades`) es va desfer: el
parser torna a transcriure l'enllaç sencer (commit `e093ad3d18` a `dades`, PR
#72 a ops).

## 85. La cerca per municipi és incremental i els workflows es separen per responsabilitat

Els workflows de `.github/workflows/` fan una cosa cadascun: `ci.yml` valida codi
amb checkout parcial, `valida-dades.yml` valida els esquemes dels canvis a
`dades/`, `desplega.yml` publica els derivats ràpids a cada push, `cerca-municipis.yml`
recalcula els índexs per municipi cada 6 hores i `cerca-global.yml` fusiona tot
el corpus, desplega i deixa la cau `cerca-complet-`. Abans `ci.yml` es disparava
per qualsevol push de dades (cada 20-30 min) i `metriques.yml` feia totes les
mètriques alhora.

La cerca per municipi (`scripts/indexa-cerca.mjs`) ara és incremental: cada
`cerca.json` porta la `clau` de la llista de documents i de l'empremta de cada
text (`scripts/lib/cerca-clau.mjs`), i els municipis que no han canviat es
reaprofitaven de la cau. La primera passada en fred tokenitza amb un pool de
`worker_threads` (fins a 4 fils) perquè tokenitzar és CPU síncrona i el
`Promise.all` antic no repartia feina de debò. Pujar `VERSIO_TOKENITZADOR`
(`scripts/lib/termes.mjs`) invalida tots els índexs.

`publica-text.mjs` pren l'empremta de cada `.md` del sha1 del blob de git
(`git ls-files -s`), i només llegeix el fitxer quan és brut o no versionat
(issue #64): la xifra continua sent una clau de cau de `/text/`, no una
signatura.

## 86. El frontend té un sistema visual propi i els comptes arribaran amb finestra temporal

El frontend s'havia quedat amb un estil pla de ratlles i caixes sense radi, amb
molt text explicatiu a cada secció i amb una pàgina `/dades` que era un
currículum sencer de mètriques. El redisseny fa servir la mateixa paleta tancada
(negre, groc, vermell, crema i blanc) i la mateixa Archivo, però hi afegeix les
escales que faltaven: radis (`--r-s`, `--r-m`, `--r-l`, `--r-p`), ombres
derivades del negre (`--ombra-1` a `--ombra-3`) i targetes blanques amb vora i
ombra per a les xifres, els rànquings, els histogrames i les fitxes. La capçalera
guanya una acció groga («Accés»), el peu passa a fons negre i la portada
organitza la feina en tres casos d'ús (particulars, empreses i agents d'IA) amb
una banda que anuncia els comptes. `/dades` es parteix en quatre pestanyes
(`Resum`, `Portals`, `Plens`, `Corpus`) i es manté el text de cada nota curt.
Cap `word-break` ni `overflow-wrap` fora de les URLs llargues de codi; els
documents transcrits són l'única cosa que es parteix on calgui.

El model d'accés és a `docs/acces.md` i a `/plans`: les mètriques i el directori
són de consulta pública, els documents dels últims 6 mesos també; el compte
amplia la finestra a 12 mesos, i els nivells professional i d'entitats obren
l'històric complet, les exportacions i l'API. La finestra es calcula sobre la
data del document, no sobre la data de revisió, i el text pla per a agents es
manté accessible per a la mateixa finestra.

## 87. Els workflows no baixen el corpus sencer quan no el necessiten

El checkout del repositori són 13 GB i 11 minuts al runner. Tres retocs el
treuen del camí quan no cal:

- `valida-dades.yml` fa checkout parcial com `ci.yml` (només `dades/*.json`,
  `_index.json`, `_municipi.yaml` i `portals/`). El diff de git no depèn del
  que hi hagi al disc i `valida-esquemes.mjs` ja salta els fitxers que no
  existeixen, o sigui que la validació és la mateixa i passa d'uns 11 minuts a
  segons.
- `desplega.yml` comprova si el commit encara és el cap de `main` amb
  `git ls-remote` ABANS del checkout, i si ja no ho és salta també el
  checkout. Abans es baixaven els 13 GB per decidir que el run no tocava.
- `cerca-municipis.yml` i `cerca-global.yml` tenen `cerca-complet-` com a
  segona `restore-key`: si encara no hi ha la cau de la seva família (primera
  passada d'un workflow nou), arrenquen dels índexs que ja va deixar el
  desplegament complet en lloc de refabricar-los en fred. El timeout de
  `cerca-municipis.yml` passa de 90 a 180 minuts perquè la primera passada en
  fred s'hi acosta.

També s'ha canviat la selecció de pestanyes de `/dades` de `tablist`/`tab` a
un grup de botons amb `aria-pressed` (no hi havia `tabpanel` ni fletxes que
fessin de debò de pestanyes) i s'ha afegit `scroll-margin-top` a `#vistes`.

Les cau de cerca (`cerca-municipis-` i `cerca-complet-`) fan servir totes el
mateix camí `cau/cerca.tar` encara que el contingut difereixi. `actions/cache`
calcula el hash de versió amb el camí i el mètode de compressió; amb camins
diferents (`cau/cerca-municipis.tar` contra `cau/cerca-complet.tar`) les
`restore-keys` creuades no encaixaven mai i el desplegament es quedava sense
cau sense dir res.

`deriva:metriques` torna a llançar `cerca` i `cerca:global` a la mateixa
onada. La decisió 85 les havia posat en sèrie perquè tots dos són CPU, però la
mesura del 28/12 diu el contrari: en paral·lel la segona onada va fer 69 min
de paret (`cerca` 2325 s, `cerca:global` 4112 s) i en sèrie passa de 110 min
(la suma). `cerca:global` és d'un sol procés i aprofita el nucli que li deixa
lliure `cerca`, que reparteix la resta entre els seus `worker_threads`.

## 88. El frontend es simplifica per a pantalles grans i el copy d'accés no promet res

La revisió a 27" (2560×1440) va deixar clar que el redisseny de la decisió 86
tenia tres peces que no encaixaven: els degradats radials de les capçaleres
(`Llistat`, `Plans`, `Agents`) només cobrien l'amplada de `.marc` i es tallaven
en sec; la columna de 76rem deixava mitja pantalla buida; i les pestanyes de
`/dades` s'estiraven fins a omplir tota la fila. També s'havia repetit a
diverses pàgines el missatge «avui tot és obert», que convida a copiar el corpus
i no forma part del producte.

El que s'ha fet:

- `--ample` passa de 76rem a 96rem (1536 px) i el padding lateral és fluid; els
  textos llargs es tanquen igualment amb `--mesura`. L'escala d'espaiat i la
  tipogràfica pugen una mica perquè la lectura a 27" no quedi petita.
- Fora els degradats, el `backdrop-filter` de la capçalera i de les pestanyes,
  i l'efecte de salt (`translateY`) de les targetes. Les capçaleres de pàgina
  fan servir el mateix ritme (`.cap-pagina`), amb una ratlla de 2 px dins de
  `.marc`; les targetes perden ombres fortes i guanyen espai interior.
- Les pestanyes deixen de ser `flex: 1 1 auto`: són pastilles de l'amplada del
  text. A `/dades` la barra enganxosa ja no és translúcida.
- El copy d'accés es reescriu: `Llistat` perd la banda «Avui tot és obert» i el
  botó dels comptes; `Dades` perd el bloc final d'accés; `Agents` deixa de
  repetir «sense autenticació»; `Plans` presenta quatre nivells (públic,
  compte, professional, entitats) sense preus, terminis ni estats; `seo.js`,
  `README.md`, `docs/acces.md` i `AGENTS.md` s'alineen amb aquest to. El model
  tècnic (finestra temporal, permisos, API) es manté preparat a `docs/acces.md`
  per quan s'activin els comptes.

Els tests de SEO no canvien de contracte: les rutes segueixen tenint títol i
descripció, i el JSON-LD del municipi continua sent el mateix.

## 89. El ritme vertical s'ajusta a 27" i una sola Archivo per a tot

La revisió de la web en una pantalla de 27" va deixar clar que el problema no
era la paleta sinó l'escala: l'espaiat i la tipografia havien pujat massa a la
decisió 88 i la pàgina «respirava» amb un buit entre blocs de 72-128 px, amb
títols de fins a 80 px que empenyien el contingut útil fora de la primera
pantalla. El tipus de lletra també es llegia com una barreja de veus: pes 800
en xifres, sobretítols i el wordmark, pes 700 als títols, i mides fixes de
0,62–0,7 rem en taules i marques, algunes per sota de 12 px.

S'han mirat webs de consulta i dades amb molta permanència (GOV.UK, Our World
in Data, Idescat, Open Data Barcelona, data.europa.eu, data.gov.uk) i totes
comparteixen el mateix patró: una sola família tipogràfica (GDS Transport,
Lato, Open Sans, Inter) amb dos o tres pesos com a molt, cos de 16 px,
jerarquia per mida i pes, i una escala d'espaiat de 16-40 px entre blocs.

Això es tradueix aquí en:

- **Una sola veu tipogràfica**: Archivo per a tot (la regla d'identitat no
  canvia). Els títols van en 700 i el wordmark en 800, com manava l'identitat;
  les xifres grans passen de 800 a 700 i els textos fixes de menys de 12 px
  passen tots als tokens (`--t-2xs` o `--t-xs`). El mono queda només per a
  identificadors i rutes, amb una mida relativa coherent (`0.9em`).
- **Escala d'espaiat comprimida**: `--e-5` 1,25 rem, `--e-6` 1,75 rem,
  `--e-7` 2,5 rem, `--e-8` 3,5 rem i `--e-9` 4,5 rem. El que abans era un
  buit de 104 px entre seccions ara són 40 px; el ritme es manté perquè les
  separacions internes (targetes, llistes, taules) també es redueixen.
- **Escala tipogràfica continguda**: cos 16 px, `--t-l` 18 px, `--t-xl`
  fins a 24 px, `--t-2xl` fins a 34 px i `--t-hero` fins a 52 px. El títol de
  portada, els capçals de pàgina i els de secció comparteixen la mateixa
  relació (~1,4×).
- **Densitat de dades**: les targetes de xifres i els blocs passen a
  `padding` de 16-20 px, les pestanyes i botons a 38-40 px d'alçada, i les
  taules a 8 px de padding vertical. A 2560 px la graella de xifres ja no
  deixa mitja fila buida i a 390 px les xifres van de dues en dues.
- **Amplada**: `--ample` passa de 96 rem a 100 rem (1600 px) per aprofitar la
  pantalla de 27" sense estirar les línies, que es queden dins `--mesura`
  (68-72 ch) i `--mesura-text` (64-68 ch).

Els canvis són només a `web/src/` (tokens i espaiat de les vistes); no toquen
dades, rutes ni copy.

## 90. Els enllaços trencats són del manteniment de l'ajuntament, no errors nostres

Un document que l'ajuntament enllaça i que el servidor ja no serveix (404 o
410) no és una baixada que hagi fallat: és un enllaç publicat que apunta a un
fitxer que ja no hi és. Fins ara aquests documents quedaven barrejats amb els
errors de lectura (timeouts, portals caiguts, extraccions fallides) i
s'inflaven les xifres que la fitxa atribuïa a la nostra feina. Ara es compten a
part, amb nom propi, i diuen com es manté la web de l'ajuntament sense
acusar-lo de res: el portal o la web municipal encara els publiquen, però el
servidor respon 404 o 410 quan els demanem.

Al corpus hi ha **18.833 enllaços trencats en 603 municipis** i **1.538 edictes
que el tauler electrònic ja ha retirat**. La meitat dels trencats són de
`dibaaps.diba.cat` (11.969, la situació que descriu la decisió 83), seguits de
`tauler.seu.cat` (886), `media.seu-e.cat` (559) i `seu-e.cat` (277); per tipus,
manen `pressupost` (6.537), `convocatories-personal` (3.471),
`ordenances-reguladores` (3.203), `calendaris-padrons` (1.895) i
`pagina-portal` (1.582). Els edictes retirats es compten sols perquè no són un
enllaç mort: el tauler deixa de servir-los quan acaba el termini.

Què canvia:

- **`scripts/lib/estat-municipi.mjs`** defineix `estatEnllac()` (404/410 →
  `trencat`; «ja no és visible al tauler (retirat)» → `retirat`) i
  `construeixEnllacos()`, que compta per host i per tipus i desa fins a 60
  enllaços amb títol, data i URL. Els enllaços permanents surten de
  `lectura.errors` i de `fonts.errors`: no són errors de lectura nostres.
- **`indexa-web.mjs`** escriu `enllacos.json` per municipi i passa les xifres
  (trencats, retirats, hosts i tipus) a `estat.json` (`ajuntament.enllacos`),
  que és el que la fitxa té a la mà de seguida; la llista viatja a part amb la
  resta de càrrega diferida.
- **`Municipi.vue`** té la secció 7 «Enllaços trencats» amb la frase de dalt
  (també a «Estat de les dades»), els xips per host, la llista dins un
  `<details>` (els primers 40) i el peu «Comprovat el …». No compta com a
  document ni com a error de lectura.
- **El motor ja no els reintenta.** `ERROR_PERMANENT` a `ingesta.py` i
  `portal.py` cobria els 404/410 i els retirats des d'abans; ara la decisió és
  explícita i els errors permanents queden fora de la cua de reintents. Per
  repassar-los a posta (si un ajuntament torna a publicar els fitxers),
  `reintenta-errors.py --trencats` posa `MUNICIPIA_REINTENTA_TRENCATS=1` a
  l'entorn del motor i els dos mòduls deixen de tractar-los com a permanents
  durant aquella passada.

De passada s'ha revisat el català de les vistes: «sense adorns», «La barra
mesura els dies», «En termes absoluts», «Neteja els filtres» (a `Dades` i
`Plens`), «cercador o persona que hi vulgui consultar» i «revisats» a `Agents`,
«dades personals de les persones que el mantenen» a `Privacitat`, «la consulta
bàsica ha de ser directa» a `Plans`, «els publiquen els ajuntaments» a
`AvisLegal` i els accents que faltaven a `functions/api/pdf.js`,
`functions/text/[[path]].js` i `scripts/publica-text.mjs`.

## 91. Redisseny de la fitxa, sistema visual únic i cerca global en format 3

El frontend s'ha revisat de dalt a baix amb un sol sistema visual
(`web/src/styles.css`): espais, línies, mides i radis surten de tokens, una
sola Archivo, cap blau i cap degradat (decisió 89). Les vistes que encara
feien servir classes i tokens retirats (`.eyebrow`, `.targeta`, `.boto-pla`,
`--r-l`, `--ombra-2`…) s'han passat al sistema comú: Agents, Plans, Contacte,
Avís legal i Privacitat, a més de les ja reescrites.

**La fitxa del municipi** (`Municipi.vue`) ja no comença per targetes de
resum: el contingut principal visible és el directori de les 135 seccions del
portal, amb el filtre «Amb contingut» per defecte, i l'estat de les dades
(cobertura, actualització, lectura i fonts) va al final, amb els desplegables
de mètode, fonts, enllaços trencats, comparació i text pla. Les quatre xifres
no es combinen mai (decisió 62).

**El document** (`Document.vue`) té el text a l'esquerra i, a la dreta, la
procedència i l'índex obert; el visor del PDF només s'obre al costat a partir
de 1100 px (al mòbil va a part). Una barra fixa `.verificador` porta la pàgina
anterior i la següent, i `PaginaSeleccio.vue` ofereix l'enllaç a la pàgina quan
se selecciona text. El markdown deixa de fer llistes dins de llistes amb
«1.-» i els fulls de càlcul (`taulesDeFulls`) es pinten com a taules.

**Plens.** El mateix ple arribava per la taula d'actes, la de convocatòries i
el PDF: `uneixSessions()` (a `web/src/lib/estat.js`) ajunta les sessions del
mateix dia, òrgan i caràcter quan són de camins diferents, i `resumSessions()`
recalcula les xifres. L'any de referència dels plens surt d'`anyDePlens()`: el
2026 es jutja contra el 2025 perquè l'última acta de l'any es penja quan
s'aprova el següent.

**La cerca global, format 3.** El format 2 obligava el navegador a baixar la
fitxa de tots els documents que coincidien (84 fitxers de 1,5 MB per consulta) i
topava amb el límit de Cloudflare de 60 peticions cada 10 segons. El format 3
(`scripts/indexa-cerca-global.mjs`) numera els documents per data descendent
(el número és l'ordre dels resultats), posa els termes del títol amb prefix
`~` a la mateixa porció i desa les fitxes en blocs de 250 comprimits dins
`docs-<n>.bin`. El client (`web/src/lib/cerca.js`) només baixa els blocs que
ensenya (`fitxesGlobals`) i el text dels resultats visibles (`ambFragments`).
Un error de porció o de bloc llança una excepció: no es diu «cap resultat» si
el que ha fallat és la xarxa.

**Transició i workflows.** La cau de la cerca global passa a dir-se
`cerca-complet-v3-`; la vella (format 2) no la llegeix el codi nou i
`cerca-global.yml` l'esborra. `cerca-global.yml` ja no publica: només
construeix l'índex, el desa i demana `desplega.yml`, que és l'únic que publica
(grup de concurrència `desplega-produccio`). Si `desplega` no troba cap cau v3,
refà els índexs ell mateix. `empaqueta-porcions.mjs` s'ha retirat. `recull.yml`
deixa de mirar l'hora d'actualització de la pull request i mira si `main` ja és
dins de `dades`.

## 92. Les comarques dibuixades al mapa de la portada

El mapa de la portada tenia 947 punts i cap contorn: es veia la silueta del
país per acumulació de punts, no per la geografia. Ara darrere dels municipis
hi ha les 43 comarques com a camins SVG (`web/src/lib/comarques-mapa.js`,
generat per `scripts/genera-comarques-mapa.mjs` amb `npm run mapa:comarques`).

La font és el GeoJSON oficial de divisions administratives de l'ICGC
(`divisions-administratives-v2r2-20260120`, comarques a 1:1.000.000;
metadades a `https://catalegs.ide.cat/geonetwork/srv/cat/catalog.search#/metadata/divisions-administratives-v2r2-20260120`).
El fitxer original no es guarda al repositori: el generador el llegeix d'on li
diguis i escriu només els camins. La projecció és la mateixa que la dels
municipis (`posicioAlMapa`, `web/src/lib/mapa.js`), perquè els punts i els
contorns coincideixin; es simplifica amb Douglas-Peucker a 1,5 unitats del
mapa (menys d'un píxel a la mida que es veu) i es descarten els anells de
menys de 8 unitats quadrades. «Val d'Aran» de l'ICGC es diu «Aran», com al
directori.

Al mapa (`Mapa.vue`) els camins es pinten abans dels cercles, amb un farcit i
una vora derivats del negre (`color-mix`), `vector-effect: non-scaling-stroke`
perquè la vora no s'aprimi al mòbil, i la comarca marcada (el filtre o el
municipi que assenyales) es pinta amb el groc de `--tria` i la vora negra. El
mapa continua sent una drecera visual fora de l'arbre d'accessibilitat, però
la línia de crèdit de l'ICGC queda llegible. `tests/comarques-mapa.test.js`
comprova que hi hagi exactament les comarques del directori i que cada camí
sigui dins del quadrat del mapa.


**Revisió del mòbil (mateixa tanda).** Les taules dels documents es van veure
partides i tallades: `renderitza` (a `web/src/lib/markdown.js`) les embolcalla
en un `.taula-marc` desplaçable amb `role="region"` i `tabindex="0"`, com la
resta de taules. A la fitxa, els enllaços del text pla i la seva descripció
s'apilen en pantalles estretes (abans es partien pel mig) i, amb un nombre
senar de dreceres, l'última ocupa tota la fila en lloc de deixar una cel·la
buida. A l'ordenança per ordenança, el número local no es parteix en dues
línies a l'ordinador. A Plens, les adreces llargues de les convocatòries es
parteixen dins de la fitxa (`overflow-wrap: anywhere`).

## 93. La pàgina d'accés es retira i es conserva com a roadmap

`/plans` anunciava quatre nivells d'accés (públic, compte, professional i
entitats) que encara no existeixen. Publicar-la ara és prometre una cosa que
no hi és, i a més el botó groc «Accés» de la capçalera quedava desajustat al
mòbil i a la tauleta. S'ha retirat de la web: no surt a la navegació ni al peu,
la ruta fa una redirecció a la portada, el cas `plans` desapareix de
`web/src/lib/seo.js`, i també surt del sitemap (`scripts/publica-text.mjs`).
La vista `Plans.vue` s'ha esborrat, però el contingut es conserva a
`docs/roadmap.md` (i els paràmetres tècnics a `docs/acces.md`) perquè es pugui
tornar a publicar quan els comptes estiguin disponibles. La resta de textos
s'han passat per LanguageTool (català) i s'han corregit les dues negacions
redundants amb «cap» («Cap sessió no compleix…», «Cap municipi no compleix…»)
i la descripció del catàleg de transparència.

## 94. Contacte tradicional, pàgines legals amb índex i fora el trencament del text

Tres coses de la mateixa passada per les pàgines de contacte, avís legal i
privacitat.

- **Cap propietat de trencament, una altra vegada.** El redisseny de la 91 va
  tornar a posar `text-wrap: balance` als títols, `text-wrap: pretty` als
  paràgrafs i `overflow-wrap: anywhere` a vuit llocs (fitxa, detall de fonts,
  document, cerca, plens, llistat de documents del municipi, portada i
  citació). Són les de la decisió 79 i es tornen a treure totes de `web/src`.
  On el text no té cap oportunitat de saltar (una adreça sencera, un
  identificador), el contenidor és qui s'adapta: el valor de la fitxa de dades
  (`.fitxa dd`) i el text d'un document (`.text`) es desplacen horitzontalment
  dins de la seva caixa amb `overflow-x: auto` quan no hi cap. Comprovat amb
  captures a 390, 768 i 1440 px que cap pàgina no té desplaçament horitzontal.
- **Contacte, com una pàgina de contacte qualsevol.** El text llarg en un sol
  fil d'article es canvia per una llista de tres motius (incidències i errors,
  supressió de dades, dubtes, col·laboració i mitjans), cadascun amb el seu
  botó de correu, i una columna lateral amb «Què pots demanar», «Informació
  útil» i la nota sobre dades personals. Els botons segueixen obrint el
  programa de correu (`Correu.vue`); no hi ha formulari ni cap dada que surti
  del navegador.
- **Avís legal i privacitat amb índex.** El contingut queda dins de `--mesura`
  (44 rem) i al costat hi ha un índex «En aquesta pàgina» (`aside.legal-index`,
  `position: sticky`) amb els enllaços a les seccions, que baixa a static i es
  posa a sobre quan la pantalla fa 900 px o menys. El text no canvia.
