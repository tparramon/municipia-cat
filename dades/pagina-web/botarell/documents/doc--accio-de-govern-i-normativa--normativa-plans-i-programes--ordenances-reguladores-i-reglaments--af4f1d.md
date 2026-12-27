---
id: "doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--af4f1d"
tipus: "pagina-web"
classe: "document"
seccio: "accio-de-govern-i-normativa/normativa-plans-i-programes/ordenances-reguladores-i-reglaments"
municipi: "43033"
titol: "TFG_Roger_Gené_VersióFinal"
url: "https://www.botarell.cat/wp-content/uploads/2025/07/TFG_Roger_Gene_VersioFinal.pdf"
data: "2025-07-07"
pdf: "https://www.botarell.cat/wp-content/uploads/2025/07/TFG_Roger_Gene_VersioFinal.pdf"
pagines: 107
paraules: 27445
extraccio: "text-natiu"
motor: "6"
---
<!-- pàgina 1 -->

## **Roger Gené Martí** 

# **DISSENY, DESPLEGAMENT I POSADA EN MARXA DE SERVEIS IoT MUNICIPALS** 

**TREBALL DE FI DE GRAU dirigit pel Sr. Iker Bilbao Aresté** 

**Grau en Enginyeria de Sistemes i Serveis de Telecomunicacions** 


**Tarragona 2025**

<!-- pàgina 2 -->

### **Agraïments** 

Vull aprofitar aquest espai del treball per expressar el meu sincer agraïment a totes les persones i entitats que han col·laborat i contribuït a fer possible aquest Treball de Fi de Grau. 

En primer lloc, agraeixo al **Sr. Iker Bilbao** , tutor del projecte, per la seva orientació constant, el suport durant tot el procés i la formació prèvia que em va proporcionar en diverses plataformes, les quals han estat claus per al desenvolupament d’aquest treball. 

A l’ **Associació d’Usuaris SomInternet** , i en especial a l’ **Òscar Alavedra** , per haver-me ofert aquesta oportunitat i per haver-me acompanyat en tot moment amb els recursos materials, el coneixement tècnic i la confiança necessària per tirar endavant aquest projecte amb garanties d’èxit. 

També voldria donar les gràcies a les institucions que han facilitat la implementació del projecte al territori, com l’ **Ajuntament de Botarell** , el **Consell Comarcal de la Ribera d’Ebre** i l’ **AUBE** , així com a tots els organismes i persones que han col·laborat de manera directa o indirecta, mostrant predisposició i interès a impulsar iniciatives tecnològiques i educatives al territori. 

Gràcies a totes i tots per fer-ho possible.

<!-- pàgina 3 -->

### **Resum del projecte** 

**_(Català)_** Aquest Treball de Fi de Grau se centra en el desenvolupament d’una plataforma de monitoratge ambiental basada en tecnologia IoT i comunicació LoRaWAN, amb l’objectiu de crear una xarxa de sensors escalable i eficient per al seu desplegament en municipis. Es contextualitza la tecnologia IoT i es justifica l’ús de LoRaWAN, destacant-ne l’eficiència energètica, la cobertura i el baix cost. 

La col·laboració amb l’Associació d’Usuaris SomInternet ha permès desplegar gateways, configurar servidors (The Things Network i ChirpStack) i integrar sensors reals per recollir dades ambientals. El projecte inclou la configuració completa de l’arquitectura tècnica: sensors, passarel·les, processament i visualització de dades mitjançant Node-RED, MySQL, Prometheus i Grafana. 

S’han aplicat sensors comercials com l’EM300-TH i l’estació meteorològica SenseCAP S2120 en casos d’ús com la instal·lació d’estacions en centres educatius de Móra d’Ebre i Móra la Nova, i la detecció de refugis climàtics a Botarell mitjançant sensors de temperatura i humitat. Aquest enfocament també s’emmarca dins l’àmbit de la **ciència ciutadana** , generant dades ambientals útils per a l’anàlisi local i la sensibilització climàtica. 

Finalment, s’analitzen els resultats, les limitacions trobades i es proposen millores futures per afavorir la replicabilitat del projecte, consolidant una infraestructura oberta, sostenible i col·laborativa. 

**_(English)_** This Final Degree Project focuses on the development of an environmental monitoring platform based on IoT technology and LoRaWAN communication, with the aim of creating a scalable and efficient sensor network for deployment in municipalities. The IoT technology is contextualized and the use of LoRaWAN is justified, highlighting its energy efficiency, coverage, and low cost. 

The collaboration with the Associació d’Usuaris SomInternet has enabled the deployment of gateways, configuration of servers (The Things Network and ChirpStack), and integration of real sensors to collect environmental data. The project includes the complete configuration of the technical architecture: sensors, gateways, data processing and visualization using Node-RED, MySQL, Prometheus, and Grafana. 

Commercial sensors such as the EM300-TH and the SenseCAP S2120 weather station have been applied in use cases such as the installation of stations in educational centers in Móra d’Ebre and Móra la Nova, and the detection of climate shelters in Botarell using temperature and humidity sensors. This approach is also framed within the field of citizen science, generating environmental data useful for local analysis and climate awareness. 

Finally, the results are analyzed, the limitations identified, and future improvements are proposed to support the replicability of the project, consolidating an open, sustainable, and collaborative infrastructure.

<!-- pàgina 4 -->

### **Índex** 

|**1.Introducció**...................................................................................................................... 1|
|---|
|**1.1 Contextualització IoT i LoRaWAN**............................................................................. 1|
|**1.2 Què ens fa escollir la tecnologia LoRaWAN?**.............................................................. 2|
|**1.3 Col·laboració amb Associació d’Usuaris SomInternet**................................................. 4|
|**_1.3.1 Creació de la col·laboració_**.................................................................................... 4|
|**_1.3.2 Objectius de col·laboració_**...................................................................................... 4|
|**2. Marc teòric**..................................................................................................................... 6|
|**2.1 Estudi de la tecnologia LoRaWAN**.............................................................................. 6|
|**_2.1.1 Funcionament de la tecnologia LoRaWAN_**............................................................. 6|
|**_2.1.2 Arquitectura d’una xarxa LoRaWAN_**..................................................................... 8|
|**_2.1.3 Característiques més destacades_**........................................................................... 10|
|**_2.1.4 Estructura d’un paquet LoRaWAN_**...................................................................... 13|
|**_2.1.5 Quines limitacions té la tecnologia LoRaWAN?_**.................................................... 15|
|**_2.1.6. Mecanismes d’activació LoRaWAN: OTTA i ABP_**................................................ 17|
|**2.2 Gateway**.................................................................................................................. 18|
|**_2.2.1 Caracteristíques principals dels gateways LoRaWAN_**............................................. 18|
|**_2.2.2 Gateways disponibles_**.......................................................................................... 20|
|**2.3 Antenes**................................................................................................................... 22|
|**_2.3.1 Tipus d’antenes LoRaWAN_**................................................................................. 24|
|**2.4 Sensors populars**...................................................................................................... 27|
|**3. Disseny de la plataforma**............................................................................................... 33|
|**3.1 Arquitectura general del sistema**.............................................................................. 33|
|**3.2 Plataformes utilitzades**............................................................................................. 34|
|**_3.2.1 The Things Network_**........................................................................................... 34|
|**_3.2.2 ChirpStack_**......................................................................................................... 39|
|**_3.2.3 Packet multiplexer_**.............................................................................................. 44|
|**_3.2.4 Node-Red_**........................................................................................................... 45|
|**_3.2.5 Grafana_**............................................................................................................. 48|
|**_3.2.6 Agrokora_**........................................................................................................... 51|
|**_3.2.7 Base de dades MySQL_**......................................................................................... 52|
|**3.3 Cobertura de xarxa LoRaWAN, ús de gateways i paràmetres de qualitat del senyal**... 52|
|**4. Implementació real de la tecnologia LoRaWAN**............................................................. 54|
|**4.1 Monitoratge meteorològic amb finalitats educatives**.................................................. 54|
|**_4.1.1 Context_**.............................................................................................................. 54|

<!-- pàgina 5 -->

|**_4.1.2 Definició del repte a solucionar_**........................................................................... 55|
|---|
|**_4.1.3 Agents implicats_**................................................................................................. 55|
|**_4.1.4 Anàlisi de requeriments_**....................................................................................... 55|
|**_4.1.5 Selecció de sensors per cumplir els requeriments_**................................................... 57|
|**_4.1.6 Integració amb la xarxa IoT_**................................................................................ 60|
|**_4.1.7 Resultats i detalls signficatius_**.............................................................................. 64|
|**4.2 Refugis climàtics**...................................................................................................... 66|
|**_4.2.1 Context_**.............................................................................................................. 66|
|**_4.2.2 Definició del repte a solucionar_**........................................................................... 66|
|**_4.2.3 Agents implicats_**................................................................................................. 66|
|**_4.2.4 Anàlisi de requeriments_**....................................................................................... 67|
|**_4.2.5 Selecció de sensors per cumplir els requeriments_**................................................... 68|
|**_4.2.6 Integració amb la xarxa IoT_**................................................................................ 78|
|**_4.2.7 Resultats i detalls significatius_**............................................................................. 83|
|**5.Conclusions i futur del projecte**...................................................................................... 85|
|**5.1. Conclusions**............................................................................................................ 85|
|**5.2 Futur del projecte**.................................................................................................... 86|
|**6.Referències**.................................................................................................................... 88|
|**7.Annexes**......................................................................................................................... 90|
|**7.1 Blocs a Node-Red**..................................................................................................... 90|
|**7.2 Configuració Milesight EM300-TH a Chirpstack**...................................................... 93|


|**Taula d’il·lustracions**|
|---|
|**Il·lustració 1. Logo Associació d’Usuaris SomInternet ................................................................ 4**|
|**Il·lustració 2: Tipus de classes......................................................................................................... 8**|
|**Il·lustració 3: Arquitectura xarxa LoRaWAN ............................................................................ 10**|
|**Il·lustració 4: Mapa freqüències LoRaWAN ............................................................................... 13**|
|**Il·lustració 5: MikroTik KNOT LR8 kit ...................................................................................... 20**|
|**Il·lustració 6: MikroTik wAP LoRa8 kit ..................................................................................... 21**|
|**Il·lustració 7: Antena omnidireccional ......................................................................................... 24**|
|**Il·lustració 8: Antena direccional ................................................................................................. 24**|
|**Il·lustració 9: Antena sectorial ...................................................................................................... 25**|
|**Il·lustració 10: Sensor LHT52 ....................................................................................................... 27**|
|**Il·lustració 11: Sensor DDS75 ....................................................................................................... 28**|
|**Il·lustració 12: Estació SenseCAP S2120 ..................................................................................... 29**|
|**Il·lustració 13: Sensor Milesight EM300-SLD-868M.................................................................. 30**|
|**Il·lustració 14: Sensor Milesight EM300-TH-M.......................................................................... 32**|
|**Il·lustració 15: Arquitectura general del sistema ........................................................................ 33**|
|**Il·lustració 16: The Things Network ............................................................................................ 34**|

<!-- pàgina 6 -->

|**Il·lustració 17: Alta d’un sensor a TTN Pas 1 ............................................................................. 36**|
|---|
|**Il·lustració 18: Alta d’un sensor a TTN Pas 2 ............................................................................. 36**|
|**Il·lustració 19: Alta d’un sensor a TTN Pas 3 ............................................................................. 37**|
|**Il·lustració 20: ChirpStack ............................................................................................................ 39**|
|**Il·lustració 21: Alta d’un sensor a ChirpStack Pas 1 .................................................................. 41**|
|**Il·lustració 22: Alta d’un sensor a ChirpStack Pas 2 .................................................................. 42**|
|**Il·lustració 23: Alta d’un sensor a ChirpStack Pas 3 .................................................................. 42**|
|**Il·lustració 24: Node-RED ............................................................................................................. 45**<br>|
|**Il·lustració 25: Exemple flow de Node-RED ................................................................................ 47**|
|**Il·lustració 26: Grafana ................................................................................................................. 48**|
|**Il·lustració 27: Exemple d’un gràfic de barres ............................................................................ 50**|
|**Il·lustració 28: Exemple d’un gràfic de línies .............................................................................. 51**|
|**Il·lustració 29: Agrokora ............................................................................................................... 51**|
|**Il·lustració 30: MySQL .................................................................................................................. 52**|
|**Il·lustració 31: Exemples de RSSI i SNR ..................................................................................... 53**|
|**Il·lustració 32: Ubicació gateway CoEbreLAB ........................................................................... 56**|
|**Il·lustració 33: Ubicació Lluís Viñas ............................................................................................ 58**|
|**Il·lustració 34: Estació a Lluís Viñas ............................................................................................ 58**|
|**Il·lustració 35: Ubicació 3 d’Abril ................................................................................................ 59**|
|**Il·lustració 36: Estació 3 d’Abril ................................................................................................... 59**|
|**Il·lustració 37: Aplicacions a Chirpstack ..................................................................................... 60**|
|**Il·lustració 38: Nivell RSSI i SNR ................................................................................................. 61**|
|**Il·lustració 39: Flow de l’estació Lluís Viñas a Node-Red .......................................................... 62**|
|**Il·lustració 40: Gràfica de temperatura de 3 d’Abril ................................................................. 62**|
|**Il·lustració 41: Gràfica complerta de l’estació 3 d’Abril ............................................................ 63**|
|**Il·lustració 42: Gràfica d’humitat a Agrokora ............................................................................ 63**|
|**Il·lustració 43: Dades d’una estació a MySQL ............................................................................ 64**|
|**Il·lustració 44: Nivell de senyal a Lluís Viñas .............................................................................. 65**|
|**Il·lustració 45: Nivell de senyal a 3 d’Abril ................................................................................. 65**|
|**Il·lustració 46: Gateway a Botarell ............................................................................................... 67**|
|**Il·lustració 47: Ubicació Doctor Gené .......................................................................................... 69**|
|**Il·lustració 48: Sensor a Doctor Gené........................................................................................... 69**|
|**Il·lustració 49: Ubicació Plaça del Castell .................................................................................... 70**|
|**Il·lustració 50: Sensor Plaça del Castell ....................................................................................... 70**|
|**Il·lustració 51: Ubicació Parc del Músic ...................................................................................... 71**|
|**Il·lustració 52: Sensor Parc del Músic .......................................................................................... 71**|
|**Il·lustració 53: Ubicació Plaça de l’Església ................................................................................ 72**|
|**Il·lustració 54: Sensor Plaça de l’Església .................................................................................... 72**|
|**Il·lustració 55: Ubicació Jardí Botànic ......................................................................................... 73**|
|**Il·lustració 56: Sensor al Jardí Botànic ........................................................................................ 73**|
|**Il·lustració 57: Ubicació Zona Esportiva ..................................................................................... 74**|
|**Il·lustració 58: Sensor a Zona Esportiva ...................................................................................... 74**|
|<br>**Il·lustració 59: Ubicació Piscina .................................................................................................... 75**|
|**Il·lustració 60: Sensor a la Piscina ................................................................................................ 75**|
|**Il·lustració 61: Ubicació pavelló .................................................................................................... 76**|
|<br>**Il·lustració 62: Sensor al pavelló ................................................................................................... 76**|
|<br>**Il·lustració 63: Ubicació de l’Escola ............................................................................................. 77**|
|**Il·lustració 64: Estació a l’escola ................................................................................................... 77**|
|**Il·lustració 65: Sensors de Botarell a ChirpStack ....................................................................... 79**|
|**Il·lustració 66: Node-RED sensors a Botarell Part 1 .................................................................. 80**|
|<br>**Il·lustració 67: Node-RED sensors a Botarell Part 2 .................................................................. 80**|

<!-- pàgina 7 -->

|**Il·lustració 68: Node-RED sensors a Botarell Part 3 .................................................................. 81**|
|---|
|**Il·lustració 69: Gràfics sensors Botarell Part 1 ........................................................................... 81**|
|**Il·lustració 70: Gràfics sensors Botarell Part 2 ........................................................................... 81**|
|**Il·lustració 71: Gràfics sensors Botarell Part 3 ........................................................................... 82**|
|**Il·lustració 72: Variable temperatura dels sensors de Botarell a Agrokora ............................. 82**|
|**Il·lustració 73: Dades estació de Botarell a MySQL ................................................................... 83**|
|**Il·lustració 74: Bloc Inventari de dispositius ............................................................................... 90**|
|**Il·lustració 75: Bloc Recollida de dades ....................................................................................... 91**|
|**Il·lustració 76: Bloc processar dades ............................................................................................ 91**|
|**Il·lustració 77: Bloc Mapeig .......................................................................................................... 92**|
|**Il·lustració 78: Bloc manipulació de variables............................................................................. 92**|
|**Il·lustració 79: Bloc ingesta a la base de dades ............................................................................ 92**|
|**Il·lustració 80: Sensor a Chirpstack Pas 1 ................................................................................... 93**|
|**Il·lustració 81: Sensor a Chirpstack Pas 2 ................................................................................... 94**|
|**Il·lustració 82: Sensor a Chirpstack Pas 3 ................................................................................... 94**|
|**Il·lustració 83: Sensor a Chirpstack Pas 4 ................................................................................... 95**|
|**Il·lustració 84: Sensor a Chirpstack Pas 5 ................................................................................... 96**|
|**Il·lustració 85: Sensor a Chirpstack Pas 6 ................................................................................... 96**|
|**Il·lustració 86: Sensor a Chirpstack Pas 7 ................................................................................... 97**|
|**Il·lustració 87: Device Profile Pas 1 .............................................................................................. 98**|
|**Il·lustració 88: Device Profile Pas 2 .............................................................................................. 98**|
|**Il·lustració 89: Device Profile Pas 3 .............................................................................................. 99**|


### **Taules:** 

|**Taula 1: Tecnologies ........................................................................................................................ 2**|
|---|
|**Taula 2: Classes LoRaWAN ............................................................................................................ 8**|
|**Taula 3: Paquet LoRaWAN .......................................................................................................... 14**|
|**Taula 4: OTTA vs ABP .................................................................................................................. 18**|

<!-- pàgina 8 -->

Introducció 


### **1.Introducció** 

En l'era digital actual, la Internet de les Coses (IoT, per les seves sigles en anglès) ha esdevingut una de les tecnologies més disruptives i rellevants. Aquesta innovació es basa en la connexió d'objectes quotidians a Internet, permetent la interacció i l'intercanvi de dades sense intervenció humana directa. Amb l'augment exponencial dels dispositius connectats, la IoT ha transformat nombrosos sectors, des de la indústria i la salut fins a la gestió de ciutats intel·ligents i l'automatització domèstica. 

L'impacte de la IoT en la societat actual és innegable. En l'àmbit industrial, la interconnexió de màquines i sensors permet una gestió més eficient dels recursos, millorant la producció i reduint els costos operatius. En la sanitat, els dispositius IoT faciliten el monitoratge remot de pacients, la detecció precoç de malalties i l'optimització dels tractaments mèdics. A nivell urbà, les ciutats intel·ligents utilitzen aquesta tecnologia per optimitzar el consum energètic, la gestió del trànsit i la seguretat pública. 

Tanmateix, la creixent dependència de la IoT també planteja reptes significatius, com la seguretat de les dades, la privacitat dels usuaris i la interoperabilitat entre dispositius de diferents fabricants. Aquests desafiaments han impulsat la recerca i el desenvolupament de nous protocols i tecnologies per garantir la fiabilitat i seguretat d'aquests sistemes. 

En aquest treball, s'explorarà la implementació de la IoT en un escenari concret, analitzant els seus beneficis, limitacions i possibles millores per contribuir al desenvolupament d'un sistema més eficient i segur. La IoT no només representa una revolució tecnològica, sinó també un canvi en la manera com interactuem amb el nostre entorn, obrint noves oportunitats per a la innovació i el progrés. 

#### **1.1 Contextualització IoT i LoRaWAN** 

La Internet de les Coses (IoT) ha transformat la manera en què interactuem amb el món digital, permetent la connexió d'objectes físics a la xarxa per a la recopilació, transmissió i anàlisi de dades en temps real. Aquesta tecnologia ha impulsat sectors com la indústria, l'agricultura, la salut i les ciutats intel·ligents, millorant l'eficiència i facilitant la presa de decisions basada en dades. 

Dins de l'ecosistema IoT, les xarxes de comunicació tenen un paper fonamental en garantir una transmissió eficient i segura de la informació. Una de les tecnologies més destacades en aquest àmbit és LoRaWAN (Long Range Wide Area Network), un protocol de xarxa dissenyat per a dispositius de baix consum energètic que necessiten transmetre dades a llargues distàncies. 

LoRaWAN es diferencia per la seva capacitat de proporcionar connectivitat en zones de difícil accés, amb una cobertura que pot arribar fins a desenes de quilòmetres en entorns rurals i diversos quilòmetres en zones urbanes. A més, el seu baix consum energètic permet als dispositius funcionar durant anys amb una única bateria, convertint-lo en una solució ideal per a aplicacions com el monitoratge ambiental, la gestió d’aigua i energia, i el control de flotes. 

1

<!-- pàgina 9 -->

#### Introducció 


Un altre avantatge clau de LoRaWAN és la seva arquitectura flexible, que permet tant implementacions privades com públiques, facilitant la creació de xarxes escalables segons les necessitats de cada projecte. Aquesta tecnologia està recolzada per una àmplia comunitat i un ecosistema en creixement, amb suport d'organitzacions com la LoRa Alliance, que treballen en l'estandardització i millora contínua del protocol. 

Tot i els seus avantatges, LoRaWAN també presenta alguns reptes, com la seguretat de les dades i la capacitat de la xarxa en entorns densos. No obstant això, la seva adopció creixent i les millores constants en la infraestructura la posicionen com una peça clau en el futur de la IoT. 

En conclusió, la combinació de la IoT i LoRaWAN obre noves oportunitats per a la digitalització i optimització de processos en múltiples sectors. Amb una infraestructura adequada i una estratègia de desplegament eficient, aquesta tecnologia pot oferir solucions innovadores per als reptes actuals i futurs. 

#### **1.2 Què ens fa escollir la tecnologia LoRaWAN?** 

L'elecció de la tecnologia de comunicació adequada per a una xarxa de sensors IoT és essencial per garantir l'eficiència, la durabilitat i la fiabilitat del sistema. Actualment, existeixen diverses opcions disponibles, cadascuna amb característiques específiques en termes d'abast, consum energètic, velocitat de transmissió i cost d'implementació. 

A continuació, es presenta una taula comparativa de les principals tecnologies de comunicació IoT: 


**Taula 1:** Tecnologies 

2

<!-- pàgina 10 -->

#### Introducció 


Després d'analitzar les característiques de cada tecnologia, LoRaWAN destaca com l'opció més equilibrada per a una xarxa de sensors IoT a gran escala. Les principals raons per escollir LoRaWAN enfront de les altres opcions són: 

1. Abast ampli i penetració en entorns complexos 

   - A diferència de Wi-Fi i Zigbee, que tenen una cobertura limitada a entorns interiors, LoRaWAN pot oferir cobertura de diversos quilòmetres, tant en entorns urbans com rurals. 

   - En comparació amb 5G, que necessita una gran densitat d'antenes, LoRaWAN pot cobrir grans zones amb un nombre reduït de gateways. 

2. Baix consum energètic 

   - A diferència de Wi-Fi i 5G, que consumeixen molta energia, LoRaWAN permet que els dispositius funcionin durant anys amb una única bateria. 

   - NB-IoT també ofereix baix consum, però té un major cost d'implementació i dependència d'operadors mòbils. 

3. Cost d'implementació assequible 

   - Comparat amb NB-IoT i 5G, LoRaWAN no requereix infraestructures propietàries d'operadors mòbils. 

   - Els dispositius i gateways LoRaWAN són més econòmics que altres opcions com NB-IoT o 5G, fent-lo una opció accessible per desplegaments de gran escala. 

