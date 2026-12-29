---
id: "doc--contractes-convenis-i-subvencions--relacio-de-contractes--licitacions-en-tramit-perfil-de-contractant--04bfc6"
tipus: "pagina-sede"
classe: "document"
seccio: "contractes-convenis-i-subvencions/relacio-de-contractes/licitacions-en-tramit-perfil-de-contractant"
municipi: "17013"
titol: "SISÈ EXERCICI - PROVA INFORMÀTICA"
url: "https://begur.eadministracio.cat/preview-document/2025d343-97bf-4ad3-a11b-4ee095a588e9"
pdf: "https://begur.eadministracio.cat/preview/pdf/SwMxWWwkKzvjlkYGh4paJhl_zs2Y4sehALojBY1-u1bcOFOeWmtuzxm-vjbA3F8-QEMntqWck2--gaJYZxYU1WxBcahb6P1Bdm4H3A-xDMz4e1wI0eORlOJ2mt7jiUV4Ov9ToDdtq-D35-2wK0T7Ri8Mw-H0CjB4Ak1SYLjEBz0.pdf"
pagines: 2
paraules: 956
extraccio: "ocr"
motor: "6"
---
<!-- pàgina 1 -->

Prova d'Excel (60 minuts)

Tenim 2 fulls, un amb les dades dels TITULARS i un altre amb el RESUM, on s'hauran de
realitzar la majoria de les operacions que us demanem.

En el full TITULARS:

DP PR EN

S'haurà de calcular els Metres Líneals de Façana Computable (columna J)

Ala casella B59, s'hi haurà de calcular el 1090 del pressupost.

Ala B60, la quantitat a repartir entre els TITULARS

A la casella B62, els Metres lineals de Façana computable

Ala B63, el preu del metre lineal (depèn de la quantitat a repartir entre els TITULARS)
Les caselles que calguin han de tenir format moneda i amb 2 decimals

(això de moment, després hi tornarem)

En el full RESUM:

10.

Ala casella F2, hi haurà d'aparèixer la data actual, centrada i amb el format dd-mm-aaaa

A la casella A6 hi haurà d'haver una validació de dades en el que aparegui el llistat, en
un desplegable, dels UTM que hi havia al full TITULARS

A la casella B6 ha d'aparèixer amb una funció BUSCARV(CONSULTAV),
automàticament, els COGNOMS corresponents a l'UTM de la casella A6. Aquesta
fórmula s'haurà de copiar a les caselles corresponents al NOM, a la FINCA", al PROP

i a METRES LINEALS DE FAÇANA. Es valorarà la utilització de referències relativa i/o
absoluta.

FINCA: A la casella E6, ha de sortir l'adreça i a sota el codi postal amb la població
separats per un guionet. La funció que deixa fer el salt de línia és CARACTER(10)

La columna F (40 PROP) ha de tenir format percentatge (90) i 2 decimals

Columnes G (MI Façana) amb 2 decimals.

A la casella H6 (MI computable), s'hi ha de fer el càlcul del PROP i MI façana, ha de
tenir 2 decimals

A la casella 16 hi sortirà la quota corresponent de MI computable i el preu que hi havia
a la casella B63 del full TITULARS.

Columna I (Quota), calcular la quota a pagar i amb format moneda i 2 decimals

A la columna TITULAR hi ha d'aparèixer els cognoms i el nom (separats per una coma i
un espai)

COGNOMS, NOM Exemple: GUBERT PIJOAN, JOSEP MARIA

<!-- pàgina 2 -->

Prova d'Excel (60 minuts)

11. El rang A6:16, s'haurà de copiar 14 caselles avall (fins a la fila 20) i canviar els UTM de
cada fila per veure que els valors es modifiquen). En el moment d'emplenar pot sortir
un error amb el text £N/A a les caselles. A l'emplenar la columna A ja es solucionarà
"el problema". Es valorarà positivament el fet que no aparegui aquest error.

12. Si "entrem" un UTM ja entrat anteriorment, aquests repetits han de quedar marcats
amb un fons vermell.

13. Es valorarà un format de les caselles semblant a l'exemple

Tornant al full TITULARS

1. Ordenar (tot alhora) el full, primer per PROVÍNCIA/PAÍS, llavors, si coincideixen, per
MUNICIPI i, si encara hi ha més coincidències, per COGNOMS del TITULAR. El municipi

