---
id: "doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--tauler-d-edictes-i-anuncis--47952e"
tipus: "pagina-web"
classe: "document"
seccio: "accio-de-govern-i-normativa/accio-de-govern-i-grups-politics/tauler-d-edictes-i-anuncis"
municipi: "08103"
titol: "Estudi d'inundabilitat"
url: "https://www.jorba.cat/media/repository/anuncis/2026/ESTUDI_INUNDABILITAT_25022026.PDF"
data: "2026-02-25"
pdf: "https://www.jorba.cat/media/repository/anuncis/2026/ESTUDI_INUNDABILITAT_25022026.PDF"
pagines: 37
paraules: 4076
extraccio: "mixt"
motor: "6"
---
<!-- pàgina 1 -->

ESTUDI D’INUNDABILITAT DEL RIU ANOIA EN L’ÀMBIT D’IMPLANTACIÓ D’UN NOU CENTRE DE MESURA 25 KV DE TESLA SPAIN SLU A JORBA 

Febrer 2026

<!-- pàgina 3 -->

**MEMÒRIA**

<!-- pàgina 5 -->

# ÍNDEX 

|1.|ANTECEDENTS ..................................................................................................................... 3|
|---|---|
|2.|OBJECTIU DE L’ESTUDI ....................................................................................................... 4|
|3.|CARACTERITZACIÓ HIDROLÒGICA ................................................................................... 5|
|3.1.|Cabals punta d’avinguda ................................................................................................. 5|
|3.2.|Hidrogrames d’avinguda .................................................................................................. 7|
|4.|MODELITZACIÓ HIDRÀULICA ............................................................................................. 8|
|4.1.|Model Digital del Terreny .................................................................................................. 9|
|4.2.|Distribució dels coeficients de rugositat de Manning .................................................... 10|
|4.3.|Model HEC-RAS 2D ........................................................................................................ 12|
|4.|3.1.<br>Estructures .................................................................................................................. 13|
|4.4.|Condicions de contorn ................................................................................................... 13|
|4.|4.1.<br>Condicions de contorn d’entrada ............................................................................... 13|
|4.|4.2.<br>Condicions de contorn de sortida .............................................................................. 13|
|5.|RESULTATS DE LA DIAGNOSI ........................................................................................... 14|
|5.1.|Màxima Crescuda Ordinària ........................................................................................... 14|
|5.2.|Escenari de període de retorn de 100 anys ................................................................... 15|
|5.3.|Escenari de període de retorn de 500 anys ................................................................... 17|
|5.4.|Zonificació (RD 665/2023) .............................................................................................. 19|
|6.|CONCLUSIONS .................................................................................................................. 22|


1/23

<!-- pàgina 7 -->

# **1. ANTECEDENTS** 

Amb data 23 d’agost de 2025, l’Agència Catalana de l’Aigua emet informe tècnic sobre el document del Projecte de nou centre de mesura, línia subterrània 18/30 KV i nou centre de transformació, TM Jorba ( ref. FUE-2025-04351798 ), amb una sèrie de consideracions d’entre les quals es destaquen les següents : 

- Es recorda que el Reglament de Domini Públic Hidràulic indica que no es permetran instal·lacions que emmagatzemin, transformin, manipulin, generin o aboquin productes que puguin ser perjudicials per a la salut humana i l’entorn així com instal·lacions elèctriques de mitjana i alta tensió dins de la Zona de Flux Preferent . Les canalitzacions subterrànies queden exceptuades de la limitació. 

- Els promotors hauran d’aportar estudi hidràulic del tram del riu Anoia on es volen ubicar aquestes instal·lacions del nou CM, tenint en compte els cabals normalitzats de l’Agència per tal de determinar detalladament el grau d’afecció de taca d’inundació i especialment de la ZFP. En cas que les instal·lacions plantejades de MT siguin afectades per la ZFP, s’haurà de buscar ubicació alternativa fora d’aquesta. Per altra banda, si es troben fora de la ZFP, però dins de la Zona Inundable per 500 anys de període de retorn es podria deixar a aquesta ubicació amb condicionants de seguretat, com les següents: 

a) Caldrà que les portes siguin estanques. 

b) Caldrà que el Pla d’autoprotecció de d’instal·lació prevegi el tancament manual de les comportes en cas d’alerta d’avingudes. 