4. Flexibilitat i escalabilitat 

   - LoRaWAN permet la creació de xarxes privades i públiques, cosa que no passa amb NB-IoT i Sigfox, que depenen d'operadors específics. 

   - És una tecnologia oberta i amb una comunitat activa, facilitant la innovació i el desenvolupament de nous casos d'ús. 

5. Robustesa en la transmissió de dades 

   - Encara que LoRaWAN té una velocitat de transmissió baixa en comparació amb Wi-Fi o 5G, és suficient per a aplicacions que requereixen comunicació periòdica i fiable. 

   - En aplicacions de sensors, la fiabilitat de la transmissió de dades és més important que la velocitat extrema. 

LoRaWAN representa la millor opció per a xarxes de sensors IoT en escenaris que requereixen una gran cobertura, baix consum energètic i costos reduïts. A diferència de NBIoT i Sigfox, que poden tenir costos més elevats i dependències externes, LoRaWAN permet una implementació flexible i escalable. En comparació amb Wi-Fi i 5G, ofereix una solució més eficient en termes de consum energètic i infraestructura necessària. 

3

<!-- pàgina 11 -->

Introducció 


Per tot això, la nostra elecció per a la xarxa de sensors IoT es basa en la capacitat de LoRaWAN d'oferir un equilibri òptim entre abast, eficiència i cost, fent-lo una tecnologia ideal per a una àmplia varietat d'aplicacions. 

#### **1.3 Col·laboració amb Associació d’Usuaris SomInternet** 


**Il·lustració 1.** Logo Associació d’Usuaris SomInternet 

En el marc del present treball, s’aborda la col·laboració amb SomInternet, una entitat compromesa amb el desenvolupament tecnològic a les Terres de l’Ebre, posant emfàsi al món de la IoT (Internet of Things) per facilitar i millorar la qualitat de vida dels habitants dels municipis de la zona. 

SomInternet vol crear xarxes de sensors LoraWAN que puguin ser utilitzades per municipis de la zona i ajudar-los a monitoritzar les dades en que estiguin més interessats per millorar la qualitat de vida dels seus habitants. 

#### **_1.3.1 Creació de la col·laboració_** 

La col·laboració amb SomInternet va néixer el passat estiu de 2024 quan jo estava interessat en realitzar pràctiques externes curriculars en una empresa relacionada amb l’IoT, això va encaixar amb la proposta que tenia SomInternet: la creació d’una xarxa de sensors LoraWAN per instal·lar en municipis propers. Després de la col·laboració en aquestes pràctiques curriculars, i posteriorment les extracurriculars, vam decidir extendre la col·laboració per poder realitzar el treball de fi de grau i poder reproduïr un exemple d’una xarxa sensorial per un municipi, que després fos replicable en més casos. 

#### **_1.3.2 Objectius de col·laboració_** 

Els objectius de la col·laboració amb SomInternet son diversos, que abasten àrees clau com la millora de la qualitat de vida dels habitants i proporcionar un rendiment econòmic al municipi. A continuació, es detallen els objectius específics de la col·laboració: 

**· Desplegament de xarxa** : En col·laboració amb SomInternet, que ens proporciona el material, es donen d’alta gateways a través dels quals s’envien les dades que arriben als servidors de The Things Network. 

- **Enllaçar els sensors amb els servidors:** Un cop la xarxa ha estat desplegada, l’objectiu serà fer arribar les dades dels sensors al servidor de TTN (The Things Network), i posteriorment a Node-Red a través de MQTT. Un cop les dades les podem tractar a NodeRed, les podrem passar al servidor de Grafana i a una base de dades com MySQL. 

4

<!-- pàgina 12 -->

Introducció 


**· Explotació de dades:** El darrer objectiu serà explotar aquestes dades al servidor de Grafana per poder-les proporcionar al client d’una manera clara i fàcil de comprendre. A més a més, també hi podrem posar alarmes pels casos que els valors rebuts estiguin fora dels llindars establerts, i per tant, es demandi una actuació humana. 

**· Elaboració de manuals i guies d’ús:** S’han creat documents tècnics que descriuen pas a pas els processos de configuració, instal·lació i posada en marxa dels diferents components del projecte (sensors, gateways, servidors i plataformes de visualització). Aquestes guies tenen com a objectiu facilitar la replicabilitat i escalabilitat del sistema, permetent que altres municipis o entitats puguin implementar una infraestructura similar de manera autònoma i eficient. A més, constitueixen una eina de suport per al manteniment i la formació tècnica de futurs usuaris. 

5

<!-- pàgina 13 -->

Marc teòric 


### **2. Marc teòric** 

En aquest apartat comentarem els aspectes destacats de la tecnologia LoRaWAN, que serà l’utilitzada per dur a terme el nostre projecte. Anirem explicant les eines emprades que ens permeten aprofitar els beneficis d’ús de LoRaWAN en la xarxa sensorial. 

#### **2.1 Estudi de la tecnologia LoRaWAN** 

LoRaWAN (Long Range Wide Area Network) és un protocol de comunicació sense fils dissenyat per a xarxes de sensors IoT (Internet of Things) que requereixen transmissions de dades de llarg abast i baix consum energètic. Aquesta tecnologia opera en bandes de radiofreqüència no llicenciades i permet la comunicació entre dispositius distribuïts en grans àrees geogràfiques amb un nombre reduït de gateways. 

Els principals avantatges de LoRaWAN inclouen la seva capacitat per cobrir distàncies de fins a desenes de quilòmetres en entorns rurals i diversos quilòmetres en zones urbanes, el seu baix consum energètic, que permet als dispositius operar durant anys amb una única bateria, i la seva escalabilitat, la qual cosa la fa ideal per aplicacions en ciutats intel·ligents, monitoratge ambiental, gestió agrícola i seguiment d'actius. 

A més, LoRaWAN utilitza mecanismes de seguretat avançats, incloent xifratge d'extrem a extrem per garantir la integritat i privacitat de les dades transmeses. La seva arquitectura flexible permet la creació tant de xarxes públiques com privades, oferint una solució versàtil per a diferents necessitats d'implementació en l'àmbit IoT. 

#### **_2.1.1 Funcionament de la tecnologia LoRaWAN_** 

LoRaWAN (Long Range Wide Area Network) és un protocol de comunicació sense fils que permet la transmissió de dades en llargues distàncies amb un consum energètic molt baix. Aquesta tecnologia és ideal per a dispositius IoT que requereixen una comunicació eficient i escalable. Un aspecte clau de LoRaWAN és la seva classificació de dispositius en tres classes operatives: Classe A, Classe B i Classe C, cadascuna amb diferents característiques i aplicacions. 

#### **· Classe A: Comunicació mínima i baix consum** 

Els dispositius de Classe A són els més eficients energèticament i funcionen amb un model d'accés purament asíncron. Cada dispositiu només transmet quan té dades per enviar, i després obre dues finestres curtes de recepció per permetre la resposta del servidor. Aquest enfocament permet una optimització màxima de la bateria i és ideal per a sensors que envien dades amb poca freqüència, com per exemple: 

- Sensors de temperatura i humitat. 

- Comptadors intel·ligents d’aigua i electricitat. 

- Sistemes de monitoratge ambiental. 

6

<!-- pàgina 14 -->

Marc teòric 


A causa de la seva naturalesa asíncrona, els dispositius Classe A poden experimentar latències elevades en la recepció de missatges descendents (del servidor al dispositiu), ja que només poden rebre dades just després de transmetre. 

#### **· Classe B: Comunicació periòdica sincronitzada** 

La Classe B afegeix una funcionalitat millorada respecte a la Classe A: els dispositius reben balises de sincronització periòdiques des dels gateways, que els permeten obrir finestres de recepció programades. Això ofereix un equilibri entre consum energètic i capacitat de recepció més immediata de missatges descendents. 

Les aplicacions típiques de dispositius Classe B inclouen: 

- Sistemes de control de sensors en entorns industrials. 

- Aplicacions de rastreig i monitoratge d’actius. 

- Xarxes de seguretat i vigilància remota. 

Aquest model de comunicació permet als dispositius mantenir un bon nivell d’eficiència energètica mentre ofereixen una major disponibilitat per rebre missatges del servidor. 

#### **· Classe C: Comunicació contínua i temps real** 

Els dispositius de Classe C tenen finestres de recepció contínuament obertes, excepte quan estan transmetent dades. Això significa que poden rebre dades en qualsevol moment, fentlos ideals per a aplicacions que requereixen comunicació en temps real o amb baixes latències. 

Les aplicacions més habituals de dispositius Classe C són: 

- Il·luminació i automatització industrial. 

- Control remot d’equips i màquines. 

- Sistemes de resposta d’emergència i seguretat. 

Aquesta classe de dispositius consumeix més energia que les classes A i B, ja que han de mantenir la ràdio activa gairebé de manera contínua. Per això, solen estar connectats a una font d’energia permanent en lloc de dependre exclusivament de bateries. 

7

<!-- pàgina 15 -->

Marc teòric 


Comparació entre les classes LoRaWAN: 


**Taula 2:** Classes LoRaWAN 

LoRaWAN ofereix tres tipus de dispositius per adaptar-se a diferents necessitats de comunicació i consum energètic. La Classe A és l’opció més eficient per a sensors de baix consum, mentre que la Classe B ofereix un equilibri entre disponibilitat i eficiència. La Classe C és ideal per a aplicacions que requereixen respostes immediates però amb un major consum energètic. 

L’elecció de la classe adequada depèn dels requisits específics de cada aplicació IoT, garantint que els dispositius puguin funcionar de manera òptima segons les necessitats del sistema. 


**Il·lustració 2:** Tipus de classes 

#### **_2.1.2 Arquitectura d’una xarxa LoRaWAN_** 

L'arquitectura de LoRaWAN es basa en una topologia en estrella, on diversos dispositius finals de baix consum es comuniquen amb passarel·les LoRaWAN. Aquestes passarel·les actuen com a ponts entre els dispositius finals i un servidor central anomenat **Network Server (NS)** . El NS s'encarrega de gestionar les comunicacions, emmagatzemar les dades i proporcionar una interfície per a l'aplicació final. 

8

<!-- pàgina 16 -->

Marc teòric 


Components principals d’una xarxa LoRaWAN: 

- **Nodes (Dispositius finals):** Són sensors, actuadors o altres dispositius IoT que necessiten comunicar-se dins la xarxa. Aquests dispositius solen estar alimentats per bateries i estan dissenyats per ser de baix cost i consum energètic. Exemples inclouen sensors ambientals, comptadors intel·ligents i dispositius de seguiment. 

- **Portes d’Enllaç (Gateways):** Funcionen com ponts entre els dispositius finals i el servidor de xarxa. Reben les transmissions dels dispositius finals i les reenvien al servidor de xarxa a través de connexions de banda ampla com Ethernet, Wi-Fi o xarxes mòbils (4G/5G). Una sola porta d’enllaç pot gestionar milers de dispositius finals simultàniament i, a diferència d’altres xarxes, permet que múltiples passarel·les rebin el mateix missatge d’un node, millorant la redundància i fiabilitat. 

- **Servidor de Xarxa (Network Server - NS):** És el component central de la xarxa LoRaWAN, responsable de la gestió de la xarxa, incloent: 

   - Control d’accés i autenticació dels dispositius. 

   - Enrutament de missatges entre dispositius i aplicacions. 

   - Programació de la comunicació descendent (downlink messages). 

   - Gestió de la taxa de dades adaptativa (ADR - Adaptive Data Rate) per optimitzar el consum d’energia i l’eficiència de la xarxa. 

   - Filtratge de paquets duplicats quan un missatge és rebut per diverses passarel·les. 

- **Servidor d’Aplicació:** Processa totes les dades d’aplicació rebudes del servidor de xarxa. Aquí és on s’implementa la lògica específica de l’aplicació, com per exemple: 

   - Anàlisi de dades per a detecció d’anomalies. 

   - Visualització de dades en plataformes d’IoT. 

   - Presa de decisions basada en la informació transmesa pels nodes. 

Funcionament de la xarxa LoRaWAN: 

1. Transmissió de dades: Els dispositius finals transmeten dades enllaç amunt (uplink) cap a les passarel·les utilitzant la tecnologia de modulació LoRa. 

2. Recepció per múltiples passarel·les: Les passarel·les dins del rang del dispositiu reben la transmissió i la reenvien al servidor de xarxa. 

3. Processament al servidor de xarxa: El servidor filtra els missatges duplicats, valida la integritat del paquet i decideix quina passarel·la ha de gestionar la comunicació descendent. 

4. Enviament de dades al servidor d’aplicació: Després del processament, la informació s’envia a l’aplicació final on s’analitza i es presenta a l’usuari. 

9

<!-- pàgina 17 -->

Marc teòric 


Aquesta arquitectura modular i escalable permet desplegar xarxes IoT de llarg abast i baix consum energètic, amb capacitat per gestionar milers de dispositius de manera eficient. 


**Il·lustració 3:** Arquitectura xarxa LoRaWAN 

#### **_2.1.3 Característiques més destacades_** 

Les característiques principals de LoRaWAN fan que aquesta teconologia sigui fonamental per crear xarxes IoT segures, fiables i de llarg abast, les quals són d’alta demanda actualment. A continuació, detallem les característiques que fan d’aquesta tecnologia una solució molt adequada en l’actualitat: 

1. Llarg abast de comunicació 

Una de les principals avantatges de LoRaWAN és la seva capacitat per cobrir grans distàncies. En entorns rurals, pot assolir fins a 15 km de cobertura, mentre que en zones urbanes amb alta densitat d'edificis l'abast pot ser d'entre 2 i 5 km. Aquest llarg abast es deu a la modulació LoRa, que permet la transmissió eficient de dades amb baixa potència de transmissió. 

Per estimar el **radi de cobertura màxim** d’un dispositiu LoRaWAN, es pot aplicar el següent model de pèrdua per propagació: 

#### **Fórmula teòrica general:** 

𝑆𝑅𝑋= 𝑃𝑇𝑋+ 𝐺𝑇𝑋+ 𝐺𝑅𝑋−𝐿𝐶−𝐿𝐴    (1) 

#### On: 

- ➢ SRX: Sensibilitat del receptor (en dBm) 

- ➢ PTX: Potència de transmissió 

- ➢ GTX,GRX: Guany de les antenes transmissora i receptora 

- ➢ LC: Pèrdua per connectors i cables 

- ➢ LA: Pèrdua per propagació a l’aire, que és la que es vol calcular 

10

<!-- pàgina 18 -->

Marc teòric 


**Fórmula teòrica per estimar el radi amb LA conegut:** 

𝐿𝐴= 𝐿0 + 10 ⋅𝑛⋅𝑙𝑜𝑔10(𝑅)  (2) 

On: 

- ➢ L0: Pèrdua en espai lliure a 1 km, per LoRa a 868 MHz ≈ 31.2 dB 

- ➢ n: Exponent de propagació, depèn de l’entorn: 

   - n = 2 → espai lliure 

   - n = 3 → entorn rural 

   - n = 4 → entorn urbà dens 

➢ R: Distància màxima en km 

En conclusió, el valor de R obtingut mitjançant el càlcul teòric representa la distància màxima estimada en quilòmetres que un gateway LoRaWAN pot abastir en funció de les condicions de propagació del senyal. Aquest valor depèn directament de la potència de transmissió, el guany de les antenes, la sensibilitat del receptor i sobretot de l’entorn físic (urbà, rural o espai lliure). Tot i que es tracta d’una estimació idealitzada, aquest càlcul proporciona una eina útil per dimensionar la xarxa i planificar la col·locació dels gateways, especialment en fases prèvies a un desplegament real. Tanmateix, cal complementar-lo amb proves de camp per validar-ne la fiabilitat en entorns reals. 

#### 2. Baix consum energètic 

Els dispositius LoRaWAN estan dissenyats per consumir molt poca energia, permetent una durada de bateria de diversos anys (fins a 10 anys en alguns casos). Aquesta eficiència energètica és clau per a aplicacions IoT on els dispositius han d'operar sense manteniment freqüent, com en sensors d'agricultura, monitoratge ambiental i xarxes de mesurament intel·ligent. 

3. Escalabilitat i capacitat de suportar milers de dispositius 

LoRaWAN és una tecnologia altament escalable que pot gestionar milers de dispositius dins d'una mateixa xarxa. Això es deu al seu ús de comunicació per paquets curts, permetent que molts dispositius comparteixin la mateixa infraestructura sense sobrecarregar la xarxa. 

4. Infraestructura de baix cost 

A diferència d'altres tecnologies de comunicació IoT, LoRaWAN no requereix infraestructures complexes ni llicències de freqüència costoses. L'ús de bandes de radiofreqüència lliures (ISM) redueix significativament els costos d'implementació i manteniment, fent que sigui una opció viable per a desplegaments a gran escala. 

5. Seguretat i autenticació 

La seguretat és un element essencial en LoRaWAN, ja que els dispositius IoT sovint transmeten informació sensible. Per això, utilitza mecanismes de seguretat avançats com: 

11

<!-- pàgina 19 -->

Marc teòric 


   - Xifratge AES-128 d'extrem a extrem, que protegeix les dades durant la transmissió. 

   - Autenticació dels dispositius mitjançant claus úniques per evitar intrusions. 

   - Protecció contra manipulacions, garantint la integritat de les dades. 

6. Classes de dispositius per optimitzar la comunicació 

LoRaWAN defineix tres classes de dispositius per adaptar-se a diferents necessitats de comunicació i eficiència energètica: 

   - Classe A: Comunicació asíncrona amb el menor consum energètic possible. 

   - Classe B: Comunicació amb finestres periòdiques de recepció, ideal per dispositius que necessiten una resposta més ràpida. 

   - Classe C: Recepció contínua, adequada per aplicacions en temps real que requereixen una comunicació immediata. 

7. Adaptació dinàmica de la taxa de dades (ADR) 

El protocol LoRaWAN inclou un mecanisme anomenat **Adaptive Data Rate (ADR)** , que ajusta automàticament la velocitat de transmissió i la potència de transmissió segons la qualitat del senyal i les condicions del canal. Això optimitza el consum d'energia i la capacitat de la xarxa. 

8. Comunicació bidireccional 

Encara que la majoria d'aplicacions IoT requereixen transmissió de dades en un sol sentit (del dispositiu al servidor), LoRaWAN també admet comunicació bidireccional. Això permet enviar ordres als dispositius, actualitzar configuracions i realitzar accions remotes, com per exemple activar o desactivar sensors. 

9. Operació en bandes de radiofreqüència no llicenciades 

LoRaWAN opera en bandes de freqüència lliures d'ús, com la banda ISM (Industrial, Scientific and Medical), variant segons la regió: 

- 868 MHz a Europa 

- 915 MHz als Estats Units 

- 433 MHz en algunes parts d'Àsia Aquest ús de freqüències lliures evita costos addicionals en llicències, facilitant el desplegament global de LoRaWAN. 

12

<!-- pàgina 20 -->

Marc teòric 


**Il·lustració 4:** Mapa freqüències LoRaWAN 

10. Integració amb altres tecnologies i sistemes 

LoRaWAN es pot integrar fàcilment amb plataformes cloud, sistemes de gestió IoT i altres tecnologies de xarxa. Aquesta interoperabilitat permet desplegar solucions flexibles i adaptables a diferents sectors, com ciutats intel·ligents, gestió d'aigua, agricultura de precisió i indústria 4.0. 

LoRaWAN és una tecnologia robusta i flexible, dissenyada per satisfer les necessitats de comunicació de dispositius IoT amb baix consum energètic i gran abast. La seva escalabilitat, seguretat i baix cost la converteixen en una de les millors opcions per a la implementació de xarxes IoT a gran escala. Amb una estructura de comunicació optimitzada i la capacitat d'adaptació a diferents casos d'ús, LoRaWAN continuarà sent una peça clau en el desenvolupament de l'Internet de les Coses en els pròxims anys. 

#### **_2.1.4 Estructura d’un paquet LoRaWAN_** 

La transmissió de dades en una xarxa LoRaWAN es basa en l’enviament de paquets estructurats que segueixen un format estàndard per garantir la integritat, seguretat i eficiència en la comunicació entre dispositius finals, passarel·les i servidors de xarxa. Els paquets LoRaWAN estan dissenyats per minimitzar el consum d’energia i maximitzar la fiabilitat en entorns de llarg abast. A continuació, es descriu l'estructura detallada dels paquets LoRaWAN. 

#### 1. Tipus de paquets en LoRaWAN 

En una xarxa LoRaWAN, els paquets poden ser classificats en tres tipus principals: 

   - Paquets Uplink: Enviats des d'un dispositiu final cap al servidor de xarxa. 

   - Paquets Downlink: Enviats des del servidor de xarxa cap als dispositius finals. 

   - Paquets de Join Request/Accept: Utilitzats en el procés d’autenticació i adhesió a la xarxa. 

2. Estructura general d’un paquet LoRaWAN 

Tots els paquets LoRaWAN segueixen una estructura bàsica que es compon de diverses capes, cadascuna amb una funció específica: 

2.1. Format bàsic del paquet LoRaWAN 

Un paquet LoRaWAN està format per: 

13

<!-- pàgina 21 -->

Marc teòric 


**Taula 3:** Paquet LoRaWAN 

#### 3. Detall de cada component del paquet 

#### 3.1. Preàmbul 

El preàmbul és la primera part del paquet i té una funció essencial en la sincronització del dispositiu amb la passarel·la. Aquesta seqüència de bits permet que el receptor reconegui l'inici de la transmissió i ajusti els seus paràmetres de recepció. 

#### 3.2. PHDR - Physical Header 

La capçalera proporciona informació sobre la configuració del paquet, incloent: 

- Longitud del paquet 

- Paràmetres de modulació 

- Tipus de missatge (dades o control) 

Aquest camp és crucial perquè el receptor pugui interpretar correctament el contingut del missatge. 

#### 3.3. MAC Payload 

El payload és la part principal del paquet i conté dues seccions: 

- MAC Header (MHDR): Determina el tipus de missatge i la versió del protocol LoRaWAN utilitzada. 

- Frame Header (FHDR): Inclou l’adreça del dispositiu (DevAddr), informació d’enrutament i control d’accés. 

- Port: Defineix si el missatge conté dades d'aplicació o informació de gestió. 

- Frame Payload: Conté les dades reals enviades per l’aplicació. 

#### 3.4. MIC (Message Integrity Code) 

El MIC és un codi de seguretat que verifica la integritat del missatge i impedeix manipulacions fraudulentes. Aquest codi es genera utilitzant un algorisme de hash i claus de seguretat específiques del dispositiu. 

4. Seguretat en els paquets LoRaWAN 

LoRaWAN incorpora mecanismes de seguretat per garantir la confidencialitat i autenticitat de les comunicacions: 

14

<!-- pàgina 22 -->

Marc teòric 


   - Xifratge de dades: Les dades d'aplicació dins del payload es xifren amb AES128. 

   - Validació de missatges: El MIC assegura que el missatge no ha estat modificat durant la transmissió. 

   - Gestió de claus: Les comunicacions es basen en claus de sessió generades durant el procés de join. 

5. Flux de transmissió d’un paquet 

El procés de transmissió d’un paquet segueix aquestes etapes: 

1. El dispositiu final genera un paquet amb les seves dades i paràmetres de comunicació. 

2. La informació és encapsulada seguint l’estructura del paquet LoRaWAN. 

3. El paquet es transmet a través d’una passarel·la cap al servidor de xarxa. 

4. El servidor de xarxa processa el paquet, verifica la integritat i redirigeix les dades a l'aplicació corresponent. 

5. Si és necessari, el servidor respon amb un paquet downlink. 

L'estructura dels paquets LoRaWAN està dissenyada per oferir una transmissió segura i eficient en xarxes IoT. La combinació de mecanismes de seguretat, modularitat i compatibilitat amb diferents dispositius fa que LoRaWAN sigui una tecnologia ideal per a aplicacions d’Internet de les Coses que requereixen baix consum i llarg abast. El format estandarditzat dels paquets garanteix una interoperabilitat robusta entre diferents fabricants i operadors de xarxa, facilitant així la implementació de solucions escalables. 

