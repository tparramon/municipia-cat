# OCR pendent

Generat per `npm run informa:ocr` (municipia-cat-ops). No s'edita a mà.

**2811 documents** de **225 municipis** tenen fulls sense
llegir: **127595 pàgines** en total. La resta del corpus ja té text.

Només compten els documents on falta mitja part del text o tres fulls: una
pàgina solta sense llegir sol ser la coberta o un full en blanc.

## Com repescar-los

```bash
npm run repara:ocr                  # en sec, sobre tot el corpus
npm run repara:ocr -- --aplica      # ho desa
npm run repara:ocr -- --nomes <slug> --aplica
```

## El planejament del RPUC hi entra sol

Els documents del Registre de Planejament Urbanístic surten aquí quan la
passada de text natiu els ha baixat i no n'ha pogut llegir res: queden
`sense-text` **amb el nombre de pàgines**, que és el que fa falta per
planificar l'OCR. Els que encara no s'han baixat no hi surten (no se sap
quantes pàgines tenen).

La cua es repesca amb la segona onada del crawler del registre:

```bash
cd ../municipia-cat-ops
node scripts/rpuc.mjs --ocr --limit 20 --max-pagines 120 --workers 2   # una tanda
node scripts/rpuc.mjs --ocr --tots --workers 2                         # tota la cua
node scripts/rpuc.mjs --ocr --ine 08017 --tots --workers 1             # un municipi
```

`--ocr` no torna a demanar metadades: llegeix els índexs, baixa el PDF que
hi consta, passa Tesseract (`cat`, 300 dpi) només per les pàgines sense capa
de text i deixa el `.md` amb `extraccio: "ocr"`. Els curts van primer, perquè
donen senyal de seguida. Els documents compartits es transcribeixen un sol
cop a `_compartits/`. Després, `node scripts/rpuc.mjs --religa` lliga el text
nou a tots els municipis que hi apunten.

`--prioritari` (a la primera onada) es queda amb la normativa i la memòria
de cada expedient vigent (17.600 documents); els acords d'aprovació i els
plànols en queden fora perquè no tenen text a cercar. L'URL del PDF és la de
la API del registre (`documentId=<id>`): respon `application/pdf` sense
autenticació.

## Detall per municipi

Cada municipi té la carpeta `dades/<tipus>/<slug>/` amb `_index.json`.
Els documents pendents hi surten amb `estat: "sense-text"` (no se n'ha
pogut llegir res) o amb `pagines_text` més petit que `pagines`. L'URL del
PDF és a `pdf` o `url`: es pot tornar a baixar i passar per Tesseract amb
`psm 3` a 300 dpi.

## Municipis

| Municipi | INE | Docs pendents | Pàgines | Ja amb OCR |
|---|---|---|---|---|
| Barcelona | 08019 | 48 | 2468 | 2 |
| Tona | 08283 | 183 | 1859 | 0 |
| Palau-solità i Plegamans | 08156 | 30 | 1784 | 0 |
| Alella | 08003 | 17 | 1760 | 0 |
| Cardedeu | 08046 | 22 | 1741 | 0 |
| Cardona | 08047 | 24 | 1709 | 0 |
| Torà | 25223 | 96 | 1580 | 2 |
| Sant Salvador de Guardiola | 08098 | 25 | 1568 | 0 |
| Corbera de Llobregat | 08072 | 22 | 1534 | 0 |
| Manresa | 08113 | 10 | 1524 | 0 |
| Cànoves i Samalús | 08042 | 20 | 1521 | 0 |
| Montmeló | 08135 | 15 | 1485 | 0 |
| Begues | 08020 | 17 | 1462 | 0 |
| Olèrdola | 08145 | 14 | 1347 | 0 |
| Lliçà d'Amunt | 08107 | 25 | 1309 | 0 |
| Caldes de Montbui | 08033 | 19 | 1297 | 0 |
| Roca del Vallès | 08181 | 22 | 1297 | 0 |
| Pontons | 08168 | 24 | 1296 | 0 |
| Hospitalet de Llobregat | 08101 | 26 | 1279 | 0 |
| Avinyonet del Penedès | 08013 | 14 | 1275 | 0 |
| Campins | 08039 | 9 | 1204 | 0 |
| Fogars de la Selva | 08082 | 11 | 1202 | 0 |
| Castellet i la Gornal | 08058 | 19 | 1177 | 0 |
| Masnou | 08118 | 14 | 1151 | 0 |
| Badalona | 08015 | 22 | 1134 | 0 |
| Roda de Ter | 08183 | 16 | 1128 | 0 |
| Pacs del Penedès | 08154 | 12 | 1126 | 0 |
| Cornellà de Llobregat | 08073 | 13 | 1111 | 4 |
| Granollers | 08096 | 13 | 1094 | 0 |
| Berga | 08022 | 13 | 1067 | 0 |
| Papiol | 08158 | 14 | 1063 | 151 |
| Collsuspina | 08070 | 14 | 1063 | 0 |
| Castellbell i el Vilar | 08053 | 18 | 1054 | 5 |
| Olost | 08149 | 18 | 1050 | 0 |
| Martorelles | 08115 | 20 | 1022 | 0 |
| Gelida | 08091 | 21 | 1010 | 0 |
| Olvan | 08144 | 22 | 1009 | 0 |
| Pallejà | 08157 | 17 | 1008 | 0 |
| Molins de Rei | 08123 | 14 | 986 | 0 |
| Collbató | 08069 | 19 | 973 | 0 |
| Hostalets de Pierola | 08162 | 17 | 971 | 0 |
| Santpedor | 08192 | 11 | 965 | 0 |
| Esplugues de Llobregat | 08077 | 16 | 960 | 0 |
| Avià | 08011 | 12 | 949 | 0 |
| Abrera | 08001 | 11 | 943 | 19 |
| Montgat | 08126 | 10 | 925 | 0 |
| Òdena | 08143 | 28 | 915 | 0 |
| Sabadell | 08187 | 15 | 913 | 0 |
| Castelldefels | 08056 | 8 | 907 | 4 |
| Llagosta | 08105 | 16 | 888 | 0 |
| Calders | 08034 | 9 | 875 | 0 |
| Castellnou de Bages | 08062 | 15 | 865 | 0 |
| Mataró | 08121 | 13 | 864 | 0 |
| Rajadell | 08178 | 16 | 863 | 0 |
| Oristà | 08151 | 19 | 861 | 0 |
| Llinars del Vallès | 08106 | 16 | 860 | 0 |
| Cabanyes | 08027 | 8 | 812 | 0 |
| Montcada i Reixac | 08125 | 10 | 801 | 0 |
| Castellgalí | 08061 | 13 | 798 | 0 |
| Castellar del Vallès | 08051 | 13 | 789 | 0 |
| Orís | 08150 | 15 | 786 | 21 |
| Sant Iscle de Vallalta | 08193 | 20 | 773 | 0 |
| Montornès del Vallès | 08136 | 22 | 745 | 0 |
| Figaró-Montmany | 08134 | 12 | 740 | 0 |
| Palafolls | 08155 | 15 | 740 | 0 |
| Bigues i Riells del Fai | 08023 | 10 | 735 | 0 |
| Bagà | 08016 | 15 | 734 | 0 |
| Navarcles | 08140 | 18 | 733 | 0 |
| Masies de Voltregà | 08117 | 16 | 726 | 0 |
| Ripollet | 08180 | 12 | 715 | 0 |
| Piera | 08161 | 14 | 714 | 0 |
| Centelles | 08067 | 16 | 712 | 72 |
| Castellbisbal | 08054 | 10 | 711 | 0 |
| Mollet del Vallès | 08124 | 8 | 698 | 0 |
| Monistrol de Montserrat | 08127 | 17 | 698 | 0 |
| Castellolí | 08063 | 16 | 696 | 0 |
| Masquefa | 08119 | 19 | 691 | 0 |
| Moià | 08138 | 20 | 685 | 0 |
| Olesa de Bonesvalls | 08146 | 13 | 683 | 0 |
| Sant Pere Sallavinera | 08189 | 11 | 681 | 4 |
| Castellví de la Marca | 08065 | 7 | 680 | 0 |
| Lluçà | 08109 | 9 | 679 | 44 |
| Castellví de Rosanes | 08066 | 19 | 677 | 0 |
| Lliçà de Vall | 08108 | 40 | 674 | 0 |
| Franqueses del Vallès | 08086 | 15 | 671 | 0 |
| Premià de Mar | 08172 | 13 | 668 | 0 |
| Cervelló | 08068 | 23 | 654 | 0 |
| Bruc | 08025 | 13 | 644 | 0 |
| Olesa de Montserrat | 08147 | 12 | 637 | 0 |
| Dosrius | 08075 | 16 | 625 | 0 |
| Fonollosa | 08084 | 4 | 621 | 0 |
| Gualba | 08097 | 17 | 620 | 0 |
| Polinyà | 08167 | 16 | 615 | 0 |
| Balenyà | 08017 | 10 | 614 | 17 |
| Gironella | 08092 | 16 | 614 | 0 |
| Jorba | 08103 | 8 | 597 | 0 |
| Rubió | 08185 | 28 | 592 | 49 |
| Avinyó | 08012 | 10 | 588 | 0 |
| Aiguafreda | 08014 | 87 | 576 | 0 |
| Malgrat de Mar | 08110 | 13 | 570 | 0 |
| Mediona | 08122 | 11 | 569 | 0 |
| Saldes | 08190 | 17 | 565 | 0 |
| Font-rubí | 08085 | 13 | 561 | 0 |
| Fígols | 08080 | 8 | 560 | 17 |
| Parets del Vallès | 08159 | 18 | 559 | 0 |
| Cabrera de Mar | 08029 | 8 | 552 | 0 |
| Prats de Rei | 08170 | 12 | 549 | 3 |
| Nou de Berguedà | 08142 | 14 | 538 | 0 |
| Canovelles | 08041 | 6 | 538 | 0 |
| Copons | 08071 | 17 | 531 | 45 |
| Montseny | 08137 | 9 | 523 | 0 |
| Calaf | 08031 | 10 | 520 | 0 |
| Ametlla del Vallès | 08005 | 11 | 519 | 0 |
| Calella | 08035 | 8 | 506 | 0 |
| Aguilar de Segarra | 08002 | 8 | 501 | 0 |
| Casserres | 08049 | 18 | 498 | 0 |
| Perafita | 08160 | 10 | 494 | 0 |
| Orpí | 08152 | 10 | 477 | 1 |
| Arenys de Munt | 08007 | 12 | 470 | 0 |
| Pobla de Claramunt | 08165 | 17 | 459 | 8 |
| Prat de Llobregat | 08169 | 6 | 457 | 0 |
| Gavà | 08089 | 7 | 455 | 0 |
| Cabrera d'Anoia | 08028 | 4 | 450 | 0 |
| Estany | 08079 | 20 | 447 | 0 |
| Pont de Vilomara i Rocafort | 08182 | 15 | 445 | 86 |
| Cubelles | 08074 | 26 | 443 | 0 |
| Pla del Penedès | 08164 | 11 | 440 | 71 |
| Artés | 08010 | 7 | 436 | 0 |
| Balsareny | 08018 | 4 | 436 | 0 |
| Garriga | 08088 | 18 | 436 | 0 |
| Caldes d'Estrac | 08032 | 9 | 434 | 0 |
| Montmaneu | 08133 | 12 | 433 | 2 |
| Monistrol de Calders | 08128 | 8 | 426 | 0 |
| Arenys de Mar | 08006 | 6 | 424 | 0 |
| Gurb | 08100 | 11 | 423 | 0 |
| Llacuna | 08104 | 16 | 420 | 1 |
| Folgueroles | 08083 | 6 | 399 | 0 |
| Gisclareny | 08093 | 19 | 395 | 12 |
| Matadepera | 08120 | 13 | 395 | 0 |
| Calldetenes | 08037 | 10 | 392 | 0 |
| Mura | 08139 | 7 | 391 | 24 |
| Montesquiu | 08131 | 9 | 391 | 0 |
| Fogars de Montclús | 08081 | 9 | 380 | 0 |
| Guardiola de Berguedà | 08099 | 14 | 380 | 0 |
| Gaià | 08090 | 11 | 374 | 25 |
| Manlleu | 08112 | 8 | 374 | 0 |
| Castellterçol | 08064 | 22 | 373 | 0 |
| Esparreguera | 08076 | 8 | 371 | 0 |
| Callús | 08038 | 8 | 352 | 0 |
| Olivella | 08148 | 4 | 349 | 0 |
| Masies de Roda | 08116 | 7 | 346 | 33 |
| Castellar de n'Hug | 08052 | 11 | 334 | 0 |
| Martorell | 08114 | 10 | 327 | 0 |
| Castellar del Riu | 08050 | 3 | 326 | 23 |
| Pineda de Mar | 08163 | 8 | 320 | 0 |
| Malla | 08111 | 26 | 308 | 8 |
| Carme | 08048 | 7 | 305 | 0 |
| Igualada | 08102 | 13 | 305 | 0 |
| Canyelles | 08043 | 4 | 278 | 0 |
| Castellfollit del Boix | 08059 | 9 | 274 | 0 |
| Rubí | 08184 | 14 | 265 | 0 |
| Gallifa | 08087 | 7 | 264 | 5 |
| Muntanyola | 08129 | 6 | 261 | 0 |
| Òrrius | 08153 | 4 | 258 | 0 |
| Cabrils | 08030 | 8 | 256 | 0 |
| Alpens | 08004 | 5 | 252 | 67 |
| Capellades | 08044 | 4 | 252 | 0 |
| Montmajor | 08132 | 9 | 240 | 0 |
| Canet de Mar | 08040 | 4 | 238 | 0 |
| Brull | 08026 | 2 | 226 | 0 |
| Castell de l'Areny | 08057 | 5 | 226 | 0 |
| Castellfollit de Riubregós | 08060 | 2 | 153 | 5 |
| Pobla de Lillet | 08166 | 2 | 141 | 50 |
| Argençola | 08008 | 4 | 125 | 2 |
| Borredà | 08024 | 3 | 120 | 0 |
| Calonge de Segarra | 08036 | 2 | 101 | 0 |
| Granera | 08095 | 5 | 88 | 11 |
| Santa Maria de Palautordera | 08259 | 8 | 83 | 121 |
| Sagàs | 08188 | 3 | 66 | 15 |
| Espunyola | 08078 | 2 | 59 | 16 |
| Granada | 08094 | 1 | 53 | 0 |
| Argentona | 08009 | 2 | 46 | 0 |
| Vilanova de Prades | 43168 | 1 | 45 | 17 |
| Rocafort de Queralt | 43130 | 13 | 40 | 3 |
| Navàs | 08141 | 1 | 37 | 0 |
| Guixers | 25111 | 3 | 25 | 22 |
| Massoteres | 25132 | 5 | 24 | 10 |
| Alcanó | 25010 | 1 | 22 | 3 |
| Brunyola i Sant Martí Sapresa | 17028 | 5 | 20 | 10 |
| Tagamanent | 08276 | 1 | 15 | 3 |
| Port de la Selva | 17140 | 2 | 13 | 11 |
| Caseres | 43041 | 2 | 11 | 17 |
| Torms | 25224 | 1 | 11 | 11 |
| Far d'Empordà | 17005 | 1 | 10 | 35 |
| Mollet de Peralada | 17106 | 1 | 10 | 0 |
| Peramola | 25165 | 2 | 9 | 22 |
| Piles | 43105 | 7 | 9 | 10 |
| Tallada d'Empordà | 17195 | 1 | 9 | 19 |
| Senterada | 25202 | 8 | 8 | 24 |
| Sobremunt | 08271 | 1 | 8 | 14 |
| Marganell | 08242 | 1 | 7 | 38 |
| Morera de Montsant | 43096 | 1 | 7 | 8 |
| Savallà del Comtat | 43143 | 7 | 7 | 1 |
| Bassella | 25044 | 1 | 6 | 20 |
| Cabanabona | 25060 | 1 | 6 | 57 |
| Capolat | 08045 | 1 | 6 | 37 |
| Conesa | 43046 | 6 | 6 | 10 |
| Pontils | 43141 | 6 | 6 | 7 |
| Senan | 43146 | 4 | 6 | 4 |
| Foradada | 25094 | 1 | 5 | 98 |
| Nalec | 25145 | 1 | 5 | 6 |
| Cava | 25071 | 1 | 4 | 13 |
| Mont-ral | 43091 | 1 | 4 | 20 |
| Pradell de la Teixeta | 43115 | 1 | 4 | 3 |
| Torre de Fontaubella | 43151 | 1 | 4 | 4 |
| Guimerà | 25109 | 3 | 3 | 10 |
| Ivorra | 25114 | 1 | 3 | 50 |
| Sarroca de Bellera | 25201 | 1 | 3 | 49 |
| Renau | 43122 | 2 | 2 | 2 |
| Febró | 43057 | 1 | 1 | 0 |
| Pera | 17130 | 1 | 1 | 16 |
| Sant Agustí de Lluçanès | 08195 | 1 | 1 | 61 |
| Urús | 17206 | 1 | 1 | 18 |
| Alfara de Carles | 43008 | 1 | 1 | 25 |
| Prat de Comte | 43117 | 1 | 1 | 1 |

## Detall

### Barcelona (08019)

48 documents pendents · 2468 pàgines · 2 ja llegits amb OCR de 620 documents.

- `planejament-rpuc/RPUC-153464` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=153464&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-121475` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=121475&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-83123` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=83123&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-72023` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=72023&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-467880` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=467880&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-83521` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=83521&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-83524` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=83524&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-83529` — MEMORIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=83529&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-83541` — tom 7 Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=83541&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-83544` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=83544&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-83629` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=83629&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-83643` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=83643&downloadType=attachment&idioma=ca
- … i 36 més a `dades/ocr-pendents.json`

### Tona (08283)

183 documents pendents · 1859 pàgines · 0 ja llegits amb OCR de 289 documents.

- `planejament-rpuc/RPUC-296876` — Proposta d'acord.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=296876&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-328940` — 4.4.1_Annex. Mapes. Agrupació territorial.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=328940&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-328941` — 4.4.2_Annex. Mapes. Agrupació territorial.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=328941&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-196811` — Resolució Conseller Aprovació definitiva 13.03.09.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=196811&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-196585` — Llibre 6.04.02.Estudi d'inundabilitat.Plànols II_Sant Joan de Vilatorrada - SUBd-Coll Baix.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=196585&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-196629` — Llibre 4.01.01.05.Plànols generals.Espais oberts, estratègies d'assentaments i actuacions d'infraestructures.Conca d'Òdena.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=196629&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-196632` — Llibre 4.01.01.08.Plànols generals.Espais oberts, estratègies d'assentaments i actuacions d'infraestructures.Solsonés.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=196632&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-196633` — Llibre 4.01.01.09.Plànols generals.Riscos i vulnerabilitats.Igualada i Santa Margarida de Montbui.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=196633&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-196638` — Llibre 4.01.01.14.Plànols generals.PDU Conca d'Òdena.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=196638&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-196665` — Llibre 4.01.04.01.Plànols generals.Sant Joan de Vilatorrada - SUBd-Coll Baix.Fitxa inicial Gencat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=196665&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-196666` — Llibre 4.01.04.02.Plànols generals.Sant Joan de Vilatorrada - SUBd-Coll Baix.Situació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=196666&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-196667` — Llibre 4.01.04.03.Plànols generals.Sant Joan de Vilatorrada - SUBd-Coll Baix.Emplaçament sobre topogràfic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=196667&downloadType=attachment&idioma=ca
- … i 171 més a `dades/ocr-pendents.json`

### Palau-solità i Plegamans (08156)

30 documents pendents · 1784 pàgines · 0 ja llegits amb OCR de 328 documents.

- `planejament-rpuc/RPUC-273600` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273600&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273589` — Resposta a la resolució sobre la memòria ambiental de 30.09.2014 i a l'informe urbanístic territorial de la CTUB de 25.09.2014.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273589&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273595` — Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273595&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273596` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273596&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273677` — Avaluació econòmica i financera, agenda i informe de sostenibilitat econòmica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273677&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-412044` — Normes urbanístiques 1.b.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=412044&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273605` — Normes urbanístiques 2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273605&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273650` — P2.03.1. Normativa urbanística (SU-SUD).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273650&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273651` — P2.03.2. Normativa urbanística (SU-SUD).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273651&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273652` — P2.03.3. Normativa urbanística (SU-SUD).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273652&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273653` — P2.03.4. Normativa urbanística (SU-SUD).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273653&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273654` — P2.03.5. Normativa urbanística (SU-SUD).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273654&downloadType=attachment&idioma=ca
- … i 18 més a `dades/ocr-pendents.json`

### Alella (08003)

17 documents pendents · 1760 pàgines · 0 ja llegits amb OCR de 264 documents.

- `planejament-rpuc/RPUC-260983` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=260983&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-281504` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=281504&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262897` — Diagnosi urbanística. Memòria informativa. Anàlisi local i territorial. Volum I - 1 de 2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262897&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-408809` — Memòria descriptiva i justificativa. Volum II.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=408809&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-408810` — Memòria social. Volum X.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=408810&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262894` — Estudi d'inundabilitat dels sectors i polígons del Pla. Volum XII.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262894&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262895` — Informe de Sostenibilitat Ambiental. Volum VIII - 2 de 2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262895&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262896` — Memòria ambiental. Volum VIII - 1 de 2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262896&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-408806` — Avaluació econòmica i financera dels polígons i sectors. Volum V.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=408806&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-408808` — Informe de sostenibilitat econòmica. Vomun XI.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=408808&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-408805` — Annex complementari. Normatives i estudis sectorials vinculants. Volum III - 2 de 2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=408805&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262900` — Avaluació de la mobilitat generada. Volum IX.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262900&downloadType=attachment&idioma=ca
- … i 5 més a `dades/ocr-pendents.json`

### Cardedeu (08046)

22 documents pendents · 1741 pàgines · 0 ja llegits amb OCR de 258 documents.

- `planejament-rpuc/RPUC-278437` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=278437&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-278367` — Estudi d'inundabilitat riera Clavetaires.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=278367&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-278368` — Estudi d'inundabilitat riera Marital.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=278368&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-278369` — Estudi d'inundabilitat riera Pla Sector Nord.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=278369&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-278370` — Estudi d'inundabilitat riera Pla Sector Sud.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=278370&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-278371` — Estudi d'inundabilitat riera Pla Torrent Lliure.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=278371&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-278490` — Programa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=278490&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-278440` — 1.Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=278440&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-278441` — 2.Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=278441&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-278457` — 05.1.Catàleg de patrimoni arquitectònic i urbanístic de Cardedeu.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=278457&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-278458` — 05.2.Catàleg de patrimoni arquitectònic i urbanístic de Cardedeu.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=278458&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-278459` — 05.3.Catàleg de patrimoni arquitectònic i urbanístic de Cardedeu.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=278459&downloadType=attachment&idioma=ca
- … i 10 més a `dades/ocr-pendents.json`

### Cardona (08047)

24 documents pendents · 1709 pàgines · 0 ja llegits amb OCR de 526 documents.

- `planejament-rpuc/RPUC-269069` — Memòria justificativa de l'ordenació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269069&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269070` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269070&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269067` — Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269067&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269068` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269068&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269225` — Agenda i estudi econòmic i financer.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269225&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269072` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269072&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269189` — O.6.A. Catàleg de béns_01.PDF · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269189&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269190` — O.6.A. Catàleg de béns_02.PDF · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269190&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269191` — O.6.A. Catàleg de béns_03.PDF · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269191&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269192` — O.6.A. Catàleg de béns_04.PDF · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269192&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269193` — O.6.A. Catàleg de béns_05.PDF · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269193&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269194` — O.6.A. Catàleg de béns_06.PDF · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269194&downloadType=attachment&idioma=ca
- … i 12 més a `dades/ocr-pendents.json`

### Torà (25223)

96 documents pendents · 1580 pàgines · 2 ja llegits amb OCR de 678 documents.

- `planejament-rpuc/RPUC-313512` — Acord CPTUC 02.12.2013. Restar assabentat autorització modificació Plans territorials parcials.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=313512&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-328940` — 4.4.1_Annex. Mapes. Agrupació territorial.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=328940&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-328941` — 4.4.2_Annex. Mapes. Agrupació territorial.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=328941&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13070` — Memòria Justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13070&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13075` — CO-RE_Resolució Conseller Política Territorial i Obres Publiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13075&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13071` — CO-RE_Resolució Conseller Política Territorial i Obres Publiques 1510 R42-R13.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13071&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13072` — CO-RE_Resolució Conseller Política Territorial i Obres Publiques 1510 R49-R13.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13072&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13073` — CO-RE_Resolució Conseller Política Territorial i Obres Publiques 2790.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13073&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13074` — CO-RE_Resolució Conseller Política Territorial i Obres Publiques 851.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13074&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13068` — CU-AD_Aprovació definitiva.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13068&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13069` — CU-ASE_Aprovació suspenent executivitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13069&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13076` — Recursos.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13076&downloadType=attachment&idioma=ca
- … i 84 més a `dades/ocr-pendents.json`

### Sant Salvador de Guardiola (08098)

25 documents pendents · 1568 pàgines · 0 ja llegits amb OCR de 291 documents.

- `planejament-rpuc/RPUC-272062` — Memòria d'informació i ordenació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272062&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272063` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272063&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272056` — Annex 1. Estudi d'inundabilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272056&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272057` — Annex 2. Estudi per a la identificació de riscos geològics.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272057&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272059` — Annex 6. Tramitació de l'expedient. Informe sobre al·legacions presentades, els informes sectorials emesos en el tràmit d'informació pública i la resolució de la memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272059&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272060` — Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272060&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272061` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272061&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272112` — Avaluació econòmica i financera. Agenda informe de sostenibilitat econòmica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272112&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272065` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272065&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272105` — O.5.1. Catàleg de béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272105&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272106` — O.5.2. Catàleg de béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272106&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272064` — Annex 3. Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272064&downloadType=attachment&idioma=ca
- … i 13 més a `dades/ocr-pendents.json`

### Corbera de Llobregat (08072)

22 documents pendents · 1534 pàgines · 0 ja llegits amb OCR de 296 documents.

- `planejament-rpuc/RPUC-94812` — Memòria Text Refós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=94812&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-94811` — Memòria Text Refós subsegüent a l'aprovació definitiva.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=94811&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-94887` — Normes Urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=94887&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-593078` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=593078&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-108278` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=108278&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-174500` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=174500&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-174520` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=174520&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-174554` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=174554&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221626` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221626&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-174560` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=174560&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-174617` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=174617&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-174622` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=174622&downloadType=attachment&idioma=ca
- … i 10 més a `dades/ocr-pendents.json`

### Manresa (08113)

10 documents pendents · 1524 pàgines · 0 ja llegits amb OCR de 707 documents.

- `planejament-rpuc/RPUC-167001` — MEMÒRIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=167001&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-166997` — ANNEXES DE L¿INFORME DE SOSTENIBILITAT.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166997&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-166998` — INFORME DE SOSTENIBILITAT AMBIENTAL.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166998&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-166999` — MEMÒRIA AMBIENTAL.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166999&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-167075` — NORMATIVA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=167075&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-316446` — Normativa. Volum I.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=316446&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-316445` — Avaluació mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=316445&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-316443` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=316443&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-316492` — I.12 Catàleg de masies i cases rurals de manresa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=316492&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-316448` — Agenda i avaluació econòmica i financera.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=316448&downloadType=attachment&idioma=ca

### Cànoves i Samalús (08042)

20 documents pendents · 1521 pàgines · 0 ja llegits amb OCR de 345 documents.

- `planejament-rpuc/RPUC-214785` — Document 1.Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214785&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214786` — Document 2.Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214786&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214774` — Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214774&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214775` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214775&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214817` — Document 6.Agenda i Avaluació econòmico financera.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214817&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214788` — Document 5. Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214788&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214816` — N.06.Agenda i Avaluació econòmica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214816&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214787` — Document 4.Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214787&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214773` — Document 7.1.Catàleg de béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214773&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-219083` — Catàleg de masies i cases rurals en SNU.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=219083&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-259898` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=259898&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-111362` — INFORME AMBIENTAL.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=111362&downloadType=attachment&idioma=ca
- … i 8 més a `dades/ocr-pendents.json`

### Montmeló (08135)

15 documents pendents · 1485 pàgines · 0 ja llegits amb OCR de 336 documents.

- `planejament-rpuc/RPUC-109653` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=109653&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-231687` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=231687&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-231686` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=231686&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-231679` — Documents annexes del programa de participació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=231679&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-231680` — Informe del Text refós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=231680&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-231684` — Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=231684&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-231685` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=231685&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-231690` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=231690&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-231719` — O.10.1. Catàleg de béns arquitectònics i arqueològics.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=231719&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-231720` — O.10.2. Catàleg d'àrees i elements naturals de valor ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=231720&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-231688` — Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=231688&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-231681` — Catàleg de béns arquitectònics i arqueològics. Fitxes C1.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=231681&downloadType=attachment&idioma=ca
- … i 3 més a `dades/ocr-pendents.json`

### Begues (08020)

17 documents pendents · 1462 pàgines · 0 ja llegits amb OCR de 186 documents.

- `planejament-rpuc/RPUC-163074` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163074&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163073` — memoria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163073&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163071` — informe mediambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163071&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163081` — Annex normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163081&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163082` — Normativa urbanística i ordenances.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163082&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163083` — ordenançes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163083&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-102914` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=102914&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-102921` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=102921&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-106695` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=106695&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114769` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114769&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-192551` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=192551&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-198028` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=198028&downloadType=attachment&idioma=ca
- … i 5 més a `dades/ocr-pendents.json`

### Olèrdola (08145)

14 documents pendents · 1347 pàgines · 0 ja llegits amb OCR de 328 documents.

- `planejament-rpuc/RPUC-169011` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=169011&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-169009` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=169009&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-169014` — Normes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=169014&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-169043` — N.04.Catàleg de masies i cases rurals.Inventari d'altres edificacions en sòl no urbanitzable.Situació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=169043&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-169044` — N.06.Programa d'actuació del territori.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=169044&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-169005` — Catàleg.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=169005&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-219646` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=219646&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238601` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238601&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-259112` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=259112&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-265824` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=265824&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-95021` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=95021&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-192112` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=192112&downloadType=attachment&idioma=ca
- … i 2 més a `dades/ocr-pendents.json`

### Lliçà d'Amunt (08107)

25 documents pendents · 1309 pàgines · 0 ja llegits amb OCR de 258 documents.

- `planejament-rpuc/RPUC-266170` — Memòria de l'ordenació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=266170&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-266171` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=266171&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-266168` — Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=266168&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-266169` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=266169&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-266195` — Informe de sostenibilitat econòmica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=266195&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-266189` — O.05. Catàleg de béns protegits. Localització de béns protegits.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=266189&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-266190` — O.06. Catàleg de costruccions en sòl no urbanitzable. Localització de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=266190&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-266172` — Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=266172&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-266166` — Catàleg de béns protegits.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=266166&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-266167` — Catàleg de construccions en sòl no urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=266167&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-300846` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=300846&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214547` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214547&downloadType=attachment&idioma=ca
- … i 13 més a `dades/ocr-pendents.json`

### Caldes de Montbui (08033)

19 documents pendents · 1297 pàgines · 0 ja llegits amb OCR de 192 documents.

- `planejament-rpuc/RPUC-193749` — Memòria de la informació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=193749&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-193748` — Memòria de l'ordenació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=193748&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-193738` — Informe ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=193738&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-193753` — Normativa I.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=193753&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-193754` — Normativa II.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=193754&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-193751` — Normativa.Annex A.Polígons d'actuació i sectors.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=193751&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-193752` — Normativa.Annex B.Fitxes de les Normes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=193752&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-200929` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=200929&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204228` — Estudi d'inundabilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204228&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-217062` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=217062&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-218595` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=218595&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-219381` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=219381&downloadType=attachment&idioma=ca
- … i 7 més a `dades/ocr-pendents.json`

### Roca del Vallès (08181)

22 documents pendents · 1297 pàgines · 0 ja llegits amb OCR de 670 documents.

- `planejament-rpuc/RPUC-264968` — Annex Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=264968&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-264969` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=264969&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-265019` — Programa d'actuació i estudi econòmic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=265019&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-264970` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=264970&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-160887` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160887&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-161543` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161543&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163051` — MEMORIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163051&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163454` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163454&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-105095` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=105095&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-166372` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166372&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-167100` — MEMÒRIA I NORMATIVA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=167100&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114071` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114071&downloadType=attachment&idioma=ca
- … i 10 més a `dades/ocr-pendents.json`

### Pontons (08168)

24 documents pendents · 1296 pàgines · 0 ja llegits amb OCR de 325 documents.

- `planejament-rpuc/RPUC-158357` — memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158357&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-158384` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158384&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-180665` — Memòria_justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=180665&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-180666` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=180666&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238772` — Document unitari. Annexos.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238772&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238769` — Estudi d'inundabilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238769&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238770` — Informe de sostenibilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238770&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238771` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238771&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-236423` — Informe de Sostenibilitat Ambiental Preliminar.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=236423&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-320014` — Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=320014&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-320016` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=320016&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-320015` — Memòria ambiental després de la resolució.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=320015&downloadType=attachment&idioma=ca
- … i 12 més a `dades/ocr-pendents.json`

### Hospitalet de Llobregat (08101)

26 documents pendents · 1279 pàgines · 0 ja llegits amb OCR de 425 documents.

- `planejament-rpuc/RPUC-232675` — Memòria de l'ARE La Remunta.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232675&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232676` — Memòria general.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232676&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232672` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232672&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232671` — Estudi mobilitat i memòria arqueològica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232671&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232694` — Avaluació de sostenibilitat econòmica de l'ARE La Remunta.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232694&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232695` — Bases tècniques i econòmiques. Avaluació econòmica i financera.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232695&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232696` — Programació de les actuacions.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232696&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232677` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232677&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262333` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262333&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-153520` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=153520&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154519` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154519&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122254` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122254&downloadType=attachment&idioma=ca
- … i 14 més a `dades/ocr-pendents.json`

### Avinyonet del Penedès (08013)

14 documents pendents · 1275 pàgines · 0 ja llegits amb OCR de 290 documents.

- `planejament-rpuc/RPUC-167742` — Memòria de l'ordenació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=167742&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-167743` — Memòria informativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=167743&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-167740` — Informe d'avaluació ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=167740&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-167810` — Annexes normativa urbanística.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=167810&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-167812` — Normativa urbanística.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=167812&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-167745` — Annex. Catàleg de bens a protegitr.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=167745&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175090` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175090&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-199525` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=199525&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-247690` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=247690&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-229792` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=229792&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-229780` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=229780&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272573` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272573&downloadType=attachment&idioma=ca
- … i 2 més a `dades/ocr-pendents.json`

### Campins (08039)

9 documents pendents · 1204 pàgines · 0 ja llegits amb OCR de 214 documents.

- `planejament-rpuc/RPUC-272984` — Memòria descriptiva.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272984&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272983` — Memòria d'ordenació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272983&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272985` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272985&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272980` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272980&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273008` — Programa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273008&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272988` — Normativa urbanística.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272988&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272987` — Normativa urbanística. Fitxes dels béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272987&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272986` — Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272986&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272979` — Catàleg de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272979&downloadType=attachment&idioma=ca

### Fogars de la Selva (08082)

11 documents pendents · 1202 pàgines · 0 ja llegits amb OCR de 315 documents.

- `planejament-rpuc/RPUC-239224` — Memòria descriptiva i justificativa de l'ordenació (1).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=239224&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-239225` — Memòria descriptiva i justificativa de l'ordenació (2).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=239225&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-239226` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=239226&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-239218` — Estudi impacte ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=239218&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-239219` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=239219&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-239329` — Agenda i avaluació econòmica i financera.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=239329&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-239304` — O.06. Estudi de l'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=239304&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-239305` — O.07. Estudi de l'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=239305&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-239216` — Catàleg béns protegits.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=239216&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-239217` — Catàleg masies i cases rurals en sòl no urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=239217&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-101214` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=101214&downloadType=attachment&idioma=ca

### Castellet i la Gornal (08058)

19 documents pendents · 1177 pàgines · 0 ja llegits amb OCR de 304 documents.

- `planejament-rpuc/RPUC-234127` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=234127&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-167637` — Memòria descriptiva i justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=167637&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-167635` — INFORME MEDIAMBIENTAL.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=167635&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-167683` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=167683&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-167684` — Ordenances de l'edificació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=167684&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-167639` — Catàleg de Béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=167639&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175991` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175991&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175993` — 04.1.Sistema d'espais lliures.Equipaments i zones protegides.Catàleg de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175993&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175994` — 04.2.Sistema d'espais lliures.Equipaments i zones protegides.Catàleg de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175994&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175996` — 04.2.Sistema d'espais lliures.Equipaments i zones protegides.Catàleg de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175996&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-198020` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=198020&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-188425` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=188425&downloadType=attachment&idioma=ca
- … i 7 més a `dades/ocr-pendents.json`

### Masnou (08118)

14 documents pendents · 1151 pàgines · 0 ja llegits amb OCR de 574 documents.

- `planejament-rpuc/RPUC-232362` — Memòria descriptiva i justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232362&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232364` — Normativa urbanística. Tom II.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232364&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-248169` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=248169&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-248167` — Annex A-1. Estudi de Mobilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=248167&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-235379` — Annex-1. Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=235379&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-235377` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=235377&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-235382` — O.Plànols de proposta no normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=235382&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-260713` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=260713&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-260710` — Annex. Informe resposta organismes i al·legacions.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=260710&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-260711` — Informe de sostenibilitat ambiental refós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=260711&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-260712` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=260712&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-260714` — Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=260714&downloadType=attachment&idioma=ca
- … i 2 més a `dades/ocr-pendents.json`

### Badalona (08015)

22 documents pendents · 1134 pàgines · 0 ja llegits amb OCR de 592 documents.

- `planejament-rpuc/RPUC-280169` — Estudi econòmic i financer.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=280169&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-280170` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=280170&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-209310` — 1.0.Memòria general aprovada 28.06.2010.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=209310&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-209311` — 1.3.Memòria ARE La Remunta de l'Hospitalet de Llobregat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=209311&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-209308` — 6.3.Estudis justificatius ARE La Remunta de l'Hospitalet de Llobregat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=209308&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-209317` — 3.0 Bases tècniques i econòmiques.Avaluació económica financera aprovades 28.06.2010.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=209317&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-209313` — 5.Normativa aprovada 28.06.2010.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=209313&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154051` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154051&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154305` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154305&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122042` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122042&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154643` — MEMORIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154643&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154654` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154654&downloadType=attachment&idioma=ca
- … i 10 més a `dades/ocr-pendents.json`

### Roda de Ter (08183)

16 documents pendents · 1128 pàgines · 0 ja llegits amb OCR de 136 documents.

- `planejament-rpuc/RPUC-211866` — 01.Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=211866&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-211854` — Informe tècnic d'al·legacions.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=211854&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-211855` — 04.Annex Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=211855&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-211856` — 04.Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=211856&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-211857` — 04.Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=211857&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-211870` — 03.Programa d'actuacions Bases tècniques i econòmiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=211870&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-211867` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=211867&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-206033` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=206033&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204485` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204485&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204490` — 05.Normes subsidiàries planejament vigent.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204490&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-102245` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=102245&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214868` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214868&downloadType=attachment&idioma=ca
- … i 4 més a `dades/ocr-pendents.json`

### Pacs del Penedès (08154)

12 documents pendents · 1126 pàgines · 0 ja llegits amb OCR de 299 documents.

- `planejament-rpuc/RPUC-163870` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163870&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163880` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163880&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-108337` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=108337&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-108350` — Normes Subsidiaries Del Planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=108350&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116443` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116443&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-118295` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=118295&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-257541` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=257541&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-117200` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=117200&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-80402` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=80402&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116447` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116447&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-219385` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=219385&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-81473` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=81473&downloadType=attachment&idioma=ca

### Cornellà de Llobregat (08073)

13 documents pendents · 1111 pàgines · 4 ja llegits amb OCR de 1294 documents.

- `planejament-rpuc/RPUC-121437` — MEMÒRIA JUSTIFICATIVA DE L'ORDENACIÓ I.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=121437&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-121438` — MEMÒRIA JUSTIFICATIVA DE L'ORDENACIÓ II.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=121438&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-121439` — MEMÒRIA. MUNICIPIS.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=121439&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122327` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122327&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-280217` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=280217&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-341567` — Document unitari transcripcions 1.2000 PGM.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=341567&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-341568` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=341568&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122980` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122980&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157941` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157941&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-123176` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=123176&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-159871` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159871&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-123380` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=123380&downloadType=attachment&idioma=ca
- … i 1 més a `dades/ocr-pendents.json`

### Granollers (08096)

13 documents pendents · 1094 pàgines · 0 ja llegits amb OCR de 340 documents.

- `planejament-rpuc/RPUC-261917` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=261917&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238120` — Memòria descriptiva i justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238120&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238121` — Memòria informativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238121&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238122` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238122&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238114` — Informe mediambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238114&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238136` — Agenda i Estudi econòmic i financer.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238136&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238124` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238124&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238123` — Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238123&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238113` — Catàleg de masies i cases rurals del sòl no urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238113&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-263932` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=263932&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-104857` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=104857&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-104870` — 18_ Annex Normativa Urbanística.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=104870&downloadType=attachment&idioma=ca
- … i 1 més a `dades/ocr-pendents.json`

### Berga (08022)

13 documents pendents · 1067 pàgines · 0 ja llegits amb OCR de 470 documents.

- `planejament-rpuc/RPUC-221719` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221719&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-237342` — POUM de Berga. Correcció d'errada material a la zona Pedregals. Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=237342&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221784` — Agenda econòmica i financera.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221784&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221720` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221720&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221684` — Catàleg de béns.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221684&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204627` — Modificació 19_Avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204627&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204628` — Modificació 19_Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204628&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-226201` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=226201&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-227445` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=227445&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-237532` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=237532&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238425` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238425&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-240880` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=240880&downloadType=attachment&idioma=ca
- … i 1 més a `dades/ocr-pendents.json`

### Papiol (08158)

14 documents pendents · 1063 pàgines · 151 ja llegits amb OCR de 1858 documents.

- `planejament-rpuc/RPUC-121482` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=121482&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154753` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154753&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154775` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154775&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122269` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122269&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122327` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122327&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-280217` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=280217&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-346464` — Document unitari transcripcions 1.2000 PGM.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=346464&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-346465` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=346465&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-162821` — 2_ Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=162821&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-162822` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=162822&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-124473` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=124473&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-124995` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=124995&downloadType=attachment&idioma=ca
- … i 2 més a `dades/ocr-pendents.json`

### Collsuspina (08070)

14 documents pendents · 1063 pàgines · 0 ja llegits amb OCR de 114 documents.

- `planejament-rpuc/RPUC-150048` — Memòria Informativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=150048&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-150076` — normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=150076&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113817` — 1_ TEXT REFÒS MODIFICACIÓ PUNTUAL NORMES SUBSIDIÀRIES....pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113817&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-201399` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=201399&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-205496` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=205496&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-218639` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=218639&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-261378` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=261378&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-274693` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=274693&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-290927` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=290927&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-119627` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=119627&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-200895` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=200895&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-218267` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=218267&downloadType=attachment&idioma=ca
- … i 2 més a `dades/ocr-pendents.json`

### Castellbell i el Vilar (08053)

18 documents pendents · 1054 pàgines · 5 ja llegits amb OCR de 397 documents.

- `planejament-rpuc/RPUC-269003` — Estudi hidrològic del riu Llobregat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269003&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-135060` — MEMÒRIA JUSTIFICATIVA I INFORME DE LES AL·LEGACIONS PRESENTADES EN LA FASE D'EXPOSICIÓ PÚBLICA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=135060&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-135068` — NORMATIVA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=135068&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-87987` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=87987&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-88377` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=88377&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-94567` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=94567&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-112157` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=112157&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113629` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113629&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114483` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114483&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114480` — 2_ INFORME MEDIAMBIENTAL MODIFICACIÓ PUNTUAL PLA ESPECIAL....pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114480&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214590` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214590&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269039` — Document unitari. Text refós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269039&downloadType=attachment&idioma=ca
- … i 6 més a `dades/ocr-pendents.json`

### Olost (08149)

18 documents pendents · 1050 pàgines · 0 ja llegits amb OCR de 159 documents.

- `planejament-rpuc/RPUC-223270` — Document 1_Memòria descriptiva i justificativa_Informació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=223270&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-223271` — Document 2_Memòria descriptiva i justificativa_Ordenació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=223271&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-223272` — Document 3_Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=223272&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-223262` — Document 11_Informe al·legacions i organismes sectorials.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=223262&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-223267` — Document 4_Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=223267&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-223268` — Document 5_Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=223268&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-223317` — Document 10_Agenda, Avaluació i Informe de sostenibilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=223317&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-223295` — E.01.Estudi de mobilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=223295&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-223296` — E.02.1.Estudi de mobilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=223296&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-223297` — E.02.2.Estudi de mobilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=223297&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-223298` — E.02.3.Estudi de mobilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=223298&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-223299` — E.02.4.Estudi de mobilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=223299&downloadType=attachment&idioma=ca
- … i 6 més a `dades/ocr-pendents.json`

### Martorelles (08115)

20 documents pendents · 1022 pàgines · 0 ja llegits amb OCR de 243 documents.

- `planejament-rpuc/RPUC-136051` — MEMÒRIA DE LA INFORMACIÓ 1.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=136051&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-136052` — MEMÒRIA DE LA INFORMACIÓ 2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=136052&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-136053` — MEMÒRIA DE LA ORDENACIÓ.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=136053&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-136126` — NORMES URBANÍSTIQUES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=136126&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-136120` — O.06.Programa actuació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=136120&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-159108` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159108&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-86390` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=86390&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-87074` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=87074&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-88816` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=88816&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-93834` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=93834&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-94068` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=94068&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-95499` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=95499&downloadType=attachment&idioma=ca
- … i 8 més a `dades/ocr-pendents.json`

### Gelida (08091)

21 documents pendents · 1010 pàgines · 0 ja llegits amb OCR de 462 documents.

- `planejament-rpuc/RPUC-248960` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=248960&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270248` — 1. Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270248&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270249` — 7. Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270249&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270304` — 6. Avaluació econòmica i agenda.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270304&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270294` — N-5.1. Catàleg de patrimoni arquitectònic, arqueològic i natural. Full 1 de 4.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270294&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270295` — N-5.1. Catàleg de patrimoni arquitectònic, arqueològic i natural. Full 2 de 4.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270295&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270296` — N-5.1. Catàleg de patrimoni arquitectònic, arqueològic i natural. Full 3 de 4.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270296&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270297` — N-5.1. Catàleg de patrimoni arquitectònic, arqueològic i natural. Full 4 de 4.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270297&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270298` — N-5.2. Catàleg de patrimoni arquitectònic, arqueològic i natural. Full 1 de 2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270298&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270299` — N-5.2. Catàleg de patrimoni arquitectònic, arqueològic i natural. Full 2 de 2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270299&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270250` — 8. Estudi de mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270250&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-248805` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=248805&downloadType=attachment&idioma=ca
- … i 9 més a `dades/ocr-pendents.json`

### Olvan (08144)

22 documents pendents · 1009 pàgines · 0 ja llegits amb OCR de 280 documents.

- `planejament-rpuc/RPUC-149533` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149533&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-149545` — 6.A.Sòl Urbà_Nucli Olvan. Plànol d'Ordenació_Àrees de Referències de les Ordenances. Alineacions..pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149545&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-149546` — 6.B.Sòl Urbà_Nucli Rosal. Plànol d'Ordenació_Àrees de Referències de les Ordenances. Alineacions..pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149546&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-94515` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=94515&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-104076` — 2b Estudi informatiu nova crtra eix del llobregat departament PT i OP de la generailitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=104076&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-108086` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=108086&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-108235` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=108235&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113659` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113659&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-180922` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=180922&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-180917` — Estudi_inundabilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=180917&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-180918` — Informe_sostenibilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=180918&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-180919` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=180919&downloadType=attachment&idioma=ca
- … i 10 més a `dades/ocr-pendents.json`

### Pallejà (08157)

17 documents pendents · 1008 pàgines · 0 ja llegits amb OCR de 250 documents.

- `planejament-rpuc/RPUC-122327` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122327&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-155303` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=155303&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-280217` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=280217&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-345682` — Document unitari transcripcions 1.2000 PGM.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=345682&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-345683` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=345683&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-159668` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159668&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-123563` — memoria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=123563&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-123572` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=123572&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-378132` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=378132&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-378141` — Plànol adjunt informe Junta d'aigües.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=378141&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-124989` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=124989&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-125823` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=125823&downloadType=attachment&idioma=ca
- … i 5 més a `dades/ocr-pendents.json`

### Molins de Rei (08123)

14 documents pendents · 986 pàgines · 0 ja llegits amb OCR de 311 documents.

- `planejament-rpuc/RPUC-154657` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154657&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122269` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122269&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122327` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122327&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122349` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122349&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154811` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154811&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-155157` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=155157&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-155297` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=155297&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-280217` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=280217&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-342977` — Document unitari transcripcions 1.2000 PGM.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=342977&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-342978` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=342978&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122960` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122960&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-123194` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=123194&downloadType=attachment&idioma=ca
- … i 2 més a `dades/ocr-pendents.json`

### Collbató (08069)

19 documents pendents · 973 pàgines · 0 ja llegits amb OCR de 350 documents.

- `planejament-rpuc/RPUC-154700` — MEMÒRIA - ESTUDI ECONÒMIC - ACTUACIONS.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154700&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154710` — NORMES URBANÍSTIQUES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154710&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-165033` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=165033&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-165282` — MEMÒRIA ARTICLES I MODIFICACIONS.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=165282&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-165283` — MEMÒRIA I ACTUACIONS.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=165283&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-165293` — NORMES URBANÍSTIQUES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=165293&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-103652` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=103652&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113564` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113564&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116156` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116156&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-117915` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=117915&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-118547` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=118547&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-120832` — INFORME AMBIENTAL.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=120832&downloadType=attachment&idioma=ca
- … i 7 més a `dades/ocr-pendents.json`

### Hostalets de Pierola (08162)

17 documents pendents · 971 pàgines · 0 ja llegits amb OCR de 165 documents.

- `planejament-rpuc/RPUC-120832` — INFORME AMBIENTAL.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=120832&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-120833` — PROJECTE I ESTUDI D'IMPACTE AMBIENTAL.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=120833&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-160195` — Memoria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160195&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-160211` — Normes Urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160211&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-94171` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=94171&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-95494` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=95494&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-95877` — normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=95877&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-106011` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=106011&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-112154` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=112154&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-194194` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=194194&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-194195` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=194195&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-194197` — 02.03.02.Normes subsidiàries prèvies a la modificació.Zonificació i ordenació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=194197&downloadType=attachment&idioma=ca
- … i 5 més a `dades/ocr-pendents.json`

### Santpedor (08192)

11 documents pendents · 965 pàgines · 0 ja llegits amb OCR de 482 documents.

- `planejament-rpuc/RPUC-249293` — EI. Estudi d'inundabilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=249293&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-249294` — EIRG. Estudi d'identificació de riscos geològics.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=249294&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-249296` — ISA. Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=249296&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-249297` — MA. Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=249297&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-249325` — AAEF. Agenda i avaluació econòmica i financera.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=249325&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-249300` — N1. Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=249300&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-249299` — EMG. Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=249299&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-249295` — N2. Precatàleg de Béns protegits.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=249295&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-305834` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=305834&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-283120` — Estudi d'impacte i integració paisatgística.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=283120&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-283122` — Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=283122&downloadType=attachment&idioma=ca

### Esplugues de Llobregat (08077)

16 documents pendents · 960 pàgines · 0 ja llegits amb OCR de 725 documents.

- `planejament-rpuc/RPUC-122093` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122093&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122269` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122269&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122327` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122327&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-280217` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=280217&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-353129` — Document unitari transcripcions 1.2000 PGM.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=353129&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-353130` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=353130&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-123028` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=123028&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-123199` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=123199&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-160129` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160129&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-160528` — MEMÒRIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160528&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-160525` — INFORME - 1.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160525&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-160526` — INFORME - 2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160526&downloadType=attachment&idioma=ca
- … i 4 més a `dades/ocr-pendents.json`

### Avià (08011)

12 documents pendents · 949 pàgines · 0 ja llegits amb OCR de 326 documents.

- `planejament-rpuc/RPUC-191638` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=191638&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-191639` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=191639&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221279` — Memòria descriptiva i justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221279&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221280` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221280&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221276` — Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221276&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221277` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221277&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221356` — Agenda i Avaluació econòmica i financera.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221356&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221281` — Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221281&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273400` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273400&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269054` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269054&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-220415` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=220415&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-298001` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=298001&downloadType=attachment&idioma=ca

### Abrera (08001)

11 documents pendents · 943 pàgines · 19 ja llegits amb OCR de 1069 documents.

- `planejament-rpuc/RPUC-205340` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=205340&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-205339` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=205339&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-196191` — Llibre 6.05.03.Estudi de la prospecció arqueològica_pàg. 031-060_Sant Vicenç dels Horts - La Façana.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=196191&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-196200` — Llibre 6.06.04.00.Estudi previ de potencialitat paisatgística_Sant Boi de Llobregat - Riera de Can Solé.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=196200&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-149318` — memoria justificada i annexe a la memoria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149318&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-149340` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149340&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-160958` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160958&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-162816` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=162816&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163000` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163000&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-206109` — Estudi històric i arqueològic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=206109&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-101322` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=101322&downloadType=attachment&idioma=ca

### Montgat (08126)

10 documents pendents · 925 pàgines · 0 ja llegits amb OCR de 356 documents.

- `planejament-rpuc/RPUC-122212` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122212&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122327` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122327&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122410` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122410&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122524` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122524&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-280217` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=280217&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-345356` — Document unitari transcripcions 1.2000 PGM.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=345356&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-345357` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=345357&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-149861` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149861&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-124118` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=124118&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-124270` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=124270&downloadType=attachment&idioma=ca

### Òdena (08143)

28 documents pendents · 915 pàgines · 0 ja llegits amb OCR de 369 documents.

- `planejament-rpuc/RPUC-164343` — MEMÒRIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=164343&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-164408` — NORMES URBANÍSTIQUES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=164408&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-166481` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166481&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-179513` — Estudi_climatològic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=179513&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-179532` — 14.Seccions tipus de l'estudi hidrològic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=179532&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-179533` — Estudi_seguretat_i_salut.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=179533&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-179534` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=179534&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-115341` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=115341&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-119391` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=119391&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-151607` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=151607&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-151446` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=151446&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-194096` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=194096&downloadType=attachment&idioma=ca
- … i 16 més a `dades/ocr-pendents.json`

### Sabadell (08187)

15 documents pendents · 913 pàgines · 0 ja llegits amb OCR de 347 documents.

- `planejament-rpuc/RPUC-150295` — MEMÒRIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=150295&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-150389` — NORMES URBANÍSTIQUES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=150389&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-96476` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=96476&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-98979` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=98979&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-99856` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=99856&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-99859` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=99859&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-101920` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=101920&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-101974` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=101974&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-102083` — MEMÒRIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=102083&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-102073` — CATÀLEG ELEMENTS PATRIMONIALS.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=102073&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-104537` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=104537&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-105926` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=105926&downloadType=attachment&idioma=ca
- … i 3 més a `dades/ocr-pendents.json`

### Castelldefels (08056)

8 documents pendents · 907 pàgines · 4 ja llegits amb OCR de 380 documents.

- `planejament-rpuc/RPUC-122212` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122212&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122327` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122327&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-280217` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=280217&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-341861` — Memòria (resolució 16.12.1986).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=341861&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-341862` — Memòria (resolució 26.07.1983).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=341862&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157395` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157395&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-158313` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158313&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-123514` — memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=123514&downloadType=attachment&idioma=ca

### Llagosta (08105)

16 documents pendents · 888 pàgines · 0 ja llegits amb OCR de 492 documents.

- `planejament-rpuc/RPUC-155928` — Memoria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=155928&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-155940` — Normes Urbanistiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=155940&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-155935` — O.06.Programa d'actuació i sectors de desenvoupament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=155935&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-155936` — Plànol Normativa.Solució 1 Alçat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=155936&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-155937` — Plànol Normativa.Solució 2 Alçat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=155937&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-155938` — Plànol Normativa.Solució 3 Alçat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=155938&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-159204` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159204&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-160911` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160911&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-162213` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=162213&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163035` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163035&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-166358` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166358&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-166370` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166370&downloadType=attachment&idioma=ca
- … i 4 més a `dades/ocr-pendents.json`

### Calders (08034)

9 documents pendents · 875 pàgines · 0 ja llegits amb OCR de 296 documents.

- `planejament-rpuc/RPUC-228815` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=228815&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-228810` — Informe de sosteniblitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=228810&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-228811` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=228811&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-228812` — Síntesi informe ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=228812&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-228817` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=228817&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-228816` — Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=228816&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-276027` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=276027&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-90167` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=90167&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-286417` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=286417&downloadType=attachment&idioma=ca

### Castellnou de Bages (08062)

15 documents pendents · 865 pàgines · 0 ja llegits amb OCR de 246 documents.

- `planejament-rpuc/RPUC-233286` — Memòria d'informació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=233286&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-233283` — Memòria d'ordenació. Memòria social. Agenda i avaluació econòmica. Informe de sostenibilitat econòmica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=233283&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-233279` — Estudi de riscos geològics.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=233279&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-233281` — Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=233281&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-233282` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=233282&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-233288` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=233288&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-233287` — Estudi d'Avaluació de la Mobilitat Generada a les noves àrees d'urbanització projectades.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=233287&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-233280` — Catàleg de béns.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=233280&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-246535` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=246535&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270563` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270563&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273388` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273388&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-297888` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=297888&downloadType=attachment&idioma=ca
- … i 3 més a `dades/ocr-pendents.json`

### Mataró (08121)

13 documents pendents · 864 pàgines · 0 ja llegits amb OCR de 309 documents.

- `planejament-rpuc/RPUC-161285` — Informe De Alegacions.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161285&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-161286` — Memoria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161286&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-161345` — Normes Urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161345&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-150108` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=150108&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-96078` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=96078&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-150112` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=150112&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-97067` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=97067&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-164010` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=164010&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-97474` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=97474&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-98861` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=98861&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-676541` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=676541&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-150243` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=150243&downloadType=attachment&idioma=ca
- … i 1 més a `dades/ocr-pendents.json`

### Rajadell (08178)

16 documents pendents · 863 pàgines · 0 ja llegits amb OCR de 244 documents.

- `planejament-rpuc/RPUC-272352` — Memòria descriptiva i justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272352&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272353` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272353&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272350` — Memòria ambiental. Estudi identificació riscos geològics.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272350&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272380` — Agenda i avaluació econòmica. Informe de sostenibilitat econòmica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272380&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272355` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272355&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272364` — i_09a. Planejament vigent. Normes subsidiàries i planejament derivat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272364&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272365` — i_09b. Planejament vigent. Normes subsidiàries i planejament derivat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272365&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272374` — n_03. Zonificació del sòl no urbanitzable. Catàleg del patrimoni arquitectònic i vegetal i catàleg de masies rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272374&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272354` — Estudi de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272354&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272347` — Catàleg de béns protegits.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272347&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-278248` — Proposta de Modificació de Fitxa ID-82 del Catàleg de Masies i Cases Rurals Susceptibles de Recuperació o Preservació de Rajadell.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=278248&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-299420` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=299420&downloadType=attachment&idioma=ca
- … i 4 més a `dades/ocr-pendents.json`

### Oristà (08151)

19 documents pendents · 861 pàgines · 0 ja llegits amb OCR de 142 documents.

- `planejament-rpuc/RPUC-221527` — Memòria i Annexos 1-2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221527&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221524` — Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221524&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221525` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221525&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221582` — Avaluació, Agenda i Informe de sostenibilitat econòmica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221582&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221529` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221529&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221565` — O.03.0.Catàleg de masies i cases rurals.Inventari edificacions SNU.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221565&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221566` — O.03.1.Catàleg de masies i cases rurals.Inventari edificacions SNU.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221566&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221567` — O.03.2.Catàleg de masies i cases rurals.Inventari edificacions SNU.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221567&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221568` — O.03.3.Catàleg de masies i cases rurals.Inventari edificacions SNU.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221568&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221569` — O.03.4.Catàleg de masies i cases rurals.Inventari edificacions SNU.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221569&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221570` — O.04.0.Catàleg - Inventari béns interés arquitectònic, natural i cultural a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221570&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221571` — O.04.1.Catàleg - Inventari béns interés arquitectònic, natural i cultural a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221571&downloadType=attachment&idioma=ca
- … i 7 més a `dades/ocr-pendents.json`

### Llinars del Vallès (08106)

16 documents pendents · 860 pàgines · 0 ja llegits amb OCR de 226 documents.

- `planejament-rpuc/RPUC-96875` — Normes urbanistiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=96875&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-96873` — N6 Programa d'Actuació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=96873&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116275` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116275&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-188367` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=188367&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-188366` — Estudi d'inundabilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=188366&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-206083` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=206083&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-229888` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=229888&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-213263` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=213263&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-286104` — Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=286104&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-286105` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=286105&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-286103` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=286103&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-286106` — Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=286106&downloadType=attachment&idioma=ca
- … i 4 més a `dades/ocr-pendents.json`

### Cabanyes (08027)

8 documents pendents · 812 pàgines · 0 ja llegits amb OCR de 261 documents.

- `planejament-rpuc/RPUC-97354` — MEMÒRIA JUSTIFICATIVA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=97354&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-97359` — NORMATIVA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=97359&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-102644` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=102644&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-110066` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=110066&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-220421` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=220421&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-117206` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=117206&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116129` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116129&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-212442` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=212442&downloadType=attachment&idioma=ca

### Montcada i Reixac (08125)

10 documents pendents · 801 pàgines · 0 ja llegits amb OCR de 382 documents.

- `planejament-rpuc/RPUC-122269` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122269&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122327` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122327&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-155456` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=155456&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-280217` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=280217&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-345108` — Document unitari transcripcions 1.2000 PGM.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=345108&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-345109` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=345109&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157581` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157581&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-158066` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158066&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-160260` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160260&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-160406` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160406&downloadType=attachment&idioma=ca

### Castellgalí (08061)

13 documents pendents · 798 pàgines · 0 ja llegits amb OCR de 329 documents.

- `planejament-rpuc/RPUC-262760` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262760&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262759` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262759&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262758` — ISA - Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262758&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262762` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262762&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262761` — Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262761&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262756` — Catàleg de béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262756&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262757` — Catàleg de masies i cases rurals susceptibles de reconstrucció o rehabilitació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262757&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190136` — Memòria d'informació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190136&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190137` — Memòria d'ordenació i Gestió.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190137&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190138` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190138&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190133` — Estudi d'inundabilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190133&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190134` — Informe ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190134&downloadType=attachment&idioma=ca
- … i 1 més a `dades/ocr-pendents.json`

### Castellar del Vallès (08051)

13 documents pendents · 789 pàgines · 0 ja llegits amb OCR de 361 documents.

- `planejament-rpuc/RPUC-273235` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273235&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-290507` — Certificats informe tràmit informació pública.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=290507&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-290508` — Informe tràmit d'informació pública.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=290508&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-290516` — Informe sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=290516&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-290517` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=290517&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-290519` — Memòria de la informació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=290519&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-290518` — Memòria d'ordenació urbanística.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=290518&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-290520` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=290520&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-168405` — INFORME AMBIENTAL.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=168405&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-168449` — NORMATIVA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=168449&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-261764` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=261764&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-261763` — Informe ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=261763&downloadType=attachment&idioma=ca
- … i 1 més a `dades/ocr-pendents.json`

### Orís (08150)

15 documents pendents · 786 pàgines · 21 ja llegits amb OCR de 536 documents.

- `planejament-rpuc/RPUC-264661` — 1. Memòria descriptiva i justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=264661&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-264662` — 5. Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=264662&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-264656` — 8. Estudi d'inundabilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=264656&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-264657` — 9. Estudi preliminar de riscos.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=264657&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-264659` — 3. Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=264659&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-264660` — 4. Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=264660&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-264700` — 6. Agenda i avaluació econòmica i financera. Informe de sostenibilitat econòmica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=264700&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-264663` — 2. Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=264663&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-264658` — 7. Catàleg de patrimoni.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=264658&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-230429` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=230429&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-230425` — Estudi d'impacte i integració paisatgística.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=230425&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-230426` — Estudi geològic i geotècnic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=230426&downloadType=attachment&idioma=ca
- … i 3 més a `dades/ocr-pendents.json`

### Sant Iscle de Vallalta (08193)

20 documents pendents · 773 pàgines · 0 ja llegits amb OCR de 297 documents.

- `planejament-rpuc/RPUC-149808` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149808&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-150033` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=150033&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-106561` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=106561&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-111376` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=111376&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116172` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116172&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-118317` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=118317&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-118328` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=118328&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-118332` — 5_Secció Tipus Normativa .pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=118332&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-144826` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=144826&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-187981` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187981&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-187977` — Annex 2. Informe mediambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187977&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-187983` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187983&downloadType=attachment&idioma=ca
- … i 8 més a `dades/ocr-pendents.json`

### Montornès del Vallès (08136)

22 documents pendents · 745 pàgines · 0 ja llegits amb OCR de 236 documents.

- `planejament-rpuc/RPUC-160066` — MEMÒRIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160066&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-160094` — NORMES URBANÍSTIQUES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160094&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-90591` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=90591&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163026` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163026&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-241471` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=241471&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-165096` — MEMORIA JUSTIFICATIVA Modificació puntual del P.G.O de Montornés Del Vallés al sector industrial H.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=165096&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-165097` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=165097&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-165295` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=165295&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-166167` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166167&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-166504` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166504&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-111308` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=111308&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113170` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113170&downloadType=attachment&idioma=ca
- … i 10 més a `dades/ocr-pendents.json`

### Figaró-Montmany (08134)

12 documents pendents · 740 pàgines · 0 ja llegits amb OCR de 238 documents.

- `planejament-rpuc/RPUC-269280` — Memòria de la informació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269280&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269279` — Memòria de l'ordenació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269279&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269281` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269281&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269266` — Informe ambiental preliminar.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269266&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269267` — Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269267&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269268` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269268&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269325` — Informe de sostenibilitat econòmica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269325&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269282` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269282&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-412111` — O.7. Catàleg edificacions en sòl no urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=412111&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-412112` — O.8. Gestió urbanística i programa d'actuació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=412112&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269264` — Catàleg de contruccions en sòl no urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269264&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-299695` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=299695&downloadType=attachment&idioma=ca

### Palafolls (08155)

15 documents pendents · 740 pàgines · 0 ja llegits amb OCR de 244 documents.

- `planejament-rpuc/RPUC-184327` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=184327&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-184402` — Programa d'actuació i estudi econòmic-financer.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=184402&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-408517` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=408517&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-118190` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=118190&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-147315` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=147315&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-177076` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=177076&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-148177` — ESTUDI D'INUNDABILITAT.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=148177&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-148178` — MEMÒRIA AMBIENTAL.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=148178&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-177078` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=177078&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-184766` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=184766&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-211832` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=211832&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214652` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214652&downloadType=attachment&idioma=ca
- … i 3 més a `dades/ocr-pendents.json`

### Bigues i Riells del Fai (08023)

10 documents pendents · 735 pàgines · 0 ja llegits amb OCR de 195 documents.

- `planejament-rpuc/RPUC-192177` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=192177&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-192122` — Estudi d'impacte i integració paisatgística de l'activitat extractiva i de restauració de Can Margarit.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=192122&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-192126` — Informe ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=192126&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-192211` — Agenda i avaluació econòmica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=192211&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-192182` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=192182&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-192179` — Estudi de mobilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=192179&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-192124` — Catàleg de béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=192124&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-203675` — Catàleg de Masies i Cases Rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=203675&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-235187` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=235187&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-235185` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=235185&downloadType=attachment&idioma=ca

### Bagà (08016)

15 documents pendents · 734 pàgines · 0 ja llegits amb OCR de 168 documents.

- `planejament-rpuc/RPUC-154475` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154475&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154474` — Memoria Justificativa e Informativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154474&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154517` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154517&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-89664` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=89664&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-92643` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=92643&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-100403` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=100403&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-100797` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=100797&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-101313` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=101313&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-143291` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=143291&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-120044` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=120044&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-120470` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=120470&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214627` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214627&downloadType=attachment&idioma=ca
- … i 3 més a `dades/ocr-pendents.json`

### Navarcles (08140)

18 documents pendents · 733 pàgines · 0 ja llegits amb OCR de 348 documents.

- `planejament-rpuc/RPUC-92388` — MEMÒRIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=92388&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-92403` — NORMES URBANÍSTIQUES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=92403&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-105200` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=105200&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-107258` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=107258&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-107260` — 2 Normes usbsidiaries de planejament (delimitacio de UA12 'els plans').pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=107260&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-107764` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=107764&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-107766` — 2 Normes subsidiaries vigents i proposta de modificacio.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=107766&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-177040` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=177040&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-177038` — Estudi_d'inundabilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=177038&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-177041` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=177041&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114467` — Estudi geotècnic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114467&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-218656` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=218656&downloadType=attachment&idioma=ca
- … i 6 més a `dades/ocr-pendents.json`

### Masies de Voltregà (08117)

16 documents pendents · 726 pàgines · 0 ja llegits amb OCR de 209 documents.

- `planejament-rpuc/RPUC-105129` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=105129&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-105157` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=105157&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-108405` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=108405&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-110476` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=110476&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-110440` — Estudi seguretat i salut.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=110440&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116043` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116043&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238505` — Document unitari_TR.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238505&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238504` — Informe ambiental_TR.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238504&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232028` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232028&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270366` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270366&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-151572` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=151572&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-151573` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=151573&downloadType=attachment&idioma=ca
- … i 4 més a `dades/ocr-pendents.json`

### Ripollet (08180)

12 documents pendents · 715 pàgines · 0 ja llegits amb OCR de 229 documents.

- `planejament-rpuc/RPUC-122327` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122327&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122420` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122420&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122589` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122589&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-280217` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=280217&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-346760` — Document unitari transcripcions 1.2000 PGM.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=346760&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-346761` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=346761&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-123189` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=123189&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-123319` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=123319&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-123411` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=123411&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-123425` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=123425&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-123955` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=123955&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-123966` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=123966&downloadType=attachment&idioma=ca

### Piera (08161)

14 documents pendents · 714 pàgines · 0 ja llegits amb OCR de 344 documents.

- `planejament-rpuc/RPUC-154126` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154126&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-85850` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=85850&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-88224` — MEMÒRIA - NORMATIVA - PRE-CATÀLEG.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=88224&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-88207` — MEMÒRIA - FITXES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=88207&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-94723` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=94723&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-100147` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=100147&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-117272` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=117272&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-77134` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=77134&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-79673` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=79673&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-82354` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=82354&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-86750` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=86750&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-87678` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=87678&downloadType=attachment&idioma=ca
- … i 2 més a `dades/ocr-pendents.json`

### Centelles (08067)

16 documents pendents · 712 pàgines · 72 ja llegits amb OCR de 926 documents.

- `ordenances-reguladores/OR-2011-43c57f` — Pla d'acció per a l'energia sostenible (PAES) · 32/35 pàg. · https://www.seu-e.cat/documents/2691568/7286647/Pla+acci%C3%B3+energia+sostenible/0dc950ac-331c-4111-ab7a-f30d784e9231
- `planejament-rpuc/RPUC-296876` — Proposta d'acord.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=296876&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-328940` — 4.4.1_Annex. Mapes. Agrupació territorial.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=328940&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-328941` — 4.4.2_Annex. Mapes. Agrupació territorial.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=328941&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-173255` — Memòria justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173255&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-173268` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173268&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-79410` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=79410&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-158318` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158318&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-93047` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=93047&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-162835` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=162835&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-97156` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=97156&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-164411` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=164411&downloadType=attachment&idioma=ca
- … i 4 més a `dades/ocr-pendents.json`

### Castellbisbal (08054)

10 documents pendents · 711 pàgines · 0 ja llegits amb OCR de 519 documents.

- `planejament-rpuc/RPUC-180229` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=180229&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-180228` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=180228&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-180232` — Normes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=180232&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-242947` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=242947&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-247727` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=247727&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-325315` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=325315&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-311678` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=311678&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-92695` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=92695&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-95961` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=95961&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-95997` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=95997&downloadType=attachment&idioma=ca

### Mollet del Vallès (08124)

8 documents pendents · 698 pàgines · 0 ja llegits amb OCR de 332 documents.

- `planejament-rpuc/RPUC-110962` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=110962&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-300281` — Annex 5. Informes emesos pels diferents organismes sectorials.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=300281&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-300282` — Estudi hidràulic de l'àmbit de la Vinyota.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=300282&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-300288` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=300288&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-300283` — Annex 3. Catàleg de béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=300283&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-300285` — Memòria descriptiva i justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=300285&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-300316` — Estudi de viabilitat econòmica dels PAU i dels PMU.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=300316&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-353235` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=353235&downloadType=attachment&idioma=ca

### Monistrol de Montserrat (08127)

17 documents pendents · 698 pàgines · 0 ja llegits amb OCR de 383 documents.

- `planejament-rpuc/RPUC-95127` — NORMES URBANÍSTIQUES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=95127&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-95128` — NORMES URBANÍSTIQUES2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=95128&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-109427` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=109427&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-115837` — Informe Ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=115837&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-115849` — Documentació complementaria normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=115849&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-115850` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=115850&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-115846` — I.6_Estudi Visual Muntanya Montserrat Segons Avanç Pla Especial.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=115846&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-247643` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=247643&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-227816` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=227816&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-240247` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=240247&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-299395` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=299395&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-118170` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=118170&downloadType=attachment&idioma=ca
- … i 5 més a `dades/ocr-pendents.json`

### Castellolí (08063)

16 documents pendents · 696 pàgines · 0 ja llegits amb OCR de 290 documents.

- `planejament-rpuc/RPUC-158779` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158779&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-158803` — Normes Urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158803&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-95263` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=95263&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-104178` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=104178&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-105737` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=105737&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-106144` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=106144&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-106324` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=106324&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-106374` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=106374&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-108531` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=108531&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-110209` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=110209&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-110901` — Annex normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=110901&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-110902` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=110902&downloadType=attachment&idioma=ca
- … i 4 més a `dades/ocr-pendents.json`

### Masquefa (08119)

19 documents pendents · 691 pàgines · 0 ja llegits amb OCR de 188 documents.

- `planejament-rpuc/RPUC-154171` — Memoria Informativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154171&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154172` — Memòria ordenació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154172&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154213` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154213&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-156873` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=156873&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-82954` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=82954&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157818` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157818&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-86074` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=86074&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-137885` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=137885&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-89673` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=89673&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-162766` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=162766&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-162775` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=162775&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-94346` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=94346&downloadType=attachment&idioma=ca
- … i 7 més a `dades/ocr-pendents.json`

### Moià (08138)

20 documents pendents · 685 pàgines · 0 ja llegits amb OCR de 191 documents.

- `planejament-rpuc/RPUC-77588` — Memòria informativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=77588&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-77589` — Memòria justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=77589&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-275439` — Unitats de gestió, programa d'actuació i estudi econòmic i financer.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=275439&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-77642` — Ordenances.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=77642&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-80570` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=80570&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-82535` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=82535&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157859` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157859&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-86435` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=86435&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-161065` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161065&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-89498` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=89498&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-90762` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=90762&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-95810` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=95810&downloadType=attachment&idioma=ca
- … i 8 més a `dades/ocr-pendents.json`

### Olesa de Bonesvalls (08146)

13 documents pendents · 683 pàgines · 0 ja llegits amb OCR de 313 documents.

- `planejament-rpuc/RPUC-157494` — Memoria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157494&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157522` — Normes Urbanistiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157522&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-164682` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=164682&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-107463` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=107463&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-168899` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=168899&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-168900` — Normes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=168900&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-86468` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=86468&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-93243` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=93243&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-98931` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=98931&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-87200` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=87200&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-87225` — Ordenances.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=87225&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-87342` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=87342&downloadType=attachment&idioma=ca
- … i 1 més a `dades/ocr-pendents.json`

### Sant Pere Sallavinera (08189)

11 documents pendents · 681 pàgines · 4 ja llegits amb OCR de 441 documents.

- `planejament-rpuc/RPUC-156449` — MEMÒRIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=156449&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-156465` — NORMES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=156465&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-97948` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=97948&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-102384` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=102384&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-105636` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=105636&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-111368` — INFORME MEDIAMBIENTAL.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=111368&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-111375` — MEMÒRIA I NORMATIVA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=111375&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-119247` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=119247&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113406` — INFORME AMBIENTAL.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113406&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113420` — MEMÒRIA, NORMATIVA I PLA D'ETAPES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113420&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-247109` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=247109&downloadType=attachment&idioma=ca

### Castellví de la Marca (08065)

7 documents pendents · 680 pàgines · 0 ja llegits amb OCR de 253 documents.

- `planejament-rpuc/RPUC-255400` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=255400&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-255399` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=255399&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-255397` — Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=255397&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-255398` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=255398&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-255434` — Agenda i avaluació econòmica i financera.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=255434&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-255402` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=255402&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-255401` — Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=255401&downloadType=attachment&idioma=ca

### Lluçà (08109)

9 documents pendents · 679 pàgines · 44 ja llegits amb OCR de 400 documents.

- `planejament-rpuc/RPUC-164958` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=164958&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-164991` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=164991&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-115358` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=115358&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-119251` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=119251&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-120698` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=120698&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190526` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190526&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-201391` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=201391&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272782` — Document unitari 1.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272782&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272783` — Document unitari 2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272783&downloadType=attachment&idioma=ca

### Castellví de Rosanes (08066)

19 documents pendents · 677 pàgines · 0 ja llegits amb OCR de 419 documents.

- `planejament-rpuc/RPUC-154152` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154152&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154168` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154168&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154165` — O.13.Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154165&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154166` — O.14.Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154166&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-158571` — Normativa modificació puntual.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158571&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-158572` — Normativa PG.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158572&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-158568` — 13.bis.Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158568&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-158569` — 13.Miralles.Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158569&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-105049` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=105049&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-105052` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=105052&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-112229` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=112229&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113350` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113350&downloadType=attachment&idioma=ca
- … i 7 més a `dades/ocr-pendents.json`

### Lliçà de Vall (08108)

40 documents pendents · 674 pàgines · 0 ja llegits amb OCR de 237 documents.

- `planejament-rpuc/RPUC-154259` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154259&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154302` — MEMÒRIA I NORMES URBANÍSTIQUES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154302&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154303` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154303&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154282` — O.D.Programa d'actuació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154282&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154283` — O.F.Estudi del sòl urbà.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154283&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154284` — O.F1.Estudi del sòl urbà.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154284&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154285` — O.F10.Estudi del sòl urbà.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154285&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154286` — O.F11.Estudi del sòl urbà.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154286&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154287` — O.F12.Estudi del sòl urbà.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154287&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154288` — O.F13.Estudi del sòl urbà.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154288&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154289` — O.F14.Estudi del sòl urbà.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154289&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154290` — O.F15.Estudi del sòl urbà.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154290&downloadType=attachment&idioma=ca
- … i 28 més a `dades/ocr-pendents.json`

### Franqueses del Vallès (08086)

15 documents pendents · 671 pàgines · 0 ja llegits amb OCR de 184 documents.

- `planejament-rpuc/RPUC-197396` — Memòria, estudi econòmic i modificacions del Text Refós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=197396&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-197397` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=197397&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163528` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163528&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-99254` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=99254&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-99670` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=99670&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-100505` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=100505&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-104206` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=104206&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-241215` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=241215&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-237184` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=237184&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-264585` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=264585&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-253920` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=253920&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-263878` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=263878&downloadType=attachment&idioma=ca
- … i 3 més a `dades/ocr-pendents.json`

### Premià de Mar (08172)

13 documents pendents · 668 pàgines · 0 ja llegits amb OCR de 312 documents.

- `planejament-rpuc/RPUC-165525` — ANNEX 1_Estudi dinàmica litoral.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=165525&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-165541` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=165541&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214280` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214280&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-229488` — Document unitari de correcció d'errada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=229488&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214276` — Informe d'avaluació ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214276&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214305` — Agenda i Avaluació econòmica i financera.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214305&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-275621` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=275621&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-235662` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=235662&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-259894` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=259894&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-299523` — 175-210. Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=299523&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-164570` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=164570&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-192371` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=192371&downloadType=attachment&idioma=ca
- … i 1 més a `dades/ocr-pendents.json`

### Cervelló (08068)

23 documents pendents · 654 pàgines · 0 ja llegits amb OCR de 338 documents.

- `planejament-rpuc/RPUC-173280` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173280&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-173283` — 2.Localització Precatàleg Històric-Artistic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173283&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-173281` — Precatàleg Patrimoni.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173281&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-164060` — Normativa - text refós de l'aprovació definitiva.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=164060&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-164061` — NORMATIVA CAN ESTEVE.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=164061&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-164062` — NORMATIVA JOSEP JOVÉ.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=164062&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-98273` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=98273&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-102134` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=102134&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-102733` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=102733&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-103003` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=103003&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-103992` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=103992&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-103995` — P6 Estudi comparatiu vialitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=103995&downloadType=attachment&idioma=ca
- … i 11 més a `dades/ocr-pendents.json`

### Bruc (08025)

13 documents pendents · 644 pàgines · 0 ja llegits amb OCR de 206 documents.

- `planejament-rpuc/RPUC-84531` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=84531&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-159883` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159883&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-165559` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=165559&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-106872` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=106872&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-106927` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=106927&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-120050` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=120050&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-220226` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=220226&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-217543` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=217543&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-292102` — Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=292102&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-292103` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=292103&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-292101` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=292101&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-665275` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=665275&downloadType=attachment&idioma=ca
- … i 1 més a `dades/ocr-pendents.json`

### Olesa de Montserrat (08147)

12 documents pendents · 637 pàgines · 0 ja llegits amb OCR de 816 documents.

- `planejament-rpuc/RPUC-273243` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273243&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-162406` — MEMÒRIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=162406&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-162425` — NORMES URBANÍSTIQUES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=162425&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-194460` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=194460&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-94889` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=94889&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-109336` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=109336&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-110498` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=110498&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113644` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113644&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114105` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114105&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-117988` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=117988&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-118544` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=118544&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-119955` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=119955&downloadType=attachment&idioma=ca

### Dosrius (08075)

16 documents pendents · 625 pàgines · 0 ja llegits amb OCR de 277 documents.

- `planejament-rpuc/RPUC-173403` — MEMÒRIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173403&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-173445` — NORMES URBANÍSTIQUES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173445&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-104123` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=104123&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-104136` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=104136&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-109080` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=109080&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-109082` — Qualificacio Actual Segons Les Normes Subsidies.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=109082&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-109225` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=109225&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114266` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114266&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-119855` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=119855&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-184046` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=184046&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-194765` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=194765&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175518` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175518&downloadType=attachment&idioma=ca
- … i 4 més a `dades/ocr-pendents.json`

### Fonollosa (08084)

4 documents pendents · 621 pàgines · 0 ja llegits amb OCR de 186 documents.

- `planejament-rpuc/RPUC-116139` — Estudi d'integració paissatgística.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116139&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-274474` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=274474&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270524` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270524&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270519` — Projecte urbanització. Memòria i annexos.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270519&downloadType=attachment&idioma=ca

### Gualba (08097)

17 documents pendents · 620 pàgines · 0 ja llegits amb OCR de 178 documents.

- `planejament-rpuc/RPUC-161494` — Memòria de l'informació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161494&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-161495` — Memòria descriptiva i justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161495&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-161510` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161510&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-115488` — Estudi d'obres.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=115488&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-115498` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=115498&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-115525` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=115525&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116960` — MEMÒRIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116960&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-147249` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=147249&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-147284` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=147284&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-151489` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=151489&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-151492` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=151492&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-184711` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=184711&downloadType=attachment&idioma=ca
- … i 5 més a `dades/ocr-pendents.json`

### Polinyà (08167)

16 documents pendents · 615 pàgines · 0 ja llegits amb OCR de 193 documents.

- `planejament-rpuc/RPUC-161683` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161683&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-278743` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=278743&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114547` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114547&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116335` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116335&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-117776` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=117776&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-118755` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=118755&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-146852` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=146852&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175390` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175390&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175388` — Memòria_ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175388&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175391` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175391&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-176998` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=176998&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-183737` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=183737&downloadType=attachment&idioma=ca
- … i 4 més a `dades/ocr-pendents.json`

### Balenyà (08017)

10 documents pendents · 614 pàgines · 17 ja llegits amb OCR de 861 documents.

- `planejament-rpuc/RPUC-296876` — Proposta d'acord.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=296876&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-328940` — 4.4.1_Annex. Mapes. Agrupació territorial.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=328940&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-328941` — 4.4.2_Annex. Mapes. Agrupació territorial.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=328941&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-165008` — MEMÒRIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=165008&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113445` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113445&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114541` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114541&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114537` — Estudi Seguretat i Salut.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114537&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114538` — Projecte urbanització polígon actuació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114538&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-119939` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=119939&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-196933` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=196933&downloadType=attachment&idioma=ca

### Gironella (08092)

16 documents pendents · 614 pàgines · 0 ja llegits amb OCR de 265 documents.

- `planejament-rpuc/RPUC-161839` — MEMÒRIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161839&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-161858` — NORMES URBANÍSTIQUES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161858&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-112391` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=112391&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-112394` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=112394&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-112397` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=112397&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113116` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113116&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113626` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113626&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114279` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114279&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-118658` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=118658&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-119183` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=119183&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-120463` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=120463&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-194894` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=194894&downloadType=attachment&idioma=ca
- … i 4 més a `dades/ocr-pendents.json`

### Jorba (08103)

8 documents pendents · 597 pàgines · 0 ja llegits amb OCR de 432 documents.

- `planejament-rpuc/RPUC-271203` — Memòria justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=271203&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-271204` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=271204&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-271202` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=271202&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-271282` — Agenda i avaluació econòmica i financera.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=271282&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-271283` — Informe de sostenibilitat econòmica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=271283&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-271205` — Estudi de mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=271205&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-241480` — Memòria i normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=241480&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-241478` — Catàleg d'edificacions en sòl no urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=241478&downloadType=attachment&idioma=ca

### Rubió (08185)

28 documents pendents · 592 pàgines · 49 ja llegits amb OCR de 559 documents.

- `planejament-rpuc/RPUC-163379` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163379&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163411` — Normes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163411&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163380` — Catàleg de bens.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163380&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114377` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114377&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-151739` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=151739&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-151736` — Informe_arqueològic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=151736&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-151740` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=151740&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-168807` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=168807&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-218635` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=218635&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-254014` — Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=254014&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-254017` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=254017&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-254022` — I.05. Normes subsidiàries. Estat actual.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=254022&downloadType=attachment&idioma=ca
- … i 16 més a `dades/ocr-pendents.json`

### Avinyó (08012)

10 documents pendents · 588 pàgines · 0 ja llegits amb OCR de 297 documents.

- `planejament-rpuc/RPUC-247782` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=247782&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-84385` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=84385&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-87101` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=87101&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-91132` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=91132&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-96069` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=96069&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113914` — INFORME MEDIAMBIENTAL.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113914&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113938` — NORMATIVA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113938&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113915` — ESTUDI OBRES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113915&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-91182` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=91182&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-92929` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=92929&downloadType=attachment&idioma=ca

### Aiguafreda (08014)

87 documents pendents · 576 pàgines · 0 ja llegits amb OCR de 202 documents.

- `planejament-rpuc/RPUC-281363` — Acord CPTUC 02.12.2013 Restar assabentat autorització modificacions Plans territorials parcials.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=281363&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-314037` — RCA 275 10 Cerdanyola del Vallès_Censurado · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=314037&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-281365` — Sentència 216-2013 al Recurs 278-2010 al Pla Territorial Metropolità de Barcelona.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=281365&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-281151` — Caràtula DVD.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=281151&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-281158` — Informe annex IA protecció civil. Mapa 3.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=281158&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-281187` — I.V.1. Patrimoni natural.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=281187&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-281188` — I.V.2. Connectivitat ecològica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=281188&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-281189` — I.V.3. Valors agraris.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=281189&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-281190` — I.V.4. Patrimoni geològic i aqüifers protegits.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=281190&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-281191` — I.V.5. Béns Culturals d'Interès Nacional (BCIN).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=281191&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-281192` — I.V.6. Valors paisatgístics.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=281192&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-281193` — I.V.7. Espais oberts inundabilitat ACA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=281193&downloadType=attachment&idioma=ca
- … i 75 més a `dades/ocr-pendents.json`

### Malgrat de Mar (08110)

13 documents pendents · 570 pàgines · 0 ja llegits amb OCR de 317 documents.

- `planejament-rpuc/RPUC-273266` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273266&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-166901` — MEMORIA DESCRIPTIVA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166901&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-166932` — NORMES URBANÍSTIQUES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166932&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-208036` — Catàleg de béns protegits.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=208036&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-144934` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=144934&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-147032` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=147032&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-178074` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=178074&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-178075` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=178075&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-184549` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=184549&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-184550` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=184550&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-197826` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=197826&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-229793` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=229793&downloadType=attachment&idioma=ca
- … i 1 més a `dades/ocr-pendents.json`

### Mediona (08122)

11 documents pendents · 569 pàgines · 0 ja llegits amb OCR de 237 documents.

- `planejament-rpuc/RPUC-235952` — 01. Memòria informativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=235952&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-235953` — 03. Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=235953&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-235954` — 05. Memòria d'ordenació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=235954&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-235949` — 04. Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=235949&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-235950` — 12. Memòria Ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=235950&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-235998` — 11. Agenda urbanística i informe de sostenibilitat econòmica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=235998&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238759` — Normativa urbanística.Documentació substitutòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238759&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238758` — 07. Normativa Urbanística.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238758&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-235955` — 10. Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=235955&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-235947` — 08. Catàleg de Béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=235947&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238756` — 13.Catàleg de masies i cases rural.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238756&downloadType=attachment&idioma=ca

### Saldes (08190)

17 documents pendents · 565 pàgines · 0 ja llegits amb OCR de 214 documents.

- `planejament-rpuc/RPUC-290460` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=290460&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-290458` — Annex 4. Precatàleg de béns immobles. Normativa específica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=290458&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-290459` — Memòria informativa. Memòria d'ordenació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=290459&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-100876` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=100876&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-104150` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=104150&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-105550` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=105550&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-117128` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=117128&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-119473` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=119473&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-185857` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=185857&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-185858` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=185858&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-256917` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=256917&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-288287` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=288287&downloadType=attachment&idioma=ca
- … i 5 més a `dades/ocr-pendents.json`

### Font-rubí (08085)

13 documents pendents · 561 pàgines · 0 ja llegits amb OCR de 250 documents.

- `planejament-rpuc/RPUC-162364` — MEMÒRIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=162364&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-162375` — NORMATIVA URBANÍSTICA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=162375&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-111312` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=111312&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-187488` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187488&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-219648` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=219648&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-248970` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=248970&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204565` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204565&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-184723` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=184723&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-184721` — Estudi mediambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=184721&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-184724` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=184724&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-256210` — Informe de les al·legacions.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=256210&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-259536` — 04. Incidència de les Normes Subsidiàries de Font Rubí en el sector.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=259536&downloadType=attachment&idioma=ca
- … i 1 més a `dades/ocr-pendents.json`

### Fígols (08080)

8 documents pendents · 560 pàgines · 17 ja llegits amb OCR de 435 documents.

- `convenis-col-laboracio/CVL-2025-f7a9ac` — Conveni de col·laboració entre el Consell Comarcal del Berguedà i l'Ajuntament de Fígols per a la prestació de serveis d'assistència tècnica en TIC, administració digital, govern obert i gestió documental. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2025/2025_11_0918/2025_11_0918_0.pdf
- `convenis-col-laboracio/CVL-2018-9e6447` — Conveni de col·laboració entre el Consell Comarcal del Berguedà i l'Ajuntament de Fígols per a la prestació de serveis d'assistència tècnica. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2018/2018_11_3184/2018_11_3184_0.pdf
- `planejament-rpuc/RPUC-194127` — Memòria de la informació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=194127&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-194128` — Memòria de l'ordenació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=194128&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-194125` — Estudi d'inundabilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=194125&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-194126` — Informe ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=194126&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-194129` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=194129&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-236246` — Document unitari_TR.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=236246&downloadType=attachment&idioma=ca

### Parets del Vallès (08159)

18 documents pendents · 559 pàgines · 0 ja llegits amb OCR de 312 documents.

- `planejament-rpuc/RPUC-222111` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=222111&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-222129` — Programa d'actuació i estudi econòmic i financer.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=222129&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-222113` — Normativa urbanística.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=222113&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-222114` — Ordenances municipals d'edificació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=222114&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-161273` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161273&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-161275` — 2.Ordenació vigent. Series A (Estructura del territori) i D (Programa d'actuació).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161275&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-161278` — 3.Modificació proposada. Estructura del territori. Programa d'actuació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161278&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-108334` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=108334&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116035` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116035&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116068` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116068&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-213135` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=213135&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-120315` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=120315&downloadType=attachment&idioma=ca
- … i 6 més a `dades/ocr-pendents.json`

### Cabrera de Mar (08029)

8 documents pendents · 552 pàgines · 0 ja llegits amb OCR de 291 documents.

- `planejament-rpuc/RPUC-271865` — Memòria de la informació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=271865&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-271864` — Memòria de l'ordenació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=271864&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-271866` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=271866&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-271861` — Informe de riscos geològics.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=271861&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-271862` — Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=271862&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-271863` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=271863&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-271905` — Informe de sostenibilitat econòmica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=271905&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-271867` — Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=271867&downloadType=attachment&idioma=ca

### Prats de Rei (08170)

12 documents pendents · 549 pàgines · 3 ja llegits amb OCR de 863 documents.

- `planejament-rpuc/RPUC-157830` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157830&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-99552` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=99552&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-107544` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=107544&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-109730` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=109730&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-112240` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=112240&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-140713` — Informe Ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=140713&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-140719` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=140719&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-120508` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=120508&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232722` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232722&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232721` — Informe mediambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232721&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-234199` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=234199&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-274649` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=274649&downloadType=attachment&idioma=ca

### Nou de Berguedà (08142)

14 documents pendents · 538 pàgines · 0 ja llegits amb OCR de 241 documents.

- `planejament-rpuc/RPUC-232757` — 1. Memòria informativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232757&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232758` — 3. Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232758&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232751` — 13. Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232751&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232750` — 13. Memòria ambiental. Annex. Estudi de riscos geològics.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232750&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232752` — 4. Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232752&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232778` — 12. Agenda urbanística i informe de sostenibilitat econòmica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232778&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232761` — 7. Normativa urbanística.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232761&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232760` — 11. Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232760&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232748` — 8. Catàleg de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232748&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232749` — 9. Catàleg de béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232749&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-241048` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=241048&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-258941` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=258941&downloadType=attachment&idioma=ca
- … i 2 més a `dades/ocr-pendents.json`

### Canovelles (08041)

6 documents pendents · 538 pàgines · 0 ja llegits amb OCR de 210 documents.

- `planejament-rpuc/RPUC-173078` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173078&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-173103` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173103&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-81600` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=81600&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157200` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157200&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157853` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157853&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-98983` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=98983&downloadType=attachment&idioma=ca

### Copons (08071)

17 documents pendents · 531 pàgines · 45 ja llegits amb OCR de 675 documents.

- `planejament-rpuc/RPUC-161656` — Memòria i Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161656&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-161657` — normes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161657&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-161642` — cataleg.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161642&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-115344` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=115344&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175188` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175188&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175189` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175189&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-141532` — NORMATIVA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=141532&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-141507` — PROJECTE URBANITZACIÓ.MEMÒRIA . ANNEXES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=141507&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-120275` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=120275&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175975` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175975&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175976` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175976&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-180483` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=180483&downloadType=attachment&idioma=ca
- … i 5 més a `dades/ocr-pendents.json`

### Montseny (08137)

9 documents pendents · 523 pàgines · 0 ja llegits amb OCR de 205 documents.

- `planejament-rpuc/RPUC-154352` — memoria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154352&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154370` — normes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154370&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154353` — cataleg masies.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154353&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-84775` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=84775&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-326246` — Normativa 1981_000696_B.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=326246&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-326244` — 1. Memòria informativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=326244&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-326245` — 2. Memòria justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=326245&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-326269` — I.08. Catàleg monumental i arqueològic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=326269&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-326090` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=326090&downloadType=attachment&idioma=ca

### Calaf (08031)

10 documents pendents · 520 pàgines · 0 ja llegits amb OCR de 154 documents.

- `planejament-rpuc/RPUC-168016` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=168016&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-168013` — Informe Mediambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=168013&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-168053` — Annex i detalls normativa urbanística.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=168053&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-168054` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=168054&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-168019` — Annex II-Catàleg béns.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=168019&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-168018` — Annex V-Catàleg específic de Masies.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=168018&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190673` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190673&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190669` — Memòria de la intervenció arqueològica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190669&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190670` — Informe ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190670&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190674` — Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190674&downloadType=attachment&idioma=ca

### Ametlla del Vallès (08005)

11 documents pendents · 519 pàgines · 0 ja llegits amb OCR de 302 documents.

- `planejament-rpuc/RPUC-155943` — MEMÒRIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=155943&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-156045` — NORMATIVA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=156045&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-149779` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149779&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-150100` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=150100&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-98131` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=98131&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-166572` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166572&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-107120` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=107120&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-108148` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=108148&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114007` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114007&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114739` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114739&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-115824` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=115824&downloadType=attachment&idioma=ca

### Calella (08035)

8 documents pendents · 506 pàgines · 0 ja llegits amb OCR de 287 documents.

- `planejament-rpuc/RPUC-188836` — I. Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=188836&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-200135` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=200135&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-188833` — III. Catàleg.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=188833&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-188834` — IV. Catàleg de masies i cases rurals en sòl no urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=188834&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-203410` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=203410&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-248324` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=248324&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-300343` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=300343&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-668232` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=668232&downloadType=attachment&idioma=ca

### Aguilar de Segarra (08002)

8 documents pendents · 501 pàgines · 0 ja llegits amb OCR de 199 documents.

- `planejament-rpuc/RPUC-167942` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=167942&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-167940` — Informe Ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=167940&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-167971` — Normes Urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=167971&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-167944` — Catàleg Béns Protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=167944&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-167943` — Catàleg Masies.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=167943&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-264520` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=264520&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-194103` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=194103&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-286536` — Memòria i normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=286536&downloadType=attachment&idioma=ca

### Casserres (08049)

18 documents pendents · 498 pàgines · 0 ja llegits amb OCR de 264 documents.

- `planejament-rpuc/RPUC-149372` — MEMORIA INFORMATIVA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149372&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-149373` — MEMORIA JUSTIFICATIVA1.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149373&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-149374` — MEMORIA JUSTIFICATIVA2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149374&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-149391` — INFORME TEXT REFOS.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149391&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-149392` — NORMATIVA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149392&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-89552` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=89552&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-95027` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=95027&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-97098` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=97098&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-98391` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=98391&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-98585` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=98585&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-102536` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=102536&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-102565` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=102565&downloadType=attachment&idioma=ca
- … i 6 més a `dades/ocr-pendents.json`

### Perafita (08160)

10 documents pendents · 494 pàgines · 0 ja llegits amb OCR de 161 documents.

- `planejament-rpuc/RPUC-157569` — memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157569&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157579` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157579&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-197920` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=197920&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-197921` — I.01.Normes subsidiàries 1991.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=197921&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-197922` — I.02.Normes subsidiàries Text refós vigent.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=197922&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-236021` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=236021&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-242438` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=242438&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-242436` — Annex que recull el compliment de les consideracions de l'informe de l'ACA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=242436&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-242437` — Informe ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=242437&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-240245` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=240245&downloadType=attachment&idioma=ca

### Orpí (08152)

10 documents pendents · 477 pàgines · 1 ja llegits amb OCR de 363 documents.

- `planejament-rpuc/RPUC-161249` — MEMORIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161249&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-161250` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161250&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-161261` — Annex Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161261&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-161263` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161263&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-161258` — O.2.5.Sòl urbà a santa Càndia i El Castell. Delimitació de plans especials i estudi de detall.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161258&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-98548` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=98548&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-103856` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=103856&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-211934` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=211934&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-211936` — Estudi de mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=211936&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204514` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204514&downloadType=attachment&idioma=ca

### Arenys de Munt (08007)

12 documents pendents · 470 pàgines · 0 ja llegits amb OCR de 204 documents.

- `planejament-rpuc/RPUC-169223` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=169223&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-169225` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=169225&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-169226` — A.Precatàleg del sòl no urbanitzable.Masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=169226&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-169227` — B.Precatàleg del sòl no urbanitzable.Masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=169227&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-117176` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=117176&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-117692` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=117692&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-146275` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=146275&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-189916` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=189916&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-234336` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=234336&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232799` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232799&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-229500` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=229500&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-248224` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=248224&downloadType=attachment&idioma=ca

### Pobla de Claramunt (08165)

17 documents pendents · 459 pàgines · 8 ja llegits amb OCR de 2030 documents.

- `ordenances-reguladores/OR-2021-590183` — Pla de protecció civil — Aprovació inicial — Document únic de protecció civil municipal (DUPROCIM) (TA 0) · cap text · https://www.seu-e.cat/documents/2190725/18246185/ENG04861-05-21+-C%C3%B2pia+p%C3%BAblica.pdf/53612db8-be14-4887-ad6b-c4c5aae99821
- `planejament-rpuc/RPUC-173034` — Memòria Informativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173034&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-173035` — Memòria justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173035&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-173055` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173055&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-80355` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=80355&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-81834` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=81834&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-82184` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=82184&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-82186` — Planta -Segon normes subsidiaries -Modificacio-1.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=82186&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-82187` — Plantes 2A-Segons normes subsidiaries 2B-Modificacio.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=82187&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-82847` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=82847&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-83243` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=83243&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-84526` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=84526&downloadType=attachment&idioma=ca
- … i 5 més a `dades/ocr-pendents.json`

### Prat de Llobregat (08169)

6 documents pendents · 457 pàgines · 0 ja llegits amb OCR de 1476 documents.

- `planejament-rpuc/RPUC-268964` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=268964&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154042` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154042&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154530` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154530&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122212` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122212&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122327` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122327&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-155192` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=155192&downloadType=attachment&idioma=ca

### Gavà (08089)

7 documents pendents · 455 pàgines · 0 ja llegits amb OCR de 332 documents.

- `planejament-rpuc/RPUC-186954` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=186954&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-153872` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=153872&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154634` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154634&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154635` — 01.Àmbit dels sòls objecte d'estudi.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154635&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122212` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122212&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154712` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154712&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-122327` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=122327&downloadType=attachment&idioma=ca

### Cabrera d'Anoia (08028)

4 documents pendents · 450 pàgines · 0 ja llegits amb OCR de 233 documents.

- `planejament-rpuc/RPUC-148684` — Memòria I.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=148684&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-148685` — Memòria II.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=148685&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-148712` — normativa+quadres resum.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=148712&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-103044` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=103044&downloadType=attachment&idioma=ca

### Estany (08079)

20 documents pendents · 447 pàgines · 0 ja llegits amb OCR de 112 documents.

- `planejament-rpuc/RPUC-159449` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159449&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-159457` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159457&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-88754` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=88754&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-91106` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=91106&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-98204` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=98204&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-104628` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=104628&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-104637` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=104637&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-109995` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=109995&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-110062` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=110062&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-112735` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=112735&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113896` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113896&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116548` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116548&downloadType=attachment&idioma=ca
- … i 8 més a `dades/ocr-pendents.json`

### Pont de Vilomara i Rocafort (08182)

15 documents pendents · 445 pàgines · 86 ja llegits amb OCR de 1593 documents.

- `planejament-rpuc/RPUC-161132` — Memoria Aprovació Definitiva.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161132&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-161142` — Normes Urbanístiques Aprovació Definitiva.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161142&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-165434` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=165434&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-104356` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=104356&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-104522` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=104522&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-106659` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=106659&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-106665` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=106665&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-107604` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=107604&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-107623` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=107623&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-185879` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=185879&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-185880` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=185880&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-180354` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=180354&downloadType=attachment&idioma=ca
- … i 3 més a `dades/ocr-pendents.json`

### Cubelles (08074)

26 documents pendents · 443 pàgines · 0 ja llegits amb OCR de 274 documents.

- `planejament-rpuc/RPUC-157626` — MEMORIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157626&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157650` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157650&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157634` — D.1 Programa d'actuacio.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157634&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157635` — F Estudi del sòl urbà.Plànol guia.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157635&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157636` — F.10 Estudi del sol urba.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157636&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157637` — F.11 Estudi del sol urba.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157637&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157638` — F.12 Estudi del sol urba.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157638&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157639` — F.13 Estudi del sol urba.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157639&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157640` — F.14 Estudi del sol urba.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157640&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157641` — F.15 Estudi del sol urba.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157641&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157642` — F.16 Estudi del sol urba.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157642&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157643` — F.17 Estudi del sol urba.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157643&downloadType=attachment&idioma=ca
- … i 14 més a `dades/ocr-pendents.json`

### Pla del Penedès (08164)

11 documents pendents · 440 pàgines · 71 ja llegits amb OCR de 1167 documents.

- `convocatories-subvencions/CS-2021-191786` — 15è Certamen literari "Sol Ixent 1904" · cap text · https://www.elpladelpenedes.cat/pdf?file=/media/repository/noticies/bases_certamen.pdf&iframe=true&height=100%&width=100%
- `planejament-rpuc/RPUC-158588` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158588&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-158610` — ANNEX normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158610&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-158612` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158612&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-94382` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=94382&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-95536` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=95536&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-95540` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=95540&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-102274` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=102274&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-102544` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=102544&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-105010` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=105010&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-108651` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=108651&downloadType=attachment&idioma=ca

### Artés (08010)

7 documents pendents · 436 pàgines · 0 ja llegits amb OCR de 353 documents.

- `planejament-rpuc/RPUC-156500` — Memòria de l'ordenació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=156500&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-156519` — NORMES URBANÍSTIQUES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=156519&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-87085` — Estudi justificatiu.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=87085&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-166475` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166475&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-111725` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=111725&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-218265` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=218265&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-289018` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=289018&downloadType=attachment&idioma=ca

### Balsareny (08018)

4 documents pendents · 436 pàgines · 0 ja llegits amb OCR de 436 documents.

- `planejament-rpuc/RPUC-173638` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173638&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272723` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272723&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-117912` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=117912&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-99581` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=99581&downloadType=attachment&idioma=ca

### Garriga (08088)

18 documents pendents · 436 pàgines · 0 ja llegits amb OCR de 192 documents.

- `planejament-rpuc/RPUC-162527` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=162527&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-162545` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=162545&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-107341` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=107341&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190147` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190147&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114276` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114276&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114286` — Normativa Punt nª 1.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114286&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114287` — Normativa punt nº 11.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114287&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114288` — Normativa punt nº 12.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114288&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-115306` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=115306&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116133` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116133&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-145100` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=145100&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-257529` — Document unitari. Memòria i normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=257529&downloadType=attachment&idioma=ca
- … i 6 més a `dades/ocr-pendents.json`

### Caldes d'Estrac (08032)

9 documents pendents · 434 pàgines · 0 ja llegits amb OCR de 268 documents.

- `planejament-rpuc/RPUC-173105` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173105&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-173113` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173113&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-150202` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=150202&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-106462` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=106462&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-228044` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=228044&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-240606` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=240606&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-209363` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=209363&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-230062` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=230062&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-309149` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=309149&downloadType=attachment&idioma=ca

### Montmaneu (08133)

12 documents pendents · 433 pàgines · 2 ja llegits amb OCR de 441 documents.

- `planejament-rpuc/RPUC-186123` — Annexos Memòria Justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=186123&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-186124` — Memòria descriptiva.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=186124&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-186125` — Memòria justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=186125&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-186126` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=186126&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-186119` — Informe mediambiental 01.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=186119&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-186120` — Informe mediambiental 02.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=186120&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-186121` — Memòria mediambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=186121&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-186191` — Agenda i avaluació econòmica i financera.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=186191&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-186128` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=186128&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-186127` — Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=186127&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-186115` — Catàleg de béns.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=186115&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-186114` — CR.01.Catàleg de béns.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=186114&downloadType=attachment&idioma=ca

### Monistrol de Calders (08128)

8 documents pendents · 426 pàgines · 0 ja llegits amb OCR de 119 documents.

- `planejament-rpuc/RPUC-156488` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=156488&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-156497` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=156497&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-165604` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=165604&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-166043` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166043&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-115347` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=115347&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-115303` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=115303&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-168917` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=168917&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-168919` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=168919&downloadType=attachment&idioma=ca

### Arenys de Mar (08006)

6 documents pendents · 424 pàgines · 0 ja llegits amb OCR de 320 documents.

- `planejament-rpuc/RPUC-391819` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=391819&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-381168` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=381168&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-252537` — Ampliació de les justificacions relatives a l'informe de la sessió de la CTUB 02.10.2013.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=252537&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-252538` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=252538&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-391823` — Estudi econòmic. Avaluació econòmica. Agenda.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=391823&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-252542` — Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=252542&downloadType=attachment&idioma=ca

### Gurb (08100)

11 documents pendents · 423 pàgines · 0 ja llegits amb OCR de 211 documents.

- `planejament-rpuc/RPUC-166700` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166700&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-166729` — Text Refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166729&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-166713` — I.4.Estudi del sól no urbanizable. (Àrees D'Interès Natural).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166713&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-119630` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=119630&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-119651` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=119651&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-227133` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=227133&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-222359` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=222359&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-240821` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=240821&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-267014` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=267014&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-283066` — Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=283066&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-287679` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=287679&downloadType=attachment&idioma=ca

### Llacuna (08104)

16 documents pendents · 420 pàgines · 1 ja llegits amb OCR de 740 documents.

- `planejament-rpuc/RPUC-154423` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154423&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154424` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154424&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154472` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154472&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-79998` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=79998&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-93793` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=93793&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-99021` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=99021&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-180670` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=180670&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113261` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113261&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113335` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113335&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113339` — 10_Estudi Basic urbanització. Xarxa Electrica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113339&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113340` — 11_Estudi Basic Urbanització. Enllumenat public.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113340&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113341` — 12_Estudi Basic Urbanització. Xarxa Telefonia.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113341&downloadType=attachment&idioma=ca
- … i 4 més a `dades/ocr-pendents.json`

### Folgueroles (08083)

6 documents pendents · 399 pàgines · 0 ja llegits amb OCR de 156 documents.

- `planejament-rpuc/RPUC-225290` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=225290&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-225298` — 13. Estudi d'ombres.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=225298&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-225299` — 14. Estudi d'ombres.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=225299&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-106734` — Pla especial de protecció i millora Text Refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=106734&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-198182` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=198182&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-198181` — Informe ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=198181&downloadType=attachment&idioma=ca

### Gisclareny (08093)

19 documents pendents · 395 pàgines · 12 ja llegits amb OCR de 294 documents.

- `convenis-col-laboracio/CVL-2025-853901` — Conveni de col·laboració entre el Consell Comarcal del Berguedà i l'Ajuntament de Gisclareny per a la prestació de serveis d'assistència tècnica en TIC, administració digital, govern obert i gestió documental. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2025/2025_11_0916/2025_11_0916_0.pdf
- `planejament-rpuc/RPUC-158231` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158231&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-140889` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=140889&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-140903` — Annex Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=140903&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-140904` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=140904&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-140891` — Annex Normativa. Pagina 1263.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=140891&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-140892` — Annex Normativa.Pagina 1264.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=140892&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-140893` — Annex Normativa.Pàgina 1265.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=140893&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-140894` — Annex Normativa.Pàgina 1266.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=140894&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-140895` — Annex Normativa.Pàgina 1267.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=140895&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-140896` — Annex Normativa.Pàgina 1268.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=140896&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-140897` — Annex Normativa.Pàgina 1269.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=140897&downloadType=attachment&idioma=ca
- … i 7 més a `dades/ocr-pendents.json`

### Matadepera (08120)

13 documents pendents · 395 pàgines · 0 ja llegits amb OCR de 366 documents.

- `planejament-rpuc/RPUC-204726` — Memòria descriptiva, justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204726&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204727` — Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204727&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204676` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204676&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204785` — Agenda i Avaluació econòmica i financera.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204785&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204669` — CB.01. Catàleg de béns arquitectònics i arqueològics.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204669&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204670` — CB.02.01. Catàleg de béns arquitectònics i arqueològics. Detall.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204670&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204671` — CB.02.02. Catàleg de béns arquitectònics i arqueològics. Detall.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204671&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204672` — CB.03. Catàleg de béns arquitectònics i arqueològics.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204672&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204673` — CM.01. Catàleg de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204673&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-267354` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=267354&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175804` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175804&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175806` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175806&downloadType=attachment&idioma=ca
- … i 1 més a `dades/ocr-pendents.json`

### Calldetenes (08037)

10 documents pendents · 392 pàgines · 0 ja llegits amb OCR de 170 documents.

- `planejament-rpuc/RPUC-173115` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173115&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-173130` — NORMES URBANÍSTIQUES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173130&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-99923` — Documentació complementària a la modificació puntual 1-99 de les normes subsidiàries de planejament de calldetenes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=99923&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-103130` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=103130&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-106280` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=106280&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-117116` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=117116&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-119611` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=119611&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-181275` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=181275&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270981` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270981&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-117962` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=117962&downloadType=attachment&idioma=ca

### Mura (08139)

7 documents pendents · 391 pàgines · 24 ja llegits amb OCR de 436 documents.

- `planejament-rpuc/RPUC-157594` — Memòria justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157594&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157620` — Normes urbanístiques-Catàleg d'edificis d'interès històric-artístic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157620&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-90838` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=90838&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-103638` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=103638&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-194877` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=194877&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-236248` — Document unitari_TR.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=236248&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204442` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204442&downloadType=attachment&idioma=ca

### Montesquiu (08131)

9 documents pendents · 391 pàgines · 0 ja llegits amb OCR de 115 documents.

- `planejament-rpuc/RPUC-159825` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159825&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-90289` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=90289&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-104834` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=104834&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-104835` — 1 Situacio,emplaçament i ordenacio segons normes subsidiaries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=104835&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-109681` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=109681&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-119453` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=119453&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-117305` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=117305&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-78694` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=78694&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-91586` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=91586&downloadType=attachment&idioma=ca

### Fogars de Montclús (08081)

9 documents pendents · 380 pàgines · 0 ja llegits amb OCR de 208 documents.

- `planejament-rpuc/RPUC-157809` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157809&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157816` — normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157816&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157810` — cataleg.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157810&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-97320` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=97320&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-184674` — Document unitari_1.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=184674&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-184675` — Document unitari_2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=184675&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-112559` — 1_Situació- Estudi de Detall.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=112559&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-119033` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=119033&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-305944` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=305944&downloadType=attachment&idioma=ca

### Guardiola de Berguedà (08099)

14 documents pendents · 380 pàgines · 0 ja llegits amb OCR de 295 documents.

- `planejament-rpuc/RPUC-83959` — Memoria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=83959&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-83987` — Normes de planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=83987&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-83988` — Normes Urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=83988&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-138015` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=138015&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-93351` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=93351&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-95281` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=95281&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-151886` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=151886&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-183711` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=183711&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-183714` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=183714&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-266729` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=266729&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-120505` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=120505&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-89578` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=89578&downloadType=attachment&idioma=ca
- … i 2 més a `dades/ocr-pendents.json`

### Gaià (08090)

11 documents pendents · 374 pàgines · 25 ja llegits amb OCR de 644 documents.

- `planejament-rpuc/RPUC-154325` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154325&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-100302` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=100302&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190344` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190344&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190340` — Annex de la memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190340&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190341` — Memòria ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190341&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190345` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190345&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190347` — 02.Estat actual Normes subsidiàries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190347&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190351` — 03.Proposta modificació Normes subsidiàries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190351&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-120102` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=120102&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-87824` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=87824&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-201380` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=201380&downloadType=attachment&idioma=ca

### Manlleu (08112)

8 documents pendents · 374 pàgines · 0 ja llegits amb OCR de 323 documents.

- `planejament-rpuc/RPUC-656259` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=656259&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-183142` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=183142&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-183166` — Programa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=183166&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-183143` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=183143&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-183163` — 19.Estudi de cobertes.Ajardinament i circulació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=183163&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-217074` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=217074&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-217075` — Estudi d'avaluació de mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=217075&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272719` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272719&downloadType=attachment&idioma=ca

### Castellterçol (08064)

22 documents pendents · 373 pàgines · 0 ja llegits amb OCR de 176 documents.

- `planejament-rpuc/RPUC-153629` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=153629&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-153667` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=153667&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-153638` — 02.6.Estudi tipologies edificatòries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=153638&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-153664` — Desenvolupament sol no urbanitzable no programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=153664&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-153665` — Desenvolupament sol urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=153665&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-153663` — 03.9.Sòl urbanitzable programat zonificació i sistemes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=153663&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-80199` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=80199&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-87019` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=87019&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-88437` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=88437&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-88758` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=88758&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-89685` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=89685&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-161769` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161769&downloadType=attachment&idioma=ca
- … i 10 més a `dades/ocr-pendents.json`

### Esparreguera (08076)

8 documents pendents · 371 pàgines · 0 ja llegits amb OCR de 453 documents.

- `planejament-rpuc/RPUC-244919` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=244919&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-251198` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=251198&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-251222` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=251222&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-251207` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=251207&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-251185` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=251185&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-246540` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=246540&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-246543` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=246543&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-246610` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=246610&downloadType=attachment&idioma=ca

### Callús (08038)

8 documents pendents · 352 pàgines · 0 ja llegits amb OCR de 400 documents.

- `planejament-rpuc/RPUC-161417` — MEMÒRIA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161417&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-161423` — NORMES URBANÍSTIQUES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161423&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116178` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116178&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116988` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116988&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-119542` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=119542&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-147168` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=147168&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-186983` — Annex 3.Informe ambiental preliminar.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=186983&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-222943` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=222943&downloadType=attachment&idioma=ca

### Olivella (08148)

4 documents pendents · 349 pàgines · 0 ja llegits amb OCR de 267 documents.

- `planejament-rpuc/RPUC-90487` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=90487&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-665625` — Estudi d'Impacte i Integració Paisatgística.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=665625&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-665627` — Document resum_Avaluació Ambiental Ordinària.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=665627&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-665628` — Estudi Ambiental Estratègic_Avaluació Ambiental Ordinària.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=665628&downloadType=attachment&idioma=ca

### Masies de Roda (08116)

7 documents pendents · 346 pàgines · 33 ja llegits amb OCR de 921 documents.

- `planejament-rpuc/RPUC-178038` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=178038&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-178037` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=178037&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-178039` — Normes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=178039&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-178056` — 14.N.Agenda i avaluació econòmica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=178056&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-178035` — Catàleg.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=178035&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-188766` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=188766&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-188767` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=188767&downloadType=attachment&idioma=ca

### Castellar de n'Hug (08052)

11 documents pendents · 334 pàgines · 0 ja llegits amb OCR de 247 documents.

- `planejament-rpuc/RPUC-149855` — Annex Normativa 1.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149855&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-149856` — Annex Normativa 2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149856&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-149857` — Annex Normativa 3.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149857&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-149858` — Annex normativa 4.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149858&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-149859` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149859&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113429` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113429&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-120193` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=120193&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-232736` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232736&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-237830` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=237830&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-118118` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=118118&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-166337` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166337&downloadType=attachment&idioma=ca

### Martorell (08114)

10 documents pendents · 327 pàgines · 0 ja llegits amb OCR de 890 documents.

- `planejament-rpuc/RPUC-157673` — annexes a la memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157673&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157674` — memoria justificativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157674&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157692` — normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157692&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-90494` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=90494&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-91449` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=91449&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-92514` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=92514&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163493` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163493&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-96064` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=96064&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163846` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163846&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-109918` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=109918&downloadType=attachment&idioma=ca

### Castellar del Riu (08050)

3 documents pendents · 326 pàgines · 23 ja llegits amb OCR de 254 documents.

- `planejament-rpuc/RPUC-173385` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173385&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-173394` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173394&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-112677` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=112677&downloadType=attachment&idioma=ca

### Pineda de Mar (08163)

8 documents pendents · 320 pàgines · 0 ja llegits amb OCR de 303 documents.

- `planejament-rpuc/RPUC-204826` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204826&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204827` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204827&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-91724` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=91724&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-91984` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=91984&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-92025` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=92025&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-93790` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=93790&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-99414` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=99414&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-99528` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=99528&downloadType=attachment&idioma=ca

### Malla (08111)

26 documents pendents · 308 pàgines · 8 ja llegits amb OCR de 379 documents.

- `planejament-rpuc/RPUC-160408` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160408&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-160410` — 02.Informació normes subsidiàries de planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160410&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-160411` — 3.Proposta normativa MA 3 i 4-N.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160411&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-160412` — 4.Proposta normativa MA 3 i 4-N.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160412&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-103181` — Annex Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=103181&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-103182` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=103182&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-103281` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=103281&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-145003` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=145003&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-145008` — 5.Estudi Accessos.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=145008&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-151873` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=151873&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-151874` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=151874&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-202291` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=202291&downloadType=attachment&idioma=ca
- … i 14 més a `dades/ocr-pendents.json`

### Carme (08048)

7 documents pendents · 305 pàgines · 0 ja llegits amb OCR de 215 documents.

- `planejament-rpuc/RPUC-159096` — NORMATIVA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159096&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-115284` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=115284&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116031` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116031&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-117071` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=117071&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-211231` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=211231&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-219788` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=219788&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238419` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238419&downloadType=attachment&idioma=ca

### Igualada (08102)

13 documents pendents · 305 pàgines · 0 ja llegits amb OCR de 507 documents.

- `planejament-rpuc/RPUC-187827` — Memòria i plànols d'ordenació (A3).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187827&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-187826` — Estudis justificatius i plànols d'informació (A3).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187826&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204572` — Memòria_ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204572&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-187846` — Programació de les actuacions (hipòtesi d'evolució per fases).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187846&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-187828` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187828&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-81461` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=81461&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-82411` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=82411&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-158022` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158022&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-83932` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=83932&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-83941` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=83941&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-84498` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=84498&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-84503` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=84503&downloadType=attachment&idioma=ca
- … i 1 més a `dades/ocr-pendents.json`

### Canyelles (08043)

4 documents pendents · 278 pàgines · 0 ja llegits amb OCR de 223 documents.

- `planejament-rpuc/RPUC-85857` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=85857&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-255945` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=255945&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-220147` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=220147&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-220145` — Informe de sostenibilitat ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=220145&downloadType=attachment&idioma=ca

### Castellfollit del Boix (08059)

9 documents pendents · 274 pàgines · 0 ja llegits amb OCR de 233 documents.

- `planejament-rpuc/RPUC-160853` — normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160853&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-110997` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=110997&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-278318` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=278318&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175594` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175594&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175592` — Estudi_integració_paisatgística.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175592&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175595` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175595&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204620` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204620&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204619` — Estudi paisatgístic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204619&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-256306` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=256306&downloadType=attachment&idioma=ca

### Rubí (08184)

14 documents pendents · 265 pàgines · 0 ja llegits amb OCR de 194 documents.

- `planejament-rpuc/RPUC-83153` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=83153&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-84078` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=84078&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-158614` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158614&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-84976` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=84976&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-84980` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=84980&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-158876` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158876&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-85509` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=85509&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-85992` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=85992&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-159939` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159939&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-87970` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=87970&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-88283` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=88283&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-88319` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=88319&downloadType=attachment&idioma=ca
- … i 2 més a `dades/ocr-pendents.json`

### Gallifa (08087)

7 documents pendents · 264 pàgines · 5 ja llegits amb OCR de 372 documents.

- `planejament-rpuc/RPUC-214308` — 1.Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214308&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214309` — 5.Memòria social.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214309&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214337` — 3.Agenda i Avaluacióeconòmica i financera.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214337&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214311` — 2.Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214311&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-214310` — Estudi d'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214310&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-309287` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=309287&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270635` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270635&downloadType=attachment&idioma=ca

### Muntanyola (08129)

6 documents pendents · 261 pàgines · 0 ja llegits amb OCR de 143 documents.

- `planejament-rpuc/RPUC-157752` — Annex memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157752&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157753` — normes subsidiaries - memoria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157753&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-157768` — normes subsidiaries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=157768&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-104248` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=104248&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-218244` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=218244&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-100359` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=100359&downloadType=attachment&idioma=ca

### Òrrius (08153)

4 documents pendents · 258 pàgines · 0 ja llegits amb OCR de 146 documents.

- `planejament-rpuc/RPUC-138780` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=138780&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-304310` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=304310&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-80505` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=80505&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-84989` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=84989&downloadType=attachment&idioma=ca

### Cabrils (08030)

8 documents pendents · 256 pàgines · 0 ja llegits amb OCR de 229 documents.

- `planejament-rpuc/RPUC-104353` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=104353&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-109577` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=109577&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-97741` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=97741&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-105068` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=105068&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-111835` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=111835&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-113823` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=113823&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-115544` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=115544&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116508` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116508&downloadType=attachment&idioma=ca

### Alpens (08004)

5 documents pendents · 252 pàgines · 67 ja llegits amb OCR de 351 documents.

- `convenis-col-laboracio/CVL-2023-8489d0` — Conveni entre el Consell Comarcal d'Osona i l'Ajuntament d'Alpens regulador de la delegació de competències per a la prestació i/o gestió del sistema públic de sanejament en alta i control dels abocaments. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2023/2023_11_0222/2023_11_0222_0.pdf
- `planejament-rpuc/RPUC-161426` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161426&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116658` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116658&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273366` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273366&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-117530` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=117530&downloadType=attachment&idioma=ca

### Capellades (08044)

4 documents pendents · 252 pàgines · 0 ja llegits amb OCR de 416 documents.

- `planejament-rpuc/RPUC-79617` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=79617&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-156190` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=156190&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-156938` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=156938&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-97709` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=97709&downloadType=attachment&idioma=ca

### Montmajor (08132)

9 documents pendents · 240 pàgines · 0 ja llegits amb OCR de 113 documents.

- `planejament-rpuc/RPUC-156467` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=156467&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-106245` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=106245&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116302` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116302&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-116306` — 4_Possible Agrupació Edificació Respectant la Normativa Vigent.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116306&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175175` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175175&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175176` — Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175176&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-274011` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=274011&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-118173` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=118173&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270961` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270961&downloadType=attachment&idioma=ca

### Canet de Mar (08040)

4 documents pendents · 238 pàgines · 0 ja llegits amb OCR de 264 documents.

- `planejament-rpuc/RPUC-138446` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=138446&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-140724` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=140724&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-240224` — Document unitari. Memòria, normativa urbanística i catàleg de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=240224&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221515` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221515&downloadType=attachment&idioma=ca

### Brull (08026)

2 documents pendents · 226 pàgines · 0 ja llegits amb OCR de 219 documents.

- `planejament-rpuc/RPUC-158626` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158626&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-173676` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173676&downloadType=attachment&idioma=ca

### Castell de l'Areny (08057)

5 documents pendents · 226 pàgines · 0 ja llegits amb OCR de 99 documents.

- `planejament-rpuc/RPUC-137736` — dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=137736&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-521808` — Estudi mediambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=521808&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-521807` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=521807&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-92778` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=92778&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-222431` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=222431&downloadType=attachment&idioma=ca

### Castellfollit de Riubregós (08060)

2 documents pendents · 153 pàgines · 5 ja llegits amb OCR de 163 documents.

- `planejament-rpuc/RPUC-149828` — MEMORIA DESCRIPTIVA I JURIDICA.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149828&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-149837` — NORMES URBANÍSTIQUES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149837&downloadType=attachment&idioma=ca

### Pobla de Lillet (08166)

2 documents pendents · 141 pàgines · 50 ja llegits amb OCR de 1063 documents.

- `planejament-rpuc/RPUC-116968` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116968&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-279767` — Informe prescripcions Acord CTUCC.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=279767&downloadType=attachment&idioma=ca

### Argençola (08008)

4 documents pendents · 125 pàgines · 2 ja llegits amb OCR de 390 documents.

- `planejament-rpuc/RPUC-178008` — Estudi de no afectació a jaciments.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=178008&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-178006` — Estudi d'impacte paisatgístic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=178006&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-178011` — 01.Plànols de l'estudi d'integració paisatgística.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=178011&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-178012` — 02.Plànols estudi de la visibilitat del projecte.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=178012&downloadType=attachment&idioma=ca

### Borredà (08024)

3 documents pendents · 120 pàgines · 0 ja llegits amb OCR de 83 documents.

- `planejament-rpuc/RPUC-237216` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=237216&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-237217` — Normes urbanístiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=237217&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-142861` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=142861&downloadType=attachment&idioma=ca

### Calonge de Segarra (08036)

2 documents pendents · 101 pàgines · 0 ja llegits amb OCR de 131 documents.

- `planejament-rpuc/RPUC-197298` — Estudi d'impacte paisatgístic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=197298&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-197299` — Informe ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=197299&downloadType=attachment&idioma=ca

### Granera (08095)

5 documents pendents · 88 pàgines · 11 ja llegits amb OCR de 405 documents.

- `convenis-col-laboracio/CVL-2024-614198` — Addenda al Conveni entre el Consell Comarcal del Moianès i l'Ajuntament de Granera per a l'establiment de mecanismes de cooperació tècnica, en el marc dels programes de foment d'ocupació i la constitució de borses de treball comarcals, per al període 2022-2026, per tal d'establir les condicions i característiques de les tasques de suport a la brigada municipal de l'Ajuntament de Granera (2 a 31 de maig de 2024). · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2024/2024_11_1312/2024_11_1312_0.pdf
- `convenis-col-laboracio/CVL-2023-ed3feb` — Encàrrec de gestió de l'Ajuntament de Granera i el Consell Comarcal del Moianès del Servei d'Informació i Atenció a les Dones i de la realització de polítiques de gènere, període 2022-2025. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2023/2023_11_2688/2023_11_2688_0.pdf
- `convenis-col-laboracio/CVL-2023-f1c1ee` — Encàrrec de gestió entre l'Ajuntament de Granera i el Consell Comarcal del Moianès del servei de migracions, acollida i vida digna compartida. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2023/2023_11_2674/2023_11_2674_0.pdf
- `pagina-portal/doc--serveis-i-tramits--estat-dels-serveis--indicadors-de-transparencia--7c9f19` — Informe dels resultats 2022 · 160/168 pàg. · https://www.sindic.cat/site/unitFiles/8537/Informe%20de%20transparencia_cat_mar%C3%A72022_def.pdf
- `planejament-rpuc/RPUC-161629` — Dun.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=161629&downloadType=attachment&idioma=ca

### Santa Maria de Palautordera (08259)

8 documents pendents · 83 pàgines · 121 ja llegits amb OCR de 2081 documents.

- `convocatories-personal/CP-2021-deb70c` — 1 plaça de Psicòleg per a la direcció tècnica del centre Afadis · cap text · https://www.smpalautordera.cat/pdf?file=/media/repository/noticies/Oferta_de_feina_Direccio_Tecnica.pdf&iframe=true&height=100%&width=100%
- `ordenances-reguladores/OR-2020-63ffc2` — Mesures adoptades per la situació de la crisi sanitària ocasionada per la COVID-19 · cap text · https://www.smpalautordera.cat/pdf?file=/media/repository/ajuntament/regidories/Cultura/Altres/Mesures_per_arees.pdf&iframe=true&height=100%&width=100%
- `ordenances-reguladores/OR-2015-226501` — Pla de seguretat viària · 108/122 pàg. · https://www.smpalautordera.cat/media/repository/import/documents/actions/2015-pla-local-seguretat-viaria.pdf
- `ordenances-reguladores/OR-2011-b5b42b` — Pla d'acció per a l'energia sostenible (PAES) · 215/223 pàg. · https://www.smpalautordera.cat/media/repository/import/documents/actions/paes.pdf
- `ordenances-reguladores/OR-2009-d42c0a` — Agenda 21 · 60/68 pàg. · https://www.smpalautordera.cat/media/repository/import/documents/actions/agenda21-doc-sintesi.pdf
- `ordenances-reguladores/OR-1999-00644e` — Pla d'Actuació Municipal d'Emergències per a Incendis Forestals — Aprovació definitiva (BOPB 287) · cap text · https://dibaaps.diba.cat/vnis/temp/CIDO_bopb_1999_12_19991201_BOPB_19991201_055_055.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--plans-i-programes-sobre-les-politiques-publiques--fc9c98` — PAES_participacio · cap text · https://www.smpalautordera.cat/media/repository/import/documents/actions/paes-participacio.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--plans-i-programes-sobre-les-politiques-publiques--cfb4ca` — PAES_seap_template · cap text · https://www.smpalautordera.cat/media/repository/import/documents/actions/paes-seap-template.pdf

### Sagàs (08188)

3 documents pendents · 66 pàgines · 15 ja llegits amb OCR de 187 documents.

- `convenis-col-laboracio/CVL-2025-b18b0a` — Conveni de col·laboració entre el Consell Comarcal del Berguedà i l'Ajuntament de Sagàs per a la prestació de serveis d'assistència tècnica en TIC, administració digital, govern obert i gestió documental. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2025/2025_11_0910/2025_11_0910_0.pdf
- `planejament-rpuc/RPUC-252413` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=252413&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-252408` — Informe del Text refós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=252408&downloadType=attachment&idioma=ca

### Espunyola (08078)

2 documents pendents · 59 pàgines · 16 ja llegits amb OCR de 279 documents.

- `planejament-rpuc/RPUC-234701` — Memòria, normativa i llistat de cases i masies rurals a preservar.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=234701&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-290191` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=290191&downloadType=attachment&idioma=ca

### Granada (08094)

1 documents pendents · 53 pàgines · 0 ja llegits amb OCR de 256 documents.

- `planejament-rpuc/RPUC-247695` — Document unitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=247695&downloadType=attachment&idioma=ca

### Argentona (08009)

2 documents pendents · 46 pàgines · 0 ja llegits amb OCR de 307 documents.

- `planejament-rpuc/RPUC-98396` — DUN.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=98396&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-188254` — Memòria.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=188254&downloadType=attachment&idioma=ca

### Vilanova de Prades (43168)

1 documents pendents · 45 pàgines · 17 ja llegits amb OCR de 519 documents.

- `ordenances-reguladores/OR-2023-c379a7` — Pla de seguretat viària · 353/398 pàg. · https://www.seu-e.cat/documents/1658702/16456167/les+actuacions+contemplades+en+el+Pla+Local+de+Seguretat+Vi%C3%A0ria+de+Vilanova+de+Prades.pdf/6c6238b6-d85c-4cb8-b684-035bcce02e66

### Rocafort de Queralt (43130)

13 documents pendents · 40 pàgines · 3 ja llegits amb OCR de 349 documents.

- `actes-de-ple/AP-2026-e04783` — Acta del Ple ordinària del 27 de maig de 2026 · 135/142 pàg. · https://media.seu-e.cat/acteca/4313030008/2026/4520b55b-099a-4c63-891f-53d34cf74752/Acta%20Ple%20ordinari%20de%2027%20de%20maig%20de%202026.pdf
- `actes-de-ple/AP-2025-0b9f28` — Acta del Ple ordinària del 2 de octubre de 2025 · 60/63 pàg. · https://media.seu-e.cat/acteca/4313030008/2025/a8f2762a-fc3b-4a35-aa13-adf2c626cf4b/Acta%20Ple%20ordinari%20de%202%20d%27octubre%20de%202025.pdf
- `actes-de-ple/AP-2025-68e359` — Acta del Ple ordinària del 10 de març de 2025 · 81/89 pàg. · https://media.seu-e.cat/acteca/4313030008/2025/facdb9f9-6bb2-490d-b3fd-e38c5c3f4c11/Acta%20Ple%20ordinari%20de%2010%20de%20mar%e7%20de%202025.pdf
- `actes-de-ple/AP-2024-9a2b6d` — Acta del Ple extraordinària del 16 de abril de 2024 · 26/32 pàg. · https://media.seu-e.cat/acteca/4313030008/2024/cc337064-ba1f-47e3-8bf7-04851676c2d4/Acta%20Ple%20de%20data%2016%20d%27abril%20de%202024.pdf
- `actes-de-ple/AP-2023-c2a161` — Acta del Ple extraordinària del 29 de novembre de 2023 · 61/65 pàg. · https://media.seu-e.cat/acteca/4313030008/2023/e148a182-52d5-410a-91f7-abb6da82a3a1/12-%20Acta%20Ple%20extraordinari%20data%2029%20de%20novembre%20de%202023.pdf
- `actes-de-ple/AP-2022-87f6fd` — Acta del Ple urgent del 1 de juny de 2022 · 24/27 pàg. · https://media.seu-e.cat/acteca/4313030008/2022/75b51333-bafb-4449-95eb-efe06a795b32/4.%20Acta%20Ple%20extraordinari%20urgent%20de%201%20de%20juny%20de%202022.pdf
- `actes-de-ple/AP-2022-aa263c` — Acta del Ple ordinària del 23 de febrer de 2022 · 55/58 pàg. · https://media.seu-e.cat/acteca/4313030008/2022/6686101e-5818-4d58-a11c-1567d00c7186/1-%20Acta%20Ple%20Ordinari%20de%2023%20de%20febrer%20de%202022.pdf
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--812596` — 2022 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/1434093/5037444/2022+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/7d2b595b-262d-4ffe-9c3b-4407f9d88889
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--89dace` — 2021 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/1434093/5037444/2021+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/fb065ae2-e672-4edb-a96f-4614cc7c914a
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--e6d9e0` — 2020 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/1434093/5037444/2020+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/763cd619-6805-4733-a750-725c206426a0
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--ffd8af` — 2022 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/1434093/5037444/2022+Organismes+dependents+o+vinculats.pdf/d12ead02-4948-49f8-a788-7f959b1b7b85
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--8d6feb` — 2021 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/1434093/5037444/2021+Organismes+dependents+o+vinculats.pdf/9d47c098-0bf6-48a1-8dbe-c992036c13ed
- … i 1 més a `dades/ocr-pendents.json`

### Navàs (08141)

1 documents pendents · 37 pàgines · 0 ja llegits amb OCR de 460 documents.

- `planejament-rpuc/RPUC-229507` — 1.1. Memòria i normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=229507&downloadType=attachment&idioma=ca

### Guixers (25111)

3 documents pendents · 25 pàgines · 22 ja llegits amb OCR de 358 documents.

- `convenis-col-laboracio/CVL-2023-b70d75` — Conveni de col·laboració entre el Consell Comarcal del Solsonès i els ajuntaments de la comarca en relació amb la prestació dels serveis inclosos en l'àrea de drets socials, igualtat i feminismes. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2023/2023_11_2438/2023_11_2438_0.pdf
- `convenis-col-laboracio/CVL-2022-ac0f50` — Conveni de col·laboració entre el Consell Comarcal del Solsonès i diversos ajuntaments de la comarca amb relació a la regulació d'espais fluvials i serveis d'inspecció i vigilància d'aquests. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_1496/2022_11_1496_0.pdf
- `convenis-col-laboracio/CVL-2022-79aafb` — Conveni de col·laboració entre el Consell Comarcal del Solsonès i els ajuntaments de la comarca del Solsonès per a l'execució de l'Operació 'Camins tradicionals dels Pirineus'. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_1497/2022_11_1497_0.pdf

### Massoteres (25132)

5 documents pendents · 24 pàgines · 10 ja llegits amb OCR de 421 documents.

- `actes-de-ple/AP-2015-6672e1` — Acta del Ple extraordinària del 25 de novembre de 2015 · 2/4 pàg. · https://media.seu-e.cat/acteca/2513270005/2015/d0087a9b-877d-405f-b682-56c27d858c31/Acta%20n%fam.%205%20PE%2025.11.2015.pdf
- `actes-de-ple/AP-2015-5032df` — Acta del Ple ordinària del 12 de novembre de 2015 · 6/12 pàg. · https://media.seu-e.cat/acteca/2513270005/2015/bc96ee88-7f84-4a50-ad1c-60f9fa1184d7/Acta%20n%fam.%204%20PO%2012.11.2015.pdf
- `actes-de-ple/AP-2015-5432f0` — Acta del Ple extraordinària del 1 de setembre de 2015 · 3/6 pàg. · https://media.seu-e.cat/acteca/2513270005/2015/55ed0c5a-95dc-4546-9706-9f374142f8fc/Acta%20n%fam.%203%20PE%201.09.2015.pdf
- `actes-de-ple/AP-2015-db7e43` — Acta del Ple extraordinària del 26 de juny de 2015 · 12/24 pàg. · https://media.seu-e.cat/acteca/2513270005/2015/fdb720dd-3d78-4888-845d-ef71e2ce4b4a/Acta%20n%fam.%202%20cartip%e0s%20PE%2026.06.2015.pdf
- `actes-de-ple/AP-2015-66aa86` — Acta del Ple extraordinària del 10 de juny de 2015 · 1/2 pàg. · https://media.seu-e.cat/acteca/2513270005/2015/1ee7a948-f8ff-4500-a7c5-fb0447fea30d/Acta%20n%fam.%205%20PE%2010.06.2015.pdf

### Alcanó (25010)

1 documents pendents · 22 pàgines · 3 ja llegits amb OCR de 389 documents.

- `ordenances-reguladores/OR-2022-026f53` — Pla de protecció civil · 123/145 pàg. · https://www.alcano.cat/ajuntament/duprocim_alcano_v-publica.pdf

### Brunyola i Sant Martí Sapresa (17028)

5 documents pendents · 20 pàgines · 10 ja llegits amb OCR de 983 documents.

- `convenis-col-laboracio/CVL-2022-f64dcb` — Conveni de cessió d'ús en precari de terreny per àrea de recollida selectiva de residus. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_3668/2022_11_3668_0.pdf
- `convenis-col-laboracio/CVL-2022-94ab1f` — Conveni de cessió d'ús a precari de terreny per àrea de recollida selectiva de residus de Can Duc per a la seva inscripció. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_3669/2022_11_3669_0.pdf
- `convenis-col-laboracio/CVL-2022-6f432b` — Conveni de cessió d'ús a precari de terreny per àrea de recollida selectiva de residus de Ca l'Anton. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_3670/2022_11_3670_0.pdf
- `convenis-col-laboracio/CVL-2022-28f907` — Conveni de cessió d'ús en precari de terreny per àrea de recollida selectiva de residus. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_3666/2022_11_3666_0.pdf
- `convenis-col-laboracio/CVL-2022-b71241` — Conveni de cessió d'ús a precari de terreny per àrea de recollida selectiva de residus de Can Segarra . · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_3672/2022_11_3672_0.pdf

### Tagamanent (08276)

1 documents pendents · 15 pàgines · 3 ja llegits amb OCR de 543 documents.

- `convenis-col-laboracio/CVL-2020-5bfa13` — Conveni de col·laboració entre els ajuntaments d'Aiguafreda, l'Ametlla del Vallès, Canovelles, Figaró-Montmany, la Garriga, Tagamanent i les Franqueses del Vallès per a la promoció i desenvolupament econòmic. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2020/2020_11_1701/2020_11_1701_0.pdf

### Port de la Selva (17140)

2 documents pendents · 13 pàgines · 11 ja llegits amb OCR de 1287 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--79d7b1` — PLANOLS-2 · cap text · https://seu-e.cat/documents/2091992/7205260/PLANOLS-2/0c761d04-c45c-4bab-ace4-860f6aa54d86
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--e14219` — PLANOLS-1 · cap text · https://seu-e.cat/documents/2091992/7205260/PLANOLS-1/fffc4d54-c23c-4370-ae01-923a1548d260

### Caseres (43041)

2 documents pendents · 11 pàgines · 17 ja llegits amb OCR de 488 documents.

- `actes-de-ple/AP-2022-e3aa1c` — Acta del Ple extraordinària del 5 de desembre de 2022 · 159/167 pàg. · https://media.seu-e.cat/acteca/4304190004/2022/6fd4aa23-438c-4ab4-a8d5-7903a04ab644/Acta%207-22.pdf
- `actes-de-ple/AP-2022-1bca09` — Acta del Ple ordinària del 26 de setembre de 2022 · 80/83 pàg. · https://media.seu-e.cat/acteca/4304190004/2022/ff9a236b-619b-48a8-8b0a-263c3ef9d3a5/Acta%205-22.pdf

### Torms (25224)

1 documents pendents · 11 pàgines · 11 ja llegits amb OCR de 245 documents.

- `actes-de-ple/AP-2018-012c42` — Acta del Ple ordinària del 30 de gener de 2018 · 11/22 pàg. · https://media.seu-e.cat/acteca/2522490004/2018/235cd114-6e9b-4c2a-905a-0c754545a3e8/201806261400.pdf

### Far d'Empordà (17005)

1 documents pendents · 10 pàgines · 35 ja llegits amb OCR de 847 documents.

- `actes-de-ple/AP-2018-a5b148` — Acta del Ple ordinària del 4 de octubre de 2018 · 14/24 pàg. · https://media.seu-e.cat/acteca/1700590004/2018/bbbb0102-5b74-4b37-820a-7e63c15ac518/ACTA%2011.pdf

### Mollet de Peralada (17106)

1 documents pendents · 10 pàgines · 0 ja llegits amb OCR de 332 documents.

- `actes-de-ple/AP-2021-721e0e` — Acta del Ple ordinària del 4 de maig de 2021 · 42/52 pàg. · https://media.seu-e.cat/acteca/1710610007/2021/2c64c326-6cf6-4c2f-aac9-f2a4ec31323d/ACTA%20PLE%20ORDINARI%204%20DE%20MAIG%20DE%202021_Censurado.pdf

### Peramola (25165)

2 documents pendents · 9 pàgines · 22 ja llegits amb OCR de 529 documents.

- `convenis-col-laboracio/CVL-2024-5bedf2` — Conveni entre l'Ajuntament de Peramola i el Consell Comarcal de l'Alt Urgell per a implementar la col·laboració directa del Consell Comarcal de l'Alt Urgell en l'exercici de competències per a l'execució de mesures del Pacte d'Estat en matèria de violència de gènere i adhesió al Projecte d'actuacions de la comarca en relació amb les transferències rebudes per l'Ajuntament des de l'Administració de l'Estat, any 2023. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2024/2024_11_0743/2024_11_0743_0.pdf
- `convenis-col-laboracio/CVL-2024-e6d584` — Conveni entre l'Ajuntament de Peramola i el Consell Comarcal de l'Alt Urgell per al finançament de l'obra 'Camí d'accés a Peramola'. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2024/2024_11_1028/2024_11_1028_0.pdf

### Piles (43105)

7 documents pendents · 9 pàgines · 10 ja llegits amb OCR de 421 documents.

- `actes-de-ple/AP-2020-43e212` — Acta del Ple extraordinària del 20 de octubre de 2020 · 28/31 pàg. · https://media.seu-e.cat/acteca/4310550006/2020/0fe5f3bd-980a-4fb6-94a4-5d5b55a9d668/acta%2020201020.pdf
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--dbfc8a` — 2022 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/829069/3693007/2022+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/d2aed2b5-40d6-4f46-a7b4-2214a8abd825
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--439aef` — 2021 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/829069/3693007/2021+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/38391e9c-976c-49ac-90fd-3c98c3f22e10
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--d3e0d3` — 2020 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/829069/3693007/2020+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/6fc3a642-868d-4a13-b9d6-5d272dd243b0
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--2d1d29` — 2022 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/829069/3693007/2022+Organismes+dependents+o+vinculats.pdf/cbf12776-d563-45b3-b8a6-f17356c54a27
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--7032d6` — 2021 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/829069/3693007/2021+Organismes+dependents+o+vinculats.pdf/ba8fb00d-b9f8-414d-97d7-645bb1e13bd5
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--e43254` — 2020 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/829069/3693007/2020+Organismes+dependents+o+vinculats.pdf/084ada93-144e-4011-8a20-c5ec34c4f68a

### Tallada d'Empordà (17195)

1 documents pendents · 9 pàgines · 19 ja llegits amb OCR de 1088 documents.

- `ordenances-reguladores/OR-2025-78f191` — Pla director d'abastament d'aigua potable — Aprovació definitiva (TA 0) · 180/189 pàg. · https://www.ddgi.cat/municipis/LaTallada/projectes/Pla%20director%20aigua%20Tallada.pdf

### Senterada (25202)

8 documents pendents · 8 pàgines · 24 ja llegits amb OCR de 295 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--cbd88c` — I-1.0 ORDENACIO DEL SOL · cap text · https://seu-e.cat/documents/1915173/0/I-1.0+ORDENACIO+DEL+SOL/30010a88-1aea-4762-bbbf-98ef0efb4c4a
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--643bea` — I-2.1 SENTERADA · cap text · https://seu-e.cat/documents/1915173/0/I-2.1+SENTERADA/e7a2a4be-a734-4911-9313-a5827d863fdd
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--6886b2` — I-3.2 PUIGCERVER · cap text · https://seu-e.cat/documents/1915173/0/I-3.2+PUIGCERVER/e531bb54-74dc-45d0-a9e1-c8181084afb3
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--f0c055` — I-3.3 CADOLLA · cap text · https://seu-e.cat/documents/1915173/0/I-3.3+CADOLLA/51e58ce9-a5f8-4a41-8a2c-ea768290747d
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--b85ebb` — I-3.4 LLUSSA · cap text · https://seu-e.cat/documents/1915173/0/I-3.4+LLUSSA/c76544c6-8eee-48bd-9191-eebb52fed59e
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--432be6` — I-3.5 NAENS · cap text · https://seu-e.cat/documents/1915173/0/I-3.5+NAENS/d278625e-a8f8-422d-9a52-5bcdb04d10ed
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--deebf9` — I-3.6 CERVOLES · cap text · https://seu-e.cat/documents/1915173/0/I-3.6+CERVOLES/7ea82b72-d624-4f61-9f1a-43c96ad35283
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--8b1467` — I-3.7 BURGUET · cap text · https://seu-e.cat/documents/1915173/0/I-3.7+BURGUET/38157df2-2d38-446a-bf47-c35e9c6d265a

### Sobremunt (08271)

1 documents pendents · 8 pàgines · 14 ja llegits amb OCR de 431 documents.

- `convenis-col-laboracio/CVL-2022-a1d85c` — Conveni interadministratiu de delegació de competències entre l'Ajuntament de Sobremunt i el Consell Comarcal d'Osona pel que fa al servei d'aigua en baixa titularitat de l'Ajuntament. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_1074/2022_11_1074_0.pdf

### Marganell (08242)

1 documents pendents · 7 pàgines · 38 ja llegits amb OCR de 484 documents.

- `convenis-col-laboracio/CVL-2023-3d6e61` — Conveni marc entre el Consell Comarcal del Bages i l'Ajuntament de Marganell per a la prestació d'un servei comarcal d'assistència i suport en matèria d'energia. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2023/2023_11_3208/2023_11_3208_0.pdf

### Morera de Montsant (43096)

1 documents pendents · 7 pàgines · 8 ja llegits amb OCR de 373 documents.

- `actes-de-ple/AP-2021-b8f957` — Acta del Ple ordinària del 17 de desembre de 2021 · 70/77 pàg. · https://media.seu-e.cat/acteca/4309600000/2021/34d831e4-8feb-4759-a184-fb901a29fb3d/2021-12-17%20Ordinari.pdf

### Savallà del Comtat (43143)

7 documents pendents · 7 pàgines · 1 ja llegits amb OCR de 302 documents.

- `actes-de-ple/AP-2016-d0bd6d` — Acta del Ple ordinària del 22 de abril de 2016 · 1/2 pàg. · https://media.seu-e.cat/acteca/4314390004/2016/5efd55db-cd9f-40b8-b431-6af83680052b/Acta%2022.04.2016.-.pdf
- `actes-de-ple/AP-2014-ab91dc` — Acta del Ple ordinària del 26 de setembre de 2014 · 1/2 pàg. · https://media.seu-e.cat/acteca/4314390004/2014/ee9ae798-480b-472e-ba82-6f5fe8a12ead/Acta%2026.09.2014.pdf
- `actes-de-ple/AP-2013-63922d` — Acta del Ple ordinària del 24 de maig de 2013 · 1/2 pàg. · https://media.seu-e.cat/acteca/4314390004/2013/a27a6a82-43a5-452d-b455-1c3a5e2ac844/Acta%2024.05.2013.pdf
- `actes-de-ple/AP-2013-c5c16b` — Acta del Ple ordinària del 25 de gener de 2013 · 1/2 pàg. · https://media.seu-e.cat/acteca/4314390004/2013/80b83f6d-60fb-4498-9adf-aaa7e7a7c528/Acta%2025.01.2013.pdf
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--17c5c3` — 2022 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2629576/4914516/2022+Organismes+dependents+o+vinculats.pdf/6248e68f-420a-4659-9b99-f032574944fe
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--aa39c2` — 2021 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2629576/4914516/2021+Organismes+dependents+o+vinculats.pdf/57f94362-b312-4247-935c-37e01613544d
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--a95315` — 2020 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2629576/4914516/2020+Organismes+dependents+o+vinculats.pdf/64a0538c-f3c3-41f8-aef3-24194fe30c05

### Bassella (25044)

1 documents pendents · 6 pàgines · 20 ja llegits amb OCR de 521 documents.

- `convenis-col-laboracio/CVL-2024-ccabed` — Conveni entre l'Ajuntament de Bassella i el Consell Comarcal de l'Alt Urgell per a implementar la col·laboració directa del Consell Comarcal de l'Alt Urgell en l'exercici de competències per a l'execució de mesures del Pacte d'Estat en matèria de violència de gènere i adhesió al Projecte d'actuacions de la comarca en relació amb les transferències rebudes per l'Ajuntament des de l'Administració de l'Estat, any 2023. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2024/2024_11_0734/2024_11_0734_0.pdf

### Cabanabona (25060)

1 documents pendents · 6 pàgines · 57 ja llegits amb OCR de 241 documents.

- `convenis-col-laboracio/CVL-2022-dcd479` — Conveni de col·laboració entre el Consell Comarcal de la Noguera i l'Ajuntament de Cabanabona en matèria de serveis socials i altres programes relatius al benestar social per al període 2022-2025. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_2434/2022_11_2434_0.pdf

### Capolat (08045)

1 documents pendents · 6 pàgines · 37 ja llegits amb OCR de 334 documents.

- `convenis-col-laboracio/CVL-2025-023964` — Conveni de col·laboració entre el Consell Comarcal del Berguedà i l'Ajuntament de Capolat per a la prestació de serveis d'assistència tècnica en TIC, administració digital, govern obert i gestió documental. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2025/2025_11_0911/2025_11_0911_0.pdf

### Conesa (43046)

6 documents pendents · 6 pàgines · 10 ja llegits amb OCR de 421 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--d14754` — 2022 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2730530/4571921/2022+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/4fa47247-e1af-4f73-9730-0641cc6a60e2
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--54a5c2` — 2021 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2730530/4571921/2021+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/1acf4612-3de6-4b96-bcb9-40e867241115
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--a93923` — 2020 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2730530/4571921/2020+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/828a517d-5805-4e01-b64e-6a2eb628f6f0
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--c74f64` — 2022 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2730530/4571921/2022+Organismes+dependents+o+vinculats.pdf/8f1a637b-22e9-4bc6-9c67-9f9597d5efdd
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--509b48` — 2021 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2730530/4571921/2021+Organismes+dependents+o+vinculats.pdf/10aa83f6-3b11-4bf6-9542-a7752f572a5c
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--edc92b` — 2020 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2730530/4571921/2020+Organismes+dependents+o+vinculats.pdf/eee97cc1-1b6c-4057-be41-307fb54bb9c0

### Pontils (43141)

6 documents pendents · 6 pàgines · 7 ja llegits amb OCR de 341 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--757294` — 2022 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/1277457/9710628/2022+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/b6eb7854-e06d-4fdd-9ab2-09b4a4af0169
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--f2ae06` — 2021 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/1277457/9710628/2021+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/faae9df7-b733-431d-a7cd-9b3b23d0e924
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--77347f` — 2020 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/1277457/9710628/2020+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/a184155d-5760-45fe-a618-1f67e8703fd0
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--0a7aa8` — 2022 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/1277457/9710628/2022+Organismes+dependents+o+vinculats.pdf/af4d0a9d-d66c-42bb-b46d-debd4a1245df
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--27510b` — 2021 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/1277457/9710628/2021+Organismes+dependents+o+vinculats.pdf/31868291-04d9-4a29-a47d-7a86db48dd45
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--7e810a` — 2020 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/1277457/9710628/2020+Organismes+dependents+o+vinculats.pdf/1ef6ec67-a56d-4bf8-8965-f3e75366b224

### Senan (43146)

4 documents pendents · 6 pàgines · 4 ja llegits amb OCR de 243 documents.

- `actes-de-ple/AP-2023-971fae` — Acta del Ple ordinària del 16 de desembre de 2023 · 56/59 pàg. · https://media.seu-e.cat/acteca/4314600000/2023/27771eb4-5d5f-4ecb-9fe8-44783d0868fc/12-2023%20Acta%20Consell%20Obert%2016%20desembre%202023.pdf
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--032628` — 2022 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2339107/3238424/2022+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/a506197d-9fea-4542-82fc-cbecfaf37e93
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--873810` — 2021 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2339107/3238424/2021+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/722bd060-388d-4e1f-9eac-d8466263578f
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--f537cf` — 2020 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2339107/3238424/2020+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/33974aed-4e03-4d1a-91d9-4d26ee34c246

### Foradada (25094)

1 documents pendents · 5 pàgines · 98 ja llegits amb OCR de 454 documents.

- `ordenances-reguladores/OR-2019-80937a` — Pla d'acció per a l'energia sostenible i el clima (PAESC) · 159/164 pàg. · https://www.foradada.cat/ajuntament/paesc-foradada-2019/paesc-foradada-2019.pdf

### Nalec (25145)

1 documents pendents · 5 pàgines · 6 ja llegits amb OCR de 249 documents.

- `convenis-col-laboracio/CVL-2024-2b3ec6` — Conveni de col·laboració entre el Consell Comarcal de l'Urgell i l'Ajuntament de Nalec per al finançament de polítiques de joventut recollit en el Contracte Programa per als exercicis 2024-2025. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2024/2024_11_2567/2024_11_2567_0.pdf

### Cava (25071)

1 documents pendents · 4 pàgines · 13 ja llegits amb OCR de 203 documents.

- `convenis-col-laboracio/CVL-2022-c79607` — Conveni marc per a la coordinació, la cooperació i la col·laboració entre el Consell Comarcal de l'Alt Urgell i l'Ajuntament de Cava en matèria de serveis socials, urgències socials i altres programes relatius al benestar social, període 2022-2025. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_1733/2022_11_1733_0.pdf

### Mont-ral (43091)

1 documents pendents · 4 pàgines · 20 ja llegits amb OCR de 356 documents.

- `actes-de-ple/AP-2021-d9d1b7` — Acta del Ple ordinària del 28 de juliol de 2021 · 69/73 pàg. · https://media.seu-e.cat/acteca/4309180001/2021/4a2a87d9-4de0-4339-9c4d-140086355344/8.%20Acta%202021.07.28%20Ordinari.pdf

### Pradell de la Teixeta (43115)

1 documents pendents · 4 pàgines · 3 ja llegits amb OCR de 357 documents.

- `actes-de-ple/AP-2025-8ea51f` — Acta del Ple ordinària del 18 de desembre de 2025 · 223/227 pàg. · https://media.seu-e.cat/acteca/4311530008/2025/707205fc-65ee-4c9f-96b5-e272e0598ed8/Acta_1_4311530008_2025_0000447-1.pdf

### Torre de Fontaubella (43151)

1 documents pendents · 4 pàgines · 4 ja llegits amb OCR de 341 documents.

- `actes-de-ple/AP-2026-a15845` — Acta del Ple ordinària del 26 de juny de 2026 · 50/54 pàg. · https://media.seu-e.cat/acteca/4315150006/2026/b3aee4d7-ba31-42d5-943a-b551ac577d77/Acta_1_4315150006_2026_0000133.pdf

### Guimerà (25109)

3 documents pendents · 3 pàgines · 10 ja llegits amb OCR de 288 documents.

- `actes-de-ple/AP-2019-db03a2` — Acta del Ple extraordinària del 12 de juny de 2019 · 1/2 pàg. · https://media.seu-e.cat/acteca/2510950006/2019/5f562642-a499-4073-945c-ed5a5288715a/acta%20ple%20extraordinari%20tancament%20legislatura.pdf
- `actes-de-ple/AP-2018-a62385` — Acta del Ple ordinària del 25 de juliol de 2018 · 1/2 pàg. · https://media.seu-e.cat/acteca/2510950006/2018/d26d2dd8-592f-4231-a2b2-7be9f58c1d96/25%20juliol%20018.pdf
- `actes-de-ple/AP-2016-003632` — Acta del Ple extraordinària del 27 de desembre de 2016 · 1/2 pàg. · https://media.seu-e.cat/acteca/2510950006/2016/5259e08e-fa60-4764-9353-03c38b1c4c3d/extraordinari%20desembre.pdf

### Ivorra (25114)

1 documents pendents · 3 pàgines · 50 ja llegits amb OCR de 238 documents.

- `actes-de-ple/AP-2017-1b3dc7` — Acta del Ple extraordinària del 1 de desembre de 2017 · 4/7 pàg. · https://media.seu-e.cat/acteca/2511420002/2017/8d11ed80-fa42-4a2b-9332-856066a3aac2/ACTA%20P.E%201.12.17.pdf

### Sarroca de Bellera (25201)

1 documents pendents · 3 pàgines · 49 ja llegits amb OCR de 346 documents.

- `actes-de-ple/AP-2015-d93a6d` — Acta del Ple ordinària del 30 de setembre de 2015 · 15/18 pàg. · https://media.seu-e.cat/acteca/2520170005/2015/b0f1f3ed-cfab-4395-a9ea-acc29f601d3d/30%20de%20setembre%20de%202015.pdf

### Renau (43122)

2 documents pendents · 2 pàgines · 2 ja llegits amb OCR de 396 documents.

- `actes-de-ple/AP-2017-05582d` — Acta del Ple extraordinària del 4 de octubre de 2017 · 1/2 pàg. · https://media.seu-e.cat/acteca/4312270005/2017/158cfeb3-21e7-4bee-b9c2-a41adea546c9/Acta%20Ple%20extraordinari%204%20d%27octubre%202017.pdf
- `actes-de-ple/AP-2014-3e144b` — Acta del Ple extraordinària del 28 de abril de 2014 · 1/2 pàg. · https://media.seu-e.cat/acteca/4312270005/2014/0cfbdae8-5821-49b0-bed6-06d0203e6cb2/ACTES%20PLE%20EXTRAORDINARI%2028%20ABRIL%202014.pdf

### Febró (43057)

1 documents pendents · 1 pàgines · 0 ja llegits amb OCR de 206 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organigrama-de-l-ens--0c2677` — Organigrama_Ajuntament_de_La_Febro · cap text · https://seu-e.cat/documents/3835531/3907111/Organigrama_Ajuntament_de_La_Febro.pdf/0cbfd49a-6578-47b0-bcac-cefa17b6e018

### Pera (17130)

1 documents pendents · 1 pàgines · 16 ja llegits amb OCR de 492 documents.

- `actes-de-ple/AP-2015-090853` — Acta del Ple extraordinària del 10 de juny de 2015 · 1/2 pàg. · https://media.seu-e.cat/acteca/1713060009/2015/b3685e8e-73df-4351-a745-d31d14417464/10-06-2015.pdf

### Sant Agustí de Lluçanès (08195)

1 documents pendents · 1 pàgines · 61 ja llegits amb OCR de 381 documents.

- `actes-de-ple/AP-2015-6ebb0c` — Acta del Ple extraordinària del 2 de setembre de 2015 · 1/2 pàg. · https://media.seu-e.cat/acteca/819570005/2015/2bd4b154-88e4-44b4-aa01-5f06041d858f/09_2015.pdf

### Urús (17206)

1 documents pendents · 1 pàgines · 18 ja llegits amb OCR de 908 documents.

- `actes-de-ple/AP-2014-28ed8e` — Acta del Ple ordinària del 3 de juliol de 2014 · 1/2 pàg. · https://media.seu-e.cat/acteca/1720600000/2014/fcfa935d-df85-401d-8102-186c2359411e/acta.pdf

### Alfara de Carles (43008)

1 documents pendents · 1 pàgines · 25 ja llegits amb OCR de 402 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organigrama-de-l-ens--b92208` — Organigrama 2023-2027 · cap text · https://seu-e.cat/documents/1222386/11337301/Organigrama+2023-2027/5a995f47-7bb5-45d3-b543-45aa13bcda36

### Prat de Comte (43117)

1 documents pendents · 1 pàgines · 1 ja llegits amb OCR de 162 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--empleats-publics--retribucions-indemnitzacions-i-dietes-dels-empleats-publics--e373df` — Retribucions_empleats_publics_2016 · cap text · https://seu-e.cat/documents/565883/0/Retribucions_empleats_publics_2016/f03db89d-fb86-487b-9d13-9d358973a2e4


## Fitxa de cada municipi ingerit

Una línia per municipi: portal, documents amb text per tipus i estat de l'OCR.
El detall complet és a `dades/<tipus>/<slug>/_index.json`.

- **Abella de la Conca** (25001) · https://seu-e.cat/ca/web/abelladelaconca/govern-obert-i-transparencia
  66 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: la data més recent és 2026-12-13, però 1 de 30 seccions amb data són d'abans del 2019
- **Abrera** (08001) · https://seu-e.cat/ca/web/abrera/govern-obert-i-transparencia
  1069 documents, 358 amb text, 19 per OCR, **943 pàgines pendents** · planejament-rpuc 212
  portal: la data més recent és 2026-12-13, però 1 de 70 seccions amb data són d'abans del 2019
- **Àger** (25002) · https://seu-e.cat/ca/web/ager/govern-obert-i-transparencia
  138 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Agramunt** (25003) · https://seu-e.cat/ca/web/agramunt/govern-obert-i-transparencia
  76 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Aguilar de Segarra** (08002) · https://seu-e.cat/ca/web/aguilardesegarra/govern-obert-i-transparencia
  199 documents, 62 amb text, 0 per OCR, **501 pàgines pendents** · planejament-rpuc 62
  portal: la data més recent és 2026-12-13, però 0 de 88 seccions amb data són d'abans del 2019
- **Agullana** (17001) · https://seu-e.cat/ca/web/agullana/govern-obert-i-transparencia
  177 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Aiguafreda** (08014) · https://seu-e.cat/ca/web/aiguafreda/govern-obert-i-transparencia
  202 documents, 115 amb text, 0 per OCR, **576 pàgines pendents** · planejament-rpuc 115
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Aiguamúrcia** (43001) · https://seu-e.cat/ca/web/aiguamurcia/govern-obert-i-transparencia
  251 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Aiguaviva** (17002) · https://seu-e.cat/ca/web/aiguaviva/govern-obert-i-transparencia
  353 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Aitona** (25038) · https://seu-e.cat/ca/web/aitona/govern-obert-i-transparencia
  123 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Alamús** (25004) · https://seu-e.cat/ca/web/alamus/govern-obert-i-transparencia
  213 documents, 60 amb text, 0 per OCR · planejament-rpuc 60
  portal: cap secció no declara data d'actualització
- **Alàs i Cerc** (25005) · https://seu-e.cat/ca/web/alasicerc/govern-obert-i-transparencia
  156 documents, 50 amb text, 1 per OCR · planejament-rpuc 48
  portal: la data més recent és 2026-12-13, però 10 de 38 seccions amb data són d'abans del 2019
- **Albagés** (25006) · https://seu-e.cat/ca/web/albages/govern-obert-i-transparencia
  290 documents, 212 amb text, 1 per OCR · actes-de-ple 109, planejament-rpuc 50, ordenances-reguladores 18, pressupost 18, calendaris-padrons 14
  portal: la data més recent és 2026-12-13, però 10 de 40 seccions amb data són d'abans del 2019
- **Albanyà** (17003) · https://seu-e.cat/ca/web/albanya/govern-obert-i-transparencia
  309 documents, 168 amb text, 5 per OCR · planejament-rpuc 43, actes-de-ple 41, pressupost 27, calendaris-padrons 23, ordenances-reguladores 20
  portal: la data més recent és 2026-12-13, però 1 de 34 seccions amb data són d'abans del 2019
- **Albatàrrec** (25007) · https://seu-e.cat/ca/web/albatarrec/govern-obert-i-transparencia
  127 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Albesa** (25008) · https://seu-e.cat/ca/web/albesa/govern-obert-i-transparencia
  114 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Albi** (25009) · https://seu-e.cat/ca/web/albi/govern-obert-i-transparencia
  153 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Albinyana** (43002) · https://seu-e.cat/ca/web/albinyana/govern-obert-i-transparencia
  196 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Albiol** (43003) · https://seu-e.cat/ca/web/albiol/govern-obert-i-transparencia
  117 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Albons** (17004) · https://seu-e.cat/ca/web/albons/govern-obert-i-transparencia
  179 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Alcanar** (43004) · https://seu-e.cat/ca/web/alcanar/govern-obert-i-transparencia
  254 documents, 27 amb text, 0 per OCR · planejament-rpuc 27
  portal: cap secció no declara data d'actualització
- **Alcanó** (25010) · https://seu-e.cat/ca/web/alcano/govern-obert-i-transparencia
  389 documents, 344 amb text, 3 per OCR, **22 pàgines pendents** · actes-de-ple 231, planejament-rpuc 50, calendaris-padrons 16, pressupost 15, ordenances-reguladores 13
  portal: la data més recent és 2026-12-13, però 20 de 55 seccions amb data són d'abans del 2019
- **Alcarràs** (25011) · https://seu-e.cat/ca/web/alcarras/govern-obert-i-transparencia
  263 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Alcoletge** (25012) · https://seu-e.cat/ca/web/alcoletge/govern-obert-i-transparencia
  210 documents, 48 amb text, 0 per OCR · planejament-rpuc 48
  portal: cap secció no declara data d'actualització
- **Alcover** (43005) · https://seu-e.cat/ca/web/alcover/govern-obert-i-transparencia
  205 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Aldea** (43904) · https://seu-e.cat/ca/web/aldea/govern-obert-i-transparencia
  194 documents, 38 amb text, 0 per OCR · planejament-rpuc 38
  portal: cap secció no declara data d'actualització
- **Aldover** (43006) · https://seu-e.cat/ca/web/aldover/govern-obert-i-transparencia
  131 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Aleixar** (43007) · https://seu-e.cat/ca/web/aleixar/govern-obert-i-transparencia
  118 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Alella** (08003) · https://seu-e.cat/ca/web/alella/govern-obert-i-transparencia
  264 documents, 113 amb text, 0 per OCR, **1760 pàgines pendents** · planejament-rpuc 113
  portal: cap secció no declara data d'actualització
- **Alfara de Carles** (43008) · https://seu-e.cat/ca/web/alfaradecarles/govern-obert-i-transparencia
  402 documents, 276 amb text, 25 per OCR, **1 pàgines pendents** · planejament-rpuc 40
  portal: la data més recent és 2026-12-13, però 5 de 75 seccions amb data són d'abans del 2019
- **Alfarràs** (25013) · https://seu-e.cat/ca/web/alfarras/govern-obert-i-transparencia
  99 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Alfés** (25014) · https://seu-e.cat/ca/web/alfes/govern-obert-i-transparencia
  220 documents, 181 amb text, 89 per OCR · actes-de-ple 118, planejament-rpuc 49, calendaris-padrons 14
  portal: cap secció no declara data d'actualització
- **Alforja** (43009) · https://seu-e.cat/ca/web/alforja/govern-obert-i-transparencia
  145 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Algerri** (25015) · https://seu-e.cat/ca/web/algerri/govern-obert-i-transparencia
  77 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Alguaire** (25016) · https://seu-e.cat/ca/web/alguaire/govern-obert-i-transparencia
  162 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Alins** (25017) · https://seu-e.cat/ca/web/alins/govern-obert-i-transparencia
  241 documents, 118 amb text, 8 per OCR · planejament-rpuc 40, actes-de-ple 30, calendaris-padrons 15, pressupost 15, ordenances-reguladores 10
  portal: la data més recent és 2026-12-13, però 1 de 33 seccions amb data són d'abans del 2019
- **Alió** (43010) · https://seu-e.cat/ca/web/alio/govern-obert-i-transparencia
  153 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Almacelles** (25019) · https://seu-e.cat/ca/web/almacelles/govern-obert-i-transparencia
  174 documents, 48 amb text, 0 per OCR · planejament-rpuc 48
  portal: cap secció no declara data d'actualització
- **Almatret** (25020) · https://seu-e.cat/ca/web/almatret/govern-obert-i-transparencia
  265 documents, 200 amb text, 67 per OCR · actes-de-ple 130, planejament-rpuc 49, calendaris-padrons 9, ordenances-reguladores 7, convenis-col-laboracio 3
  portal: cap secció no declara data d'actualització
- **Almenar** (25021) · https://seu-e.cat/ca/web/almenar/govern-obert-i-transparencia
  131 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Almoster** (43011) · https://seu-e.cat/ca/web/almoster/govern-obert-i-transparencia
  222 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Alòs de Balaguer** (25022) · https://seu-e.cat/ca/web/alosdebalaguer/govern-obert-i-transparencia
  306 documents, 220 amb text, 15 per OCR · actes-de-ple 120, planejament-rpuc 49, pressupost 17, calendaris-padrons 14, ordenances-reguladores 8
  portal: la data més recent és 2026-12-13, però 36 de 68 seccions amb data són d'abans del 2019
- **Alp** (17006) · https://seu-e.cat/ca/web/alp/govern-obert-i-transparencia
  434 documents, 64 amb text, 0 per OCR · planejament-rpuc 64
  portal: cap secció no declara data d'actualització
- **Alpens** (08004) · https://seu-e.cat/ca/web/alpens/govern-obert-i-transparencia
  351 documents, 301 amb text, 67 per OCR, **252 pàgines pendents** · actes-de-ple 113, planejament-rpuc 61, convenis-col-laboracio 39, pressupost 27, calendaris-padrons 22
  portal: la data més recent és 2026-12-13, però 1 de 61 seccions amb data són d'abans del 2019
- **Alpicat** (25023) · https://seu-e.cat/ca/web/alpicat/govern-obert-i-transparencia
  229 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Alt Àneu** (25024) · https://seu-e.cat/ca/web/altaneu/govern-obert-i-transparencia
  199 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Altafulla** (43012) · https://seu-e.cat/ca/web/altafulla/govern-obert-i-transparencia
  324 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Amer** (17007) · https://seu-e.cat/ca/web/amer/govern-obert-i-transparencia
  209 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Ametlla de Mar** (43013) · https://seu-e.cat/ca/web/ametllademar/govern-obert-i-transparencia
  281 documents, 44 amb text, 0 per OCR · planejament-rpuc 44
  portal: cap secció no declara data d'actualització
- **Ametlla del Vallès** (08005) · https://seu-e.cat/ca/web/ametlladelvalles/govern-obert-i-transparencia
  302 documents, 133 amb text, 0 per OCR, **519 pàgines pendents** · planejament-rpuc 133
  portal: cap secció no declara data d'actualització
- **Ampolla** (43906) · https://seu-e.cat/ca/web/ampolla/govern-obert-i-transparencia
  346 documents, 44 amb text, 0 per OCR · planejament-rpuc 44
  portal: cap secció no declara data d'actualització
- **Amposta** (43014) · https://seu-e.cat/ca/web/amposta/govern-obert-i-transparencia
  423 documents, 66 amb text, 0 per OCR · planejament-rpuc 66
  portal: cap secció no declara data d'actualització
- **Anglès** (17008) · https://seu-e.cat/ca/web/angles/govern-obert-i-transparencia
  274 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Anglesola** (25027) · https://seu-e.cat/ca/web/anglesola/govern-obert-i-transparencia
  148 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Arbeca** (25029) · https://seu-e.cat/ca/web/arbeca/govern-obert-i-transparencia
  179 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Arboç** (43016) · https://seu-e.cat/ca/web/arboc/govern-obert-i-transparencia
  220 documents, 55 amb text, 0 per OCR · planejament-rpuc 55
  portal: cap secció no declara data d'actualització
- **Arbolí** (43015) · https://seu-e.cat/ca/web/arboli/govern-obert-i-transparencia
  348 documents, 212 amb text, 6 per OCR · actes-de-ple 127, planejament-rpuc 37, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 5
  portal: la data més recent és 2026-12-13, però 8 de 53 seccions amb data són d'abans del 2019
- **Arbúcies** (17009) · https://seu-e.cat/ca/web/arbucies/govern-obert-i-transparencia
  276 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Arenys de Mar** (08006) · https://seu-e.cat/ca/web/arenysdemar/govern-obert-i-transparencia
  320 documents, 111 amb text, 0 per OCR, **424 pàgines pendents** · planejament-rpuc 111
  portal: cap secció no declara data d'actualització
- **Arenys de Munt** (08007) · https://seu-e.cat/ca/web/arenysdemunt/govern-obert-i-transparencia
  204 documents, 98 amb text, 0 per OCR, **470 pàgines pendents** · planejament-rpuc 98
  portal: cap secció no declara data d'actualització
- **Argelaguer** (17010) · https://seu-e.cat/ca/web/argelaguer/govern-obert-i-transparencia
  220 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Argençola** (08008) · https://seu-e.cat/ca/web/argencola/govern-obert-i-transparencia
  390 documents, 190 amb text, 2 per OCR, **125 pàgines pendents** · planejament-rpuc 72, pressupost 27, calendaris-padrons 22, ordenances-reguladores 18, actes-de-ple 14
  portal: la data més recent és 2026-12-13, però 1 de 96 seccions amb data són d'abans del 2019
- **Argentera** (43017) · https://seu-e.cat/ca/web/argentera/govern-obert-i-transparencia
  314 documents, 180 amb text, 5 per OCR · actes-de-ple 107, planejament-rpuc 37, calendaris-padrons 6, pressupost 6, convocatories-subvencions 2
  portal: la data més recent és 2026-12-13, però 0 de 58 seccions amb data són d'abans del 2019
- **Argentona** (08009) · https://seu-e.cat/ca/web/argentona/govern-obert-i-transparencia
  307 documents, 138 amb text, 0 per OCR, **46 pàgines pendents** · planejament-rpuc 138
  portal: cap secció no declara data d'actualització
- **Armentera** (17011) · https://seu-e.cat/ca/web/armentera/govern-obert-i-transparencia
  225 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Arnes** (43018) · https://seu-e.cat/ca/web/arnes/govern-obert-i-transparencia
  266 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Arres** (25031) · https://seu-e.cat/ca/web/arres/govern-obert-i-transparencia
  286 documents, 66 amb text, 2 per OCR · planejament-rpuc 41, pressupost 13, calendaris-padrons 9, actes-de-ple 2, convenis-col-laboracio 1
  portal: la data més recent és 2026-12-13, però 3 de 34 seccions amb data són d'abans del 2019
- **Arsèguel** (25032) · https://seu-e.cat/ca/web/arseguel/govern-obert-i-transparencia
  281 documents, 201 amb text, 17 per OCR · actes-de-ple 91, planejament-rpuc 52, convenis-col-laboracio 20, pressupost 16, calendaris-padrons 15
  portal: la data més recent és 2026-12-13, però 7 de 26 seccions amb data són d'abans del 2019
- **Artés** (08010) · https://seu-e.cat/ca/web/artes/govern-obert-i-transparencia
  353 documents, 65 amb text, 0 per OCR, **436 pàgines pendents** · planejament-rpuc 65
  portal: cap secció no declara data d'actualització
- **Artesa de Lleida** (25033) · https://seu-e.cat/ca/web/artesadelleida/govern-obert-i-transparencia
  157 documents, 31 amb text, 0 per OCR · planejament-rpuc 31
  portal: cap secció no declara data d'actualització
- **Artesa de Segre** (25034) · https://seu-e.cat/ca/web/artesadesegre/govern-obert-i-transparencia
  267 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Ascó** (43019) · https://seu-e.cat/ca/web/asco/govern-obert-i-transparencia
  204 documents, 38 amb text, 0 per OCR · planejament-rpuc 38
  portal: cap secció no declara data d'actualització
- **Aspa** (25036) · https://seu-e.cat/ca/web/aspa/govern-obert-i-transparencia
  293 documents, 241 amb text, 2 per OCR · actes-de-ple 143, planejament-rpuc 50, pressupost 16, calendaris-padrons 14, ordenances-reguladores 10
  portal: la data més recent és 2026-12-13, però 7 de 37 seccions amb data són d'abans del 2019
- **Avellanes i Santa Linya** (25037) · https://seu-e.cat/ca/web/lesavellanesisantalinya/govern-obert-i-transparencia
  61 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Avià** (08011) · https://seu-e.cat/ca/web/avia/govern-obert-i-transparencia
  326 documents, 74 amb text, 0 per OCR, **949 pàgines pendents** · planejament-rpuc 74
  portal: cap secció no declara data d'actualització
- **Avinyó** (08012) · https://seu-e.cat/ca/web/avinyo/govern-obert-i-transparencia
  297 documents, 61 amb text, 0 per OCR, **588 pàgines pendents** · planejament-rpuc 61
  portal: cap secció no declara data d'actualització
- **Avinyonet de Puigventós** (17012) · https://seu-e.cat/ca/web/avinyonetdepuigventos/govern-obert-i-transparencia
  252 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Avinyonet del Penedès** (08013) · https://seu-e.cat/ca/web/avinyonetdelpenedes/govern-obert-i-transparencia
  290 documents, 104 amb text, 0 per OCR, **1275 pàgines pendents** · planejament-rpuc 104
  portal: cap secció no declara data d'actualització
- **Badalona** (08015) · https://seu-e.cat/ca/web/badalona/govern-obert-i-transparencia
  592 documents, 160 amb text, 0 per OCR, **1134 pàgines pendents** · planejament-rpuc 160
  portal: cap secció no declara data d'actualització
- **Badia del Vallès** (08904) · https://seu-e.cat/ca/web/badiadelvalles/govern-obert-i-transparencia
  163 documents, 95 amb text, 0 per OCR · planejament-rpuc 95
  portal: cap secció no declara data d'actualització
- **Bagà** (08016) · https://seu-e.cat/ca/web/baga/govern-obert-i-transparencia
  168 documents, 58 amb text, 0 per OCR, **734 pàgines pendents** · planejament-rpuc 58
  portal: cap secció no declara data d'actualització
- **Baix Pallars** (25039) · https://seu-e.cat/ca/web/baixpallars/govern-obert-i-transparencia
  1294 documents, 1223 amb text, 717 per OCR · planejament-rpuc 44
  portal: la data més recent és 2026-12-13, però 19 de 61 seccions amb data són d'abans del 2019
- **Balaguer** (25040) · https://seu-e.cat/ca/web/balaguer/govern-obert-i-transparencia
  181 documents, 62 amb text, 0 per OCR · planejament-rpuc 62
  portal: cap secció no declara data d'actualització
- **Balenyà** (08017) · https://seu-e.cat/ca/web/balenya/govern-obert-i-transparencia
  861 documents, 785 amb text, 17 per OCR, **614 pàgines pendents** · actes-de-ple 178, planejament-rpuc 123, convocatories-subvencions 47, ordenances-reguladores 42, convenis-col-laboracio 32
  portal: la data més recent és 2026-12-13, però 7 de 54 seccions amb data són d'abans del 2019
- **Balsareny** (08018) · https://seu-e.cat/ca/web/balsareny/govern-obert-i-transparencia
  436 documents, 88 amb text, 0 per OCR, **436 pàgines pendents** · planejament-rpuc 88
  portal: cap secció no declara data d'actualització
- **Banyeres del Penedès** (43020) · https://seu-e.cat/ca/web/banyeresdelpenedes/govern-obert-i-transparencia
  318 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Banyoles** (17015) · https://seu-e.cat/ca/web/banyoles/govern-obert-i-transparencia
  293 documents, 92 amb text, 0 per OCR · planejament-rpuc 92
  portal: cap secció no declara data d'actualització
- **Barbens** (25041) · https://seu-e.cat/ca/web/barbens/govern-obert-i-transparencia
  70 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Barberà de la Conca** (43021) · https://seu-e.cat/ca/web/barberadelaconca/govern-obert-i-transparencia
  144 documents, 38 amb text, 0 per OCR · planejament-rpuc 38
  portal: cap secció no declara data d'actualització
- **Barberà del Vallès** (08252) · https://seu-e.cat/ca/web/barberadelvalles/govern-obert-i-transparencia
  274 documents, 89 amb text, 0 per OCR · planejament-rpuc 89
  portal: cap secció no declara data d'actualització
- **Barcelona** (08019) · https://seuelectronica.ajuntament.barcelona.cat/ca
  620 documents, 88 amb text, 2 per OCR, **2468 pàgines pendents** · planejament-rpuc 88
  portal: cap secció no declara data d'actualització
- **Baronia de Rialb** (25042) · https://seu-e.cat/ca/web/labaroniaderialb/govern-obert-i-transparencia
  409 documents, 264 amb text, 51 per OCR · actes-de-ple 91, planejament-rpuc 49, pressupost 19, calendaris-padrons 16, ordenances-reguladores 7
  portal: la data més recent és 2026-12-13, però 4 de 34 seccions amb data són d'abans del 2019
- **Bàscara** (17016) · https://seu-e.cat/ca/web/bascara/govern-obert-i-transparencia
  194 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Bassella** (25044) · https://seu-e.cat/ca/web/bassella/govern-obert-i-transparencia
  521 documents, 370 amb text, 20 per OCR, **6 pàgines pendents** · actes-de-ple 160, planejament-rpuc 55, convenis-col-laboracio 24, pressupost 16, calendaris-padrons 9
  portal: la data més recent és 2026-12-13, però 6 de 37 seccions amb data són d'abans del 2019
- **Batea** (43022) · https://seu-e.cat/ca/web/batea/govern-obert-i-transparencia
  163 documents, 38 amb text, 0 per OCR · planejament-rpuc 38
  portal: cap secció no declara data d'actualització
- **Bausen** (25045) · https://seu-e.cat/ca/web/bausen/govern-obert-i-transparencia
  295 documents, 103 amb text, 7 per OCR · planejament-rpuc 41, actes-de-ple 26, pressupost 20, calendaris-padrons 9, convocatories-personal 2
  portal: la data més recent és 2026-12-13, però 2 de 35 seccions amb data són d'abans del 2019
- **Begues** (08020) · https://seu-e.cat/ca/web/begues/govern-obert-i-transparencia
  186 documents, 96 amb text, 0 per OCR, **1462 pàgines pendents** · planejament-rpuc 96
  portal: cap secció no declara data d'actualització
- **Begur** (17013) · https://seu-e.cat/ca/web/begur/govern-obert-i-transparencia
  416 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Belianes** (25046) · https://seu-e.cat/ca/web/belianes/govern-obert-i-transparencia
  81 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Bell-lloc d'Urgell** (25048) · https://seu-e.cat/ca/web/bell-llocdurgell/govern-obert-i-transparencia
  227 documents, 58 amb text, 0 per OCR · planejament-rpuc 58
  portal: cap secció no declara data d'actualització
- **Bellaguarda** (25170) · https://seu-e.cat/ca/web/bellaguarda/govern-obert-i-transparencia
  307 documents, 205 amb text, 45 per OCR · actes-de-ple 120, planejament-rpuc 50, pressupost 16, calendaris-padrons 11, ordenances-reguladores 4
  portal: la data més recent és 2026-12-13, però 10 de 41 seccions amb data són d'abans del 2019
- **Bellcaire d'Empordà** (17018) · https://seu-e.cat/ca/web/bellcairedemporda/govern-obert-i-transparencia
  215 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Bellcaire d'Urgell** (25047) · https://seu-e.cat/ca/web/bellcairedurgell/govern-obert-i-transparencia
  94 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Bellmunt d'Urgell** (25049) · https://seu-e.cat/ca/web/bellmuntdurgell/govern-obert-i-transparencia
  286 documents, 242 amb text, 15 per OCR · actes-de-ple 148, planejament-rpuc 50, pressupost 17, calendaris-padrons 12, ordenances-reguladores 5
  portal: la data més recent és 2026-12-13, però 2 de 37 seccions amb data són d'abans del 2019
- **Bellmunt del Priorat** (43023) · https://seu-e.cat/ca/web/bellmuntdelpriorat/govern-obert-i-transparencia
  160 documents, 89 amb text, 1 per OCR · planejament-rpuc 41
  portal: la data més recent és 2026-12-13, però 10 de 35 seccions amb data són d'abans del 2019
- **Bellprat** (08021) · https://seu-e.cat/ca/web/bellprat/govern-obert-i-transparencia
  135 documents, 126 amb text, 0 per OCR · planejament-rpuc 62, pressupost 27, calendaris-padrons 22, convenis-col-laboracio 5, ordenances-reguladores 4
  portal: la data més recent és 2026-12-13, però 0 de 76 seccions amb data són d'abans del 2019
- **Bellpuig** (25050) · https://seu-e.cat/ca/web/bellpuig/govern-obert-i-transparencia
  213 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Bellvei** (43024) · https://seu-e.cat/ca/web/bellvei/govern-obert-i-transparencia
  266 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Bellver de Cerdanya** (25051) · https://seu-e.cat/ca/web/bellverdecerdanya/govern-obert-i-transparencia
  348 documents, 58 amb text, 0 per OCR · planejament-rpuc 58
  portal: cap secció no declara data d'actualització
- **Bellvís** (25052) · https://seu-e.cat/ca/web/bellvis/govern-obert-i-transparencia
  149 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Benavent de Segrià** (25053) · https://seu-e.cat/ca/web/benaventdesegria/govern-obert-i-transparencia
  194 documents, 48 amb text, 0 per OCR · planejament-rpuc 48
  portal: cap secció no declara data d'actualització
- **Benifallet** (43025) · https://seu-e.cat/ca/web/benifallet/govern-obert-i-transparencia
  172 documents, 38 amb text, 0 per OCR · planejament-rpuc 38
  portal: cap secció no declara data d'actualització
- **Benissanet** (43026) · https://seu-e.cat/ca/web/benissanet/govern-obert-i-transparencia
  139 documents, 38 amb text, 0 per OCR · planejament-rpuc 38
  portal: cap secció no declara data d'actualització
- **Berga** (08022) · https://seu-e.cat/ca/web/berga/govern-obert-i-transparencia
  470 documents, 125 amb text, 0 per OCR, **1067 pàgines pendents** · planejament-rpuc 125
  portal: cap secció no declara data d'actualització
- **Besalú** (17019) · https://seu-e.cat/ca/web/besalu/govern-obert-i-transparencia
  229 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Bescanó** (17020) · https://seu-e.cat/ca/web/bescano/govern-obert-i-transparencia
  423 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Beuda** (17021) · https://seu-e.cat/ca/web/beuda/govern-obert-i-transparencia
  390 documents, 258 amb text, 4 per OCR · actes-de-ple 69, planejament-rpuc 47, convenis-col-laboracio 30, pressupost 26, ordenances-reguladores 22
  portal: la data més recent és 2026-12-13, però 1 de 42 seccions amb data són d'abans del 2019
- **Bigues i Riells del Fai** (08023) · https://seu-e.cat/ca/web/biguesiriells/govern-obert-i-transparencia
  195 documents, 103 amb text, 0 per OCR, **735 pàgines pendents** · planejament-rpuc 103
  portal: cap secció no declara data d'actualització
- **Biosca** (25055) · https://seu-e.cat/ca/web/biosca/govern-obert-i-transparencia
  430 documents, 223 amb text, 63 per OCR · actes-de-ple 125, planejament-rpuc 50, pressupost 16, ordenances-reguladores 13, calendaris-padrons 9
  portal: la data més recent és 2026-12-13, però 5 de 37 seccions amb data són d'abans del 2019
- **Bisbal d'Empordà** (17022) · https://seu-e.cat/ca/web/labisbaldemporda/govern-obert-i-transparencia
  202 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Bisbal de Montsant** (43027) · https://seu-e.cat/ca/web/labisbaldemontsant/govern-obert-i-transparencia
  259 documents, 162 amb text, 14 per OCR · actes-de-ple 48, planejament-rpuc 41, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 2
  portal: la data més recent és 2026-12-13, però 10 de 47 seccions amb data són d'abans del 2019
- **Bisbal del Penedès** (43028) · https://seu-e.cat/ca/web/labisbaldelpenedes/govern-obert-i-transparencia
  218 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Biure** (17234) · https://seu-e.cat/ca/web/biure/govern-obert-i-transparencia
  328 documents, 197 amb text, 2 per OCR · actes-de-ple 59, planejament-rpuc 43, pressupost 27, calendaris-padrons 24, ordenances-reguladores 18
  portal: la data més recent és 2026-12-13, però 1 de 36 seccions amb data són d'abans del 2019
- **Blancafort** (43029) · https://seu-e.cat/ca/web/blancafort/govern-obert-i-transparencia
  130 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Blanes** (17023) · https://seu-e.cat/ca/web/blanes/govern-obert-i-transparencia
  349 documents, 73 amb text, 0 per OCR · planejament-rpuc 73
  portal: cap secció no declara data d'actualització
- **Boadella i les Escaules** (17029) · https://seu-e.cat/ca/web/boadellailesescaules/govern-obert-i-transparencia
  226 documents, 44 amb text, 0 per OCR · planejament-rpuc 43
  portal: la data més recent és 2026-12-13, però 1 de 35 seccions amb data són d'abans del 2019
- **Bolvir** (17024) · https://seu-e.cat/ca/web/bolvir/govern-obert-i-transparencia
  625 documents, 52 amb text, 0 per OCR · planejament-rpuc 52
  portal: cap secció no declara data d'actualització
- **Bonastre** (43030) · https://seu-e.cat/ca/web/bonastre/govern-obert-i-transparencia
  135 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Bòrdes** (25057) · https://seu-e.cat/ca/web/esbordes/govern-obert-i-transparencia
  243 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: la data més recent és 2026-12-13, però 2 de 33 seccions amb data són d'abans del 2019
- **Bordils** (17025) · https://seu-e.cat/ca/web/bordils/govern-obert-i-transparencia
  208 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Borges Blanques** (25058) · https://seu-e.cat/ca/web/lesborgesblanques/govern-obert-i-transparencia
  226 documents, 62 amb text, 0 per OCR · planejament-rpuc 62
  portal: cap secció no declara data d'actualització
- **Borges del Camp** (43031) · https://seu-e.cat/ca/web/lesborgesdelcamp/govern-obert-i-transparencia
  144 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Borrassà** (17026) · https://seu-e.cat/ca/web/borrassa/govern-obert-i-transparencia
  277 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Borredà** (08024) · https://seu-e.cat/ca/web/borreda/govern-obert-i-transparencia
  83 documents, 58 amb text, 0 per OCR, **120 pàgines pendents** · planejament-rpuc 58
  portal: cap secció no declara data d'actualització
- **Bossòst** (25059) · https://seu-e.cat/ca/web/bossost/govern-obert-i-transparencia
  264 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Bot** (43032) · https://seu-e.cat/ca/web/bot/govern-obert-i-transparencia
  127 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Botarell** (43033) · https://seu-e.cat/ca/web/botarell/govern-obert-i-transparencia
  137 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Bovera** (25056) · https://seu-e.cat/ca/web/bovera/govern-obert-i-transparencia
  253 documents, 206 amb text, 6 per OCR · actes-de-ple 118, planejament-rpuc 50, pressupost 18, calendaris-padrons 11, ordenances-reguladores 3
  portal: la data més recent és 2026-12-13, però 8 de 38 seccions amb data són d'abans del 2019
- **Bràfim** (43034) · https://seu-e.cat/ca/web/brafim/govern-obert-i-transparencia
  198 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Breda** (17027) · https://seu-e.cat/ca/web/breda/govern-obert-i-transparencia
  180 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Bruc** (08025) · https://seu-e.cat/ca/web/elbruc/govern-obert-i-transparencia
  206 documents, 61 amb text, 0 per OCR, **644 pàgines pendents** · planejament-rpuc 61
  portal: cap secció no declara data d'actualització
- **Brull** (08026) · https://seu-e.cat/ca/web/elbrull/govern-obert-i-transparencia
  219 documents, 116 amb text, 0 per OCR, **226 pàgines pendents** · planejament-rpuc 57
  portal: la data més recent és 2026-12-13, però 0 de 106 seccions amb data són d'abans del 2019
- **Brunyola i Sant Martí Sapresa** (17028) · https://seu-e.cat/ca/web/brunyola/govern-obert-i-transparencia
  983 documents, 608 amb text, 10 per OCR, **20 pàgines pendents** · actes-de-ple 138, pressupost 128, ordenances-reguladores 103, calendaris-padrons 65, planejament-rpuc 41
  portal: la data més recent és 2026-12-13, però 20 de 91 seccions amb data són d'abans del 2019
- **Cabacés** (43035) · https://seu-e.cat/ca/web/cabaces/govern-obert-i-transparencia
  202 documents, 75 amb text, 3 per OCR · planejament-rpuc 37, pressupost 11, convenis-col-laboracio 5, ordenances-reguladores 4, convocatories-personal 1
  portal: la data més recent és 2026-12-13, però 11 de 48 seccions amb data són d'abans del 2019
- **Cabanabona** (25060) · https://seu-e.cat/ca/web/cabanabona/govern-obert-i-transparencia
  241 documents, 202 amb text, 57 per OCR, **6 pàgines pendents** · actes-de-ple 106, planejament-rpuc 49, pressupost 17, calendaris-padrons 14, ordenances-reguladores 8
  portal: la data més recent és 2026-12-13, però 6 de 43 seccions amb data són d'abans del 2019
- **Cabanelles** (17031) · https://seu-e.cat/ca/web/cabanelles/govern-obert-i-transparencia
  240 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Cabanes** (17030) · https://seu-e.cat/ca/web/cabanes/govern-obert-i-transparencia
  233 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Cabanyes** (08027) · https://seu-e.cat/ca/web/lescabanyes/govern-obert-i-transparencia
  261 documents, 105 amb text, 0 per OCR, **812 pàgines pendents** · planejament-rpuc 105
  portal: cap secció no declara data d'actualització
- **Cabó** (25061) · https://seu-e.cat/ca/web/cabo/govern-obert-i-transparencia
  332 documents, 207 amb text, 19 per OCR · actes-de-ple 92, planejament-rpuc 52, convenis-col-laboracio 22, pressupost 17, calendaris-padrons 11
  portal: la data més recent és 2026-12-13, però 17 de 43 seccions amb data són d'abans del 2019
- **Cabra del Camp** (43036) · https://seu-e.cat/ca/web/cabradelcamp/govern-obert-i-transparencia
  163 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Cabrera d'Anoia** (08028) · https://seu-e.cat/ca/web/cabreradanoia/govern-obert-i-transparencia
  233 documents, 61 amb text, 0 per OCR, **450 pàgines pendents** · planejament-rpuc 61
  portal: cap secció no declara data d'actualització
- **Cabrera de Mar** (08029) · https://seu-e.cat/ca/web/cabrerademar/govern-obert-i-transparencia
  291 documents, 106 amb text, 0 per OCR, **552 pàgines pendents** · planejament-rpuc 106
  portal: cap secció no declara data d'actualització
- **Cabrils** (08030) · https://seu-e.cat/ca/web/cabrils/govern-obert-i-transparencia
  229 documents, 109 amb text, 0 per OCR, **256 pàgines pendents** · planejament-rpuc 109
  portal: cap secció no declara data d'actualització
- **Cadaqués** (17032) · https://seu-e.cat/ca/web/cadaques/govern-obert-i-transparencia
  383 documents, 55 amb text, 0 per OCR · planejament-rpuc 55
  portal: cap secció no declara data d'actualització
- **Calaf** (08031) · https://seu-e.cat/ca/web/calaf/govern-obert-i-transparencia
  154 documents, 68 amb text, 0 per OCR, **520 pàgines pendents** · planejament-rpuc 68
  portal: cap secció no declara data d'actualització
- **Calafell** (43037) · https://seu-e.cat/ca/web/calafell/govern-obert-i-transparencia
  527 documents, 107 amb text, 0 per OCR · planejament-rpuc 107
  portal: cap secció no declara data d'actualització
- **Calders** (08034) · https://seu-e.cat/ca/web/calders/govern-obert-i-transparencia
  296 documents, 49 amb text, 0 per OCR, **875 pàgines pendents** · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Caldes d'Estrac** (08032) · https://seu-e.cat/ca/web/caldetes/govern-obert-i-transparencia
  268 documents, 98 amb text, 0 per OCR, **434 pàgines pendents** · planejament-rpuc 98
  portal: cap secció no declara data d'actualització
- **Caldes de Malavella** (17033) · https://seu-e.cat/ca/web/caldesdemalavella/govern-obert-i-transparencia
  388 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Caldes de Montbui** (08033) · https://seu-e.cat/ca/web/caldesdemontbui/govern-obert-i-transparencia
  192 documents, 93 amb text, 0 per OCR, **1297 pàgines pendents** · planejament-rpuc 93
  portal: cap secció no declara data d'actualització
- **Calella** (08035) · https://seu-e.cat/ca/web/calella/govern-obert-i-transparencia
  287 documents, 103 amb text, 0 per OCR, **506 pàgines pendents** · planejament-rpuc 103
  portal: cap secció no declara data d'actualització
- **Calldetenes** (08037) · https://seu-e.cat/ca/web/calldetenes/govern-obert-i-transparencia
  170 documents, 63 amb text, 0 per OCR, **392 pàgines pendents** · planejament-rpuc 63
  portal: cap secció no declara data d'actualització
- **Callús** (08038) · https://seu-e.cat/ca/web/callus/govern-obert-i-transparencia
  400 documents, 87 amb text, 0 per OCR, **352 pàgines pendents** · planejament-rpuc 87
  portal: cap secció no declara data d'actualització
- **Calonge de Segarra** (08036) · https://seu-e.cat/ca/web/calongedesegarra/govern-obert-i-transparencia
  131 documents, 66 amb text, 0 per OCR, **101 pàgines pendents** · planejament-rpuc 66
  portal: la data més recent és 2026-12-13, però 0 de 100 seccions amb data són d'abans del 2019
- **Calonge i Sant Antoni** (17034) · https://seu-e.cat/ca/web/calonge/govern-obert-i-transparencia
  437 documents, 55 amb text, 0 per OCR · planejament-rpuc 55
  portal: cap secció no declara data d'actualització
- **Camarasa** (25062) · https://seu-e.cat/ca/web/camarasa/govern-obert-i-transparencia
  107 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Camarles** (43903) · https://seu-e.cat/ca/web/camarles/govern-obert-i-transparencia
  248 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Cambrils** (43038) · https://seu-e.cat/ca/web/cambrils/govern-obert-i-transparencia
  451 documents, 87 amb text, 0 per OCR · planejament-rpuc 87
  portal: cap secció no declara data d'actualització
- **Camós** (17035) · https://seu-e.cat/ca/web/camos/govern-obert-i-transparencia
  271 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Campdevànol** (17036) · https://seu-e.cat/ca/web/campdevanol/govern-obert-i-transparencia
  314 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Campelles** (17037) · https://seu-e.cat/ca/web/campelles/govern-obert-i-transparencia
  547 documents, 275 amb text, 12 per OCR · actes-de-ple 105, planejament-rpuc 41, ordenances-reguladores 39, convenis-col-laboracio 27, pressupost 27
  portal: la data més recent és 2026-12-13, però 13 de 52 seccions amb data són d'abans del 2019
- **Campins** (08039) · https://seu-e.cat/ca/web/campins/govern-obert-i-transparencia
  214 documents, 94 amb text, 0 per OCR, **1204 pàgines pendents** · planejament-rpuc 94
  portal: cap secció no declara data d'actualització
- **Campllong** (17038) · https://seu-e.cat/ca/web/campllong/govern-obert-i-transparencia
  179 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Camprodon** (17039) · https://seu-e.cat/ca/web/camprodon/govern-obert-i-transparencia
  184 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Canejan** (25063) · https://seu-e.cat/ca/web/canejan/govern-obert-i-transparencia
  269 documents, 94 amb text, 0 per OCR · planejament-rpuc 41, actes-de-ple 16, pressupost 16, calendaris-padrons 9, ordenances-reguladores 6
  portal: la data més recent és 2026-12-13, però 3 de 34 seccions amb data són d'abans del 2019
- **Canet d'Adri** (17040) · https://seu-e.cat/ca/web/canetdadri/govern-obert-i-transparencia
  182 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Canet de Mar** (08040) · https://seu-e.cat/ca/web/canetdemar/govern-obert-i-transparencia
  264 documents, 108 amb text, 0 per OCR, **238 pàgines pendents** · planejament-rpuc 108
  portal: cap secció no declara data d'actualització
- **Canonja** (43907) · https://seu-e.cat/ca/web/lacanonja/govern-obert-i-transparencia
  338 documents, 82 amb text, 0 per OCR · planejament-rpuc 82
  portal: cap secció no declara data d'actualització
- **Canovelles** (08041) · https://seu-e.cat/ca/web/canovelles/govern-obert-i-transparencia
  210 documents, 99 amb text, 0 per OCR, **538 pàgines pendents** · planejament-rpuc 99
  portal: cap secció no declara data d'actualització
- **Cànoves i Samalús** (08042) · https://seu-e.cat/ca/web/canovesisamalus/govern-obert-i-transparencia
  345 documents, 97 amb text, 0 per OCR, **1521 pàgines pendents** · planejament-rpuc 97
  portal: cap secció no declara data d'actualització
- **Cantallops** (17041) · https://seu-e.cat/ca/web/cantallops/govern-obert-i-transparencia
  408 documents, 265 amb text, 57 per OCR · actes-de-ple 132, planejament-rpuc 43, pressupost 27, calendaris-padrons 22, convenis-col-laboracio 11
  portal: la data més recent és 2026-12-13, però 43 de 72 seccions amb data són d'abans del 2019
- **Canyelles** (08043) · https://seu-e.cat/ca/web/canyelles/govern-obert-i-transparencia
  223 documents, 112 amb text, 0 per OCR, **278 pàgines pendents** · planejament-rpuc 112
  portal: cap secció no declara data d'actualització
- **Capafonts** (43039) · https://seu-e.cat/ca/web/capafonts/govern-obert-i-transparencia
  332 documents, 199 amb text, 2 per OCR · actes-de-ple 97, planejament-rpuc 37, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 4
  portal: la data més recent és 2026-12-13, però 4 de 42 seccions amb data són d'abans del 2019
- **Capçanes** (43040) · https://seu-e.cat/ca/web/capcanes/govern-obert-i-transparencia
  124 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Capellades** (08044) · https://seu-e.cat/ca/web/capellades/govern-obert-i-transparencia
  416 documents, 94 amb text, 0 per OCR, **252 pàgines pendents** · planejament-rpuc 94
  portal: cap secció no declara data d'actualització
- **Capmany** (17042) · https://seu-e.cat/ca/web/capmany/govern-obert-i-transparencia
  206 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Capolat** (08045) · https://seu-e.cat/ca/web/capolat/govern-obert-i-transparencia
  334 documents, 312 amb text, 37 per OCR, **6 pàgines pendents** · actes-de-ple 99, planejament-rpuc 63, convenis-col-laboracio 25, calendaris-padrons 22, pressupost 22
  portal: la data més recent és 2026-12-13, però 0 de 92 seccions amb data són d'abans del 2019
- **Cardedeu** (08046) · https://seu-e.cat/ca/web/cardedeu/govern-obert-i-transparencia
  258 documents, 110 amb text, 0 per OCR, **1741 pàgines pendents** · planejament-rpuc 110
  portal: cap secció no declara data d'actualització
- **Cardona** (08047) · https://seu-e.cat/ca/web/cardona/govern-obert-i-transparencia
  526 documents, 79 amb text, 0 per OCR, **1709 pàgines pendents** · planejament-rpuc 79
  portal: cap secció no declara data d'actualització
- **Carme** (08048) · https://seu-e.cat/ca/web/carme/govern-obert-i-transparencia
  215 documents, 61 amb text, 0 per OCR, **305 pàgines pendents** · planejament-rpuc 61
  portal: cap secció no declara data d'actualització
- **Caseres** (43041) · https://seu-e.cat/ca/web/caseres/govern-obert-i-transparencia
  488 documents, 260 amb text, 17 per OCR, **11 pàgines pendents** · actes-de-ple 154, planejament-rpuc 44, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 6
  portal: la data més recent és 2026-12-13, però 4 de 74 seccions amb data són d'abans del 2019
- **Cassà de la Selva** (17044) · https://seu-e.cat/ca/web/cassadelaselva/govern-obert-i-transparencia
  202 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Casserres** (08049) · https://seu-e.cat/ca/web/casserres/govern-obert-i-transparencia
  264 documents, 58 amb text, 0 per OCR, **498 pàgines pendents** · planejament-rpuc 58
  portal: cap secció no declara data d'actualització
- **Castell d'Aro, Platja d'Aro i s'Agaró** (17048) · https://seu-e.cat/ca/web/castellplatjadaro/govern-obert-i-transparencia
  324 documents, 55 amb text, 0 per OCR · planejament-rpuc 55
  portal: cap secció no declara data d'actualització
- **Castell de l'Areny** (08057) · https://seu-e.cat/ca/web/castelldelareny/govern-obert-i-transparencia
  99 documents, 56 amb text, 0 per OCR, **226 pàgines pendents** · planejament-rpuc 56
  portal: la data més recent és 2026-12-13, però 1 de 90 seccions amb data són d'abans del 2019
- **Castell de Mur** (25904) · https://seu-e.cat/ca/web/castelldemur/govern-obert-i-transparencia
  90 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: la data més recent és 2026-12-13, però 1 de 33 seccions amb data són d'abans del 2019
- **Castellar de la Ribera** (25064) · https://seu-e.cat/ca/web/castellardelaribera/govern-obert-i-transparencia
  92 documents, 54 amb text, 0 per OCR · planejament-rpuc 54
  portal: la data més recent és 2026-12-13, però 2 de 35 seccions amb data són d'abans del 2019
- **Castellar de n'Hug** (08052) · https://seu-e.cat/ca/web/castellardenhug/govern-obert-i-transparencia
  247 documents, 61 amb text, 0 per OCR, **334 pàgines pendents** · planejament-rpuc 61
  portal: la data més recent és 2026-12-13, però 2 de 88 seccions amb data són d'abans del 2019
- **Castellar del Riu** (08050) · https://seu-e.cat/ca/web/castellardelriu/govern-obert-i-transparencia
  254 documents, 216 amb text, 23 per OCR, **326 pàgines pendents** · actes-de-ple 60, planejament-rpuc 54, pressupost 27, convenis-col-laboracio 23, calendaris-padrons 22
  portal: la data més recent és 2026-12-13, però 0 de 84 seccions amb data són d'abans del 2019
- **Castellar del Vallès** (08051) · https://seu-e.cat/ca/web/castellardelvalles/govern-obert-i-transparencia
  361 documents, 133 amb text, 0 per OCR, **789 pàgines pendents** · planejament-rpuc 133
  portal: cap secció no declara data d'actualització
- **Castellbell i el Vilar** (08053) · https://seu-e.cat/ca/web/castellbellielvilar/govern-obert-i-transparencia
  397 documents, 84 amb text, 5 per OCR, **1054 pàgines pendents** · planejament-rpuc 84
  portal: cap secció no declara data d'actualització
- **Castellbisbal** (08054) · https://seu-e.cat/ca/web/castellbisbal/govern-obert-i-transparencia
  519 documents, 107 amb text, 0 per OCR, **711 pàgines pendents** · planejament-rpuc 107
  portal: cap secció no declara data d'actualització
- **Castellcir** (08055) · https://seu-e.cat/ca/web/castellcir/govern-obert-i-transparencia
  151 documents, 76 amb text, 0 per OCR · planejament-rpuc 76
  portal: cap secció no declara data d'actualització
- **Castelldans** (25067) · https://seu-e.cat/ca/web/castelldans/govern-obert-i-transparencia
  122 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Castelldefels** (08056) · https://seu-e.cat/ca/web/castelldefels/govern-obert-i-transparencia
  380 documents, 94 amb text, 4 per OCR, **907 pàgines pendents** · planejament-rpuc 94
  portal: cap secció no declara data d'actualització
- **Castellet i la Gornal** (08058) · https://seu-e.cat/ca/web/castelletilagornal/govern-obert-i-transparencia
  304 documents, 97 amb text, 0 per OCR, **1177 pàgines pendents** · planejament-rpuc 97
  portal: cap secció no declara data d'actualització
- **Castellfollit de la Roca** (17046) · https://seu-e.cat/ca/web/castellfollitdelaroca/govern-obert-i-transparencia
  215 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Castellfollit de Riubregós** (08060) · https://seu-e.cat/ca/web/castellfollitderiubregos/govern-obert-i-transparencia
  163 documents, 155 amb text, 5 per OCR, **153 pàgines pendents** · planejament-rpuc 62, pressupost 25, calendaris-padrons 22, actes-de-ple 17, ordenances-reguladores 11
  portal: la data més recent és 2026-12-13, però 0 de 99 seccions amb data són d'abans del 2019
- **Castellfollit del Boix** (08059) · https://seu-e.cat/ca/web/castellfollitdelboix/govern-obert-i-transparencia
  233 documents, 56 amb text, 0 per OCR, **274 pàgines pendents** · planejament-rpuc 56
  portal: cap secció no declara data d'actualització
- **Castellgalí** (08061) · https://seu-e.cat/ca/web/castellgali/govern-obert-i-transparencia
  329 documents, 62 amb text, 0 per OCR, **798 pàgines pendents** · planejament-rpuc 62
  portal: cap secció no declara data d'actualització
- **Castellnou de Bages** (08062) · https://seu-e.cat/ca/web/castellnoudebages/govern-obert-i-transparencia
  246 documents, 62 amb text, 0 per OCR, **865 pàgines pendents** · planejament-rpuc 62
  portal: cap secció no declara data d'actualització
- **Castellnou de Seana** (25068) · https://seu-e.cat/ca/web/castellnoudeseana/govern-obert-i-transparencia
  112 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Castelló d'Empúries** (17047) · https://seu-e.cat/ca/web/castellodempuries/govern-obert-i-transparencia
  330 documents, 55 amb text, 0 per OCR · planejament-rpuc 55
  portal: cap secció no declara data d'actualització
- **Castelló de Farfanya** (25069) · https://seu-e.cat/ca/web/castellodefarfanya/govern-obert-i-transparencia
  72 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Castellolí** (08063) · https://seu-e.cat/ca/web/castelloli/govern-obert-i-transparencia
  290 documents, 60 amb text, 0 per OCR, **696 pàgines pendents** · planejament-rpuc 60
  portal: cap secció no declara data d'actualització
- **Castellserà** (25070) · https://seu-e.cat/ca/web/castellsera/govern-obert-i-transparencia
  103 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Castellterçol** (08064) · https://seu-e.cat/ca/web/castelltercol/govern-obert-i-transparencia
  176 documents, 69 amb text, 0 per OCR, **373 pàgines pendents** · planejament-rpuc 69
  portal: cap secció no declara data d'actualització
- **Castellvell del Camp** (43042) · https://seu-e.cat/ca/web/castellvelldelcamp/govern-obert-i-transparencia
  189 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Castellví de la Marca** (08065) · https://seu-e.cat/ca/web/castellvidelamarca/govern-obert-i-transparencia
  253 documents, 101 amb text, 0 per OCR, **680 pàgines pendents** · planejament-rpuc 101
  portal: cap secció no declara data d'actualització
- **Castellví de Rosanes** (08066) · https://seu-e.cat/ca/web/castellviderosanes/govern-obert-i-transparencia
  419 documents, 104 amb text, 0 per OCR, **677 pàgines pendents** · planejament-rpuc 104
  portal: cap secció no declara data d'actualització
- **Catllar** (43043) · https://seu-e.cat/ca/web/elcatllar/govern-obert-i-transparencia
  232 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Cava** (25071) · https://seu-e.cat/ca/web/cava/govern-obert-i-transparencia
  203 documents, 140 amb text, 13 per OCR, **4 pàgines pendents** · actes-de-ple 44, planejament-rpuc 40, convenis-col-laboracio 23, pressupost 17, calendaris-padrons 9
  portal: la data més recent és 2026-12-13, però 7 de 34 seccions amb data són d'abans del 2019
- **Cellera de Ter** (17189) · https://seu-e.cat/ca/web/lacelleradeter/govern-obert-i-transparencia
  199 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Celrà** (17049) · https://seu-e.cat/ca/web/celra/govern-obert-i-transparencia
  133 documents, 31 amb text, 0 per OCR · planejament-rpuc 31
  portal: cap secció no declara data d'actualització
- **Centelles** (08067) · https://seu-e.cat/ca/web/centelles/govern-obert-i-transparencia
  926 documents, 894 amb text, 72 per OCR, **712 pàgines pendents** · ordenances-reguladores 203, planejament-rpuc 154, actes-de-ple 116, convocatories-personal 60, convocatories-subvencions 49
  portal: la data més recent és 2026-12-13, però 28 de 69 seccions amb data són d'abans del 2019
- **Cercs** (08268) · https://seu-e.cat/ca/web/cercs/govern-obert-i-transparencia
  338 documents, 60 amb text, 0 per OCR · planejament-rpuc 60
  portal: cap secció no declara data d'actualització
- **Cerdanyola del Vallès** (08266) · https://seu-e.cat/ca/web/cerdanyoladelvalles/govern-obert-i-transparencia
  439 documents, 126 amb text, 0 per OCR · planejament-rpuc 126
  portal: cap secció no declara data d'actualització
- **Cervelló** (08068) · https://seu-e.cat/ca/web/cervello/govern-obert-i-transparencia
  338 documents, 89 amb text, 0 per OCR, **654 pàgines pendents** · planejament-rpuc 89
  portal: cap secció no declara data d'actualització
- **Cervera** (25072) · https://seu-e.cat/ca/web/cervera/govern-obert-i-transparencia
  376 documents, 63 amb text, 0 per OCR · planejament-rpuc 63
  portal: cap secció no declara data d'actualització
- **Cervià de les Garrigues** (25073) · https://seu-e.cat/ca/web/cerviadelesgarrigues/govern-obert-i-transparencia
  81 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Cervià de Ter** (17050) · https://seu-e.cat/ca/web/cerviadeter/govern-obert-i-transparencia
  91 documents, 33 amb text, 0 per OCR · planejament-rpuc 33
  portal: cap secció no declara data d'actualització
- **Cistella** (17051) · https://seu-e.cat/ca/web/cistella/govern-obert-i-transparencia
  405 documents, 252 amb text, 1 per OCR · actes-de-ple 169, planejament-rpuc 43, ordenances-reguladores 21, calendaris-padrons 19
  portal: cap secció no declara data d'actualització
- **Ciutadilla** (25074) · https://seu-e.cat/ca/web/ciutadilla/govern-obert-i-transparencia
  292 documents, 229 amb text, 8 per OCR · actes-de-ple 133, planejament-rpuc 50, pressupost 15, calendaris-padrons 12, convenis-col-laboracio 6
  portal: la data més recent és 2026-12-13, però 9 de 45 seccions amb data són d'abans del 2019
- **Clariana de Cardener** (25075) · https://seu-e.cat/ca/web/clarianadecardener/govern-obert-i-transparencia
  184 documents, 54 amb text, 0 per OCR · planejament-rpuc 54
  portal: la data més recent és 2026-12-13, però 1 de 34 seccions amb data són d'abans del 2019
- **Cogul** (25076) · https://seu-e.cat/ca/web/elcogul/govern-obert-i-transparencia
  275 documents, 202 amb text, 1 per OCR · actes-de-ple 107, planejament-rpuc 49, pressupost 17, calendaris-padrons 14, ordenances-reguladores 12
  portal: la data més recent és 2026-12-13, però 10 de 41 seccions amb data són d'abans del 2019
- **Colera** (17054) · https://seu-e.cat/ca/web/colera/govern-obert-i-transparencia
  306 documents, 55 amb text, 0 per OCR · planejament-rpuc 55
  portal: cap secció no declara data d'actualització
- **Coll de Nargó** (25077) · https://seu-e.cat/ca/web/colldenargo/govern-obert-i-transparencia
  129 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Collbató** (08069) · https://seu-e.cat/ca/web/collbato/govern-obert-i-transparencia
  350 documents, 96 amb text, 0 per OCR, **973 pàgines pendents** · planejament-rpuc 96
  portal: cap secció no declara data d'actualització
- **Colldejou** (43045) · https://seu-e.cat/ca/web/colldejou/govern-obert-i-transparencia
  378 documents, 238 amb text, 3 per OCR · actes-de-ple 153, planejament-rpuc 37, pressupost 11, convenis-col-laboracio 9, calendaris-padrons 6
  portal: la data més recent és 2026-12-13, però 5 de 46 seccions amb data són d'abans del 2019
- **Collsuspina** (08070) · https://seu-e.cat/ca/web/collsuspina/govern-obert-i-transparencia
  114 documents, 36 amb text, 0 per OCR, **1063 pàgines pendents** · planejament-rpuc 36
  portal: cap secció no declara data d'actualització
- **Colomers** (17055) · https://seu-e.cat/ca/web/colomers/govern-obert-i-transparencia
  543 documents, 439 amb text, 27 per OCR · actes-de-ple 130, planejament-rpuc 43, pressupost 25, calendaris-padrons 16, ordenances-reguladores 11
  portal: la data més recent és 2026-12-13, però 3 de 68 seccions amb data són d'abans del 2019
- **Coma i la Pedra** (25163) · https://seu-e.cat/ca/web/lacomailapedra/govern-obert-i-transparencia
  919 documents, 744 amb text, 13 per OCR · actes-de-ple 188, calendaris-padrons 188, pressupost 152, ordenances-reguladores 59, planejament-rpuc 54
  portal: la data més recent és 2026-12-13, però 11 de 55 seccions amb data són d'abans del 2019
- **Conca de Dalt** (25161) · https://seu-e.cat/ca/web/concadedalt/govern-obert-i-transparencia
  200 documents, 52 amb text, 0 per OCR · planejament-rpuc 52
  portal: cap secció no declara data d'actualització
- **Conesa** (43046) · https://seu-e.cat/ca/web/conesa/govern-obert-i-transparencia
  421 documents, 208 amb text, 10 per OCR, **6 pàgines pendents** · actes-de-ple 108, planejament-rpuc 37, pressupost 11, calendaris-padrons 6, ordenances-reguladores 6
  portal: la data més recent és 2026-12-13, però 6 de 60 seccions amb data són d'abans del 2019
- **Constantí** (43047) · https://seu-e.cat/ca/web/constanti/govern-obert-i-transparencia
  328 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Copons** (08071) · https://seu-e.cat/ca/web/copons/govern-obert-i-transparencia
  675 documents, 388 amb text, 45 per OCR, **531 pàgines pendents** · actes-de-ple 192, planejament-rpuc 77, ordenances-reguladores 27, pressupost 27, calendaris-padrons 23
  portal: cap secció no declara data d'actualització
- **Corbera d'Ebre** (43048) · https://seu-e.cat/ca/web/corberadebre/govern-obert-i-transparencia
  130 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Corbera de Llobregat** (08072) · https://seu-e.cat/ca/web/corberadellobregat/govern-obert-i-transparencia
  296 documents, 70 amb text, 0 per OCR, **1534 pàgines pendents** · planejament-rpuc 70
  portal: cap secció no declara data d'actualització
- **Corbins** (25078) · https://seu-e.cat/ca/web/corbins/govern-obert-i-transparencia
  159 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Corçà** (17057) · https://seu-e.cat/ca/web/corca/govern-obert-i-transparencia
  205 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Cornellà de Llobregat** (08073) · https://seu-e.cat/ca/web/cornella/govern-obert-i-transparencia
  1294 documents, 380 amb text, 4 per OCR, **1111 pàgines pendents** · planejament-rpuc 190
  portal: cap secció no declara data d'actualització
- **Cornellà del Terri** (17056) · https://seu-e.cat/ca/web/cornelladelterri/govern-obert-i-transparencia
  282 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Cornudella de Montsant** (43049) · https://seu-e.cat/ca/web/cornudellademontsant/govern-obert-i-transparencia
  143 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Creixell** (43050) · https://seu-e.cat/ca/web/creixell/govern-obert-i-transparencia
  274 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Crespià** (17058) · https://seu-e.cat/ca/web/crespia/govern-obert-i-transparencia
  366 documents, 167 amb text, 10 per OCR · ordenances-reguladores 50, planejament-rpuc 41, convenis-col-laboracio 29, pressupost 23, calendaris-padrons 19
  portal: la data més recent és 2026-12-13, però 5 de 35 seccions amb data són d'abans del 2019
- **Cruïlles, Monells i Sant Sadurní de l'Heura** (17901) · https://seu-e.cat/ca/web/cruillesmonellsisantsadurnidelheura/govern-obert-i-transparencia
  216 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Cubelles** (08074) · https://seu-e.cat/ca/web/cubelles/govern-obert-i-transparencia
  274 documents, 95 amb text, 0 per OCR, **443 pàgines pendents** · planejament-rpuc 95
  portal: cap secció no declara data d'actualització
- **Cubells** (25079) · https://seu-e.cat/ca/web/cubells/govern-obert-i-transparencia
  258 documents, 191 amb text, 21 per OCR · actes-de-ple 101, planejament-rpuc 49, pressupost 15, calendaris-padrons 13, ordenances-reguladores 6
  portal: la data més recent és 2026-12-13, però 7 de 37 seccions amb data són d'abans del 2019
- **Cunit** (43051) · https://seu-e.cat/ca/web/cunit/govern-obert-i-transparencia
  279 documents, 61 amb text, 0 per OCR · planejament-rpuc 61
  portal: cap secció no declara data d'actualització
- **Darnius** (17060) · https://seu-e.cat/ca/web/darnius/govern-obert-i-transparencia
  206 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Das** (17061) · https://seu-e.cat/ca/web/das/govern-obert-i-transparencia
  864 documents, 306 amb text, 0 per OCR · actes-de-ple 143, planejament-rpuc 54, pressupost 27, calendaris-padrons 24, ordenances-reguladores 16
  portal: la data més recent és 2026-12-13, però 1 de 34 seccions amb data són d'abans del 2019
- **Deltebre** (43901) · https://seu-e.cat/ca/web/deltebre/govern-obert-i-transparencia
  266 documents, 44 amb text, 0 per OCR · planejament-rpuc 44
  portal: cap secció no declara data d'actualització
- **Dosrius** (08075) · https://seu-e.cat/ca/web/dosrius/govern-obert-i-transparencia
  277 documents, 91 amb text, 0 per OCR, **625 pàgines pendents** · planejament-rpuc 91
  portal: cap secció no declara data d'actualització
- **Duesaigües** (43053) · https://seu-e.cat/ca/web/duesaigues/govern-obert-i-transparencia
  301 documents, 205 amb text, 15 per OCR · actes-de-ple 128, planejament-rpuc 37, calendaris-padrons 6
  portal: la data més recent és 2026-12-13, però 1 de 85 seccions amb data són d'abans del 2019
- **Escala** (17062) · https://seu-e.cat/ca/web/escala/govern-obert-i-transparencia
  312 documents, 55 amb text, 0 per OCR · planejament-rpuc 55
  portal: cap secció no declara data d'actualització
- **Esparreguera** (08076) · https://seu-e.cat/ca/web/esparreguera/govern-obert-i-transparencia
  453 documents, 111 amb text, 0 per OCR, **371 pàgines pendents** · planejament-rpuc 111
  portal: cap secció no declara data d'actualització
- **Espinelves** (17063) · https://seu-e.cat/ca/web/espinelves/govern-obert-i-transparencia
  330 documents, 275 amb text, 8 per OCR · actes-de-ple 116, planejament-rpuc 57, pressupost 26, ordenances-reguladores 21, calendaris-padrons 17
  portal: la data més recent és 2026-12-13, però 3 de 40 seccions amb data són d'abans del 2019
- **Espluga Calba** (25081) · https://seu-e.cat/ca/web/esplugacalba/govern-obert-i-transparencia
  96 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: la data més recent és 2026-12-13, però 11 de 41 seccions amb data són d'abans del 2019
- **Espluga de Francolí** (43054) · https://seu-e.cat/ca/web/esplugadefrancoli/govern-obert-i-transparencia
  281 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Esplugues de Llobregat** (08077) · https://seu-e.cat/ca/web/espluguesdellobregat/govern-obert-i-transparencia
  725 documents, 195 amb text, 0 per OCR, **960 pàgines pendents** · planejament-rpuc 195
  portal: cap secció no declara data d'actualització
- **Espolla** (17064) · https://seu-e.cat/ca/web/espolla/govern-obert-i-transparencia
  179 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Esponellà** (17065) · https://seu-e.cat/ca/web/esponella/govern-obert-i-transparencia
  255 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Espot** (25082) · https://seu-e.cat/ca/web/espot/govern-obert-i-transparencia
  238 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Espunyola** (08078) · https://seu-e.cat/ca/web/espunyola/govern-obert-i-transparencia
  279 documents, 256 amb text, 16 per OCR, **59 pàgines pendents** · actes-de-ple 84, planejament-rpuc 67, convenis-col-laboracio 29, pressupost 27, calendaris-padrons 22
  portal: la data més recent és 2026-12-13, però 1 de 85 seccions amb data són d'abans del 2019
- **Esquirol** (08254) · https://seu-e.cat/ca/web/esquirol/govern-obert-i-transparencia
  170 documents, 54 amb text, 0 per OCR · planejament-rpuc 54
  portal: cap secció no declara data d'actualització
- **Estamariu** (25088) · https://seu-e.cat/ca/web/estamariu/govern-obert-i-transparencia
  175 documents, 122 amb text, 15 per OCR · planejament-rpuc 44, convenis-col-laboracio 23, actes-de-ple 22, pressupost 17, calendaris-padrons 11
  portal: la data més recent és 2026-12-13, però 7 de 35 seccions amb data són d'abans del 2019
- **Estany** (08079) · https://seu-e.cat/ca/web/estany/govern-obert-i-transparencia
  112 documents, 31 amb text, 0 per OCR, **447 pàgines pendents** · planejament-rpuc 31
  portal: cap secció no declara data d'actualització
- **Estaràs** (25085) · https://seu-e.cat/ca/web/estaras/govern-obert-i-transparencia
  336 documents, 256 amb text, 53 per OCR · actes-de-ple 116, planejament-rpuc 49, ordenances-reguladores 21, pressupost 17, calendaris-padrons 9
  portal: la data més recent és 2026-12-13, però 8 de 40 seccions amb data són d'abans del 2019
- **Esterri d'Àneu** (25086) · https://seu-e.cat/ca/web/esterrianeu/govern-obert-i-transparencia
  136 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Esterri de Cardós** (25087) · https://seu-e.cat/ca/web/esterridecardos/govern-obert-i-transparencia
  238 documents, 168 amb text, 0 per OCR · actes-de-ple 84, planejament-rpuc 44, pressupost 17, calendaris-padrons 9, ordenances-reguladores 4
  portal: la data més recent és 2026-12-13, però 1 de 34 seccions amb data són d'abans del 2019
- **Falset** (43055) · https://seu-e.cat/ca/web/falset/govern-obert-i-transparencia
  252 documents, 81 amb text, 0 per OCR · planejament-rpuc 81
  portal: cap secció no declara data d'actualització
- **Far d'Empordà** (17005) · https://seu-e.cat/ca/web/elfardemporda/govern-obert-i-transparencia
  847 documents, 359 amb text, 35 per OCR, **10 pàgines pendents** · actes-de-ple 160, pressupost 64, planejament-rpuc 46, calendaris-padrons 33, ordenances-reguladores 20
  portal: la data més recent és 2026-12-13, però 7 de 42 seccions amb data són d'abans del 2019
- **Farrera** (25089) · https://seu-e.cat/ca/web/farrera/govern-obert-i-transparencia
  286 documents, 203 amb text, 1 per OCR · actes-de-ple 106, planejament-rpuc 44, pressupost 16, calendaris-padrons 15, ordenances-reguladores 5
  portal: la data més recent és 2026-12-13, però 1 de 33 seccions amb data són d'abans del 2019
- **Fatarella** (43056) · https://seu-e.cat/ca/web/lafatarella/govern-obert-i-transparencia
  238 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Febró** (43057) · https://seu-e.cat/ca/web/lafebro/govern-obert-i-transparencia
  206 documents, 95 amb text, 0 per OCR, **1 pàgines pendents** · planejament-rpuc 41, actes-de-ple 28, pressupost 9, calendaris-padrons 6, ordenances-reguladores 2
  portal: la data més recent és 2026-12-13, però 2 de 51 seccions amb data són d'abans del 2019
- **Figaró-Montmany** (08134) · https://seu-e.cat/ca/web/figaro-montmany/govern-obert-i-transparencia
  238 documents, 93 amb text, 0 per OCR, **740 pàgines pendents** · planejament-rpuc 93
  portal: cap secció no declara data d'actualització
- **Fígols** (08080) · https://seu-e.cat/ca/web/figols/govern-obert-i-transparencia
  435 documents, 255 amb text, 17 per OCR, **560 pàgines pendents** · actes-de-ple 71, planejament-rpuc 60, convenis-col-laboracio 28, pressupost 25, calendaris-padrons 22
  portal: la data més recent és 2026-12-13, però 1 de 84 seccions amb data són d'abans del 2019
- **Fígols i Alinyà** (25908) · https://seu-e.cat/ca/web/figolsialinya/govern-obert-i-transparencia
  375 documents, 233 amb text, 13 per OCR · actes-de-ple 129, planejament-rpuc 52, convenis-col-laboracio 20, pressupost 16, calendaris-padrons 10
  portal: la data més recent és 2026-12-13, però 6 de 28 seccions amb data són d'abans del 2019
- **Figuera** (43058) · https://seu-e.cat/ca/web/lafiguera/govern-obert-i-transparencia
  186 documents, 87 amb text, 1 per OCR · planejament-rpuc 37
  portal: la data més recent és 2026-12-13, però 1 de 63 seccions amb data són d'abans del 2019
- **Figueres** (17066) · https://seu-e.cat/ca/web/figueres/govern-obert-i-transparencia
  519 documents, 42 amb text, 0 per OCR · planejament-rpuc 42
  portal: cap secció no declara data d'actualització
- **Figuerola del Camp** (43059) · https://seu-e.cat/ca/web/figueroladelcamp/govern-obert-i-transparencia
  151 documents, 58 amb text, 3 per OCR · planejament-rpuc 37
  portal: la data més recent és 2026-12-13, però 13 de 47 seccions amb data són d'abans del 2019
- **Flaçà** (17067) · https://seu-e.cat/ca/web/flaca/govern-obert-i-transparencia
  93 documents, 33 amb text, 0 per OCR · planejament-rpuc 33
  portal: cap secció no declara data d'actualització
- **Flix** (43060) · https://seu-e.cat/ca/web/flix/govern-obert-i-transparencia
  211 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Floresta** (25092) · https://seu-e.cat/ca/web/lafloresta/govern-obert-i-transparencia
  82 documents, 52 amb text, 0 per OCR · planejament-rpuc 49
  portal: la data més recent és 2026-12-13, però 11 de 45 seccions amb data són d'abans del 2019
- **Fogars de la Selva** (08082) · https://seu-e.cat/ca/web/fogarsdelaselva/govern-obert-i-transparencia
  315 documents, 48 amb text, 0 per OCR, **1202 pàgines pendents** · planejament-rpuc 48
  portal: cap secció no declara data d'actualització
- **Fogars de Montclús** (08081) · https://seu-e.cat/ca/web/fogarsdemontclus/govern-obert-i-transparencia
  208 documents, 91 amb text, 0 per OCR, **380 pàgines pendents** · planejament-rpuc 91
  portal: cap secció no declara data d'actualització
- **Foixà** (17068) · https://seu-e.cat/ca/web/foixa/govern-obert-i-transparencia
  420 documents, 244 amb text, 0 per OCR · actes-de-ple 129, planejament-rpuc 43, pressupost 25, calendaris-padrons 21, ordenances-reguladores 10
  portal: la data més recent és 2026-12-13, però 1 de 45 seccions amb data són d'abans del 2019
- **Folgueroles** (08083) · https://seu-e.cat/ca/web/folgueroles/govern-obert-i-transparencia
  156 documents, 65 amb text, 0 per OCR, **399 pàgines pendents** · planejament-rpuc 65
  portal: cap secció no declara data d'actualització
- **Fondarella** (25093) · https://seu-e.cat/ca/web/fondarella/govern-obert-i-transparencia
  135 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Fonollosa** (08084) · https://seu-e.cat/ca/web/fonollosa/govern-obert-i-transparencia
  186 documents, 63 amb text, 0 per OCR, **621 pàgines pendents** · planejament-rpuc 63
  portal: cap secció no declara data d'actualització
- **Font-rubí** (08085) · https://seu-e.cat/ca/web/font-rubi/govern-obert-i-transparencia
  250 documents, 100 amb text, 0 per OCR, **561 pàgines pendents** · planejament-rpuc 100
  portal: cap secció no declara data d'actualització
- **Fontanals de Cerdanya** (17069) · https://seu-e.cat/ca/web/fontanalsdecerdanya/govern-obert-i-transparencia
  636 documents, 53 amb text, 0 per OCR · planejament-rpuc 53
  portal: cap secció no declara data d'actualització
- **Fontanilles** (17070) · https://seu-e.cat/ca/web/fontanilles/govern-obert-i-transparencia
  239 documents, 102 amb text, 2 per OCR · planejament-rpuc 43, pressupost 27, calendaris-padrons 16, convenis-col-laboracio 10, ordenances-reguladores 4
  portal: la data més recent és 2026-12-13, però 0 de 35 seccions amb data són d'abans del 2019
- **Fontcoberta** (17071) · https://seu-e.cat/ca/web/fontcoberta/govern-obert-i-transparencia
  254 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Foradada** (25094) · https://seu-e.cat/ca/web/foradada/govern-obert-i-transparencia
  454 documents, 386 amb text, 98 per OCR, **5 pàgines pendents** · actes-de-ple 165, planejament-rpuc 49, pressupost 17, calendaris-padrons 14, ordenances-reguladores 14
  portal: la data més recent és 2026-12-13, però 43 de 92 seccions amb data són d'abans del 2019
- **Forallac** (17902) · https://seu-e.cat/ca/web/forallac/govern-obert-i-transparencia
  275 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Forès** (43061) · https://seu-e.cat/ca/web/fores/govern-obert-i-transparencia
  450 documents, 253 amb text, 8 per OCR · actes-de-ple 111, planejament-rpuc 43, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 4
  portal: la data més recent és 2026-12-13, però 16 de 41 seccions amb data són d'abans del 2019
- **Fornells de la Selva** (17073) · https://seu-e.cat/ca/web/fornellsdelaselva/govern-obert-i-transparencia
  241 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Fortià** (17074) · https://seu-e.cat/ca/web/fortia/govern-obert-i-transparencia
  215 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Franqueses del Vallès** (08086) · https://seu-e.cat/ca/web/lesfranquesesdelvalles/govern-obert-i-transparencia
  184 documents, 90 amb text, 0 per OCR, **671 pàgines pendents** · planejament-rpuc 90
  portal: cap secció no declara data d'actualització
- **Freginals** (43062) · https://seu-e.cat/ca/web/freginals/govern-obert-i-transparencia
  300 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Fuliola** (25096) · https://seu-e.cat/ca/web/lafuliola/govern-obert-i-transparencia
  78 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Fulleda** (25097) · https://seu-e.cat/ca/web/fulleda/govern-obert-i-transparencia
  275 documents, 190 amb text, 30 per OCR · actes-de-ple 97, planejament-rpuc 49, pressupost 18, calendaris-padrons 15, ordenances-reguladores 7
  portal: la data més recent és 2026-12-13, però 9 de 39 seccions amb data són d'abans del 2019
- **Gaià** (08090) · https://seu-e.cat/ca/web/gaia/govern-obert-i-transparencia
  644 documents, 370 amb text, 25 per OCR, **374 pàgines pendents** · actes-de-ple 169, planejament-rpuc 61, convenis-col-laboracio 34, pressupost 26, calendaris-padrons 22
  portal: la data més recent és 2026-12-13, però 0 de 94 seccions amb data són d'abans del 2019
- **Galera** (43063) · https://seu-e.cat/ca/web/lagalera/govern-obert-i-transparencia
  152 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Gallifa** (08087) · https://seu-e.cat/ca/web/gallifa/govern-obert-i-transparencia
  372 documents, 293 amb text, 5 per OCR, **264 pàgines pendents** · planejament-rpuc 98, actes-de-ple 90, pressupost 26, convenis-col-laboracio 24, calendaris-padrons 23
  portal: la data més recent és 2026-12-13, però 0 de 69 seccions amb data són d'abans del 2019
- **Gandesa** (43064) · https://seu-e.cat/ca/web/gandesa/govern-obert-i-transparencia
  169 documents, 38 amb text, 0 per OCR · planejament-rpuc 38
  portal: cap secció no declara data d'actualització
- **Garcia** (43065) · https://seu-e.cat/ca/web/garcia/govern-obert-i-transparencia
  137 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Garidells** (43066) · https://seu-e.cat/ca/web/garidells/govern-obert-i-transparencia
  423 documents, 234 amb text, 12 per OCR · actes-de-ple 137, planejament-rpuc 37, convenis-col-laboracio 13, pressupost 11, calendaris-padrons 6
  portal: la data més recent és 2026-12-13, però 1 de 44 seccions amb data són d'abans del 2019
- **Garriga** (08088) · https://seu-e.cat/ca/web/lagarriga/govern-obert-i-transparencia
  192 documents, 92 amb text, 0 per OCR, **436 pàgines pendents** · planejament-rpuc 92
  portal: cap secció no declara data d'actualització
- **Garrigàs** (17075) · https://seu-e.cat/ca/web/garrigas/govern-obert-i-transparencia
  188 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Garrigoles** (17076) · https://seu-e.cat/ca/web/garrigoles/govern-obert-i-transparencia
  313 documents, 188 amb text, 0 per OCR · actes-de-ple 58, planejament-rpuc 43, pressupost 26, ordenances-reguladores 17, calendaris-padrons 15
  portal: la data més recent és 2026-12-13, però 1 de 35 seccions amb data són d'abans del 2019
- **Garriguella** (17077) · https://seu-e.cat/ca/web/garriguella/govern-obert-i-transparencia
  333 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Gavà** (08089) · https://seu-e.cat/ca/web/gava/govern-obert-i-transparencia
  332 documents, 91 amb text, 0 per OCR, **455 pàgines pendents** · planejament-rpuc 91
  portal: cap secció no declara data d'actualització
- **Gavet de la Conca** (25098) · https://seu-e.cat/ca/web/gavetdelaconca/govern-obert-i-transparencia
  300 documents, 231 amb text, 21 per OCR · actes-de-ple 135, planejament-rpuc 44, pressupost 18, calendaris-padrons 11, convenis-col-laboracio 8
  portal: la data més recent és 2026-12-13, però 1 de 39 seccions amb data són d'abans del 2019
- **Gelida** (08091) · https://seu-e.cat/ca/web/gelida/govern-obert-i-transparencia
  462 documents, 116 amb text, 0 per OCR, **1010 pàgines pendents** · planejament-rpuc 116
  portal: cap secció no declara data d'actualització
- **Ger** (17078) · https://seu-e.cat/ca/web/ger/govern-obert-i-transparencia
  624 documents, 53 amb text, 0 per OCR · planejament-rpuc 53
  portal: cap secció no declara data d'actualització
- **Gimenells i el Pla de la Font** (25912) · https://seu-e.cat/ca/web/gimenellsielpladelafont/govern-obert-i-transparencia
  116 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Ginestar** (43067) · https://seu-e.cat/ca/web/ginestar/govern-obert-i-transparencia
  132 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Girona** (17079) · https://seu-e.cat/ca/web/girona/govern-obert-i-transparencia
  341 documents, 85 amb text, 0 per OCR · planejament-rpuc 85
  portal: cap secció no declara data d'actualització
- **Gironella** (08092) · https://seu-e.cat/ca/web/gironella/govern-obert-i-transparencia
  265 documents, 58 amb text, 0 per OCR, **614 pàgines pendents** · planejament-rpuc 58
  portal: cap secció no declara data d'actualització
- **Gisclareny** (08093) · https://seu-e.cat/ca/web/gisclareny/govern-obert-i-transparencia
  294 documents, 252 amb text, 12 per OCR, **395 pàgines pendents** · actes-de-ple 100, planejament-rpuc 55, convenis-col-laboracio 25, pressupost 25, calendaris-padrons 22
  portal: cap secció no declara data d'actualització
- **Godall** (43068) · https://seu-e.cat/ca/web/godall/govern-obert-i-transparencia
  146 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Golmés** (25099) · https://seu-e.cat/ca/web/golmes/govern-obert-i-transparencia
  251 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Gombrèn** (17080) · https://seu-e.cat/ca/web/gombren/govern-obert-i-transparencia
  406 documents, 287 amb text, 40 per OCR · actes-de-ple 119, convenis-col-laboracio 44, planejament-rpuc 41, pressupost 27, ordenances-reguladores 21
  portal: la data més recent és 2026-12-13, però 1 de 35 seccions amb data són d'abans del 2019
- **Gósol** (25100) · https://seu-e.cat/ca/web/gosol/govern-obert-i-transparencia
  322 documents, 246 amb text, 12 per OCR · actes-de-ple 132, planejament-rpuc 54, pressupost 17, convenis-col-laboracio 16, calendaris-padrons 15
  portal: la data més recent és 2026-12-13, però 1 de 89 seccions amb data són d'abans del 2019
- **Granada** (08094) · https://seu-e.cat/ca/web/lagranada/govern-obert-i-transparencia
  256 documents, 105 amb text, 0 per OCR, **53 pàgines pendents** · planejament-rpuc 105
  portal: cap secció no declara data d'actualització
- **Granadella** (25101) · https://seu-e.cat/ca/web/lagranadella/govern-obert-i-transparencia
  134 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Granera** (08095) · https://seu-e.cat/ca/web/granera/govern-obert-i-transparencia
  405 documents, 308 amb text, 11 per OCR, **88 pàgines pendents** · actes-de-ple 124, planejament-rpuc 76, pressupost 27, calendaris-padrons 22, convenis-col-laboracio 18
  portal: la data més recent és 2026-12-13, però 0 de 97 seccions amb data són d'abans del 2019
- **Granja d'Escarp** (25102) · https://seu-e.cat/ca/web/lagranjadescarp/govern-obert-i-transparencia
  67 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Granollers** (08096) · https://seu-e.cat/ca/web/granollers/govern-obert-i-transparencia
  340 documents, 127 amb text, 0 per OCR, **1094 pàgines pendents** · planejament-rpuc 127
  portal: cap secció no declara data d'actualització
- **Granyanella** (25103) · https://seu-e.cat/ca/web/granyanella/govern-obert-i-transparencia
  240 documents, 131 amb text, 5 per OCR · planejament-rpuc 49, actes-de-ple 48, pressupost 16, calendaris-padrons 9, ordenances-reguladores 3
  portal: la data més recent és 2026-12-13, però 8 de 39 seccions amb data són d'abans del 2019
- **Granyena de les Garrigues** (25105) · https://seu-e.cat/ca/web/granyenadelesgarrigues/govern-obert-i-transparencia
  77 documents, 62 amb text, 12 per OCR · planejament-rpuc 50
  portal: la data més recent és 2026-12-13, però 8 de 38 seccions amb data són d'abans del 2019
- **Granyena de Segarra** (25104) · https://seu-e.cat/ca/web/granyenadesegarra/govern-obert-i-transparencia
  283 documents, 81 amb text, 0 per OCR · planejament-rpuc 50, pressupost 16, calendaris-padrons 9, ordenances-reguladores 3, actes-de-ple 2
  portal: la data més recent és 2026-12-13, però 7 de 38 seccions amb data són d'abans del 2019
- **Gratallops** (43069) · https://seu-e.cat/ca/web/gratallops/govern-obert-i-transparencia
  284 documents, 160 amb text, 8 per OCR · actes-de-ple 89, planejament-rpuc 37, pressupost 12, calendaris-padrons 6, convenis-col-laboracio 5
  portal: la data més recent és 2026-12-13, però 5 de 51 seccions amb data són d'abans del 2019
- **Gualba** (08097) · https://seu-e.cat/ca/web/gualba/govern-obert-i-transparencia
  178 documents, 90 amb text, 0 per OCR, **620 pàgines pendents** · planejament-rpuc 90
  portal: cap secció no declara data d'actualització
- **Gualta** (17081) · https://seu-e.cat/ca/web/gualta/govern-obert-i-transparencia
  234 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Guardiola de Berguedà** (08099) · https://seu-e.cat/ca/web/guardioladebergueda/govern-obert-i-transparencia
  295 documents, 65 amb text, 0 per OCR, **380 pàgines pendents** · planejament-rpuc 65
  portal: cap secció no declara data d'actualització
- **Guiamets** (43070) · https://seu-e.cat/ca/web/elsguiamets/govern-obert-i-transparencia
  663 documents, 254 amb text, 2 per OCR · actes-de-ple 95, pressupost 58, planejament-rpuc 37, calendaris-padrons 18, convocatories-personal 4
  portal: la data més recent és 2026-12-13, però 17 de 55 seccions amb data són d'abans del 2019
- **Guils de Cerdanya** (17082) · https://seu-e.cat/ca/web/guilsdecerdanya/govern-obert-i-transparencia
  587 documents, 51 amb text, 0 per OCR · planejament-rpuc 51
  portal: cap secció no declara data d'actualització
- **Guimerà** (25109) · https://seu-e.cat/ca/web/guimera/govern-obert-i-transparencia
  288 documents, 246 amb text, 10 per OCR, **3 pàgines pendents** · actes-de-ple 148, planejament-rpuc 49, pressupost 18, calendaris-padrons 17, ordenances-reguladores 7
  portal: la data més recent és 2026-12-13, però 10 de 44 seccions amb data són d'abans del 2019
- **Guingueta d'Àneu** (25903) · https://seu-e.cat/ca/web/laguinguetadaneu/govern-obert-i-transparencia
  129 documents, 69 amb text, 0 per OCR · planejament-rpuc 44
  portal: la data més recent és 2026-12-13, però 6 de 50 seccions amb data són d'abans del 2019
- **Guissona** (25110) · https://seu-e.cat/ca/web/guissona/govern-obert-i-transparencia
  246 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Guixers** (25111) · https://seu-e.cat/ca/web/guixers/govern-obert-i-transparencia
  358 documents, 272 amb text, 22 per OCR, **25 pàgines pendents** · actes-de-ple 159, planejament-rpuc 54, pressupost 18, calendaris-padrons 14, ordenances-reguladores 13
  portal: la data més recent és 2026-12-13, però 2 de 37 seccions amb data són d'abans del 2019
- **Gurb** (08100) · https://seu-e.cat/ca/web/gurb/govern-obert-i-transparencia
  211 documents, 59 amb text, 0 per OCR, **423 pàgines pendents** · planejament-rpuc 59
  portal: cap secció no declara data d'actualització
- **Horta de Sant Joan** (43071) · https://seu-e.cat/ca/web/hortadesantjoan/govern-obert-i-transparencia
  183 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Hospitalet de Llobregat** (08101) · https://seu-e.cat/ca/web/hospitaletdellobregat/govern-obert-i-transparencia
  425 documents, 152 amb text, 0 per OCR, **1279 pàgines pendents** · planejament-rpuc 152
  portal: cap secció no declara data d'actualització
- **Hostalets de Pierola** (08162) · https://seu-e.cat/ca/web/hostaletsdepierola/govern-obert-i-transparencia
  165 documents, 61 amb text, 0 per OCR, **971 pàgines pendents** · planejament-rpuc 61
  portal: cap secció no declara data d'actualització
- **Hostalric** (17083) · https://seu-e.cat/ca/web/hostalric/govern-obert-i-transparencia
  252 documents, 65 amb text, 0 per OCR · planejament-rpuc 65
  portal: cap secció no declara data d'actualització
- **Igualada** (08102) · https://seu-e.cat/ca/web/igualada/govern-obert-i-transparencia
  507 documents, 124 amb text, 0 per OCR, **305 pàgines pendents** · planejament-rpuc 124
  portal: cap secció no declara data d'actualització
- **Isona i Conca Dellà** (25115) · https://seu-e.cat/ca/web/isonaiconcadella/govern-obert-i-transparencia
  113 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Isòvol** (17084) · https://seu-e.cat/ca/web/isovol/govern-obert-i-transparencia
  590 documents, 230 amb text, 20 per OCR · actes-de-ple 103, planejament-rpuc 52, pressupost 25, calendaris-padrons 18, ordenances-reguladores 16
  portal: la data més recent és 2026-12-13, però 3 de 37 seccions amb data són d'abans del 2019
- **Ivars d'Urgell** (25113) · https://seu-e.cat/ca/web/ivarsdurgell/govern-obert-i-transparencia
  152 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Ivars de Noguera** (25112) · https://seu-e.cat/ca/web/ivarsdenoguera/govern-obert-i-transparencia
  160 documents, 116 amb text, 2 per OCR · planejament-rpuc 49
  portal: la data més recent és 2026-12-13, però 5 de 52 seccions amb data són d'abans del 2019
- **Ivorra** (25114) · https://seu-e.cat/ca/web/ivorra/govern-obert-i-transparencia
  238 documents, 202 amb text, 50 per OCR, **3 pàgines pendents** · actes-de-ple 111, planejament-rpuc 50, pressupost 16, ordenances-reguladores 11, calendaris-padrons 9
  portal: la data més recent és 2026-12-13, però 8 de 40 seccions amb data són d'abans del 2019
- **Jafre** (17085) · https://seu-e.cat/ca/web/jafre/govern-obert-i-transparencia
  264 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Jonquera** (17086) · https://seu-e.cat/ca/web/lajonquera/govern-obert-i-transparencia
  238 documents, 42 amb text, 0 per OCR · planejament-rpuc 42
  portal: cap secció no declara data d'actualització
- **Jorba** (08103) · https://seu-e.cat/ca/web/jorba/govern-obert-i-transparencia
  432 documents, 67 amb text, 0 per OCR, **597 pàgines pendents** · planejament-rpuc 67
  portal: cap secció no declara data d'actualització
- **Josa i Tuixén** (25910) · https://seu-e.cat/ca/web/josaituixen/govern-obert-i-transparencia
  371 documents, 296 amb text, 16 per OCR · actes-de-ple 137, ordenances-reguladores 54, planejament-rpuc 52, convenis-col-laboracio 24, pressupost 16
  portal: la data més recent és 2026-12-13, però 8 de 37 seccions amb data són d'abans del 2019
- **Juià** (17087) · https://seu-e.cat/ca/web/juia/govern-obert-i-transparencia
  329 documents, 211 amb text, 1 per OCR · actes-de-ple 80, planejament-rpuc 41, pressupost 26, ordenances-reguladores 24, calendaris-padrons 18
  portal: la data més recent és 2026-12-13, però 1 de 33 seccions amb data són d'abans del 2019
- **Juncosa** (25118) · https://seu-e.cat/ca/web/juncosa/govern-obert-i-transparencia
  92 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Juneda** (25119) · https://seu-e.cat/ca/web/juneda/govern-obert-i-transparencia
  175 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Les** (25121) · https://seu-e.cat/ca/web/les/govern-obert-i-transparencia
  252 documents, 38 amb text, 0 per OCR · planejament-rpuc 38
  portal: cap secció no declara data d'actualització
- **Linyola** (25122) · https://seu-e.cat/ca/web/linyola/govern-obert-i-transparencia
  85 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Llacuna** (08104) · https://seu-e.cat/ca/web/lallacuna/govern-obert-i-transparencia
  740 documents, 518 amb text, 1 per OCR, **420 pàgines pendents** · pressupost 180, actes-de-ple 89, calendaris-padrons 71, planejament-rpuc 54, ordenances-reguladores 26
  portal: la data més recent és 2026-12-13, però 0 de 68 seccions amb data són d'abans del 2019
- **Lladó** (17088) · https://seu-e.cat/ca/web/llado/govern-obert-i-transparencia
  231 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Lladorre** (25123) · https://seu-e.cat/ca/web/lladorre/govern-obert-i-transparencia
  398 documents, 253 amb text, 21 per OCR · actes-de-ple 135, planejament-rpuc 52, pressupost 16, convocatories-personal 12, ordenances-reguladores 11
  portal: la data més recent és 2026-12-13, però 17 de 53 seccions amb data són d'abans del 2019
- **Lladurs** (25124) · https://seu-e.cat/ca/web/lladurs/govern-obert-i-transparencia
  325 documents, 202 amb text, 7 per OCR · actes-de-ple 102, planejament-rpuc 58, pressupost 16, calendaris-padrons 9, convenis-col-laboracio 8
  portal: la data més recent és 2026-12-13, però 2 de 32 seccions amb data són d'abans del 2019
- **Llagosta** (08105) · https://seu-e.cat/ca/web/lallagosta/govern-obert-i-transparencia
  492 documents, 216 amb text, 0 per OCR, **888 pàgines pendents** · planejament-rpuc 109
  portal: cap secció no declara data d'actualització
- **Llagostera** (17089) · https://seu-e.cat/ca/web/llagostera/govern-obert-i-transparencia
  213 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Llambilles** (17090) · https://seu-e.cat/ca/web/llambilles/govern-obert-i-transparencia
  253 documents, 44 amb text, 0 per OCR · planejament-rpuc 44
  portal: cap secció no declara data d'actualització
- **Llanars** (17091) · https://seu-e.cat/ca/web/llanars/govern-obert-i-transparencia
  210 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Llançà** (17092) · https://seu-e.cat/ca/web/llanca/govern-obert-i-transparencia
  285 documents, 55 amb text, 0 per OCR · planejament-rpuc 55
  portal: cap secció no declara data d'actualització
- **Llardecans** (25125) · https://seu-e.cat/ca/web/llardecans/govern-obert-i-transparencia
  114 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Llavorsí** (25126) · https://seu-e.cat/ca/web/llavorsi/govern-obert-i-transparencia
  299 documents, 194 amb text, 7 per OCR · actes-de-ple 94, planejament-rpuc 52, pressupost 17, calendaris-padrons 11, convenis-col-laboracio 6
  portal: la data més recent és 2026-12-13, però 1 de 33 seccions amb data són d'abans del 2019
- **Lleida** (25120) · https://seu-e.cat/ca/web/lleida/govern-obert-i-transparencia
  286 documents, 46 amb text, 0 per OCR · planejament-rpuc 46
  portal: cap secció no declara data d'actualització
- **Llers** (17093) · https://seu-e.cat/ca/web/llers/govern-obert-i-transparencia
  222 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Lles de Cerdanya** (25127) · https://seu-e.cat/ca/web/llesdecerdanya/govern-obert-i-transparencia
  533 documents, 76 amb text, 0 per OCR · planejament-rpuc 49
  portal: la data més recent és 2026-12-13, però 1 de 39 seccions amb data són d'abans del 2019
- **Lliçà d'Amunt** (08107) · https://seu-e.cat/ca/web/llicadamunt/govern-obert-i-transparencia
  258 documents, 102 amb text, 0 per OCR, **1309 pàgines pendents** · planejament-rpuc 102
  portal: cap secció no declara data d'actualització
- **Lliçà de Vall** (08108) · https://seu-e.cat/ca/web/llicadevall/govern-obert-i-transparencia
  237 documents, 89 amb text, 0 per OCR, **674 pàgines pendents** · planejament-rpuc 89
  portal: cap secció no declara data d'actualització
- **Llimiana** (25128) · https://seu-e.cat/ca/web/llimiana/govern-obert-i-transparencia
  278 documents, 186 amb text, 30 per OCR · actes-de-ple 86, planejament-rpuc 52, pressupost 18, calendaris-padrons 14, convenis-col-laboracio 9
  portal: la data més recent és 2026-12-13, però 2 de 26 seccions amb data són d'abans del 2019
- **Llinars del Vallès** (08106) · https://seu-e.cat/ca/web/llinarsdelvalles/govern-obert-i-transparencia
  226 documents, 96 amb text, 0 per OCR, **860 pàgines pendents** · planejament-rpuc 96
  portal: cap secció no declara data d'actualització
- **Llívia** (17094) · https://seu-e.cat/ca/web/llivia/govern-obert-i-transparencia
  424 documents, 60 amb text, 0 per OCR · planejament-rpuc 60
  portal: cap secció no declara data d'actualització
- **Lloar** (43072) · https://seu-e.cat/ca/web/ellloar/govern-obert-i-transparencia
  212 documents, 101 amb text, 32 per OCR · planejament-rpuc 41, actes-de-ple 32, pressupost 11, calendaris-padrons 6, ordenances-reguladores 3
  portal: la data més recent és 2026-12-13, però 0 de 43 seccions amb data són d'abans del 2019
- **Llobera** (25129) · https://seu-e.cat/ca/web/llobera/govern-obert-i-transparencia
  392 documents, 330 amb text, 6 per OCR · actes-de-ple 227, planejament-rpuc 58, pressupost 17, calendaris-padrons 9, convenis-col-laboracio 9
  portal: la data més recent és 2026-12-13, però 1 de 33 seccions amb data són d'abans del 2019
- **Llorac** (43073) · https://seu-e.cat/ca/web/llorac/govern-obert-i-transparencia
  415 documents, 215 amb text, 2 per OCR · actes-de-ple 109, planejament-rpuc 39, pressupost 11, convocatories-subvencions 8, calendaris-padrons 6
  portal: la data més recent és 2026-12-13, però 15 de 51 seccions amb data són d'abans del 2019
- **Llorenç del Penedès** (43074) · https://seu-e.cat/ca/web/llorencdelpenedes/govern-obert-i-transparencia
  206 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Lloret de Mar** (17095) · https://seu-e.cat/ca/web/lloretdemar/govern-obert-i-transparencia
  544 documents, 53 amb text, 0 per OCR · planejament-rpuc 53
  portal: cap secció no declara data d'actualització
- **Llosses** (17096) · https://seu-e.cat/ca/web/lesllosses/govern-obert-i-transparencia
  398 documents, 277 amb text, 13 per OCR · actes-de-ple 129, planejament-rpuc 41, convenis-col-laboracio 31, pressupost 26, calendaris-padrons 18
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Lluçà** (08109) · https://seu-e.cat/ca/web/lluca/govern-obert-i-transparencia
  400 documents, 309 amb text, 44 per OCR, **679 pàgines pendents** · actes-de-ple 118, planejament-rpuc 55, convenis-col-laboracio 27, pressupost 26, ordenances-reguladores 24
  portal: la data més recent és 2026-12-13, però 0 de 54 seccions amb data són d'abans del 2019
- **Maçanet de Cabrenys** (17102) · https://seu-e.cat/ca/web/macanetdecabrenys/govern-obert-i-transparencia
  178 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Maçanet de la Selva** (17103) · https://seu-e.cat/ca/web/macanetdelaselva/govern-obert-i-transparencia
  232 documents, 59 amb text, 0 per OCR · planejament-rpuc 59
  portal: cap secció no declara data d'actualització
- **Madremanya** (17097) · https://seu-e.cat/ca/web/madremanya/govern-obert-i-transparencia
  259 documents, 157 amb text, 1 per OCR · actes-de-ple 41, planejament-rpuc 41, pressupost 27, calendaris-padrons 17, ordenances-reguladores 16
  portal: la data més recent és 2026-12-13, però 2 de 33 seccions amb data són d'abans del 2019
- **Maià de Montcal** (17098) · https://seu-e.cat/ca/web/maiademontcal/govern-obert-i-transparencia
  262 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Maials** (25133) · https://seu-e.cat/ca/web/maials/govern-obert-i-transparencia
  122 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Maldà** (25130) · https://seu-e.cat/ca/web/malda/govern-obert-i-transparencia
  393 documents, 279 amb text, 18 per OCR · actes-de-ple 139, planejament-rpuc 49, convocatories-personal 31, pressupost 16, calendaris-padrons 14
  portal: la data més recent és 2026-12-13, però 7 de 43 seccions amb data són d'abans del 2019
- **Malgrat de Mar** (08110) · https://seu-e.cat/ca/web/malgratdemar/govern-obert-i-transparencia
  317 documents, 110 amb text, 0 per OCR, **570 pàgines pendents** · planejament-rpuc 110
  portal: cap secció no declara data d'actualització
- **Malla** (08111) · https://seu-e.cat/ca/web/malla/govern-obert-i-transparencia
  379 documents, 276 amb text, 8 per OCR, **308 pàgines pendents** · actes-de-ple 167, planejament-rpuc 54, calendaris-padrons 22, convenis-col-laboracio 18, ordenances-reguladores 15
  portal: cap secció no declara data d'actualització
- **Manlleu** (08112) · https://seu-e.cat/ca/web/manlleu/govern-obert-i-transparencia
  323 documents, 118 amb text, 0 per OCR, **374 pàgines pendents** · planejament-rpuc 118
  portal: cap secció no declara data d'actualització
- **Manresa** (08113) · https://seu-e.cat/ca/web/manresa/govern-obert-i-transparencia
  707 documents, 158 amb text, 0 per OCR, **1524 pàgines pendents** · planejament-rpuc 158
  portal: cap secció no declara data d'actualització
- **Marçà** (43076) · https://seu-e.cat/ca/web/marca/govern-obert-i-transparencia
  118 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Margalef** (43075) · https://seu-e.cat/ca/web/margalef/govern-obert-i-transparencia
  391 documents, 217 amb text, 27 per OCR · actes-de-ple 63, planejament-rpuc 41, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 2
  portal: la data més recent és 2026-12-13, però 11 de 57 seccions amb data són d'abans del 2019
- **Marganell** (08242) · https://seu-e.cat/ca/web/marganell/govern-obert-i-transparencia
  484 documents, 325 amb text, 38 per OCR, **7 pàgines pendents** · actes-de-ple 120, planejament-rpuc 54, convenis-col-laboracio 34, pressupost 27, calendaris-padrons 22
  portal: la data més recent és 2026-12-13, però 0 de 101 seccions amb data són d'abans del 2019
- **Martorell** (08114) · https://seu-e.cat/ca/web/martorell/govern-obert-i-transparencia
  890 documents, 205 amb text, 0 per OCR, **327 pàgines pendents** · planejament-rpuc 205
  portal: cap secció no declara data d'actualització
- **Martorelles** (08115) · https://seu-e.cat/ca/web/martorelles/govern-obert-i-transparencia
  243 documents, 89 amb text, 0 per OCR, **1022 pàgines pendents** · planejament-rpuc 89
  portal: cap secció no declara data d'actualització
- **Mas de Barberans** (43077) · https://seu-e.cat/ca/web/masdebarberans/govern-obert-i-transparencia
  119 documents, 44 amb text, 0 per OCR · planejament-rpuc 44
  portal: cap secció no declara data d'actualització
- **Masarac i Vilarnadal** (17100) · https://seu-e.cat/ca/web/masarac/govern-obert-i-transparencia
  169 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Masdenverge** (43078) · https://seu-e.cat/ca/web/masdenverge/govern-obert-i-transparencia
  156 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Masies de Roda** (08116) · https://seu-e.cat/ca/web/lesmasiesderoda/govern-obert-i-transparencia
  921 documents, 653 amb text, 33 per OCR, **346 pàgines pendents** · actes-de-ple 152, pressupost 151, planejament-rpuc 58, ordenances-reguladores 55, calendaris-padrons 51
  portal: la data més recent és 2026-12-13, però 67 de 117 seccions amb data són d'abans del 2019
- **Masies de Voltregà** (08117) · https://seu-e.cat/ca/web/masiesdevoltrega/govern-obert-i-transparencia
  209 documents, 65 amb text, 0 per OCR, **726 pàgines pendents** · planejament-rpuc 65
  portal: cap secció no declara data d'actualització
- **Masllorenç** (43079) · https://seu-e.cat/ca/web/masllorenc/govern-obert-i-transparencia
  118 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Masnou** (08118) · https://seu-e.cat/ca/web/elmasnou/govern-obert-i-transparencia
  574 documents, 195 amb text, 0 per OCR, **1151 pàgines pendents** · planejament-rpuc 100
  portal: cap secció no declara data d'actualització
- **Masó** (43080) · https://seu-e.cat/ca/web/lamaso/govern-obert-i-transparencia
  134 documents, 53 amb text, 1 per OCR · planejament-rpuc 37
  portal: la data més recent és 2026-12-13, però 5 de 50 seccions amb data són d'abans del 2019
- **Maspujols** (43081) · https://seu-e.cat/ca/web/maspujols/govern-obert-i-transparencia
  142 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Masquefa** (08119) · https://seu-e.cat/ca/web/masquefa/govern-obert-i-transparencia
  188 documents, 72 amb text, 0 per OCR, **691 pàgines pendents** · planejament-rpuc 72
  portal: cap secció no declara data d'actualització
- **Masroig** (43082) · https://seu-e.cat/ca/web/elmasroig/govern-obert-i-transparencia
  110 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Massalcoreig** (25131) · https://seu-e.cat/ca/web/massalcoreig/govern-obert-i-transparencia
  64 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Massanes** (17101) · https://seu-e.cat/ca/web/massanes/govern-obert-i-transparencia
  193 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Massoteres** (25132) · https://seu-e.cat/ca/web/massoteres/govern-obert-i-transparencia
  421 documents, 212 amb text, 10 per OCR, **24 pàgines pendents** · actes-de-ple 67, planejament-rpuc 50, ordenances-reguladores 35, pressupost 16, calendaris-padrons 9
  portal: la data més recent és 2026-12-13, però 6 de 38 seccions amb data són d'abans del 2019
- **Matadepera** (08120) · https://seu-e.cat/ca/web/matadepera/govern-obert-i-transparencia
  366 documents, 100 amb text, 0 per OCR, **395 pàgines pendents** · planejament-rpuc 100
  portal: cap secció no declara data d'actualització
- **Mataró** (08121) · https://seu-e.cat/ca/web/mataro/govern-obert-i-transparencia
  309 documents, 75 amb text, 0 per OCR, **864 pàgines pendents** · planejament-rpuc 75
  portal: cap secció no declara data d'actualització
- **Mediona** (08122) · https://seu-e.cat/ca/web/mediona/govern-obert-i-transparencia
  237 documents, 100 amb text, 0 per OCR, **569 pàgines pendents** · planejament-rpuc 100
  portal: cap secció no declara data d'actualització
- **Menàrguens** (25134) · https://seu-e.cat/ca/web/menarguens/govern-obert-i-transparencia
  121 documents, 48 amb text, 0 per OCR · planejament-rpuc 48
  portal: cap secció no declara data d'actualització
- **Meranges** (17099) · https://seu-e.cat/ca/web/meranges/govern-obert-i-transparencia
  649 documents, 134 amb text, 0 per OCR · planejament-rpuc 50, actes-de-ple 28, pressupost 25, calendaris-padrons 18, ordenances-reguladores 8
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Mieres** (17105) · https://seu-e.cat/ca/web/mieres/govern-obert-i-transparencia
  551 documents, 407 amb text, 5 per OCR · actes-de-ple 175, convenis-col-laboracio 61, planejament-rpuc 47, ordenances-reguladores 31, convocatories-subvencions 26
  portal: la data més recent és 2026-12-13, però 0 de 54 seccions amb data són d'abans del 2019
- **Milà** (43083) · https://seu-e.cat/ca/web/elmila/govern-obert-i-transparencia
  279 documents, 160 amb text, 2 per OCR · actes-de-ple 84, planejament-rpuc 37, pressupost 11, ordenances-reguladores 10, convenis-col-laboracio 7
  portal: la data més recent és 2026-12-13, però 1 de 39 seccions amb data són d'abans del 2019
- **Miralcamp** (25135) · https://seu-e.cat/ca/web/miralcamp/govern-obert-i-transparencia
  140 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Miravet** (43084) · https://seu-e.cat/ca/web/miravet/govern-obert-i-transparencia
  187 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Moià** (08138) · https://seu-e.cat/ca/web/moia/govern-obert-i-transparencia
  191 documents, 31 amb text, 0 per OCR, **685 pàgines pendents** · planejament-rpuc 31
  portal: cap secció no declara data d'actualització
- **Molar** (43085) · https://seu-e.cat/ca/web/elmolar/govern-obert-i-transparencia
  173 documents, 54 amb text, 1 per OCR · planejament-rpuc 37
  portal: la data més recent és 2026-12-13, però 8 de 46 seccions amb data són d'abans del 2019
- **Molins de Rei** (08123) · https://seu-e.cat/ca/web/molinsderei/govern-obert-i-transparencia
  311 documents, 92 amb text, 0 per OCR, **986 pàgines pendents** · planejament-rpuc 92
  portal: cap secció no declara data d'actualització
- **Mollerussa** (25137) · https://seu-e.cat/ca/web/mollerussa/govern-obert-i-transparencia
  177 documents, 61 amb text, 0 per OCR · planejament-rpuc 61
  portal: cap secció no declara data d'actualització
- **Mollet de Peralada** (17106) · https://seu-e.cat/ca/web/molletdeperalada/govern-obert-i-transparencia
  332 documents, 197 amb text, 0 per OCR, **10 pàgines pendents** · actes-de-ple 77, planejament-rpuc 43, pressupost 27, calendaris-padrons 17, ordenances-reguladores 12
  portal: la data més recent és 2026-12-13, però 1 de 38 seccions amb data són d'abans del 2019
- **Mollet del Vallès** (08124) · https://seu-e.cat/ca/web/molletdelvalles/govern-obert-i-transparencia
  332 documents, 114 amb text, 0 per OCR, **698 pàgines pendents** · planejament-rpuc 114
  portal: cap secció no declara data d'actualització
- **Molló** (17107) · https://seu-e.cat/ca/web/mollo/govern-obert-i-transparencia
  585 documents, 365 amb text, 21 per OCR · actes-de-ple 155, planejament-rpuc 41, convenis-col-laboracio 38, pressupost 28, ordenances-reguladores 27
  portal: la data més recent és 2026-12-13, però 18 de 72 seccions amb data són d'abans del 2019
- **Molsosa** (25136) · https://seu-e.cat/ca/web/lamolsosa/govern-obert-i-transparencia
  264 documents, 212 amb text, 12 per OCR · actes-de-ple 119, planejament-rpuc 57, pressupost 15, calendaris-padrons 9, convenis-col-laboracio 7
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Monistrol de Calders** (08128) · https://seu-e.cat/ca/web/monistroldecalders/govern-obert-i-transparencia
  119 documents, 34 amb text, 0 per OCR, **426 pàgines pendents** · planejament-rpuc 34
  portal: cap secció no declara data d'actualització
- **Monistrol de Montserrat** (08127) · https://seu-e.cat/ca/web/monistroldemontserrat/govern-obert-i-transparencia
  383 documents, 81 amb text, 0 per OCR, **698 pàgines pendents** · planejament-rpuc 81
  portal: cap secció no declara data d'actualització
- **Mont-ral** (43091) · https://seu-e.cat/ca/web/mont-ral/govern-obert-i-transparencia
  356 documents, 194 amb text, 20 per OCR, **4 pàgines pendents** · actes-de-ple 73, planejament-rpuc 37, pressupost 11, convenis-col-laboracio 8, calendaris-padrons 6
  portal: la data més recent és 2026-12-13, però 5 de 53 seccions amb data són d'abans del 2019
- **Mont-ras** (17110) · https://seu-e.cat/ca/web/mont-ras/govern-obert-i-transparencia
  279 documents, 55 amb text, 0 per OCR · planejament-rpuc 55
  portal: cap secció no declara data d'actualització
- **Mont-roig del Camp** (43092) · https://seu-e.cat/ca/web/mont-roigdelcamp/govern-obert-i-transparencia
  348 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Montagut i Oix** (17109) · https://seu-e.cat/ca/web/montagutioix/govern-obert-i-transparencia
  179 documents, 48 amb text, 0 per OCR · planejament-rpuc 48
  portal: cap secció no declara data d'actualització
- **Montblanc** (43086) · https://seu-e.cat/ca/web/montblanc/govern-obert-i-transparencia
  297 documents, 81 amb text, 0 per OCR · planejament-rpuc 81
  portal: cap secció no declara data d'actualització
- **Montbrió del Camp** (43088) · https://seu-e.cat/ca/web/montbriodelcamp/govern-obert-i-transparencia
  155 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Montcada i Reixac** (08125) · https://seu-e.cat/ca/web/montcadaireixac/govern-obert-i-transparencia
  382 documents, 126 amb text, 0 per OCR, **801 pàgines pendents** · planejament-rpuc 126
  portal: cap secció no declara data d'actualització
- **Montclar** (08130) · https://seu-e.cat/ca/web/montclar/govern-obert-i-transparencia
  271 documents, 260 amb text, 15 per OCR · actes-de-ple 85, planejament-rpuc 62, convenis-col-laboracio 28, pressupost 25, calendaris-padrons 22
  portal: cap secció no declara data d'actualització
- **Montellà i Martinet** (25139) · https://seu-e.cat/ca/web/montellaimartinet/govern-obert-i-transparencia
  506 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Montesquiu** (08131) · https://seu-e.cat/ca/web/montesquiu/govern-obert-i-transparencia
  115 documents, 55 amb text, 0 per OCR, **391 pàgines pendents** · planejament-rpuc 55
  portal: cap secció no declara data d'actualització
- **Montferrer i Castellbò** (25140) · https://seu-e.cat/ca/web/montferrericastellbo/govern-obert-i-transparencia
  214 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Montferri** (43089) · https://seu-e.cat/ca/web/montferri/govern-obert-i-transparencia
  131 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Montgai** (25138) · https://seu-e.cat/ca/web/montgai/govern-obert-i-transparencia
  89 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Montgat** (08126) · https://seu-e.cat/ca/web/montgat/govern-obert-i-transparencia
  356 documents, 92 amb text, 0 per OCR, **925 pàgines pendents** · planejament-rpuc 92
  portal: cap secció no declara data d'actualització
- **Montmajor** (08132) · https://seu-e.cat/ca/web/montmajor/govern-obert-i-transparencia
  113 documents, 59 amb text, 0 per OCR, **240 pàgines pendents** · planejament-rpuc 59
  portal: cap secció no declara data d'actualització
- **Montmaneu** (08133) · https://seu-e.cat/ca/web/montmaneu/govern-obert-i-transparencia
  441 documents, 336 amb text, 2 per OCR, **433 pàgines pendents** · actes-de-ple 173, planejament-rpuc 56, pressupost 25, calendaris-padrons 22, convocatories-personal 9
  portal: la data més recent és 2026-12-13, però 1 de 105 seccions amb data són d'abans del 2019
- **Montmell** (43090) · https://seu-e.cat/ca/web/elmontmell/govern-obert-i-transparencia
  252 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Montmeló** (08135) · https://seu-e.cat/ca/web/montmelo/govern-obert-i-transparencia
  336 documents, 127 amb text, 0 per OCR, **1485 pàgines pendents** · planejament-rpuc 127
  portal: cap secció no declara data d'actualització
- **Montoliu de Lleida** (25142) · https://seu-e.cat/ca/web/montoliudelleida/govern-obert-i-transparencia
  80 documents, 33 amb text, 0 per OCR · planejament-rpuc 33
  portal: cap secció no declara data d'actualització
- **Montoliu de Segarra** (25141) · https://seu-e.cat/ca/web/montoliudesegarra/govern-obert-i-transparencia
  114 documents, 61 amb text, 0 per OCR · planejament-rpuc 49
  portal: la data més recent és 2026-12-13, però 5 de 37 seccions amb data són d'abans del 2019
- **Montornès de Segarra** (25143) · https://seu-e.cat/ca/web/montornesdesegarra/govern-obert-i-transparencia
  372 documents, 164 amb text, 5 per OCR · planejament-rpuc 50, actes-de-ple 36, ordenances-reguladores 22, pressupost 16, calendaris-padrons 9
  portal: la data més recent és 2026-12-13, però 5 de 39 seccions amb data són d'abans del 2019
- **Montornès del Vallès** (08136) · https://seu-e.cat/ca/web/montornesdelvalles/govern-obert-i-transparencia
  236 documents, 89 amb text, 0 per OCR, **745 pàgines pendents** · planejament-rpuc 89
  portal: cap secció no declara data d'actualització
- **Montseny** (08137) · https://seu-e.cat/ca/web/montseny/govern-obert-i-transparencia
  205 documents, 91 amb text, 0 per OCR, **523 pàgines pendents** · planejament-rpuc 91
  portal: cap secció no declara data d'actualització
- **Móra d'Ebre** (43093) · https://seu-e.cat/ca/web/moradebre/govern-obert-i-transparencia
  224 documents, 60 amb text, 0 per OCR · planejament-rpuc 60
  portal: cap secció no declara data d'actualització
- **Móra la Nova** (43094) · https://seu-e.cat/ca/web/moralanova/govern-obert-i-transparencia
  190 documents, 38 amb text, 0 per OCR · planejament-rpuc 38
  portal: cap secció no declara data d'actualització
- **Morell** (43095) · https://seu-e.cat/ca/web/elmorell/govern-obert-i-transparencia
  181 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Morera de Montsant** (43096) · https://seu-e.cat/ca/web/lamorerademontsant/govern-obert-i-transparencia
  373 documents, 207 amb text, 8 per OCR, **7 pàgines pendents** · actes-de-ple 98, planejament-rpuc 37, pressupost 11, convenis-col-laboracio 9, calendaris-padrons 6
  portal: la data més recent és 2026-12-13, però 4 de 68 seccions amb data són d'abans del 2019
- **Muntanyola** (08129) · https://seu-e.cat/ca/web/muntanyola/govern-obert-i-transparencia
  143 documents, 54 amb text, 0 per OCR, **261 pàgines pendents** · planejament-rpuc 54
  portal: cap secció no declara data d'actualització
- **Mura** (08139) · https://seu-e.cat/ca/web/mura/govern-obert-i-transparencia
  436 documents, 329 amb text, 24 per OCR, **391 pàgines pendents** · actes-de-ple 116, planejament-rpuc 59, convenis-col-laboracio 47, pressupost 25, ordenances-reguladores 23
  portal: la data més recent és 2026-12-13, però 0 de 96 seccions amb data són d'abans del 2019
- **Nalec** (25145) · https://seu-e.cat/ca/web/nalec/govern-obert-i-transparencia
  249 documents, 204 amb text, 6 per OCR, **5 pàgines pendents** · actes-de-ple 116, planejament-rpuc 50, pressupost 16, calendaris-padrons 12, convenis-col-laboracio 4
  portal: la data més recent és 2026-12-13, però 9 de 41 seccions amb data són d'abans del 2019
- **Naut Aran** (25025) · https://seu-e.cat/ca/web/nautaran/govern-obert-i-transparencia
  357 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Navarcles** (08140) · https://seu-e.cat/ca/web/navarcles/govern-obert-i-transparencia
  348 documents, 58 amb text, 0 per OCR, **733 pàgines pendents** · planejament-rpuc 58
  portal: cap secció no declara data d'actualització
- **Navàs** (08141) · https://seu-e.cat/ca/web/navas/govern-obert-i-transparencia
  460 documents, 76 amb text, 0 per OCR, **37 pàgines pendents** · planejament-rpuc 76
  portal: cap secció no declara data d'actualització
- **Navata** (17111) · https://seu-e.cat/ca/web/navata/govern-obert-i-transparencia
  197 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Navès** (25146) · https://seu-e.cat/ca/web/naves/govern-obert-i-transparencia
  333 documents, 167 amb text, 58 per OCR · actes-de-ple 113, planejament-rpuc 54
  portal: cap secció no declara data d'actualització
- **Nou de Berguedà** (08142) · https://seu-e.cat/ca/web/lanoudebergueda/govern-obert-i-transparencia
  241 documents, 63 amb text, 0 per OCR, **538 pàgines pendents** · planejament-rpuc 61
  portal: la data més recent és 2026-12-13, però 1 de 34 seccions amb data són d'abans del 2019
- **Nou de Gaià** (43097) · https://seu-e.cat/ca/web/lanoudegaia/govern-obert-i-transparencia
  143 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Nulles** (43098) · https://seu-e.cat/ca/web/nulles/govern-obert-i-transparencia
  146 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Odèn** (25148) · https://seu-e.cat/ca/web/oden/govern-obert-i-transparencia
  347 documents, 216 amb text, 8 per OCR · actes-de-ple 113, planejament-rpuc 57, pressupost 15, convenis-col-laboracio 10, calendaris-padrons 9
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Òdena** (08143) · https://seu-e.cat/ca/web/odena/govern-obert-i-transparencia
  369 documents, 59 amb text, 0 per OCR, **915 pàgines pendents** · planejament-rpuc 59
  portal: cap secció no declara data d'actualització
- **Ogassa** (17112) · https://seu-e.cat/ca/web/ogassa/govern-obert-i-transparencia
  390 documents, 257 amb text, 68 per OCR · actes-de-ple 123, planejament-rpuc 41, pressupost 26, convenis-col-laboracio 25, calendaris-padrons 18
  portal: la data més recent és 2026-12-13, però 1 de 55 seccions amb data són d'abans del 2019
- **Olèrdola** (08145) · https://seu-e.cat/ca/web/olerdola/govern-obert-i-transparencia
  328 documents, 101 amb text, 0 per OCR, **1347 pàgines pendents** · planejament-rpuc 101
  portal: cap secció no declara data d'actualització
- **Olesa de Bonesvalls** (08146) · https://seu-e.cat/ca/web/olesadebonesvalls/govern-obert-i-transparencia
  313 documents, 97 amb text, 0 per OCR, **683 pàgines pendents** · planejament-rpuc 97
  portal: cap secció no declara data d'actualització
- **Olesa de Montserrat** (08147) · https://seu-e.cat/ca/web/olesademontserrat/govern-obert-i-transparencia
  816 documents, 200 amb text, 0 per OCR, **637 pàgines pendents** · planejament-rpuc 200
  portal: cap secció no declara data d'actualització
- **Oliana** (25149) · https://seu-e.cat/ca/web/oliana/govern-obert-i-transparencia
  142 documents, 51 amb text, 0 per OCR · planejament-rpuc 51
  portal: cap secció no declara data d'actualització
- **Oliola** (25150) · https://seu-e.cat/ca/web/oliola/govern-obert-i-transparencia
  242 documents, 186 amb text, 30 per OCR · actes-de-ple 96, planejament-rpuc 49, pressupost 16, calendaris-padrons 15, ordenances-reguladores 3
  portal: la data més recent és 2026-12-13, però 8 de 38 seccions amb data són d'abans del 2019
- **Olius** (25151) · https://seu-e.cat/ca/web/olius/govern-obert-i-transparencia
  304 documents, 52 amb text, 0 per OCR · planejament-rpuc 52
  portal: cap secció no declara data d'actualització
- **Olivella** (08148) · https://seu-e.cat/ca/web/olivella/govern-obert-i-transparencia
  267 documents, 107 amb text, 0 per OCR, **349 pàgines pendents** · planejament-rpuc 107
  portal: cap secció no declara data d'actualització
- **Olost** (08149) · https://seu-e.cat/ca/web/olost/govern-obert-i-transparencia
  159 documents, 58 amb text, 0 per OCR, **1050 pàgines pendents** · planejament-rpuc 58
  portal: cap secció no declara data d'actualització
- **Olot** (17114) · https://seu-e.cat/ca/web/olot/govern-obert-i-transparencia
  267 documents, 93 amb text, 0 per OCR · planejament-rpuc 93
  portal: cap secció no declara data d'actualització
- **Oluges** (25152) · https://seu-e.cat/ca/web/lesoluges/govern-obert-i-transparencia
  273 documents, 52 amb text, 0 per OCR · planejament-rpuc 50
  portal: la data més recent és 2026-12-13, però 6 de 40 seccions amb data són d'abans del 2019
- **Olvan** (08144) · https://seu-e.cat/ca/web/olvan/govern-obert-i-transparencia
  280 documents, 61 amb text, 0 per OCR, **1009 pàgines pendents** · planejament-rpuc 61
  portal: cap secció no declara data d'actualització
- **Omellons** (25153) · https://seu-e.cat/ca/web/elsomellons/govern-obert-i-transparencia
  283 documents, 226 amb text, 28 per OCR · actes-de-ple 132, planejament-rpuc 49, pressupost 18, calendaris-padrons 16, ordenances-reguladores 8
  portal: la data més recent és 2026-12-13, però 10 de 41 seccions amb data són d'abans del 2019
- **Omells de na Gaia** (25154) · https://seu-e.cat/ca/web/elsomellsdenagaia/govern-obert-i-transparencia
  86 documents, 52 amb text, 0 per OCR · planejament-rpuc 49
  portal: la data més recent és 2026-12-13, però 7 de 43 seccions amb data són d'abans del 2019
- **Ordis** (17115) · https://seu-e.cat/ca/web/ordis/govern-obert-i-transparencia
  225 documents, 46 amb text, 0 per OCR · planejament-rpuc 46
  portal: cap secció no declara data d'actualització
- **Organyà** (25155) · https://seu-e.cat/ca/web/organya/govern-obert-i-transparencia
  232 documents, 48 amb text, 0 per OCR · planejament-rpuc 48
  portal: cap secció no declara data d'actualització
- **Orís** (08150) · https://seu-e.cat/ca/web/oris/govern-obert-i-transparencia
  536 documents, 402 amb text, 21 per OCR, **786 pàgines pendents** · actes-de-ple 147, convocatories-subvencions 99, planejament-rpuc 57, pressupost 25, calendaris-padrons 22
  portal: la data més recent és 2026-12-13, però 1 de 51 seccions amb data són d'abans del 2019
- **Oristà** (08151) · https://seu-e.cat/ca/web/orista/govern-obert-i-transparencia
  142 documents, 55 amb text, 0 per OCR, **861 pàgines pendents** · planejament-rpuc 55
  portal: cap secció no declara data d'actualització
- **Orpí** (08152) · https://seu-e.cat/ca/web/orpi/govern-obert-i-transparencia
  363 documents, 195 amb text, 1 per OCR, **477 pàgines pendents** · planejament-rpuc 61, actes-de-ple 28, pressupost 26, calendaris-padrons 22, convocatories-personal 12
  portal: la data més recent és 2026-12-13, però 1 de 91 seccions amb data són d'abans del 2019
- **Òrrius** (08153) · https://seu-e.cat/ca/web/orrius/govern-obert-i-transparencia
  146 documents, 92 amb text, 0 per OCR, **258 pàgines pendents** · planejament-rpuc 92
  portal: cap secció no declara data d'actualització
- **Os de Balaguer** (25156) · https://seu-e.cat/ca/web/osdebalaguer/govern-obert-i-transparencia
  197 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Osor** (17116) · https://seu-e.cat/ca/web/osor/govern-obert-i-transparencia
  139 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Ossó de Sió** (25157) · https://seu-e.cat/ca/web/ossodesio/govern-obert-i-transparencia
  191 documents, 144 amb text, 2 per OCR · actes-de-ple 59, planejament-rpuc 50, pressupost 16, calendaris-padrons 9, convenis-col-laboracio 5
  portal: la data més recent és 2026-12-13, però 7 de 39 seccions amb data són d'abans del 2019
- **Pacs del Penedès** (08154) · https://seu-e.cat/ca/web/pacsdelpenedes/govern-obert-i-transparencia
  299 documents, 100 amb text, 0 per OCR, **1126 pàgines pendents** · planejament-rpuc 100
  portal: cap secció no declara data d'actualització
- **Palafolls** (08155) · https://seu-e.cat/ca/web/palafolls/govern-obert-i-transparencia
  244 documents, 93 amb text, 0 per OCR, **740 pàgines pendents** · planejament-rpuc 93
  portal: cap secció no declara data d'actualització
- **Palafrugell** (17117) · https://seu-e.cat/ca/web/palafrugell/govern-obert-i-transparencia
  493 documents, 109 amb text, 0 per OCR · planejament-rpuc 109
  portal: cap secció no declara data d'actualització
- **Palamós i Sant Joan** (17118) · https://seu-e.cat/ca/web/palamos/govern-obert-i-transparencia
  519 documents, 108 amb text, 0 per OCR · planejament-rpuc 108
  portal: cap secció no declara data d'actualització
- **Palau d'Anglesola** (25158) · https://seu-e.cat/ca/web/elpalaudanglesola/govern-obert-i-transparencia
  204 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Palau de Santa Eulàlia** (17119) · https://seu-e.cat/ca/web/palaudesantaeulalia/govern-obert-i-transparencia
  219 documents, 73 amb text, 0 per OCR · planejament-rpuc 43
  portal: la data més recent és 2026-12-13, però 0 de 93 seccions amb data són d'abans del 2019
- **Palau-sator** (17121) · https://seu-e.cat/ca/web/palau-sator/govern-obert-i-transparencia
  459 documents, 307 amb text, 5 per OCR · actes-de-ple 151, planejament-rpuc 43, ordenances-reguladores 25, pressupost 25, calendaris-padrons 21
  portal: la data més recent és 2026-12-13, però 3 de 42 seccions amb data són d'abans del 2019
- **Palau-saverdera** (17120) · https://seu-e.cat/ca/web/palau-saverdera/govern-obert-i-transparencia
  294 documents, 42 amb text, 0 per OCR · planejament-rpuc 42
  portal: cap secció no declara data d'actualització
- **Palau-solità i Plegamans** (08156) · https://seu-e.cat/ca/web/palau-solitaiplegamans/govern-obert-i-transparencia
  328 documents, 117 amb text, 0 per OCR, **1784 pàgines pendents** · planejament-rpuc 117
  portal: cap secció no declara data d'actualització
- **Pallaresos** (43100) · https://seu-e.cat/ca/web/elspallaresos/govern-obert-i-transparencia
  326 documents, 81 amb text, 0 per OCR · planejament-rpuc 81
  portal: cap secció no declara data d'actualització
- **Pallejà** (08157) · https://seu-e.cat/ca/web/palleja/govern-obert-i-transparencia
  250 documents, 92 amb text, 0 per OCR, **1008 pàgines pendents** · planejament-rpuc 92
  portal: cap secció no declara data d'actualització
- **Palma d'Ebre** (43099) · https://seu-e.cat/ca/web/palmadebre/govern-obert-i-transparencia
  255 documents, 175 amb text, 2 per OCR · planejament-rpuc 44
  portal: la data més recent és 2026-12-13, però 7 de 73 seccions amb data són d'abans del 2019
- **Palma de Cervelló** (08905) · https://seu-e.cat/ca/web/lapalmadecervello/govern-obert-i-transparencia
  1079 documents, 708 amb text, 129 per OCR · pressupost 187, actes-de-ple 146, convocatories-personal 103, planejament-rpuc 91, calendaris-padrons 66
  portal: la data més recent és 2026-12-13, però 3 de 55 seccions amb data són d'abans del 2019
- **Palol de Revardit** (17123) · https://seu-e.cat/ca/web/palolderevardit/govern-obert-i-transparencia
  240 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Pals** (17124) · https://seu-e.cat/ca/web/pals/govern-obert-i-transparencia
  320 documents, 55 amb text, 0 per OCR · planejament-rpuc 55
  portal: cap secció no declara data d'actualització
- **Papiol** (08158) · https://seu-e.cat/ca/web/elpapiol/govern-obert-i-transparencia
  1858 documents, 1328 amb text, 151 per OCR, **1063 pàgines pendents** · pressupost 260, convocatories-personal 165, ordenances-reguladores 149, actes-de-ple 147, resultats-personal 140
  portal: la data més recent és 2026-12-13, però 22 de 67 seccions amb data són d'abans del 2019
- **Pardines** (17125) · https://seu-e.cat/ca/web/pardines/govern-obert-i-transparencia
  520 documents, 258 amb text, 39 per OCR · actes-de-ple 99, planejament-rpuc 41, convenis-col-laboracio 39, pressupost 27, calendaris-padrons 17
  portal: la data més recent és 2026-12-13, però 3 de 67 seccions amb data són d'abans del 2019
- **Parets del Vallès** (08159) · https://seu-e.cat/ca/web/paretsdelvalles/govern-obert-i-transparencia
  312 documents, 118 amb text, 0 per OCR, **559 pàgines pendents** · planejament-rpuc 118
  portal: cap secció no declara data d'actualització
- **Parlavà** (17126) · https://seu-e.cat/ca/web/parlava/govern-obert-i-transparencia
  222 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Passanant i Belltall** (43101) · https://seu-e.cat/ca/web/passanantibelltall/govern-obert-i-transparencia
  505 documents, 295 amb text, 7 per OCR · actes-de-ple 113, planejament-rpuc 43, pressupost 11, convenis-col-laboracio 7, calendaris-padrons 6
  portal: la data més recent és 2026-12-13, però 14 de 43 seccions amb data són d'abans del 2019
- **Pau** (17128) · https://seu-e.cat/ca/web/pau/govern-obert-i-transparencia
  287 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Paüls** (43102) · https://seu-e.cat/ca/web/pauls/govern-obert-i-transparencia
  135 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Pedret i Marzà** (17129) · https://seu-e.cat/ca/web/pedretimarza/govern-obert-i-transparencia
  567 documents, 377 amb text, 2 per OCR · actes-de-ple 125, planejament-rpuc 43, pressupost 26, ordenances-reguladores 16, calendaris-padrons 11
  portal: la data més recent és 2026-12-13, però 1 de 47 seccions amb data són d'abans del 2019
- **Penelles** (25164) · https://seu-e.cat/ca/web/penelles/govern-obert-i-transparencia
  88 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Pera** (17130) · https://seu-e.cat/ca/web/lapera/govern-obert-i-transparencia
  492 documents, 281 amb text, 16 per OCR, **1 pàgines pendents** · actes-de-ple 144, planejament-rpuc 42, pressupost 26, calendaris-padrons 24, ordenances-reguladores 14
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Perafita** (08160) · https://seu-e.cat/ca/web/perafita/govern-obert-i-transparencia
  161 documents, 55 amb text, 0 per OCR, **494 pàgines pendents** · planejament-rpuc 55
  portal: cap secció no declara data d'actualització
- **Perafort** (43103) · https://seu-e.cat/ca/web/perafort/govern-obert-i-transparencia
  301 documents, 81 amb text, 0 per OCR · planejament-rpuc 81
  portal: cap secció no declara data d'actualització
- **Peralada** (17132) · https://seu-e.cat/ca/web/peralada/govern-obert-i-transparencia
  363 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Peramola** (25165) · https://seu-e.cat/ca/web/peramola/govern-obert-i-transparencia
  529 documents, 384 amb text, 22 per OCR, **9 pàgines pendents** · actes-de-ple 151, planejament-rpuc 51, convenis-col-laboracio 24, pressupost 17, calendaris-padrons 13
  portal: la data més recent és 2026-12-13, però 7 de 37 seccions amb data són d'abans del 2019
- **Perelló** (43104) · https://seu-e.cat/ca/web/elperello/govern-obert-i-transparencia
  231 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Piera** (08161) · https://seu-e.cat/ca/web/piera/govern-obert-i-transparencia
  344 documents, 78 amb text, 0 per OCR, **714 pàgines pendents** · planejament-rpuc 78
  portal: cap secció no declara data d'actualització
- **Piles** (43105) · https://seu-e.cat/ca/web/lespiles/govern-obert-i-transparencia
  421 documents, 228 amb text, 10 per OCR, **9 pàgines pendents** · actes-de-ple 114, planejament-rpuc 39, pressupost 11, ordenances-reguladores 7, calendaris-padrons 6
  portal: la data més recent és 2026-12-13, però 6 de 63 seccions amb data són d'abans del 2019
- **Pineda de Mar** (08163) · https://seu-e.cat/ca/web/pinedademar/govern-obert-i-transparencia
  303 documents, 110 amb text, 0 per OCR, **320 pàgines pendents** · planejament-rpuc 110
  portal: cap secció no declara data d'actualització
- **Pinell de Brai** (43106) · https://seu-e.cat/ca/web/pinelldebrai/govern-obert-i-transparencia
  195 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Pinell de Solsonès** (25166) · https://seu-e.cat/ca/web/pinelldesolsones/govern-obert-i-transparencia
  356 documents, 263 amb text, 12 per OCR · actes-de-ple 165, planejament-rpuc 57, pressupost 17, calendaris-padrons 9, convenis-col-laboracio 7
  portal: la data més recent és 2026-12-13, però 3 de 34 seccions amb data són d'abans del 2019
- **Pinós** (25167) · https://seu-e.cat/ca/web/pinos/govern-obert-i-transparencia
  555 documents, 248 amb text, 9 per OCR · actes-de-ple 146, planejament-rpuc 60, pressupost 18, convenis-col-laboracio 11, calendaris-padrons 9
  portal: la data més recent és 2026-12-13, però 2 de 32 seccions amb data són d'abans del 2019
- **Pira** (43107) · https://seu-e.cat/ca/web/pira/govern-obert-i-transparencia
  174 documents, 38 amb text, 0 per OCR · planejament-rpuc 38
  portal: cap secció no declara data d'actualització
- **Pla de Santa Maria** (43108) · https://seu-e.cat/ca/web/pladesantamaria/govern-obert-i-transparencia
  170 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Pla del Penedès** (08164) · https://seu-e.cat/ca/web/elpladelpenedes/govern-obert-i-transparencia
  1167 documents, 747 amb text, 71 per OCR, **440 pàgines pendents** · actes-de-ple 178, pressupost 160, planejament-rpuc 97, calendaris-padrons 53, ordenances-reguladores 47
  portal: la data més recent és 2026-12-13, però 0 de 107 seccions amb data són d'abans del 2019
- **Planes d'Hostoles** (17133) · https://seu-e.cat/ca/web/lesplanesdhostoles/govern-obert-i-transparencia
  1399 documents, 1180 amb text, 56 per OCR · calendaris-padrons 177, pressupost 120, actes-de-ple 115, ordenances-reguladores 83, convenis-col-laboracio 48
  portal: la data més recent és 2026-12-13, però 5 de 91 seccions amb data són d'abans del 2019
- **Planoles** (17134) · https://seu-e.cat/ca/web/planoles/govern-obert-i-transparencia
  640 documents, 342 amb text, 16 per OCR · actes-de-ple 165, planejament-rpuc 41, convenis-col-laboracio 40, pressupost 26, ordenances-reguladores 24
  portal: la data més recent és 2026-12-13, però 3 de 44 seccions amb data són d'abans del 2019
- **Plans de Sió** (25911) · https://seu-e.cat/ca/web/elsplansdesio/govern-obert-i-transparencia
  256 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Poal** (25168) · https://seu-e.cat/ca/web/elpoal/govern-obert-i-transparencia
  85 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Pobla de Cérvoles** (25169) · https://seu-e.cat/ca/web/lapobladecervoles/govern-obert-i-transparencia
  225 documents, 184 amb text, 3 per OCR · actes-de-ple 88, planejament-rpuc 49, pressupost 18, calendaris-padrons 13, ordenances-reguladores 13
  portal: la data més recent és 2026-12-13, però 10 de 41 seccions amb data són d'abans del 2019
- **Pobla de Claramunt** (08165) · https://seu-e.cat/ca/web/lapobladeclaramunt/govern-obert-i-transparencia
  2030 documents, 1022 amb text, 8 per OCR, **459 pàgines pendents** · actes-de-ple 206, pressupost 205, convocatories-personal 100, ordenances-reguladores 90, planejament-rpuc 85
  portal: la data més recent és 2026-12-13, però 0 de 87 seccions amb data són d'abans del 2019
- **Pobla de Lillet** (08166) · https://seu-e.cat/ca/web/lapobladelillet/govern-obert-i-transparencia
  1063 documents, 740 amb text, 50 per OCR, **141 pàgines pendents** · pressupost 144, actes-de-ple 92, convocatories-personal 77, ordenances-reguladores 74, planejament-rpuc 72
  portal: la data més recent és 2026-12-13, però 1 de 79 seccions amb data són d'abans del 2019
- **Pobla de Mafumet** (43109) · https://seu-e.cat/ca/web/lapoblademafumet/govern-obert-i-transparencia
  165 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Pobla de Massaluca** (43110) · https://seu-e.cat/ca/web/lapoblademassaluca/govern-obert-i-transparencia
  162 documents, 66 amb text, 1 per OCR · planejament-rpuc 41
  portal: la data més recent és 2026-12-13, però 11 de 73 seccions amb data són d'abans del 2019
- **Pobla de Montornès** (43111) · https://seu-e.cat/ca/web/poblademontornes/govern-obert-i-transparencia
  393 documents, 36 amb text, 0 per OCR · planejament-rpuc 36
  portal: cap secció no declara data d'actualització
- **Pobla de Segur** (25171) · https://seu-e.cat/ca/web/lapobladesegur/govern-obert-i-transparencia
  166 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Poboleda** (43112) · https://seu-e.cat/ca/web/poboleda/govern-obert-i-transparencia
  464 documents, 309 amb text, 11 per OCR · actes-de-ple 105, planejament-rpuc 37, pressupost 10, calendaris-padrons 6, convenis-col-laboracio 5
  portal: la data més recent és 2026-12-13, però 0 de 68 seccions amb data són d'abans del 2019
- **Polinyà** (08167) · https://seu-e.cat/ca/web/polinya/govern-obert-i-transparencia
  193 documents, 91 amb text, 0 per OCR, **615 pàgines pendents** · planejament-rpuc 91
  portal: cap secció no declara data d'actualització
- **Pont d'Armentera** (43113) · https://seu-e.cat/ca/web/elpontdarmentera/govern-obert-i-transparencia
  115 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Pont de Bar** (25030) · https://seu-e.cat/ca/web/elpontdebar/govern-obert-i-transparencia
  279 documents, 168 amb text, 24 per OCR · actes-de-ple 74, planejament-rpuc 40, convenis-col-laboracio 24, pressupost 15, calendaris-padrons 9
  portal: la data més recent és 2026-12-13, però 23 de 53 seccions amb data són d'abans del 2019
- **Pont de Molins** (17135) · https://seu-e.cat/ca/web/pontdemolins/govern-obert-i-transparencia
  291 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Pont de Suert** (25173) · https://seu-e.cat/ca/web/elpontdesuert/govern-obert-i-transparencia
  166 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Pont de Vilomara i Rocafort** (08182) · https://seu-e.cat/ca/web/elpontdevilomarairocafort/govern-obert-i-transparencia
  1593 documents, 737 amb text, 86 per OCR, **445 pàgines pendents** · pressupost 112, ordenances-reguladores 111, convenis-col-laboracio 78, planejament-rpuc 78, calendaris-padrons 60
  portal: la data més recent és 2026-12-13, però 26 de 83 seccions amb data són d'abans del 2019
- **Pontils** (43141) · https://seu-e.cat/ca/web/pontils/govern-obert-i-transparencia
  341 documents, 195 amb text, 7 per OCR, **6 pàgines pendents** · actes-de-ple 108, planejament-rpuc 37, pressupost 10, calendaris-padrons 6, ordenances-reguladores 5
  portal: la data més recent és 2026-12-13, però 4 de 61 seccions amb data són d'abans del 2019
- **Pontons** (08168) · https://seu-e.cat/ca/web/pontons/govern-obert-i-transparencia
  325 documents, 98 amb text, 0 per OCR, **1296 pàgines pendents** · planejament-rpuc 98
  portal: cap secció no declara data d'actualització
- **Pontós** (17136) · https://seu-e.cat/ca/web/pontos/govern-obert-i-transparencia
  234 documents, 91 amb text, 0 per OCR · planejament-rpuc 47, calendaris-padrons 17, ordenances-reguladores 16, actes-de-ple 11
  portal: cap secció no declara data d'actualització
- **Ponts** (25172) · https://seu-e.cat/ca/web/ponts/govern-obert-i-transparencia
  177 documents, 60 amb text, 0 per OCR · planejament-rpuc 60
  portal: cap secció no declara data d'actualització
- **Porqueres** (17137) · https://seu-e.cat/ca/web/porqueres/govern-obert-i-transparencia
  319 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Porrera** (43114) · https://seu-e.cat/ca/web/porrera/govern-obert-i-transparencia
  115 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Port de la Selva** (17140) · https://seu-e.cat/ca/web/elportdelaselva/govern-obert-i-transparencia
  1287 documents, 900 amb text, 11 per OCR, **13 pàgines pendents** · pressupost 253, ordenances-reguladores 143, actes-de-ple 137, convocatories-personal 121, calendaris-padrons 60
  portal: la data més recent és 2026-12-13, però 11 de 40 seccions amb data són d'abans del 2019
- **Portbou** (17138) · https://seu-e.cat/ca/web/portbou/govern-obert-i-transparencia
  250 documents, 57 amb text, 0 per OCR · planejament-rpuc 57
  portal: cap secció no declara data d'actualització
- **Portella** (25174) · https://seu-e.cat/ca/web/laportella/govern-obert-i-transparencia
  104 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Pradell de la Teixeta** (43115) · https://seu-e.cat/ca/web/pradelldelateixeta/govern-obert-i-transparencia
  357 documents, 233 amb text, 3 per OCR, **4 pàgines pendents** · actes-de-ple 161, planejament-rpuc 41, pressupost 8, calendaris-padrons 6, ordenances-reguladores 6
  portal: la data més recent és 2026-12-13, però 3 de 53 seccions amb data són d'abans del 2019
- **Prades** (43116) · https://seu-e.cat/ca/web/prades/govern-obert-i-transparencia
  196 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Prat de Comte** (43117) · https://seu-e.cat/ca/web/pratdecomte/govern-obert-i-transparencia
  162 documents, 55 amb text, 1 per OCR, **1 pàgines pendents** · planejament-rpuc 44
  portal: la data més recent és 2026-12-13, però 7 de 67 seccions amb data són d'abans del 2019
- **Prat de Llobregat** (08169) · https://seu-e.cat/ca/web/elpratdellobregat/govern-obert-i-transparencia
  1476 documents, 378 amb text, 0 per OCR, **457 pàgines pendents** · planejament-rpuc 189
  portal: cap secció no declara data d'actualització
- **Pratdip** (43118) · https://seu-e.cat/ca/web/pratdip/govern-obert-i-transparencia
  169 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Prats de Lluçanès** (08171) · https://seu-e.cat/ca/web/pratsdellucanes/govern-obert-i-transparencia
  108 documents, 71 amb text, 0 per OCR · planejament-rpuc 71
  portal: cap secció no declara data d'actualització
- **Prats de Rei** (08170) · https://seu-e.cat/ca/web/elspratsderei/govern-obert-i-transparencia
  863 documents, 565 amb text, 3 per OCR, **549 pàgines pendents** · pressupost 134, actes-de-ple 86, calendaris-padrons 65, planejament-rpuc 58, ordenances-reguladores 51
  portal: la data més recent és 2026-12-13, però 1 de 95 seccions amb data són d'abans del 2019
- **Prats i Sansor** (25175) · https://seu-e.cat/ca/web/pratsisansor/govern-obert-i-transparencia
  1005 documents, 234 amb text, 25 per OCR · actes-de-ple 69, planejament-rpuc 52, pressupost 18, calendaris-padrons 14, ordenances-reguladores 10
  portal: la data més recent és 2026-12-13, però 9 de 44 seccions amb data són d'abans del 2019
- **Preixana** (25176) · https://seu-e.cat/ca/web/preixana/govern-obert-i-transparencia
  115 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Preixens** (25177) · https://seu-e.cat/ca/web/preixens/govern-obert-i-transparencia
  93 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Premià de Dalt** (08230) · https://seu-e.cat/ca/web/premiadedalt/govern-obert-i-transparencia
  220 documents, 89 amb text, 0 per OCR · planejament-rpuc 89
  portal: cap secció no declara data d'actualització
- **Premià de Mar** (08172) · https://seu-e.cat/ca/web/premiademar/govern-obert-i-transparencia
  312 documents, 99 amb text, 0 per OCR, **668 pàgines pendents** · planejament-rpuc 99
  portal: cap secció no declara data d'actualització
- **Preses** (17139) · https://seu-e.cat/ca/web/lespreses/govern-obert-i-transparencia
  1640 documents, 1136 amb text, 18 per OCR · actes-de-ple 135, calendaris-padrons 126, pressupost 100, convenis-col-laboracio 84, ordenances-reguladores 73
  portal: la data més recent és 2026-12-13, però 5 de 88 seccions amb data són d'abans del 2019
- **Prullans** (25179) · https://seu-e.cat/ca/web/prullans/govern-obert-i-transparencia
  740 documents, 208 amb text, 26 per OCR · actes-de-ple 100, planejament-rpuc 49, pressupost 17, calendaris-padrons 15, ordenances-reguladores 11
  portal: la data més recent és 2026-12-13, però 13 de 53 seccions amb data són d'abans del 2019
- **Puig-reig** (08175) · https://seu-e.cat/ca/web/puig-reig/govern-obert-i-transparencia
  272 documents, 74 amb text, 0 per OCR · planejament-rpuc 74
  portal: cap secció no declara data d'actualització
- **Puigcerdà** (17141) · https://puigcerda.eadministracio.cat/
  311 documents, 70 amb text, 0 per OCR · planejament-rpuc 70
  portal: cap secció no declara data d'actualització
- **Puigdàlber** (08174) · https://seu-e.cat/ca/web/puigdalber/govern-obert-i-transparencia
  197 documents, 97 amb text, 0 per OCR · planejament-rpuc 97
  portal: cap secció no declara data d'actualització
- **Puiggròs** (25180) · https://seu-e.cat/ca/web/puiggros/govern-obert-i-transparencia
  241 documents, 178 amb text, 33 per OCR · actes-de-ple 88, planejament-rpuc 49, pressupost 17, calendaris-padrons 16, ordenances-reguladores 7
  portal: la data més recent és 2026-12-13, però 9 de 40 seccions amb data són d'abans del 2019
- **Puigpelat** (43119) · https://seu-e.cat/ca/web/puigpelat/govern-obert-i-transparencia
  174 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Puigverd d'Agramunt** (25181) · https://seu-e.cat/ca/web/puigverdagramunt/govern-obert-i-transparencia
  164 documents, 107 amb text, 3 per OCR · planejament-rpuc 49, actes-de-ple 21, pressupost 17, calendaris-padrons 11, ordenances-reguladores 4
  portal: la data més recent és 2026-12-13, però 2 de 35 seccions amb data són d'abans del 2019
- **Puigverd de Lleida** (25182) · https://seu-e.cat/ca/web/puigverddelleida/govern-obert-i-transparencia
  97 documents, 33 amb text, 0 per OCR · planejament-rpuc 33
  portal: cap secció no declara data d'actualització
- **Pujalt** (08176) · https://seu-e.cat/ca/web/pujalt/govern-obert-i-transparencia
  317 documents, 259 amb text, 38 per OCR · actes-de-ple 135, planejament-rpuc 55, pressupost 24, calendaris-padrons 22, ordenances-reguladores 10
  portal: la data més recent és 2026-12-13, però 0 de 107 seccions amb data són d'abans del 2019
- **Quar** (08177) · https://seu-e.cat/ca/web/laquar/govern-obert-i-transparencia
  243 documents, 180 amb text, 14 per OCR · planejament-rpuc 56, convenis-col-laboracio 26, ordenances-reguladores 25, pressupost 23, calendaris-padrons 22
  portal: la data més recent és 2026-12-13, però 1 de 80 seccions amb data són d'abans del 2019
- **Quart** (17142) · https://seu-e.cat/ca/web/quart/govern-obert-i-transparencia
  172 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Queralbs** (17043) · https://seu-e.cat/ca/web/queralbs/govern-obert-i-transparencia
  510 documents, 234 amb text, 12 per OCR · actes-de-ple 83, planejament-rpuc 41, convenis-col-laboracio 40, pressupost 25, ordenances-reguladores 23
  portal: la data més recent és 2026-12-13, però 1 de 36 seccions amb data són d'abans del 2019
- **Querol** (43120) · https://seu-e.cat/ca/web/querol/govern-obert-i-transparencia
  125 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Rabós** (17143) · https://seu-e.cat/ca/web/rabos/govern-obert-i-transparencia
  229 documents, 118 amb text, 0 per OCR · planejament-rpuc 47, pressupost 25, ordenances-reguladores 24, calendaris-padrons 20, convenis-col-laboracio 2
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Rajadell** (08178) · https://seu-e.cat/ca/web/rajadell/govern-obert-i-transparencia
  244 documents, 62 amb text, 0 per OCR, **863 pàgines pendents** · planejament-rpuc 62
  portal: cap secció no declara data d'actualització
- **Ràpita** (43136) · https://seu-e.cat/ca/web/larapita/govern-obert-i-transparencia
  338 documents, 44 amb text, 0 per OCR · planejament-rpuc 44
  portal: cap secció no declara data d'actualització
- **Rasquera** (43121) · https://seu-e.cat/ca/web/rasquera/govern-obert-i-transparencia
  113 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Regencós** (17144) · https://seu-e.cat/ca/web/regencos/govern-obert-i-transparencia
  414 documents, 266 amb text, 6 per OCR · actes-de-ple 130, planejament-rpuc 43, pressupost 25, calendaris-padrons 21, ordenances-reguladores 18
  portal: la data més recent és 2026-12-13, però 2 de 41 seccions amb data són d'abans del 2019
- **Rellinars** (08179) · https://seu-e.cat/ca/web/rellinars/govern-obert-i-transparencia
  175 documents, 99 amb text, 0 per OCR · planejament-rpuc 99
  portal: cap secció no declara data d'actualització
- **Renau** (43122) · https://seu-e.cat/ca/web/renau/govern-obert-i-transparencia
  396 documents, 247 amb text, 2 per OCR, **2 pàgines pendents** · actes-de-ple 139, planejament-rpuc 37, pressupost 11, calendaris-padrons 8, convenis-col-laboracio 5
  portal: la data més recent és 2026-12-13, però 1 de 80 seccions amb data són d'abans del 2019
- **Reus** (43123) · https://seu-e.cat/ca/web/reus/govern-obert-i-transparencia
  314 documents, 81 amb text, 0 per OCR · planejament-rpuc 81
  portal: cap secció no declara data d'actualització
- **Rialp** (25183) · https://seu-e.cat/ca/web/rialp/govern-obert-i-transparencia
  188 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Riba** (43124) · https://seu-e.cat/ca/web/lariba/govern-obert-i-transparencia
  131 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Riba-roja d'Ebre** (43125) · https://seu-e.cat/ca/web/riba-rojadebre/govern-obert-i-transparencia
  180 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Ribera d'Ondara** (25905) · https://seu-e.cat/ca/web/riberadondara/govern-obert-i-transparencia
  204 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Ribera d'Urgellet** (25185) · https://seu-e.cat/ca/web/riberadurgellet/govern-obert-i-transparencia
  201 documents, 52 amb text, 0 per OCR · planejament-rpuc 52
  portal: cap secció no declara data d'actualització
- **Ribes de Freser** (17145) · https://seu-e.cat/ca/web/ribesdefreser/govern-obert-i-transparencia
  355 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Riells i Viabrea** (17146) · https://seu-e.cat/ca/web/riellsiviabrea/govern-obert-i-transparencia
  453 documents, 59 amb text, 0 per OCR · planejament-rpuc 59
  portal: cap secció no declara data d'actualització
- **Riera de Gaià** (43126) · https://seu-e.cat/ca/web/rieradegaia/govern-obert-i-transparencia
  167 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Riner** (25186) · https://seu-e.cat/ca/web/riner/govern-obert-i-transparencia
  366 documents, 223 amb text, 17 per OCR · actes-de-ple 114, planejament-rpuc 54, pressupost 15, calendaris-padrons 14, convenis-col-laboracio 13
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Ripoll** (17147) · https://seu-e.cat/ca/web/ripoll/govern-obert-i-transparencia
  245 documents, 92 amb text, 0 per OCR · planejament-rpuc 92
  portal: cap secció no declara data d'actualització
- **Ripollet** (08180) · https://seu-e.cat/ca/web/ripollet/govern-obert-i-transparencia
  229 documents, 93 amb text, 0 per OCR, **715 pàgines pendents** · planejament-rpuc 93
  portal: cap secció no declara data d'actualització
- **Riu de Cerdanya** (25913) · https://seu-e.cat/ca/web/riudecerdanya/govern-obert-i-transparencia
  625 documents, 130 amb text, 3 per OCR · planejament-rpuc 49, actes-de-ple 45, pressupost 16, calendaris-padrons 10, ordenances-reguladores 6
  portal: la data més recent és 2026-12-13, però 12 de 42 seccions amb data són d'abans del 2019
- **Riudarenes** (17148) · https://seu-e.cat/ca/web/riudarenes/govern-obert-i-transparencia
  332 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Riudaura** (17149) · https://seu-e.cat/ca/web/riudaura/govern-obert-i-transparencia
  159 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Riudecanyes** (43127) · https://seu-e.cat/ca/web/riudecanyes/govern-obert-i-transparencia
  145 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Riudecols** (43128) · https://seu-e.cat/ca/web/riudecols/govern-obert-i-transparencia
  141 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Riudellots de la Selva** (17150) · https://seu-e.cat/ca/web/riudellotsdelaselva/govern-obert-i-transparencia
  292 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Riudoms** (43129) · https://seu-e.cat/ca/web/riudoms/govern-obert-i-transparencia
  183 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Riumors** (17151) · https://seu-e.cat/ca/web/riumors/govern-obert-i-transparencia
  239 documents, 124 amb text, 1 per OCR · planejament-rpuc 47, pressupost 23, calendaris-padrons 18, ordenances-reguladores 15, actes-de-ple 14
  portal: la data més recent és 2026-12-13, però 2 de 33 seccions amb data són d'abans del 2019
- **Roca del Vallès** (08181) · https://seu-e.cat/ca/web/larocadelvalles/govern-obert-i-transparencia
  670 documents, 214 amb text, 0 per OCR, **1297 pàgines pendents** · planejament-rpuc 107
  portal: cap secció no declara data d'actualització
- **Rocafort de Queralt** (43130) · https://seu-e.cat/ca/web/rocafortdequeralt/govern-obert-i-transparencia
  349 documents, 212 amb text, 3 per OCR, **40 pàgines pendents** · actes-de-ple 119, planejament-rpuc 41, calendaris-padrons 11, pressupost 9, ordenances-reguladores 8
  portal: la data més recent és 2026-12-13, però 5 de 52 seccions amb data són d'abans del 2019
- **Roda de Berà** (43131) · https://seu-e.cat/ca/web/rodadebera/govern-obert-i-transparencia
  233 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Roda de Ter** (08183) · https://seu-e.cat/ca/web/rodadeter/govern-obert-i-transparencia
  136 documents, 65 amb text, 0 per OCR, **1128 pàgines pendents** · planejament-rpuc 65
  portal: cap secció no declara data d'actualització
- **Rodonyà** (43132) · https://seu-e.cat/ca/web/rodonya/govern-obert-i-transparencia
  132 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Roquetes** (43133) · https://seu-e.cat/ca/web/roquetes/govern-obert-i-transparencia
  154 documents, 38 amb text, 0 per OCR · planejament-rpuc 38
  portal: cap secció no declara data d'actualització
- **Roses** (17152) · https://seu-e.cat/ca/web/roses/govern-obert-i-transparencia
  467 documents, 113 amb text, 0 per OCR · planejament-rpuc 113
  portal: cap secció no declara data d'actualització
- **Rosselló** (25189) · https://seu-e.cat/ca/web/rossello/govern-obert-i-transparencia
  207 documents, 48 amb text, 0 per OCR · planejament-rpuc 48
  portal: cap secció no declara data d'actualització
- **Rourell** (43134) · https://seu-e.cat/ca/web/elrourell/govern-obert-i-transparencia
  168 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Rubí** (08184) · https://seu-e.cat/ca/web/rubi/govern-obert-i-transparencia
  194 documents, 89 amb text, 0 per OCR, **265 pàgines pendents** · planejament-rpuc 89
  portal: cap secció no declara data d'actualització
- **Rubió** (08185) · https://seu-e.cat/ca/web/rubio/govern-obert-i-transparencia
  559 documents, 295 amb text, 49 per OCR, **592 pàgines pendents** · actes-de-ple 138, planejament-rpuc 60, pressupost 25, calendaris-padrons 22, ordenances-reguladores 19
  portal: la data més recent és 2026-12-13, però 1 de 98 seccions amb data són d'abans del 2019
- **Rupià** (17153) · https://seu-e.cat/ca/web/rupia/govern-obert-i-transparencia
  379 documents, 228 amb text, 33 per OCR · actes-de-ple 88, planejament-rpuc 43, ordenances-reguladores 41, pressupost 25, calendaris-padrons 16
  portal: la data més recent és 2026-12-13, però 8 de 38 seccions amb data són d'abans del 2019
- **Rupit i Pruit** (08901) · https://seu-e.cat/ca/web/rupitipruit/govern-obert-i-transparencia
  94 documents, 55 amb text, 0 per OCR · planejament-rpuc 54
  portal: la data més recent és 2026-12-13, però 4 de 72 seccions amb data són d'abans del 2019
- **Sabadell** (08187) · https://seu-e.cat/ca/web/sabadell/govern-obert-i-transparencia
  347 documents, 123 amb text, 0 per OCR, **913 pàgines pendents** · planejament-rpuc 123
  portal: cap secció no declara data d'actualització
- **Sagàs** (08188) · https://seu-e.cat/ca/web/sagas/govern-obert-i-transparencia
  187 documents, 168 amb text, 15 per OCR, **66 pàgines pendents** · planejament-rpuc 62, convenis-col-laboracio 27, pressupost 25, calendaris-padrons 22, convocatories-personal 9
  portal: la data més recent és 2026-12-13, però 1 de 90 seccions amb data són d'abans del 2019
- **Salàs de Pallars** (25190) · https://seu-e.cat/ca/web/salasdepallars/govern-obert-i-transparencia
  170 documents, 104 amb text, 0 per OCR · planejament-rpuc 50
  portal: la data més recent és 2026-12-13, però 1 de 54 seccions amb data són d'abans del 2019
- **Saldes** (08190) · https://seu-e.cat/ca/web/saldes/govern-obert-i-transparencia
  214 documents, 135 amb text, 0 per OCR, **565 pàgines pendents** · actes-de-ple 79, planejament-rpuc 56
  portal: cap secció no declara data d'actualització
- **Sales de Llierca** (17154) · https://seu-e.cat/ca/web/salesdellierca/govern-obert-i-transparencia
  221 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: la data més recent és 2026-12-13, però 1 de 35 seccions amb data són d'abans del 2019
- **Sallent** (08191) · https://seu-e.cat/ca/web/sallent/govern-obert-i-transparencia
  536 documents, 95 amb text, 0 per OCR · planejament-rpuc 95
  portal: cap secció no declara data d'actualització
- **Salomó** (43135) · https://seu-e.cat/ca/web/salomo/govern-obert-i-transparencia
  147 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Salou** (43905) · https://seu-e.cat/ca/web/salou/govern-obert-i-transparencia
  432 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Salt** (17155) · https://seu-e.cat/ca/web/salt/govern-obert-i-transparencia
  240 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Sanaüja** (25191) · https://seu-e.cat/ca/web/sanauja/govern-obert-i-transparencia
  100 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Sant Adrià de Besòs** (08194) · https://seu-e.cat/ca/web/santadriadebesos/govern-obert-i-transparencia
  541 documents, 136 amb text, 0 per OCR · planejament-rpuc 136
  portal: cap secció no declara data d'actualització
- **Sant Agustí de Lluçanès** (08195) · https://seu-e.cat/ca/web/santagustidellucanes/govern-obert-i-transparencia
  381 documents, 320 amb text, 61 per OCR, **1 pàgines pendents** · actes-de-ple 121, planejament-rpuc 57, ordenances-reguladores 41, convenis-col-laboracio 37, pressupost 25
  portal: la data més recent és 2026-12-13, però 1 de 101 seccions amb data són d'abans del 2019
- **Sant Andreu de la Barca** (08196) · https://seu-e.cat/ca/web/santandreudelabarca/govern-obert-i-transparencia
  358 documents, 89 amb text, 0 per OCR · planejament-rpuc 89
  portal: cap secció no declara data d'actualització
- **Sant Andreu de Llavaneres** (08197) · https://seu-e.cat/ca/web/santandreudellavaneres/govern-obert-i-transparencia
  315 documents, 95 amb text, 0 per OCR · planejament-rpuc 95
  portal: cap secció no declara data d'actualització
- **Sant Andreu Salou** (17157) · https://seu-e.cat/ca/web/santandreusalou/govern-obert-i-transparencia
  382 documents, 269 amb text, 22 per OCR · actes-de-ple 111, planejament-rpuc 44, pressupost 28, calendaris-padrons 17, ordenances-reguladores 13
  portal: la data més recent és 2026-12-13, però 0 de 93 seccions amb data són d'abans del 2019
- **Sant Aniol de Finestres** (17183) · https://seu-e.cat/ca/web/santanioldefinestres/govern-obert-i-transparencia
  214 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Sant Antoni de Vilamajor** (08198) · https://seu-e.cat/ca/web/santantonidevilamajor/govern-obert-i-transparencia
  220 documents, 93 amb text, 0 per OCR · planejament-rpuc 93
  portal: cap secció no declara data d'actualització
- **Sant Bartomeu del Grau** (08199) · https://seu-e.cat/ca/web/santbartomeudelgrau/govern-obert-i-transparencia
  191 documents, 54 amb text, 0 per OCR · planejament-rpuc 54
  portal: cap secció no declara data d'actualització
- **Sant Boi de Llobregat** (08200) · https://seu-e.cat/ca/web/santboidellobregat/govern-obert-i-transparencia
  774 documents, 188 amb text, 0 per OCR · planejament-rpuc 188
  portal: cap secció no declara data d'actualització
- **Sant Boi de Lluçanès** (08201) · https://seu-e.cat/ca/web/santboidellucanes/govern-obert-i-transparencia
  218 documents, 52 amb text, 0 per OCR · planejament-rpuc 52
  portal: cap secció no declara data d'actualització
- **Sant Cebrià de Vallalta** (08203) · https://seu-e.cat/ca/web/stcebria/govern-obert-i-transparencia
  194 documents, 89 amb text, 0 per OCR · planejament-rpuc 89
  portal: cap secció no declara data d'actualització
- **Sant Celoni** (08202) · https://seu-e.cat/ca/web/santceloni/govern-obert-i-transparencia
  297 documents, 107 amb text, 0 per OCR · planejament-rpuc 107
  portal: cap secció no declara data d'actualització
- **Sant Climent de Llobregat** (08204) · https://seu-e.cat/ca/web/santclimentdellobregat/govern-obert-i-transparencia
  250 documents, 92 amb text, 0 per OCR · planejament-rpuc 92
  portal: cap secció no declara data d'actualització
- **Sant Climent Sescebes** (17158) · https://seu-e.cat/ca/web/santclimentsescebes/govern-obert-i-transparencia
  195 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Sant Cugat del Vallès** (08205) · https://seu-e.cat/ca/web/santcugatdelvalles/govern-obert-i-transparencia
  542 documents, 110 amb text, 0 per OCR · planejament-rpuc 110
  portal: cap secció no declara data d'actualització
- **Sant Cugat Sesgarrigues** (08206) · https://seu-e.cat/ca/web/santcugatsesgarrigues/govern-obert-i-transparencia
  288 documents, 97 amb text, 0 per OCR · planejament-rpuc 97
  portal: cap secció no declara data d'actualització
- **Sant Esteve de la Sarga** (25196) · https://seu-e.cat/ca/web/santestevedelasarga/govern-obert-i-transparencia
  91 documents, 44 amb text, 0 per OCR · planejament-rpuc 44
  portal: la data més recent és 2026-12-13, però 2 de 28 seccions amb data són d'abans del 2019
- **Sant Esteve de Palautordera** (08207) · https://seu-e.cat/ca/web/santestevedepalautordera/govern-obert-i-transparencia
  763 documents, 571 amb text, 10 per OCR · actes-de-ple 129, convocatories-personal 103, planejament-rpuc 89, convocatories-subvencions 46, convenis-col-laboracio 34
  portal: la data més recent és 2026-12-13, però 1 de 56 seccions amb data són d'abans del 2019
- **Sant Esteve Sesrovires** (08208) · https://seu-e.cat/ca/web/santestevesesrovires/govern-obert-i-transparencia
  611 documents, 108 amb text, 0 per OCR · planejament-rpuc 108
  portal: cap secció no declara data d'actualització
- **Sant Feliu de Buixalleu** (17159) · https://seu-e.cat/ca/web/santfeliudebuixalleu/govern-obert-i-transparencia
  287 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Sant Feliu de Codines** (08210) · https://seu-e.cat/ca/web/santfeliudecodines/govern-obert-i-transparencia
  199 documents, 89 amb text, 0 per OCR · planejament-rpuc 89
  portal: cap secció no declara data d'actualització
- **Sant Feliu de Guíxols** (17160) · https://seu-e.cat/ca/web/santfeliudeguixols/govern-obert-i-transparencia
  463 documents, 109 amb text, 0 per OCR · planejament-rpuc 109
  portal: cap secció no declara data d'actualització
- **Sant Feliu de Llobregat** (08211) · https://seu-e.cat/ca/web/sant-feliu-de-llobregat/govern-obert-i-transparencia
  302 documents, 92 amb text, 0 per OCR · planejament-rpuc 92
  portal: cap secció no declara data d'actualització
- **Sant Feliu de Pallerols** (17161) · https://seu-e.cat/ca/web/santfeliudepallerols/govern-obert-i-transparencia
  194 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Sant Feliu Sasserra** (08212) · https://seu-e.cat/ca/web/santfeliusasserra/govern-obert-i-transparencia
  119 documents, 54 amb text, 0 per OCR · planejament-rpuc 54
  portal: cap secció no declara data d'actualització
- **Sant Ferriol** (17162) · https://seu-e.cat/ca/web/santferriol/govern-obert-i-transparencia
  381 documents, 212 amb text, 20 per OCR · actes-de-ple 69, planejament-rpuc 47, pressupost 26, convenis-col-laboracio 25, calendaris-padrons 19
  portal: la data més recent és 2026-12-13, però 1 de 38 seccions amb data són d'abans del 2019
- **Sant Fost de Campsentelles** (08209) · https://seu-e.cat/ca/web/santfostdecampsentelles/govern-obert-i-transparencia
  259 documents, 91 amb text, 0 per OCR · planejament-rpuc 91
  portal: cap secció no declara data d'actualització
- **Sant Fruitós de Bages** (08213) · https://seu-e.cat/ca/web/santfruitosdebages/govern-obert-i-transparencia
  483 documents, 78 amb text, 0 per OCR · planejament-rpuc 78
  portal: cap secció no declara data d'actualització
- **Sant Gregori** (17163) · https://seu-e.cat/ca/web/santgregori/govern-obert-i-transparencia
  308 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Sant Guim de Freixenet** (25192) · https://seu-e.cat/ca/web/santguimdefreixenet/govern-obert-i-transparencia
  115 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Sant Guim de la Plana** (25197) · https://seu-e.cat/ca/web/santguimplana/govern-obert-i-transparencia
  356 documents, 155 amb text, 12 per OCR · actes-de-ple 54, planejament-rpuc 50, pressupost 17, convocatories-personal 13, calendaris-padrons 9
  portal: la data més recent és 2026-12-13, però 8 de 42 seccions amb data són d'abans del 2019
- **Sant Hilari Sacalm** (17164) · https://seu-e.cat/ca/web/santhilarisacalm/govern-obert-i-transparencia
  252 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Sant Hipòlit de Voltregà** (08215) · https://seu-e.cat/ca/web/santhipolitdevoltrega/govern-obert-i-transparencia
  206 documents, 54 amb text, 0 per OCR · planejament-rpuc 54
  portal: cap secció no declara data d'actualització
- **Sant Iscle de Vallalta** (08193) · https://seu-e.cat/ca/web/santiscledevallalta/govern-obert-i-transparencia
  297 documents, 89 amb text, 0 per OCR, **773 pàgines pendents** · planejament-rpuc 89
  portal: cap secció no declara data d'actualització
- **Sant Jaume d'Enveja** (43902) · https://seu-e.cat/ca/web/santjaumedenveja/govern-obert-i-transparencia
  275 documents, 46 amb text, 0 per OCR · planejament-rpuc 46
  portal: cap secció no declara data d'actualització
- **Sant Jaume de Frontanyà** (08216) · https://seu-e.cat/ca/web/santjaumedefrontanya/govern-obert-i-transparencia
  226 documents, 197 amb text, 11 per OCR · actes-de-ple 58, planejament-rpuc 54, pressupost 25, calendaris-padrons 23, convenis-col-laboracio 17
  portal: la data més recent és 2026-12-13, però 10 de 84 seccions amb data són d'abans del 2019
- **Sant Jaume de Llierca** (17165) · https://seu-e.cat/ca/web/santjaumedellierca/govern-obert-i-transparencia
  209 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Sant Jaume dels Domenys** (43137) · https://seu-e.cat/ca/web/santjaumedelsdomenys/govern-obert-i-transparencia
  184 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Sant Joan de les Abadesses** (17167) · https://seu-e.cat/ca/web/santjoandelesabadesses/govern-obert-i-transparencia
  244 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Sant Joan de Mollet** (17168) · https://seu-e.cat/ca/web/santjoandemollet/govern-obert-i-transparencia
  141 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Sant Joan de Vilatorrada** (08218) · https://seu-e.cat/ca/web/santjoandevilatorrada/govern-obert-i-transparencia
  534 documents, 117 amb text, 0 per OCR · planejament-rpuc 117
  portal: cap secció no declara data d'actualització
- **Sant Joan Despí** (08217) · https://seu-e.cat/ca/web/santjoandespi/govern-obert-i-transparencia
  643 documents, 188 amb text, 0 per OCR · planejament-rpuc 188
  portal: cap secció no declara data d'actualització
- **Sant Joan les Fonts** (17185) · https://seu-e.cat/ca/web/santjoanlesfonts/govern-obert-i-transparencia
  242 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Sant Jordi Desvalls** (17166) · https://seu-e.cat/ca/web/santjordidesvalls/govern-obert-i-transparencia
  162 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Sant Julià de Cerdanyola** (08903) · https://seu-e.cat/ca/web/santjuliadecerdanyola/govern-obert-i-transparencia
  521 documents, 355 amb text, 33 per OCR · actes-de-ple 153, planejament-rpuc 60, convenis-col-laboracio 36, calendaris-padrons 25, pressupost 25
  portal: la data més recent és 2026-12-13, però 1 de 88 seccions amb data són d'abans del 2019
- **Sant Julià de Ramis** (17169) · https://seu-e.cat/ca/web/santjuliaderamis/govern-obert-i-transparencia
  276 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Sant Julià de Vilatorta** (08220) · https://seu-e.cat/ca/web/santjuliadevilatorta/govern-obert-i-transparencia
  188 documents, 52 amb text, 0 per OCR · planejament-rpuc 52
  portal: cap secció no declara data d'actualització
- **Sant Julià del Llor i Bonmatí** (17903) · https://seu-e.cat/ca/web/santjuliadellloribonmati/govern-obert-i-transparencia
  238 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Sant Just Desvern** (08221) · https://seu-e.cat/ca/web/santjustdesvern/govern-obert-i-transparencia
  309 documents, 92 amb text, 0 per OCR · planejament-rpuc 92
  portal: cap secció no declara data d'actualització
- **Sant Llorenç d'Hortons** (08222) · https://seu-e.cat/ca/web/santllorencdhortons/govern-obert-i-transparencia
  332 documents, 106 amb text, 0 per OCR · planejament-rpuc 106
  portal: cap secció no declara data d'actualització
- **Sant Llorenç de la Muga** (17171) · https://seu-e.cat/ca/web/santllorencdelamuga/govern-obert-i-transparencia
  815 documents, 642 amb text, 13 per OCR · actes-de-ple 171, planejament-rpuc 43, pressupost 25, calendaris-padrons 18, convocatories-personal 16
  portal: la data més recent és 2026-12-13, però 2 de 39 seccions amb data són d'abans del 2019
- **Sant Llorenç de Morunys** (25193) · https://seu-e.cat/ca/web/santllorencdemorunys/govern-obert-i-transparencia
  135 documents, 52 amb text, 0 per OCR · planejament-rpuc 52
  portal: cap secció no declara data d'actualització
- **Sant Llorenç Savall** (08223) · https://seu-e.cat/ca/web/santllorencsavall/govern-obert-i-transparencia
  228 documents, 90 amb text, 0 per OCR · planejament-rpuc 90
  portal: cap secció no declara data d'actualització
- **Sant Martí d'Albars** (08225) · https://seu-e.cat/ca/web/santmartidalbars/govern-obert-i-transparencia
  142 documents, 75 amb text, 0 per OCR · planejament-rpuc 57
  portal: la data més recent és 2026-12-13, però 1 de 97 seccions amb data són d'abans del 2019
- **Sant Martí de Centelles** (08224) · https://seu-e.cat/ca/web/santmartidecentelles/govern-obert-i-transparencia
  165 documents, 54 amb text, 0 per OCR · planejament-rpuc 54
  portal: cap secció no declara data d'actualització
- **Sant Martí de Llémena** (17172) · https://seu-e.cat/ca/web/santmartidellemena/govern-obert-i-transparencia
  233 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Sant Martí de Riucorb** (25902) · https://seu-e.cat/ca/web/santmartideriucorb/govern-obert-i-transparencia
  89 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Sant Martí de Tous** (08226) · https://seu-e.cat/ca/web/santmartidetous/govern-obert-i-transparencia
  101 documents, 54 amb text, 0 per OCR · planejament-rpuc 54
  portal: cap secció no declara data d'actualització
- **Sant Martí Sarroca** (08227) · https://seu-e.cat/ca/web/santmartisarroca/govern-obert-i-transparencia
  334 documents, 95 amb text, 0 per OCR · planejament-rpuc 95
  portal: cap secció no declara data d'actualització
- **Sant Martí Sesgueioles** (08228) · https://seu-e.cat/ca/web/santmartisesgueioles/govern-obert-i-transparencia
  79 documents, 57 amb text, 0 per OCR · planejament-rpuc 57
  portal: la data més recent és 2026-12-13, però 1 de 104 seccions amb data són d'abans del 2019
- **Sant Martí Vell** (17173) · https://seu-e.cat/ca/web/santmartivell/govern-obert-i-transparencia
  166 documents, 42 amb text, 0 per OCR · planejament-rpuc 41
  portal: la data més recent és 2026-12-13, però 1 de 50 seccions amb data són d'abans del 2019
- **Sant Mateu de Bages** (08229) · https://seu-e.cat/ca/web/santmateudebages/govern-obert-i-transparencia
  415 documents, 58 amb text, 0 per OCR · planejament-rpuc 58
  portal: cap secció no declara data d'actualització
- **Sant Miquel de Campmajor** (17174) · https://seu-e.cat/ca/web/santmiqueldecampmajor/govern-obert-i-transparencia
  236 documents, 47 amb text, 0 per OCR · planejament-rpuc 45
  portal: la data més recent és 2026-12-13, però 0 de 73 seccions amb data són d'abans del 2019
- **Sant Miquel de Fluvià** (17175) · https://seu-e.cat/ca/web/santmiqueldefluvia/govern-obert-i-transparencia
  169 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Sant Mori** (17176) · https://seu-e.cat/ca/web/santmori/govern-obert-i-transparencia
  173 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: la data més recent és 2026-12-13, però 1 de 33 seccions amb data són d'abans del 2019
- **Sant Pau de Segúries** (17177) · https://seu-e.cat/ca/web/santpaudeseguries/govern-obert-i-transparencia
  171 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Sant Pere de Ribes** (08231) · https://seu-e.cat/ca/web/santperederibes/govern-obert-i-transparencia
  341 documents, 95 amb text, 0 per OCR · planejament-rpuc 95
  portal: cap secció no declara data d'actualització
- **Sant Pere de Riudebitlles** (08232) · https://seu-e.cat/ca/web/santperederiudebitlles/govern-obert-i-transparencia
  205 documents, 77 amb text, 0 per OCR · planejament-rpuc 77
  portal: cap secció no declara data d'actualització
- **Sant Pere de Torelló** (08233) · https://seu-e.cat/ca/web/santperedetorello/govern-obert-i-transparencia
  196 documents, 55 amb text, 0 per OCR · planejament-rpuc 55
  portal: cap secció no declara data d'actualització
- **Sant Pere de Vilamajor** (08234) · https://seu-e.cat/ca/web/santperedevilamajor/govern-obert-i-transparencia
  254 documents, 91 amb text, 0 per OCR · planejament-rpuc 91
  portal: cap secció no declara data d'actualització
- **Sant Pere Pescador** (17178) · https://seu-e.cat/ca/web/santperepescador/govern-obert-i-transparencia
  326 documents, 55 amb text, 0 per OCR · planejament-rpuc 55
  portal: cap secció no declara data d'actualització
- **Sant Pere Sallavinera** (08189) · https://seu-e.cat/ca/web/santperesallavinera/govern-obert-i-transparencia
  441 documents, 354 amb text, 4 per OCR, **681 pàgines pendents** · actes-de-ple 211, planejament-rpuc 56, pressupost 25, calendaris-padrons 22, convenis-col-laboracio 21
  portal: la data més recent és 2026-12-13, però 0 de 94 seccions amb data són d'abans del 2019
- **Sant Pol de Mar** (08235) · https://seu-e.cat/ca/web/santpoldemar/govern-obert-i-transparencia
  263 documents, 95 amb text, 0 per OCR · planejament-rpuc 95
  portal: cap secció no declara data d'actualització
- **Sant Quintí de Mediona** (08236) · https://seu-e.cat/ca/web/santquintidemediona/govern-obert-i-transparencia
  256 documents, 95 amb text, 0 per OCR · planejament-rpuc 95
  portal: cap secció no declara data d'actualització
- **Sant Quirze de Besora** (08237) · https://seu-e.cat/ca/web/santquirzedebesora/govern-obert-i-transparencia
  137 documents, 54 amb text, 0 per OCR · planejament-rpuc 54
  portal: cap secció no declara data d'actualització
- **Sant Quirze del Vallès** (08238) · https://seu-e.cat/ca/web/santquirzedelvalles/govern-obert-i-transparencia
  169 documents, 91 amb text, 0 per OCR · planejament-rpuc 91
  portal: cap secció no declara data d'actualització
- **Sant Quirze Safaja** (08239) · https://seu-e.cat/ca/web/santquirzesafaja/govern-obert-i-transparencia
  159 documents, 71 amb text, 0 per OCR · planejament-rpuc 71
  portal: cap secció no declara data d'actualització
- **Sant Ramon** (25194) · https://seu-e.cat/ca/web/santramon/govern-obert-i-transparencia
  128 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Sant Sadurní d'Anoia** (08240) · https://seu-e.cat/ca/web/santsadurnidanoia/govern-obert-i-transparencia
  435 documents, 101 amb text, 0 per OCR · planejament-rpuc 101
  portal: cap secció no declara data d'actualització
- **Sant Sadurní d'Osormort** (08241) · https://seu-e.cat/ca/web/santsadurnidosormort/govern-obert-i-transparencia
  308 documents, 242 amb text, 34 per OCR · actes-de-ple 98, planejament-rpuc 54, pressupost 25, calendaris-padrons 22, convenis-col-laboracio 12
  portal: la data més recent és 2026-12-13, però 18 de 93 seccions amb data són d'abans del 2019
- **Sant Salvador de Guardiola** (08098) · https://seu-e.cat/ca/web/santsalvadordeguardiola/govern-obert-i-transparencia
  291 documents, 56 amb text, 0 per OCR, **1568 pàgines pendents** · planejament-rpuc 56
  portal: cap secció no declara data d'actualització
- **Sant Vicenç de Castellet** (08262) · https://seu-e.cat/ca/web/santvicencdecastellet/govern-obert-i-transparencia
  507 documents, 117 amb text, 0 per OCR · planejament-rpuc 117
  portal: cap secció no declara data d'actualització
- **Sant Vicenç de Montalt** (08264) · https://seu-e.cat/ca/web/santvicencdemontalt/govern-obert-i-transparencia
  256 documents, 95 amb text, 0 per OCR · planejament-rpuc 95
  portal: cap secció no declara data d'actualització
- **Sant Vicenç de Torelló** (08265) · https://seu-e.cat/ca/web/santvicencdetorello/govern-obert-i-transparencia
  212 documents, 54 amb text, 0 per OCR · planejament-rpuc 54
  portal: cap secció no declara data d'actualització
- **Sant Vicenç dels Horts** (08263) · https://seu-e.cat/ca/web/santvicencdelshorts/govern-obert-i-transparencia
  654 documents, 188 amb text, 0 per OCR · planejament-rpuc 188
  portal: cap secció no declara data d'actualització
- **Santa Bàrbara** (43138) · https://seu-e.cat/ca/web/santabarbara/govern-obert-i-transparencia
  158 documents, 38 amb text, 0 per OCR · planejament-rpuc 38
  portal: cap secció no declara data d'actualització
- **Santa Cecília de Voltregà** (08243) · https://seu-e.cat/ca/web/santaceciliadevoltrega/govern-obert-i-transparencia
  366 documents, 299 amb text, 4 per OCR · actes-de-ple 98, planejament-rpuc 57, pressupost 26, calendaris-padrons 22, ordenances-reguladores 17
  portal: la data més recent és 2026-12-13, però 4 de 96 seccions amb data són d'abans del 2019
- **Santa Coloma de Cervelló** (08244) · https://seu-e.cat/ca/web/santacolomadecervello/govern-obert-i-transparencia
  677 documents, 188 amb text, 0 per OCR · planejament-rpuc 188
  portal: cap secció no declara data d'actualització
- **Santa Coloma de Farners** (17180) · https://seu-e.cat/ca/web/santacolomadefarners/govern-obert-i-transparencia
  202 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Santa Coloma de Gramenet** (08245) · https://seu-e.cat/ca/web/santacolomadegramenet/govern-obert-i-transparencia
  355 documents, 136 amb text, 0 per OCR · planejament-rpuc 136
  portal: cap secció no declara data d'actualització
- **Santa Coloma de Queralt** (43139) · https://seu-e.cat/ca/web/santacolomadequeralt/govern-obert-i-transparencia
  171 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Santa Cristina d'Aro** (17181) · https://seu-e.cat/ca/web/santacristinadaro/govern-obert-i-transparencia
  299 documents, 55 amb text, 0 per OCR · planejament-rpuc 55
  portal: cap secció no declara data d'actualització
- **Santa Eugènia de Berga** (08246) · https://seu-e.cat/ca/web/santaeugeniadeberga/govern-obert-i-transparencia
  153 documents, 52 amb text, 0 per OCR · planejament-rpuc 52
  portal: cap secció no declara data d'actualització
- **Santa Eulàlia de Riuprimer** (08247) · https://seu-e.cat/ca/web/santaeulaliaderiuprimer/govern-obert-i-transparencia
  106 documents, 54 amb text, 0 per OCR · planejament-rpuc 54
  portal: cap secció no declara data d'actualització
- **Santa Eulàlia de Ronçana** (08248) · https://seu-e.cat/ca/web/santaeulaliaderoncana/govern-obert-i-transparencia
  196 documents, 95 amb text, 0 per OCR · planejament-rpuc 95
  portal: cap secció no declara data d'actualització
- **Santa Fe del Penedès** (08249) · https://seu-e.cat/ca/web/santafedelpenedes/govern-obert-i-transparencia
  245 documents, 152 amb text, 0 per OCR · planejament-rpuc 97
  portal: la data més recent és 2026-12-13, però 0 de 88 seccions amb data són d'abans del 2019
- **Santa Llogaia d'Àlguema** (17182) · https://seu-e.cat/ca/web/santallogaia/govern-obert-i-transparencia
  272 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Santa Margarida de Montbui** (08250) · https://seu-e.cat/ca/web/santamargaridademontbui/govern-obert-i-transparencia
  456 documents, 104 amb text, 0 per OCR · planejament-rpuc 104
  portal: cap secció no declara data d'actualització
- **Santa Margarida i els Monjos** (08251) · https://seu-e.cat/ca/web/santamargaridaielsmonjos/govern-obert-i-transparencia
  290 documents, 97 amb text, 0 per OCR · planejament-rpuc 97
  portal: cap secció no declara data d'actualització
- **Santa Maria d'Oló** (08258) · https://seu-e.cat/ca/web/santamariadolo/govern-obert-i-transparencia
  189 documents, 31 amb text, 0 per OCR · planejament-rpuc 31
  portal: cap secció no declara data d'actualització
- **Santa Maria de Besora** (08253) · https://seu-e.cat/ca/web/santamariadebesora/govern-obert-i-transparencia
  77 documents, 55 amb text, 0 per OCR · planejament-rpuc 54
  portal: la data més recent és 2026-12-13, però 1 de 45 seccions amb data són d'abans del 2019
- **Santa Maria de Martorelles** (08256) · https://seu-e.cat/ca/web/santamariademartorelles/govern-obert-i-transparencia
  122 documents, 91 amb text, 0 per OCR · planejament-rpuc 91
  portal: cap secció no declara data d'actualització
- **Santa Maria de Merlès** (08255) · https://seu-e.cat/ca/web/santamariademerles/govern-obert-i-transparencia
  81 documents, 59 amb text, 0 per OCR · planejament-rpuc 57
  portal: la data més recent és 2026-12-13, però 0 de 92 seccions amb data són d'abans del 2019
- **Santa Maria de Miralles** (08257) · https://seu-e.cat/ca/web/santamariademiralles/govern-obert-i-transparencia
  374 documents, 293 amb text, 1 per OCR · actes-de-ple 139, planejament-rpuc 54, pressupost 25, calendaris-padrons 23, ordenances-reguladores 15
  portal: la data més recent és 2026-12-13, però 0 de 95 seccions amb data són d'abans del 2019
- **Santa Maria de Palautordera** (08259) · https://seu-e.cat/ca/web/santamariadepalautordera/govern-obert-i-transparencia
  2081 documents, 1656 amb text, 121 per OCR, **83 pàgines pendents** · convenis-col-laboracio 392, ordenances-reguladores 367, actes-de-ple 207, convocatories-personal 184, convocatories-subvencions 128
  portal: la data més recent és 2026-12-13, però 25 de 54 seccions amb data són d'abans del 2019
- **Santa Oliva** (43140) · https://seu-e.cat/ca/web/santaoliva/govern-obert-i-transparencia
  386 documents, 81 amb text, 0 per OCR · planejament-rpuc 81
  portal: cap secció no declara data d'actualització
- **Santa Pau** (17184) · https://seu-e.cat/ca/web/santapau/govern-obert-i-transparencia
  275 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Santa Perpètua de Mogoda** (08260) · https://seu-e.cat/ca/web/santaperpetuademogoda/govern-obert-i-transparencia
  281 documents, 123 amb text, 0 per OCR · planejament-rpuc 123
  portal: cap secció no declara data d'actualització
- **Santa Susanna** (08261) · https://seu-e.cat/ca/web/santasusanna/govern-obert-i-transparencia
  324 documents, 95 amb text, 0 per OCR · planejament-rpuc 95
  portal: cap secció no declara data d'actualització
- **Santpedor** (08192) · https://seu-e.cat/ca/web/santpedor/govern-obert-i-transparencia
  482 documents, 103 amb text, 0 per OCR, **965 pàgines pendents** · planejament-rpuc 103
  portal: cap secció no declara data d'actualització
- **Sarral** (43142) · https://seu-e.cat/ca/web/sarral/govern-obert-i-transparencia
  182 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Sarrià de Ter** (17186) · https://seu-e.cat/ca/web/sarriadeter/govern-obert-i-transparencia
  227 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Sarroca de Bellera** (25201) · https://seu-e.cat/ca/web/sarrocadebellera/govern-obert-i-transparencia
  346 documents, 238 amb text, 49 per OCR, **3 pàgines pendents** · actes-de-ple 122, planejament-rpuc 52, ordenances-reguladores 19, pressupost 17, calendaris-padrons 15
  portal: la data més recent és 2026-12-13, però 2 de 30 seccions amb data són d'abans del 2019
- **Sarroca de Lleida** (25200) · https://seu-e.cat/ca/web/sarrocadelleida/govern-obert-i-transparencia
  71 documents, 34 amb text, 0 per OCR · planejament-rpuc 34
  portal: cap secció no declara data d'actualització
- **Saus, Camallera i Llampaies** (17187) · https://seu-e.cat/ca/web/sauscamalleraillampaies/govern-obert-i-transparencia
  194 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Savallà del Comtat** (43143) · https://seu-e.cat/ca/web/savalladelcomtat/govern-obert-i-transparencia
  302 documents, 146 amb text, 1 per OCR, **7 pàgines pendents** · actes-de-ple 68, planejament-rpuc 43, pressupost 10, calendaris-padrons 6, ordenances-reguladores 5
  portal: la data més recent és 2026-12-13, però 4 de 54 seccions amb data són d'abans del 2019
- **Secuita** (43144) · https://seu-e.cat/ca/web/lasecuita/govern-obert-i-transparencia
  158 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Selva de Mar** (17188) · https://seu-e.cat/ca/web/laselvademar/govern-obert-i-transparencia
  238 documents, 106 amb text, 4 per OCR · planejament-rpuc 43, pressupost 25, calendaris-padrons 17, ordenances-reguladores 8, actes-de-ple 6
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Selva del Camp** (43145) · https://seu-e.cat/ca/web/laselvadelcamp/govern-obert-i-transparencia
  178 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Senan** (43146) · https://seu-e.cat/ca/web/senan/govern-obert-i-transparencia
  243 documents, 123 amb text, 4 per OCR, **6 pàgines pendents** · actes-de-ple 45, planejament-rpuc 37, pressupost 11, calendaris-padrons 6, ordenances-reguladores 6
  portal: la data més recent és 2026-12-13, però 0 de 57 seccions amb data són d'abans del 2019
- **Sénia** (43044) · https://seu-e.cat/ca/web/lasenia/govern-obert-i-transparencia
  131 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Senterada** (25202) · https://seu-e.cat/ca/web/senterada/govern-obert-i-transparencia
  295 documents, 218 amb text, 24 per OCR, **8 pàgines pendents** · actes-de-ple 118, planejament-rpuc 40, pressupost 16, calendaris-padrons 15, convenis-col-laboracio 11
  portal: la data més recent és 2026-12-13, però 8 de 36 seccions amb data són d'abans del 2019
- **Sentiu de Sió** (25035) · https://seu-e.cat/ca/web/lasentiudesio/govern-obert-i-transparencia
  121 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Sentmenat** (08267) · https://seu-e.cat/ca/web/sentmenat/govern-obert-i-transparencia
  184 documents, 89 amb text, 0 per OCR · planejament-rpuc 89
  portal: cap secció no declara data d'actualització
- **Serinyà** (17190) · https://seu-e.cat/ca/web/serinya/govern-obert-i-transparencia
  251 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Seròs** (25204) · https://seu-e.cat/ca/web/seros/govern-obert-i-transparencia
  122 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Serra de Daró** (17191) · https://seu-e.cat/ca/web/serradedaro/govern-obert-i-transparencia
  363 documents, 218 amb text, 5 per OCR · planejament-rpuc 42, actes-de-ple 41, pressupost 27, ordenances-reguladores 21, calendaris-padrons 17
  portal: la data més recent és 2026-12-13, però 11 de 46 seccions amb data són d'abans del 2019
- **Setcases** (17192) · https://seu-e.cat/ca/web/setcases/govern-obert-i-transparencia
  442 documents, 317 amb text, 83 per OCR · actes-de-ple 127, planejament-rpuc 41, convenis-col-laboracio 38, pressupost 26, calendaris-padrons 18
  portal: la data més recent és 2026-12-13, però 2 de 100 seccions amb data són d'abans del 2019
- **Seu d'Urgell** (25203) · https://seu-e.cat/ca/web/laseudurgell/govern-obert-i-transparencia
  255 documents, 51 amb text, 0 per OCR · planejament-rpuc 51
  portal: cap secció no declara data d'actualització
- **Seva** (08269) · https://seu-e.cat/ca/web/seva/govern-obert-i-transparencia
  223 documents, 72 amb text, 0 per OCR · planejament-rpuc 72
  portal: cap secció no declara data d'actualització
- **Sidamon** (25205) · https://seu-e.cat/ca/web/sidamon/govern-obert-i-transparencia
  145 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Sils** (17193) · https://seu-e.cat/ca/web/sils/govern-obert-i-transparencia
  283 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Sitges** (08270) · https://seu-e.cat/ca/web/sitges/govern-obert-i-transparencia
  489 documents, 95 amb text, 0 per OCR · planejament-rpuc 95
  portal: cap secció no declara data d'actualització
- **Siurana** (17052) · https://seu-e.cat/ca/web/siurana/govern-obert-i-transparencia
  296 documents, 170 amb text, 1 per OCR · actes-de-ple 46, planejament-rpuc 43, ordenances-reguladores 27, pressupost 25, calendaris-padrons 18
  portal: la data més recent és 2026-12-13, però 1 de 39 seccions amb data són d'abans del 2019
- **Sobremunt** (08271) · https://seu-e.cat/ca/web/sobremunt/govern-obert-i-transparencia
  431 documents, 344 amb text, 14 per OCR, **8 pàgines pendents** · actes-de-ple 136, ordenances-reguladores 60, planejament-rpuc 57, pressupost 27, convenis-col-laboracio 23
  portal: la data més recent és 2026-12-13, però 1 de 42 seccions amb data són d'abans del 2019
- **Soleràs** (25206) · https://seu-e.cat/ca/web/elsoleras/govern-obert-i-transparencia
  80 documents, 63 amb text, 13 per OCR · planejament-rpuc 50
  portal: la data més recent és 2026-12-13, però 13 de 44 seccions amb data són d'abans del 2019
- **Solivella** (43147) · https://seu-e.cat/ca/web/solivella/govern-obert-i-transparencia
  114 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Solsona** (25207) · https://seu-e.cat/ca/web/solsona/govern-obert-i-transparencia
  391 documents, 70 amb text, 0 per OCR · planejament-rpuc 70
  portal: cap secció no declara data d'actualització
- **Sora** (08272) · https://seu-e.cat/ca/web/sora/govern-obert-i-transparencia
  613 documents, 550 amb text, 30 per OCR · actes-de-ple 120, planejament-rpuc 54, pressupost 27, calendaris-padrons 23, convenis-col-laboracio 20
  portal: la data més recent és 2026-12-13, però 0 de 113 seccions amb data són d'abans del 2019
- **Soriguera** (25208) · https://seu-e.cat/ca/web/soriguera/govern-obert-i-transparencia
  129 documents, 44 amb text, 0 per OCR · planejament-rpuc 44
  portal: cap secció no declara data d'actualització
- **Sort** (25209) · https://seu-e.cat/ca/web/sort/govern-obert-i-transparencia
  173 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Soses** (25210) · https://seu-e.cat/ca/web/soses/govern-obert-i-transparencia
  127 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Subirats** (08273) · https://seu-e.cat/ca/web/subirats/govern-obert-i-transparencia
  463 documents, 101 amb text, 0 per OCR · planejament-rpuc 101
  portal: cap secció no declara data d'actualització
- **Sudanell** (25211) · https://seu-e.cat/ca/web/sudanell/govern-obert-i-transparencia
  89 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Sunyer** (25212) · https://seu-e.cat/ca/web/sunyer/govern-obert-i-transparencia
  117 documents, 89 amb text, 1 per OCR · planejament-rpuc 50, ordenances-reguladores 29, calendaris-padrons 10
  portal: cap secció no declara data d'actualització
- **Súria** (08274) · https://seu-e.cat/ca/web/suria/govern-obert-i-transparencia
  425 documents, 58 amb text, 0 per OCR · planejament-rpuc 58
  portal: cap secció no declara data d'actualització
- **Susqueda** (17194) · https://seu-e.cat/ca/web/susqueda/govern-obert-i-transparencia
  573 documents, 449 amb text, 33 per OCR · actes-de-ple 120, planejament-rpuc 45, ordenances-reguladores 29, pressupost 26, calendaris-padrons 19
  portal: la data més recent és 2026-12-13, però 2 de 99 seccions amb data són d'abans del 2019
- **Tagamanent** (08276) · https://seu-e.cat/ca/web/tagamanent/govern-obert-i-transparencia
  543 documents, 397 amb text, 3 per OCR, **15 pàgines pendents** · actes-de-ple 171, planejament-rpuc 91, ordenances-reguladores 37, pressupost 25, calendaris-padrons 22
  portal: la data més recent és 2026-12-13, però 1 de 34 seccions amb data són d'abans del 2019
- **Talamanca** (08277) · https://seu-e.cat/ca/web/talamanca/govern-obert-i-transparencia
  654 documents, 347 amb text, 28 per OCR · actes-de-ple 153, planejament-rpuc 80, convenis-col-laboracio 30, pressupost 25, calendaris-padrons 22
  portal: la data més recent és 2026-12-13, però 1 de 95 seccions amb data són d'abans del 2019
- **Talarn** (25215) · https://seu-e.cat/ca/web/talarn/govern-obert-i-transparencia
  137 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Talavera** (25216) · https://seu-e.cat/ca/web/talavera/govern-obert-i-transparencia
  402 documents, 164 amb text, 27 per OCR · actes-de-ple 71, planejament-rpuc 50, pressupost 17, calendaris-padrons 9, ordenances-reguladores 6
  portal: la data més recent és 2026-12-13, però 19 de 50 seccions amb data són d'abans del 2019
- **Tallada d'Empordà** (17195) · https://seu-e.cat/ca/web/latalladademporda/govern-obert-i-transparencia
  1088 documents, 524 amb text, 19 per OCR, **9 pàgines pendents** · actes-de-ple 111, ordenances-reguladores 94, pressupost 59, calendaris-padrons 56, planejament-rpuc 43
  portal: la data més recent és 2026-12-13, però 0 de 97 seccions amb data són d'abans del 2019
- **Taradell** (08278) · https://seu-e.cat/ca/web/taradell/govern-obert-i-transparencia
  211 documents, 52 amb text, 0 per OCR · planejament-rpuc 52
  portal: cap secció no declara data d'actualització
- **Tarragona** (43148) · https://seu-e.cat/ca/web/tarragona/govern-obert-i-transparencia
  360 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Tàrrega** (25217) · https://seu-e.cat/ca/web/tarrega/govern-obert-i-transparencia
  168 documents, 62 amb text, 0 per OCR · planejament-rpuc 62
  portal: cap secció no declara data d'actualització
- **Tarrés** (25218) · https://seu-e.cat/ca/web/tarres/govern-obert-i-transparencia
  318 documents, 229 amb text, 11 per OCR · actes-de-ple 126, planejament-rpuc 49, pressupost 18, calendaris-padrons 15, ordenances-reguladores 15
  portal: la data més recent és 2026-12-13, però 9 de 39 seccions amb data són d'abans del 2019
- **Tarroja de Segarra** (25219) · https://seu-e.cat/ca/web/tarrojadesegarra/govern-obert-i-transparencia
  141 documents, 101 amb text, 0 per OCR · planejament-rpuc 50, pressupost 16, calendaris-padrons 14, ordenances-reguladores 12, actes-de-ple 5
  portal: la data més recent és 2026-12-13, però 4 de 31 seccions amb data són d'abans del 2019
- **Tavèrnoles** (08275) · https://seu-e.cat/ca/web/tavernoles/govern-obert-i-transparencia
  534 documents, 388 amb text, 20 per OCR · actes-de-ple 140, planejament-rpuc 54, convocatories-subvencions 47, convenis-col-laboracio 31, ordenances-reguladores 29
  portal: la data més recent és 2026-12-13, però 0 de 102 seccions amb data són d'abans del 2019
- **Tavertet** (08280) · https://seu-e.cat/ca/web/tavertet/govern-obert-i-transparencia
  326 documents, 300 amb text, 31 per OCR · actes-de-ple 91, planejament-rpuc 54, convenis-col-laboracio 25, pressupost 25, calendaris-padrons 22
  portal: la data més recent és 2026-12-13, però 1 de 35 seccions amb data són d'abans del 2019
- **Teià** (08281) · https://seu-e.cat/ca/web/teia/govern-obert-i-transparencia
  284 documents, 90 amb text, 0 per OCR · planejament-rpuc 90
  portal: cap secció no declara data d'actualització
- **Térmens** (25220) · https://seu-e.cat/ca/web/termens/govern-obert-i-transparencia
  70 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Terrades** (17196) · https://seu-e.cat/ca/web/terrades/govern-obert-i-transparencia
  273 documents, 160 amb text, 3 per OCR · planejament-rpuc 43, actes-de-ple 37, ordenances-reguladores 26, pressupost 23, calendaris-padrons 18
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Terrassa** (08279) · https://seuelectronica.terrassa.cat/web/seu/inici
  436 documents, 123 amb text, 0 per OCR · planejament-rpuc 123
  portal: cap secció no declara data d'actualització
- **Tiana** (08282) · https://seu-e.cat/ca/web/tiana/govern-obert-i-transparencia
  912 documents, 736 amb text, 13 per OCR · planejament-rpuc 92
  portal: la data més recent és 2026-12-13, però 0 de 71 seccions amb data són d'abans del 2019
- **Tírvia** (25221) · https://seu-e.cat/ca/web/tirvia/govern-obert-i-transparencia
  282 documents, 183 amb text, 0 per OCR · actes-de-ple 75, planejament-rpuc 52, pressupost 17, calendaris-padrons 15, convocatories-personal 5
  portal: la data més recent és 2026-12-13, però 20 de 51 seccions amb data són d'abans del 2019
- **Tiurana** (25222) · https://seu-e.cat/ca/web/tiurana/govern-obert-i-transparencia
  308 documents, 185 amb text, 13 per OCR · actes-de-ple 83, planejament-rpuc 60, pressupost 17, calendaris-padrons 8, ordenances-reguladores 5
  portal: la data més recent és 2026-12-13, però 10 de 40 seccions amb data són d'abans del 2019
- **Tivenys** (43149) · https://seu-e.cat/ca/web/tivenys/govern-obert-i-transparencia
  175 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Tivissa** (43150) · https://seu-e.cat/ca/web/tivissa/govern-obert-i-transparencia
  220 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Tona** (08283) · https://seu-e.cat/ca/web/tona/govern-obert-i-transparencia
  289 documents, 105 amb text, 0 per OCR, **1859 pàgines pendents** · planejament-rpuc 103
  portal: la data més recent és 2026-12-13, però 7 de 57 seccions amb data són d'abans del 2019
- **Torà** (25223) · https://seu-e.cat/ca/web/tora/govern-obert-i-transparencia
  678 documents, 496 amb text, 2 per OCR, **1580 pàgines pendents** · actes-de-ple 196, planejament-rpuc 49, ordenances-reguladores 35, convocatories-personal 22, pressupost 16
  portal: la data més recent és 2026-12-13, però 5 de 41 seccions amb data són d'abans del 2019
- **Tordera** (08284) · https://seu-e.cat/ca/web/tordera/govern-obert-i-transparencia
  300 documents, 104 amb text, 0 per OCR · planejament-rpuc 104
  portal: cap secció no declara data d'actualització
- **Torelló** (08285) · https://seu-e.cat/ca/web/torello/govern-obert-i-transparencia
  268 documents, 52 amb text, 0 per OCR · planejament-rpuc 52
  portal: cap secció no declara data d'actualització
- **Torms** (25224) · https://seu-e.cat/ca/web/torms/govern-obert-i-transparencia
  245 documents, 201 amb text, 11 per OCR, **11 pàgines pendents** · actes-de-ple 101, planejament-rpuc 50, pressupost 17, calendaris-padrons 15, ordenances-reguladores 3
  portal: la data més recent és 2026-12-13, però 10 de 41 seccions amb data són d'abans del 2019
- **Tornabous** (25225) · https://seu-e.cat/ca/web/tornabous/govern-obert-i-transparencia
  115 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Torre de Cabdella** (25227) · https://seu-e.cat/ca/web/latorredecabdella/govern-obert-i-transparencia
  183 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Torre de Claramunt** (08286) · https://seu-e.cat/ca/web/latorredeclaramunt/govern-obert-i-transparencia
  1372 documents, 794 amb text, 65 per OCR · pressupost 210, convocatories-personal 98, actes-de-ple 83, resultats-personal 77, planejament-rpuc 65
  portal: la data més recent és 2026-12-13, però 1 de 95 seccions amb data són d'abans del 2019
- **Torre de Fontaubella** (43151) · https://seu-e.cat/ca/web/latorredefontaubella/govern-obert-i-transparencia
  341 documents, 199 amb text, 4 per OCR, **4 pàgines pendents** · actes-de-ple 119, planejament-rpuc 37, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 3
  portal: la data més recent és 2026-12-13, però 1 de 62 seccions amb data són d'abans del 2019
- **Torre de l'Espanyol** (43152) · https://seu-e.cat/ca/web/torredelespanyol/govern-obert-i-transparencia
  128 documents, 44 amb text, 0 per OCR · planejament-rpuc 44
  portal: cap secció no declara data d'actualització
- **Torre-serona** (25233) · https://seu-e.cat/ca/web/torreserona/govern-obert-i-transparencia
  159 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Torrebesses** (25226) · https://seu-e.cat/ca/web/torrebesses/govern-obert-i-transparencia
  257 documents, 193 amb text, 5 per OCR · actes-de-ple 83, planejament-rpuc 50, pressupost 16, calendaris-padrons 15, ordenances-reguladores 12
  portal: la data més recent és 2026-12-13, però 7 de 38 seccions amb data són d'abans del 2019
- **Torredembarra** (43153) · https://seu-e.cat/ca/web/torredembarra/govern-obert-i-transparencia
  278 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Torrefarrera** (25228) · https://seu-e.cat/ca/web/torrefarrera/govern-obert-i-transparencia
  135 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Torrefeta i Florejacs** (25907) · https://seu-e.cat/ca/web/torrefetaiflorejacs/govern-obert-i-transparencia
  84 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Torregrossa** (25230) · https://seu-e.cat/ca/web/torregrossa/govern-obert-i-transparencia
  116 documents, 48 amb text, 0 per OCR · planejament-rpuc 48
  portal: cap secció no declara data d'actualització
- **Torrelameu** (25231) · https://seu-e.cat/ca/web/torrelameu/govern-obert-i-transparencia
  111 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Torrelavit** (08287) · https://seu-e.cat/ca/web/torrelavit/govern-obert-i-transparencia
  281 documents, 95 amb text, 0 per OCR · planejament-rpuc 95
  portal: cap secció no declara data d'actualització
- **Torrelles de Foix** (08288) · https://seu-e.cat/ca/web/torrellesdefoix/govern-obert-i-transparencia
  284 documents, 97 amb text, 0 per OCR · planejament-rpuc 97
  portal: cap secció no declara data d'actualització
- **Torrelles de Llobregat** (08289) · https://seu-e.cat/ca/web/torrellesdellobregat/govern-obert-i-transparencia
  199 documents, 89 amb text, 0 per OCR · planejament-rpuc 89
  portal: cap secció no declara data d'actualització
- **Torrent** (17197) · https://seu-e.cat/ca/web/torrent/govern-obert-i-transparencia
  431 documents, 279 amb text, 4 per OCR · actes-de-ple 135, planejament-rpuc 43, pressupost 26, calendaris-padrons 22, ordenances-reguladores 15
  portal: la data més recent és 2026-12-13, però 3 de 38 seccions amb data són d'abans del 2019
- **Torres de Segre** (25232) · https://seu-e.cat/ca/web/torres-de-segre/govern-obert-i-transparencia
  177 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Torroella de Fluvià** (17198) · https://seu-e.cat/ca/web/torroelladefluvia/govern-obert-i-transparencia
  221 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Torroella de Montgrí** (17199) · https://seu-e.cat/ca/web/torroellademontgri/govern-obert-i-transparencia
  355 documents, 109 amb text, 0 per OCR · planejament-rpuc 109
  portal: cap secció no declara data d'actualització
- **Torroja del Priorat** (43154) · https://seu-e.cat/ca/web/torrojadelpriorat/govern-obert-i-transparencia
  116 documents, 40 amb text, 0 per OCR · planejament-rpuc 37
  portal: la data més recent és 2026-12-13, però 1 de 48 seccions amb data són d'abans del 2019
- **Tortellà** (17200) · https://seu-e.cat/ca/web/tortella/govern-obert-i-transparencia
  251 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Tortosa** (43155) · https://seu-e.cat/ca/web/tortosa/govern-obert-i-transparencia
  423 documents, 31 amb text, 0 per OCR · planejament-rpuc 31
  portal: cap secció no declara data d'actualització
- **Toses** (17201) · https://seu-e.cat/ca/web/toses/govern-obert-i-transparencia
  551 documents, 290 amb text, 24 per OCR · actes-de-ple 129, convenis-col-laboracio 45, planejament-rpuc 41, pressupost 26, calendaris-padrons 18
  portal: la data més recent és 2026-12-13, però 3 de 47 seccions amb data són d'abans del 2019
- **Tossa de Mar** (17202) · https://seu-e.cat/ca/web/tossademar/govern-obert-i-transparencia
  485 documents, 53 amb text, 0 per OCR · planejament-rpuc 53
  portal: cap secció no declara data d'actualització
- **Tremp** (25234) · https://seu-e.cat/ca/web/ajuntamentdetremp/govern-obert-i-transparencia
  195 documents, 53 amb text, 0 per OCR · planejament-rpuc 53
  portal: cap secció no declara data d'actualització
- **Ullà** (17204) · https://seu-e.cat/ca/web/ulla/govern-obert-i-transparencia
  178 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Ullastrell** (08290) · https://seu-e.cat/ca/web/ullastrell/govern-obert-i-transparencia
  224 documents, 95 amb text, 0 per OCR · planejament-rpuc 95
  portal: cap secció no declara data d'actualització
- **Ullastret** (17205) · https://seu-e.cat/ca/web/ullastret/govern-obert-i-transparencia
  324 documents, 191 amb text, 2 per OCR · actes-de-ple 67, planejament-rpuc 43, pressupost 26, calendaris-padrons 24, ordenances-reguladores 13
  portal: la data més recent és 2026-12-13, però 1 de 34 seccions amb data són d'abans del 2019
- **Ulldecona** (43156) · https://seu-e.cat/ca/web/ulldecona/govern-obert-i-transparencia
  179 documents, 38 amb text, 0 per OCR · planejament-rpuc 38
  portal: cap secció no declara data d'actualització
- **Ulldemolins** (43157) · https://seu-e.cat/ca/web/ulldemolins/govern-obert-i-transparencia
  125 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Ultramort** (17203) · https://seu-e.cat/ca/web/ultramort/govern-obert-i-transparencia
  537 documents, 376 amb text, 2 per OCR · planejament-rpuc 43, pressupost 26, actes-de-ple 22, calendaris-padrons 20, ordenances-reguladores 8
  portal: la data més recent és 2026-12-13, però 7 de 55 seccions amb data són d'abans del 2019
- **Urús** (17206) · https://seu-e.cat/ca/web/urus/govern-obert-i-transparencia
  908 documents, 376 amb text, 18 per OCR, **1 pàgines pendents** · actes-de-ple 148, planejament-rpuc 54, pressupost 26, calendaris-padrons 24, ordenances-reguladores 14
  portal: la data més recent és 2026-12-13, però 15 de 56 seccions amb data són d'abans del 2019
- **Vacarisses** (08291) · https://seu-e.cat/ca/web/vacarisses/govern-obert-i-transparencia
  347 documents, 89 amb text, 0 per OCR · planejament-rpuc 89
  portal: cap secció no declara data d'actualització
- **Vajol** (17014) · https://seu-e.cat/ca/web/lavajol/govern-obert-i-transparencia
  163 documents, 44 amb text, 0 per OCR · planejament-rpuc 43
  portal: la data més recent és 2026-12-13, però 1 de 34 seccions amb data són d'abans del 2019
- **Vall d'en Bas** (17207) · https://seu-e.cat/ca/web/lavalldenbas/govern-obert-i-transparencia
  277 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Vall de Bianya** (17208) · https://seu-e.cat/ca/web/valldebianya/govern-obert-i-transparencia
  187 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Vall de Boí** (25043) · https://seu-e.cat/ca/web/lavalldeboi/govern-obert-i-transparencia
  153 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Vall de Cardós** (25901) · https://seu-e.cat/ca/web/valldecardos/govern-obert-i-transparencia
  186 documents, 52 amb text, 0 per OCR · planejament-rpuc 52
  portal: cap secció no declara data d'actualització
- **Vall-llobrega** (17209) · https://seu-e.cat/ca/web/vall-llobrega/govern-obert-i-transparencia
  320 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Vallbona d'Anoia** (08292) · https://seu-e.cat/ca/web/vallbonadanoia/govern-obert-i-transparencia
  293 documents, 78 amb text, 0 per OCR · planejament-rpuc 78
  portal: cap secció no declara data d'actualització
- **Vallbona de les Monges** (25238) · https://seu-e.cat/ca/web/vallbonadelesmonges/govern-obert-i-transparencia
  394 documents, 277 amb text, 9 per OCR · actes-de-ple 135, planejament-rpuc 49, pressupost 17, calendaris-padrons 15, ordenances-reguladores 15
  portal: la data més recent és 2026-12-13, però 7 de 42 seccions amb data són d'abans del 2019
- **Vallcebre** (08293) · https://seu-e.cat/ca/web/vallcebre/govern-obert-i-transparencia
  775 documents, 711 amb text, 24 per OCR · actes-de-ple 91, planejament-rpuc 54, convenis-col-laboracio 39, pressupost 25, ordenances-reguladores 24
  portal: la data més recent és 2026-12-13, però 1 de 96 seccions amb data són d'abans del 2019
- **Vallclara** (43158) · https://seu-e.cat/ca/web/vallclara/govern-obert-i-transparencia
  380 documents, 239 amb text, 39 per OCR · actes-de-ple 114, planejament-rpuc 37, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 4
  portal: la data més recent és 2026-12-13, però 8 de 50 seccions amb data són d'abans del 2019
- **Vallfogona de Balaguer** (25240) · https://seu-e.cat/ca/web/vallfogonadebalaguer/govern-obert-i-transparencia
  119 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Vallfogona de Ripollès** (17170) · https://seu-e.cat/ca/web/vallfogonaderipolles/govern-obert-i-transparencia
  468 documents, 308 amb text, 27 per OCR · actes-de-ple 151, planejament-rpuc 41, convenis-col-laboracio 37, pressupost 26, calendaris-padrons 18
  portal: la data més recent és 2026-12-13, però 1 de 49 seccions amb data són d'abans del 2019
- **Vallfogona de Riucorb** (43159) · https://seu-e.cat/ca/web/vallfogonaderiucorb/govern-obert-i-transparencia
  357 documents, 213 amb text, 3 per OCR · actes-de-ple 121, planejament-rpuc 39, pressupost 12, calendaris-padrons 8, ordenances-reguladores 5
  portal: la data més recent és 2026-12-13, però 14 de 48 seccions amb data són d'abans del 2019
- **Vallgorguina** (08294) · https://seu-e.cat/ca/web/vallgorguina/govern-obert-i-transparencia
  163 documents, 91 amb text, 0 per OCR · planejament-rpuc 91
  portal: cap secció no declara data d'actualització
- **Vallirana** (08295) · https://seu-e.cat/ca/web/vallirana/govern-obert-i-transparencia
  197 documents, 89 amb text, 0 per OCR · planejament-rpuc 89
  portal: cap secció no declara data d'actualització
- **Vallmoll** (43160) · https://seu-e.cat/ca/web/vallmoll/govern-obert-i-transparencia
  254 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Vallromanes** (08296) · https://seu-e.cat/ca/web/vallromanes/govern-obert-i-transparencia
  219 documents, 89 amb text, 0 per OCR · planejament-rpuc 89
  portal: cap secció no declara data d'actualització
- **Valls** (43161) · https://seu-e.cat/ca/web/valls/govern-obert-i-transparencia
  320 documents, 84 amb text, 0 per OCR · planejament-rpuc 84
  portal: cap secció no declara data d'actualització
- **Valls d'Aguilar** (25906) · https://seu-e.cat/ca/web/lesvallsdaguilar/govern-obert-i-transparencia
  241 documents, 96 amb text, 31 per OCR · planejament-rpuc 48
  portal: la data més recent és 2026-12-13, però 15 de 42 seccions amb data són d'abans del 2019
- **Valls de Valira** (25239) · https://seu-e.cat/ca/web/lesvallsdevalira/govern-obert-i-transparencia
  201 documents, 48 amb text, 0 per OCR · planejament-rpuc 48
  portal: cap secció no declara data d'actualització
- **Vandellòs i l'Hospitalet de l'Infant** (43162) · https://seu-e.cat/ca/web/vandellosilhospitaletdelinfant/govern-obert-i-transparencia
  376 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Vansa i Fórnols** (25909) · https://seu-e.cat/ca/web/lavansaifornols/govern-obert-i-transparencia
  226 documents, 160 amb text, 24 per OCR · planejament-rpuc 44, convenis-col-laboracio 30, actes-de-ple 26, pressupost 17, ordenances-reguladores 16
  portal: la data més recent és 2026-12-13, però 7 de 36 seccions amb data són d'abans del 2019
- **Veciana** (08297) · https://seu-e.cat/ca/web/veciana/govern-obert-i-transparencia
  593 documents, 300 amb text, 37 per OCR · actes-de-ple 97, ordenances-reguladores 73, planejament-rpuc 60, pressupost 25, calendaris-padrons 22
  portal: la data més recent és 2026-12-13, però 0 de 73 seccions amb data són d'abans del 2019
- **Vendrell** (43163) · https://seu-e.cat/ca/web/elvendrell/govern-obert-i-transparencia
  463 documents, 107 amb text, 0 per OCR · planejament-rpuc 107
  portal: cap secció no declara data d'actualització
- **Ventalló** (17210) · https://seu-e.cat/ca/web/ventallo/govern-obert-i-transparencia
  188 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Verdú** (25242) · https://seu-e.cat/ca/web/verdu/govern-obert-i-transparencia
  88 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Verges** (17211) · https://seu-e.cat/ca/web/verges/govern-obert-i-transparencia
  192 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Vespella de Gaià** (43164) · https://seu-e.cat/ca/web/vespelladegaia/govern-obert-i-transparencia
  213 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Vic** (08298) · https://seu-e.cat/ca/web/vic/govern-obert-i-transparencia
  290 documents, 112 amb text, 0 per OCR · planejament-rpuc 112
  portal: cap secció no declara data d'actualització
- **Vidrà** (17212) · https://seu-e.cat/ca/web/vidra/govern-obert-i-transparencia
  488 documents, 414 amb text, 12 per OCR · actes-de-ple 189, planejament-rpuc 54, calendaris-padrons 25, pressupost 25, convenis-col-laboracio 12
  portal: la data més recent és 2026-12-13, però 9 de 42 seccions amb data són d'abans del 2019
- **Vidreres** (17213) · https://seu-e.cat/ca/web/vidreres/govern-obert-i-transparencia
  251 documents, 92 amb text, 0 per OCR · planejament-rpuc 92
  portal: cap secció no declara data d'actualització
- **Vielha e Mijaran** (25243) · https://seu-e.cat/ca/web/vielhaemijaran/govern-obert-i-transparencia
  233 documents, 38 amb text, 0 per OCR · planejament-rpuc 38
  portal: cap secció no declara data d'actualització
- **Vila-rodona** (43170) · https://seu-e.cat/ca/web/vila-rodona/govern-obert-i-transparencia
  168 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Vila-sacra** (17230) · https://seu-e.cat/ca/web/vila-sacra/govern-obert-i-transparencia
  275 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Vila-sana** (25252) · https://seu-e.cat/ca/web/vila-sana/govern-obert-i-transparencia
  134 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Vila-seca** (43171) · https://seu-e.cat/ca/web/vilaseca/govern-obert-i-transparencia
  426 documents, 96 amb text, 0 per OCR · planejament-rpuc 96
  portal: cap secció no declara data d'actualització
- **Vilabella** (43165) · https://seu-e.cat/ca/web/vilabella/govern-obert-i-transparencia
  155 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Vilabertran** (17214) · https://seu-e.cat/ca/web/vilabertran/govern-obert-i-transparencia
  211 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Vilablareix** (17215) · https://seu-e.cat/ca/web/vilablareix/govern-obert-i-transparencia
  250 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Vilada** (08299) · https://seu-e.cat/ca/web/vilada/govern-obert-i-transparencia
  118 documents, 56 amb text, 0 per OCR · planejament-rpuc 56
  portal: cap secció no declara data d'actualització
- **Viladamat** (17217) · https://seu-e.cat/ca/web/viladamat/govern-obert-i-transparencia
  165 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Viladasens** (17216) · https://seu-e.cat/ca/web/viladasens/govern-obert-i-transparencia
  349 documents, 242 amb text, 2 per OCR · actes-de-ple 124, planejament-rpuc 41, pressupost 27, calendaris-padrons 23, ordenances-reguladores 13
  portal: cap secció no declara data d'actualització
- **Viladecans** (08301) · https://seu-e.cat/ca/web/viladecans/govern-obert-i-transparencia
  359 documents, 92 amb text, 0 per OCR · planejament-rpuc 92
  portal: cap secció no declara data d'actualització
- **Viladecavalls** (08300) · https://seu-e.cat/ca/web/viladecavalls/govern-obert-i-transparencia
  295 documents, 89 amb text, 0 per OCR · planejament-rpuc 89
  portal: cap secció no declara data d'actualització
- **Vilademuls** (17218) · https://seu-e.cat/ca/web/vilademuls/govern-obert-i-transparencia
  308 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Viladrau** (17220) · https://seu-e.cat/ca/web/viladrau/govern-obert-i-transparencia
  123 documents, 54 amb text, 0 per OCR · planejament-rpuc 54
  portal: cap secció no declara data d'actualització
- **Vilafant** (17221) · https://seu-e.cat/ca/web/vilafant/govern-obert-i-transparencia
  246 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Vilafranca del Penedès** (08305) · https://seu-e.cat/ca/web/vilafrancadelpenedes/govern-obert-i-transparencia
  330 documents, 95 amb text, 0 per OCR · planejament-rpuc 95
  portal: cap secció no declara data d'actualització
- **Vilagrassa** (25244) · https://seu-e.cat/ca/web/vilagrassa/govern-obert-i-transparencia
  126 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Vilajuïga** (17223) · https://seu-e.cat/ca/web/vilajuiga/govern-obert-i-transparencia
  235 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Vilalba dels Arcs** (43175) · https://seu-e.cat/ca/web/vilalbadelsarcs/govern-obert-i-transparencia
  156 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Vilalba Sasserra** (08306) · https://seu-e.cat/ca/web/vilalbasasserra/govern-obert-i-transparencia
  181 documents, 91 amb text, 0 per OCR · planejament-rpuc 91
  portal: cap secció no declara data d'actualització
- **Vilaller** (25245) · https://seu-e.cat/ca/web/vilaller/govern-obert-i-transparencia
  92 documents, 40 amb text, 0 per OCR · planejament-rpuc 40
  portal: cap secció no declara data d'actualització
- **Vilallonga de Ter** (17224) · https://seu-e.cat/ca/web/vilallongadeter/govern-obert-i-transparencia
  203 documents, 41 amb text, 0 per OCR · planejament-rpuc 41
  portal: cap secció no declara data d'actualització
- **Vilallonga del Camp** (43166) · https://seu-e.cat/ca/web/vilallongadelcamp/govern-obert-i-transparencia
  180 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Vilamacolum** (17225) · https://seu-e.cat/ca/web/vilamacolum/govern-obert-i-transparencia
  186 documents, 43 amb text, 0 per OCR · planejament-rpuc 43
  portal: cap secció no declara data d'actualització
- **Vilamalla** (17226) · https://seu-e.cat/ca/web/vilamalla/govern-obert-i-transparencia
  261 documents, 45 amb text, 0 per OCR · planejament-rpuc 45
  portal: cap secció no declara data d'actualització
- **Vilamaniscle** (17227) · https://seu-e.cat/ca/web/vilamaniscle/govern-obert-i-transparencia
  296 documents, 158 amb text, 0 per OCR · actes-de-ple 56, planejament-rpuc 43, pressupost 20, calendaris-padrons 18, ordenances-reguladores 11
  portal: la data més recent és 2026-12-13, però 1 de 33 seccions amb data són d'abans del 2019
- **Vilamòs** (25247) · https://seu-e.cat/ca/web/vilamos/govern-obert-i-transparencia
  483 documents, 284 amb text, 0 per OCR · pressupost 126, actes-de-ple 85, planejament-rpuc 41, calendaris-padrons 15, ordenances-reguladores 11
  portal: la data més recent és 2026-12-13, però 3 de 34 seccions amb data són d'abans del 2019
- **Vilanant** (17228) · https://seu-e.cat/ca/web/vilanant/govern-obert-i-transparencia
  205 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Vilanova d'Escornalbou** (43167) · https://seu-e.cat/ca/web/vilanovadescornalbou/govern-obert-i-transparencia
  148 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Vilanova de Bellpuig** (25248) · https://seu-e.cat/ca/web/vilanovadebellpuig/govern-obert-i-transparencia
  151 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Vilanova de l'Aguda** (25249) · https://seu-e.cat/ca/web/vilanovadelaguda/govern-obert-i-transparencia
  260 documents, 180 amb text, 47 per OCR · actes-de-ple 87, planejament-rpuc 49, pressupost 18, calendaris-padrons 15, ordenances-reguladores 8
  portal: la data més recent és 2026-12-13, però 7 de 37 seccions amb data són d'abans del 2019
- **Vilanova de la Barca** (25254) · https://seu-e.cat/ca/web/vilanovadelabarca/govern-obert-i-transparencia
  145 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Vilanova de Meià** (25250) · https://seu-e.cat/ca/web/vilanovademeia/govern-obert-i-transparencia
  78 documents, 50 amb text, 0 per OCR · planejament-rpuc 50
  portal: cap secció no declara data d'actualització
- **Vilanova de Prades** (43168) · https://seu-e.cat/ca/web/vilanovadeprades/govern-obert-i-transparencia
  519 documents, 343 amb text, 17 per OCR, **45 pàgines pendents** · actes-de-ple 132, planejament-rpuc 37, pressupost 11, calendaris-padrons 6, ordenances-reguladores 6
  portal: la data més recent és 2026-12-13, però 9 de 48 seccions amb data són d'abans del 2019
- **Vilanova de Sau** (08303) · https://seu-e.cat/ca/web/vilanovadesau/govern-obert-i-transparencia
  162 documents, 54 amb text, 0 per OCR · planejament-rpuc 52
  portal: la data més recent és 2026-12-13, però 0 de 77 seccions amb data són d'abans del 2019
- **Vilanova de Segrià** (25251) · https://seu-e.cat/ca/web/vilanovadesegria/govern-obert-i-transparencia
  218 documents, 47 amb text, 0 per OCR · planejament-rpuc 47
  portal: cap secció no declara data d'actualització
- **Vilanova del Camí** (08302) · https://seu-e.cat/ca/web/vilanovadelcami/govern-obert-i-transparencia
  553 documents, 86 amb text, 0 per OCR · planejament-rpuc 86
  portal: cap secció no declara data d'actualització
- **Vilanova del Vallès** (08902) · https://seu-e.cat/ca/web/vilanovadelvalles/govern-obert-i-transparencia
  248 documents, 89 amb text, 0 per OCR · planejament-rpuc 89
  portal: cap secció no declara data d'actualització
- **Vilanova i la Geltrú** (08307) · https://seu-e.cat/ca/web/vilanovailageltru/govern-obert-i-transparencia
  341 documents, 95 amb text, 0 per OCR · planejament-rpuc 95
  portal: cap secció no declara data d'actualització
- **Vilaplana** (43169) · https://seu-e.cat/ca/web/vilaplana/govern-obert-i-transparencia
  134 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Vilassar de Dalt** (08214) · https://seu-e.cat/ca/web/vilassardedalt/govern-obert-i-transparencia
  247 documents, 91 amb text, 0 per OCR · planejament-rpuc 91
  portal: cap secció no declara data d'actualització
- **Vilassar de Mar** (08219) · https://seu-e.cat/ca/web/vilassardemar/govern-obert-i-transparencia
  292 documents, 95 amb text, 0 per OCR · planejament-rpuc 95
  portal: cap secció no declara data d'actualització
- **Vilaür** (17222) · https://seu-e.cat/ca/web/vilaur/govern-obert-i-transparencia
  401 documents, 265 amb text, 3 per OCR · actes-de-ple 151, planejament-rpuc 42, pressupost 26, ordenances-reguladores 20, calendaris-padrons 17
  portal: la data més recent és 2026-12-13, però 1 de 31 seccions amb data són d'abans del 2019
- **Vilaverd** (43172) · https://seu-e.cat/ca/web/vilaverd/govern-obert-i-transparencia
  215 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Vilella Alta** (43173) · https://seu-e.cat/ca/web/lavilellaalta/govern-obert-i-transparencia
  236 documents, 119 amb text, 3 per OCR · actes-de-ple 52, planejament-rpuc 41, pressupost 8, calendaris-padrons 6, convenis-col-laboracio 3
  portal: la data més recent és 2026-12-13, però 7 de 38 seccions amb data són d'abans del 2019
- **Vilella Baixa** (43174) · https://seu-e.cat/ca/web/lavilellabaixa/govern-obert-i-transparencia
  223 documents, 118 amb text, 2 per OCR · planejament-rpuc 41, actes-de-ple 38, ordenances-reguladores 14, pressupost 11, calendaris-padrons 6
  portal: la data més recent és 2026-12-13, però 4 de 44 seccions amb data són d'abans del 2019
- **Vilobí d'Onyar** (17233) · https://seu-e.cat/ca/web/vilobidonyar/govern-obert-i-transparencia
  272 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització
- **Vilobí del Penedès** (08304) · https://seu-e.cat/ca/web/vilobidelpenedes/govern-obert-i-transparencia
  215 documents, 97 amb text, 0 per OCR · planejament-rpuc 97
  portal: cap secció no declara data d'actualització
- **Vilopriu** (17232) · https://seu-e.cat/ca/web/vilopriu/govern-obert-i-transparencia
  352 documents, 202 amb text, 0 per OCR · actes-de-ple 107, planejament-rpuc 43, pressupost 26, calendaris-padrons 16, ordenances-reguladores 6
  portal: la data més recent és 2026-12-13, però 1 de 33 seccions amb data són d'abans del 2019
- **Vilosell** (25253) · https://seu-e.cat/ca/web/elvilosell/govern-obert-i-transparencia
  310 documents, 245 amb text, 0 per OCR · actes-de-ple 142, planejament-rpuc 49, pressupost 18, calendaris-padrons 16, ordenances-reguladores 11
  portal: la data més recent és 2026-12-13, però 10 de 41 seccions amb data són d'abans del 2019
- **Vimbodí i Poblet** (43176) · https://seu-e.cat/ca/web/vimbodiipoblet/govern-obert-i-transparencia
  160 documents, 37 amb text, 0 per OCR · planejament-rpuc 37
  portal: cap secció no declara data d'actualització
- **Vinaixa** (25255) · https://seu-e.cat/ca/web/vinaixa/govern-obert-i-transparencia
  84 documents, 49 amb text, 0 per OCR · planejament-rpuc 49
  portal: cap secció no declara data d'actualització
- **Vinebre** (43177) · https://seu-e.cat/ca/web/vinebre/govern-obert-i-transparencia
  116 documents, 44 amb text, 0 per OCR · planejament-rpuc 44
  portal: cap secció no declara data d'actualització
- **Vinyols i els Arcs** (43178) · https://seu-e.cat/ca/web/vinyolsielsarcs/govern-obert-i-transparencia
  199 documents, 35 amb text, 0 per OCR · planejament-rpuc 35
  portal: cap secció no declara data d'actualització
- **Viver i Serrateix** (08308) · https://seu-e.cat/ca/web/viveriserrateix/govern-obert-i-transparencia
  81 documents, 58 amb text, 0 per OCR · planejament-rpuc 57
  portal: la data més recent és 2026-12-13, però 1 de 88 seccions amb data són d'abans del 2019
- **Xerta** (43052) · https://seu-e.cat/ca/web/xerta/govern-obert-i-transparencia
  180 documents, 39 amb text, 0 per OCR · planejament-rpuc 39
  portal: cap secció no declara data d'actualització

