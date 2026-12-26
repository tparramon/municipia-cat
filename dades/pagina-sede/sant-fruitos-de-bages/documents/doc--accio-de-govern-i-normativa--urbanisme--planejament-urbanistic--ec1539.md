---
id: "doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--ec1539"
tipus: "pagina-sede"
classe: "document"
seccio: "accio-de-govern-i-normativa/urbanisme/planejament-urbanistic"
municipi: "08213"
titol: "4. Annex1-EI_E24-315_ST_Fruitos_s_sinnada"
url: "https://santfruitosdebages.eadministracio.cat/preview-document/28ba90da-9362-41cd-850d-4e77c09827fa"
pdf: "https://santfruitosdebages.eadministracio.cat/preview/pdf/SwMxWWwkKzvjlkYGh4paJqDtVrykRO52SofsIOqv1wAeRPHaQBbDgoxSgHAKwWl92fUTaxpiS7Yc1VRXbRFd7mxBcahb6P1Bdm4H3A-xDMyd24zjP1DnqYRiVZIDhMGNOnnFjqKULO9jBY9Mz_lYlC8Mw-H0CjB4Ak1SYLjEBz0.pdf"
pagines: 47
paraules: 11947
extraccio: "mixt"
motor: "6"
---
<!-- pàgina 1 -->

# Meritxell Carrera Comerma (SIG) 

Firmado digitalmente por Meritxell Carrera Comerma (SIG) Motivo: DILIGÈNCIA: Per fer constar que aquest document forma part de la Modificació Puntual de la Revisió del Pla general d’ordenació municipal a l’àmbit del sector industrial de Sant Isidre IV de Sant Fruitós de Bages, aprovat inicialment pel Ple Municipal, en sessió del dia 12 de novembre de 2026. (Exp. 900/2025). Fecha: 2026.11.13 15:04:54 +01'00' 

###### **AJUNTAMENT DE SANT FRUITÓS DE BAGES** 


**_ESTUDI D’INUNDABILITAT DEL SECTOR SANT ISIDRE, SANT FRUITÓS DE BAGES_ SANT FRUITÓS DE BAGES** 

**JUNY 2026**

<!-- pàgina 2 -->

_ESTUDI D’INUNDABILITAT DEL SECTOR SANT ISIDRE, SANT FRUITÓS DE BAGES_ 


## ÍNDEX 

|1|Introducció ........................................................................................................................................................ 2|
|---|---|
|2|Objecte.............................................................................................................................................................. 2|
|3|Normativa vigent d’aplicació al present projecte ...................................................................................... 3|
|4|Estudi hidrodinàmic .......................................................................................................................................... 6|
|4.|1<br>Software de càlcul: Hec-Ras 6.6 ................................................................................................................ 6|
|4.|2<br>preparació del model ................................................................................................................................. 6|
|4.|3<br>modelització de la rugositat ..................................................................................................................... 10|
|5|Resultats i anàlisis ............................................................................................................................................ 13|
|5.|1<br>Situació Actual ........................................................................................................................................... 13|
|5.|2<br>Situació futura: proposta d’actuació ...................................................................................................... 18|
|6|Conclusions ..................................................................................................................................................... 29|
|7|Plànols ..............................................................................................................................................................36|


MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    1

<!-- pàgina 3 -->

#### **1 INTRODUCCIÓ** 

El present estudi d’inundabilitat s’elabora per a avaluar el risc d’inundació en el sector de Sant Isidre, situat al municipi de Sant Fruitós de Bages. Aquest estudi es desenvolupa en el marc de la proposta d’ampliació del sòl urbanitzat actual cap al nord-oest, a partir de la zona ja consolidada que s’estén entre la carretera C-16C i el carrer Puigmal. 

L’àmbit d’estudi es troba travessat per diversos cursos d’aigua naturals que poden veure incrementats els seus cabals durant episodis de precipitacions intenses, amb el conseqüent risc d’inundació. En aquest context, el focus principal de l’anàlisi hidràulica recau sobre el Torrent Vinyer. Aquest torrent creua els terrenys objecte d’estudi i, en arribar al polígon industrial existent, passa a ser conduit mitjançant una canalització de formigó circular amb un diàmetre de 2,5 metres. Aquesta canalització creua la carretera C-16C i desemboca a la zona propera a la intersecció entre el carrer de Moixeró i el carrer de Pedraforca, per on el flux continua per un tram de llera natural fins a la seva confluència amb el Riu d’Or. 

Així mateix, per a l’accés al futur planejament serà necessari analitzar el creuament del Riu d’Or a l’altura del Carrer Puigmal. Atesa la rellevància del curs fluvial, aquest pas s’haurà de resoldre mitjançant una estructura tipus pont, per la qual cosa resulta imprescindible la realització d’una anàlisi específica en aquest punt, amb l’objectiu de determinar les cotes de referència a considerar en el desenvolupament del disseny detallat del futur àmbit. 


_Figura 1. Àmbit d’estudi_ 

Tots aquests cursos d’aigua, incloent el Torrent Vinyer, el Riu d’Or, el Torrent de les Feixes i el Torrent dels Gitanos, conflueixen i interaccionen a les proximitats del sector de Sant Isidre, fet que justifica la necessitat d’una modelització hidràulica detallada per delimitar les zones inundables i avaluar-ne el comportament hidràulic. 

A la Figura 1 es mostra l’esquema general dels cursos d’aigua considerats i la seva relació amb l’àmbit d’estudi. 

#### **2 OBJECTE** 

L’objectiu principal d’aquest estudi és delimitar les diferents zones que defineixen l’espai fluvial i les zones inundables , tenint en compte les limitacions indicades al Reglament del Domini Públic Hidràulic, aprovat pel Reial Decret. 

L’estudi té com a finalitat avaluar la compatibilitat hidràulica de la futura implantació del polígon industrial amb el funcionament natural dels cursos presents a l’àmbit, analitzant tant les condicions actuals com els possibles efectes derivats del desenvolupament urbanístic proposat. En aquest sentit, es realitzarà la caracterització hidrològica i hidràulica, amb l’objectiu d’identificar possibles afeccions, en cas de detectar-se, i sempre que sigui tècnicament viable i compatible amb la normativa vigent, s’analitzaran i proposaran actuacions correctores orientades a mitigar-les, garantint el manteniment de les condicions de seguretat hidràulica i la no generació d’impactes significatius aigües amunt o aigües avall de l’àmbit d’actuació. 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    2

<!-- pàgina 4 -->

Els principals treballs a realitzar són els següents: 

- Treballs previs: visita in situ per al reconeixement de l’àmbit, presa de punts topogràfics en ubicacions rellevants, especialment a les infraestructures de drenatge i recopilació de dades geomètriques necessàries per a la definició del model. 

- Processament de la informació topogràfica disponible i preparació del model digital del terreny a partir de la següent informació: 

   - Consulta de cabals calculats i validats per l’Agència Catalana de l’Aigua. En cas de no disposar d’aquestes dades, es realitzarà un estudi hidrològic de les conques drenants al sector per tal d’obtenir els cabals 

   - Confecció d’hidrogrames de càlcul per als diferents períodes de retorn (MCO, T100 i T500) 

   - Obtenció dels paràmetres del terreny a partir de la capa dels usos del sòl (manning, CN, etc.) 

- Simulació hidrodinàmica bidimensional de l’estat actual i estat amb la implantació futura, en règim variable 

- Anàlisi de resultats per a la situació actual: delimitació de la inundabilitat, obtenció de calats, cotes de la làmina d’aigua, velocitats i mapes de perillositat de l’estat actual 

- Delimitació de la zona de servitud i policia 

- En cas de ser necessari, avaluació i definició de possibles solucions 

- Simulació hidrodinàmica bidimensional de les propostes, en règim variable 

- Conclusions 

#### **3 NORMATIVA VIGENT D’APLICACIÓ AL PRESENT PROJECTE** 

Per a l’elaboració d’aquest estudi s’han tingut en compte la Directriu de preservació davant dels riscos d'inundació establerta en el Reial decret 638/2016, de 9 de desembre, que modifica el Reglament del domini públic hidràulic, aprovat pel Reial Decret 849/1986, d’11 d’abril (actualitzat el 31 d’agost de 2023), així com el Reglament de Planificació Hidrològica, aprovat pel Reial decret 907/2007, de 6 de juliol (actualitzat el 29 de desembre de 2021), juntament amb la Guia Tècnica de Recomanacions tècniques per als estudis d’inundabilitat d’àmbit local, redactat al 2003 per l’Agència Catalana de l’Aigua, i el Pla de Gestió del Districte de Conca Fluvial de Catalunya 2022-2027. 

Les diferents zones de l’espai fluvial i la inundabilitat són espais que condicionaran les actuacions a realitzar dins la urbanització. Segons quines siguin aquestes zones hi haurà determinades prohibicions, limitacions o tramitacions que s’han de tenir en compte tant a les fases de disseny com durant l’execució i al llarg de la vida útil, especialment en cas d’existir un risc. A continuació es defineixen cadascuna d’aquestes zones: 

- **Zona fluvial (ZF):** franja delimitada per la cota d’inundació de l’avinguda de període de retorn de 10 anys. 

   - **Sistema hídric (SH):** zona ocupada pel cabal de 100 anys de període de retorn. 

- 

- **Zona inundable (ZI):** franja delimitada per la línia de cota d’inundació de l’avinguda de període de reton de 500 anys 

- **Zona d’inundació greu (ZIG):** zona inundable per a un període de retorn de 100 anys en la que les condicions hidràuliques durant l’avinguda compleixin un o més dels següents criteris: el calat sigui superior a 1 m; la velocitat sigui superior a 1 m/s i/o el producte del calat per la velocitat sigui superior a 0,5 m2/s; on es poden produir greus danys (materials i humans) 

- **Via d’intens desguàs (VID):** franja que queda a l’interior del sistema hídric, limitada per dos marges teòrics de forma que la sobreelevació que es produeix per a una avinguda de Q100, queda entre 0,1 i 0,5 metres 

- **Zona de flux preferent (ZFP):** envolupant de la zona constituïda per la via d’intens desguàs (VID) i la zona en la que es poden produir greus danys sobre les persones i els béns o zona d’inundació greu (ZIG) 

