---
id: "doc--informacio-institucional-i-organitzativa--empleats-publics--convocatories-de-personal--359bd7"
tipus: "pagina-portal"
classe: "document"
seccio: "informacio-institucional-i-organitzativa/empleats-publics/convocatories-de-personal"
municipi: "08221"
titol: "Analista informàtic, A1 (juliol 2025)"
url: "https://seu-e.cat/documents/27734/20803068/PER+2025+67+Analista+inform%C3%A0tic_a%2C+A1+juliol+2025.pdf/becb28ba-1cb5-4ad6-9d8e-d871dc4bc5a5"
data: "2025"
pdf: "https://seu-e.cat/documents/27734/20803068/PER+2025+67+Analista+inform%C3%A0tic_a%2C+A1+juliol+2025.pdf/becb28ba-1cb5-4ad6-9d8e-d871dc4bc5a5"
pagines: 16
paraules: 4153
extraccio: "text-natiu"
motor: "6"
---
<!-- pàgina 1 -->

**CONVOCATÒRIA DEL PROCÉS SELECTIU PER A LA COBERTURA TEMPORAL D’UNA PLAÇA DE TÈCNIC/A SUPERIOR, SUBGRUP A1, ADSCRIT AL LLOC DE TREBALL D’ANALISTA INFORMÀTIC DE LA PLANTILLA DE PERSONAL LABORAL DE LA CORPORACIÓ I CONSTITUCIÓ D’UNA BORSA DE TREBALL. EXP. PER 2025 67** 

# **A.2. Proves d’aptitud** **<u>Primer exercici. Qüestionari tipus test de caràcter teòric</u>** 

D’acord amb la base setena, consistirà a respondre correctament per escrit, en el termini màxim de 60 minuts, a determinar pel tribunal, 20 preguntes, i 5 preguntes més de reserva, d’un qüestionari tipus test amb quatre respostes alternatives, sobre el temari general annex a les bases, de les quals solament una d’elles és correcta. Les respostes errònies i les preguntes que es deixin en blanc, no restaran puntuació. 

Les preguntes addicionals de reserva s’utilitzaran en cas que s’anul·li alguna pregunta, i es convalidaran successivament segons l’ordre en que es presenten en aquest qüestionari. 

La qualificació d’aquest exercici serà de 0 a 10 punts, i la puntuació mínima per la <u>seva superació serà de 5 punts.</u> 

**1. Tens l’adreça IP 172.40.2.1 i decideixes aplicar la màscara de subxarxa 255.255.255.192 (/26). Quina de les següents afirmacions és correcta?** 

      - A) L’adreça de xarxa és 172.40.2.64, l’adreça de difusió (broadcast)  és 172.40.2.127, i el rang d’IPs vàlides és de 172.40.2.65 a 172.40.2.126. 

      - B) L’adreça de xarxa és 172.40.2.0, l’adreça de difusió (broadcast) és 172.40.2.127, i el rang d’IPs vàlides és de 172.40.2.1 a 172.40.2.126. 

      - C) L’adreça de xarxa és 172.40.2.1, l’adreça de difusió (broadcast) és 172.40.2.63, i el rang d’IPs vàlides és de 172.40.2.2 a 172.40.2.62. 

      - D) L’adreça de xarxa és 172.40.2.0, l’adreça de difusió (broadcast) és 172.40.2.63, i el rang d’IPs vàlides és de 172.40.2.1 a 172.40.2.62. 

**2. Tens l’adreça IP 172.40.2.200 amb la màscara de subxarxa /27. Quin és el nombre màxim d’adreces IP útils per a hosts en aquesta subxarxa?** 

      - A) 30 adreces IP útils, amb un rang de 172.40.2.193 a 172.40.2.222 B) 32 adreces IP útils, amb un rang de 172.40.2.194 a 172.40.2.225 C) 62 adreces IP útils, amb un rang de 172.40.2.201 a 172.40.2.262 D) 64 adreces IP útils, amb un rang de 172.40.2.200 a 172.40.2.264 

