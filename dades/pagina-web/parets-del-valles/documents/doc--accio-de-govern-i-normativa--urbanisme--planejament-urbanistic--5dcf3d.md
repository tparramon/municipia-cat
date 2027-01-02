---
id: "doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--5dcf3d"
tipus: "pagina-web"
classe: "document"
seccio: "accio-de-govern-i-normativa/urbanisme/planejament-urbanistic"
municipi: "08159"
titol: "Projecte part 1-2"
url: "https://www.parets.cat/media/repository/ajuntament/Informacio_oficial/Normativa_urbanistica/Projectes_Municipals_I/Projecte_executiu_Parte1-2.pdf"
pdf: "https://www.parets.cat/media/repository/ajuntament/Informacio_oficial/Normativa_urbanistica/Projectes_Municipals_I/Projecte_executiu_Parte1-2.pdf"
pagines: 20
paraules: 5409
extraccio: "mixt"
motor: "6"
---
<!-- pàgina 1 -->

|**Dictamen tècnic clavegueram a l'Avgda. d'Espanya, (Avgda. Pedra del Diable-c/J.M.Imbert (Parets del Vallès)**|SWMM 5.0 ha modificat lleugerament aquest enfocament de càlcul. Primerament, es realitza|una estimació en l’instant t+Vt de les condicions de flux, cabal i alçada d’aigua Q, H. Aquests|valors són els que denomina<br>_last_<br>_Q_<br>i<br>_last_<br>_H_<br>.||Amb aquests valors es torna a recalcular l’equació aplicada a cada conducte, obtenint|l’anomenat valor nou de cabal, o<br>_nex_<br>_Q_<br>. S’introdueix un mètode de relaxació de manera que es<br>realitzen estimacions de cabal nou, de la forma:|_nex_<br>_last_<br>_nex_<br>_Q_<br>_Q_<br>_Q_<br>u<br>1<br>u<br>3<br>O<br>)<br>1(|Per al valor d’alçada d’aigua al nus, es realitza el mateix per a obtenir un valor nou<br>_new_<br>_H_<br>, i<br>s’aplica el mateix mètode de relaxació per resoldre aquest valor:|_nex_<br>_last_<br>_nex_<br>_H_<br>_H_<br>_H_<br>u<br>1<br>u<br>3<br>O<br>)<br>1(||S’entra a un procés iteratiu, de manera que fins que<br>_new_<br>_H_<br>sigui pròxima a<br>_last_<br>_H_<br>, no es para el<br>procés durant 4 iteracions (valor màxim). La tolerància de càlcul és de 0.005 peus, el que<br>equival aproximadament a 1.5 mil·límetres. El factor de relaxació que s’utilitza en el SWMM 5<br>éu|s= 0,5.||
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|**Dictamen tècnic clavegueram a l'Avgda. d'Espanya, (Avgda. Pedra del Diable-c/J.M.Imbert (Parets del Vallès)**|on L, és la longitud el conducte, i d és el calat màxim que es pot donar a cada secció. A l’inici|del càlcul es revisa si tots els conductes verifiquen aquesta condició, però el propi SWMM en|cas necessari reduirà a d’interval de temps al llarg del procés de càlcul. Això, referit als<br>|conductes, però referent a l’aplicació de la eq. De continuïtat als nusos, s’intenta limitar a|l’augment de nivell en un interval de temps. S’aplica un criteri del tipus:| <br>V<br>č<br>V<br>_Q_<br>_H_<br>_A_<br>_C_<br>_s_<br>_t_<br>max<br>'|Aquest criteri és més empíric que hidràulic, on per exemple, el factor C’ és un valor que es fixa|internament a 0.1 a partir de les experiències de càlcul. L’usuari decideix l’interval de temps,<br>però en ocasions això pot suposar que s’observen oscil·lacions als resultats, a vegades molt<br>acusats, el que indica que s’ha de refer el càlcul amb un interval de temps menor. Encara que|es parla d’utilitzar valors d’1 minut a 30 segons, és possible que es necessitin intervals molt|menors (de l’ordre de 5 a 10 segons) per a que eliminem els errors en volum o les oscil·lacions|de nivell de cabal. Internament el model utilitza uns procediments iteratius per a resoldre les<br>seves equacions, però limita el nombre d’iteracions, cosa que degut a situacions de flux<br>complexes pot ocasionar un cert error en volum major de l’habitual. Davant aquest fet,<br>solament es té la possibilitat de reduir l’increment de temps, o modificar l’esquema de|representació de la xarxa, per si hem comès algun error. Aquest esquema d’Euler modificat ve|esquematitzat a la figura adjunta.|

<!-- pàgina 2 -->

<!-- Start of picture text -->
45<br><!-- End of picture text -->

<!-- pàgina 3 -->

8y

SANEA (8P SJGlEd VANVAST'AY lLHISNT UP QOINYS 088
/0 IGP jueuieleues ap EXIEX Ej ep Qlosedsul ,j ap auvoguj la

'BAUBdSA 'My /O'(BdUl'Zp/ GEL CLOCLLSS L'L' LL) 0epjA

'6/90oU Nnod Qjaseup jjene senbie /080.4 nod jep seq :Ll UL -
'BAUEdS 'Aiy /O'(BdUSSpOCL ELOCLLSC L'L'OL) 08PIA

'9/900U Nod Ql9981p jjene senbie 6/90oU nod jep seg :0, tel, —-
"BAUEdSA 'AY /0'(DdurLroGLL elocLISc L'L 6)

OSPJA 'ZO8QoU NOd Ql958.Ip JEME SEnBIB 6£/QoU NOd jop seq :6 UleIL ——-
'eAUBdS3 'Ay /o'(Bdut'Legp60 ELocLISc L'L 8)

OBPIA 'O9ONoU NOd 01998. JJEnE SONGIE Y/909U NOd Jep Soq :g len) — —
'BAUBdSA 'Ay jo '(BdulLL9S60 ELOCLLSC L'L 4) OePIA

'PL9O0U Nod qlosedp ene Senbie Se-ydeu nod jep seg :/ tlueiny — —-

'eAueds3 'Ay /o'(Bdul'6ppo8O ELOCLLSE L'L 9) 0epJA
'9/90oU NOd QIIJENP jUNLUE senbie EE" Hdoll nod ep seg :9 tBIJ -

(EL/L LSC)
'SUIEJ) 9 US EZjijesl se Qlooedsul e7
'0/9984) 8p B18L189 que ÇL/LL/GZ Elp le epezljesy 'z orsedsuy

"IS'sOS38

116 SNVgun
a

ip

"SOIIEA l9p Sie/ed VANVdSE'A V l'LHSSMVNYT 'QDINYO AS Si
/0 l8p juettefeues ap EXIEX Ej ap Qlooedsur,j ep euvojuj de

"peoquil''p/o'(BduroceLeL ELocLLcS L'L 8) 0epjA

'L9ONoU nod Qlo98Mp junuie senbie GegQeu nod jep seg :g Ui) ——
"Uoquil'h'p/o'(BduroLSocL eLocLLEC TL L'e) 0epiA

'BELOoU Nnod Qiooelp junue senbie 8Eg0ou nod jep seq :p vei) ——-
'OBiUB9 jo'(BdurzeoL60 eLocLlec LL €)

OBPIA '6EZ0oU NOd QlODBUIp JJene SenBIE Op/0oU Nod jep seg :Ç len — —
'9BjUEO /0'(BdUr9ES060 El0cLlec L'L q)

OBPIA 'OFZOoU NOd QI9DBUIp Jene SOnBiE Lp/0oU Nod jep seq :€ Llell.— —-
'QGIUES /0'(Bdu 091680 ELOcLLcc LL 4)

OBPIA 'LbZ02U NOd QlODBMIp JJLAP SONDIE Zp/0eU NOd Jep seg :i ten) — —-

(EULL/eo)

"gle. g UE EZijeel se Qlosedsui e7

"Ql00E13) 8p LseLU89 qUie E 1/1 /ZZ Elp le epezeoy 'L Drsoodsur

'CLILLISC i ELL L/ez S8lp sia 'suoloadsul z ep jejo) un Uezyjess S3
OIDDAdSNI 'Z

"JEls9j Su-Jeipnysa 1 LelenBsagjo
ep EXIEX El 8p Jualueuolouny je Jexieuo09 Jed soseg (ep suequn sebjeus.q quue

ajogjuoo ue uesod se sejjer jap saled 9p jusumjunfe op salv99j siemes sa

SLN3G39ALNY 'L

'SATIVA "Ha SLAHVd
Jd VANVdSA'AV l'LHASINY EC (QOINYO /D QIDDAdSNI .Q ANSOSNI

TS SQS1E

TdSNVENN
a

fs L

<!-- pàgina 4 -->

'SEIJEM IEP SI01Ed VANYASS'AY l'LSSSUMI UC 'QDINYO aut
/0 lep juemefeues ep EXIEX el ap glosedsul ,J ap auvoju/ la

OdrV GL y p':0)04

"uequrar/o'(bduroLgocL eLocLLee L'L P) 0ePjA
'6ELOoU Nod Qloselp junuie sepbie gEg0,U nod jep seg :y Mel ——-

"Ç HJ9AJU SolUpIDU

"an Jep ComnespIy jeoedeo euvixeuu ej dseAuené ap ley ded emyo8.109 elsjeu gun
18j euBU1098J S3 '9/998dsul ej ap Qiodn..ejui ej esneo seuu e enb 'ajogjsgo un,p
ologinuinoej e 3n69p jueuuejgegold 'enGie,p jemMu uso ejueseld Llen jsenby

9dirV 02 G 8 :0304

"uequiymr/o'(bdurocelel eLocLtee L'L' 6) 08pjA
"'L9ONoU nod Qlo9e4p junue senbie 6E80cU nod jep seq :6 Llell. — —-

"an jep ColneupIy jejoedeo evuixeuu
ej JeAuené ep je) Jed emyoeno9 elsjeu eun le) euguio9e. se 'seleueus sejoy
aq led je emesdgo,s ul09 I Je) qn) je Ej enb exued eun e 3n6op jueuiejqegold