#### **_2.1.5 Quines limitacions té la tecnologia LoRaWAN?_** 

Tot i els seus nombrosos avantatges, la tecnologia LoRaWAN presenta algunes limitacions que cal tenir en compte a l’hora de dissenyar i desplegar una xarxa IoT basada en aquest protocol. Aquestes limitacions poden influir en la viabilitat de LoRaWAN per a determinades aplicacions i han de ser considerades per garantir un ús òptim de la tecnologia. 1. Baixa taxa de transmissió de dades 

LoRaWAN està dissenyat per transmetre petits paquets de dades de manera eficient, però la seva velocitat de transmissió és limitada. La taxa de transmissió varia segons el Spreading Factor (SF) i pot oscil·lar entre 300 bps i 50 kbps. Això fa que LoRaWAN no sigui adequat per aplicacions que requereixen una gran quantitat de dades en temps real, com transmissió de vídeo o comunicacions de veu. 

15

<!-- pàgina 23 -->

Marc teòric 


#### 2. Latència i retard en la comunicació 

Degut a la seva naturalesa asíncrona i l'ús de finestres de recepció limitades en els dispositius de Classe A, la latència pot ser un problema en aplicacions que requereixen respostes immediates. Els dispositius han d’esperar la seva finestra de recepció per rebre missatges del servidor, cosa que pot generar retards en la comunicació. 

3. Limitació en la capacitat de la xarxa 

En ambients amb una alta densitat de dispositius, la xarxa LoRaWAN pot experimentar col·lisions de paquets, especialment si es comparteix la mateixa freqüència i Spreading Factor entre múltiples dispositius. Això pot afectar la fiabilitat i l’eficiència de la xarxa, reduint el rendiment en entorns urbans molt congestionats. 

4. Restriccions reguladores i ús de bandes lliures 

LoRaWAN opera en bandes de radiofreqüència sense llicència (com la banda ISM de 868 MHz a Europa o 915 MHz als EUA). Tot i que això redueix costos, també implica restriccions reguladores sobre el cicle de treball (Duty Cycle), limitant el temps que un dispositiu pot transmetre dins d’un període determinat. Això pot restringir la freqüència d’enviament de dades, especialment en aplicacions que requereixen actualitzacions constants. 

5. Dependència de passarel·les per la comunicació 

Com que LoRaWAN utilitza una arquitectura en estrella, els dispositius finals depenen de les passarel·les per transmetre dades als servidors de xarxa. Si una passarel·la falla o si els dispositius es troben fora de la seva cobertura, la comunicació es pot veure interrompuda. Això pot ser un problema en entorns molt dinàmics o en escenaris amb cobertura limitada. 

6. Seguretat i riscos de vulnerabilitats 

Encara que LoRaWAN implementa mecanismes de xifratge AES-128 i autenticació de dispositius, segueix sent vulnerable a atacs com: 

- Repetició de paquets (Replay Attacks), en què un atacant pot capturar i retransmetre paquets antics per enganyar la xarxa. 

- Interferències i bloqueig de senyals, on un atacant pot saturar la freqüència de transmissió amb senyals de soroll. 

És essencial implementar mesures de seguretat addicionals per protegir la integritat i privacitat de les dades transmeses. 

7. No és ideal per aplicacions en temps real 

LoRaWAN no és una tecnologia adequada per a aplicacions que requereixen transmissions contínues i de baixa latència, com el control en temps real d’equips 

16

<!-- pàgina 24 -->

Marc teòric 


industrials o sistemes de resposta immediata. Tecnologies com Wi-Fi, 5G o LPWAN alternatives (NB-IoT) poden ser més adequades per aquests casos d’ús. 

#### 8. Gestió i manteniment de dispositius 

Tot i que LoRaWAN permet una llarga autonomia dels dispositius, la gestió de grans quantitats de nodes distribuïts pot ser complexa. Factors com l’actualització remota de firmware (FOTA), la reconfiguració de paràmetres i la supervisió del rendiment poden requerir estratègies avançades de gestió de xarxa. 

La tecnologia LoRaWAN és una solució robusta i eficient per a moltes aplicacions IoT de baix consum i llarg abast. No obstant això, les seves limitacions han de ser considerades a l’hora de desplegar una xarxa, especialment en termes de taxa de dades, latència, capacitat de xarxa i seguretat. En funció de les necessitats específiques de cada projecte, pot ser necessari complementar LoRaWAN amb altres tecnologies per aconseguir una cobertura i eficiència òptimes. 

#### **_2.1.6. Mecanismes d’activació LoRaWAN: OTTA i ABP_** 

Per tal que un dispositiu LoRaWAN es pugui comunicar amb un servidor de xarxa (LNS), cal que es registri correctament a la xarxa. Aquest procés es coneix com a activació del dispositiu, i es pot realitzar mitjançant dos mecanismes principals: **OTAA** (Over-The-Air Activation) i **ABP** (Activation By Personalization). Cada mètode presenta avantatges i limitacions en termes de seguretat, flexibilitat i eficiència. 

OTAA (Over-The-Air Activation) és el mètode més recomanat i segur. En aquest cas, el dispositiu no té configurats de forma fixa els identificadors i claus de xarxa. En lloc d’això, durant la posada en marxa, el node realitza una petició de connexió ( _join request_ ) al servidor. Si la petició és acceptada, el servidor genera i retorna un conjunt de credencials temporals (DevAddr, AppSKey i NwkSKey) mitjançant un missatge de resposta ( _join accept_ ). Aquestes claus es poden renovar periòdicament o quan el dispositiu es reconecta, fet que incrementa la seguretat de la comunicació, i facilita accions com el roaming entre xarxes o la migració a altres servidors. 

Per contra, ABP (Activation By Personalization) és un mètode més simple, en què les claus de xarxa i el DevAddr s’introdueixen manualment en el dispositiu abans del seu desplegament. Amb aquesta configuració fixa, el node pot començar a enviar dades immediatament, sense necessitat de fer una petició de join ni de rebre cap resposta del servidor. Aquest enfocament pot resultar útil en entorns on els downlinks no estan disponibles o en xarxes amb cobertura limitada, ja que redueix la necessitat de rebre dades del servidor. No obstant això, ABP comporta menys flexibilitat i menor seguretat, ja que les claus no es poden actualitzar dinàmicament i no hi ha gestió d’identificadors automàtica. 

Una consideració rellevant és que OTAA requereix que el dispositiu pugui rebre missatges descendents (downlink) per completar el procés de connexió, mentre que ABP pot funcionar 

17

<!-- pàgina 25 -->

Marc teòric 


només amb missatges ascendents (uplink). Aquest aspecte pot influir en el consum energètic i en l’eficiència de transmissió, especialment en dispositius alimentats per bateria. 

En resum, l’elecció entre OTAA i ABP depèn del tipus d’aplicació, la disponibilitat de cobertura LoRaWAN, els requisits de seguretat i la necessitat de manteniment a llarg termini. En desplegaments escalables i dinàmics, OTAA és la millor opció, mentre que ABP pot ser vàlid en projectes puntuals o en entorns molt controlats. 


**Taula 4:** OTTA vs ABP 

#### **2.2 Gateway** 

Les passarel·les LoRaWAN, també conegudes com gateways, són un component essencial en l’arquitectura d’una xarxa LoRaWAN. La seva funció principal és rebre els paquets de dades enviats pels dispositius finals i retransmetre’ls al servidor de xarxa mitjançant connexions IP (Ethernet, Wi-Fi o xarxes mòbils). Actuen com a ponts de comunicació, permetent la connexió entre dispositius IoT de baix consum i el servidor de gestió de la xarxa, assegurant així una transmissió eficient i fiable de la informació. 

#### **_2.2.1 Caracteristíques principals dels gateways LoRaWAN_** 

Per garantir una comunicació eficient i fiable, els gateways han de complir amb una sèrie de característiques clau: 

#### 1. Recepció i transmissió de dades 

Els gateways són dispositius bidireccionals capaços de rebre missatges de múltiples dispositius finals i reenviar-los al servidor de xarxa. A més, també poden gestionar missatges de resposta (downlink) des del servidor cap als dispositius IoT. 

18

<!-- pàgina 26 -->

Marc teòric 


#### 2. Cobertura i abast 

Depenent de les condicions del terreny i la presència d’obstacles, un gateway pot tenir un abast de fins a 15 km en entorns rurals i entre 2 i 5 km en zones urbanes. Aquesta gran cobertura permet donar servei a milers de dispositius dins d’una mateixa xarxa. 

3. Connexió a xarxes IP 

Els gateways es connecten al servidor de xarxa mitjançant Ethernet, Wi-Fi o xarxes mòbils (4G/5G). Aquesta connectivitat IP permet la transmissió eficient de dades des del gateway cap a la infraestructura central. 

4. Suport per múltiples canals 

Un gateway pot operar en diversos canals simultàniament, permetent la recepció de múltiples transmissors en diferents freqüències al mateix temps. Els models més avançats poden gestionar 8, 16 o fins a 64 canals, millorant la capacitat de la xarxa. 

5. Gestió del Spreading Factor (SF) 

Els gateways poden gestionar dispositius que transmeten amb diferents Spreading Factors (SF), una característica pròpia de la modulació LoRa. Aquesta funcionalitat optimitza la capacitat de la xarxa i millora la recepció dels missatges. 

6. Compatibilitat amb xarxes públiques i privades 

Els gateways poden ser utilitzats tant en xarxes privades (empresarials, industrials, agrícoles) com en xarxes públiques gestionades per operadors de telecomunicacions, permetent una gran flexibilitat d’implementació. 

7. Baix consum energètic 

Encara que els gateways solen estar connectats a la xarxa elèctrica, alguns models estan dissenyats per operar amb alimentació solar o bateries, permetent la seva instal·lació en ubicacions remotes sense accés directe a l’electricitat. 

8. Seguretat i encriptació de dades 

Els gateways suporten mecanismes de seguretat avançats, com el xifratge AES-128 i protocols de comunicació segurs per evitar atacs o intrusions en la xarxa. 

19

<!-- pàgina 27 -->

Marc teòric 


#### **_2.2.2 Gateways disponibles_** 

Durant el desenvolupament d’aquest projecte hem utilitzat diferents gateways segons com s’adaptaven a les necessitats en cada cas, destacant si son per interiors o a exteriors. 

#### **· Mikrotik KNOT LR8 kit:** 

El MikroTik KNOT LR8 kit és un exemple de gateway LoRaWAN que està dissenyat principalment per a aplicacions d’interior, tot i que pot ser utilitzat en entorns exteriors si es protegeix adequadament dins de gabinets resistents a la intempèrie. Aquesta versatilitat el fa ideal per a diversos escenaris d’implementació. A continuació, es detallen les característiques tècniques principals: 


**Il·lustració 5:** MikroTik KNOT LR8 kit 

- -Processador i memòria: 

   - ➢ CPU: QCA9531 de 650 MHz, amb una arquitectura MIPSBE i un nucli. 

   - ➢ RAM: 64 MB. 

   - ➢ Emmagatzematge intern: 128 MB tipus NAND. 

#### -Connectivitat: 

- ➢ Ports Ethernet: 2 ports 10/100 Mbps amb suport per a PoE-in i PoE-out segons l'estàndard 802.3af/at. 

- ➢ Wi-Fi: 2.4 GHz compatible amb els estàndards 802.11b/g/n, amb una taxa màxima de dades de 300 Mbit/s i doble cadena. 

- ➢ Bluetooth: Versió 5.2. 

- ➢ LoRa: Inclou una targeta concentradora R11e-LR8 per a la comunicació LoRa en la banda de 868 MHz. 

- ➢ Ranura SIM: 1 ranura per a Nano SIM que suporta tecnologies CAT-M i NB per a connexions cel·lulars de baix ample de banda. 

- ➢ Ports USB: 1 port microUSB tipus AB. 

- ➢ Port sèrie: RS485. 

20

<!-- pàgina 28 -->

Marc teòric 


#### - Alimentació: 

   - ➢ Opcions d'entrada: MicroUSB (5 V), jack DC (12-57 V) i PoE-in (18-57 V). 

   - ➢ Consum màxim d'energia: 23 W. 

   - ➢ Consum màxim sense accessoris: 5 W. 

   - ➢ PoE-out: Disponible al port Ether2 amb una sortida màxima de 650 mA (entrada de 18-30 V) o 450 mA (entrada de 30-57 V). 

- Altres característiques: 

   - ➢ Monitoratge: Inclou monitor de temperatura del PCB i monitor de voltatge. 

   - ➢ Certificacions: CE, EAC, ROHS. 

   - ➢ Temperatura de funcionament: Provada per a un rang de -40°C a 70°C. 

   - ➢ Dimensions: 122 x 87 x 26 mm. 

   - ➢ Sistema Operatiu: RouterOS amb llicència de nivell 4. 

- -Preu aproximat: 

   - ➢ El preu del MikroTik KNOT LR8 kit oscil·la al voltant dels 200€. 

- **Mikrotik wAP LoRa8 kit** 

El MikroTik wAP LoRa8 kit és una solució integral per a la implementació de passarel·les LoRaWAN, combinant diverses opcions de connectivitat en un dispositiu resistent a les inclemències meteorològiques. A continuació, es detallen les seves principals característiques tècniques: 


**Il·lustració 6:** MikroTik wAP LoRa8 kit 

- -Processador i Memòria: 

   - ➢ CPU: QCA9531 de 650 MHz, arquitectura MIPSBE, amb un nucli. 

   - ➢ RAM: 64 MB. 

   - ➢ Emmagatzematge intern: 16 MB tipus FLASH. 

21

<!-- pàgina 29 -->

#### Marc teòric 


#### -Connectivitat: 

- ➢ Ports Ethernet: 1 port 10/100 Mbps amb suport per a PoE-in passiu (9-30 V). 

- ➢ Connectivitat sense fils: Wi-Fi de 2.4 GHz compatible amb els estàndards 802.11b/g/n, amb una taxa màxima de dades de 300 Mbit/s i doble cadena. 

- ➢ LoRa: Inclou una targeta concentradora R11e-LoRa8 per a la comunicació LoRa en la banda de 863-870 MHz. 

- ➢ Ranura SIM: 1 ranura per a Mini SIM (només operativa si es substitueix la targeta LoRa per un mòdem LTE). 

#### -Alimentació: 

   - ➢ Opcions d'entrada: Jack DC (9-30 V), PoE-in passiu (9-30 V) i entrada automotriu (9-30 V). 

   - ➢ Consum màxim d'energia: 7 W. 

- -Altres Característiques: 

   - ➢ Monitoratge: Inclou monitor de temperatura del PCB i monitor de voltatge. 

   - ➢ Certificacions: CE, EAC, ROHS. 

   - ➢ Temperatura de funcionament: Provada per a un rang de -40°C a 60°C. 

   - ➢ Dimensions: 185 x 85 x 30 mm. 

   - ➢ Sistema Operatiu: RouterOS amb llicència de nivell 4. 

- -Preu aproximat: 

   - ➢ El preu pot variar segons el distribuïdor, però seria d’uns 140€ aproximadament. 

#### **2.3 Antenes** 

Les antenes són un element fonamental en les xarxes LoRaWAN, ja que determinen l’eficiència en la transmissió i recepció del senyal de ràdio entre els dispositius IoT i les passarel·les (gateways). L'elecció d'una antena adequada pot influir en el rang de cobertura, la qualitat de la comunicació i el rendiment general de la xarxa. 

#### 1.Tipus d’antenes LoRaWAN 

Les antenes utilitzades en LoRaWAN es classifiquen segons la seva aplicació i disseny: 

- ➢ Antena omnidireccional: Emet i rep senyals en totes les direccions horitzontals, ideal per a entorns urbans i xarxes de llarga cobertura. 

- ➢ Antena direccional: Enfoca el senyal en una direcció específica, millorant la potència i reduint interferències en aplicacions de llarg abast. 

22

<!-- pàgina 30 -->

Marc teòric 


   - ➢ Antena interna vs. externa: Les antenes internes es troben dins dels dispositius IoT, mentre que les externes ofereixen millor rendiment en passarel·les i estacions base. 

2. Característiques principals d’una antena LoRaWAN 

Les antenes LoRaWAN tenen diversos paràmetres tècnics que defineixen el seu rendiment: 

   - ➢ Freqüència de funcionament: LoRaWAN opera en diferents bandes segons la regió: 

      - Europa: 868 MHz (banda ISM) 

      - Estats Units: 915 MHz 

      - Àsia: 923 MHz 

   - ➢ Guany d’antena (dBi): Mesura la capacitat de l’antena per amplificar el senyal. Normalment, el guany de les antenes LoRaWAN oscil·la entre 2 dBi i 12 dBi. 

   - ➢ Polarització: Pot ser lineal o circular, afectant la compatibilitat amb altres elements de la xarxa. 

   - ➢ Impedància: Generalment, les antenes LoRaWAN tenen una impedància estàndard de 50 Ω, compatible amb la majoria d’equips de comunicació. 

   - ➢ Patró de radiació: Les antenes omnidireccionals tenen un patró en forma de dònut, mentre que les direccionals emeten el senyal en un angle concret. 

   - ➢ Protecció contra condicions ambientals: Algunes antenes estan dissenyades per resistir condicions climàtiques adverses amb classificacions com IP65 o IP67 per a ús exterior. 

3. Com seleccionar una antena LoRaWAN? 

A l’hora de triar una antena per a una xarxa LoRaWAN, cal considerar: 

   - ➢ L’abast requ erit: Xarxes de llarga distància poden requerir antenes direccionales amb alt guany. 

   - ➢ L’entorn d’implementació: En ciutats, es recomanen antenes omnidireccionals per millorar la cobertura. 

   - ➢ La compatibilitat amb el dispositiu: Assegurar-se que la freqüència i impedància siguin compatibles amb la passarel·la o el node LoRaWAN. 

4. Aplicacions de les antenes LoRaWAN 

Les antenes LoRaWAN són utilitzades en una àmplia varietat d'aplicacions IoT, incloent: 

- ➢ Agricultura intel·ligent: Sensors de temperatura i humitat connectats a xarxes de llarg abast. 

- ➢ Ciutats intel·ligents: Gestió d’il·luminació, control de trànsit i qualitat de l’aire. 

23

<!-- pàgina 31 -->

Marc teòric 


- ➢ Monitorització ambiental: Seguiment de rius, embassaments i condicions meteorològiques. 

- ➢ Indústria i logística: Supervisió d’actius en temps real i gestió de magatzems 

#### **_2.3.1 Tipus d’antenes LoRaWAN_** 

Les antenes LoRaWAN es poden classificar segons diferents criteris, com ara la seva direccionalitat, muntatge i aplicació. 

1. Segons la direccionalitat 

   - Antena omnidireccional: 


**Il·lustració 7:** Antena omnidireccional 

   - ➢ Emet el senyal en totes direccions en un patró circular. 

   - ➢ Ideal per a passarel·les en entorns urbans o zones amb dispositius distribuïts de manera uniforme. 

   - ➢ Guany típic: 2 dBi - 8 dBi. 

   - ➢ Exemples d’ús: xarxes de sensors distribuïts en ciutats o agricultura de precisió. 

- Antena direccional: 


**Il·lustració 8:** Antena direccional 

24

<!-- pàgina 32 -->

#### Marc teòric 


- ➢ Transmet el senyal en una direcció específica, augmentant l'abast en aquesta direcció. 

- ➢ Redueix interferències i permet comunicacions de llarg abast. 

- ➢ Guany típic: 8 dBi - 15 dBi. 

- ➢ Exemples d’ús: connexions entre dos punts fixes, com estacions meteorològiques o enllaços industrials. 

- Antena sectorial: 


**Il·lustració 9:** Antena sectorial 

   - ➢ Té un patró de radiació més ample que les direccionals però més focalitzat que les omnidireccionals. 

   - ➢ Pot cobrir àrees específiques amb un angle determinat (normalment 60° - 120°). 

   - ➢ Guany típic: de 6 dBi a 12 dBi. 

   - ➢ Exemples d’ús: cobertura de zones específiques en ciutats intel·ligents o zones industrials. 

2. Segons el muntatge 

#### Antena interna: 

- ➢ Situada dins del dispositiu IoT per millorar la seva portabilitat. 

- ➢ Menor guany que les antenes externes, però ofereix una integració més compacta. ➢ Guany típic: 0 dBi - 3 dBi. 

- ➢ Exemples d’ús: sensors portàtils, dispositius de seguiment GPS. 

#### Antena externa 

- ➢ Instal·lada a l’exterior del dispositiu o passarel·la per maximitzar la cobertura. 

- ➢ Pot ser omnidireccional o direccional. 

- ➢ Guany típic: 3 dBi - 12 dBi. 

- ➢ Exemples d’ús: xarxes LoRaWAN en entorns rurals o urbans amb alta densitat de nodes. 

25

<!-- pàgina 33 -->

#### Marc teòric 


Antena de panell (Patch Antenna) 

   - ➢ Compacta i amb un patró de radiació controlat. 

   - ➢ Ideal per a aplicacions punt a punt. 

   - ➢ Guany típic: 6 dBi - 12 dBi. 

   - ➢ Exemples d’ús: comunicacions estacionàries o infraestructures fixes. 

3. Segons la polarització 

Antena de polarització lineal 

- ➢ Pot ser vertical o horitzontal. 

- ➢ Adequada per a aplicacions on els dispositius mantenen una orientació fixa. 

- ➢ Exemples d’ús: sensors estacionaris. 

Antena de polarització circular 

- ➢ Millora la recepció en dispositius en moviment. 

- ➢ Redueix la pèrdua de senyal en variacions d’orientació. 

- ➢ Exemples d’ús: seguiment d’actius mòbils, transport intel·ligent. 

26

<!-- pàgina 34 -->

Marc teòric 


#### **2.4 Sensors populars** 

Ara que ja es coneixen en detall els elements fonamentals per a la creació d’una xarxa LoRaWAN, com els gateways i les antenes, és moment de centrar-se en els dispositius que generen i transmeten la informació dins de la xarxa: els sensors. 

Aquests dispositius són els encarregats de captar dades de l’entorn, com temperatura, humitat, presència, pressió o gasos, i transmetre-les mitjançant la tecnologia LoRaWAN cap als servidors d’aplicació. Els sensors són una peça clau en qualsevol sistema IoT basat en LoRaWAN, ja que permeten obtenir informació en temps real i optimitzar processos en nombroses aplicacions, des de ciutats intel·ligents fins a monitoratge ambiental i gestió industrial. 

A continuació, es presenten alguns dels sensors més populars i les seves característiques principals. 

- **LHT52** : és un sensor de Dragino per mesurar temperatura i humitat dissenyat per a aplicacions IoT amb comunicació via LoRaWAN. 


**Il·lustració 10:** Sensor LHT52 

Característiques principals: 

- ➢ Mesura de temperatura i humitat: 

   - Temperatura: Mesura la temperatura ambient amb una alta precisió. Humitat: Mesura la humitat relativa de l'ambient. 

- ➢ Protocol de comunicació: Utilitza LoRaWAN per transmetre dades, permetent una comunicació de llarg abast amb un baix consum energètic. 

- ➢ Interval de mesura: Els intervals de mesura es poden ajustar per adaptar-se a les necessitats de la aplicació. 

- ➢ Bateria: Funciona amb una bateria de llarga durada, dissenyada per a aplicacions amb baixa necessitat de manteniment. 

- ➢ Construcció: Sol ser robust i resistent a condicions ambientals variables, adequat per a ús en interiors i exteriors. 

27

<!-- pàgina 35 -->

Marc teòric 


#### • **DDS75:** 

El Dragino DDS75 és un sensor de distància de baix consum dissenyat per operar en xarxes LoRaWAN. Aquest dispositiu permet mesurar distàncies amb alta precisió mitjançant tecnologia d'ultrasons i transmet les dades a una xarxa LoRaWAN per a la seva posterior anàlisi i gestió. Gràcies al seu disseny robust i a la seva connectivitat sense fils, el DDS75 és ideal per a aplicacions en monitorització de nivells de líquids, detecció d’objectes i sistemes de seguretat industrials. 