Segons l’article 14 bis del RDPH, el promotor de les actuacions en zona inundable haurà de subscriure una declaració responsable on s’expressi clarament que coneix i assumeix el risc existent i les mesures de protecció civil aplicables. 

3/23

<!-- pàgina 8 -->

# **2. OBJECTIU DE L’ESTUDI** 

L’objecte del present estudi és caracteritzar el comportament hidràulic en avingudes del riu Anoia a l’entorn de l’actual àrea de servei al PK 543 de l’autovia A-2 (sentit Barcelona) i poder valorar la compatibilitat, segons el Reglament de Domini Públic Hidràulic, per al desenvolupament d’un nou centre de mesura de 25 KV (CM.01). 


Figura 1. Àmbit de les actuacions al marge esquerre del riu Anoia (T.M. de Jorba). 

4/23

<!-- pàgina 9 -->

# **3. CARACTERITZACIÓ HIDROLÒGICA** 

En aquest apartat es realitza una anàlisi hidrològica de la conca del riu Anoia al tram d’estudi  a partir de les dades de la nova cobertura de cabals realitzada per l’Agència Catalana de l’Aigua. 

## **3.1. Cabals punta d’avinguda** 

El punt de càlcul considerat correspon al punt amb ID= 200_280_314. 


Figura 2. Conca de drenatge del riu Anoia en el punt de càlcul considerat. 

Els paràmetres hidromorfològics de la conca, amb una superfície de 49,95 km² i un baix grau d’urbanització (2,58%), es recullen en la següent taula: 

Taula 1. Paràmetres hidrològics de la conca d'estudi. 


5/23

<!-- pàgina 10 -->

Així mateix, les precipitacions (a partir de les dades actualitzades dels mapes de precipitacions del Servei Meteorològic de Catalunya) i coeficient d’escorrentius resultants es resumeixen a continuació: 

Taula 2. Valors de les precipitacions i coeficients d’escorrentiu  considerats. 


De l’aplicació del Mètode racionals a partir dels paràmetres anteriorment exposats, resulten els següents cabals punta d’avinguda per als diferents períodes de retorn. 

Taula 3. Valors dels cabals màxims d’avinguda resultants per al riu Anoia. 


Figura 3. Gràfica dels cabals màxims d’avinguda resultants per al riu Anoia. 

6/23

<!-- pàgina 11 -->

## **3.2. Hidrogrames d’avinguda** 

Per tal d’introduir els hidrogrames d’avinguda, es consideren l’hidrograma unitari del Soil Conservation Service (SCS), obtingut del document “Recomanacions tècniques per als estudis d'inundabilitat d'àmbit local (2003)” redactat per l’Agencia Catalana de l’Aigua. A partir d’aquest hidrograma unitari i dels cabals punta d’avinguda, s’obtenen els següents hidrogrames d’avinguda per a MCO, 100 i 500 anys de període de retorn: 


Figura 4. Hidrogrames d’avinguda del riu Anoia considerats al model hidràulic, per a la Màxima Crescuda Ordinària i els períodes de retorn de100 i 500 anys. 

7/23

<!-- pàgina 12 -->

# **4. MODELITZACIÓ HIDRÀULICA** 

Per tal d’abordar amb la màxima precisió la inundació que es pot assolir en cas d’avingudes, i alhora ser el màxim de realista, s’ha optat per realitzar una modelització bidimensional. 

En concret, doncs, pel cas objecte d’estudi, s’opta per realitzar una modelització hidrodinàmica bidimensional amb el model matemàtic HEC-RAS (v6.6), desenvolupat per Hydrologic Engineering Center de l'US Army Corps of Engineers, que permet caracteritzar de forma precisa el comportament hidràulic del riu Anoia i els seus potencials desbordaments. 

Aquest paquet de modelització permet simular, el comportament hidràulic del flux d’aigua sobre una orografia bidimensional (com són les planes al·luvials) podent reproduir les interaccions del flux amb les infraestructures presents com les laminacions que se’n deriven. 

De forma sintètica, les principals característiques i hipòtesis de càlcul del model són: 