'4G1-0L Elgjo enGiep em ques guueseld 38lou0o9 us un Jsenby

OdiV 9 € c:0304

'ofiue9 /o'(Bdur9eSoso cLocilec L'L'e)
OOPIA 'OfZ0oU NOd QloDa.p fjene SenBIe Lp/09u nod jep seg :c ull). —-

'Elja) JE ,ESELICISS, EJ98)9Pp 3 'qn3) je jueype Qdes Eu
ij sjund sunfje ue juejsgo ou 'Xieq 3joLu se juimos sjueupes 8p Qloejnunoe,7
"eBalueo ua sapegue,p qu je senbleru uervelde,s sulely sisenbe u3

"T5'5SQ538

THGSNVANN
S391VNIyQ (a

bb

SOJJEA (9P SI8/Ed VANYAST'AY lLESSINT AT (QDINYS

/0 lep Jueuielques ap EXIEX Ej 8p Qlosedsul j 8p aumojuy : Ds

sa
3
EL

La

Odr"V LL'€ €:0j04

'OBIUBO /o'(BdU'ZE0L60 ELocLLeS LL 6)
OBPJA '6EZ09U Nod Qls984Ip ene SONBIE Qp/0oU hod jep seg :Ç ulell.— —

9drV € L L:0304

'QBIUEO /0'(OdU0GLG80 ELOcLLEC L'L 1)
OOPIA 'LPZ0aU NOd QlODGdp ene SOnbie Zp/0eU Nod jep seg :L ten —

"Z-b IISAIU SoldUEpIDU,

'EXIBX Ej 8 SAULp USSNEO OU JUSLUEIIUI enb SalsUSPIDUI 74 HISMN -

"UlLUS)

Guejj € Jeonuejd jod se oloejedeu emes E7 'sqm) sep eoneyssj o eotneupiy
ej 4jeunbueisaj € usjoeje ou queuyeiojur enb snygonmysuoo sAueg :z IISMN -
"ESA SAUuB G B Ç 8p Qlogledal enes Be) ejesuoses 'jeunbuejsej
o Eoijnempiy el 'eopeysej uenbipnied enb snyonnsuoo sAueg :€ IISAN -
'sduiej ep apojued neilg un us ejuezyjess 'ajgissod Jes e 'l SAue g
9p sAuelu us gloeledel enes 8j emnenerd eueruose, S3 qeynbueysaj o edinespiy
ej 'eonejse jejalnbss el usxisqueleS ou enb SnyondsU09 SAuEQ :f JOAN -
"Bjeipouiul Qlogjedaey enes ej ejjesuooe,S 'senfie sej ep juauiesogej 1 esdej.joo
nes je Jesneo juepod ejonpuoo je juetujejo) uexiendjsgo enb sAUueg :g IoMN -

io Ç je L j 8p ejeose eun e Qloenyoe,p Jeusseoeu
el 1 jejoneló ej quie plooep ueleBojejeo se soepejosap seiuspoul seT

'QIDDAdSNI 1 4Q SNOISMI9NOS '€

"s'sos18

Ba sNvaun
a

<!-- pàgina 5 -->

cs

'SBJLA l9P 830184 VANYASA'NY l'LUSSIMI MT (QDINYS SES
/O l8p jueureleues ap exIEX Ej ap qjooedsur,j ap euvojuj LE caÓ

a

'ELO€ 8P SIQUSAON
'soseg Jap suedun seBjeuelg

"SUJSA SJE SaLu8jgo.d 1e18u96 1 suoroepunu
selgissod Jeyime Jed quef.n euno0y ep elsjeu eJ Jezqjeol Eueu0D84
S3 'Q/9988 BJ 8P 9409 l8 SUI 'UN3Sq0 Jjoru llen deLuud je ego839p S3

Odi"V ES LL LL i9)04
"BAUBdS3 'Ay /O'(Bdul'GpL GEL ELOCLLSC LL LL) 08PIA
'GL90oU Nnod QjooaMp ene SenBie JQ80ou nod jep seg :Lh Ui, -

'lgey 919988 8j 8p ued juinpes Yerede,

letu jueurjduiseld qny jep jenjund juetueoua ny un ey Iy LIS9'Op Y
'sjueuipes 8p Qlogjnuunoe eueo IGey Iy enb ejquies

i 90d Jjoui se juapued ja 'sejoqie) senBie,p llemu je e)0939P Sa Ugg'8Ç V

OdUV ve L Ll 9dIV ES LL
'BAUEdS3 'AV /0'(OdutLL8EG0 ELOCLLSE LL 4) 0OPJA
'PL9OoU Nod QloDaMp jene senbie Ce-Hdou nod jop seq :Z Uni ——

"P ISA SolUgpIDuy

:0j04

'qn3 jep L5ineupiy jejoedes eulXeiu ej deAuenó ep

lE) /ed emo8.109 elejeu eun 18j BueUI098. S3 'Sueupes e n69p jueurajgego.d

462 Un ue Bjodie) enfie,p jjoMu ueo equue) ejosjep se ul jsenbe u3