Aquest sensor està optimitzat per a un baix consum energètic, cosa que el fa ideal per a aplicacions de llarga durada en entorns on no es disposa d'alimentació constant. A més, és compatible amb la majoria de servidors de xarxa LoRaWAN, facilitant la seva integració en sistemes IoT. 


**Il·lustració 11:** Sensor DDS75 

Característiques principals del DDS75: 

- ➢ Tecnologia de mesura per ultrasons: El sensor utilitza ones ultrasòniques per calcular la distància entre el sensor i un objecte o superfície, proporcionant mesures precises i fiables. 

- ➢ Compatible amb LoRaWAN: Opera en bandes de freqüència ISM (868 MHz per a Europa i 915 MHz per a Amèrica), garantint una cobertura de llarga distància i un baix consum energètic. 

- ➢ Abast de mesura: Pot detectar distàncies des de pocs centímetres fins a 700 cm, depenent de les condicions ambientals i de la superfície de l’objecte. 

- ➢ Baix consum d'energia: Funciona amb bateries de llarga durada, oferint una autonomia de fins a diversos anys depenent de la configuració de transmissió. 

- ➢ Resistència a entorns difícils: Disseny robust amb una carcassa que ofereix protecció contra pols i humitat, ideal per a aplicacions a l’aire lliure. 

- ➢ Configuració remota: Permet ajustar paràmetres com l'interval de transmissió i el mode de funcionament a través de comandes LoRaWAN. 

- ➢ Aplicacions diverses: Es pot utilitzar en monitoratge de nivells d'aigua en dipòsits, detecció d'obstacles en indústries i gestió d'espais en ciutats intel·ligents. 

28

<!-- pàgina 36 -->

Marc teòric 


- **Estació meteorològica SenseCAP S2120:** 

L’estació meteorològica SenseCAP S2120 és un dispositiu avançat dissenyat per a la monitorització precisa de variables ambientals en aplicacions IoT. Aquest sensor es basa en la tecnologia LoRaWAN, permetent la transmissió sense fils de dades ambientals en temps real amb baix consum energètic i gran abast de comunicació. És ideal per a aplicacions com monitorització climàtica, agricultura intel·ligent i estudis ambientals, gràcies a la seva alta fiabilitat i resistència a condicions meteorològiques adverses. 

El SenseCAP S2120 és una solució integrada capaç de mesurar diversos paràmetres meteorològics essencials, oferint dades precises per a sistemes de predicció climàtica i optimització de recursos naturals. La seva connectivitat sense fils i el seu disseny robust el converteixen en una opció excel·lent per a la seva implementació en entorns exteriors. 


**Il·lustració 12:** Estació SenseCAP S2120 

Característiques principals del SenseCAP S2120: 

- ➢ Compatible amb LoRaWAN: Transmissió de dades eficient en bandes ISM (868 MHz per a Europa i 915 MHz per a Amèrica), amb una cobertura de llarga distància i un baix consum energètic. 

- ➢ Mesura de múltiples paràmetres meteorològics: 

   - Temperatura 

   - Humitat relativa 

   - Pressió atmosfèrica 

   - Velocitat i direcció del vent 

   - Radiació solar 

   - Precipitació 

- ➢ Alta precisió i fiabilitat: Utilitza sensors d’última generació per garantir mesures precises fins i tot en condicions ambientals extremes. 

29

<!-- pàgina 37 -->

#### Marc teòric 


- ➢ Disseny resistent per a exteriors: Protecció contra l’aigua i la pols amb certificació IP66, assegurant durabilitat en condicions climàtiques adverses. 

- ➢ Autonomia i baix manteniment: Funciona amb bateria de llarga durada i pot integrar-se amb panells solars per a operació contínua. 

- ➢ Fàcil integració amb sistemes IoT: Compatible amb plataformes de gestió de dades meteorològiques, com The Things Network (TTN) o ChirpStack. 

- ➢ Configuració remota: Permet ajustar paràmetres i optimitzar la transmissió de dades mitjançant comandes LoRaWAN. 

#### Aplicacions del SenseCAP S2120: 

L’estació meteorològica SenseCAP S2120 s’utilitza en nombroses aplicacions, com ara: 

- ➢ Agricultura intel·ligent: Optimització del reg i control del microclima per a cultius. 

- ➢ Monitorització ambiental: Anàlisi del clima en entorns naturals i urbans. 

- ➢ Energia renovable: Suport per a sistemes de generació eòlica i solar mitjançant dades precises del vent i radiació solar. 

- ➢ Ciutats intel·ligents: Supervisió de condicions meteorològiques per a la millora de la qualitat de vida i gestió d’infraestructures urbanes. 

#### • **Milesight EM300-SLD-868M:** 

El Milesight EM300-SLD-868M és un sensor LoRaWAN dissenyat per al monitoratge de temperatura, humitat i la detecció de fuites d’aigua, fet que el converteix en una solució integral per a aplicacions IoT que requereixen vigilància ambiental i de seguretat. El dispositiu combina una elevada precisió en les lectures ambientals amb la capacitat de detectar presència d’aigua mitjançant una sonda externa, permetent una resposta ràpida en cas d’incidències relacionades amb filtracions o inundacions. 

Gràcies a la seva arquitectura de baix consum i a la seva compatibilitat amb xarxes LoRaWAN, aquest sensor pot funcionar durant anys sense necessitat de manteniment, i transmetre dades de forma eficient tant en entorns interiors com exteriors. 


**Il·lustració 13:** Sensor Milesight EM300-SLD-868M 

30

<!-- pàgina 38 -->

#### Marc teòric 


Característiques principals del Milesight EM300-SLD-868M: 

- ➢ Monitoratge precís de temperatura i humitat: Mesures ambientals constants i fiables amb sensors d’alta qualitat. 

- ➢ Detecció de fuites d’aigua: Mitjançant una sonda externa que permet identificar la presència de líquids en superfícies crítiques. 

- ➢ Connectivitat LoRaWAN: Opera a la banda de 868 MHz (Europa), garantint transmissions de llarg abast amb un mínim consum energètic. 

- ➢ Autonomia de llarga durada: Funciona amb bateries que poden durar fins a 10 anys, depenent de la configuració de transmissió. 

- ➢ Resistència i protecció (IP67): Dissenyat per operar en condicions ambientals adverses amb alta resistència a l’aigua i la pols. 

- ➢ Configuració remota i flexible: Permet ajustar paràmetres de funcionament segons les necessitats de cada aplicació mitjançant interfícies remotes. 

- ➢ Integració amb plataformes IoT: Compatible amb The Things Network (TTN), ChirpStack i altres sistemes de gestió intel·ligent. 

#### Aplicacions del Milesight EM300-SLD-868M: 

Aquest sensor és especialment útil en escenaris on és fonamental el monitoratge ambiental i la detecció precoç de fuites, com ara: 

- ➢ Edificis intel·ligents: Supervisió de condicions ambientals i seguretat contra fuites en espais tècnics, sales de màquines o soterranis. 

- ➢ Magatzems i centres logístics: Protecció de productes sensibles davant d’humitat excessiva i possibles filtracions. 

- ➢ Hospitals i centres de dades: Monitoratge d’entorns on una fuita d’aigua pot provocar danys importants o interrupció de serveis. 

- ➢ Infraestructures industrials: Control ambiental i detecció d’aigua en plantes de producció, laboratoris o entorns tècnics. 

- ➢ Habitatges i edificis residencials: Detecció d’inundacions en cuines, banys o zones amb instal·lacions de conducció d’aigua. 

#### • **Milesight EM300-TH-868M:** 

El Milesight EM300-TH-868M és un sensor sense fils basat en la tecnologia LoRaWAN, dissenyat per al monitoratge precís de la temperatura i la humitat relativa. Aquest dispositiu ofereix una solució compacta, eficient i de baix consum per a aplicacions IoT que requereixen dades ambientals en temps real, ideal tant per a entorns interiors com exteriors. 

Amb una carcassa robusta i una autonomia de llarga durada, el EM300-TH-868M permet desplegaments sostenibles i pràcticament sense manteniment, sent una eina fiable per a projectes de monitoratge climàtic, eficiència energètica i control de condicions ambientals en múltiples àmbits. 

31

<!-- pàgina 39 -->

#### Marc teòric 


**Il·lustració 14:** Sensor Milesight EM300-TH-M 

#### Característiques principals del Milesight EM300-TH-868M: 

- ➢ Mesura precisa de temperatura i humitat: Sensors integrats d’alta qualitat que proporcionen dades fiables i estables al llarg del temps. 

- ➢ Connectivitat LoRaWAN: Opera en la banda de 868 MHz, oferint transmissions de llarg abast amb molt baix consum energètic. 

- ➢ Autonomia estesa: Alimentat per bateria interna amb una durada de fins a 10 anys, en funció de la configuració i la freqüència de transmissió. 

- ➢ Disseny compacte i robust (IP67): Resistència a condicions ambientals severes, amb protecció contra pols i immersió temporal en aigua. 

- ➢ Configuració remota: Possibilitat d’ajustar els paràmetres de funcionament i transmissió mitjançant interfícies compatibles. 

- ➢ Alta compatibilitat IoT: Integració senzilla amb plataformes com The Things Network (TTN), ChirpStack o altres servidors LoRaWAN. 

- ➢ Indicador LED i botó físic: Permet comprovacions ràpides de funcionament o activació manual. 

#### Aplicacions del Milesight EM300-TH-868M: 

Aquest sensor és ideal per a una gran varietat d’usos professionals on es requereix un monitoratge ambiental continu i eficient: 

- ➢ Centres educatius i oficines: Monitoratge del confort ambiental per a millorar l’eficiència energètica i la qualitat de l’aire. 

- ➢ Magatzems i sales tècniques: Control de condicions ambientals per a la conservació de materials sensibles. 

- ➢ Agricultura intel·ligent: Supervisió del microclima en hivernacles o zones de cultiu per optimitzar el reg i la producció. 

- ➢ Instal·lacions industrials: Seguiment de condicions per a mantenir processos dins de rangs segurs i controlats. 

- ➢ Museus i biblioteques: Protecció de col·leccions i arxius davant condicions ambientals inadequades. 

32

<!-- pàgina 40 -->

Disseny de la plataforma 


### **3. Disseny de la plataforma** 

El disseny de la plataforma implica tenir una estructuració ben organitzada que permeti la seva escalabilitat, comprensió i eficiència. 

#### **3.1 Arquitectura general del sistema** 

A continuació, podem veure l’esquema de l’estructura que hauran d’anar passant les dades fins a poder tenir un producte final validat pels clients de la xarxa LoRaWAN. 


**Il·lustració 15:** Arquitectura general del sistema 

En l’esquema anterior es representa la integració de diverses eines i plataformes per a la gestió del sistema IoT implementat. És important diferenciar entre les plataformes obertes i lliures d’ús, i aquelles que poden requerir llicència o registre per a un ús ampliat o comercial. 

Node-RED, Grafana, MySQL, el protocol MQTT i la plataforma ChirpStack són solucions open source, disponibles lliurement i amb possibilitat d’instal·lació pròpia sense cost de llicència. Aquestes eines ofereixen una gran flexibilitat per adaptar-se a entorns personalitzats i facilitar la gestió local de dades. 

Per altra banda, The Things Network (TTN) també és una plataforma oberta i gratuïta en la seva versió comunitària, tot i que presenta limitacions com el nombre de dispositius i trànsit permès per compte. Per a escenaris de producció o desplegaments escalables, TTN ofereix una versió de pagament sota el nom de The Things Stack Cloud, que sí requereix subscripció. Aquesta diferenciació és clau a l’hora de planificar la sostenibilitat i escalabilitat de la infraestructura. 

33

<!-- pàgina 41 -->

Disseny de la plataforma 


#### **3.2 Plataformes utilitzades** 

La recollida de dades i el tractament d’elles fins arribar a tenir un producte comprensible i escalable pels clients necessita de l’ús de diferents plataformes. A continuació, expliquem en detall totes les que hem utilitzat. 

#### **_3.2.1 The Things Network_** 


##### **Il·lustració 16:** The Things Network 

The Things Network (TTN) és una infraestructura de xarxa LoRaWAN oberta i global que permet la connexió i gestió de dispositius IoT a llargues distàncies amb baix consum energètic. Aquesta plataforma possibilita a desenvolupadors i empreses desplegar solucions IoT sense necessitat d’infraestructures pròpies, aprofitant una xarxa comunitària que cobreix múltiples regions arreu del món. 

1. Característiques principals de TTN: 

   - ➢ Xarxa oberta i col·laborativa: Qualsevol persona o entitat pot afegir passarel·les (gateways) a la xarxa, contribuint a l’expansió d’una infraestructura global descentralitzada. 

   - ➢ Basada en LoRaWAN: Utilitza el protocol LoRaWAN per oferir connectivitat de baix consum i llarg abast. 

   - ➢ Escalabilitat i flexibilitat: Compatible tant amb projectes petits com amb solucions a gran escala. 

   - ➢ Xarxa segura: Implementa xifratge AES-128 i altres mesures per garantir la privacitat de les dades. 

   - ➢ Integració amb serveis cloud: Disposa de connectors per a plataformes com AWS, Google Cloud, Azure o serveis MQTT externs. 

2. Funcionament de The Things Network: 

TTN actua com a intermediari entre els dispositius LoRaWAN i les aplicacions IoT, seguint un flux senzill: 

1. Els sensors o actuadors envien dades via LoRaWAN a un gateway TTN. 

2. El gateway transmet aquestes dades a través d’Internet cap al servidor de xarxa TTN. 

34

<!-- pàgina 42 -->

Disseny de la plataforma 


3. El servidor TTN valida i processa els paquets, i els envia cap al servidor d’aplicació corresponent. 

4. Finalment, les dades poden ser visualitzades o emmagatzemades mitjançant altres serveis (bases de dades, panells de control, etc.). 

#### 3. Avantatges d’utilitzar TTN: 

   - ➢ Cost reduït: TTN ofereix una versió gratuïta que permet iniciar desplegaments sense inversió inicial. 

   - ➢ Cobertura global: Milers de gateways comunitaris actius arreu del món. 

   - ➢ Accés a una API oberta: Facilita la integració amb aplicacions externes. 

   - ➢ Comunitat activa: Milers d’usuaris, entitats i empreses contribueixen a millorar contínuament la plataforma. 

4. Limitacions i opcions de creixement: 

La versió gratuïta comunitària de TTN té algunes limitacions operatives, com ara: 

- ➢ Fins a 10 dispositius per aplicació, amb un màxim de 3 aplicacions per compte. 

- ➢ Limitació de trànsit diari per dispositiu (uplinks i downlinks). 

- ➢ Sense garanties de servei (SLA) ni suport tècnic formal. 

Per superar aquestes limitacions i escalar cap a entorns productius o comercials, The Things Stack Cloud, gestionat per The Things Industries, ofereix una versió de pagament amb funcionalitats ampliades. El cost orientatiu de gestió d’adreces i ús per dispositiu és d’entre 1 € i 2 € per any, especialment en desplegaments inferiors als 10.000 dispositius, tot i que pot variar segons serveis afegits i volum. 

5. Aplicacions habituals de TTN: 

   - ➢ Agricultura intel·ligent: Seguiment del sòl, la humitat i condicions meteorològiques. 

   - ➢ Ciutats intel·ligents: Il·luminació, aparcament, qualitat de l’aire, recollida de residus. 

   - ➢ Monitoratge ambiental: Estacions meteorològiques, sensors de contaminació, control d’embassaments. 

   - ➢ Logística i rastreig: Seguiment d’actius, localització de vehicles, inventari distribuït. 

35

<!-- pàgina 43 -->

Disseny de la plataforma 


#### **_3.2.1.1 Donar d’alta un sensor a TTN_** 

Un cop s’entra al servidor de The Things Network és moment de donar d’alta un sensor, per poder fer això s’han de seguir els següents passos: 

En primer lloc, s’ha de crear una aplicació per poder-hi afegir el sensor. 


**Il·lustració 17:** Alta d’un sensor a TTN Pas 1 

Quan ja és té l’aplicació creada, és moment de registrar el sensor (en el nostre cas tots els sensors són de marca registrada a TTN i ens facilita les coses). 


**Il·lustració 18:** Alta d’un sensor a TTN Pas 2 

Un cop acabat de configurar ja hauria de sortir una imatge semblant a l’anterior i el sensor ja començarà a enviar dades. 

36

<!-- pàgina 44 -->

#### Disseny de la plataforma 


**Il·lustració 19:** Alta d’un sensor a TTN Pas 3 

Aquí veiem com rebem les dades del sensor LHT52 configurat a l’aplicació Ajuntament2. 

#### **_3.2.1.2 Packet forwarder a TTN_** 

El packet forwarder és un component clau en una xarxa LoRaWAN, encarregat de transmetre les dades dels dispositius finals des dels gateways cap al servidor de xarxa (Network Server). En el cas de The Things Network (TTN), el packet forwarder permet que els gateways enviïn paquets de dades cap a la seva infraestructura centralitzada de manera eficient i segura. 

El packet forwarder actua com un pont entre els nodes LoRa i el servidor TTN, garantint que les dades siguin processades correctament per a la seva posterior distribució a aplicacions IoT. 

1. Funcionament del packet forwarder: 

   1. Recepció de dades dels nodes LoRaWAN: El gateway rep missatges dels dispositius IoT dins del seu abast. 

   2. Processament i encapsulació de paquets: El packet forwarder converteix aquests paquets en un format adequat per a la transmissió a través d’Internet. 

   3. Enviament a TTN: Les dades són enviades mitjançant UDP o WebSockets segurs (TLS) cap al servidor TTN. 

   4. Gestió de comunicació bidireccional: A més de rebre dades dels dispositius, TTN pot enviar missatges de downlink cap als nodes. 

2. Tipus de packet forwarders compatibles amb TTN: 

Els gateways LoRaWAN poden utilitzar diferents tipus de packet forwarders per connectar-se a TTN: 

- ➢ Semtech UDP Packet Forwarder: És la implementació més tradicional i àmpliament suportada, encara que no inclou seguretat avançada. 

- ➢ Basic Station: Desenvolupat per Semtech, aquest forwarder ofereix una connexió més segura i fiable utilitzant WebSockets i TLS. 

37

<!-- pàgina 45 -->

Disseny de la plataforma 


   - ➢ TTN MQTT Bridge: Permet connectar el gateway directament a TTN utilitzant MQTT, facilitant la integració amb altres serveis IoT. 

3. Integració amb TTN: 

Per a connectar un gateway LoRaWAN amb TTN, cal seguir els passos següents: 

1. Configurar el packet forwarder al gateway perquè enviï dades a l’adreça del servidor TTN. 

2. Registrar el gateway a TTN a través de la consola de TTN, indicant el tipus de packet forwarder utilitzat. 

3. Configurar la comunicació segura si s’utilitza Basic Station o un protocol amb autenticació. 

4. Verificar la connexió comprovant la recepció de paquets a la plataforma de TTN. 

El packet forwarder és un component essencial per garantir la transmissió de dades entre gateways LoRaWAN i The Things Network (TTN). La seva correcta configuració permet una integració eficient amb la infraestructura IoT, facilitant la supervisió i gestió remota de dispositius LoRaWAN dins d’una xarxa escalable i segura. 

#### **_3.2.1.3 Packet Broker a TTN_** 

El **Packet Broker** és un component de xarxa desenvolupat per The Things Network (TTN) que permet intercanviar paquets LoRaWAN entre diferents xarxes (LNS, LoRaWAN Network Servers). És com una mena de “hub” o “intermediari” neutre que connecta múltiples xarxes LoRaWAN entre si per compartir cobertura i millorar la recepció dels paquets dels dispositius IoT. 

Què fa exactament el Packet Broker? 

Quan un dispositiu LoRaWAN envia un paquet, aquest pot ser captat per diversos gateways, encara que no siguin de la mateixa xarxa. El Packet Broker permet que aquest paquet es comparteixi amb el LNS “propietari” del dispositiu, fins i tot si la xarxa a la qual pertany el gateway receptor no és la mateixa. 

Funcionament simplificat: 

1. Un dispositiu envia un missatge LoRa. 

2. Un gateway el capta i l’envia al seu servidor (per exemple, TTN). 

3. TTN consulta el Packet Broker per saber si aquest paquet ha de ser dirigit a un altre LNS. 

38

<!-- pàgina 46 -->

Disseny de la plataforma 


   4. El paquet es redirigeix al servidor correcte (per exemple, ChirpStack, Actility, etc.). 

5. El LNS final processa el paquet com si hagués estat captat per un gateway propi. 

Avantatges del Packet Broker: 

   - ➢ Millora de la cobertura: Més gateways poden rebre paquets, fins i tot si no són “teus”. 

   - ➢ Roaming entre xarxes: Permet que dispositius es moguin entre xarxes mantenint la connexió. 

   - ➢ Desplegaments col·laboratius: Diverses entitats poden compartir gateways i xarxa. 

   - ➢ Eficiència: Evita la duplicació de paquets i optimitza l'enrutament. 

#### Exemples d’ús: 

- ➢ TTN i The Things Stack (TTS) utilitzen el Packet Broker per intercanviar paquets entre instàncies públiques i privades. 

- ➢ Empreses poden col·laborar sense necessitat de compartir tota la infraestructura. 

- ➢ Ajuntaments o consorcis poden unir forces per millorar cobertura sense haver de centralitzar les dades. 

#### **_3.2.2 ChirpStack_** 


**Il·lustració 20:** ChirpStack 

ChirpStack és una plataforma de xarxa LoRaWAN de codi obert que permet la implementació i gestió de xarxes LoRaWAN privades i personalitzades. Ofereix una alternativa flexible i escalable a xarxes públiques com The Things Network, permetent el desplegament d'infraestructures pròpies amb total control sobre les dades i la seguretat. 

1. Característiques principals de ChirpStack: 

- ➢ Codi obert i personalitzable: Permet modificar i adaptar la plataforma segons les necessitats del projecte. 

- ➢ Compatibilitat amb LoRaWAN: Suporta les especificacions oficials de LoRaWAN i és compatible amb la majoria de dispositius i passarel·les LoRaWAN. 

39

<!-- pàgina 47 -->

Disseny de la plataforma 


   - ➢ Infraestructura modular: Està composta per diversos components que poden ser desplegats de manera independent o conjunta. 

   - ➢ Gestió avançada de dispositius: Ofereix eines per administrar dispositius IoT, incloent autenticació, supervisió i configuració remota. 

   - ➢ Integració amb serveis externs: Facilita la connexió amb bases de dades, plataformes cloud (AWS, Google Cloud, Azure) i protocols com MQTT, HTTP o gRPC. 

   - ➢ Xifratge i seguretat: Implementa mecanismes de seguretat avançats per protegir les comunicacions i garantir la privacitat de les dades. 

2. Arquitectura de ChirpStack: 

ChirpStack està dissenyat amb una arquitectura modular que consta de diversos components principals: 

   1. ChirpStack Gateway Bridge: Tradueix els paquets LoRaWAN en un format compatible amb els servidors de xarxa. 

   2. ChirpStack Network Server: Gestiona la comunicació entre les passarel·les i els dispositius finals, controlant l'enrutament de dades. 

   3. ChirpStack Application Server: Emmagatzema i processa les dades dels dispositius IoT, oferint eines per la seva visualització i integració amb altres sistemes. 

   4. Base de dades (PostgreSQL, Redis): Emmagatzema informació sobre dispositius, sessions de comunicació i estadístiques de xarxa. 

3. Funcionament de ChirpStack: 

El procés de comunicació en ChirpStack segueix aquests passos: 

   1. Els dispositius IoT envien dades mitjançant LoRaWAN a una passarel·la. 

   2. La passarel·la transmet la informació al ChirpStack Gateway Bridge. 

   3. El Network Server processa els paquets, assegura l'autenticació i gestiona la comunicació bidireccional. 

   4. L’Application Server emmagatzema les dades i les transmet a altres serveis o aplicacions. 

   5. Les dades es poden integrar en sistemes externs com bases de dades, aplicacions cloud o panells de visualització com Grafana. 