**3. Tens les següents taules:** 

   - **persones(dni, nom)** 

   - **sueldos(dni, sou)** 

# **Volem obtenir el sou mitjà de totes les persones que tenen almenys dos registres de sou.** 

PER 2025 67 - Pàgina **1** de **16** 

Plaça Verdaguer, 2 08960 – Sant Just Desvern 93 480 48 00 ajuntament@santjust.cat www.santjust.cat

<!-- pàgina 2 -->

# **Quina de les següents consultes SQL estàndard és correcta?** 

A) SELECT p.nom, AVG(s.sou) FROM persones p JOIN sueldos s ON p.dni = s.dni GROUP BY p.dni, p.nom HAVING COUNT(s.sou) >= 2; B) SELECT nom, AVG(sou) FROM persones LEFT JOIN sueldos USING (dni) GROUP BY nom HAVING COUNT(*) > 1; C) SELECT nom, AVG(sou) FROM persones JOIN sueldos ON persones.dni = sueldos.dni WHERE COUNT(sou) >= 2 GROUP BY nom; D) SELECT p.nom, AVG(s.sou) FROM persones p JOIN sueldos s ON p.dni = s.dni WHERE COUNT(s.sou) >= 2 GROUP BY p.nom; 

# **4. Quina de les següents afirmacions és errònia?** 

   - A) A  l’hipervisor  tipus 1, hipervisor també se l’anomena de metall nu o natiu. B) Els sistemes basats en contenidors són hipervisor de tipus 3 

   - C) Els hipervisors tipus 1 són un sistema operatiu en sí mateix, un de molt bàsic sobre el qual s’executen màquines virtuals. 

   - D) Els hipervisors de tipus 2, s'executen com una capa de programari per sobre del sistema operatiu del host Machine 

**5. Tens les següents taules: persones(dni, nom) sueldos(dni, sou, mes) Cada persona pot tenir diversos registres de sou, un per cada mes. Volem obtenir, per a cada persona, el sou del mes actual i el sou mitjà acumulat fins a aquell mes, ordenat cronològicament. Quina de les següents consultes SQL estàndard és correcta?** 

A) SELECT nom, mes, sou, AVG(sou) OVER (ORDER BY mes) AS sou_mitja_acumulat FROM persones JOIN sueldos USING (dni); B) SELECT p.nom, s.mes, s.sou, AVG(s.sou) OVER (PARTITION BY p.nom ORDER BY s.mes ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS sou_mitja_acumulat FROM persones p JOIN sueldos s ON p.dni = s.dni;

<!-- pàgina 3 -->

- C) SELECT p.nom, s.mes, s.sou, AVG(s.sou) OVER (PARTITION BY s.dni ORDER BY s.mes) AS sou_mitja_acumulat 

         - FROM persones p JOIN sueldos s ON p.dni = s.dni; 

      - D) SELECT nom, mes, sou, AVG(sou) OVER (PARTITION BY dni) AS sou_mitja_acumulat FROM persones JOIN sueldos USING (dni); 

**6. Quina de les següents afirmacions sobre XML és correcta?** 

   - A) XML és una extensió, propietària de Xerox d'HTML, que incorpora multicasting 

   - B) XML és una extensió, en format fix, del conegut llenguatge HTML 

   - C) XML és un estàndard per a embeure mòduls d'accés a dades i base de dades en pàgines web creades amb HTML 

   - D) XML és un metallenguatge, que està escrit en SGML i s'usa per a definir altres llenguatges. 

**7. Una GPO es pot utilitzar entre altres per...** 

   - A) Totes les opcions son correctes 

   - B) Per configurar paràmetres de xarxa dels dispositius del domini 

   - C) Per instal·lar una impressora a dispositius dels domini 

   - D) Per configurar paràmetres de escriptori dels dispositius del domini. 