- Pot realitzar modelitzacions 1D, 2D o una combinació d’ambdues. En el cas concret d’estudi, la modelització bidimensional es caracteritza per: 

   - Caracterització del model de terreny de càlcul, considerant una distribució espacial de la rugositat. 

   - Modelització de l’efecte de terraplens i d’altres estructures lineals que afecten al règim natural de flux sobre les planes d’inundació. 

   - Modelització de passos inferiors i obres de drenatge sota els terraplens. 

   - Permet utilitzar les equacions de Saint-Venant i d’ Ona Difusiva en 2D (a criteri de l’usuari). 

- L’esquema numèric utilitzat és l’algoritme de Volums Finits Implícit , que permet el càlcul estable i robust en situacions de flux en règim subcrític, supercrític i mixt. 

- Malles computacionals estructurades i no estructurades. Les cel·les computacionals d’una determinada malla poden ser triangles, quadrats, rectangles o polígons de fins a 8 costats com a màxim. La malla computacional no necessita ser ortogonal. 

- Càlcul en condicions de flux permanent i no permanent (règim variable). 

8/23

<!-- pàgina 13 -->

## **4.1. Model Digital del Terreny** 

S’elabora un Model Digital del Terreny (MDT) per tal de realitzar el procés d’entrada i sortida de resultats en l’entorn SIG, a partir de la següent informació topogràfica: 

- Model LIDAR v3 (2021-2023) amb 8 punts/m². 


Figura 5. Procés de tractament de les dades LIDAR v3. 

Així doncs, tota aquesta informació topogràfica ha estat tractada (eliminant tots el punt que no corresponen a terreny) i combinada de tal manera que s’ha obtingut un Model Digital del Terreny de gran precisió en el conjunt de l’àmbit d’estudi amb un pas de malla de fins a 0,5 x 0,5m², la geometria del qual permet reproduir amb gran exactitud el comportament hidràulic de l’àmbit d’estudi. 

9/23

<!-- pàgina 14 -->

Figura 6. Model Digital del Terreny introduït al model hidràulic. 

## **4.2. Distribució dels coeficients de rugositat de Manning** 

Pel que fa a la rugositat del terreny assignada en l’àmbit de la modelització, el coeficient de rugositat de Manning s’ha estimat a partir dels criteris tècnics establerts i els valors proposats a la Guía Metodológica para el desarrollo del Sistema Nacional de Cartografia de Zonas Inundables i en base a la informació de la coberta dels usos del sòl del Mapa de Cobertes del Sòl de Catalunya (MCSC) (2023) informació disponible en format vectorial estructurat (polígons) corresponent l’edició de l’any 2023, que és una cartografia temàtica d’alta resolució dels principals tipus de cobertes del sòl de Catalunya. Partint d’aquesta base d’usos del sòl de Catalunya, s’ha determinat la corresponent distribució variable en l’espai dels coeficients de rugositat de Manning en funció del tipus de superfície, assignant a cada grup del sòl un coeficient de rugositat representatiu de la seva resistència al flux. També s’ha fet una tasca d’actualització dels coeficients de rugositat de Manning a aquelles superfícies on s’ha detectat un canvi d’usos del sòl. 

Finalment, s’ha obtingut la distribució espacial que es representa a la següent imatge: 

10/23

<!-- pàgina 15 -->

Figura 7. Distribució espacial dels coeficients de rugositat de Manning. 

|**Ús**|**Manning**|
|---|---|
|Zones verdes|0.035|
|Prats i herbassars|0.035|
|Conreus herbacis|0.04|
|Boscos densos d'aciculifolis|0.07|
|Sòl nu forestal|0.03|
|Matollar|0.065|
|Parcs urbans|0.09|
|Zones humides|0.04|
|Eixample|0.0467|
|Zones industrials,comercials o de serveis|0.0467|
|Zones urbanes laxes|0.0467|
|Llera|0.035|
|Formigó|0.018|


Taula 4. Relació d'usos del sòl i coeficients de rugositat de Manning considerats. 

11/23

<!-- pàgina 16 -->

## **4.3. Model HEC-RAS 2D** 