4. Avantatges d’utilitzar ChirpStack: 

   - ➢ Independència i control total: No depèn d’infraestructures de tercers, permetent la gestió completa de la xarxa LoRaWAN. 

40

<!-- pàgina 48 -->

Disseny de la plataforma 


   - ➢ Personalització i escalabilitat: Es pot adaptar segons les necessitats específiques d’un projecte i escalar segons la demanda. 

   - ➢ Suport per a múltiples bases de dades: Compatible amb PostgreSQL per a dades persistents i Redis per a operacions ràpides en memòria. 

   - ➢ Compatibilitat amb múltiples passarel·les: Suporta una àmplia varietat de gateways LoRaWAN de diferents fabricants. 

   - ➢ Integració amb protocols de missatgeria: Suporta MQTT, HTTP i gRPC per facilitar la connexió amb altres sistemes IoT. 

5. Aplicacions de ChirpStack en IoT: 

ChirpStack és utilitzat en diversos sectors i aplicacions, incloent: 

- ➢ Indústria i automatització: Control i monitoratge d’equips industrials en fàbriques i cadenes de producció. 

- ➢ Agricultura intel·ligent: Seguiment de condicions del sòl, temperatura i humitat per optimitzar el reg i la gestió de cultius. 

- ➢ Smart Cities: Gestió d’il·luminació intel·ligent, mesura de qualitat de l’aire i control de trànsit. 

- ➢ Gestió d’aigua i energia: Monitoratge de nivells d’aigua, consum elèctric i estacions meteorològiques remotes. 

#### **_3.2.2.1 Donar d’alta un sensor a ChirpStack_** 

Per enllaçar un sensor s’ha de realitzar un procés molt semblant al realitzat a The Things Network. El primer pas, serà crear una aplicació per després poder-hi afegir el sensor corresponent. 


**Il·lustració 21:** Alta d’un sensor a ChirpStack Pas 1 

41

<!-- pàgina 49 -->

Disseny de la plataforma 


Després d’haver creat l’aplicació, ja es pot afegir-hi el sensor del que es vol rebre dades. En el cas que el dispositiu a afegir no estigui ja creat, s’haurà de crear el seu Device Profile. Quan ja és te el Device Profile del sensor, ja es pot afegir el Device a l’aplicació creada. 


**Il·lustració 22:** Alta d’un sensor a ChirpStack Pas 2 

En aquesta imatge es veu com arriben les dades del sensor al servidor de ChirpStack. 


**Il·lustració 23:** Alta d’un sensor a ChirpStack Pas 3 

Finalment, cal destacar que en aquest projecte tots els sensors han estat configurats en mode OTAA (Over-The-Air Activation). Aquesta elecció respon a les necessitats específiques del desplegament, ja que el mode OTAA ofereix una major flexibilitat i seguretat en la gestió dels dispositius, facilitant la seva autenticació dinàmica amb el servidor de xarxa. Les característiques d’aquest mètode d’activació han estat descrites prèviament en els apartats teòrics corresponents. 

42

<!-- pàgina 50 -->

Disseny de la plataforma 


#### **_3.2.2.2 Packet Forwarder a ChirpStack_** 

El packet forwarder és un component fonamental en qualsevol xarxa LoRaWAN, ja que s’encarrega de transmetre les dades dels dispositius finals des dels gateways cap al servidor de xarxa (Network Server). Tal com s’ha explicat en l’apartat dedicat a The Things Network (TTN), aquest mòdul actua com a pont entre els nodes LoRa i la infraestructura que gestiona la xarxa. El seu funcionament general és força similar en ambdues plataformes: el gateway rep missatges dels dispositius IoT, els encapsula i els envia a través d’Internet mitjançant protocols com UDP o MQTT. 

Tanmateix, ChirpStack presenta algunes diferències significatives respecte a TTN. En primer lloc, ChirpStack està dissenyat per ser una solució local i autogestionada, fet que permet desplegar tota la infraestructura dins d’un entorn propi, sense dependència de serveis externs ni enviament de dades a servidors públics. Aquesta característica proporciona un control total sobre la seguretat, la privacitat i la gestió dels paquets, fet que el converteix en una opció molt atractiva per a projectes en entorns professionals o institucionals. 

Una altra diferència clau és la introducció del ChirpStack Gateway Bridge, un component intermedi que no és present a TTN. Aquest mòdul s’encarrega de rebre les trames encapsulades pel packet forwarder del gateway i convertir-les en un format comprensible per al Network Server de ChirpStack. Aquesta separació en capes facilita la gestió, escalabilitat i manteniment de la xarxa, i permet una configuració més modular i adaptada a diferents escenaris. 

Pel que fa als tipus de packet forwarder compatibles, ChirpStack és compatible amb els més habituals, com el Semtech UDP Packet Forwarder, que és l’opció clàssica i fàcil de configurar, tot i que amb funcionalitats limitades; el Basic Station, que millora la seguretat i la fiabilitat mitjançant connexions WebSocket i TLS; i també forwarders basats en MQTT, molt útils per a entorns que ja fan servir aquest protocol o volen integrar-lo amb brokers externs o serveis cloud. 

Per a completar la integració, cal configurar el gateway perquè apunti al Gateway Bridge corresponent (amb la seva IP i port), i configurar aquest últim per reenviar les dades correctament al Network Server. Un cop configurat, la plataforma ChirpStack permet monitoritzar en temps real la recepció de paquets, validant així la connexió i la correcta comunicació entre dispositius, gateway i servidor. 

En conjunt, el packet forwarder a ChirpStack manté la mateixa funció base que a altres plataformes com TTN, però destaca pel seu enfocament en la gestió local, la flexibilitat d’integració i el control total de la infraestructura, elements que el fan especialment adequat per a sistemes avançats de monitoratge IoT en entorns exigents. 

43

<!-- pàgina 51 -->

Disseny de la plataforma 


#### **_3.2.3 Packet multiplexer_** 

Al disposar de diferents servidors utilitzem un component vital perquè això es pugui dur a terme: el packet multiplexer. 

El **packet multiplexer** és un component de programari que permet que un mateix gateway LoRaWAN enviï i rebi dades simultàniament de múltiples servidors de xarxa LoRaWAN (LNS, LoRaWAN Network Servers). És especialment útil quan es vol que un gateway estigui connectat, per exemple, tant a ChirpStack com a The Things Network (TTN), o a dos entorns diferents (un de test i un de producció). 

Com funciona el packet multiplexer? 

El packet multiplexer s’interposa entre el packet forwarder del gateway i els diferents LNS. Rep els paquets LoRa (uplink) des del packet forwarder i els replica a diversos servidors. A l’inrevés, també pot gestionar els downlinks que rep de cada servidor, assegurant que el gateway pugui processar-los adequadament. 

Avantatges principals: 

- ➢ Compatibilitat amb múltiples servidors alhora, sense haver de modificar el firmware del gateway. 

- ➢ Permet desplegaments híbrids o migracions graduals entre LNS. 

- ➢ Útil per a test A/B de plataformes o compartició d'infraestructura entre entitats. 

Eines i implementacions habituals: 

Una de les implementacions més conegudes és el Semtech UDP Packet Multiplexer, que funciona amb el clàssic Semtech UDP Packet Forwarder. També existeixen altres opcions o forks per a casos d’ús específics. 

Exemple de funcionament: 

1. Un dispositiu LoRa envia un missatge. 

2. El gateway el rep i el transmet al packet multiplexer. 

3. El multiplexer envia aquest mateix paquet a TTN i ChirpStack. 

4. Cadascun dels LNS processa la informació de manera independent. 

En cas de migració progressiva, per exemple de TTN a ChirpStack, el multiplexer pot configurar-se per enviar inicialment només els uplinks a ChirpStack, mantenint els downlinks a TTN. D’aquesta manera, es garanteix la compatibilitat mentre es valida la nova infraestructura, evitant interrupcions de servei. 

44

<!-- pàgina 52 -->

Disseny de la plataforma 


#### **_3.2.4 Node-Red_** 


**Il·lustració 24:** Node-RED 

Node-RED és una eina de programació visual de codi obert desenvolupada per IBM per facilitar la integració de dispositius IoT, serveis web i sistemes industrials. Basada en Node.js, permet la creació de fluxos de dades mitjançant una interfície intuïtiva basada en nodes, sense necessitat de programació complexa. 

1. Característiques principals de Node-RED: 

   - ➢ Programació visual: Permet construir fluxos mitjançant un editor gràfic basat en arrossegar i deixar anar (drag-and-drop). 

   - ➢ Basat en Node.js: Es pot executar en qualsevol dispositiu que suporti Node.js, incloent Raspberry Pi, servidors en el núvol i dispositius industrials. 

   - ➢ Integració amb protocols IoT: Suporta protocols com MQTT, HTTP, WebSockets i Modbus, facilitant la comunicació entre dispositius. 

   - ➢ Gran varietat de nodes: Disposa d’una àmplia col·lecció de nodes preconfigurats per connectar-se amb APIs, bases de dades, sistemes de monitoratge i serveis cloud. 

   - ➢ Extensibilitat i comunitat activa: Permet afegir nodes personalitzats i té una comunitat que contribueix constantment amb nous desenvolupaments. 

   - ➢ Processament de dades en temps real: Pot gestionar i transformar dades a mesura que són rebudes, permetent aplicacions com l’anàlisi de dades IoT i la presa de decisions automàtiques. 

2. Funcionament de Node-RED: 

El funcionament de Node-RED es basa en la creació de fluxos (flows), que són seqüències de nodes interconnectats per processar i transmetre dades. Els principals tipus de nodes són: 

- ➢ Nodes d’entrada: Reben dades de sensors, serveis web o protocols com MQTT. 

- ➢ Nodes de processament: Modifiquen, analitzen o filtren la informació rebuda. 

- ➢ Nodes de sortida: Envien dades a altres sistemes, com bases de dades, panells de visualització (Grafana, InfluxDB) o serveis IoT. 

45

<!-- pàgina 53 -->

Disseny de la plataforma 


3. Integració de Node-RED en una arquitectura IoT: 

Node-RED es pot integrar en diverses arquitectures IoT com: 

   - ➢ Intermediari de dades: Recollint informació de sensors mitjançant MQTT i enviantla a bases de dades o sistemes d’anàlisi. 

   - ➢ Automatització industrial: Controlant processos en fàbriques connectant-lo amb PLCs i sistemes SCADA. 

   - ➢ Smart Cities: Monitorització en temps real de trànsit, qualitat de l’aire i sistemes d’il·luminació intel·ligent. 

   - ➢ Agricultura intel·ligent: Gestió de dades ambientals per optimitzar el reg i fertilització automàtica. 

4. Avantatges d’utilitzar Node-RED: 

   - ➢ Reducció del temps de desenvolupament: Permet la creació ràpida de solucions IoT sense necessitat de programació complexa. 

   - ➢ Facilitat d’integració: Compatible amb nombrosos protocols i serveis IoT. 

   - ➢ Flexibilitat i escalabilitat: Pot funcionar tant en dispositius edge (Raspberry Pi) com en servidors en el núvol. 

   - ➢ Codi obert i gratuït: Disponible sota llicència Apache 2.0, el que permet la seva personalització i adaptació a qualsevol projecte. 

Node-RED és una eina potent i flexible per a la creació de solucions IoT i automatització de processos. La seva facilitat d’ús, combinada amb la seva capacitat per gestionar dades en temps real i integrar-se amb múltiples tecnologies, la converteixen en una plataforma ideal per a projectes de IoT, indústria 4.0 i aplicacions intel·ligents. Funciona a través d’una interfície web accessible via navegador, cosa que permet desenvolupar fluxos de dades de manera visual i sense necessitat d’instal·lar entorns de programació complexos. 

En el seu funcionament intern, Node-RED utilitza JavaScript com a llenguatge per a la creació de funcions personalitzades, cosa que afegeix una gran versatilitat per adaptar la lògica de processament. A més, tots els fluxos i configuracions es guarden en format JSON, fet que facilita enormement les tasques de còpia de seguretat, exportació i portabilitat entre entorns. Amb una comunitat activa i en constant evolució, Node-RED seguirà sent una eina clau en el desenvolupament d'arquitectures IoT modernes. 

#### **_3.2.4.1 Un flow de Node-Red_** 

Un flux de Node-RED és una seqüència de nodes interconnectats que defineixen el processament de dades des de la seva recepció fins a la seva transformació i enviament a altres sistemes. 

Cada flux es compon de diferents tipus de nodes, com nodes d’entrada, que reben dades de sensors o APIs externes; nodes de processament, que realitzen càlculs, filtratges o 

46

<!-- pàgina 54 -->

Disseny de la plataforma 


transformacions; i nodes de sortida, que envien la informació processada a bases de dades, panells de visualització o dispositius actuadors. 

Gràcies a la seva interfície intuïtiva i la compatibilitat amb protocols com MQTT, HTTP, Modbus i LoRaWAN, Node-RED és àmpliament utilitzat per a la gestió de sistemes IoT, la supervisió remota i la implementació de solucions d’automatització eficients. La flexibilitat dels fluxos permet la creació de sistemes escalables i personalitzables segons les necessitats específiques de cada projecte. 


**Il·lustració 25:** Exemple flow de Node-RED 

Aquest exemple és un flow d’una estació meteorlògica SenseCAP S2120 que recull les dades d’un servidor de Chirpstack, les tracta i les envia en el format corresponent a bases de dades, com podrien ser MySQL o Prometheus. En el nostre cas s’envien a aquestes dues bases de dades i Grafana agafa les dades de Prometheus per poder-les graficar d’una forma visible. 

47

<!-- pàgina 55 -->

Disseny de la plataforma 


#### **_3.2.5 Grafana_** 


**Il·lustració 26:** Grafana 

Grafana és una eina de codi obert per a la visualització, monitorització i anàlisi de dades en temps real. Aquesta plataforma permet la creació de panells interactius i personalitzables per representar informació provinent de diverses fonts de dades, com bases de dades SQL i NoSQL, sistemes IoT, serveis en el núvol i eines de monitorització industrial. 

Grafana és àmpliament utilitzat en sectors com l’administració de sistemes, l’anàlisi de dades, la supervisió d’infraestructures, IoT i DevOps, permetent als usuaris detectar tendències, generar alertes i prendre decisions basades en dades precises i accessibles. 

1. Característiques principals de Grafana: 

   - ➢ Compatible amb múltiples fonts de dades:  Suporta bases de dades com InfluxDB, MySQL, PostgreSQL, Prometheus, Elasticsearch, entre d’altres. 

   - ➢ Visualització avançada: Ofereix gràfics dinàmics, indicadors, mapes de calor i taules per a una representació eficient de la informació. 

   - ➢ Alertes i notificacions: Permet la configuració d’alertes per supervisar paràmetres crítics i enviar notificacions a plataformes com Slack, Telegram o correu electrònic. 

   - ➢ Panells personalitzables: Els usuaris poden crear quadres de comandament adaptats a les seves necessitats. 

   - ➢ Autenticació i seguretat: Suporta autenticació d’usuaris i integració amb sistemes d’accés com LDAP o OAuth. 

   - ➢ Extensibilitat: Disposa d’una àmplia comunitat que desenvolupa plugins per afegir funcionalitats addicionals. 

2. Aplicacions de Grafana: 

Grafana s’utilitza en una gran varietat d’àmbits per millorar la gestió i anàlisi de dades: 

- ➢ Monitorització de servidors i xarxes: Supervisió de recursos com CPU, RAM, ús de disc i tràfic de xarxa en temps real. 

- ➢ Internet de les coses (IoT): Visualització de dades provinents de sensors i dispositius connectats en temps real. 

48

<!-- pàgina 56 -->

Disseny de la plataforma 


- ➢ Monitoratge de sistemes industrials: Control de paràmetres de maquinària i processos en fàbriques. 

- ➢ Supervisió de serveis web i aplicacions: Anàlisi del rendiment de bases de dades, servidors i microserveis. 

- ➢ Anàlisi de dades financeres: Creació de gràfics per al seguiment d’indicadors econòmics i rendiments de mercat. 

Grafana és una eina potent i flexible per a la visualització i anàlisi de dades en temps real, essencial per a monitoritzar sistemes, millorar processos i prendre decisions basades en dades. La seva compatibilitat amb múltiples fonts de dades, la seva interfície intuïtiva i la seva capacitat d’expansió el converteixen en una solució ideal per a empreses, administradors de sistemes i professionals de l’analítica de dades. 

#### **_3.2.5.1 Visualització de gràfics a Grafana_** 

Aquesta plataforma és àmpliament utilitzada per monitoritzar sistemes IoT, servidors, aplicacions i bases de dades, gràcies a la seva compatibilitat amb múltiples fonts de dades. 

#### **Característiques principals de la visualització de gràfics a Grafana** 

Diversitat de tipus de gràfics: 

- ➢ Gràfics de línies i àrees: Ideals per representar dades temporals com monitorització de sensors o ús de recursos. 

- ➢ Gràfics de barres: Permeten comparar diferents conjunts de dades de manera clara. 

- ➢ Taules: Visualització estructurada de dades numèriques i text. 

- ➢ Indicadors: Representació de valors únics amb colors personalitzats segons llindars. 

- ➢ Mapes de calor: Mostren la distribució i intensitat de valors en una escala de colors. 

- ➢ Geolocalització: Integració amb mapes per visualitzar dades geogràfiques. 

Personalització avançada: 

- ➢ Configuració d’eixos i escales: Ajust de l’escala lineal o logarítmica, configuració de mínims i màxims. 

- ➢ Colors i estils personalitzables: Opció d’adaptar colors segons valors per facilitar la interpretació de dades. 

- ➢ Annotations i marques temporals: Possibilitat d’afegir esdeveniments específics directament als gràfics. 

Fonts de dades compatibles: 

- ➢ Bases de dades SQL i NoSQL (InfluxDB, MySQL, PostgreSQL, MongoDB...) 

49

<!-- pàgina 57 -->

Disseny de la plataforma 


- ➢ Sistemes de monitorització (Prometheus, Zabbix, OpenTSDB...) 

- ➢ Plataformes IoT i núvol (AWS, Azure, The Things Network, ChirpStack...) 

- ➢ Fitxers CSV i APIs REST per a la integració amb dades externes. 

Interactivitat i exploració de dades: 

- ➢ Zoom i selecció de rang temporal: Possibilitat d’ampliar períodes concrets per a una anàlisi més detallada. 

- ➢ Filtres dinàmics: Ús de variables per seleccionar categories de dades sense necessitat de modificar el panell. 

- ➢ Dades en temps real: Actualització automàtica dels gràfics amb intervals configurables. 

Integració amb alertes i notificacions: 

- ➢ Definició d’alertes basades en condicions: Configuració de llindars per generar alertes quan es superen valors preestablerts. 

- ➢ Notificacions automàtiques: Enviament d’alertes a serveis com Slack, Telegram, correu electrònic o sistemes de missatgeria. 

Ara es mostren dos exemples de diferents gràfiques: 

- ➢ Exemple d’una gràfica de barres: 


**Il·lustració 27:** Exemple d’un gràfic de barres 

Aquesta gràfica mostra les dades de temperatura i humitat recollides per un sensor Milesight EM-300 SLD 868M. 

50

<!-- pàgina 58 -->

Disseny de la plataforma 


➢ Exemple d’una gràfica de línies: 


**Il·lustració 28:** Exemple d’un gràfic de línies 

Aquesta gràfica mostra la direcció del vent, que és una de les múltiples variables que recull l’estació meteorològica SenseCAP S2120. 

#### **_3.2.6 Agrokora_** 


**Il·lustració 29:** Agrokora 

Agrokora és una _start-up_ catalana que ofereix una plataforma de monitoratge i visualització de dades ambientals i agrícoles basada en tecnologies IoT. Està especialment enfocada a l'àmbit rural i agrícola, facilitant la digitalització de processos en explotacions agrícoles, espais naturals i entorns municipals. 

A través del seu sistema, Agrokora permet rebre dades en temps real des de sensors desplegats al territori mitjançant protocols com MQTT, oferint una interfície web intuïtiva on es poden consultar, analitzar i visualitzar gràficament aquestes dades. La plataforma admet una gran varietat de formats de dades i disposa de funcionalitats per crear alertes, informes i taulers personalitzats adaptats a les necessitats de cada client. 

La col·laboració amb empreses com Associació d’Usuaris SomInternet i la compatibilitat amb xarxes com LoRaWAN fan que Agrokora sigui una eina útil per a la gestió intel·ligent de recursos, especialment en municipis, centres educatius i entitats locals que busquen aprofitar la tecnologia per millorar la seva eficiència i sostenibilitat. 

Aquesta col·laboració permet a SomInternet oferir dades dels sensors de la seva propietat a tercers, demostrant així la capacitat d’escalabilitat i el potencial de la seva infraestructura. Al mateix temps, Agrokora pot iniciar el tractament de dades reals sense necessitat d’adquirir sensors propis ni desplegar una xarxa LoRaWAN pròpia, fet que redueix significativament els costos inicials i accelera el desenvolupament i validació de la seva plataforma. Aquesta sinergia beneficia ambdues parts i afavoreix la consolidació de solucions IoT en entorns reals. 

51

<!-- pàgina 59 -->

Disseny de la plataforma 


#### **_3.2.7 Base de dades MySQL_** 


##### **Il·lustració 30:** MySQL 

La base de dades MySQL s'ha implementat com un dels components clau del sistema per a l’emmagatzematge estructurat de totes les dades generades pels sensors desplegats en el projecte. Aquesta base de dades relacional permet gestionar de manera eficient grans volums d’informació, mantenint la coherència, seguretat i disponibilitat de les dades a llarg termini. 

A través de MySQL, s’emmagatzemen totes les lectures obtingudes pels sensors LoRaWAN, com ara temperatura, humitat, pressió atmosfèrica, intensitat lumínica, pluja acumulada, velocitat i direcció del vent, entre d'altres. Cada registre inclou un segell temporal (timestamp) que permet fer un seguiment cronològic de les condicions ambientals monitoritzades. 

L’ús de MySQL ofereix diversos avantatges: 

- ➢ Accés ràpid a les dades històriques per fer consultes i anàlisis posteriors. 

- ➢ Integració amb altres eines de visualització o tractament de dades, com ara NodeRED o scripts Python. 

- ➢ Possibilitat d’exportar les dades per a informes, estudis o aplicacions educatives. 

- ➢ Control i traçabilitat de totes les dades generades per cada sensor, assegurant una supervisió contínua i fiable del sistema. 

Aquesta base de dades també serveix com a suport per a validacions o comparatives amb altres plataformes com Grafana o Agrokora, i garanteix la persistència de la informació fins i tot en cas d'interrupció d'altres serveis. En resum, MySQL actua com el nucli central per a la gestió de la informació recollida al projecte, oferint robustesa i versatilitat en el seu ús. 

#### **3.3 Cobertura de xarxa LoRaWAN, ús de gateways i paràmetres de qualitat del senyal** 

Per tal de garantir una comunicació eficaç entre els sensors IoT i el servidor de xarxa dins d’una arquitectura LoRaWAN, és fonamental disposar d’una infraestructura adequada basada en gateways i antenes LoRaWAN. Els gateways actuen com a pont entre els 

52

<!-- pàgina 60 -->

Disseny de la plataforma 


dispositius finals i la xarxa, rebent els paquets de dades dels sensors i reenviant-los cap al servidor mitjançant connexions IP. 

Un sol gateway pot ser suficient en escenaris amb bona cobertura, però la seva ubicació i la qualitat del senyal poden limitar l’abast efectiu. Per això, cal avaluar la qualitat de la recepció per determinar si es requereixen gateways addicionals. Aquesta anàlisi es basa en paràmetres de senyal com el RSSI (Received Signal Strength Indicator) i la relació senyal-soroll (SNR, Signal-to-Noise Ratio). 