**8. En HTML, la etiqueta que es fa servir per agrupar camps a un formulari es:** 

   - A) <fieldset> 

   - B) <legend> 

   - C) <label> 

   - D) Cap de les anteriors 

**9. Quina afirmació descriu millor la diferència entre dades estructurades i no estructurades en un entorn de Big Data?** 

   - A) Les dades estructurades són visuals i les no estructurades són textuals 

   - B) Les dades estructurades segueixen un format predefinit com taules, mentre que les no estructurades poden incloure vídeos, àudios o textos lliures 

   - C) Les dades no estructurades són més fàcils d’analitzar 

   - D) Les dades estructurades no es poden emmagatzemar en sistemes distribuïts 

**10. Quin dels següents marcs normatius estableix els drets i deures de la ciutadania en les seves relacions electròniques amb les administracions públiques, així com els principis del procediment administratiu digital?** 

   - A) Llei 9/2017, de Contractes del Sector Públic 

   - B) Llei 40/2015, de Règim Jurídic del Sector Públic 

   - C) Llei 39/2015, del Procediment Administratiu Comú de les Adm. Pub. D) Reglament (UE) 910/2014 (eIDAS)

<!-- pàgina 4 -->

**11. Quina combinació de serveis seria més adequada per garantir la identificació, tramitació i notificació electrònica en un ajuntament?** 

   - A) idCAT, e-TRAM, e-NOTUM 

   - B) T-CAT, Dropbox, WhatsApp 

   - C) eFACT, VALID, Google Drive 

   - D) idCAT, eFACT, e-SET 

**12. Quin és el resultat d’aquest codi en Java? “** 

**public class Exemple { public static int comptarDigits(String str) { if (str.length() < 0) return 0; char c = str.charAt(0); int suma = Character.isDigit(c) ? 1 : 0; return suma + comptarDigits(str.substring(1)); }** 

- **public static void main(String[] args) { System.out.println(comptarDigits("abc123"));** 

**}** 

**} “** A) 3 B) 1 C) 2 D) Error en execució 

**13. Quin servei al núvol és més adequat per a desenvolupadors que volen crear aplicacions sense gestionar la infraestructura subjacent?** A) SaaS B) IaaS C) PaaS 

D) DaaS 

**14. Quin organisme va ser creat per regular el mercat de les telecomunicacions a Espanya durant el procés de liberalització?** 

A) CNMC B) CMT C) FEMP D) Red.es 

**15. Quin format és adequat per a la publicació de dades obertes?** A) CSV B) DOCX C) PDF escanejat D) TXT amb contrasenya

<!-- pàgina 5 -->

# **16. La TCAT de pseudònim:** 

   - A) És un certificat de signatura electrònica avançada i reconeguda per a l’ús en aplicacions i serveis, per aquest motiu no s’associa a un titular concret. 

   - B) S’accepta per a qualsevol ús en el qual el treballador o empleat públic, en el seu dret de per protecció de dades personals, decideix ocultar-les. 

   - C) És exclusiva per a determinats col·lectius com per exemple aquells que realitzen actuacions sobre informació classificada o defensa nacional. 

   - D) Només pot ser utilitzada pels Funcionaris d’Administració Local amb Habilitació de Caràcter Nacional. 

**17. Quin dret introdueix el RGPD que pot afectar la reutilització de dades?** A) Dret a la informació pública. 

   - B) Dret a la portabilitat de dades. 

   - C) Dret a la propietat intel·lectual. 

   - D) Dret a la transparència institucional. 

**18. ¿Quina de les següents opcions recull l'especificació de VLANs?** A) IEEE 802.1ac 

   - B) IEEE 802.1s 

   - C) IEEE 802.1Q 

   - D) IEEE 802.1w 

# **19. Quina d’aquestes afirmacions NO és certa sobre un SOC?** 

   - A) Aïllar màquines compromeses. 

   - B) Executa accions de mitigació directament. 

   - C) Iniciar processos d’anàlisi forense després d’un incident. 

   - D) Bloqueja IPs malicioses. 