Per tal de poder representar de forma detallada el comportament hidràulic del tram de 1.200 metres del riu Anoia a l’àmbit d’estudi s’ha iniciat el model uns 525 metres aigua amunt de la parcel·la d’estudi i s’estén uns 550 metres aigua avall de la parcel·la. La mida mínima de cel·la del polígon de càlcul és de 2 metres resseguint el fons de llera actual i ampliant-se fins als 4 metres d’amplada de cel·la a uns 15 metres a banda i banda del fons de la llera. 


<!-- Start of picture text -->
Entrada Cabal<br>Anoia<br>Sortida<br><!-- End of picture text -->

Figura 8.Imatge del model hidràulic HEC-RAS 2D. 

12/23

<!-- pàgina 17 -->

### **4.3.1. Estructures** 

A l’àmbit d’estudi no existeix cap estructura rellevant, únicament un gual menor que dona pas a una camí rural sobre la llera (uns 330 metres aigua amunt) i el qual es troba representat en el model com la orografia del terreny. 


Figura 9. Ubicació del gual situat aigua amunt i que no afecta al comportament hidràulic a l’entorn de la parcel·la d’estudi. 

## **4.4. Condicions de contorn** 

### **4.4.1. Condicions de contorn d’entrada** 

Com ha condició de contorn d’entrada s’introdueix l’hidrograma d’avinguda del riu Anoia per als escenaris de Màxima Crescuda Ordinària i els episodis de 100 anys i 500 anys de període de retorn, presentats a l’apartat 3. Caracterització hidrològica . 

### **4.4.2. Condicions de contorn de sortida** 

Com a condicions de contorn de sortida es considera una sortida lliure segons el pendent de la llera i dels carrers aigua avall amb un valor de 0,5%. 

13/23

<!-- pàgina 18 -->

# **5. RESULTATS DE LA DIAGNOSI** 

## **5.1. Màxima Crescuda Ordinària** 

Per la Màxima Crescuda Ordinària, el cabal del riu Anoia queda contingut entre els escarpaments a banda i banda sense afectar  a les terrasses adjacents. El calat màxim pot arribar a uns gairebé 2 metres a l’entorn de la parcel·la. 


Figura 10. Calats d’inundació a l’àmbit d’estudi per a la Màxima Crescuda Ordinària en la situació actual. 

14/23

<!-- pàgina 19 -->

## **5.2. Escenari de període de retorn de 100 anys** 

Per la Màxima Crescuda Ordinària, el cabal del riu Anoia queda contingut entre els escarpaments a banda i banda sense afectar  a les terrasses adjacents. El calat màxim pot arribar a uns gairebé 4,2 metres a l’entorn de la parcel·la. 


Figura 11. Calats d’inundació a l’àmbit d’estudi per a l’avinguda de 100 anys de període de retorn en la situació actual. 

15/23

<!-- pàgina 20 -->

A la següent imatge es mostra la perillositat al tram d’estudi del riu Anoia, per a una avinguda de 100 anys de període de retorn. Es pot observar com la Zona d’Inundació Greu (ZIG) ocupa gairebé tot l’amplada de la zona inundable de 100 anys de període de retorn. 


Figura 12. Perill d’inundació a l’àmbit d’estudi per a l’avinguda de 100 anys de període de retorn en la situació actual. 

16/23

<!-- pàgina 21 -->

## **5.3. Escenari de període de retorn de 500 anys** 

Per a avingudes de 500 anys de període de retorn, el cabal del riu Anoia queda contingut entre els escarpaments a banda i banda sense afectar  a les terrasses adjacents. El calat màxim pot arribar a uns gairebé 5 metres a l’entorn de la parcel·la. 


Figura 13. Calats d’inundació a l’àmbit d’estudi per a l’avinguda de 500 anys de període de retorn en la situació actual. 

17/23

<!-- pàgina 22 -->

Tal i com es pot observar en la següent figura (on es representen els nivells d’aigua assolits en una secció transversal al mig de la parcel·la àmbit d’estudi), per a una avinguda de 500 anys de període de retorn hi ha un resguard superior als 3 metres de la cota de l’explanada actual de la parcel·la respecte al màxim nivell d’aigua per a una avinguda de 500 anys de període de retorn. 


Figura 14. Nivells d'inundació per a cadascun dels períodes de retorn considerats. 

18/23

<!-- pàgina 23 -->

## **5.4. Zonificació (RD 665/2023)** 