"IS 'S0518

HOSNVSHN
S3DIVNINQ

TS

'SOJJEA lep Seled VANYdASA'AY LLHSSML AT 'QOINYO TSSQSIS
/9 lep juetueleues ap BxIeX ej ap prooedsul ,j ep euvojuy da —

219096 UGpod sa Qued 'sneló
suolenj ejed enb ejgiues ou 'epesedes gjuní eun LuçL'LL E ejoejep S3

Odr"v 9t 6 6/O9dV GP 6 6 :0)04

'BAUEdS3 'Ay /o'(BdULp9SLL ELOcLLSS LL 6)
O8PJA 'Z0809U NOd Ql2DBLIP lEnE SONDIE GÇ/QoU Nod jap seg :6 UlelL—

'jajosgo InG4se juauvejgego.d enb i nod je uegoauuco que enb
san sjep un ue eun1 ap Qloejntunoej nou 8p eMesgo, S '9Nd nod je ejosuu09
jueuijesy "0494 So 090N Jelye.Bopeo nod je enb emesgo,s Lleu jsenbe u3
'BAuedS3 'Ay jo'(BdurLcSpe0o eLocLISc L'L 8)
OBPIA 'O9ONoU Nod Qlo52.p JJeAP SOPBIE /90oU Nod j9p seg :g UB). —

'JLUUOU JUSLUEUOIDUNS
le Jguued "10308109 Jep eopejsej E Jod jenaje 984 un eJ8U88 ON 'U2L Sal
BE UlGg'Lz E elndru eun ejosjep se equue j '10j08/-/09 jap 8948358 JaLuOIduio9
ou queuqueledy 'Lig9'6L E e1nssiy Ejjed eun ejo8j9p se ul Jsenbe U3

'DdUV LZ 9 9/DdIV 62 9 9 :0j04

'eAueds3 'Ay /0'(BdUGppegO ELOCLLGS L'L 9) 0epIA
'9/90oU Nod 01998./P juhule senbie EE-ydou Nnod jep seg :9 ue) —-