ha de tenir ordre descendent. Els altres, ordre ascendent.
2. Fixarla fila 1 i la columna A perquè al moure'ns amunt-avall, esquerra-dreta, quedin

sempre visibles

Finalment, desar el document resultant amb protecció d'escriptura amb la contrasenya
Begur2023

El resultat final del full RESUM hauria de ser semblant a aquest:

Es A L mn C o E F G H i
3
4
TITULAR FINCA (ADREÇA TRIBUTÀRIA MI
4 PRO 2
5 em COcNoMS NOM (COGNOMS. NOM) AMB CP i MUNICIPI) ES Lacanal Computabt Daueta
2986302€G147650003MI TALHA Azl2 TALHA, AZIZ Emirats ació so004 — 18,60 9,80 204,97€
6 08223 - TERRASSA
/ RIERA, 17
7464309EG1476500016L HARATTI OTRIMANE HARATTI, OTHMANE ig Se SO004— 46,30 2315 477,08€
7 17255 - SEGUR
A. Ri i 2
Go 7585103EG147ENOOOLR CABRERA VIDAL MARIA ESTNERVIN CABRERA VIDAL, MARIA EST Tre pea 3: 38,886 — 29,83 1160 235,02€
aca S cir, CÍRIERA 47 1r2a . .
1464309EG147650002HI EL XHAMLICAI — ABDESSAMAD — EL RHAMLICHI, ABDESSAM, SO 004 — 46,30 2315 477,09€
El 17255 - SEGUR
c A RIERA, 2 5
7465110EG1476NO0OSQ' MELO SILVERIO— FAUSTOELISEO —MELO SILVERIC, FAUSTO EL CTRA. SA RIERA, 23 bas. Ga s0004 — 41,00 2050 422,48€
10 08036 - BARCELONA
CTRA. SA RIERA, 29 S
765107EG1876NO002XI EL ARABI BOUBAX MOHAMED EL ARABI BOUBANRA, MOH CTRA SA RIERA, 28 SM 63 100005. — 19,50 19,50 401,87€
Li 17257 -TORROELLA DE MONTGRI
R 2
7484308EG147€50003J0 PULGARIN PUIG SILVIA PULGARINPUIG, Silva — C/ RIERA 17 Zn la S0008— 46,80 2345 477,08€
3 O8960-5. JUST DESVERN
a 4 A. SA RIERA, Z'
a 146S107EG1476NOOOSZE GÓMEZ PÉREZ — JOSERMARIA — GÓMEZ PÉREZ, JOSEP MARI CTRA SA RIERA, 29 Dxs. 33 8.334 — 2156 180 3703€
3 01657 -IVALRAIN
quo 1885110EG147ENOD24A) MARTÍNEZ PINO XARENTATIANA MARTÍNEZ PINO, XAREN Ta Can an eL TSMI2S 100005 — 42,50 42,50 875,87€
7538.
3
1865107EG1376NOOD1X PARRATORRES — CARLOSARTURO PARRATORRES, CARLOSAR CTRA SA RIERA, 29SM 13 190,00 — 18,50 19,50 401,87€
5 08022 - BARCELONA
. 3
7465110EG1476NODOSZE MOLINA LÓPEZ — LUIS FERNANDO MOLINALÓPEZ, LUÍS FERNS CTRA SA RIERA, 23 bas. Sa 33336 — 37,00 12,33 25417€
16 08008 - BARCELONA
- es C/ RIERA, 1V -
7464315EG147650001LU BENHADDOU— ZAXARIA BENMADDOU, ZARARIA 100,00 — 20,24 20,24 41712€
Lli 17255 -SEGUR
R 2
7465110EG1476N000481 ZAIAN AHMED ZAIAN, AHMED CTRA SAR tas 100004 — 38,50 39,50 814,04€
18 08017 - BARCELONA
FA
7465108EG1476N0001EX FERRIOL COMADII ESTHER FERRIOL COMADIRA, ESTHE Cr RA SA RIERA, 27 100,00 — 36,30 36,30 748,10€
18 O8008 - BARCELONA
CTRA. S$ 2
7465107EG1476N0002X1 EL ARABI BOUBAX MOHAMED EL ARABI BOUBAXRA, MOH. CTRA. 34 RIERA, 29 SM 62 100004 — 19,50 18,50 401,87€

17257 - TORROELLA DE MONTGRI