- **Màxima Crescuda Ordinària (MCO):** mitjana dels màxims cabals instantanis anuals en el seu règim natural, calculada a partir de les sèries de dades existents i seleccionant un període que inclourà el màxim nombre d'anys possible i serà superior a deu anys consecutius. Pot associar-se, en l’àmbit de la península ibèrica, al cabal punta d’un avinguda amb període de reton de 2,33 anys. A partir de la MCO es defineixen la zona de servitud i la zona de policia 

- **Domini públic hidràulic (DPH):** franja de terrenys de titularitat pública delimitada per la MCO i informacions històriques, geomorfològiques, fotogràfiques, ecològiques i hidràuliques. 

- **Zona de servitud:** franja lateral definida a 5 metres de distància de cada costat del límit fitxat per la MCO reservada per usos de vigilància, pesca i salvament. 

- **Zona de policia:** franja lateral definida a 100 metres de distància de cada costat del límit fitxat per la MCO i en la qual es condicionen els usos del sòl i les activitats permeses. 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    3

<!-- pàgina 5 -->

_Figura 4.Criteris de perillositat per a una avinguda de 100 anys de període de retorn. Font: Agència Catalana de l’Aigua (ACA)_ 

_Figura 2. Esquema de la zonificació de l'espai fluvial. Font: Agència Catalana de l’Aigua (ACA)_ 


_Figura 3. Definició de l’avinguda de 100 anys i la Via d’Intens Desguàs (VID). Font: Agència Catalana de l’Aigua (ACA)_ 

Classificació de les zones inundables segons la seva perillositat: 

- **Zona d’inundació greu:** zona inundable per a un període de retorn de 100 anys on les condicions hidràuliques presenten un calat superior a 1 metre, una velocitat major de 1m/s i el producte d’ambdós major de 0,5 m<sup>2</sup> /s 

La superposició d’aquestes zones en l’àmbit de la urbanització estableix determinades limitacions constructives i obligacions administratives. En alguns casos, la restricció és diferent depenent de si a 30 de desembre de 2016 l’àmbit es trobava en situació bàsica de sòl rural o urbanitzat d’acord amb l’establert a l’article 21 del text refós de la Llei del Sòl i Rehabilitació Urbana aprovat pel Reial Decret legislatiu 7/2015, de 30 d’octubre. Segons aquesta Llei i de forma resumida: 

- **Sòl rural:** 

   - a) en tot cas, el sòl preservat per l’ordenació territorial i urbanística de la seva transformació mitjançant la urbanització 

b) el sòl per al qual els instruments d’ordenació territorial i urbanística prevegin o permetin el seu pas a la situació de sòl urbanitzat 

- **Sòl urbanitzat:** el que, estant legalment integrat en una malla urbana, compleixi alguna de les condicions següents: 

a) Haver estat urbanitzat en execució del corresponent instrument d’ordenació 

   - b) Tenir instal·lades i operatives les infraestructures i els serveis necessaris, mitjançant la seva connexió en xarxa 

- **Zona d’inundació moderada:** zona inundable per a un període de retorn de 100 anys on les condicions hidràuliques presenten un calat superior a 0,4 m, una velocitat major de 0,4 m/s i el producte es major 0,08 m<sup>2</sup> /s 

c) Estar ocupat per l’edificació en el percentatge dels espais aptes per a aquesta 

També s’inclouen els nuclis rurals tradicionals assentats legalment en el medi rural, sempre que la legislació d’ordenació territorial i urbanística els atribueixi la condició de sòl urbà 

- **Zona d’inundació lleu:** És la que queda fora de les dues definicions anteriors 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    4

<!-- pàgina 6 -->

A partir d’aquestes definicions s’indica, a continuació, els principals aspectes a tenir en compte d’acord al Reglament del Domini Públic Hidràulic (RDPH): 

- **Zones de flux preferent (ZFP):** limitacions estrictes a la majoria dels usos: 

   - Sòl rural (Art.9 bis del RDPH): no és permeten noves construccions ni instal·lacions a excepció de les obres imprescindibles necessàries per a adaptar les edificacions existents a la normativa sectorial corresponent i, de forma degudament justificada, depuradores o obres lineals paral·leles a la llera. També es permetran petites edificacions destinades a usos agrícoles amb superfície màxima de 40 m<sup>2</sup> , la construcció de les obres necessàries associades als aprofitaments reconeguts per la legislació d’aigües i altres obres destinades a la conservació, adaptació i restauració de construccions singulars. A més, tota actuació haurà de comptar amb una declaració responsable sobre el risc d’inundació existent, presentada davant l’administració hidràulica competent i es fomentaran les mesures de disminució de la vulnerabilitat i autoprotecció. 

   - Sòl urbanitzat (Art.9 ter del RDPH): es podran realitzar noves edificacions, obres de reparació o rehabilitació, canvis d’ús, garatges subterranis i soterranis. Els edificis no tindran un ús on hi pugui haver aglomeracions de persones, no pertanyeran a cap organisme de seguretat civil ni s’hi treballarà amb productes perjudicials per a la salut humana o el medi ambient. Les noves instal·lacions no han de suposar un increment de la vulnerabilitat per a les persones o els béns i tampoc s’incrementarà de manera significativa la inundabilitat ni en l’entorn ni aigües avall. 

- **Zona inundable (ZI)** (Art.14 del RDPH): limitacions a les activitats més sensibles i condicions menys estrictes. 

      - Sòl urbanitzat: es podrà permetre la construcció de noves edificacions tenint en compte, en la mesura del possible, els riscos d’inundació i la vulnerabilitat de les noves construccions segons la seva tipologia. 

   - **Zona de policia** (Art.78 del RDPH): Els usos del sòl i les activitats que es desenvolupin a la zona de policia estaran condicionats , conforme els articles 6 i 11 del TRLA. Caldrà, segons aquest, presentar una declaració responsable o obtenir autorització administrativa prèvia, sent l’organisme responsable de conca el responsable de la tramitació i resolució d’aquesta. En aquells casos en els que el Pla d’Ordenació Urbana, hagin sigut informats per l’organisme de conca i hagin pres les oportunes previsions formulades a l’efecte, quedaran exclosos de la presentació i tramitació d’aquesta autorització. En tots els casos, els projectes derivats del planejament urbanístic hauran de ser comunicats a l’organisme de conca per a que analitzin les possibles afeccions al DPH i a allò disposat als articles 9, 9 bis, 9 ter, 9 quatre, 14 i 14 bis del RD 849/1986. 

   - **Zona de servitud** (Art.7 del RDPH): la zona de servitud s’utilitzarà per a activitats que protegeixin l’ecosistema fluvial i del domini públic hidràulic, pas públic de vianants, desenvolupament dels serveis de vigilància, conservació i salvament, i el encallat i amarratge d’embarcacions. Com a norma general, no es podrà realitzar cap tipus de construcció tret que resulti convenient o necessària per a l’ús del DPH, la seva conservació o restauració. Només s’autoritzaran edificacions en zona de servitud en casos molt justificats. 

   - Règim especial municipis alta inundabilitat: Per a municipis amb més d’ 1/3 de la seva superfície inclosa en la ZFP, o que per la morfologia del seu territori tinguin una impossibilitat material per a orientar els seus futurs desenvolupaments cap a zones no inundables. 

- Sòl rural: les noves activitats i edificacions es realitzaran en la mesura possible, fora de les zones inundables. Quan no sigui possible, les instal·lacions i edificacions es dissenyaran tenint en compte el risc d’inundació existent i els nou usos residencials es disposaran a una cota on no es vegin afectats per l’avinguda amb període de retorn de 500 anys. Es podran disposar de garatges i soterranis, sempre que es garanteixi l’estanqueïtat del recinte i es realitzin els estudis específics per evitar el col·lapse de les edificacions, a més de disposarse de respiradors i vies d’evacuació per sobre de la cota de dita avinguda. S’haurà d’evitar l’establiment de serveis o infraestructures públiques  essencials (hospitals, centres escolars o sanitaris centres esportius, etc.). 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    5

<!-- pàgina 7 -->

#### **4 ESTUDI HIDRODINÀMIC** 

##### **4.1 SOFTWARE DE CÀLCUL: HEC-RAS 6.6** 

El programari HEC-RAS, en la seva versió 6.6, ha estat utilitzat com a eina principal per a la modelització hidrodinàmica d’aquest estudi. Desenvolupat pel Hydrologic Engineering Center del United States Army Corps of Engineers (USACE), HEC-RAS és un programari de referència internacional per a la simulació de fluxos en làmina lliure en rius i cursos naturals, amb capacitat per resoldre models unidimensionals (1D) i bidimensionals (2D), així com combinacions híbrides 1D/2D. 

- Incorporació d’estructures hidràuliques: canalitzacions de formigó, passos soterrats i ponts existents a l’àmbit, amb les seves característiques geomètriques i hidràuliques específiques 

- Assignació espacial de rugositat mitjançant taules de valors de Manning associats als diferents usos del sòl, obtinguts del Mapa de Cobertes del Sòl de Catalunya (MCSC) 

- Condicions de frontera definides mitjançant hidrogrames temporals a partir d’un estudi hidrològic previ 

- Condicions inicials establertes amb absència d’aigua a l’inici de la simulació 

- Processos de mullat i assecat automàtics del domini computacional, essencials per simular l’evolució temporal dels escenaris d’inundació 

Aquesta eina compleix amb els requisits normatius vigents en matèria de gestió del risc d’inundació, i és àmpliament reconeguda per la seva robustesa, flexibilitat i facilitat d’integració amb altres fonts de dades topogràfiques i hidrològiques. 

###### **4.1.2 Funcionalitats no incloses** 

Tot i les capacitats avançades de HEC-RAS 6.6, en aquest estudi no s’han considerat les següents funcionalitats: 

Entre les capacitats més rellevants del programari destaquen: 

- Simulació de fluxos en làmina lliure en règim permanent i variable, tant en entorns naturals com canalitzats 

- Modelització bidimensional (2D) del flux superficial, amb resolució explícita o semiexplícita de les equacions de Saint-Venant 