**20. Quina d’aquestes definicions de funcions en C és incorrecta?** A) int suma(int a, int b) { return a + b; } 

   - B) void mostrarMissatge() { printf("Hola món!\n"); } 

   - C) float dividir(int a, int b) { return a / b; } 

   - D) char primeraLletra(char *paraula) { return paraula[0]; }

<!-- pàgina 6 -->

# **<u>PREGUNTES DE RESERVA</u>** 

# **21. Quin inconvenient pot tenir el sistema DAS en comparació amb NAS o SAN en entorns amb múltiples servidors?** 

   - A) Requereix configuració complexa de xarxa 

   - B) No permet compartir fàcilment l’emmagatzematge entre dispositius 

   - C) Té un rendiment inferior en lectura/escriptura 

   - D) No és compatible amb sistemes operatius moderns 

**22. Quin estàndard del W3C defineix la descripció de serveis web?** 

   - A) HTML 

   - B) WSDL 

   - C) REST 

   - D) JSON 

**23. Quina de les següents opcions descriu millor el model IaaS?** 

   - A) Proporciona aplicacions completes a través d’internet. 

   - B) Ofereix eines de desenvolupament i entorns d’execució. 

   - C) Proporciona recursos com servidors, emmagatzematge i xarxes. 

   - D) És un servei exclusiu per a usuaris finals. 

**24. Quin és el resultat d’aquest codi en JavaScript** 

**“** 

**function funcio_a(str) { if (str === "") return ""; const primer = /\d/.test(str[0]) ? '*' : str[0]; return primer + funcio_a(str.slice(1)); }** 

# **console.log(funcio_a("abc123"));** 

**“** 

   - A) abc123 B) abc*** 

   - C) ***abc 

   - D) a*b*c*1*2*3 

**25. Quina d'aquestes adreces IP NO és una IP privada?** 

A) 192.168.1.1 B) 10.133.1.1 C) 172.33.1.1 D) 172.16.1.1

<!-- pàgina 7 -->

# **Segon exercici: Prova de caràcter pràctic:** 

D’acord amb la base setena, la prova pràctica consistirà en el desenvolupament en profunditat per escrit d’un o més supòsits o proves pràctiques, proposats pel tribunal que versaran sobre matèries incloses en el temari específic que acompanya a aquestes bases i/o relacionades directament amb les funcions a realitzar en el present lloc de treball, descrites en la base segona. 

La durada màxima d’aquesta prova s’estableix en 2 hores, a criteri del tribunal, que podrà establir una durada inferior. Si el tribunal ho considera adient, les persones aspirants hauran de llegir la prova davant del tribunal qualificador, que està facultat per fer preguntes sobre qüestions objecte de la prova. El tribunal haurà de valorar la correcció del raonament, la solució proposada, la capacitat de redacció del/de la aspirant, el marc legal aplicable i les aportacions que es facin per a la millora de les activitats de l’àmbit de gestió concret i de l’organització en general. 

Aquesta prova es valorarà amb una puntuació màxima de 40 punts i seran eliminades les persones aspirants que no aconsegueixin un mínim de 20 punts. 

El tribunal ha preparat i consensuat dos casos, ambdós de caràcter obligatori, cadascun dels quals es valorarà amb una puntuació màxima de 20 punts. 

Teniu 2 hores per a completar les dues preguntes. 

# **Pregunta 1** 

Descriu quins són els requisits mínims que ha de complir una política de seguretat segons l'Esquema Nacional de Seguretat (ENS). Afegeix exemples concrets aplicables a un ajuntament. 

|**Ítems a avaluar**|**Puntuació**|
|---|---|
|1. Identificació del marc legal|2 punts|
|2. Descripció dels requisits mínims i exemples|16 punts|
|3. Claredat i estructura|1 punt|
|4. Capacitat d’anàlisi i aplicació|1 punt|


# **Pregunta 2– Xarxa d’un ajuntament amb diverses seus** 

# **Context:** 