'g Lle1) op Qlooedsul ej e epueg enjej .ed
xIepesoes qeueifoueo ou nod 3senbe ua 'seu1ep Y 'QIEZijEUEo ej ap
lIGEU 919985 Ej Us LloUSIoySp Eun Jesneo I justuefeues 8p exJex ej SUip
juenue Jegeoe eupod euny essenby "euns quie QIXSUU0D BUN JeMesgo

jod sa jelteifonie9 ou nod un ezjjeooj se uo 3sní 'proosdsut 8j ep jeu py

"IS'SOs38

Ta SNvaun
S391VN3Ya A

<!-- pàgina 6 -->

6S

'SBIBA 18P Si8led VANYASA'AY lLHSEMPI'T 'QDINYO DES
/9 (ep jueuieleues 8p exiex Bj 8p Qloosdsut ,j ep euuojuy ela

'sepezujess suor9edsui sej 9p sjjouegjd

15/50538
HoSNvdsn
SI9IVNINQ

(7

<!-- pàgina 7 -->

Ps

L

ec iGaeag a CO
tut si 7)

Preu Tiecnay

EE RS ems Ga tl

mel

ec es
I Ei
i
i
i

TH/

<!-- pàgina 8 -->

25

L'eubed H VANYdSA VONDNIAV-SLINVd

Hri0 OZOd f vr40 OZOd''NOISOAdSNI VI 30 IVNIA

(70)
Z E'4 L'apsap' OZOd V 'OHDO DQVI VOL ANCOY EJEJS Hi
S303uyd SVI NA NQSVT
l Sad3uvd SV NA NQavI ' NOMSONONCO VI NA Cva3IoNS SS FI
NOLDAdSNI VI 30 OISINI s87
SuGpEMeSdO 'E/ougpiauy Qiasod — SEv:4
: sajimquatios
TIMES Augsay
'oueysomoy siomsia
ONSILSN DA REI (sapejariidrsomeia) ex peg indi
Ut DOE imatge 1gesadeuy Eq ap noy
"ani ep priva" clase
Ll gO'aL — ie paydue LL EU as Tqenys
vez clBlRj nad ie edayy sil38vd dqpagod
EU) cau nad i edeyy QOINYI EE a)
: v SNSUY
ng op : ameissany LnguEg i'apyan iquesany
: n OINOLNY 0985 'cpejadsag ELOE LI EE
Us fap LloN LU (ap ,N uessdo :edual i JEG99 99 CI sea
L :U01999dsuJ I 0i999dsul Ej 8P GULUOJUI
EE
EI
l8L

Sl3Hvd IEa

ls ha

SS

'SBJEA (9P S0/Ed VANYdSA'AV l'LHSGMY IT QOINVO
/9 lep jueuiefeues ap eXIeX Ej 8p plodedsut ,j ap auvoul

TS 50538

a

. UBOUIM SUJOJUJ

155053
HG SNVdN
S39LVNIN

la

<!-- pàgina 9 -->

La
ç euifeg N VANYdSA VONONIAVY-S1Iauvd
00'0 :eusany ap ou9uY — 00'00€ :eLegn ap emyy Na :eusgn El 8p uno,
s9:L
Uppsod Or Est S'pL GEL Z'El fol d'o OU o Se gg Vg vi 99 68 Z8 PP Le de El 9i,
T T T 1 T T T T 1 T T T T I T 1 T T s00-
Sal Uoro8s op pu — I I
—— mer l i —— —leoe-
È I— - i F— i 00'0
I I I
— —l— — i E0'a
Ú l Ú Ú
— L — — —————— el —— nt — —— 5 d'9
i I I
—r—— 80'0
I I
I l 4
i - I i ————-———l————T—
— Ú En F i OT T TN. a
euegny I ts
- — — —— 1 9.0
pnijje Jendjeg I
T —IO1I T75 rr ——— 1 6L'0
- s —l rr je ———— —lizo
I I I I
— l I — — ran —on— vc'O
i
d— I El din LL. 4 4
: I 180
I Torra LI I
l l l I T L
1 Fe 0: ORIPEMERPEN — 620
(56) uiseuryouy I I I
l l i i l i i i i
700: PEU PY 000 SEM EP PARy 0 PM
Liz0 sr 2v/0
OINOLNY :OPESIA elOziLLez revoes QOINVYO IES SIXuyd 'uosezjesoT
L :ugimoedsuj L':UugisseS
- Lu - z na.
de
3
pl
3 3
E: sl
Est
SE Ll 8
pi
- Es
El: 8
ol El
olis"
gi ca
1 EE -
Ll d E
E— Els Es
—l 1 ds ha
ol a 55 -
él d z
: Sl38 LE El
GE: Í
Es al R ú
3 2 El
c
Bl -— g 8
S El
z hi
Q Ll
TU" L E
Le) ent Ei
Ei) cl 5 El E
i El 3
Slés El
Da El d
o 2 5
5 i El
LL 8 2
3 a.
—— z EL
Pel
É El ei
je 33
El El 4 Té
EE des dE
88€ se
Pia cs

<!-- pàgina 10 -->

22

qiuuded dl VANYdSA VOnNONIAYSiaNYd

UZE'U i apsap' OZOd'V OHDO COV VOL ANOOV 'UUL'81.
SdiV Bé c'o0J

9505 8P PRRIPUNYOSd 'VEVIO VIDV 30 TEMN OLTE 'Llg'zl.

"4 LL E'UOL apsap' OZOd Y OZIDQVI VOL AMOOY 'UUL'St h
. Ddiv 8'd'e 0104

Da LE es aos

LS

slauvd

z EIOCILHEC QOINVO
4 :Qpejgod

