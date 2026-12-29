---
id: "doc--informacio-institucional-i-organitzativa--empleats-publics--convocatories-de-personal--eb0c91"
tipus: "pagina-portal"
classe: "document"
seccio: "informacio-institucional-i-organitzativa/empleats-publics/convocatories-de-personal"
municipi: "17089"
titol: "Graella de correcció prova pràctica"
url: "https://seu-e.cat/documents/27933/10300523/Graella+pra+30/c46b8c93-e7c7-470c-8b3b-9453ec113797"
pdf: "https://seu-e.cat/documents/27933/10300523/Graella+pra+30/c46b8c93-e7c7-470c-8b3b-9453ec113797"
pagines: 7
paraules: 1838
extraccio: "text-natiu"
motor: "6"
---
<!-- pàgina 1 -->

# **<u>GRAELLA DE CORRECCIÓ PART PRÀCTICA. 2ON EXERCICI DE LA FASE D’OPOSICIÓ</u>** 

Aquest exercici que en la seva totalitat puntua com a màxim 35 punts, està composat de 2 exercicis pràctics, cadascun valorat amb 35 punts, dins dels quals s’especifica el valor de cada part i dels quals s’ha d’escollir només un. 

Aquesta prova pràctica, com la teòrica, és obligatòria i eliminatòria. La puntuació d’aquesta part de l’oposició es sumarà a la puntuació obtinguda en la part teòrica sempre i quan s’obtingui una puntuació mínima de 17,5 punts. Per superar la fase d’oposició, l’aspirant ha d’obtenir entre les dues parts, la teòrica i la pràctica , una puntuació mínima de 35 punts, 17,5 punts com a mínim a cada prova de l’oposició. 

Aquesta part pràctica s’ha de resoldre dins l’exercici, a l’espai habilitat per fer-ho. Es poden sol·licitar fulls en blanc per fer servir com esborranys. 

El temps màxim per resoldre l’ exercici és de 90 minuts. 

# **<u>EXERCICI 1: Nou edifici de serveis (35 PUNTS TOTALS)</u>** 

**L’Ajuntament de Llagostera ha adquirit un nou edifici a uns 500 metres de la seu principal per ubicar-hi algunes unitats municipals.** 

**A aquest edifici s’ha de proporcionar els mateixos serveis informàtics de connectivitat de xarxa, accés a servidors, wifi, telefonia, seguretat, etc.** 

# **Explica breument** 

**1. Explica com connectaries aquest edifici amb la seu principal. Indica les alternatives, els avantatges i inconvenients de cada opció** 

# **(17 punts )** 

<u>Principalment 3 Opcions de connexió:  Fibra pròpia, WIMAX i fibra de companyia + VPN</u> 

- Fibra pròpia:  Més ràpida, més segura, més estable , costos més alts d’instal·lació ja que  cal passar cable de fibra ( canalització, façanes, etc..), 

- Wimax:  Menys velocitat, menys seguretat, més subjecte a interferències, cal visió directa entre seus, cal instal.lació antenes i bones ubicacions ( façanes, teulades, etc. ) 

- Fibra de companyia + VPN:  Necessita dispositius per fer vpn ( tallafocs, routers,etc. ), dependència de companyia externa, velocitat limitada a la que es contracta, costos mensuals recurrents, menys segura. 

# <u>Puntuació</u> 

- Per cada opció indicada: 2 punts 

- Per avantatges i inconvenients de cada opció : 3 punts, 1 per cada una que es digui 


1

<!-- pàgina 2 -->

- Si s’indica la necessitat d’un mecanisme de backup.  1 punt 

- Terminologia adequada i claredat d’exposició :  1 punt 

**2. Indica quina infraestructura i equipament informàtic necessitaries comptant que el nou edifici està totalment vuit, explicant les característiques bàsiques necessàries de cada component i les configuracions que hi aplicaries (18 punts )** Cablejat estructurat fins a cada punt de treball   >>  Ethernet categoria 6A Preveure punts per altres serveis i dispositius ( càmeres, punts d’accés, impressores, etc.. ) Rack de centralització amb patch panel. Switch  : configurable, capa 3, vlans Mecanismes de connexió a l’edifici principal Punts d’accés per wifi SAI ( UPS )  per protecció d’equips del rack Opcions a tenir en compte: Instal·lació elèctrica de SAI per protegir equips finals Edifici molt gran > tenir línia pròpia de sortida a intenet + tallafocs , tenir racks per plantes Edificis molt crítics > Servidors de backup  ( domini, fitxers, )  Si s’explica la necessitat de tenir cablejat estructurat >  1 punt  Si s’indica la necessitat de punts addicionals > 1 punt 

- Si s’indica CAT6A o altra justificada > 1 punt 