- ➢ **RSSI:** mesura la potència del senyal rebut i s’expressa en decibels (dBm). Com més proper a 0, millor és la qualitat de la recepció. Per exemple, un RSSI de -60 dBm és millor que un de -100 dBm. Els valors de RSSI superiors a -90 dBm es consideren bons, mentre que entre **-90 dBm i -110 dBm** indiquen una qualitat acceptable. Valors inferiors a -110 dBm poden provocar pèrdues en la comunicació o recepció intermitent. 

- ➢ **SNR** indica la diferència entre la potència del senyal útil i el soroll de fons. S’expressa en decibels (dB), i **valors positius (entre +5 dB i +10 dB o superiors)** representen una bona qualitat de senyal. Valors **entre 0 dB i -5 dB** són acceptables, però poden començar a afectar la fiabilitat de la comunicació. Un SNR inferior a -5 dB es considera baix i pot comportar errors de transmissió o pèrdues de dades. 


**Il·lustració 31:** Exemples de RSSI i SNR 

En aquesta imatge veiem un exemple sobre el RSSI i SNR d’una dada d’un sensor enviada a través d’un gateway a un servidor de TTN. 

Quan aquests valors no són suficients per garantir una recepció fiable, és necessari instal·lar gateways addicionals més propers als sensors o en ubicacions estratègiques. Així mateix, l’ús d’antennes LoRaWAN adequades (amb el guany i la direccionalitat apropiades) pot millorar significativament la qualitat del senyal. 

Les antenes omnidireccionals són habituals en entorns urbans o quan es vol cobrir una àrea ampla, mentre que les antenes direccionals poden utilitzar-se per reforçar el senyal cap a zones específiques o de difícil accés. L’elecció d’una antena amb un guany adequat (per exemple, entre 3 dBi i 9 dBi) pot incrementar el rang efectiu de comunicació del sistema. 

En conclusió, la cobertura d’una xarxa LoRaWAN depèn de la correcta disposició dels gateways i del tipus d’antena emprat, així com de l’anàlisi contínua de paràmetres com el RSSI i la relació senyal-soroll per assegurar una transmissió de dades robusta i fiabl 

53

<!-- pàgina 61 -->

Implementació real de la tecnologia LoRaWAN 


### **4. Implementació real de la tecnologia LoRaWAN** 

Un cop establert el flux de dades des dels sensors fins a la seva transformació en un format òptim per al seu ús, és moment d’explorar-ne la utilitat pràctica i identificar col·lectius o institucions que podrien beneficiar-se de la infraestructura desplegada. La xarxa LoRaWAN creada en aquest projecte es presenta com una eina potent per al monitoratge ambiental i educatiu, amb aplicacions directes en diferents àmbits del territori. 

Aquest treball presenta dos casos d’ús concrets: 

- ➢ **Monitoratge meteorològic amb finalitats educatives** : Instal·lació d’estacions meteorològiques a diversos centres educatius dels municipis de **Móra d’Ebre** i **Móra la Nova** , amb l’objectiu de proporcionar dades ambientals en temps real com a recurs didàctic. Aquesta iniciativa permet apropar l’alumnat a la realitat del canvi climàtic i fomentar l’interès per l’anàlisi i interpretació de dades ambientals. 

- ➢ **Detecció de refugis climàtics a Botarell** : Desplegament de sensors ambientals en diferents punts del municipi de **Botarell** per monitorar les condicions de temperatura i humitat. L’objectiu és identificar espais que puguin actuar com a refugis climàtics durant episodis de calor extrema. A partir de les dades recollides, es podran impulsar actuacions per adequar i fer més accessibles aquests espais a la població en moments crítics. 

Aquests dos escenaris evidencien el potencial de la tecnologia LoRaWAN en entorns reals i la seva aplicació tant en l’àmbit de l’educació com en la gestió i planificació urbana orientada al benestar ciutadà. 

#### **4.1 Monitoratge meteorològic amb finalitats educatives** 

El monitoratge meteorològic amb finalitats educatives permet apropar l’alumnat al coneixement del medi ambient mitjançant dades reals recollides en temps real. A través de la instal·lació d’estacions meteorològiques als centres educatius, es fomenta l’aprenentatge pràctic sobre fenòmens climàtics, el tractament de dades i la conscienciació sobre el canvi climàtic, tot integrant la tecnologia en el context escolar de manera transversal i participativa. 

#### **_4.1.1 Context_** 

En un entorn educatiu cada cop més orientat a l’aprenentatge pràctic i interdisciplinari, el monitoratge de dades meteorològiques en temps real ofereix una oportunitat única per apropar l’alumnat a la ciència i a la tecnologia mitjançant l’observació directa del seu entorn. En el marc d’aquest projecte, s’han instal·lat estacions meteorològiques als centres educatius Lluís Viñas i 3 d’Abril dels municipis de **Móra d’Ebre** i **Móra la Nova** , amb l’objectiu de proporcionar dades ambientals actualitzades com a recurs didàctic. 

Aquesta iniciativa permet treballar competències relacionades amb el medi ambient, la interpretació de dades, les matemàtiques i la digitalització, tot fomentant la consciència 

54

<!-- pàgina 62 -->

Implementació real de la tecnologia LoRaWAN 


climàtica des de l’aula. Així, es contribueix a una educació més contextualitzada, activa i connectada amb els reptes reals del territori. 

#### **_4.1.2 Definició del repte a solucionar_** 

El repte principal identificat en aquest projecte és poder proporcionar dades meteorològiques precises, en temps real i de forma accessible als centres educatius participants, els quals han mostrat un gran interès en el tractament i l’anàlisi de dades ambientals generades des del propi entorn. La manca de recursos propis per a la captació i visualització d’aquest tipus d’informació havia limitat fins ara la seva integració en activitats pedagògiques. Amb aquest projecte, es busca donar resposta a aquesta necessitat, facilitant la connexió tecnològica i el suport necessari per incorporar aquestes dades com a eina educativa habitual dins l’aula. 

#### **_4.1.3 Agents implicats_** 

En el desenvolupament d’aquest projecte a la comarca de la Ribera d’Ebre, i en concret als municipis de **Móra d’Ebre** i **Móra la Nova** , hi han participat diversos agents locals que, en tot moment, han mostrat una actitud col·laborativa i una clara predisposició a impulsar iniciatives tecnològiques i formatives al territori. 

Un dels organismes clau ha estat el **Consell Comarcal de la Ribera d’Ebre** , que va donar el seu suport institucional al projecte amb la voluntat de fomentar l’adopció de tecnologies innovadores a la comarca. Entre altres accions, va facilitar la instal·lació d’un gateway i la seva antena associada a les instal·lacions del CoEbreLAB, un espai de propietat comarcal dedicat a la innovació social i tecnològica. 

També destaca la implicació de **l’AUBE** (Associació d’Amics de la UNESCO de la Biosfera de l’Ebre), una entitat sense ànim de lucre amb seu a Móra la Nova, que treballa per la conservació i la recuperació del patrimoni natural i dels espais naturals del territori. En conèixer el projecte, l’AUBE va mostrar un gran interès en promoure la instal·lació d’estacions meteorològiques als centres educatius, ja que aquesta iniciativa encaixa plenament amb els seus objectius: fomentar l’educació ambiental, la consciència climàtica i l’ús de la tecnologia com a eina pedagògica. 

Amb el suport d’aquesta entitat, es va concretar la instal·lació de les estacions meteorològiques als centres educatius Lluís Viñas i 3 d’Abril, iniciant així la recollida de dades climàtiques i oferint a l’alumnat una oportunitat d’aprenentatge pràctic i contextualitzat sobre el canvi climàtic i les tecnologies IoT. 

#### **_4.1.4 Anàlisi de requeriments_** 

Ara que es coneixen els requeriments d’aquest projecte als centres Lluís Viñas i 3 d’Abril, és moment de definir quins elements són necessaris per poder abastir aquests centres amb dades ambientals. Per tal d’aconseguir-ho, s’ha de fer arribar cobertura LoRaWAN a aquestes ubicacions. 

55

<!-- pàgina 63 -->

Implementació real de la tecnologia LoRaWAN 


Amb l’objectiu de proporcionar cobertura LoRaWAN als municipis de **Móra d’Ebre** i **Móra la Nova** , i fer possible la recepció de dades dels sensors a través dels servidors The Things Network i/o ChirpStack, s’ha dut a terme la instal·lació d’un gateway a les instal·lacions de COEbreLAB, situat estratègicament a les afores dels dos municipis. 

El **COEbreLAB** és el **Laboratori d’Innovació Social públic de la Ribera d’Ebre** , ubicat a les coordenades **41°04'23"N 0°40'08"E** . Aquesta infraestructura actua com a plataforma per a la col·laboració entre els diferents agents socioeconòmics del territori – ciutadania, emprenedoria i administració – amb la finalitat d’identificar reptes i testar solucions innovadores que millorin el territori. 

COEbreLAB aspira a esdevenir una eina pública de referència que inspiri, motivi i faciliti la cerca de noves formes de fer política pública, involucrant activament la ciutadania, el teixit empresarial, els centres de coneixement i l’administració local. 

La instal·lació del gateway ha estat possible gràcies a la col·laboració entre l’empresa **Associació d’Usuaris SomInternet** i l’administració pública de la **Ribera d’Ebre** , que han facilitat l’accés i la infraestructura necessària per desplegar els dispositius de la xarxa LoRaWAN en aquesta ubicació estratègica. 


##### **Il·lustració 32:** Ubicació gateway CoEbreLAB 

A banda de la instal·lació inicial del gateway al COEbreLAB, que ja permet desplegar cobertura LoRaWAN a pràcticament tot el territori dels municipis de Móra d’Ebre i Móra la Nova, s’ha valorat la necessitat d’ampliar la infraestructura per garantir una cobertura més robusta i fiable en totes les ubicacions. Tot i que el gateway existent ofereix una cobertura 

56

<!-- pàgina 64 -->

Implementació real de la tecnologia LoRaWAN 


global acceptable, la qualitat del senyal varia en funció del punt concret dins del municipi, fet que pot afectar la recepció òptima de dades. 

Amb l’objectiu de millorar aquesta situació, es va plantejar la instal·lació d’un segon gateway i la seva corresponent antena en una ubicació més cèntrica, que assegurés una millor qualitat de senyal, especialment en punts més desafavorits. La primera opció considerada va ser el Consell Comarcal de la Ribera d’Ebre, però aquesta proposta va quedar descartada a causa de la complexitat dels tràmits burocràtics necessaris, que escapen a l’àmbit d’actuació directe tant del projecte com de l’empresa col·laboradora. 

Davant d’aquesta dificultat, es va considerar una segona opció: instal·lar el nou gateway directament al centre educatiu 3 d’Abril, una ubicació estratègica que milloraria substancialment la cobertura en aquest punt específic. Tot i això, per qüestions logístiques i de calendari, aquesta instal·lació no ha pogut ser completada en temps del projecte. 

Malgrat aquestes limitacions, el projecte s’ha pogut desenvolupar amb èxit mitjançant l’ús d’un únic gateway, que ha cobert adequadament les necessitats de comunicació de les dues estacions meteorològiques. No obstant això, es preveu dur a terme la instal·lació del segon gateway en fases posteriors, amb l’objectiu de consolidar la xarxa i assegurar-ne la fiabilitat a llarg termini. 

#### **_4.1.5 Selecció de sensors per cumplir els requeriments_** 

Per tal de donar resposta als requeriments definits en aquest projecte i proporcionar dades ambientals fiables als centres educatius, s’ha optat per la instal·lació de l’estació meteorològica **SenseCAP S2120** , un dispositiu IoT multifuncional dissenyat específicament per al monitoratge ambiental en entorns exteriors. 

Aquesta estació integra diversos sensors capaços de mesurar paràmetres meteorològics com la temperatura, la humitat relativa, la pressió atmosfèrica, la intensitat i direcció del vent, la radiació UV i la pluja acumulada. El dispositiu es comunica mitjançant la tecnologia LoRaWAN, la qual cosa permet la transmissió de dades a llarg abast amb un consum energètic mínim, fet que la fa ideal per a instal·lacions en espais oberts i sense connexió elèctrica contínua. 

La fiabilitat, la facilitat d’integració amb plataformes com The Things Network o ChirpStack i la seva resistència a condicions ambientals adverses han estat factors clau per a la seva selecció en aquest projecte. 

S’ha col·locat una estació meteorològica SenseCAP S2120 a cada un dels centres i així els alumnes poden treballar amb les dades del seu propi centre. 

57

<!-- pàgina 65 -->

Implementació real de la tecnologia LoRaWAN 


- ➢ **Escola Lluís Viñas** de Móra d’Ebre: 


**Il·lustració 33:** Ubicació Lluís Viñas 


**Il·lustració 34:** Estació a Lluís Viñas 

Aquesta imatge mostra l’estació meteorològica a la teulada del centre Lluís Viñas de Móra d’Ebre. 

58

<!-- pàgina 66 -->

Implementació real de la tecnologia LoRaWAN 


- ➢ **Institut Escola 3 d’Abril** de Móra la Nova: 


**Il·lustració 35:** Ubicació 3 d’Abril 


**Il·lustració 36:** Estació 3 d’Abril 

Aquesta imatge mostra l’estació meteorològica a la teulada del centre 3 d’Abril de Móra la Nova. 

59

<!-- pàgina 67 -->

Implementació real de la tecnologia LoRaWAN 


#### **_4.1.6 Integració amb la xarxa IoT_** 

Les dues estacions meteorològiques instal·lades estan configurades per transmetre dades cap al servidor ChirpStack, des d’on es distribueixen mitjançant el protocol MQTT cap a la plataforma Node-RED. Aquesta plataforma s’encarrega de processar les dades i distribuirles cap a dues bases de dades: Prometheus i MySQL. 

Addicionalment, les dades també s’envien a la start-up Agrokora, una iniciativa que col·labora estretament amb l’empresa SomInternet per fomentar l’aplicació de tecnologies IoT en entorns rurals. Un cop emmagatzemades, les dades disponibles a Prometheus es visualitzen de forma dinàmica i personalitzada a través de la plataforma Grafana, la qual permet crear panells de visualització a mida segons les necessitats educatives o analítiques dels usuaris. 

En aquesta imatge es pot observar la interfície de gestió d'aplicacions de **ChirpStack** , la plataforma que s'utilitza per rebre i gestionar les dades enviades pels dispositius LoRaWAN. ChirpStack permet crear aplicacions que agrupen dispositius i defineixen com es processen i on es dirigeixen les dades rebudes. 

En el cas d’aquest projecte, es poden identificar dues aplicacions rellevants vinculades als centres educatius participants: 

- ➢ **LluísViñas** , corresponent a l’estació meteorològica instal·lada a l’Institut Lluís Viñas de Móra d’Ebre. 

- ➢ **3 d’Abril** , associada a l’estació meteorològica del centre educatiu 3 d’Abril de Móra la Nova. 

Aquestes aplicacions són les responsables de gestionar els dispositius de cada centre i d’encaminar les dades cap als serveis posteriors mitjançant el protocol MQTT, facilitant així la seva integració amb Node-RED i altres eines de visualització o emmagatzematge. 


**Il·lustració 37:** Aplicacions a Chirpstack 

60

<!-- pàgina 68 -->

Implementació real de la tecnologia LoRaWAN 


En aquesta imatge es representen les dades de qualitat de senyal de l’aplicació Lluís Viñas, mesurades mitjançant els indicadors **RSSI** (Received Signal Strength Indicator) i **SNR** (Signal-to-Noise Ratio). Aquestes dues mètriques són essencials per avaluar l’estabilitat i la fiabilitat de la comunicació LoRaWAN entre el dispositiu i el gateway. A més, una millor qualitat de senyal permet que el dispositiu transmeti amb menys potència, fet que comporta un menor consum energètic, allarga la vida útil de la bateria i, indirectament, contribueix a reduir la generació de residus electrònics, afavorint així la sostenibilitat del sistema. 

El canvi brusc que experimenten els valors de RSSI i SNR en la gràfica es deu a una modificació en la connectivitat del dispositiu. Inicialment, el sensor estava vinculat a un **gateway situat a l’interior d’un entorn domèstic** , la qual cosa proporcionava una connexió excel·lent i molt estable, reflectida en valors elevats i constants. Posteriorment, el dispositiu va ser associat a un altre gateway amb condicions menys favorables de cobertura, fet que es tradueix en una caiguda notable d’ambdós indicadors a partir d’aquella data. Aquest comportament evidencia la influència directa de la ubicació i entorn físic del gateway en la qualitat de la comunicació LoRaWAN. 

A més, segons les dades obtingudes, el dispositiu opera amb un Spreading Factor (SF) de 7, considerat òptim en condicions de bona cobertura. Tot i això, observant els valors de RSSI i SNR en determinades ubicacions, s’ha constatat que encara hi ha marge de millora emprant un SF superior (com SF8 o SF9), el qual permetria millorar la fiabilitat de la comunicació en entorns més adversos, a canvi d’un lleuger increment del consum energètic. 


##### **Il·lustració 38:** Nivell RSSI i SNR 

En la següent imatge es mostra el flux de treball implementat a la plataforma Node-RED, així com el missatge final que es genera abans d'enviar les dades cap a les bases de dades o al servei extern Agrokora. Aquest missatge conté els valors recollits per l’estació meteorològica, com la temperatura, la humitat, la intensitat de llum o la pluja acumulada, estructurats en format JSON. 

61

<!-- pàgina 69 -->

Implementació real de la tecnologia LoRaWAN 


Aquest pas és clau dins del sistema, ja que assegura que les dades es transmetin correctament cap als diferents sistemes de visualització o emmagatzematge, garantint la seva disponibilitat per a consultes posteriors o visualitzacions en temps real. 


**Il·lustració 39:** Flow de l’estació Lluís Viñas a Node-Red 

L’última fase del procés consisteix en la distribució i visualització de les dades recollides per les dues estacions meteorològiques. Aquestes dades es transmeten simultàniament a **Grafana** , a la base de dades **MySQL** , i a la **start-up Agrokora** per al seu tractament i anàlisi. 

En les imatges següents es poden observar les gràfiques generades a Grafana, corresponents a les estacions meteorològiques instal·lades als **centres educatius Lluís Viñas (Móra d’Ebre)** i **3 d’Abril (Móra la Nova)** . Aquestes visualitzacions permeten monitoritzar en temps real les condicions ambientals i ofereixen una eina didàctica valuosa per a l’alumnat i el personal docent d’aquests centres. 


**Il·lustració 40:** Gràfica de temperatura de 3 d’Abril 

62

<!-- pàgina 70 -->

Implementació real de la tecnologia LoRaWAN 


Aquesta imatge mostra l’evolució de la temperatura durant les darreres 24 hores, és un exemple d’una variable que produeix un gràfic fàcilment comprensible. 


**Il·lustració 41:** Gràfica complerta de l’estació 3 d’Abril 

En aquesta imatge es mostren totes les variables recollides per l’estació meteorològica durant les darreres 24 hores. Tanmateix, la variable d’intensitat lluminosa destaca clarament per sobre de la resta a causa dels seus valors absoluts elevats, fet que fa que la resta de variables apareguin visualment gairebé insignificants a la part inferior de la gràfica. No obstant això, aquestes es poden analitzar de manera individual seleccionant cada una a la llegenda lateral. 

En la imatge següent s’observa com les dades recollides per les estacions meteorològiques SenseCAP S2120 són rebudes i processades per la plataforma d’Agrokora. A partir d’aquestes dades, es generen gràfiques dinàmiques que permeten analitzar l’evolució de variables com la temperatura, la humitat, la pluja acumulada o la velocitat del vent. 

Aquest sistema de visualització proporciona una eina clara i intuïtiva per al seguiment en temps real i l’anàlisi històrica de les condicions climàtiques, facilitant la presa de decisions informades tant a nivell tècnic com estratègic. A més, reforça el valor del projecte com a prova pilot de transferència de dades IoT a plataformes externes. 


**Il·lustració 42:** Gràfica d’humitat a Agrokora 

Aquesta imatge mostra un gràfic d’Agrokora sobre l’evolució de la humitat en les darreres hores recollida per una de les estacions meteorològiques. 

63

<!-- pàgina 71 -->

Implementació real de la tecnologia LoRaWAN 


Per concloure aquest apartat, es presenta una imatge que mostra un fragment de la taula corresponent a una de les estacions meteorològiques SenseCAP S2120, on es poden observar les dades ambientals emmagatzemades a la base de dades MySQL. Aquesta estructura de registre permet conservar l’històric de mesures com la temperatura, humitat, pressió atmosfèrica, velocitat i direcció del vent, intensitat lumínica i altres paràmetres rellevants, facilitant així el seu anàlisi posterior i garantint la traçabilitat de les dades. 


**Il·lustració 43:** Dades d’una estació a MySQL 

#### **_4.1.7 Resultats i detalls signficatius_** 

Gràcies a la instal·lació d’un gateway al COEbreLAB, ha estat possible desplegar una xarxa LoRaWAN que cobreix els municipis de Móra d’Ebre i Móra la Nova. Tot i així, la distància considerable entre el COEbreLAB i alguns punts del projecte, especialment el centre educatiu 3 d’Abril de Móra la Nova, ocasiona que en determinats moments la cobertura no sigui òptima. Aquesta limitació pot provocar que les dades no es transmetin exactament cada 15 minuts, tal com està configurat, generant buits puntuals en la disponibilitat de les dades recollides. 

Per tal de solucionar aquesta situació i garantir una cobertura LoRaWAN més robusta, s’ha plantejat la instal·lació d’un nou gateway en una ubicació estratègica. Les dues opcions proposades són: el Consell Comarcal de la Ribera d’Ebre, ubicat al mateix municipi de Móra d’Ebre, o el propi centre 3 d’Abril. Amb qualsevol d’aquestes alternatives es milloraria significativament la qualitat de la connexió, assegurant una transmissió constant i fiable de les dades de l’estació meteorològica corresponent. 

Tanmateix, a causa de limitacions burocràtiques que escapen a l’abast d’aquest projecte, en el moment de la redacció i entrega del treball no ha estat possible executar la instal·lació d’aquest nou dispositiu. Per aquest motiu, les dades analitzades en aquest estudi corresponen a les transmissions rebudes a través del gateway actual situat al COEbreLAB. Cal destacar, però, que tot i aquestes limitacions, les dades arriben amb una regularitat raonable i intervals temporals que, tot i no ser perfectes, resulten suficients per a les finalitats educatives previstes pels centres participants. 

64

<!-- pàgina 72 -->

Implementació real de la tecnologia LoRaWAN 


En les properes imatges es mostren els nivells de qualitat de senyal rebut per cada estació meteorològica: 

- ➢ Lluís Viñas: 


**Il·lustració 44:** Nivell de senyal a Lluís Viñas 

En apartats anteriors d’aquest treball s’han descrit els valors recomanats per als paràmetres RSSI i SNR per garantir una comunicació òptima dins d’una xarxa LoRaWAN. En aquest cas concret de l’estació meteorològica Lluís Viñas, s’observa un valor de RSSI de -109 dBm, que es troba dins el llindar acceptable, tot i que proper al límit inferior recomanat. Pel que fa a l’SNR, amb un valor de -0.75 dB, es manté dins d’un rang funcional adequat per assegurar una comunicació estable. Per tant, es pot concloure que aquesta estació rep el senyal amb una qualitat suficient per al correcte funcionament del sistema de transmissió de dades. 

- ➢ 3 d’Abril: 


**Il·lustració 45:** Nivell de senyal a 3 d’Abril 

En aquest cas, corresponent a l’estació meteorològica instal·lada al centre educatiu 3 d’Abril de Móra la Nova, s’observa un RSSI de -112 dBm i un SNR de -15.5 dB. Aquests valors es troben fora dels marges considerats òptims per a una comunicació estable en xarxes LoRaWAN. Concretament, el RSSI es troba per sota del llindar recomanat, mentre que el valor d’SNR és notablement negatiu, indicant una qualitat de senyal molt degradada. 