: Mel P LO I Le (ap 4N efec Uaueg

i :u0199adsuj j o199edsui ej ep semgelB0304

HE
4
UN PL

SL3Hvd emo

praubgd N VANYdSA VONONIAYSIaNyYd

OF10 OZOd / 040 OZ0d'NGISISdSNI VI 30 TVNIA
"ygE'V hapsap' OZOd v'OHOO COV VOL AMODY
"ULL EB 'UOL 8psap' OZOdV OZI OCI VOLANOOY

3904. 9P PRPIPUNYOId "V'EVIO VO 30 TBAIN OLTV

NOIO3dSNI V1 30 OI9INI q00 is

ird0

suojaemasdo 'elsugprauy oiisod — 0El:t
7 SOUEjue on
i MUBDay : AMEDSA
quenugsanay ceqouteia)
ONS IL SN DA euegeyy (saeiandreaeoey) exur pey tendip
LU OE :' ao :'pvadeuy es ap noy

970 P paio i Esapy
tgrgE — ie pajuc" LLEI i qsenyes
orz0 UIB) nog ie edeiy slauvd :quelgod
tria ou no 2 i edeiy DINS uaueg
vSsnDNY
insg Us igeisemid L'EMURO ayer quesamd
z OINOLNY ases 'opejadsag) CLOEL ES
CEN) P LO UNER BP ,N ueado eduraL 3 EQan GP CIM ig
L iu91999dsu/ I o1998adsul Ej 8p GL IOJUJ
EE
EI
cai

SL AHvd ISO

<!-- pàgina 11 -->

2

Slauvyd :uotoeajeso7

Z 'ugiosS

L'eubyd M VANYdSA VONONIAY-SLaNYd 3 s
ss $$ es ss ss ss ss ss s s ss 2
ce EG 8 8 8 B a SS GG N $È ES)
a — l i I I
I
do el Ú J LI 83
a. Ba I ES
D : a.
, HA — a.
V 6810 OZOd /'VISIA VI 8840 OZOd'NOIOOSdSNI VI 30 TVNIS OEEL DE eL TAE NI I Xa
n
, 5 I I 8:
OTANS N3 VOLLANOOY /'U 8 E 'OTANS NS VOLLANCOY DTEL EF mL I dl. I PB
E P i I -
2) I I El
I z gl.— I I I P
. Ll I I
I I
I — I I
Li 8 BP TT —I — —r-
a l
SS eL
Es s ——É— I -
i
4
A I I -
8 2 I
8 I I
ss 2L I .: — En
I g -x 1 i
.
) z la 1 I I
El El a I
8 La I I Ir
E I I
i gç gLl dA— L Ll
-—
El 8 I
se 8 SL -
I I
i i " l l
Es EL, l
5 Ú
sl— i —
NOI993dSNI Y1 30 OIDINI cot s I
I
RT TT
El I
ES a I i
1 IE
SuOjoeMesyO 'Euepjoul Qmisod — 0ZUL all 1 I
BL SI J
ea I I 3
isoueouog al Ell I FES
ueuuisanss ajosteia 8 I s
ONSTLANOd "mun tsapesanydjsojeoai) meu poy sendip sL el. I 4a
Ull OpE :aqeuiejg Uppoedeul el 8P op ml Ali o 8
qni (ep Priduc CE emsoyi L I i I a
UE, ima prgBuo aug aques : guanys En i l
gEL0 ay nod 18 edepi slayyd 'omgod -
orL0 :04uy nod i adap QSINYS aus El
v SNDNY Es
o EEES TBO, AA, quesard
L3 OINOLNY 0995 "opojodsag CHOCIL LE d 8)
UE (P ,N sussado i aduat an $P Castany i sea 5 z
D
b :U01998dsuj i Q1299dsul Ej 8p SU10JU/ z EI
T— i
— E
SISNyd EMD

ClOziliec jev9e4

OINOLNY OPESIA

Q9INVO SES

L Mugiaoedsuj

<!-- pàgina 12 -->

6 mUlGEd JI VANYdSS VONONIAVSLauYd

00'0 :EuSany 8p oyouy

00'00€ :eLSqn) sp Emyjy Ò—NQ :eusgn El ep Euno4

ç4

Carrer:
CANIGÓ

Fobtació :
PARETS

Folo: 3 3 11 A.JPG

13.7m, ACOMETIDA EN SUELO, a 6 h.

89:L .
ugiisod d'EL d'EL El Ll dl ol 96 68Q E8g 94 69 ES Ge 6p db GE va SL 980 Lo L
1 1 T 1 T T T T I T T T T l T T T so0-
S'Eh :U019985 8P pnUBUO" I I I I
I
- L — — L — 00'0
I l — ed'0
I I
lo I Lo ol ,
. —————— so'0
I I I I I
I po J i
L—— U— a i l'0
I pol i
I I I I
ss ————— ——n—— fen rr — I —mna.— ,
eusqn, I I o
a i I 919
pnije senyes I I I I I
i i I —81'0
I I I I
I I
I I I i I :
I I I ——Ó, i vc0
I
al ——— rn I I ———8z'g
OT TT i ——-——l I
— aco oppaNep pan ea
(86) uoreurjouy I
I i i I i l l Lo Dol zEg PY
€0 O- JEUS PA s—l 00 O 'ODIUI BP PR
6540 se . O4Z0
OINOLINY 'OpESIA El0ciLhes Eu584 OOINYI ES SL3auvd 'u010€zj8307
L :uomsedsuj " € iuoia58S
- — I a — z. I un Es Es o
Se)
o
Ú Es
Ei 2
: 5
x
mm 8
de ci
ss 1) 8
Let -
Oli, 5
Q 3 2
SP LE
Z d'3 3
— 1 EE El
pl
pe) sl 5 É mm
8 8 EE és È
i al 8 : È
3 a z
El Sl—
É È
o
r È
g :
-
ç
DP
2
(2)
LL

<!-- pàgina 13 -->

29

hieubed 4 VANVdSA VONONIAVYSIIUVd

, "UE EV h9psSp VONTVS
N3 ONEINCOS3 NO9 '"OHDO 00V1 VOL ANOOy 'Us6'8