- Capacitat per simular transicions entre règims subcrític i supercrític, incloent ressalts hidràulics 

   - Transport de sediments i morfodinàmica fluvial, ja que l’objectiu principal és l’avaluació de la inundabilitat i no l’evolució geomètrica dels llits fluvials 

   - Qualitat de l’aigua i anàlisi ambiental, funcionalitats disponibles en HEC-RAS però no pertinents en el context d’aquest estudi 

   - Càlculs d’infiltració i balanç hídrid, per no ser necessaris segons les condicions inicials i l’escala temporal considerada 

- Integració amb models hidrològics externs i generació directa d’hidrogrames d’entrada 

- Incorporació d’estructures hidràuliques com ponts, comportes, sifons, canalitzacions i preses 

- Modelització de zones inundables, vies d’intens desguàs i delimitació de zones de flux preferent 

- Visualització de resultats en entorn GIS mitjançant interfície pròpia o connexió amb HECGeoRAS i altres eines compatibles 

- Exportació de mapes de calats, velocitats, línies d'inundació i índexs de perillositat 

###### **4.1.1 Funcionalitats aplicades en aquest estudi** 

##### **4.2 PREPARACIÓ DEL MODEL** 

###### **4.2.1 Topografia i mallat** 

L'elaboració del model hidrodinàmic ha requerit la integració de dades topogràfiques de diverses fonts per representar amb precisió l’orografia del terreny i configurar la malla de càlcul adequada a les necessitats del projecte. Per a la generació del Model Digital del Terreny (MDT) s’han utilitzat les següents fonts: 

Per a l’elaboració del model hidrodinàmic del sector Sant Isidre, s’han aplicat les següents funcionalitats del programari: 

- Simulació bidimensional (2D) del flux superficial en règim no permanent, per representar amb precisió la propagació de les avingudes i la interacció entre els diferents cursos d’aigua 

- Presa de punts topogràfics in situ en ubicacions estratègiques, especialment en les zones d’interès hidràulic com les estructures de drenatge (culverts, canalitzacions, etc.), realitzada durant la visita tècnica a l’àmbit. 

- Model LIDAR 2a cobertura de l’ICGC (2016-2017), amb una resolució de 2 m, per complementar la informació en àrees menys crítiques o sense aixecament detallat disponible 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    6

<!-- pàgina 8 -->

Les dades s’han processat mitjançant eines GIS i Autodesk Civil3D per generar un MDT únic que combini l’aixecament detallat amb la informació LIDAR. Aquest MDT ha estat la base per a la definició del domini de càlcul dins de HEC-RAS 6.6. 

canal. Per aquests motius, s’ha optat per mantenir la resolució de malla coherent amb la resta del model i enfocar l’anàlisi en la dinàmica global del torrent un cop superada la capacitat de la infraestructura existent. 

###### **4.2.2 Configuració de la malla i domini** 

###### **4.2.4 Condicions inicials i de frontera** 

El domini computacional ha estat discretitzat mitjançant una malla no estructurada, composta per cel·les quadrilàteres i triangulars adaptades a la geometria del terreny. 

- A les zones properes als cursos d’aigua i punts d’interès hidràulic, com ara: ponts, culverts, i en aquest cas particular, carrers per on pot passar flux d'aigua, s’ha emprat una resolució més fina (1 m). 

- A les zones perifèriques o amb menor rellevància hidràulica, s’ha incrementat la mida de cel·la fins a 3 m per optimitzar el rendiment computacional. 

La definició del domini de càlcul s’ha realitzat tenint en compte la topografia suau i la morfologia poc encaixonada dels cursos fluvials de l’àmbit, la qual cosa pot afavorir una forta interdependència entre les condicions hidràuliques aigües amunt i aigües avall. En aquest context, i considerant la proximitat del sector de Sant Isidre a una zona de confluència de diversos cursos d’aigua, s’ha considerat imprescindible ampliar el domini de simulació per incloure també el Torrent dels Gitanos, el Riu d’Or i el Torrent de les Feixes, amb l’objectiu de representar adequadament la interacció potencial entre aquests sistemes i la zona d’estudi. Aquesta hipòtesi es pretén contrastar mitjançant els resultats de la simulació hidràulica. 

###### **4.2.3 Limitacions del mallat** 

El Torrent Vinyer, principal eix fluvial que travessa l’àmbit d’estudi, ha estat canalitzat històricament mitjançant una conducció oberta d’amplada molt reduïda, amb una secció mitjana aproximada de 0,75 m, segons dades de camp. 

Tot i que una representació numèrica molt detallada d’aquesta canalització requeriria una malla amb resolució inferior a 0,75 m, s’ha considerat que aquest nivell de refinament no és justificat. En primer lloc, ja s’ha aplicat un refinament significatiu al model en aquesta zona, amb cel·les d’1 metre, la qual cosa implica un cost computacional considerable. En segon lloc, cal tenir en compte que l’amplada de 0,75 m no és constant al llarg del tram, i que la topografia disponible no té una resolució prou fina com per aportar valor afegit a una discretització més detallada. Finalment, els resultats de la modelització mostren que la capacitat de la canalització es veu superada, i el flux es desborda cap al terreny adjacent, on el comportament general del flux passa a dependre de la morfologia de l’entorn i de la geometria del 

La modelització hidràulica realitzada ha inclòs una fase prèvia de càlcul hidrològic per tal d’establir les condicions de contorn adequades per a cada escenari analitzat. Els cabals d’avinguda considerats s’han obtingut de la secció de cabals normalitzats del visor de l’Agència Catalana de l’Aigua (ACA), els quals han estat determinats mitjançant la metodologia de càlcul racional, tenint en compte les característiques específiques de cada conca. 

Els hidrogrames generats han estat utilitzats com a condicions de contorn a l’entrada de cada llera, segons el seu punt d’incorporació al domini. Els valors de cabal punta per als diferents escenaris de retorn (T100, T500 i MCO) s’han aplicat com a límits superiors (upstream), mentre que per a les condicions de sortida (downstream) s’han establert condicions de flux lliure (estat crític), sobre la base d’un pendent mitjà estimat de 0,001 m/m, calculat a partir de la topografia a la zona de sortida. 

Aquesta aproximació s’ha considerat la més adequada, ja que no existeixen dades prèvies sobre calats o cotes d’aigua aigües avall que permetin fixar condicions més precises. A més, els punts d’interès se situen suficientment allunyats de la sortida del domini, motiu pel qual es considera que l’aplicació de condicions de flux lliure no introdueix errors significatius. La incorporació d’una extensió àmplia del domini ajuda a capturar millor la interacció entre les diferents rieres, especialment en zones on el flux pot mostrar comportaments complexes. A l’interior del domini s’han inclòs diverses estructures hidràuliques, com ara ponts i canalitzacions, les quals es descriuen en detall a la secció 4.2.7. 

###### **4.2.5 Hidrogrames d’entrada** 

Els hidrogrames d’entrada utilitzats en la simulació del present estudi s’han elaborat a partir de la informació disponible al visor de l’Agència Catalana de l'Aigua, realitzant-se una revisió i actualització de les dades d’acord amb la versió disponible en la data de redacció de l’informe, obtenint-se valors de cabal més representatius de les condicions actuals del sistema. Aquest procés es va realitzar per als quatre punts d’entrada corresponents a les lleres modelitzades: Torrent Vinyer, Torrent dels Gitanos, Torrent de les Feixes i Riu d’Or. 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    7

<!-- pàgina 9 -->

Les fitxes de l’ACA proporcionen, a més, informació sobre els temps de concentració, longituds de les lleres i àrees de conca, la qual ha estat emprada per generar hidrogrames representatius per a cada cas i períodes de tornada. Aquests s’exposen gràficament a les Figura 5, Figura 6, Figura 7 i Figura 8. 


_Figura 5. Hidrogrames "Riera de les Feixes"._ 


_Figura 6. Hidrogrames "Riu d’Or”._ 


_Figura 7. Hidrogrames ”Torrent dels Gitanos”._ 


_Figura 8. Hidrogrames ”Torrent Vinyer”._ 

D’acord amb les dimensions reduïdes de les conques aportants i la seva proximitat relativa, s’ha considerat raonable assumir que totes elles responen a un mateix episodi de precipitació, amb una exposició similar a la pluja. Per aquest motiu, en cada escenari de modelització (MCO, T100 i T500) s’ha 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    8

<!-- pàgina 10 -->

utilitzat el mateix període de retorn per a totes les rieres, garantint la coherència en la resposta hidràulica del conjunt del sistema. 

###### **4.2.6 Condicions inicials** 

Per a totes les simulacions realitzades, s’han considerat condicions inicials de llera seca, és a dir, amb absència total de làmina d’aigua a l’inici de l’escenari. 

Aquesta hipòtesi es justifica pel caràcter intermitent dels cursos d’aigua en la zona d’estudi i pel fet que l’objectiu és avaluar escenaris d’avinguda sobtada, a conseqüència de precipitacions intenses. Així, es garanteix una representació conservadora del fenomen, on l’arribada de l’onada d’avinguda genera els efectes més significatius sobre el domini. 

_Taula 1. Dades detallades dels ponts._ 

|**ID ACA**|**Cota rasant**<br>**via [m]**|**Gàlib [m]**|**Amplada**<br>**tauler [m]**|**Longitud**<br>**pont [m]**|**Cota clau**<br>**d'obra [m]**|**Nombre de**<br>**piles**|**Cabal màxim**<br>**de desguàs**<br>**[m³/s]**|
|---|---|---|---|---|---|---|---|
|**200E0602**|246,1|6,2|13|16,5|244|0|284,76|
|**200E0603**|246,4|2,16|9|8,41|245,2|2|35,39|
|**200E0601**|262|5,35|41|3,5|261,35|0|70,38|
|**200E0599**|254,1|6|11|10|252,6|0|190,63|


###### **4.2.7 Ponts i obres de drenatge** 

Amb l’objectiu de garantir la màxima fidelitat en la representació del comportament hidràulic del sistema, s’han incorporat dins del model bidimensional totes les estructures transversals al flux identificades a l’àmbit d’estudi, principalment ponts i culverts que interaccionen amb els cursos d’aigua modelitzats. 

Aquestes estructures tenen un paper rellevant en la distribució de cabals, especialment durant episodis d’avinguda, i poden constituir punts crítics en relació amb la capacitat de desguàs, la generació de ressalts o la possible acumulació de sediments i materials arrossegats. 