Un ajuntament disposa de diverses seus municipals distribuïdes pel territori. L’edifici principal acull 15 treballadors amb ordinadors connectats per cable a la xarxa local. També hi ha una sala de reunions amb accés a internet sense fils per a dispositius

<!-- pàgina 8 -->

mòbils. Els treballadors poden accedir remotament als seus recursos des de fora de l’ajuntament. 

A més, el municipi compta amb una comissaria de policia local amb 6 treballadors i 6 ordinadors. Aquest edifici està connectat amb l’ajuntament mitjançant una connexió de fibra òptica pròpia. Les dades gestionades per la policia són sensibles i no poden ser accessibles per la resta d’usuaris municipals. 

Hi ha altres dues oficines municipals connectades a través de connexions de fibra òptica d’operadors externs. Finalment, el municipi disposa de 6 càmeres de videovigilància situades a diferents punts del poble, les quals es connecten a través de xarxa mòbil 4G i transmeten dades cap a la comissaria. 

# **Enunciat de la pregunta:** 

Dibuixa un esquema de la xarxa que doni resposta a aquest escenari i descriu detalladament com hauries de configurar els diferents espais de treball i comunicació per garantir la seguretat de les dades, especialment les de la policia. Tingues en compte la necessitat de separar els diferents serveis, protegir l’accés remot, controlar l’accés a internet i assegurar la privacitat de les dades transmeses per les càmeres. Justifica les teves decisions tècniques i organitzatives. 

|**Ítems a avaluar**|**Puntuació**|
|---|---|
|Esquema de xarxa|4 punts|
|Separació de serveis|4 punts|
|Accés remot segur|3 punts|
|Protecció de dades de videovigilància|3 punts|
|Control d’accés i segmentació|3 punts|
|Justificació tècnica|3 punts|

<!-- pàgina 9 -->

# **RESPOSTES SEGON EXERCICI: PROVA DE CARÀCTER PRÀCTIC** 

# **Pregunta 1. Criteris de correcció** 

|**Ítem a avaluar**|**Descripció**|**Puntuació**|
|---|---|---|
|1. Identificació del<br>marc legal|Esmenta correctament el Reial decret 311/2022 i<br>l’ENS com a referència normativa.|2 punts|
|2. Descripció dels<br>requisits mínims i<br>exemples|Inclou requisits com: organització de la seguretat,<br>gestió de riscos, control d’accés, protecció de la<br>informació, continuïtat de l’activitat, resposta a<br>incidents, etc. Amb els seus respectius exemples.|16 punts|
|3.<br>Claredat<br>i<br>estructura|Resposta ben organitzada, amb llenguatge clar i<br>adequat.|1 punt|
|4. Capacitat d’anàlisi<br>i aplicació|Aporta exemples o reflexions sobre l’aplicació<br>pràctica dels requisits.|1 punt|


**Resposta model** : Requisits mínims de la política de seguretat segons l’ENS 

El Reial decret 311/2022, de 3 de maig, deroga el Reial decret 3/2010, de 8 de gener, que regulava anteriorment l'Esquema Nacional de Seguretat (ENS) en l'àmbit de l'Administració Electrònica. 

Segons el Reial decret 311/2022, que regula l'Esquema Nacional de Seguretat (ENS), la política de seguretat de les entitats públiques ha d’establir-se aplicant una sèrie de requisits mínims que garanteixin la protecció adequada dels sistemes d’informació i dels serveis que aquests suporten. Aquests requisits són essencials per assegurar la confidencialitat, integritat, traçabilitat, autenticitat i disponibilitat de la informació. 

# 1. Organització i implantació del procés de seguretat 

Cal definir una estructura clara de responsabilitats dins de l’organització. Per exemple, designar un Responsable de Seguretat i crear un Comitè de Seguretat que supervisi el compliment de les polítiques. Exemple: En un ajuntament, això pot implicar assignar rols específics als tècnics TIC i establir protocols d’actuació. 