Tenint en compte els resultats obtinguts de la diagnosi i la darrera modificació del Reglament de Domini Públic Hidràulic (665/2023) es realitza la proposta de zonificació de l’Espai Fluvial en la diagnosi d’inundabilitat, delimitant el que es coneix amb el nom de Zona de Flux Preferent (ZFP) i la Zona Inundable (ZI). 

La Zona de Flux Preferent (ZFP) és aquella zona en la que les avingudes generen formes erosives i sedimentàries degut a la seva gran energia al ser la zona en que es concentra preferentment el flux. Aquestes zones es delimiten amb l’objectiu de conservar l’estructura i funcionament del sistema fluvial, dotant a la llera de l’espai addicional suficient per permetre la seva mobilitat natural, així com la laminació dels cabals i càrrega sòlida transportada, afavorint l’amortiment de les avingudes. La ZFP es defineix com el màxim entre la Zona d’Inundació Greu (ZIG) i la Via d’Intens Desguàs (VID) per a una avinguda de 100 anys de període de retorn. 

Per al càlcul de la VID, s'ha modelitzat l'avinguda de 100 anys de la situació actual limitant l'àrea de simulació a la zona definida per la ZIG. 

A la següent imatge es mostra el risc d’inundació per a una avinguda de 100 anys de període de retorn, juntament amb el límit de la VID definit al model hidràulic. 


<!-- Start of picture text -->
Límit model VID<br><!-- End of picture text -->

Figura 15. Perill d’inundació a l’àmbit d’estudi per a l’avinguda de 100 anys de període de retorn en la situació actual. 

19/23

<!-- pàgina 24 -->

Amb els resultats d'aquesta nova simulació s'han calculat les diferències de nivell respecte els resultats de la diagnosi. En la següent figura es comprova com les sobreelevacions són generalment inferiors als 10 cm (inferior al valor de 0,3 m que marca com a referència general la Guía Metodológica del SNCZI i les “Recomanacions tècniques per als estudis d’inundabilitat d’àmbit local” de l’ACA). 


<!-- Start of picture text -->
Límit model VID<br><!-- End of picture text -->

Figura 16. Sobreelevacions resultants de la VID definida. 

Per tant, donat que la modelització de la VID compleix amb els criteris de sobreelevació de 0,1 m, la ZFP queda definida el màxim entre la ZIG i la VID (àrea mullada en la modelització de la VID) per a una avinguda de 100 anys de període de retorn. 

La Zona Inundable (ZI) és la zona inundada per l’avinguda de 500 anys de període de retorn 

20/23

<!-- pàgina 25 -->

A la següent figura es mostra la Zonificació de l’Espai Fluvial (RD 665/2023). Es pot observar com la parcel·la d’estudi i les actuacions previstes en aquesta es troben fora de la Zona Inundable i la Zona de Flux Preferent. 


Figura 17. Zonificació de l’Espai Fluvial (RD 665/2023) a l’entorn de la parcel·la objecte d’estudi. 

21/23

<!-- pàgina 26 -->

# **6. CONCLUSIONS** 

Les principals conclusions que s’extreuen del present informe són: 

- Per tal d’analitzar el comportament hidràulic del tram objecte d’estudi del riu Anoia s’han utilitzat els cabals d’avinguda, a partir de la nova cobertura de cabals tramificats per part de l’Agència Catalana de l’Aigua. 

Els cabals d’avinguda considerats són , 91,98 m³/s i 128,59 m³/s per a les avingudes de 100 i 500 anys de període de retorn , respectivament i de 16,66 m³/s per a la Màxima Crescuda Ordinària. 

- Per tal de poder representar de forma detallada el comportament hidràulic del riu Anoia, s’ha realitzat un model hidràulic bidimensional d’un tram d’uns 12  metres a l’entorn de la parcel·la d’estudi. 

- La parcel·la on es preveu realitzar les actuacions per a la implantació d’un nou Centre de Mesura i una estació de càrrega de vehicles elèctrics es troben fora de la Zona Inundable de 500  anys de període de retorn, ja que la parcel·la es troba uns 3,00 metres per sobre del nivell d’aigua que assoleix el riu Anoia a l’entorn de la parcel·la d’estudi. 