Un dels elements clau del sistema hidràulic existent és el culvert principal que canalitza el Torrent Vinyer sota el polígon industrial actual. Aquesta infraestructura s’inicia en el punt on el canal superficial existent desapareix sota el carrer Puigmal, just a la cota d’entrada del sector ja urbanitzat. A partir d’aquí, el flux es soterrat mitjançant un tub circular de formigó amb un diàmetre interior de 2,5 metres, que travessa en direcció sud-est el subsòl del carrer Puigmal, fins arribar a la intersecció amb els carrers Aneto i Moixeró, on manté la seva traça subterrània. El culvert torna a aflorar a superfície a l’altura del carrer Pedraforca, des d’on el flux continua pel seu llit natural fins al Riu d’Or. 

En total, s’han identificat i modelitzat quatre ponts i una canalització soterrada (culvert), repartits en diferents trams de les rieres considerades: 

- Dos ponts sobre el Torrent de les Feixes. 

- Un pont sobre el Riu d’Or. 

- Un pont sobre el Torrent Vinyer. 

- Un culvert circular de formigó de 2,5 m de diàmetre que canalitza el Torrent Vinyer sota el polígon industrial existent. 

Aquesta conducció, tal com s’ha analitzat en el marc de la proposta d’actuació, disposa de capacitat hidràulica suficient per evacuar el cabal corresponent a una avinguda amb període de retorn de 100 anys, raó per la qual es considera que pot haver estat dissenyada com a infraestructura estructural per a la gestió del risc d’inundació del sector. La seva geometria, traçat i estat de conservació fan que sigui perfectament aprofitable com a infraestructura de descàrrega del canal proposat, i constitueix un element central en la proposta de millora de la conducció del torrent. El traçat es pot observar a la Figura 9. 

Tots aquests elements han estat definits en el model mitjançant la funcionalitat específica de HEC-RAS “Geometric Data”, assignant-los les dimensions i característiques hidràuliques obtingudes in situ o a partir de fonts documentals facilitades. 

A la Taula 1 es resumeixen les característiques principals de cadascuna d’aquestes estructures: dimensions, cotes i altres dades rellevants per a la seva modelització. 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    9

<!-- pàgina 11 -->

<!-- Start of picture text -->
Calaix<br>Obra de conducció<br><!-- End of picture text -->

_Figura 9. Culvert Torrent Vinyer_ 


_Figura 11. Calaix de formigó a l'entrada de l'obra de conducció de DN2500 al Torrent Vinyer_ 


_Figura 10. Entrada d'obra de conducció soterrada al Torrent Vinyer (formigó DN2500 amb calaix a l'entrada)._ 

##### **4.3 MODELITZACIÓ DE LA RUGOSITAT** 

La rugositat del terreny és un dels paràmetres hidràulics clau en la simulació de fluxos en làmina lliure, ja que condiciona la resistència al moviment de l’aigua i, per tant, influeix directament en la velocitat i l’alçada del cabal. En aquest estudi, la rugositat s’ha representat mitjançant el coeficient de Manning (n), assignat espacialment sobre el domini de càlcul en funció dels usos del sòl i les característiques de les superfícies travessades pel flux. 

Per a la definició dels valors de Manning s’ha utilitzat com a base el Mapa de Cobertes del Sòl de Catalunya (MCSC), amb una resolució adequada a escala d’estudi. Aquesta informació ha estat contrastada amb ortofotografies recents i amb l’observació directa en la visita de camp per ajustar els valors a la realitat física de l’àmbit. 

A la Taula 2 es presenta el conjunt de valors adoptats segons el tipus de superfície i la Figura 12, la localització del tipus de sòl. 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    10

<!-- pàgina 12 -->

_Taula 2. Coeficients de Manning segons ús del sòl._ 

|**Tipus**|**Coeficient de Manning (n)**|
|---|---|
|**Sòl nu forestal**|0,03|
|**Bosc de ribera**|0,07|
|**Matollar**|0,0625|
|**Prats i herbassars**|0,035|
|**Conreus herbacis**|0,04|
|**Zones urbanes laxes**|0,1|
|**Vinyes**|0,05|
|**Zones esportives i de lleure**|0,09|
|**Oliverars**|0,06|


A la Figura 12 es pot observar la distribució del ús del sòl corresponent a la situació actual, sense la urbanització projectada. Aquesta situació difereix clarament de l’escenari mostrat a la Figura 13, corresponent als escenaris en què el sector de Sant Isidre es troba plenament urbanitzat. 

En aquest escenari futur, s’ha atribuït un coeficient de Manning propi de zones urbanes a totes aquelles àrees que, segons el planejament urbanístic, es convertiran en superfícies impermeables, com ara edificis industrials, zones d’aparcament i carrers. Per a les àrees verdes urbanes projectades, s’ha assignat un valor equivalent al dels prats i herbassars, reflectint les seves característiques permeables i baixa resistència al flux superficial. 


_Figura 12. Mapa d’ús de sòl (situació actual)._ 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    11

<!-- pàgina 13 -->

_Figura 13. Mapa d’ús de sòl (situació futura amb terreny construït)._ 

Els valors han estat aplicats en format raster sobre el model digital del terreny dins del programari HECRAS 6.6, de manera que cada cel·la del model disposa d’un valor específic assignat. Aquesta metodologia permet capturar amb precisió la variabilitat de les condicions de resistència al flux dins de l’àmbit simulat. 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    12

<!-- pàgina 14 -->

#### **5 RESULTATS I ANÀLISIS** 

##### **5.1 SITUACIÓ ACTUAL** 

La primera fase de l’anàlisi hidrodinàmica contempla l’escenari corresponent a la situació actual del sector de Sant Isidre, és a dir, sense la urbanització projectada. En aquest escenari, tota la zona d’estudi es troba ocupada per àrees verdes, conreus i vegetació espontània, amb l’excepció de la canalització existent del Torrent Vinyer que, com s'ha detallat en apartats anteriors, presenta una secció molt reduïda i no és capaç de contenir el flux durant episodis d’avinguda intensa. 

Segons el Mapa Urbanístic de Catalunya (MUC), l’àmbit en què es projecta l’ampliació del polígon industrial figura com a sòl urbanitzable industrial a data 30/12/2016. Aquesta dada és de gran rellevància en l’àmbit dels estudis d’inundabilitat, ja que la normativa vigent distingeix clarament entre sòl rural i sòl urbanitzat a efectes de la regulació hidràulica i les condicions de compatibilitat amb el risc d’inundació. 

En concret, el Reial decret 849/1986, pel qual s’aprova el Reglament del Domini Públic Hidràulic (RDPH), estableix que: 

- A les Zones de Flux Preferent (ZFP), el desenvolupament de noves edificacions està fortament restringit en sòl rural 

- Igualment, a les Zones Inundables (ZI), el fet que el sòl estigui ja classificat com a urbanitzable determina quines condicions tècniques i preventives s’han de complir per tal que la urbanització sigui viable, especialment pel que fa a la implantació de mesures de protecció passives (com cotes mínimes, tancaments estancs, vies d’evacuació, etc.) 

Abans de procedir amb l’anàlisi hidràulica pròpiament dita, s’ha dut a terme un estudi de les ortofotografies històriques disponibles per a la zona, amb l’objectiu de detectar indicis del traçat original del Torrent Vinyer a través de l’observació de patrons de vegetació i morfologia del terreny. Aquesta anàlisi és especialment útil en entorns com el mediterrani, on la presència d’aigua tendeix a afavorir la vegetació espontània i més densa, constituint així un indicador natural de pas d’aigua. 

A la Figura 14 es pot observar que la canalització del Torrent del Vinyer existent no segueix el que aparentment era el traçat natural original del torrent, segons es dedueix de l’anàlisi visual de la vegetació persistent al llarg del temps. Aquestes zones més verdes, visibles en diverses èpoques, indiquen la possible presència històrica d’humitat al sòl, en contrast amb les àrees properes més seques. Aquest indici reforça la hipòtesi que la canalització va modificar parcialment el curs natural del torrent, i permet esbossar el 

que podria ser el seu camí original. És important destacar que la urbanització projectada es mostra a totes les figures a continuació com una àrea delimitada mitjançant línia discontínua vermella o línia magenta, segons el cas, amb la finalitat de facilitar-ne la identificació respecte a les zones inundables obtingudes en les simulacions. 


_Figura 14. Evolució històrica de les ortofotografies del sector._ 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    13

<!-- pàgina 15 -->

A partir d’aquesta interpretació preliminar, s’ha procedit a la modelització hidràulica per a verificar si el flux real es comporta d’acord amb aquesta hipòtesi, i si, durant escenaris d’avinguda, l’aigua tendeix a recuperar el seu traçat històric. 

**És important destacar que el fet que l’aigua no arribi a l’obra de drenatge existent, dissenyada a priori per tal de controlar i dirigir l’escorrentiu cap a una zona segura i evitar inundacions, requereix l’adequació de la infraestructura per a que aquesta recuperi la seva funcionalitat.** 

Dels resultats per a la MCO es conclou que al Torrent del Vinyer l’aigua tendeix a sobreeixir pel canal existent i seguir la orografia del terreny fins a arribar al punt baix topogràfic, tal i com indicaven les imatges històriques. En arribar a aquest punt no hi ha cap obra de drenatge que permeti capturar el cabal i dirigirlo cap a un punt d’abocament controlat pel que l’aigua creua el carrer Puigmal i continua circulant pel polígon existent aigües avall. 

D’acord amb les condicions de contorn, la configuració del model i la rugositat aplicada a la situació actual, es presenten a continuació els mapes de calat i velocitat per als diferents escenaris de recurrència de 100 i 500 anys. 


_Figura 15. Calats – MCO – Situació Actual (Màxima Crescuda Ordinària)._ 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    14

<!-- pàgina 16 -->

_Figura 16. Calats – T100 – Situació Actual._ 

_Figura 17. Velocitats – T100 – Situació Actual._ 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    15

<!-- pàgina 17 -->

_Figura 18. Calats – T500 – Situació Actual._ 

_Figura 19. Velocitats – T500 – Situació Actual._ 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    16

<!-- pàgina 18 -->