Aquesta situació justifica les interrupcions puntuals en la recepció de dades, ja que el senyal que arriba al gateway des d’aquesta estació és massa feble o massa interferit per garantir una transmissió regular cada 15 minuts, tal com està configurada. Aquestes limitacions evidencien la necessitat de reforçar la cobertura al centre amb la instal·lació d’un nou gateway més proper o amb una millor orientació d’antena, especialment tenint en compte la distància entre el centre i el gateway principal ubicat al COEbreLAB. 

65

<!-- pàgina 73 -->

Implementació real de la tecnologia LoRaWAN 


#### **4.2 Refugis climàtics** 

En el context actual de canvi climàtic, caracteritzat per l'augment de la recurrència de fenòmens meteorològics extrems, esdevé cada cop més necessari identificar i adaptar espais que puguin actuar com a **refugis climàtics** . Aquests espais ofereixen protecció a la població davant de temperatures extremes, tant de calor com de fred. 

Mitjançant l'ús de la tecnologia i la monitorització de paràmetres ambientals, es poden identificar quins espais compleixen les condicions adients per ser considerats refugis climàtics, o detectar les millores necessàries per a la seva adaptació. Aquesta iniciativa pretén contribuir a la resiliència climàtica dels municipis i millorar la qualitat de vida de la ciutadania. 

#### **_4.2.1 Context_** 

La creixent importància de disposar de dades ambientals precises en tots els àmbits ha impulsat el desenvolupament d'aquest projecte, enfocat a la recerca de refugis climàtics al municipi de **Botarell** , situat a la comarca del Baix Camp. 

Aquest projecte permetrà que l'Ajuntament de Botarell disposi de dades climàtiques reals i actualitzades de diferents espais municipals, facilitant la presa de decisions informades per a l'adaptació i millora d'aquests espais en situacions d'emergència climàtica. 

#### **_4.2.2 Definició del repte a solucionar_** 

El repte principal d'aquest projecte és dotar el municipi de Botarell d'una infraestructura de monitoratge climàtic basada en la tecnologia LoRaWAN, que permeti la recollida de dades en temps real de diferents zones municipals. 

Amb aquestes dades, es pretén identificar espais que ja reuneixen les condicions per ser considerats refugis climàtics i detectar aquells que podrien ser adaptats mitjançant actuacions concretes. L'objectiu final és garantir que els habitants de Botarell disposin d'espais segurs i confortables per afrontar situacions de condicions climàtiques extremes, millorant la resiliència del municipi davant dels reptes ambientals futurs. 

#### **_4.2.3 Agents implicats_** 

L’empresa SomInternet te l’intenció de proporcionar xarxa LoRaWAN a municipis de les comarques de Tarragona i Terres de l’Ebre per poder donar un servei amb aquesta tecnologia als municipis petits que estiguin interessats. 

Després de reunir-se amb l’Ajuntament de Botarell es va concloure en buscar propostes sensorials que fossin d’interés per l’òrgan municipal i que pogués ser beneficiosa per la població, ja que la proposta inicial de SomInternet va ser rebuda amb interés per l’Ajuntament. 

66

<!-- pàgina 74 -->

Implementació real de la tecnologia LoRaWAN 


Finalment, la proposta de l’Ajuntament va ser la recerca de refugis climàtics al municipi i identificar les zones que ho són i les que potencialment ho poden esdevenir, les zones on instal·lar aquests sensors les indica el municipi. Des de l’empresa, s’acceptà la proposta i s’han analitzat les necessitats per dur a terme aquest projecte. 

#### **_4.2.4 Anàlisi de requeriments_** 

Un cop es coneixen els requeriments municipals, que bàsicament son abastir el municipi de cobertura LoRa i, després, col·locar els sensors en els punts estratègics que ens marca el municipi, ja es pot determinar els gateways i antenes a col·locar i el nombre de sensors a instal·lar. 

Per tal de proporcionar cobertura LoRaWAN al municipi de Botarell, s’ha dut a terme la instal·lació d’un gateway, el qual s’ha connectat a un dispositiu amb targeta SIM que actua com a router per oferir-li connexió a Internet. Per millorar l’abast del senyal LoRa a les zones properes del municipi, també s’ha incorporat una antena de llarg abast. Tots els components s’han fixat de manera segura mitjançant un màstil metàl·lic ancorat a la façana de l’edifici, garantint estabilitat i una correcta exposició per optimitzar la cobertura. 


**Il·lustració 46:** Gateway a Botarell 

L’ubicació d’aquesta instal·lació ha estat al costat de les antenes municipals a la Plaça del Castell, 6 amb les coordenades següents: 41°08'11.8"N 0°59'21.1"E. 

67

<!-- pàgina 75 -->

Implementació real de la tecnologia LoRaWAN 


#### **_4.2.5 Selecció de sensors per cumplir els requeriments_** 

Per tal de donar resposta als requeriments identificats en aquest projecte, s'han seleccionat els sensors **Milesight EM300-TH-868M** , específicament dissenyats per al monitoratge de **temperatura i humitat** en entorns interiors i exteriors. Aquests dispositius han estat escollits per la seva alta fiabilitat, baix consum energètic i facilitat d'integració en xarxes LoRaWAN ja existents. 

A més dels sensors de temperatura i humitat distribuïts pel municipi, també s’ha instal·lat una **estació meteorològica SenseCAP S2120** , que permet ampliar significativament el conjunt de variables monitoritzades. Aquesta estació proporciona dades sobre velocitat i direcció del vent, precipitació acumulada, índexs de radiació ultraviolada, entre altres paràmetres ambientals rellevants. 

La incorporació d’aquesta estació meteorològica ofereix una visió més completa i detallada de les condicions climàtiques locals, complementant la informació obtinguda pels sensors ambientals. Aquesta combinació de dades afavoreix una millor anàlisi i presa de decisions en matèria de gestió climàtica, especialment en relació amb els refugis climàtics i el confort ambiental en espais públics. 

Els sensors han estat instal·lats en diversos espais municipals prèviament identificats per l'Ajuntament de Botarell com a possibles candidats a **refugis climàtics** . La seva funció principal és proporcionar dades ambientals en temps real, que permetin analitzar les condicions de confort tèrmic i planificar possibles actuacions de millora. 

Els espais monitoritzats inclouen: 

- ➢ Equipaments municipals d'ús comunitari 

- ➢ Zones d'esbarjo o espais verds 

- ➢ Instal·lacions públiques amb gran afluència de persones 

- ➢ Altres punts estratègics definits segons criteris de vulnerabilitat i accés 

Amb aquestes dades, l'Ajuntament podrà prendre decisions informades per millorar el confort ambiental en cada ubicació i garantir-ne la utilització en situacions de condicions climàtiques extremes. 

A continuació, es mostren les ubicacions on s’han col·locat els sensors Milesight EM300TH-868M, a més d’una imatge dels propis sensors instal·lats a cada zona del municipi. 

68

<!-- pàgina 76 -->

Implementació real de la tecnologia LoRaWAN 


- ➢ Plaça del Doctor Gené: 


**Il·lustració 47:** Ubicació Doctor Gené 


**Il·lustració 48:** Sensor a Doctor Gené 

En aquesta imatge es pot observar la instal·lació d’un dels sensors ambientals al municipi de Botarell. El dispositiu s’ha col·locat a la part superior d’un fanal d’il·luminació ubicat al costat de la **Plaça Doctor Gené** , atès que dins la plaça no es disposava de cap estructura prou elevada que garantís una correcta exposició del sensor a les condicions ambientals. 

Per tal d’assegurar-ne una fixació estable i segura, el sensor s’ha instal·lat mitjançant **brides de subjecció** , aprofitant l’estructura metàl·lica del fanal. Aquesta ubicació permet una mesura òptima de la temperatura i la humitat en un espai clau del municipi, contribuint a l’anàlisi de la seva idoneïtat com a possible refugi climàtic. 

69

<!-- pàgina 77 -->

Implementació real de la tecnologia LoRaWAN 


- ➢ Parc de la plaça del Castell: 


**Il·lustració 49:** Ubicació Plaça del Castell 


**Il·lustració 50:** Sensor Plaça del Castell 

En aquesta imatge es mostra la instal·lació d’un sensor ambiental a la **Plaça del Castell de Botarell** , concretament a la façana de l’edifici de l’Ajuntament. El dispositiu s’ha fixat directament a la paret mitjançant **tacs i cargols** , assegurant-ne una subjecció robusta i duradora. 

La ubicació escollida, en una zona elevada i exposada a l’aire lliure, garanteix una lectura precisa dels valors de temperatura i humitat, essencials per a l’anàlisi climàtica d’aquest espai com a possible refugi climàtic municipal. 

70

<!-- pàgina 78 -->

Implementació real de la tecnologia LoRaWAN 


- ➢ Parc del músic: 


**Il·lustració 51:** Ubicació Parc del Músic 


**Il·lustració 52:** Sensor Parc del Músic 

En aquesta imatge es pot observar la instal·lació d’un sensor ambiental al **Parc del Músic de Botarell** . El dispositiu ha estat col·locat a la part superior d’una farola del parc, utilitzant **brides de subjecció resistents** que garanteixen una fixació segura i estable, fins i tot en condicions meteorològiques adverses. 

Aquesta ubicació elevada i a l’aire lliure és ideal per assegurar una captació precisa de les condicions ambientals reals de l’espai, especialment en una zona d’ombra parcial envoltada d’arbres. El monitoratge de la temperatura i la humitat en aquest entorn permet avaluar-ne el confort climàtic i el seu potencial com a refugi climàtic natural per a la ciutadania durant episodis de calor extrema. 

71

<!-- pàgina 79 -->

Implementació real de la tecnologia LoRaWAN 


- ➢ Plaça de l’església: 


**Il·lustració 53:** Ubicació Plaça de l’Església 


**Il·lustració 54:** Sensor Plaça de l’Església 

En aquesta imatge es pot observar la instal·lació d’un sensor de temperatura i humitat en una de les faroles ornamentals situades a la **plaça de l’Església de Botarell** . El dispositiu ha estat fixat de manera segura al pal central de la farola mitjançant brides, garantint una col·locació estable i exposada a l’ambient exterior. 

Aquesta ubicació, al cor d’un espai emblemàtic del municipi, permet mesurar les condicions climàtiques reals d’una zona urbana amb alta afluència de persones. Les dades recollides per aquest sensor són essencials per avaluar el potencial de la plaça com a refugi climàtic, així com per planificar accions que millorin el confort ambiental de l’espai. 

72

<!-- pàgina 80 -->

Implementació real de la tecnologia LoRaWAN 


- ➢ Jardí Botànic: 


**Il·lustració 55:** Ubicació Jardí Botànic 


**Il·lustració 56:** Sensor al Jardí Botànic 

En aquesta imatge es pot veure la instal·lació d’un sensor ambiental a **l’exterior del Jardí Botànic de Botarell** . El dispositiu ha estat fixat a un màstil metàl·lic d’elevada alçada, utilitzant brides reforçades per garantir una subjecció segura i estable a la intempèrie. 

Aquesta ubicació estratègica permet obtenir dades ambientals representatives d’un entorn natural obert, ideal per a l’anàlisi de condicions climàtiques en zones verdes. El monitoratge en aquest punt contribueix a l’estudi del confort ambiental del Jardí Botànic i a la seva possible consideració com a espai de refugi climàtic dins del municipi. 

73

<!-- pàgina 81 -->

Implementació real de la tecnologia LoRaWAN 


- ➢ Zona esportiva: 


**Il·lustració 57:** Ubicació Zona Esportiva 


**Il·lustració 58:** Sensor a Zona Esportiva 

En aquesta imatge es pot observar la instal·lació d’un sensor ambiental en una de les faroles de gran alçada situades **a la zona esportiva de Botarell** , concretament a l’exterior del pavelló municipal. El sensor ha estat col·locat estratègicament a mitja alçada del fanal, utilitzant brides de fixació resistents per garantir una subjecció estable i una correcta exposició a l’ambient. 

Aquesta ubicació permet obtenir dades climàtiques representatives d’un espai d’ús públic molt freqüentat, la qual cosa resulta especialment rellevant per avaluar-ne el confort tèrmic i determinar la seva idoneïtat com a punt de refugi climàtic durant episodis de calor extrema. 

74

<!-- pàgina 82 -->

Implementació real de la tecnologia LoRaWAN 


- ➢ Piscina municipal: 


**Il·lustració 59:** Ubicació Piscina 


**Il·lustració 60:** Sensor a la Piscina 

En aquesta imatge s’observa la instal·lació d’un sensor de temperatura i humitat en una de les faroles del recinte de la **piscina municipal de Botarell** . Aquest espai és especialment rellevant, ja que rep una alta afluència de persones durant els mesos d’estiu, coincidint amb els períodes de temperatures més elevades. 

El sensor ha estat fixat mitjançant brides de subjecció en una posició elevada que permet una correcta exposició a l’ambient exterior. Les dades recollides en aquest entorn permeten monitoritzar de manera precisa les condicions climàtiques d’una de les zones més concorregudes del municipi i valorar-ne la seva adequació com a refugi climàtic estacional. 

75

<!-- pàgina 83 -->

Implementació real de la tecnologia LoRaWAN 


#### ➢ Pavelló municipal: 


**Il·lustració 61:** Ubicació pavelló 


**Il·lustració 62:** Sensor al pavelló 

En aquesta imatge es pot observar la instal·lació d’un sensor ambiental **a l’interior del pavelló municipal de Botarell** . El dispositiu ha estat fixat de manera segura sobre la infraestructura tècnica del recinte, en una ubicació estratègica per garantir una lectura precisa de les condicions climàtiques interiors. 

Aquest sensor té com a objectiu monitoritzar la temperatura i la humitat dins del pavelló, proporcionant dades en temps real que permetin anticipar possibles condicions adverses per a la pràctica d’activitats esportives com el futbol sala o altres usos poliesportius. D’aquesta manera, es facilita una millor gestió i acondicionament de l’espai, assegurant el confort i la seguretat dels usuaris. 

76

<!-- pàgina 84 -->

Implementació real de la tecnologia LoRaWAN 


- ➢ Estació meteorològica a l’Escola Mare de Déu de la Candela: 


**Il·lustració 63:** Ubicació de l’Escola 


**Il·lustració 64:** Estació a l’escola 

En aquesta imatge es pot observar la instal·lació de l’estació meteorològica SenseCAP S2120, ubicada a la **teulada de l’Escola Mare de Déu de la Candela** , al municipi de Botarell. Aquesta ubicació estratègica permet monitoritzar amb precisió les condicions climàtiques en un punt neuràlgic del nucli urbà, afavorint la recollida de dades rellevants per a la seva posterior anàlisi. 

A més del seu valor tècnic, aquesta estació també té un component educatiu destacat, ja que permet a l’alumnat accedir a dades en temps real i utilitzar-les com a recurs pedagògic dins l’aula. D’aquesta manera, es fomenta l’aprenentatge pràctic i la consciència ambiental des de l’àmbit escolar. 

77

<!-- pàgina 85 -->

Implementació real de la tecnologia LoRaWAN 


Per garantir la seguretat i estabilitat de la instal·lació davant condicions meteorològiques adverses, l’estació ha estat fixada mitjançant cargols resistents, assegurant una subjecció òptima i duradora. 

#### **_4.2.6 Integració amb la xarxa IoT_** 

Els sensors instal·lats al municipi de Botarell per al monitoratge dels possibles refugis climàtics estan configurats per transmetre dades a través de la tecnologia LoRaWAN cap al servidor ChirpStack. Aquest servidor actua com a punt central de recepció i gestió de les dades recollides pels dispositius desplegats al territori. 

Un cop les dades arriben a ChirpStack, aquestes s'encaminen mitjançant el protocol MQTT a la plataforma Node-RED, on es duen a terme processos de tractament i transformació de la informació. Posteriorment, les dades s'envien a dues bases de dades: Prometheus, per a la seva visualització dinàmica, i MySQL, per a l'emmagatzematge estructurat a llarg termini. 

Addicionalment, les dades també es transmeten a la plataforma d'anàlisi i visualització de dades Agrokora, una start-up tecnològica que col·labora amb l'empresa SomInternet en projectes d'aplicació de tecnologies IoT en entorns municipals i rurals. 

Finalment, la plataforma Grafana s'utilitza per generar panells de visualització interactius que poden permetre a l'Ajuntament consultar en temps real l'estat climàtic de cada un dels espais monitoritzats. Aquests panells s'adapten a les necessitats informatives i de seguiment de l'equip tècnic municipal, facilitant la presa de decisions en base a dades concretes i actualitzades. 

Un cop descrita l’estructura general de la xarxa encarregada de rebre, processar i visualitzar les dades, a continuació es presenta aquesta arquitectura detallada pas a pas. 

El primer punt d’entrada de les dades és el servidor **ChirpStack** , que actua com a receptor dels paquets enviats pels sensors a través de la xarxa LoRaWAN. En el cas concret del projecte de Botarell, tots els sensors municipals estan agrupats dins d’una mateixa aplicació dins del servidor. Aquesta configuració unificada permet simplificar el flux de dades, ja que totes les transmissions es poden redirigir de manera eficient a través d’un únic canal MQTT cap a Node-RED, que constitueix la següent etapa del procés de tractament i derivació de les dades. 

78

<!-- pàgina 86 -->

Implementació real de la tecnologia LoRaWAN 


**Il·lustració 65:** Sensors de Botarell a ChirpStack 

En aquesta imatge es veuen els 8 sensors Milesight EM-300-TH-868M en una mateixa aplicació de Chirpstack. 

La segona etapa del procés correspon al tractament de les dades mitjançant la plataforma **Node-RED** , on s’analitzen, estructuren i preparen per al seu emmagatzematge i posterior ús. Des d’aquí, les dades es distribueixen cap a dues bases de dades principals: Prometheus, per a la seva visualització en temps real, i MySQL, per a l’emmagatzematge estructurat i consultes a llarg termini. Addicionalment, també s’envien a la start-up Agrokora, que col·labora en el projecte aportant valor afegit a través de l’anàlisi de dades i aplicacions pràctiques. 

El flux complet implementat a Node-RED per al processament de dades dels sensors Milesight EM300-TH-868M és comú per a tots els dispositius desplegats al municipi de Botarell. Aquesta configuració unificada permet una gestió centralitzada, eficient i escalable del sistema de monitoratge climàtic municipal. 

En canvi, per al tractament de les dades provinents de l’estació meteorològica SenseCAP S2120, s’ha desenvolupat un flux específic, adaptat a les seves particularitats. Tot i això, aquest segon flux comparteix una estructura de nodes similar a la del flux emprat per als sensors Milesight, tal com es pot observar a la imatge següent. 

79

<!-- pàgina 87 -->

Implementació real de la tecnologia LoRaWAN 


<!-- Start of picture text -->
Il·lustració 66:  Node-RED sensors a Botarell Part 1<br><!-- End of picture text -->


<!-- Start of picture text -->
Il·lustració 67:  Node-RED sensors a Botarell Part 2<br><!-- End of picture text -->

80

<!-- pàgina 88 -->

Implementació real de la tecnologia LoRaWAN 


**Il·lustració 68:** Node-RED sensors a Botarell Part 3 

L’última fase del procés és la visualització de les dades mitjançant la plataforma **Grafana** , que permet representar gràficament la informació recollida pels sensors municipals de manera clara, accessible i personalitzada. Aquesta visualització facilita tant el seguiment en temps real com l’anàlisi històrica de les condicions ambientals monitoritzades. 

A continuació, es mostren unes imatges on es poden veure les dades dels vuit sensors Milesight EM300-TH-868M i de l’estació meteorològica a Botarell, visualitzades en un panell de Grafana. Aquest tipus de representació resulta especialment útil per a tècnics municipals i responsables de la gestió dels espais públics, ja que permet identificar ràpidament les zones que presenten condicions més favorables per esdevenir refugis climàtics o bé detectar situacions que requereixen actuacions correctives. 


<!-- Start of picture text -->
Il·lustració 69:  Gràfics sensors Botarell Part 1<br>Il·lustració 70:  Gràfics sensors Botarell Part 2<br><!-- End of picture text -->

81

<!-- pàgina 89 -->

Implementació real de la tecnologia LoRaWAN 


**Il·lustració 71:** Gràfics sensors Botarell Part 3 

En les imatges del flux de treball a Node-RED, s’observa com les dades generades pels sensors no es dirigeixen únicament a un servidor final, sinó que es distribueixen simultàniament cap a diferents destinacions. En concret, s’envien tant a un broker MQTT gestionat per la start-up **Agrokora** , com també a una **base de dades MySQL** per a la seva persistència i posterior anàlisi. 

A continuació, es presenten imatges que mostren com aquestes dades són emmagatzemades i processades en ambdues plataformes, posant de manifest la versatilitat i escalabilitat del sistema de gestió de dades implementat. 

La següent gràfica, generada per la plataforma **Agrokora** a partir de les dades recopilades pels sensors Milesight EM300-TH-868M instal·lats al municipi de Botarell, mostra l’evolució de la temperatura ambiental en diferents ubicacions entre el 22 i el 29 de maig de 2025. 


**Il·lustració 72:** Variable temperatura dels sensors de Botarell a Agrokora 

82

<!-- pàgina 90 -->

Implementació real de la tecnologia LoRaWAN 


A la imatge es mostra un exemple del registre de dades emmagatzemat a la base de dades **MySQL** , corresponent a dues trames rebudes des de l’estació meteorològica. En aquest registre s’inclouen variables ambientals com la temperatura, la humitat, la pressió atmosfèrica, la velocitat i direcció del vent, la intensitat lumínica, l’índex UV, així com el timestamp associat a cada lectura. 

Aquest format d’estructura de dades s’aplica de manera sistemàtica a tots els sensors desplegats en el projecte, permetent un control precís i centralitzat de la informació recollida. 


**Il·lustració 73:** Dades estació de Botarell a MySQL 

#### **_4.2.7 Resultats i detalls significatius_** 

A causa de les dimensions reduïdes del municipi de Botarell, es va considerar que un únic gateway LoRaWAN seria suficient per proporcionar cobertura a la totalitat del territori. Aquesta hipòtesi va quedar confirmada un cop es van instal·lar els sensors en les ubicacions acordades amb l’ajuntament, i es van analitzar els valors de senyal obtinguts en cada punt. 

El sensor amb millor recepció és el situat al **Parc del Músic** , que es troba a escassa distància del gateway i manté una línia de visió directa amb l’antena. Aquest fet es reflecteix en els valors obtinguts: un RSSI de -59 dBm i un SNR de 10,25 dB, indicadors d’una qualitat de senyal excel·lent per a un dispositiu Milesight EM300-TH. 

Per contra, el sensor més allunyat es troba al **Jardí Botànic** municipal, a una distància aproximada de 800 metres en línia recta del gateway. En aquest cas, la qualitat de la senyal és més limitada, amb valors que oscil·len al voltant d’un RSSI de -108 dBm i un SNR de - 3,5 dB, situant-se dins dels límits mínims acceptables per garantir la comunicació LoRaWAN. 

Aquests resultats confirmen que, tot i les diferències en funció de la ubicació i les condicions de l’entorn, la cobertura del sistema desplegat a Botarell és globalment adient i funcional, i permet una transmissió fiable de dades des de totes les zones seleccionades. 

Malgrat aquests bons resultats generals, s’ha identificat una incidència puntual en un dels punts de mesura. 

Tots els sensors instal·lats al municipi, en les ubicacions descrites en un apartat anterior, transmeten dades de manera regular cada 15 minuts a través del gateway situat a la Plaça del Castell. Tanmateix, cal destacar una excepció: el sensor instal·lat a prop de la **Plaça del Doctor Gené** no ha transmès dades des del moment de la seva instal·lació. 

Aquest comportament resulta especialment sorprenent, ja que la distància entre el sensor i el gateway no és significativa. A més, s’ha verificat mitjançant el dispositiu BiXo, proporcionat pel Sr. Iker Bilbao, que la cobertura LoRa en aquella zona és adequada per garantir una transmissió de dades fiable. 