Conseqüentment, al trobar-se la parcel·la (li es noves actuacions que es volen implantar) fora de la Zona Inundable i Zona de Flux Preferent,  es dona compliment als requeriments del reglament de Domini Públic Hidràulic, sense haver de prendre cap mesura de protecció addicional ni haver de subscriure cap declaració responsable sobre el risc d’inundació. 

22/23

<!-- pàgina 27 -->

Barcelona, Febrer de 2026 

El redactor de l’estudi, 

38140203Q AGUSTI PERE FIGUERAS (R: B17646563) 

Firmado digitalmente por 38140203Q AGUSTI PERE FIGUERAS (R: B17646563) Fecha: 2026.02.05 08:45:03 +01'00' 

Agustí Pere Figueras Romero Enginyer de Camins, Canals i Ports Col·legiat núm. 18.267 

ABM, Serveis d’Enginyeria i Consulting, S.L. 

23/23

<!-- pàgina 28 -->

**PLÀNOLS**

<!-- pàgina 30 -->

ÍNDEX GENERAL

1 Situació i index general

Emplaçament

Delimitació Zones inundables. Situació diagnosi
Calats d'inundació (MCO). Situació diagnosi

Calats d'inundació (T — 100 anys). Situació diagnosi

Perill d'inundació (T — 100 anys). Situació diagnosi

Calats d'inundació (T — 500 anys). Situació diagnosi

CA a Ei UG N

Zonificació de l'Espai Fluvial (segons RD 665/2023) sobre ordenació

a

-

EEES
4 j Camp de futbol
Q del Rieral
N 1

I
Ep ra del

X

NN

cn SL

Títol de l'estudi Llegenda

ESTUDI D'INUNDABILITAT DEL RIU ANOIA EN L'ÀMBIT D'IMPLANTACIÓ
D'UN NOU CENTRE DE MESURA 25 RV DE TESLA SPAIN SLU A JORBA Ell Jorba

TSBGLNA

Nom del plànol

SITUACIÓ I ÍNDEX GENERAL

Escala Din A-3 1:10.000 N Data

0 150 300 450 m À Febrer de 2026

Plànol núm.

1

Full

1de 1

<!-- pàgina 31 -->

0SY

Títol de l'estudi Llegenda Nom del plànol 7 Í Ui 2 T a —
ul i a Le. Mi Plànol núm.
ESTUDI D'INUNDABILITAT DEL RIU ANOIA EN L'ÀMBIT D'IMPLANTACIÓ EZ) Àmbit de les actuacions EMPLAÇAMENT SN SL, ds Dt Na
D'UN NOU CENTRE DE MESURA 25 RV DE TESLA SPAIN SLU A JORBA — Curs fluvial objecte d'estudi L PS RT Vs M y 2
i 3 ds SET) Es Ms
Escala Din A-3 1:2,500 N Data YD Jam cam
r1 : SR, VE Full
0 z om À Febrer de 2026. — (. uródel CNN 13
Rabasser a RI el

<!-- pàgina 32 -->

si,
sn

me —

i
nn

Tiltal de l'estudi

ESTUDI D'INUNDABILITAT DEL RIU ANOIA EN L'ÀMBIT D'IMPLANTACIÓ
D'UN NOU CENTRE DE MESURA 25 RV DE TESLA SPAIN SLU A JORBA

Llegenda
Cl Àmbit de les actuacions
dones inundables
mn TT MCO
vs Ts 100 anys
T 5 500 anys

Mar del glàmel

DELIMITACIÓ ZONES INUNDABLES
SITUACIÓ DIAGNOSI

Escala Din 4-3

1:3,000

H

om

Data

Febrer de 2028

<!-- pàgina 33 -->

VA

Tiltal de l'estudi

ESTUDI D'INUNDABILITAT DEL RIU ANOIA EN L'ÀMBIT D'IMPLANTACIÓ
D'UN NOU CENTRE DE MESURA 25 RV DE TESLA SPAIN SLU A JORBA

Llegenda

Cl Àmbit de les actuacions

C si is
EE Baix (110 cm) EZ Alt (100 - 150 cm)
CI Baix - Mig (10 - 25 cm) El Molt Alt (150 - 250 cm)
E2 Mig (25 - 50 cm) ED Extrem (2 250 cm)

EI Mig-Alt (50 - 100 cm)

Hom del plànol
CALATS D'INUNDACIÓ (MCO)
SITUACIÓ DIAGNOSI
Escala Din 4-3 14,000 M Data
q Febrer de 2026

50 100 m À

Plànol núm.

4

Fut

1de1

<!-- pàgina 34 -->

rs ——— a —

Hom del plànol

Es QG

Flànal núm.

Tiltal de l'estudi

ESTUDI D'INUNDABILITAT DEL RIU ANOIA EN L'ÀMBIT D'IMPLANTACIÓ
D'UN NOU CENTRE DE MESURA 25 RV DE TESLA SPAIN SLU A JORBA

Llegenda
Cl Àmbit de les actuacions

C si is
EE Baix (110 cm) EZ Alt (100 - 150 cm)
CI Baix - Mig (10 - 25 cm) El Molt Alt (150 - 250 cm)
E2 Mig (25 - 50 cm) ED Extrem (2 250 cm)

EI Mig-Alt (50 - 100 cm)

CALATS D'INUNDACIÓ (T 2 100)
SITUACIÓ DIAGNOSI

Escala Din 4-3

ú

1:2,000

H

om

Data

Febrer de 2028

6)