D’una banda, al Torrent del Vinyer i de la mateixa manera que per a la MCO, els resultats de les figures anteriors mostren una bona coherència amb les observacions derivades de les ortofotografies històriques. Les zones que, en imatges antigues, es mantenien verdes de manera persistent al llarg dels anys coincideixen amb les àrees que el model identifica com a potencialment inundables. Aquesta correspondència reforça la hipòtesi que el torrent, tot i haver estat parcialment canalitzat, continua tenint una tendència natural a desbordar-se i ocupar el seu traçat original quan es produeixen episodis de pluja intensa. Addicionalment, durant la inspecció de camp es va evidenciar la presència de vegetació densa i d’elevada alçada dins del llit del torrent, fet que va dificultar l’obtenció precisa de la secció hidràulica real. Aquesta condició pot generar una certa distorsió en la representació del flux i en la modelització de la distribució dels cabals cap a ambdues ribes, observant-se una lleugera tendència al desbordament cap al marge esquerre. 

A la imatge següent es presenta una fotografia presa durant la visita de camp, en la qual s’evidencia l’elevada densitat i alçada de la vegetació present al llit del torrent, condició que influeix en els resultats obtinguts de l’anàlisi hidràulica. 


<!-- Start of picture text -->
Entrada ODT Torrent Vinyer<br><!-- End of picture text -->

_Figura 20. Vegetació present al torrent Vinyer_ 

D’altra banda, a la zona del carrer Puigmal on es preveu la implantació d’una estructura tipus pont sobre el Riu d’Or, s’observa una extensió significativa de la taca d’inundació per als períodes de retorn de 100 i 500 anys, així com velocitats de l’ordre de 3 a 4 m/s. Aquestes condicions hidràuliques s’han de tenir en 

compte en el disseny, especialment pel que fa a la protecció de les piles d’un possible pont, amb l’objectiu d’evitar processos de soscavació i erosió associats al règim de flux. 

D’acord amb el que estableix l’article 74 del Pla de gestió del districte de conca fluvial de Catalunya, relatiu als criteris per a la construcció d’infraestructures transversals en cursos fluvials, el disseny de l’estructura tipus pont prevista sobre el Riu d’Or haurà de garantir el respecte de la Zona de Flux Preferent (ZFP), assegurant en tot moment la continuïtat hidràulica del llit fluvial i evitant-ne l’obstrucció. 

Així mateix, la disposició de piles i estreps haurà de preservar la capacitat de desguàs, mantenint les separacions mínimes necessàries per a evitar la generació de turbulències, increments locals del calat i processos d’escolament i erosió per soscavació. Igualment, el dimensionament de l’estructura haurà de considerar els resultats obtinguts per al període de retorn de 100 anys, garantint que la infraestructura no produeixi afeccions significatives aigües amunt ni aigües avall. 

De la mateixa manera, les cotes de rasant del tauler hauran de situar-se per sobre del nivell d’energia de l’aigua corresponent al període de retorn de 100 anys. Els resultats de la làmina d’aigua i de la línia d’energia a la zona del pas viari amb el riu es presenten a continuació: 

_Taula 3 Cotes de referència per al disseny del pont al Riu d’Or_ 

|**Riu d'Or amb Carrer Puigmal**||
|---|---|
|Cota làmina d’aigua T100(m)|255,70|
|Cota línia d’energia T10(m)|257,30|


Figura 21. Perfil longitudinal ubicació pont del Riu d’Or amb Carrer Puigmal 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    17

<!-- pàgina 19 -->

En qualsevol cas, el disseny final de l’estructura haurà de justificar-se mitjançant l’anàlisi hidràulica específica del punt de creuament, d’acord amb la normativa vigent, assegurant la compatibilitat amb el Domini Públic Hidràulic (DPH), la Zona de Flux Preferent (ZFP) i la minimització d’afeccions sobre el règim natural del riu. 

garantir la seguretat hidràulica d’aquestes edificacions i minimitzar el risc d’inundació, es proposa una actuació correctora basada en la adequació i renaturalització del tram del Torrent Vinyer des del camí agrícola fins a finalitzar a l’obra de drenatge, per tal de recuperar la funcionalitat per a la que aquesta va ser dissenyada i evitar inundacions aigües avall. 

Pel que fa als valors obtinguts en les simulacions de situació actual, tant els calats com les velocitats tendeixen a mantenir-se en valors moderats. A la major part del sector, la làmina d’aigua no supera el metre de profunditat i les velocitats amb rangs que oscil·len entre 1,2 i 4 m/s. Això indica que, en condicions generals, el comportament hidràulic no presenta un risc elevat per a la seguretat de persones o infraestructures. Només en punts molt concrets s’observen valors més alts, especialment en el tram de canalització existent de 0,75 metres d’amplada, on el flux es concentra i augmenta localment la seva energia. Aquestes zones puntuals expliquen la presència d’àrees de perillositat alta, que es localitzen just davant del tram més profund de la canalització, i responen a la geometria estreta que accelera el flux abans que es desbordi. 

Aquesta proposta consisteix en l’ampliació i adequació integral de la secció existent de la llera mitjançant una geometria trapezoidal adaptada, amb l’objectiu de reconduir de manera controlada i segura el flux hidràulic des del camí agrícola fins a l’obra de drenatge existent. L’actuació s’haurà d’executar de forma contínua al llarg de tot aquest tram, garantint la correcta conducció dels cabals fins a la infraestructura actualment operativa: una canonada de formigó armat de 2,5 metres de diàmetre (DN2500) soterrada sota el polígon industrial existent i amb descàrrega directa al Riu d’Or. Aquesta infraestructura ha estat avaluada hidràulicament, confirmant-se que disposa de capacitat suficient per evacuar el cabal complet del torrent en escenaris d’avinguda associats a períodes de retorn de fins a 100 anys. 

Tenint en compte els resultats obtinguts en la modelització hidràulica, s’evidencia que, en la situació actual, el canal existent destinat a l’evacuació dels cabals del Torrent del Vinyer presenta desbordaments cap a les zones perimetrals objecte d’estudi. Per tant, es constata que la problemàtica hidràulica ja existeix en l’estat actual, amb independència del futur desenvolupament urbanístic previst. 

En aquest sentit, la incorporació de la futura urbanització no comportaria, per si mateixa, una alteració significativa del comportament hidràulic actual del torrent, atès que els desbordaments ja es produeixen en les condicions existents. No obstant això, amb l’objectiu de millorar el funcionament hidràulic de l’àmbit i garantir la compatibilitat de l’actuació projectada amb la dinàmica fluvial de l’entorn, s’ha procedit al desenvolupament d’una simulació hidràulica que incorpora les actuacions correctores proposades. 

Aquestes actuacions tenen com a finalitat minimitzar o eliminar els desbordaments detectats, assegurant alhora que no es generin afectacions negatives ni increments del risc d’inundació sobre tercers, tant aigües amunt com aigües avall de l’actuació, i preservant les condicions hidràuliques i ambientals actuals del torrent. 

##### **5.2 SITUACIÓ FUTURA: PROPOSTA D’ACTUACIÓ** 

Addicionalment, es proposa l’execució de motes de protecció a ambdues marges de la llera desenvolupades de forma contínua des del camí agrícola fins a la connexió amb l’obra de drenatge existent, i de dos planes d’inundació; aquestes estructures tenen com a finalitat mitigar els desbordaments associats a episodis extraordinaris de fins a 500 anys de període de retorn, reduint els calats que eventualment es puguin generar a les zones adjacents, de manera que no es produeixin afectacions significatives sobre l’entorn ni sobre les futures actuacions previstes. 

Cal destacar que l’inici dels desbordaments es localitza actualment al tram més obert i expandit del torrent, proper al camí agrícola, motiu pel qual les actuacions proposades es plantegen des d’aquest punt i al llarg de tot el recorregut hidràulic fins a la infraestructura de drenatge existent. 

A continuació, es presenten les dimensions proposades per garantir l’adequat drenatge i funcionament hidràulic del torrent davant dels diferents escenaris de pluja analitzats. 

El canal naturalitzat es dissenya amb les següents característiques (vegeu Figura 22): 

- Secció trapezoidal amb talussos 1:1 (H:V) 

- Ampliació constant al llarg de tot el tram, amb una amplada de fons del canal de 3,0 metres 

- Profunditat mínima d’1,5 metres, amb adaptacions locals segons el relleu 

Els resultats de la modelització per a l’escenari actual han evidenciat que, malgrat que les afectacions per inundació no són greus, sí que existeixen àrees puntuals dins del sòl urbanitzable industrial on les edificacions projectades es veuen lleument afectades durant episodis de crescuda. Amb l’objectiu de 

Les motes de protecció implementades als marges del torrent presenten les següents característiques: 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    18

<!-- pàgina 20 -->

- Secció trapezoidal amb talussos 1:1 (H:V) 

- Amplada de coronació de 0,60 m 

- S’ha definit amb una alçada mitjana de l’ordre de 0,80 m, ajustant-se localment en funció de les cotes del terreny natural per tal de garantir-ne una adequada integració geomètrica i la funcionalitat hidràulica 

Les planes d’inundació proposats són dos: el primer amb una àrea de 2.700 m² i el segon amb una 

àrea de 3.500 m² aproximadament. 


<!-- Start of picture text -->
Camí agrícola<br>Ampliació<br>proposada<br>Obra de drenatge existent<br>Mota de protecció<br>proposada<br>Plana d’inundació<br>per a T500<br><!-- End of picture text -->

_Figura 22. Vista a la planta de la proposta de ampliació,  renaturalització,  motes de protecció i planes d’inundació._ 

Aquest disseny ha tingut en compte la dispersió lateral del flux en la fase inicial del recorregut, i busca una progressiva concentració i conducció del cabal cap a una secció eficient i plenament compatible amb la infraestructura de drenatge existent. 

A continuació, es presenten la planta general, una vista tridimensional i les seccions tipus de les actuacions proposades per a la millora hidràulica de l’àmbit d’estudi i la reducció del risc d’inundació davant episodis d’avinguda. 


_Figura 23. Planta general de les actuacions proposades_ 


_Figura 24. Vista tridimensional de les actuacions proposades_ 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    19

<!-- pàgina 21 -->

_Figura 28. Seccions tipus de les actuacions proposades PK0+462.08_ 

_Figura 25. Seccions tipus de les actuacions proposades PK0+250_ 