# 2. Anàlisi i gestió dels riscos 

S’ha de dur a terme una anàlisi de riscos per identificar amenaces i vulnerabilitats. Això permet aplicar mesures de protecció adequades. En resum: identificar, analitzar i tractar els riscos que poden afectar la informació. 

Exemple: Fer una anàlisi de riscos anual per detectar vulnerabilitats en els sistemes d’informació. 

# 3. Gestió del personal 

Assegurar que el personal estigui format i sigui conscient de les seves responsabilitats en matèria de seguretat. 

Exemple: Fer formacions anuals sobre ciberseguretat per als treballadors públics.

<!-- pàgina 10 -->

# 4. Professionalitat 

Garantir que les persones responsables de la seguretat tinguin la qualificació adequada. 

Exemple: Contractar tècnics amb certificacions com ISO 27001 o CISSP. 

5. Autorització i control dels accessos 

Controlar qui pot accedir a la informació i sota quines condicions. Exemple: Implantar un sistema d’autenticació amb doble factor per accedir a dades sensibles. 

6. Protecció de les instal·lacions 

Protegir físicament els llocs on es troba la infraestructura crítica. 

Exemple: Control d’accés amb targetes i càmeres de seguretat als CPDs. 

7. Adquisició de productes i serveis de seguretat 

Garantir que els productes i serveis adquirits compleixin els requisits de seguretat. Exemple: Contractar serveis de núvol que compleixin amb l’ENS. 

8. Mínim privilegi 

Donar als usuaris només els permisos estrictament necessaris. 

Exemple: Un administratiu només pot accedir a les dades del seu departament. 

9. Integritat i actualització del sistema 

Mantenir els sistemes actualitzats i protegits contra manipulacions. Exemple: Aplicar pegats de seguretat mensualment. 

10. Protecció de la informació emmagatzemada i en trànsit Assegurar la confidencialitat i integritat de la informació. Exemple: Xifrar els correus electrònics amb informació personal. 

11. Prevenció davant altres sistemes interconnectats Controlar les connexions amb altres sistemes per evitar riscos. Exemple: Utilitzar tallafocs i zones DMZ per a sistemes externs. 

12. Registre de l’activitat i detecció de codi maliciós Monitorar l’activitat i detectar possibles amenaces. Exemple: Utilitzar sistemes SIEM per registrar i analitzar esdeveniments. 

13. Gestió d’incidents de seguretat 

Tenir protocols per detectar, respondre i recuperar-se d’incidents. Exemple: Disposar d’un pla de resposta davant un atac de ransomware. 

14. Continuïtat de l’activitat 

Garantir que els serveis essencials continuïn funcionant en cas d’incident. Exemple: Tenir un pla de continuïtat amb còpies de seguretat fora de línia. 

15. Millora contínua del procés de seguretat 

Revisar i millorar constantment les mesures de seguretat. 

PER 2025 67 - Pàgina **10** 


de **16**

<!-- pàgina 11 -->

Exemple: Fer auditories anuals i implementar les recomanacions.1. Organització de la seguretat 

**Pregunta 2– Criteris de correcció** 

|**Ítem a avaluar**|**Descripció**|**Puntuació**|
|---|---|---|
|Esquema de xarxa|Representació clara i coherent de la topologia de<br>xarxa amb seus, connexions i serveis.|4 punts|
|Separació de<br>serveis|Proposta de separació entre serveis generals i<br>serveis sensibles com els de la policia.|4 punts|
|Accés remot segur|Solució per permetre el teletreball de forma segura<br>i controlada.|3 punts|
|Protecció de dades<br>de videovigilància|Mesures per garantir la privacitat i integritat de les<br>dades de les càmeres.|3 punts|
|Control d’accés i<br>segmentació|Propostes per limitar l’accés entre usuaris i serveis<br>segons el seu rol.|3 punts|
|Justificació tècnica|Explicació raonada de les decisions preses i<br>coneixement dels riscos.|3 punts|