<!-- pàgina 35 -->

em

F
iaia a xi
É La, i is P
RQ LI

I
pat at TT pg :
Pe quis ds Le,
8 Re,

Tiltal de l'estudi Llegenda Ham del plàrel

ESTUDI D'INUNDABILITAT DEL RIU ANOIA EN L'ÀMBIT D'IMPLANTACIÓ CT Àmbit de les actuacions PERILL D'INUNDACIÓ (T - 100)

D'UN NOU CENTRE DE MESURA 25 RV DE TESLA SPAIN SLU A JORBA Dra a SITUACIÓ DIAGNOSI

Velocitat (vi en z
mia veg enmis Escala Din 4-3 13,000 M Data

i ET GL DE
ET snd SA i 100 m À Febrer de 2028

El Es) Es)

Perill Calat fl en m

<!-- pàgina 36 -->

fs

Hom del plànol

Flànal núm.

Tiltal de l'estudi

ESTUDI D'INUNDABILITAT DEL RIU ANOIA EN L'ÀMBIT D'IMPLANTACIÓ
D'UN NOU CENTRE DE MESURA 25 RV DE TESLA SPAIN SLU A JORBA

Llegenda
Cl Àmbit de les actuacions

C si is
EE Baix (110 cm)

EI Baix - Mig (10 - 25 cm)
CI Mig (25 - 50 cm)

EI Mig-Alt (50 - 100 cm)

El Alt(100- 150 cm)
EA Molt Alt (150 - 250 cm)
ED Extrem (2 250 cm)

CALATS D'INUNDACIÓ (T 2 500)

SITUACIÓ DIAGNOSI

Escala Din 4-3

ú

1:2,000 M

50 100 m À

Data

Febrer de 2028

7

Fut

1de1

<!-- pàgina 37 -->

EE: pal

Zona carregadors - £

Ei,

3200

: RQ:

so ESTESA DE 330 CS. 18130107
— RHSZ1 3xixadommaal.

EAeTF e200

ho

h. ,
ESTACIÓ DE SERVEI J

ng
te,

MArquetes a truir i

1.001,00m.

ha

- eu

(/ PERFORACIÓ HORIT DIRIGIDA (100m)-
I a h,

ha)
M,

N NS DS
484) 54.3 ò, NE

Dd

4 ESTACIÓ DE SERVEI

Zonatarregadors - 1-
Org —L—
EDRD Ex

N LI X Ls re
Tilal de l'estudi Llegenda Mar del plànel SER
anal Muam
ESTUDI D'INUNDABILITAT DEL RIU ANOIA EN L'ÀMBIT D'IMPLANTACIÓ 1 zonificació de l'Espai Eluvial ZONIFICACIÓ DE L'ESPAI FLUVIAL
D'UN NOU CENTRE DE MESURA 25 RV DE TESLA SPAIN SLU A JORBA (SEGONS RD 665/2023) SOBRE ORDENACIÓ 8
El Zona de Flux Preferent (ZFP)
Zona inundable (41) Escala Oin 4-3 1:2.000 M Data
Fut
0 50 om Febrer de 2026 ide 1