Així mateix, a la zona de connexió amb l’obra de drenatge existeix una estructura de dissipació i una zona d’amortiment que s’ha de mantenir en les seves condicions actuals, atès el seu paper en l’atenuació dels cabals durant episodis extrems. Aquesta configuració contribueix a la reducció de l’energia del flux en esdeveniments d’elevada magnitud, considerant que l’obra de drenatge transversal (ODT), en règim de làmina lliure, podria no disposar de capacitat suficient per evacuar la totalitat dels cabals associats a un període de retorn de T500. 

En la imatge següent s’observen les estructures indicades anteriorment: 

_Figura 26. Seccions tipus de les actuacions proposades PK0+340_ 


_Figura 27. Seccions tipus de les actuacions proposades PK0+460_ 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    20

<!-- pàgina 22 -->

<!-- Start of picture text -->
Dissipador<br>d’energia<br><!-- End of picture text -->


_Figura 30. Calats – MCO – Situació futura: proposta d’actuació (Màxima Crescuda Ordinària)._ 

_Figura 29. Dissipador d’energia i zona d’amortiment a l’entrada del calaix de la ODT al Torrent Vinyer._ 

A continuació es presenten els resultats de la modelització hidràulica per a aquest escenari que preveu l’ampliació i la restauració hidràulica del torrent, així com l’execució de motes de protecció a ambdues marges de la llera, seguint l’estructura de figures emprada en els apartats anteriors (Figura 30 a Figura 38), amb mapes de calats i velocitats, delimitacions del domini públic hidràulic i zonificació, perillositat, zona de flux preferent, i comparatives rellevants. 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    21

<!-- pàgina 23 -->

_Figura 31. Velocitats – MCO – Situació futura: proposta d’actuació (Màxima Crescuda Ordinària)._ 

_Figura 32. Domini Públic Hidràulic i Zonificació (DPH, Zona de Servitud, Zona de Policia)_ 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    22

<!-- pàgina 24 -->

_Figura 33.Calats – T100 – Situació futura: proposta d’actuació._ 

_Figura 34. Velocitats – T100 – Situació futura: proposta d’actuació._ 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    23

<!-- pàgina 25 -->

_Figura 35. Zones de perillositat baixa, mitjana i alta – T100 – Situació futura: proposta d’actuació._ 

_Figura 36. Zona de flux preferent (ZFP)_ 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    24

<!-- pàgina 26 -->

_Figura 37. Calats – T500 – Situació futura: proposta d’actuació._ 

_Figura 38. Velocitats – T500 – Situació futura: proposta d’actuació._ 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    25

<!-- pàgina 27 -->

Els resultats mostren que la ampliació de la llera naturalitzada i implementació de la mota de protecció als marges del torrent,  és altament efectiva per conduir el cabal del Torrent Vinyer de manera segura fins a la sortida. L’aigua roman dins del nou traçat, i les zones que anteriorment es veien lleument afectades per l’aigua —tant del sòl urbanitzable com del polígon ja construït— queden ara lliures d’inundació. 

Aquesta solució no només protegeix les noves edificacions sinó que també té un impacte positiu sobre el polígon industrial ja existent. La nova configuració hidràulica millora la concentració i conducció del flux cap a la infraestructura soterrada de bona capacitat, i com es pot observar a les figures presentades anteriorment, els calats en aquest sector es redueixen pràcticament a zero, eliminant qualsevol afectació. 

A més, s’ha verificat que la conducció de formigó armat de 2,5 m de diàmetre interior (DN2500) disposa de capacitat hidràulica per transportar el cabal de disseny associat a un període de retorn de 100 anys. No obstant això, per un període de retorn de 500 anys, la conducció treballa en règim pressuritzat i no en làmina lliure, generant-se un rabeig localitzat a l’estructura d’alleujament existent destinada a l’evacuació de les aigües del torrent. En aquest sentit, es pot considerar que la infraestructura compleix els criteris i exigències establerts per la normativa per a aquest tipus d’obres de drenatge. 

hidràulica associada resulta moderada i compatible amb el funcionament esperable de la infraestructura davant d’esdeveniments de caràcter extrem. 

A continuació es presenten els mapes de diferències de calats i velocitats entre la situació actual i la futura per un període de retorn de 500 anys, obtinguts a partir de la modelització hidràulica realitzada. Els resultats evidencien una reducció significativa de les àrees potencialment inundables, amb l’eliminació de les afeccions sobre les parcel·les corresponents als futurs sectors urbanitzables i als polígons industrials existents. Aquest comportament es deu a la millora de la capacitat d’endegament del sistema, associada a l’ampliació i renaturalització del tram de la llera, que optimitza la conducció dels cabals cap a l’obra de drenatge existent i la seva posterior descàrrega al riu d’Or. A l’interior de la llera s’observa un increment de calats i velocitats, coherent amb la concentració del flux anteriorment desbordat sobre les parcel·les, sense que es registrin variacions hidràulicament significatives ni increments anòmals respecte del comportament global del sistema. 

Com ja s’ha esmentat anteriorment, per a l’escenari corresponent a un període de retorn de 500 anys, la infraestructura no disposa de capacitat hidràulica suficient per evacuar la totalitat dels cabals generats, atès que l’obra no va ser concebuda ni dimensionada per a aquest nivell de recurrència. Tal com s’ha indicat prèviament, la normativa i els criteris habituals de disseny estableixen el dimensionament d’aquest tipus d’estructures per a períodes de retorn de l’ordre de 100 anys. Sota aquestes condicions, es produeix un increment del rabeig hidràulic, superant fins i tot la capacitat de sobreeiximent de l’estructura existent i generant-se desbordaments tant en la situació actual com en l’escenari futur. No obstant això, els resultats obtinguts mostren que les variacions entre ambdós situacions són poc significatives en termes de calats i nivells d’aigua, fet que indica que el comportament hidràulic global del sistema es manté similar davant d’episodis extrems. Així mateix, atès que l’obra de drenatge existent no disposa de capacitat hidràulica suficient per evacuar la totalitat dels cabals associats al període de retorn T500, es proposa la generació de dues planes d’inundació per a aquest escenari. Aquestes zones tindran com a funció principal reduir la làmina d’aigua a la zona baixa i afavorir la retenció temporal i la redistribució dels cabals durant l’avinguda, de manera que, en aquest episodi extrem, l’obra de drenatge pugui millorar les seves condicions de desguàs, reduint el seu funcionament en càrrega i, per tant, el grau de pressurització de la conducció, per a aquest període. Aquest comportament permet considerar que, tot i que es puguin produir desbordaments superficials durant aquest tipus d’episodis extraordinaris, l’afecció 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    26

<!-- pàgina 28 -->

_Figura 39. Diferències de calats – T500._ 

_Figura 40. Diferències de velocitats – T500._ 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    27

<!-- pàgina 29 -->

Així mateix, els resultats indiquen que no es generen increments significatius dels nivells d’inundació a les zones adjacents a l’àmbit d’actuació. Tot i això, s’observa de manera puntual un lleuger increment de l’extensió de la taca d’inundació en alguns sectors fora de l’àmbit d’intervenció, principalment associat a la nova redistribució i concentració dels fluxos dins del curs fluvial. No obstant això, aquestes variacions presenten una magnitud reduïda i no impliquen afeccions hidràuliques rellevants ni alteracions significatives de les condicions existents a l’entorn. 

Considerant que el disseny del pont sobre el Riu d’Or s’ajusti al que s’estableix en el numeral 5.1 i que la rasant de la infraestructura se situï d’acord amb la cota de la línia d’energia indicada a la Taula 3, no es preveuen, en la situació futura, afectacions significatives en termes de calats, velocitats, Domini Públic Hidràulic (DPH) ni de la Zona de Flux Preferent (ZFP). 

dimensions aproximades definides en aquest estudi. Aquesta valoració ha estat elaborada mitjançant preus unitaris actualitzats extrets del banc de dades BEDEC del ITeC, i inclou tant les partides principals d’obra com els costos indirectes associats a la gestió, seguretat i redacció del projecte. 

El pressupost contempla operacions com el desbrossament i preparació del terreny, els moviments de terres per a la formació de la nova secció trapezoidal, la protecció del llit i talussos mitjançant geocèl·lules, les obres auxiliars de connexió amb la conducció existent (DN2500), les mesures ambientals i de revegetació amb espècies de ribera, i finalment, s’inclou el dimensionament de les motes de protecció associades als marges del torrent. Així mateix, s’hi inclouen les despeses derivades de la seguretat i salut, gestió de residus, direcció d’obra i beneficis industrials, d’acord amb els percentatges habituals per aquest tipus d’intervenció. 

No obstant això, atès que el comportament hidràulic pot veure’s condicionat per la geometria final de l’estructura i la disposició real dels seus elements (piles, estreps i elements de protecció), es recomana la realització d’un anàlisi hidràulic de detall específic d’aquesta zona, un cop definida la implantació definitiva del pont, amb l’objectiu de verificar i validar que les condicions de flux no generen afectacions locals no contemplades en la modelització inicial. 

A la taula següent (Taula 4) es presenta un resum del pressupost estimat de l’actuació.  Aquest valor orientatiu pot considerar-se com a base per a futures fases de redacció de projecte executiu i tramitació administrativa. És important remarcar que es tracta d’una valoració preliminar i que pot estar subjecta a ajustos segons les solucions constructives definitives i la disponibilitat de materials i mitjans durant la seva execució. 

En conjunt, l’actuació proposada millora de manera global el comportament hidràulic del sistema, reduint les zones inundables i optimitzant la capacitat de transport del flux, sense generar impactes adversos significatius sobre l’entorn fluvial. 

D’acord amb els criteris de gestió hidràulica establerts per l’Agència Catalana de l’Aigua en el Pla de Gestió del Districte de Conca Fluvial de Catalunya (2022–2027), aquest tipus d’intervencions poden ser admeses dins de zones inundables quan tenen per finalitat protegir infraestructures existents o planificades, sempre que no es generin nous riscos i es compleixin els requisits tècnics i ambientals corresponents. 

La proposta de ampliació i renaturalització plantejada compleix plenament amb aquests requisits: minimitza les afectacions, optimitza el funcionament d’una infraestructura existent dissenyada probablement amb aquest objectiu, millora la seguretat hidràulica general del sector i afavoreix la laminació i gestió natural dels cabals. 