**Resposta model –** Cas pràctic de xarxa municipal amb requisits de seguretat 

Aquest document presenta una resposta valida per al cas pràctic plantejat sobre la infraestructura de xarxa d’un ajuntament amb diverses seus interconnectades, amb requisits específics de seguretat, privacitat i accés remot. La proposta inclou un esquema de xarxa, descripció dels elements, mesures de seguretat i justificació tècnica. Cal dir que hi han mes opcions correctes, aquesta es una.

<!-- pàgina 12 -->

# A. Esquema de la xarxa 


- B. Descripció dels elements de la xarxa 

# 1. Router 

- Funció: Connecta la xarxa local (LAN) amb internet o amb altres seus remotes. 

- Ubicació: A cada edifici (Ajuntament, Comissaria, Oficines). 

- Funcions addicionals: Pot gestionar VPNs site-to-site i controlar el trànsit entre xarxes. 

# 2. Firewall 

- Funció: Controla el trànsit entrant i sortint, bloquejant connexions no autoritzades. 

- Ubicació: A l’Ajuntament (centralitzat) i policia per seguretat. 

- Funcions addicionals: Segmentació de xarxes, inspecció profunda de paquets, detecció d’intrusions (IDS/IPS).

<!-- pàgina 13 -->

3. Switch  gestionable 

   - Funció: Connecta dispositius dins de la LAN i  permet crear VLANs per segmentar la xarxa. 

   - Ubicació: A cada edifici amb múltiples dispositius (Ajuntament, Comissaria). 

   - Funcions addicionals: Qualitat de servei (QoS), monitoratge de trànsit, control d’accés per port. 

4. Punt d’accés Wi-Fi (Access Point) 

   - Funció: Proporciona connexió sense fils a dispositius mòbils. 

   - Ubicació: A la sala de reunions de l’Ajuntament. 

   - Funcions addicionals: VLAN per separar el trànsit Wi-Fi del trànsit de la LAN, autenticació segura (WPA3). 

5. Servidor VPN 

   - Funció: Permet connexions remotes segures dels treballadors i connexions entre seus. 

   - Ubicació: A l’Ajuntament (centralitzat). 

   - Funcions addicionals: Autenticació multifactor (MFA), registre de connexions, xifrat de dades. 

6. Càmeres IP amb connexió 4G 

   - Funció: Capturen vídeo i el transmeten a la comissaria. 

   - Ubicació: Repartides pel municipi. 

   - Funcions addicionals: Connexió segura via túnel VPN cap a la comissaria, xifrat de transmissió. 

7. Servidor de fitxers / serveis 

   - Funció: Emmagatzema, gestiona dades dels treballadors . 

   - Ubicació: A l’Ajuntament i a la Comissaria (separats). 

   - Funcions addicionals: Control d’accés per rols, còpies de seguretat, xifrat en repòs. 

8. Sistema de monitoratge i registre (SIEM) 

   - Funció: Supervisa l’activitat de la xarxa i genera alertes de seguretat. 

   - Ubicació: Centralitzat a l’Ajuntament. 

   - Funcions addicionals: Anàlisi de logs, detecció d’anomalies, informes de compliment normatiu. 

9. Connexions de fibra òptica 

   - Funció: Interconnecten edificis amb alta velocitat i baixa latència. 

   - Tipus: 

- Fibra pròpia: Entre Ajuntament i Comissaria (més segura). 

- Fibra d’operadors: Per a oficines municipals (requereix VPN).

<!-- pàgina 14 -->