Ddiv Gi P h:004

ONYId N3 OOVHLSIDAH ON OZOd 'USO'L
SP P iajos

'ygE' OZOdV DZl COV VOLLANOOY 'LSg's

I: a
8 8'O8N.L 30 OHID ' OZOd V 'OZI OO VOL MODY Ulsp'g GL A
Ddiv 8L P pos

Edi vi LE ve hiolo4

du tuza —

Li - ClOEILMEZ ITE SIaNYd
Ull) (ep Llo ius ap HM cessa 10189 "aiouigad

L :u9199edsuj / 01998dsul ej 83p selyel60304

S13HVd'EMIa

432

Op :umByd MH VANYdSS VONONAY-SLaNYe

ONV1d N3 OQVHLSIOSH ON OZ0d

VOINYS NI OHNSNODS3 NOS /'UE EU
LE 858 'VOITS NA OHANOIS3 NOD "OHD COV VOLANCOV

NOIISdSNI 1 30 1VNI
I canl

30 OUI9 /'H 6 € 'OBNL 30 OHIS ' OZ0d Y DE DOI VOLANOOY Eiar)

CANL OHD U68" OZOd VV OZ DOQ VOL ANOIY GES

NOIIAdSNI V1 30 CIDINI S97T

BEsO
SUGJOEAISS GO 'EloUSpiauy pioisod.— 08:4
i SOUBISUO)
MES OA 'MUSD9H
taumgaavogy Busa
upB juan 'BUBER tseieganydisejesey) ens pe Land,
uU QOOL auca 1'opondsuj ej 9p ay
"any 198 prdiva' ci emsaiy
tgo'z —iluen pijóuo Lmug ae 'ouenys
INd iu od 18 edey slauvd "gioEngod
secnú i 04U Mad 74 ed poqui poue ueof UaUEI
T snayY
ineig BN 'ajgesmad LG) CRIA, 'uesaud
v OINOLNY 0205 'opelacsag EHE zz
UE ap LlON DU pH iueledo) :aduey. LIEG9A DP ClBLUDN ed
L :U01999dsuj/ I) o01998d suJ Ej ap 2UL0Ju/
HE)
ny
ai

SLAvd USna

<!-- pàgina 14 -->

83

cLieubed H VANYdSS VONONIAYSIaNYd

OBNL NE VHO3ld l OBNL NE VuGald' HOd NO dNYUSLNI

NOLSOSdSNI VI 3Q TVNIU

NQIDD3HIQ Id CIHINYO /
"V£ E'NQIDDSHIC 30 CIBNYO ' QZ0d V 'OHIQ COV VOLAMOIY

NOlSOSdSNI VI 30 OISINI s8T
SUDJ0E119540 'E/oU9PIoUÍ piaisod.— 0EE:.
:sojequeuiag
Cima Gay : Muga
usnsonoy apssia
UgEjut o UEUSEN tseemnidisajenay) equuu pey cendip
nit gat :aipeiligig tgpoedeuj eq 8p mol
iqny ap prjóuory i LEmsapy
Un gO'Es GL puc i Lsit9 ajea cquenys
L80N iqutiiy modi 18 edejy Slauyd 'quegod
ses0 i At od i edey qequy poueus ugof Lane93
vsngyvY
cnerg UeN Ulgegsomd EE) OPISA Lquasars
El OINOLNY 0185 'oprfodseg cianver
7 UE (8p LO UE 9 ,N cuEsedO radis i, 1 JEG91 GP CISUMN ale)
: L iu91998dsuj i 91999dsul Ej 2P 2UU0JUJ
Sur
cl
Hag

EEFIC EU EI

42

EL UDSd ll VANYdSS VONONIA VS AN Yd

000L :eueqm 8p Einyy. — Na :Eusqm El 8p Euuo4

00'0 :EuSqn) 8p ayouy — 00

6L:L

MM,
So'0-

le BS 9Z vo LV 6L 9,

LL

d'E

6'E

Pr ZP

L'h

68 Lo vg €96 867

c9

ugaisod 9

e0'0

160

PSI

So'L

—I Ho

to

—Iero

c8'0
1880

1 1
a Ce Sa

000 011 8P PAIAIY

ul

:

Da uggeup

00'0 EU PNB

9Nd

eueqnL

Pnigje zejngjeg

8cg0
S1auyd :u9/9€Zj2907

uaqui jaueiu ueoí ajes

cloziLtiec 'eu084

OINOLNY :0pESIA.

p iugioSS

L :ugisosdsuj

<!-- pàgina 15 -->

Si euBed ll VANYdSS VONOMAV-SLIUYd

00'0 :Euegn) 8p oyouy/

c6L:L
l'es dl ase des cla cel dl zel €el Ell Es El ES El

00'0001 :eueqm sp Esnyy — Na :eusqny el ep Euvo4

de

ugalsod d'Lp L'ée LE LeE Lee lle vl
- 1 1 S T T 1 T T 1 1 T T 1 hl'o-
Las igoses ep priguon ro I I
Z -. 900:
I I i .
—T TT a —-t— —— —Is00
h I I po 1
Lo —— a I zv'0
I I I
ee — — a — 020
i I I
—— — i——— I ——
I pol
lli esa JI —l da ES
I I
del NI ED cm a LI ae ——ata —,
euegn, pol Lo ol o 8
uni — I ai vs'0
pre seinajeg j I 1
- I - Em rr: DT Du — —e9'0
ll l 1-1 Ú
L sal —— —e———l——l— 0
TI TI
- / I ———ieo
I I I I I
— ———————— r————————- a. 71 —- —— — — —ia 4. oi gs'0
I OTETTTT————L I I I
ze 0: OPIPRINEP PEN — i m
i i i i Mel vopenon l l i i
i '
6070: TEUl PRIV — 0070 OP 8p PA SOL PAN
L90N s€80
OINOLNV :0PESIA —OSlOElLLIze reu0e4 vaquí jeueur ueol :sje5 Sl3uvd 'uoioeapeooT
L Mugmosdsuj ç lUQISSSS
- — EE - - La
qe
xo
- un
E El
sEl 8
im :
- o
Le 5
Sis g
a 3" 8
QI:
i Els
: Sza 3:
z Ro S
—Il 1 325 El
SL,E s8è :
8 BlsE 888 Es
EES La 5
El LI és z
F QR 5
El El El
s E
Li)
sc UE É
ol 8 El El
Qj.E F É
dE 5
(SE 5
Le) El El
l i
e——i z
o
gé
se dE
LE SE
Es vl E
3
El