- Si s’explica que les connexions van en un RACK > 1 punt 

- Si es parla de mesures en polzades o en “U” >  1 punt 

- Si es parla de patch panel >  1 punt 

- Si s’indica la necessitat d’un switch > 1 punt 

- Si s’indica que ha de ser de capa 3  gestionable > 1 punt 

- Si s’indica la possibilitat de vlans per diferenciar serveis > 1 punt 

- Si s’esmenta el sistema de connexió a l’edifici central > 1 punt 

- Si s’esmenta la necessitat de SAI >  1 punt 

- Si s’esmenten els punts d’accés WIFI > 1 punt  Si es justifiquen característiques del servei wifi  ( xarxes segmentades, wifi6, encriptació wpa3, gestió centralitzada, logs, etc.. )  >  2 punt 

- Qualsevol altra consideració que es pugui tenir en compte > 3 punts  ( 1 punt per cadascuna ) 

- Terminologia general adequada  i claredat d’exposició > 1 punt

<!-- pàgina 3 -->

# **<u>EXERCICI 2: Incidències (35 PUNTS TOTALS)</u>** 

**La/L’informàtic/a de l'Ajuntament de Llagostera administra la infraestructura informàtica municipal que està formada per diversos servidors Windows Server, un controlador de domini (Active Directory), un servidor DHCP, un servidor d'arxius, un servidor d'impressió i diversos servidors virtualitzats. Els equips dels treballadors utilitzen Windows 10 i Windows 11 i estan distribuïts en diferents edificis municipals connectats mitjançant una xarxa Ethernet corporativa. Durant una jornada laboral es reben diverses incidències. Dona resposta a les qüestions següents:** **<u>Pregunta 1: Una persona usuària indica que no pot iniciar sessió amb el seu compte del domini, mentre que la resta d'usuaris no tenen cap problema. (total 3,5 punts)</u>** 

**Indica: •a) Quin servidor comprovaries primer?** **<mark>(1 punt)</mark> Comentado [mig1]:** Controlador de domini (Active Directory). 

**• b) Quines dues possibles causes podrien provocar aquesta incidència? (1,5 punts) Comentado [mig2]:** Causes: compte bloquejat, deshabilitat, contrasenya caducada, problema de connectivitat o serveis AD 

• **c) Quina eina de Windows utilitzaries per comprovar si el compte està bloquejat? (1 punt) Comentado [mig3]:** Eina: Active Directory Users and Computers. 

# **Criteris de puntuació:** 

**Controlador domini (0,25) + dues causes (0,40) + eina (0,25) + terminologia (0,10).** 

**<u>Pregunta 2: Diversos ordinadors nous no obtenen automàticament una adreça IP. (total 3,5 punts)</u>** 

# **Respon:** 

• **a) Quin servei pot estar fallant? Argumenta la teva resposta(1,5 punts)** Servei DHCP  o la connexió de l’ordinador amb el servei DHCP 

3

<!-- pàgina 4 -->

**• b) Quin comandament utilitzaries des d'un equip Windows per comprovar la configuració IP?** **<u>(1 punt)</u>** ipconfig /all **• c) Quin comandament permet renovar la concessió DHCP? (1 punt)** **<u>Ipconfig /renew</u> Criteris de puntuació: DHCP (0,40) + ipconfig (0,30) + ipconfig /renew (0,20) + terminologia (0,10).** **<u>Pregunta 3: Un usuari indica que pot navegar per Internet però no pot accedir a la carpeta compartida \\SERVIDOR\COMPARTIDA. (total 3,5 punts)</u>** 

# **Indica:** 

**• a) Quines comprovacions faries? (1,5 punts)** Comprovar connectivitat a xarxa, permisos NTFS, dns assignats ( per accedir per nom ) , mirar si el servidor contesta a “pings” **• b) Quins permisos poden impedir l'accés?** **<u>(1 punt)</u>** Permisos de compartició i servidor d'arxius **•c) Quin servidor revisaries? (1 punt) El servidor d’arxius ( SERVIDOR ) Criteris de puntuació: 0,25 punts per cada comprovació correcta.** **<u>Pregunta 4:El servidor físic que allotja diverses màquines virtuals necessita substituir un disc dur. (total 3,5 punts)</u>** 

**Respon: • a)Quin avantatge ofereix la virtualització? (1 punt)** Avantatges: migració, disponibilitat, flexibilitat, estalvi de costos de hardware,

<!-- pàgina 5 -->

- **b)Què és una instantània (snapshot)? (1 punt)** 

Snapshot: instantània de l'estat d'una VM en un moment donat ( memòria, fitxers, etc. ) 

- **c)És una còpia de seguretat? Justifica-ho. (1.5 punts)** 