- C. Mesures de seguretat recomanades 

   1. Segmentació de xarxa 

      - VLANs per separar: 

         - Xarxa administrativa (ordinadors de treballadors) 

         - Xarxa Wi-Fi (convidats o dispositius mòbils) 

         - Xarxa de la comissaria (completament aïllada) 

         - Xarxa de videovigilància 

      - Routing i ACLs (Access Control Lists) per evitar que les VLANs puguin comunicar-se entre si si no és necessari. 

   2. Connexió entre edificis 

      - Fibra pròpia entre Ajuntament i Comissaria: canal segur i dedicat. 

      - Fibra d’operadors externs per a altres oficines: ús de VPN site-to-site per protegir les dades en trànsit. 

   3. Accés remot 

      - Implementació d’una VPN amb autenticació multifactor (MFA) per als treballadors que accedeixen des de fora. 

      - Limitació d’accés segons rols i horaris. 

   4. Wi-Fi 

      - Xarxa Wi-Fi separada per a convidats i dispositius mòbils. 

      - Protecció amb WPA3, autenticació per certificat o portal cautiu. 

      - No accés directe a la LAN interna. 

   5. Comissaria de Policia 

      - Xarxa completament separada (idealment amb firewall dedicat). 

      - Xifrat de dades en repòs i en trànsit. 

      - Control d’accés estricte: només personal autoritzat. 

      - Monitoratge de logs i sistemes d’intrusió (IDS/IPS). 

   6. Càmeres de videovigilància 

      - Connexió 4G amb túnel VPN cap a la comissaria. 

      - Xifrat de les transmissions (TLS/IPSec). 

      - Accés restringit només des de la comissaria. A traves un switch layer 3 que permet establir la seguretat d’accés, amb una combinació de ACL’s i VLAN’s,  amb permís només a les maquines de la policia vers als servidors de video vigilancia.

<!-- pàgina 15 -->

# 7. Altres mesures 

- Firewall centralitzat per controlar el trànsit entre VLANs i cap a internet. 

- Antivirus i EDR als dispositius. 

- Còpies de seguretat regulars i emmagatzematge segur. 

- Política de contrasenyes fortes i MFA. 

- Formació de personal en ciberseguretat. 

# D. Justificació Tècnica 

- Segmentació evita que una vulnerabilitat en una part de la xarxa afecti la resta. 

- VPN i xifrat protegeixen dades sensibles en trànsit. 

- Separació de la comissaria és clau per protegir dades policials. 

- Control d’accés i monitoratge permeten detectar i prevenir incidents.

<!-- pàgina 16 -->

Amb aquesta resposta i els ítems a valorar la conclusió es la següent: 

|**Ítem a**|**Descripció**|**Puntuació**|**Avaluació de la**|
|---|---|---|---|
|**avaluar**||**màxima**|**proposta**|
|**Esquema**<br>**de xarxa**|Representació clara i<br>coherent de la|2 punts|✔️Esquema visual<br>generat amb seus,|
||topologia de xarxa amb<br>seus, connexions i<br>serveis.||connexions, dispositius i<br>segmentació.|
|**Separaci**<br>**ó de**|Proposta de separació<br>entre serveis generals i|2 punts|✔️Xarxa de la<br>comissaria|
|**serveis**|serveis sensibles com<br>els de la policia.||completament separada<br>amb firewall dedicat i<br>VLANs.|
|**Accés**|Solució per permetre el|1.5 punts|✔️VPN amb|
|**remot**|teletreball de forma||autenticació multifactor i|
|**segur**|segura i controlada.||control d’accésper rols.|
|**Protecció**<br>**de dades**|Mesures per garantir la<br>privacitat i integritat de|1.5 punts|✔️Connexió 4G amb<br>túnel VPN cap a la|
|**de**<br>**videovigi**<br>**lància**|les dades de les<br>càmeres.||comissaria, xifrat<br>TLS/IPSec.|
|**Control**|Propostes per limitar|1.5 punts|✔️VLANs, ACLs, firewall,|
|**d’accés i**|l’accés entre usuaris i||segmentació per rols i|
|**segment**<br>**ació**|serveis segons el seu<br>rol.||dispositius.|
|**Justificac**|Explicació raonada de|1.5 punts|✔️Explicació detallada|
|**ió tècnica**|les decisions preses i<br>coneixement dels<br>riscos.||de cada element, funció i<br>justificació de seguretat.|