_Taula 4. Resum de la valoració econòmica de la proposta d’actuació._ 

|**Mesures correctores d'inundabilitat**|**PEM**|**PEC s/IVA**|
|---|---|---|
|**Reperfilat Torrent Vinyer**|**68.663,20 €**|**81.709,21 €**|
|Esbrossada|3.631,00 €||
|Excavació t.v.|6.535,80 €||
|Excavació terreny comp.|8.185,20 €||
|Transport interior|11.906,40 €||
|Terraplenat mat. exc.|3.990,00 €||
|Acabat i allisada talussos (m2)|6.535,80 €||
|Hidrosembra|10.893,00 €||
|Transport terres|8.493,00 €||
|Disposició terres|8.493,00 €||
|**Renaturalització de l'espai fluvial Torrent Vinyer**|**181.550,00 €**|**216.044,50 €**|
|**Total mesures correctores inundabilitat**|**250.213,20 €**|**297.753,71 €**|


###### **5.2.1 Valoració econòmica de la proposta** 

Amb l’objectiu de complementar l’anàlisi hidràulica amb una estimació inicial de costos, s’ha realitzat una valoració econòmica preliminar de l’actuació proposada, segons la geometria exposada i les 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    28

<!-- pàgina 30 -->

#### **6 CONCLUSIONS** 

El present estudi d’inundabilitat s’ha elaborat amb l’objectiu d’avaluar el comportament hidràulic del sector de Sant Isidre, al municipi de Sant Fruitós de Bages, tant en la seva configuració actual com en escenaris futurs derivats del seu desenvolupament com a sòl urbanitzable industrial. L’anàlisi s’ha realitzat d’acord amb el marc normatiu establert pel Reial decret 849/1986, que aprova el Reglament del Domini Públic Hidràulic (RDPH), el qual regula les condicions d’edificació i ús del sòl en funció del risc d’inundació. 

En aquest sentit, es pot considerar que les condicions de seguretat hidràulica aigües amunt, aigües avall i als punts adjacents a l’àmbit d’actuació es mantenen sense empitjorar respecte de la situació existent, fins i tot davant episodis hidrològics de caràcter excepcional. 

La proposta compleix també amb els requisits del Pla de Gestió del Districte de Conca Fluvial de Catalunya (2022–2027), que permet actuacions dins de zones inundables quan aquestes tenen com a objectiu la protecció d’infraestructures existents o planificades. 

L’estudi ha evidenciat que, fins i tot en absència de noves construccions, el sector ja presenta afectacions per inundació en escenaris d’avinguda amb períodes de retorn de 100 i 500 anys. Aquestes afectacions es produeixen tot i l’existència d’una conducció soterrada de gran capacitat (DN2500), que condueix el torrent fins al Riu d’Or a través del polígon industrial. La configuració plana del terreny i la manca de definició d’una llera clara en el tram superior generen una dispersió del flux superficial que limita l’eficàcia del sistema actual. 

Per donar resposta a aquesta situació, s’ha proposat una actuació basada en l’ampliació i renaturalització del tram final del torrent, mitjançant la configuració d’una llera trapezoidal adaptada i integrada hidràulicament i geomorfològicament amb la infraestructura existent. Complementàriament, es planteja l’execució de motes de protecció paral·leles a la llera en ambdós marges del torrent i de dos planes d’inundació, amb l’objectiu de contenir els desbordaments associats a episodis d’elevada recurrència i millorar les condicions d’endegament del flux. La solució proposada permetrà reconduir els cabals de manera més ordenada i controlada, reduint les afeccions identificades a l’àmbit d’estudi i millorant la capacitat hidràulica i la funcionalitat global del sistema de drenatge, mantenint al mateix temps una adequada integració amb l’entorn fluvial existent. 

Complementàriament, s’ha realitzat una valoració econòmica preliminar de l’actuació, que situa el cost d’execució material estimat és de DOS-CENTS CINQUANTA MIL DOS-CENTS TRETZE EUROS AMB VINT CÈNTIMS. Aquesta xifra es considera raonable per a una actuació d’aquest abast i aporta un argument addicional de viabilitat, demostrant que es tracta d’una solució no només funcional i sostenible, sinó també econòmicament assumible dins del context del planejament urbanístic. 

Per tot l’exposat, es conclou que la proposta és hidràulicament viable, ambientalment responsable, tècnicament fonamentada i econòmicament raonable, i que constitueix una mesura eficaç per garantir el desenvolupament segur del sector de Sant Isidre. Aquest estudi proporciona així un suport tècnic sòlid a la seva viabilitat, en compliment de la normativa vigent i amb una visió preventiva, eficient i integradora del territori. 

Els resultats obtinguts evidencien una reducció significativa de les zones afectades per inundació, eliminant-se completament les afeccions per als períodes de retorn analitzats, tant sobre les parcel·les industrials projectades com sobre aquelles actualment edificades. 

Per a l’escenari associat al període de retorn de 500 anys, i considerant que l’obra de drenatge existent va ser originalment dissenyada d’acord amb la normativa vigent per a un període de retorn de 100 anys, la capacitat hidràulica de la infraestructura resulta insuficient per evacuar la totalitat dels cabals extrems generats sota aquest escenari extraordinari. Com a conseqüència, es produeix un efecte de rabeig hidràulic que pot generar desbordaments localitzats a les zones adjacents al torrent. No obstant això, els resultats de la modelització mostren que aquests desbordaments presenten una afecció limitada, registrant-se calats reduïts a les àrees on s’identifica l’extensió de la làmina d’aigua per a l’escenari T500. 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    29

<!-- pàgina 31 -->

### **7 PLÀNOLS** 

MEMÒRIA                                                                                                                                                                                                                                                                                                                                                                    30

<!-- pàgina 32 -->

PALLARS JUSSÀ È

ei L:

i SOLSONÈS pp

v

RIPOLLÈS Ms,
3 dire,

5 GARROTXA)

er)
£

a
un

ALT EMPORDÀ

i GIRONÈ

5 Z 1
,F EMPORDÀ

ME /

SITUACIÓ COMARCAL

CATALUNYA
ESCALA S/E ESCALA 1/250000
ls ta
INDEX DE PLÀNOLS
NUM. PLÀNOL (DESCRIPCIÓ NUM.FULLS
BA 1 SITUACIÓ l ÍNDEX DE PLÀNOLS 1
7a 3 2 EMPLAÇAMENT 1
A 3 SITUACIÓ ACTUAL
7 3.1 TIO0-CALATS 1
3.2 T100-VELOCITATS 1
3.3 T500-CALATS 1
3.4 TSD0-VELOCITATS 1
GR 4 SITUACIÓ FUTURA PROPOSTA ACTUACIÓ
x : S i 41 MCD-CALATS 1
5 L d.2 HCO-VELOCITATS 1
$ 4.3 TIOD-CALATS 1
L 3 4.4 TI00-VELOCITATS 1
za 4.5 TS00-CALATS 1
L dE T5SD0-VELOCITATS 1
yú 4.7 SUPERPOSICIÓ CARTOGRAFIA INUNDABILITAT 1
dE - A 4.8 CONIFICACIÓ 1
RE VE z B. 4.9 PERILLOSITAT 1
EB "i 4.10 ZONA DE FLUX PREFERENT 1
EE fes. RC 76
EMPLAÇAMENT
ESCALA 1/25000
PROMOTOR: CONSULTING: L'ENGINYER AUTOR DEL PROJECTE: ESCALES: 1:25,000 TÍTOL DEL PROJECTE: NOM DEL PLÀNOL: DATA: PLÀNOL Núm.
Codelfe penedès 2006, S.L. OI U JJ A (M012 RAMÓN FONT DIN 43: AL EM. DE SANT PRUITOS DE BAGES SITUACIÓ I ÍNDEX UN 2026 lt ori

<!-- pàgina 33 -->

do N M . : I me

mes

2812

384

ma
EL)

858

. 1 : 4 / x, x h 3 I 4 / 2830
s / j " i / 2515 : ) Pi /

m3

mn

m3

lígon industrial /£
Sant Isidre /£
2820 Mu

ma

812

m3

Yo

826

4

7817

ms

Ed A m2

PROMOTOR: CONSULTING: L'ENGINYER AUTOR DEL PROJECTE: ESCALES: 1:5,000 TÍTOL DEL PROJECTE: DATA: PLÀNOL Núm.

, . . ESTUDI D'INUNDABILITAT DEL SECTOR SANT ISIDRE,
Codelfe Penedès 2006, S.L. OJLUN EN CIAE RAMÓN FONT DIN 43: AL T.M. DE SANT FRUITÓS DE BAGES EMPLAÇAMENT NS Ti or 1

<!-- pàgina 34 -->

Mn ns 4 — er

PROMOTOR:

Codelfe Penedès 2006, S.L.

CONSULTING:

O

U

v

L'ENGII

NYER AUTOR DEL PROJECTE:

RAMÓN FONT

a LL. :
ESCALES: 1:5,000
DIN A3:

TÍTOL DEL PROJECTE:

NOM DEL PLÀNOL:

ESTUDI D'INUNDABILITAT DEL SECTOR SANT ISIDRE,
AL T.M. DE SANT FRUITOS DE BAGES

SITUACIÓ ACTUAL
T100 - MAPA DE CALATS MÀXIMS

Mapa de

calats màxims

cs 0.3
0 0.3-05
ll 0.5-0.8
Ll 0.8- 1.0

1.0 - 1.3

1.3- 1.5
EE 1.5 - 1.8
NEN 1.8 - 2.0
NEN : 2.0

Zona d'estudi

JUNY 2026

PLÀNOL Núm.

FULL 1 DE 1

<!-- pàgina 35 -->

Mapa de i
velocitats — 27
màximes

es 0.3

0.3 - 0.5

0.5 - 0.8

0.8 - 1.0

Inundació greu
(Perillositat alta)

is Ed de.
PROMOTOR: L'ENGINYER AUTOR DEL PROJECTE: ESCALES: 1:5,000

NOM DEL PLÀNOL:
ESTUDI D'INUNDABILITAT DEL SECTOR SANT ISIDRE,
Codelfe Penedès 2006, S.L. RAMÓN FONT DIN A3:

AL T.M. DE SANT FRUITÓS DE BAGES

SITUACIÓ ACTUAL 3.2

T100 - MAPA DE VELOCITATS MÀXIMES JUNY 2026

pesiori) DE 1