<!-- pàgina 16 -->

A

Ll'sutyd N VANYdSS VOnONIAY-SLaNyYe

IVMUNNd VSNLOUN UG Lz

"4 EL EU OI OpSop' 'DZ COV VOLLANOOY USL'H
Odi LE 9 8:0104

DdIV 9c 9 9:0104

VISHNL VNOY 30 TAMN OLTY USS's

ji VUNSid 'USg'6L Ds,
Hélr SVIV" IVLNNE der PE EB od

OdV 52 9 9004

ciOcirSE

3 I VANYdSA VOAY I slayyd
men (ap Llop I UE) 8P AN el UE) 'gaEgod

i :uor9odsuj / 9199adsul ej 9p seiyeilBo304

EE
deci
IN EL

S118Yd 1509

guieuled H VANYdSS VONONIAY-SLauvd

91900204 / 9190 OZOd'NOI9SIdSNI VI 30 TVNIA

DIDDAHIC SO DIAMNYO /'V 9 EU Z APSoP 'NOIZUIO JO CIEMVO

IVNLNNd VENLOH

"ULL E'UOL apsap' 'DZl OQVI VOL aNODyY

HéL 891 V/ Hall SV" IVNLNNd Vunsi4

VIEHNL VD 30 TAMN CL

NOISDAdSNI 110 CUINA

suojaemesdo "ejauepiaut

SrEc r
i

—n

El:
I
I
l
l

FS

seT

gioisod —0vE:L