83

<!-- pàgina 91 -->

Implementació real de la tecnologia LoRaWAN 


Davant d’aquesta situació, s’han plantejat diverses hipòtesis. Una d’elles és que l’entorn urbà de carrers estrets podria dificultar la transmissió directa del senyal cap a l’antena LoRa. Una altra possibilitat és que el material de la superfície o la posició exacta del sensor estiguin interferint en l’eficiència de l’antena interna del dispositiu Milesight EM300-TH. 

Tot i aquestes sospites, no ha estat possible realitzar proves addicionals per confirmar les causes concretes, a causa de la limitació de temps i la dedicació a altres àrees del projecte. Tanmateix, es preveu abordar aquesta incidència més endavant amb l’objectiu de garantir que tots els sensors estiguin plenament operatius i compleixin la seva funció dins la xarxa de monitoratge. 

84

<!-- pàgina 92 -->

Conclusions i futur del projecte 


### **5.Conclusions i futur del projecte** 

En aquest darrer apartat es realitza una revisió dels objectius inicials plantejats en el projecte, tot valorant el grau d’assoliment de cadascun d’ells en el moment de la seva entrega. Es descriuen les estratègies i accions emprades per acomplir-los i s’analitza l’impacte de les solucions implementades. A més, es presenten les futures línies de desenvolupament, tenint en compte l’interès mostrat per l’Associació d’Usuaris SomInternet en continuar impulsant i ampliant l’abast del projecte, consolidant així una xarxa IoT territorial amb finalitats formatives, ambientals i socials. 

#### **5.1. Conclusions** 

En el marc d’aquest Treball de Fi de Grau, s’han assolit amb èxit els objectius principals plantejats, entre els quals destacava el desplegament d’una xarxa LoRaWAN funcional en diversos municipis i la seva aplicació pràctica per a la captació i ús de dades IoT. Aquesta infraestructura ha permès generar informació útil per a diferents àmbits com la formació educativa, la monitorització ambiental i el suport a la presa de decisions municipals, consolidant així una base sòlida per a futurs projectes d’innovació tecnològica al territori. 

Un dels primers objectius del projecte va ser identificar municipis interessats en la proposta de desplegament de xarxa LoRaWAN. Gràcies a la col·laboració amb l’empresa impulsora, es va presentar una oportunitat sòlida de desplegament mitjançant la instal·lació d’un gateway al COEbreLAB, una ubicació estratègica propera als municipis de Móra d’Ebre i Móra la Nova. L’objectiu era instal·lar estacions meteorològiques en dos centres educatius del territori, amb la voluntat de proporcionar dades ambientals en temps real i fomentar la formació i la conscienciació de l’alumnat sobre l’impacte de les noves tecnologies i els reptes climàtics actuals. 

La instal·lació del gateway i de les estacions meteorològiques es va dur a terme amb èxit. Tanmateix, es van presentar dificultats en la planificació de la instal·lació d’un segon dispositiu destinat a millorar la cobertura en determinades zones, especialment en l’entorn del centre 3 d’Abril. A causa de tràmits administratius complexos i llargs, no ha estat possible completar aquesta acció dins del termini d’execució del projecte, tot i que es manté com una acció prevista a curt termini. 

El segon municipi seleccionat per implementar el projecte va ser Botarell, situat a la comarca del Baix Camp. La tria d’aquest municipi es va basar en el coneixement directe del territori i en la previsió que la col·laboració amb l’Ajuntament seria fluïda, un fet que es va confirmar ràpidament. Tant el consistori com, personalment, l’alcaldessa van mostrar un gran interès i predisposició des del primer moment, donant llum verda al projecte tan bon punt es va presentar. 

85

<!-- pàgina 93 -->

Conclusions i futur del projecte 


Un dels primers passos va ser determinar el tipus de sensors més adequats, tenint en compte l’objectiu d’obtenir dades útils per a la millora del municipi. Paral·lelament, es va buscar una ubicació òptima per a la instal·lació del gateway, que permetés abastir tot el terme municipal amb cobertura LoRa. Finalment, el gateway i la seva antena es van instal·lar a la mateixa ubicació on es troben les antenes de telefonia mòbil del municipi, gràcies a l’autorització de l’Ajuntament. 

Un cop establerta la cobertura, l’Ajuntament va proposar orientar el projecte a la identificació i adaptació de refugis climàtics, és a dir, espais públics que puguin oferir condicions més favorables davant situacions de temperatures extremes. Amb aquesta finalitat, es van determinar vuit punts estratègics per instal·lar sensors de temperatura i humitat, així com una estació meteorològica SenseCAP S2120 per complementar la informació ambiental. 

La instal·lació de tots els dispositius es va dur a terme sense complicacions, i es va verificar la recepció correcta de dades en pràcticament totes les ubicacions. Tanmateix, un dels sensors no ha pogut transmetre dades des de la seva instal·lació. Tot i que encara no se n’ha pogut determinar la causa exacta, es plantegen diverses hipòtesis, com ara una cobertura deficient deguda a la ubicació entre carrers estrets o interferències provocades pel material de fixació, que podria bloquejar la senyal LoRa. 

Aquest incident, encara pendent de resolució al tancament del projecte, posa de manifest els reptes pràctics que poden sorgir en el desplegament d’una xarxa IoT, tot i una planificació acurada. Un cop finalitzat aquest treball, es preveu reubicar el dispositiu per garantir la seva operativitat i completar el sistema de monitoratge climàtic municipal. 

Per concloure, aquest projecte ha demostrat la viabilitat i utilitat de desplegar una xarxa LoRaWAN en entorns municipals amb finalitats educatives i ambientals. Els resultats obtinguts avalen l’impacte positiu que pot tenir la recollida i visualització de dades en temps real tant per a la formació dels joves com per a la presa de decisions en àmbits com el clima i l’urbanisme. Aquest treball estableix una base sòlida per a futures ampliacions i per continuar explorant el potencial de la tecnologia IoT aplicada al territori. 

#### **5.2 Futur del projecte** 

Associació d’Usuaris SomInternet planteja aquest projecte com un punt de partida per a la seva futura expansió a diversos municipis de les Terres de l’Ebre i de les comarques tarragonines. Aquesta estratègia es veu reforçada pel suport que ofereixen els Fons de Transició Nuclear, que permeten als ajuntaments de zones afectades per centrals nuclears invertir en iniciatives tecnològiques orientades al desenvolupament local i a la innovació. 

La replicació del model de desplegament de xarxa LoRaWAN i sensorització ambiental en altres municipis es presenta com una proposta amb gran potencial, ja que permet fer un ús eficient i sostenible de la tecnologia per monitoritzar l’entorn i prendre decisions informades a nivell local. 

86

<!-- pàgina 94 -->

Conclusions i futur del projecte 


Els propers objectius inclouen la validació de les zones identificades com a possibles refugis climàtics, mitjançant l’anàlisi continuada de les dades recollides, i l’ampliació dels serveis oferts a partir dels sensors actuals, com la detecció de situacions de risc d’incendi forestal, el seguiment d’episodis d’onada de calor o de fred, la identificació de les hores amb màxima radiació UV, o la integració d’aquests paràmetres amb sistemes d’avís ciutadà a través de la web municipal i altres canals de comunicació. 

A més, es preveu fomentar la participació ciutadana mitjançant la possibilitat que particulars, empreses o centres educatius puguin afegir els seus propis sensors a la xarxa existent —ja siguin dispositius comercials o prototips desenvolupats localment—, aprofitant així la infraestructura LoRaWAN desplegada i promovent una cultura col·laborativa de ciència oberta i digitalització descentralitzada. 

Aquesta visió de futur pretén consolidar una xarxa IoT robusta, inclusiva i replicable, que no només millori la gestió municipal, sinó que també empoderi la ciutadania i estimuli la innovació tecnològica arrelada al territori. 

87

<!-- pàgina 95 -->

Referències 


### **6.Referències** 

[1] Associació d’Usuaris SomInternet: https://www.sominternet.com/ 

[2] "L'Aube", Entorno Natural, Salud y Sociedad: https://laube.mobi/es/ 

[3] Ajuntament de Botarell: <u>https://www.botarell.cat/</u> 

[4] CoEbreLAB: <u>https://coebrelab.riberaebre.org/coebreLAB/</u> 

[5] Qué es LoRa, cómo funciona y características principales. (2022, agosto 25). enco Electrónica. <u>https://www.vencoel.com/que-es-lora-como-funciona-y-caracteristicas-principales/</u> 

[6] LoRa Alliance. (2024). _What is LoRaWAN?_ <u>https://lora-alliance.org/about-lorawan</u> 

[7] Semtech Corporation. (2024). _LoRa Technology_ . <u>https://www.semtech.com/lora</u> 

[8] The Things Network. (2024). _LoRaWAN Documentation_ . <u>https://www.thethingsnetwork.org/docs/</u> 

[9] Milesight. (2022). _EM300-TH Temperature & Humidity Sensor Datasheet_ . <u>https://resource.milesight.com/milesight/iot/document/em300-th-datasheet-en.pdf</u> 

[10] Seeed Studio. (2022). _SenseCAP S2120 8-in-1 LoRaWAN Weather Station User Guide_ . <u>https://files.seeedstudio.com/products/SenseCAP/101990961_SenseCAP%20S2120/SenseCAP%20S2120%20LoRaWA N%208-in-1%20Weather%20Station%20User%20Guide.pdf</u> 

[11] Milesight. (2023). _EM300-SLD Leak Detection Sensor Datasheet_ . <u>https://resource.milesight.com/milesight/iot/document/em300-sld-datasheet-en.pdf</u> 

[12] Dragino. (2022). _DDS75-LB LoRaWAN Distance Detection Sensor Datasheet_ . <u>https://www.dragino.com/products/lora/item/199-dds75-lb.html</u> 

[13] MikroTik. (2023). _KNOT LR8 Kit Datasheet_ . https://mikrotik.com/product/knot_lr8_kit 

[14] MikroTik. (2023). _WAPR-8 Kit Datasheet_ . https://mikrotik.com/product/wapr_2n 

[15] Paradar. (2023). _868MHz Panel Directional Antenna 14 dBi - Datasheet_ . <u>https://paradar.net/products/868mhzdirectional-panel-antenna-14dbi</u> 

[16] ChirpStack. (2024). _ChirpStack Documentation_ . <u>https://www.chirpstack.io/docs/</u> 

[17] Node-RED. (2024). _Node-RED Documentation_ . <u>https://nodered.org/docs/</u> 

[18] Grafana Labs. (2024). _Grafana Documentation_ . <u>https://grafana.com/docs/</u> 

[19] Read the Docs. (2023). _LoRa Documentation_ . <u>https://lora.readthedocs.io/en/latest/</u> 

[20] Mobilefish. (2021). _LoRa Packet Format, Time on Air and Adaptive Data Rate_ . <u>https://www.mobilefish.com/download/lora/lora_part17.pdf</u> 

[21] Libelium. (2018). _LoRa Documentation_ <u>https://development.libelium.com/lora_networking_guide</u> 

[22] Heltec Automation. (2023). <u>https://docs.heltec.cn/general/index.html</u> 

[23] Dragino. (2025). _LHT52 - LoRaWAN Temperature & Humidity Sensor User Manual_ . <u>https://wiki.dragino.com/xwiki/bin/view/Main/User%20Manual%20for%20LoRaWAN%20End%20Nodes/LHT52%20%20LoRaWAN%20Temperature%20%26%20Humidity%20Sensor%20User%20Manual</u> 

[24] HiveMQ. (2024). _MQTT Essentials_ . <u>https://www.hivemq.com/mqtt-essentials/</u> 

[25] MySQL. (2024). _MySQL 8.0 Reference Manual_ . https://dev.mysql.com/doc/ 

[26] Agrokora. (2025). _Monitor your crops in real-time_ . Recuperat de https://www.agrokora.com/en/ 

[27] The Things Network. (2023). _Packet Forwarder (v3 Gateway OS)_ . <u>https://www.thethingsnetwork.org/docs/gateways/packet-forwarder/ttn/</u> 

88

<!-- pàgina 96 -->

#### Referències 


[28] ChirpStack. (2024). _ChirpStack Packet Multiplexer_ . <u>https://github.com/chirpstack/chirpstack-packet-multiplexer</u> 

[29] Datasheet SenseCAP S2120: <u>https://files.seeedstudio.com/products/SenseCAP/101990961_SenseCAP%20S2120/SenseCAP%20S2120%20LoRaWA N%208-in-1%20Weather%20Station%20User%20Guide.pdf</u> 

[30] Datasheet Milesight EM300-TH-868M: <u>https://resource.milesight.com/milesight/iot/document/em300-th-datasheeten.pdf</u> 

[31] GitHub a Packet Multiplexer de ChirpStack: https://github.com/chirpstack/chirpstack-packet-multiplexer 

89

<!-- pàgina 97 -->

Annexes 


### **7.Annexes** 

#### **7.1 Blocs a Node-Red** 

Aquest apartat descriu un exemple sobre els blocs utilitzats dins la plataforma Flow-Forge per capturar, processar i emmagatzemar les dades provinents dels sensors LoRaWAN, tant si estan connectats a The Things Network (TTN) com a ChirpStack. El flux desenvolupat permet transformar aquestes dades per tal que puguin ser visualitzades posteriorment a Grafana mitjançant bases de dades com InfluxDB. 

#### **Consideracions prèvies:** 

Quan es treballa amb més d’un bloc en un mateix flux (especialment en simulacions), cal executar primer el bloc “Config Sentilo Dispositiu” i després el bloc de “Simulació”. Això és imprescindible quan es canvia de dispositiu; en cas contrari, si es fa la simulació sobre el mateix dispositiu, aquest pas no és necessari. 

- **Inventari de dispositius:** 

Quan es prem el botó Inventari Dispositius, el flux: 

- Activa la configuració de dispositius a la plataforma Sentilo. 

- Desa la informació resultant a la variable flow.map, que posteriorment serà utilitzada en altres blocs del flux. 


**Il·lustració 74:** Bloc Inventari de dispositius 

Aquest bloc envia la configuració inicial dels dispositius. El JSON utilitzat conté la informació necessària per al registre correcte dels sensors. 

- **Recollida i decodificació de dades:** 

Les dades arriben al sistema a través del servidor LoRaWAN. Aquestes passen per diversos blocs que s’encarreguen de filtrar, validar i preparar la informació per al seu tractament posterior. 

Flux resumit: 

- mqtt-ttn-ajuntament1: Rep les dades de TTN. 

- filter & load - TTN: Filtra i valida els missatges rebuts. 

- base64: Decodifica el payload del missatge en format base64. 

90

<!-- pàgina 98 -->

Annexes 


**Il·lustració 75:** Bloc Recollida de dades 

Actua com a punt d'entrada del flux. Rep els missatges LoRaWAN que provenen del servidor i els envia al següent bloc per al seu processament. 

#### Bloc Filter & load- TTN: 

- Filtra missatges sense frm_payload. 

- Verifica si el dispositiu està registrat. 

- Afegeix metadades com tipus, port, ubicació i proveïdor. 

- Prepara el payload per als següents passos del flux. 

Bloc base64: Decodifica el payload per convertir-lo en dades útils (valors numèrics o estructures JSON) per al seu posterior processament. 

- **Processar dades:** 


<!-- Start of picture text -->
Il·lustració 76:  Bloc processar dades<br><!-- End of picture text -->

- Check sensor type: És un node de tipus switch que identifica quin tipus de sensor ha enviat les dades, permetent dirigir el flux cap al bloc de decodificació corresponent. 

- EM300 TH: Inclou el codi específic per descodificar les dades del sensor Milesight EM300-TH, extraient valors com la temperatura o la humitat. 

91

<!-- pàgina 99 -->

#### Annexes 


<!-- Start of picture text -->
• Mapeig:<br><!-- End of picture text -->


<!-- Start of picture text -->
Il·lustració 77:  Bloc Mapeig<br><!-- End of picture text -->

- Map&process: Transforma i filtra les dades de manera que només es conservin aquelles rellevants. Això assegura un format net i consistent per a la seva emmagatzematge. 

- Template: Dóna format al payload segons l’estructura que requereixen plataformes com Sentilo o les bases de dades (per exemple, InfluxDB). 

- Sanityze: Neteja o ajusta el format de les dades rebudes per eliminar inconsistències. 

- Bloc JSON: Converteix les dades a format JSON (o les transforma en cadena de text), segons el que requereixi el pas següent del flux. 

- **Manipulació de variables:** 


**Il·lustració 78:** Bloc manipulació de variables 

Extreu informació específica de les dades dels sensors i la reorganitza en un format simplificat i estructurat per facilitar-ne la visualització o emmagatzematge. 

- **Ingesta a la base de dades:** 

El flux acaba preparant i enviant les dades cap a InfluxDB, una base de dades orientada a sèries temporals, ideal per treballar amb dades ambientals i de sensors. 


<!-- Start of picture text -->
Il·lustració 79:  Bloc ingesta a la base de dades<br><!-- End of picture text -->

- Fields and Tags: Assigna etiquetes (tags) i valors (fields) a les dades per adaptar-les al format que requereix InfluxDB. 

92

<!-- pàgina 100 -->

Annexes 


- XOIC-Influx: És el node de sortida cap a InfluxDB. Permet emmagatzemar les dades dels sensors de forma persistent i estructurada. 

Aquest conjunt de blocs permet, de forma automatitzada, captar dades provinents de TTN o ChirpStack, processar-les, validar-les i enviar-les cap a una base de dades. Això facilita la posterior visualització amb eines com Grafana o la seva integració en plataformes com Sentilo, permetent així una monitorització robusta i eficient. 

#### **7.2 Configuració Milesight EM300-TH a Chirpstack** 

Els dispositius Milesight es configuren mitjançant l’aplicació mòbil Milesight Toolbox, disponible per a dispositius Android i iOS. 

Un cop descarregada l’aplicació, s’ha d’obrir i prémer el botó blau situat al centre inferior de la pantalla, tal com es mostra a la imatge següent: 


**Il·lustració 80:** Sensor a Chirpstack Pas 1 

A continuació, s’escaneja el sensor utilitzant l’aplicació Milesight Toolbox. Un cop reconegut correctament, es mostrarà al dispositiu mòbil tota la informació associada a sensor, incloent-hi l’identificador, l’estat de la connexió i els valors dels paràmetres configurables. 

93

<!-- pàgina 101 -->

Annexes 


**Il·lustració 81:** Sensor a Chirpstack Pas 2 

Quan es mostra aquesta pantalla, cal activar el dispositiu físicament i escanejar-lo de nou amb l’aplicació. Un cop reconegut, es pot accedir a la configuració del sensor seleccionant l’opció **“Setting”** . 


**Il·lustració 82:** Sensor a Chirpstack Pas 3 

94

<!-- pàgina 102 -->

Annexes 


En aquesta secció de configuració, es pot ajustar el **període d’enviament de dades** del sensor. En aquest cas, s’ha establert un interval de 15 minuts. Un cop configurat, cal prémer el botó **“Write”** per aplicar els canvis i tornar a escanejar el dispositiu per verificar que s’han desat correctament. 

Un cop confirmat l’ajust del període, es pot accedir a l’apartat **“Network”** per continuar amb la configuració de xarxa. 


**Il·lustració 83:** Sensor a Chirpstack Pas 4 

En aquesta pantalla es mostren identificadors clau del dispositiu, com el DEV EUI i l’APP EUI, que caldrà copiar posteriorment a la plataforma ChirpStack per completar la vinculació amb la xarxa LoRaWAN. 

95

<!-- pàgina 103 -->

Annexes 


Un cop obtinguts aquests valors, s’ha d’accedir a la interfície web de ChirpStack. A l’apartat **“Applications”** , es selecciona l’aplicació corresponent on es vol afegir el dispositiu, i es fa clic al botó **“Add Device”** situat a la part superior dreta de la pantalla. 


**Il·lustració 84:** Sensor a Chirpstack Pas 5 

A continuació, es completa el formulari amb les dades del dispositiu que es vol afegir, incloent-hi el Device EUI i l’Application EUI, que s’obtenen des de l’aplicació mòbil Milesight Toolbox. 

És important assegurar-se que el Device Profile associat al sensor ja estigui creat prèviament. En cas de no disposar-ne, més endavant en aquest annex s’explica detalladament el procediment per crear-ne un de nou. 


**Il·lustració 85:** Sensor a Chirpstack Pas 6 

96

<!-- pàgina 104 -->

Annexes 


Un cop completat el formulari i fet clic a Submit, es mostra una nova pantalla on cal generar una Application Key (App Key). Aquesta clau es pot crear automàticament mitjançant l’opció disponible just al costat del camp MSB. 

Un cop generada, cal copiar exactament la clau mostrada i introduir-la manualment a l’aplicació mòbil Milesight Toolbox, substituint la que hi apareix per defecte. Aquesta operació és necessària per garantir la sincronització correcta entre el dispositiu i la plataforma ChirpStack. 


**Il·lustració 86:** Sensor a Chirpstack Pas 7 

Un cop introduïda l’Application Key a l’aplicació mòbil, cal prémer el botó “Write” per desar els canvis, escanejar de nou el dispositiu per última vegada i, finalment, fer clic a “Submit” a la plataforma ChirpStack per completar el registre del dispositiu. 

Amb aquests passos, el sensor Milesight EM300-TH queda correctament enllaçat amb el servidor ChirpStack i comença a enviar dades a través de la xarxa LoRaWAN. 

97

<!-- pàgina 105 -->

Annexes 


#### **Device profile:** 

Per tal de poder donar d’alta un dispositiu a la plataforma ChirpStack, és imprescindible haver creat prèviament el seu perfil de dispositiu corresponent. 

Per iniciar aquest procés, cal accedir a la pestanya “Device Profiles” del menú lateral i fer clic a l’opció “Add Device Profile”. 


<!-- Start of picture text -->
Il·lustració 87:  Device Profile Pas 1<br>Il·lustració 88:  Device Profile Pas 2<br><!-- End of picture text -->

Un cop completats els camps requerits del formulari, tal com es mostra a la imatge, cal fer clic a “Submit” per guardar el perfil del dispositiu. 

Tot seguit, s’ha d’accedir a la secció “Codec” dins del mateix perfil per introduir el codi que permet decodificar les trames rebudes pel sensor i convertir-les en valors comprensibles. 

98

<!-- pàgina 106 -->

Annexes 


**Il·lustració 89:** Device Profile Pas 3 

El codi és el següent: `function Decode(fPort, bytes) { var decoded = {}; for (var i = 0; i < bytes.length;) { var channel_id = bytes[i++]; var channel_type = bytes[i++]; // BATTERY if (channel_id === 0x01 && channel_type === 0x75) { decoded.battery = bytes[i]; i += 1; } // TEMPERATURE else if (channel_id === 0x03 && channel_type === 0x67) { decoded.temperature = readInt16LE(bytes.slice(i, i + 2)) / 10; i += 2; } // HUMIDITY else if (channel_id === 0x04 && channel_type === 0x68) { decoded.humidity = bytes[i] / 2;` 

99

<!-- pàgina 107 -->

Annexes `i += 1; } else { break; } } return decoded; } // Funció per llegir valors de 2 bytes (Little Endian) function readUInt16LE(bytes) { var value = (bytes[1] << 8) + bytes[0]; return value & 0xffff; } // Conversió a signed integer function readInt16LE(bytes) { var ref = readUInt16LE(bytes); return ref > 0x7fff ? ref - 0x10000 : ref; }` 

De totes les opcions disponibles en el formulari de creació del perfil, només és necessari especificar el mètode de join del dispositiu, seleccionant entre les opcions OTAA (OverThe-Air Activation) o ABP (Activation By Personalization), segons el tipus de sensor utilitzat. 

Un cop configurat aquest paràmetre, es fa clic a “Submit” i el Device Profile queda creat correctament, quedant llest per associar-lo a nous dispositius del mateix model. 

100