Seria una còpia perquè pot servir per restaurar la màquina a un estat anterior , sobretot si es fan canvis, però no substitueix una còpia de seguretat donat que no la pots mantenir en el temps. 

# **Criteris de puntuació:** 

**Avantatge (0,40) + snapshot (0,30) + diferència amb backup (0,30).** 

**<u>Pregunta 5:Un/a empleat/da elimina accidentalment una carpeta compartida amb documentació</u>** 

**<u>important. (total 3,5 punts)</u>** 

# **Indica:** 

# **• a) Quin procediment seguiries per recuperar-la? (1 punt)** 

Mirar si hi ha una eina per recuperar-la  o si no, rstaurar des d'una còpia de seguretat recent. 

- **b) Quin tipus de còpia utilitzaries?** **<u>(1 punt)</u>** 

Si hi ha shadow copy o similar aquesta, si no, la darrera que s’hagi realitzat. 

# **• c) Per què és important verificar periòdicament les còpies de seguretat? (1,5 punts)** 

Perquè no té sentit anar fent còpies si no pots garantir al 100% que són correctes, íntegres i complertes. És una operació contemplada com obligatòria a l’Esquema Nacional de Seguretat 

# **Criteris de puntuació:** 

**Restauració (0,40) + tipus còpia (0,30) + justificació (0,30).** 


5

<!-- pàgina 6 -->

# **<u>Pregunta 6: El responsable de seguretat demana revisar el tallafoc. (total 3,5 punts)</u>** 

**Respon: • a) Quina és la funció principal d'un tallafoc? (1 punt)** Filtrar el trànsit que atravessa el tallfocs segons regles  d'entrada/sortida.  Serveixen per aplicar mesures de seguretat i control a les connexions exteriors cap als nostres sistemes i a les dels nostres equips cap a internet **• b) Diferència entre una regla d'entrada i una de sortida. (1,25 punts) Les regles de sortida són les que tenen a veure amb la connexió dels ordinadors cap a fora, per gestionar sobretot sortides a internet, connexió a llocs , etc. Les regles d’entrada controlen les connexions des de fora (internet) cap a la nostra xarxa, per accedir a serveis que oferim ( correu, servidors web, programes, fitxers, etc. )** 

**• c) Per què no és recomanable obrir tots els ports? (1,25 punts) Perquè pot ser una font d’atacs de tota mena, ja que els serveis que hi haurà al darrera poden ser vulnerables. El criteri sempre ha de ser polítiques “zero trust” i obrir només l’estrictament necessari** 

**Criteris de puntuació: Funció (0,40) + regles (0,30) + justificació (0,30).** **<u>Pregunta 7: Un/a treballador/a rep un correu aparentment de Recursos Humans demanant-li les credencials. (total 3,5 punts)</u>** 

# **Indica:** 

**• a) Quin tipus d'atac és?** **<u>(1 punt)</u>** Phishing. **• b) Quines comprovacions faria? (1,5 punts) Revisar el correu i mirar el remitent. Preguntar si ha entrat a algun lloc o introduït credencials. Si ho ha fet, restablir credencials i revisar l’equip.  Mirar al servidor de correu si s’ha enviat a més treballadors. Bloquejar correu o Ip de destí de l’enllaç** 

**• c) A qui comunicaria la incidència? (1 punt)** Als superiors o responsable de seguretat de l’Ajuntament.  En el cas de detectar que s’ha enviar a més usuaris, els avisaria també

<!-- pàgina 7 -->

# **Criteris de puntuació:** 

# **Identificació (0,40) + comprovacions (0,30) + comunicació (0,30).** 

# **<u>Pregunta 8: Segons l'ENS, indica tres mesures relacionades amb la gestió de la configuració segura. (total 3,5 punts)</u>** 

Exemples: actualitzacions dels firmware, pegats de software, antivirus, MFA, control d'accessos, auditories, canvi dels password per defecte, magatzem de logs 

# **Criteris de puntuació:** 

**1,16 punts per cada mesura correcta.** 

**<u>Pregunta 9: Un/a treballador/a no pot signar electrònicament un document.  Indica tres possibles causes. (total 3,5 punts)</u>** 

Exemples: certificat caducat, revocat, AutoFirma o programari de suport no instal·lada, PIN incorrecte, navegador incompatible. 

# **Criteris de puntuació:** 

**1,16 punts per cada causa correcta.** 

**<u>Pregunta 10: Un/a ciutadà/dana no pot presentar una instància per la seu electrònica. Descriu les comprovacions bàsiques abans d'escalar la incidència. (total 3,5 punts)</u>** 

Comprovar certificat, navegador, AutoFirma o programa de suport, connectivitat, estat de la seu i registres. 

# **Criteris de puntuació:** 

**1,16 punts per cada comprovació correcta** 


7