:souejuauog
iMUgoey cUoay
usa y aqusic,
UpBjuzory 'euspemy (sarmànidraamesay) xix pag :Endi
Ui 004 :AqBLEIg :ppoodeuy el sp moyy
qr (BP prriuo iLnsen
UngEgE — CEN prguoT a el tua5e quants
9130d 3 EU Na i edegy sl34yd i anod
EE Ha au no ii adegy VANYdSA VONY taueg
h SNOHY
sp 9N Lguisaeid L'ElalEg URPMA 'osand
8 OINOLNY aass 'opejadseg CLOCILSE
CURA (Ep ON UM BP NM dmedo edugi, i'gegaui Gp GiaDM tea
t :U01998d suj/ 91999dsul Ej 8P GULOJUJ
HE)
mi

<!-- pàgina 17 -->

euegny.

Pnjgje Jein9jeg

Uoisod Z'és 8'lZ S'9c l'Gg l'Es

E'cE

6L:euSed ll VANYdSS VONONIAYSISuYd

O0'0 :ELueqn 8p ayouy —00'0001 'ELequ ep Emyy NQ EuSgn El 8p EuYo04

I T T T
L'LE 'u919988 8p pnjéuo

LEL:L
602 961 zel gol sl dP 9EL ZlL 66 88 ll le gp 8 9

I I
LL

0LL

980 PIPEIN/EPIPOIy 024
I (86) u019€urouy r
i i i i l i i i i

ie
ve O JEUS PRIY
9490d

OINOLNY :opESIA ClOGILLSC :

Ciulat: PARETS

ey994

I i p
0070 cou epPmy — (El
ee-Hd
SL38Vd 'uoezyeso"
9 'UoioseS

——

VANNIVIVO VOAY SIES
L :uoissedsuj

0L:

44

Nom del tram :

1

N' del tam :
Li

Data:
25/41/2013

Fotografies de la inspecció / Inspección
ADE ESPANYA

Població:
PARETS

29,25m, FINAL DE LA INSPECCION, POZO 0676

Foto: 6 6 29 A.JPG

29,25M, CAMBIO DE DIRECCION, desde 2 h. a 4'h.

Foto: 6 6 28 A.JPG

PARETS-AVINGUDA ESPANYA ll Pàgina: 18

<!-- pàgina 18 -->

Dia

MieuiGed dl VANVdSA VONDNIAY-SIaNYd

IVNLNNd VU LOH 'Usd'Oy

Dd'V PE L'L:'04

"UdL e" OHOAL NA VOLAMNOIY 'Usg'LE
Dalt ge L'L'ojos

VIGUNL VNOY 30 TAMN OLTV SEPE

div EE L'L'ol04

'Uz EV hepsap' 'OHDQ COV VOL ANOOY 'LSg'L

Odiv 1E L'L'ojodg

£ I EVOZILLST I VANVASA VOAY

7 UE ap ON BR (P QH ua da)

slauyd
'glregod

L :u0195edsuj / 01992dsul ej 3p saiyeaBo0304

Sslauvd EI

si

OcimBed i VANYdSS VONONINYSLSUvVd

ML80 OZOd/ v480 OZOd 'NOISIdSNIVI 30 TVNI4
"ge 'H i epsap' 'OHDO - VOLANCOY

"4 EL EU gp epsep' QZOd V 'DZ OCI VOLaNCoY
TTUNAd VUNLOH

VIAHNL VNOV 30 THAIN OLTV

UgLE' OHO3L NA VQUANOIY

ge Up 8psop' 'OHIQ DQVI VOL ANOIY

NOIIDAdSNI VI 30 OIOINI s8T

suojogmesgo 'Ejougpiou/ olaisod— 06€:t

1 sojrEqUALO

CMugosH i MueaeN

nrajumsanay apusa

UpBIU LO "eusepi issmeianydisarenay) Exxies peu end.

tl O001. "aaugjg Ugpaedsul aj ep majy

iquy (ap papbuo" ip Emsay

tn gl'ér — iu papguoy aug aques :qpenits

vis0d Lleu nod 15 edely sisuvd i oprgod

cE-Hd "ui no :) Edejy VANYASA VOAY Haueg

: dv snDNY
L OINOLNY 0243 'opejadse CLOEILUSE
PEN (GP LO TLEN (PN dreodo isdiue, lERen 8p CISLUpN seq
L :U901998dsuj I 91999dsul Ej 3P SULUOJUIJ 5
He)

LB
an

EET ESE)

<!-- pàgina 19 -->

tz:eulÓrd l' VANYdSS VONONIAV-SLaNYd

00'0 :eHegn) SP oyouy — 00'000L 'EuSqu Sp Emyy Na :eusgn el 8p Euvos

ez: L
UpDIsod Z'ep 89h bi Ozp Ser dJe S'pE Ga LOE l'I EgZ GzZ s'Oc L'OL  g'oL vel di de z9 ge Hi
T T

48

T T T 1 T T 1 1 1 T T i I T T T T 90'0-
LL h olgges 8p PniBuo" —— yi
Lima: ll —— - LA A LI IT - ao
I I I :
L I— I —s8v0
l ol) l
I — I ml — A
I I I I I I I I
I — LL LL d— —————— —s
I I
I I Ho
I
o ALL
eusgnt I I I I ca
Sa — — I — i —-—— 50
puuje em9es I I Ú i
—— a L — ——— d ————— - —— et s- mi —— - — co'ó
I I I I
L. - : En Pes I eli Lla I a 4
Tm I I —l—T ——íí—— —gro
I I I i 4
— i — du I i 18'0
l ol nE
I I I I
— i —— ECO PENSD SN tira 3450
I 66) ugiseurpouy lo 1
i l i i i i i i i EL —i i '
100: TEUS PRIV —I 000 0011 ep Pa — SOL PMR
vL90d so es-Hd
OINOLNY :OPESIA ELOZILLISZ 'eU584 VANNTIVIYO VOAV SIE9 Sluvd :uorezyesoT
L :'ugioedsuy L :u01058S
lt — E un - — Li
ce
rM-
È É
z mu
5 h
q.8 3
seu El
ç $
ls El
OE 8
ls"
8
-— l— pel 1-3
Ol o NE sl
ge Gl.s Ps s
im LES Dra z
i 8 PE È
i é El
El i i
3 : i
3 a É
a") z z -
3 : È È é
qu JE dl Le
Des 8 è
JE £ A
212 Ri El
2 È 8
8 El
I—I S : :
Ò Es
EE la
È NE dE
Es És

<!-- pàgina 20 -->

08

ga uuoed ll VANYdSS VONONIAYSIaNYd

NOISD3a
90 OIBINYO OHO3HSC ' OZ0d V SANONOUINS 'Us'P9

Dd'V 2r 8 8004

SLNSNSOLSLXA
Oovuvda8 3038Vd' IVNLNNd VHNLOH 'Lls'e
Sdrv OF 8 80404

SvHOId HOd OOVNDdVL OQUANDZ 'senbuogue
8p S8U0JXEU0D SOC U02 'OZOd V SANONONLNS 'LUB'P9

div he Ep 'o04

"LL E U OE apSSp" '(DZl OCI VOLAMNOOY 'Ug's

OdiV GE 8 8 '0j04

q DE VANYASA VOAY I DEFIE)
i une (ap Llop iu lap N :Eleg iaueS : onjgod
L :u91998dsuj / 9/998dsul ej 8p saiyesB0304
ES El
ig
SN TAL

Sl3uvd i ama

0t

ve euded H VANYdSA VONONIAV-SLaNYd

OQVISVHUDOLEYO ON
OZ0d/ OOVIAYHDOLSVO ON OZOd'NOISOSdSNI V1 30 TVNId

NOLDDINIC 30 OIBINYO OHDAYIC
i Noi 53HId 30 OIBYI/O OHOIU3C ' OZ0d V SANONOHINS ZJ
Sv30Ald HOd
OOVNOdYVL OQUAIMDZI / SvHdald HOd COVNOdVL OQU3NDZI
'senbuonus ep seuomauco SO 93 'OZ0d Y SANONONINS

ALNANHOLALXA OOVHVd IH SO AN Vd

l'ALNSUYOMALXS OOV8Vd3H 3OJuvd' TVLNNd VEnLON UE TE
ULL EU OE BPSSP' (DZIDOVI VOL AMOOY LG

NOI90AdSNI 1 30 O19INI 00 si - al

rd80,

suojoemesgo "Bjaugpiauy Qioisod. — 88:
:'SQUBjUSUI)
io BA 'IMED9 A
UeMgSonSay reansic
upBguson : empeny end,
Un g0DL r'enauiea "'gieoodsuy et ap moy

2019 (6p pr Buo 2 emsayy
Uigz'gs — il pagbuoT VEUS agua penyes
090N :pataiy nod iq esde SLauyd :quEgod
vi80 "ut nod 1 ade VANYdSS VOAY Maueg
v SNDUY
aci MeN Mjgusaaid 1'EMMURI ajuyam quagand
L3 CINOLNY 0n88 "opejadsag ciOEI ESE
UE BP OM rn ap ,N Nuesdo :sduiaj, " EQUI OP GRUAN "sen
L :U01999dsu/ I 91999dsul Eq 3P DULUOJUJ
ci
En

Sl3uvd Jsmya