<!-- pàgina 36 -->

PROMOTOR:

Codelfe Penedès 2006, S.L.

CONSULTING:

O

U

RAMÓN FONT

ESCALES: 1:5,000 TÍTOL DEL PROJECTE:

DIN A3:

ESTUDI D'INUNDABILITAT DEL SECTOR SANT ISIDRE,
AL T.M. DE SANT FRUITOS DE BAGES

NOM DEL PLÀNOL:

T500 -

SITUACIÓ ACTUAL
MAPA DE CALATS MÀXIMS

PE
But. hJ

Mapa de

calats màxims

RE 0.3
0 0.3-05
ll 0.5-0.8
El 0.8-1.0
1.0 - 1.3
1.3- 1.5
EN 1.5- 1.8
NEN 1.8 - 2.0
EN : 2.0

Zona d'estudi

DATA:
JUNY 2026

PLÀNOL Núm.

FULL 1 DE 1

<!-- pàgina 37 -->

Mapa de

velocitats

màximes

RE 0.3

0 0.3-05
ll 0.5-0.8
El 0.8- 1.0
1.0 - 1.3
NEN 1.3-1.5
EE 1.5- 1.8
NEN 1.8 - 2.0

MN L 2.0
V (IJ Edificis planificats per a
construcció futura

Zona d'estudi

7

Ó greu
(Perillositat alta)

Inundaci

LE

Pi

ESCALES: 1:5,000 TÍTOL DEL PROJECTE: NOM DEL PLÀNOL:

L'ENGINYER AUTOR DEL PROJECTE: DATA: PLÀNOL Núm.

PROMOTOR: CONSULTING:
. , . ESTUDI D'INUNDABILITAT DEL SECTOR SANT ISIDRE, SITUACIÓ ACTUAL .
Codelfe Penedès 2006, S.L. OJLUN EN CIAE RAMÓN FONT DIN A3: AL T.M. DE SANT FRUITÓS DE BAGES T500 - MAPA DE VELOCITATS MÀXIMES MN 20 Pat or 1

<!-- pàgina 38 -->

Mapa de

calats màxims
as 0.3
0.3 - 0.5
0.5 - 0.8
0.8 - 1.0
EE 1.0- 1.3
EE 1.3 - 15
EE 1.5 - 1.8
EE 1.8- 2.0

(1 Edificis planificats per a
construcció futura
— — Z/ONa d'estudi

Fas

PROMOTOR: L'ENGINYER AUTOR DEL PROJECTE: H 0 DEL PROJECTE: I NOM DEL PLÀNOL: , .
. ESTUDI D'INUNDABILITAT DEL SECTOR SANT ISIDRE, SITUACIÓ FUTURA PROPOSTA ACTUACIÓ 4.1

Codelfe Penedès 2006, S.L. RAMÓN FONT AL T.M. DE SANT FRUITÓS DE BAGES MEO - MAPA DE CALATS MÀXIMS JUNY 2026

<!-- pàgina 39 -->

Mapa de
velocitats
màximes
as 0.3
0.3 - 0.5
0.5 - 0.8
0.8 - 1.0

Inundació greu
(Perillositat alta)

(1) Edificis planificats per a
construcció futura
— — Z/ONa d'estudi

Xç ds,

Fi,

PROMOTOR: L'ENGINYER AUTOR DEL PROJECTE: i 0 DEL PROJECTE: I NOM DEL PLÀNOL: . , úm.
. i . ESTUDI D'INUNDABILITAT DEL SECTOR SANT ISIDRE, SITUACIÓ FUTURA PROPOSTA ACTUACIÓ JUNY 2026 42
Codelfe Penedès 2006, S.L. RAMÓN FONT AL T.M. DE SANT FRUITÓS DE BAGES MCO - MAPA DE VELOCITATS MÀXIMES

<!-- pàgina 40 -->

Mapa de

calats màxims
a— 0.3
0.3-05
ll 0.5-0.8
Ll 0.8- 1.0
1.0 - 1.3
1.3 - 1.5
EN 1.5 - 1.8
NN 1.8 - 2.0
Mn) 2.0
(I) Edificis planificats per a
construcció futura
Zona d'estudi

Inundació greu
(Perillositat alta)

LA i ni ,
PROMOTOR: CONSULTING: L'ENGINYER AUTOR DEL PROJECTE: TÍTOL DEL PROJECTE: NOM DEL PLÀNOL:

è , ESTUDI D'INUNDABILITAT DEL SECTOR SANT ISIDRE, SITUACIÓ FUTURA PROPOSTA ACTUACIÓ
Codelfe Penedès 2006, S.L. OIU/ A IM6a RAMÒN FONT DIN A3: AL T.M. DE SANT FRUITÓS DE BAGES T100 - MAPA DE CALATS MÀXIMS JUNY 2026

PLÀNOL Núm.

FULL 1 DE 1

<!-- pàgina 41 -->

PROMOTOR:

Codelfe Penedès 2006, S.L.

RAMÓN FONT

iy

ESTUDI D'INUNDABILITAT DEL SECTOR SANT ISIDRE,
AL T.M. DE SANT FRUITOS DE BAGES

Inundació greu
(Perillositat alta)

velocitats
màximes
cs 0.3
0.3 - 0.5
0.5 - 0.8
0.8 - 1.0

() Edificis planificats per a

construcció futura

— — Z/ONa d'estudi

de

NOM DEL PLÀNOL: . .
SITUACIÓ FUTURA PROPOSTA ACTI UACIO
T100 - MAPA DE VELOCITATS MAXIMES

JUNY 2026

FULL 1 DE 1

PLÀNO

<!-- pàgina 42 -->

Mapa de

calats màxims
cs 0.3
0.3 - 0.5
05-07
0.7 -0.8
Ll 0.8 - 1.4
1.4 - 1.8
1.8 - 1.9

NN

sar

Inundació greu
(Perillositat alta)

() Edificis planificats per a
construcció futura
Zona d'estudi

ESCALES: 1:5,000 TÍTOL DEL PROJECTE: NOM DEL PLÀNOL: PLÀNOL Núm.

PROMOTOR:
, . ESTUDI D'INUNDABILITAT DEL SECTOR SANT ISIDRE, SITUACIÓ FUTURA PROPOSTA ACTUACIÓ
Codelfe Penedès 2006, S.L. OJLUN EN CIAE RAMÓN FONT DIN A3: AL T.M. DE SANT FRUITÓS DE BAGES T500 - MAPA DE CALATS MÀXIMS JUNY 2025 Tit or i

<!-- pàgina 43 -->

Mapa de
velocitats
màximes
ae 0.3
0.3 - 0.5

1.0 - 1.3
13-15
EN 1.5- 1.8
EN 1.8 - 2.0

sr EN: 2.0
ed (I Edificis planificats per a
ç construcció futura
Zona d'estudi

Í DATA: PLÀNOL Món

PROMOTOR: CONSULTING: L'ENGINYER AUTOR DEL PROJECTE: TÍTOL DEL PROJECTE: NOM DEL PLÀNOL:

, . ESTUDI D'INUNDABILITAT DEL SECTOR SANT ISIDRE, SITUACIÓ FUTURA PROPOSTA ACTUACIÓ
Codelfe Penedès 2006, S.L. OJLUN EN CIAE RAMÓN FONT DIN A3: AL T.M. DE SANT FRUITÓS DE BAGES T500 - MAPA DE VELOCITATS MÀXIMES JUNY 2026

FULL 1 DE 1

<!-- pàgina 44 -->

Inundabilitat Situació Futura

El Inundabilitat MCO
(I Inundabilitat T100
(Ll Inundabilitat T500

PROMOTOR:

Codelfe Penedès 2006, S.L.

CONSULTING:

O

U

L'ENGINYER AUTOR DEL PROJECTE:

RAMÓN FONT

DIN A3:

TÍTOL DEL PROJECTE:

5

ESTUDI D'INUNDABILITAT DEL SECTOR SANT ISIDRE,
AL T.M. DE SANT FRUITOS DE BAGES

NOM DEL PLÀNOL:

DATA:

SITUACIÓ FUTURA PROPOSTA ACTUACIÓ JUNY 2026
INUNDABILITAT

PLÀNOL Núm.

FULL 1 DE 1

<!-- pàgina 45 -->

LLEGENDA )
ZONIFICACIO
1 Domini públic hidràulic
(ll Zona de servitud
Zona de policia

no

PROMOTOR: H L'ENGINYER AUTOR DEL PROJECTE: ESCALES: 1:1 TÍTOL DEL PROJECTE: NOM DEL PLÀNOL: DATA:

m.
. i . ESTUDI D'INUNDABILITAT DEL SECTOR SANT ISIDRE, ZONIFICACIÓ 4.8
Codelfe Penedès 2006, S.L. RAMÓN FONT DIN A3: AL T.M. DE SANT FRUITÓS DE BAGES JUNY 2026

<!-- pàgina 46 -->

EE Pellirositat Alta

(I Pellirositat Mitja

l 1SA Pellirositat Baixa copiar

(1) Edificis planificats per a
construcció futura

- — Zona d'estudi

TÍTOL DEL PROJE

PROMOTOR: :
ESTUDI D'INUNDABILITAT DEL SECTOR SANT ISIDRE, JUNY 2026

Codelfe Penedès 2006, S.L. RAMÓN FONT : AL T.M. DE SANT FRUITÓS DE BAGES PERILLOSITAT

<!-- pàgina 47 -->

Mapa de zona de flux preferen
El Zona de flux preferent

us

AS

PROMOTOR: H L'ENGINYER AUTOR DEL PROJECTE: : I TÍTOL DEL PROJECTE: NOM DEL PLÀNOL:
ESTUDI D'INUNDABILITAT DEL SECTOR SANT ISIDRE, ZONA DE FLUX PREFERENT 4.10

Codelfe Penedès 2006, S.L. RAMÓN FONT : AL T.M. DE SANT FRUITÓS DE BAGES JUNY 2026

pesiorió) DE 1

