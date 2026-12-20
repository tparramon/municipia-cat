# OCR pendent

Generat per `npm run informa:ocr` (municipia-cat-ops). No s'edita a mà.

**2157 documents** de **348 municipis** tenen fulls sense
llegir: **13209 pàgines** en total. La resta del corpus ja té text.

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
| Riudarenes | 17148 | 13 | 803 | 33 |
| Pla de Santa Maria | 43108 | 17 | 701 | 167 |
| Sant Jaume dels Domenys | 43137 | 7 | 610 | 119 |
| Olivella | 08148 | 8 | 605 | 203 |
| Sant Julià de Vilatorta | 08220 | 5 | 533 | 96 |
| Vinyols i els Arcs | 43178 | 7 | 486 | 107 |
| Viladrau | 17220 | 5 | 439 | 22 |
| Torelló | 08285 | 35 | 433 | 580 |
| Sant Pere Pescador | 17178 | 7 | 396 | 47 |
| Taradell | 08278 | 4 | 379 | 534 |
| Masies de Voltregà | 08117 | 4 | 374 | 216 |
| Bagà | 08016 | 4 | 339 | 171 |
| Sant Quirze de Besora | 08237 | 2 | 334 | 212 |
| Caldes d'Estrac | 08032 | 2 | 273 | 128 |
| Llorenç del Penedès | 43074 | 5 | 257 | 202 |
| Folgueroles | 08083 | 5 | 218 | 276 |
| Bigues i Riells del Fai | 08023 | 2 | 216 | 132 |
| Albinyana | 43002 | 9 | 207 | 135 |
| Cardedeu | 08046 | 5 | 199 | 139 |
| Puig-reig | 08175 | 1 | 193 | 163 |
| Tona | 08283 | 16 | 182 | 915 |
| Calaf | 08031 | 5 | 178 | 186 |
| Granollers | 08096 | 7 | 176 | 450 |
| Palamós i Sant Joan | 17118 | 3 | 159 | 90 |
| Riells i Viabrea | 17146 | 2 | 150 | 76 |
| Pobla de Claramunt | 08165 | 1 | 147 | 30 |
| Bisbal del Penedès | 43028 | 3 | 131 | 72 |
| Roda de Ter | 08183 | 2 | 117 | 662 |
| Cardona | 08047 | 1 | 115 | 252 |
| Llagosta | 08105 | 11 | 114 | 389 |
| Parets del Vallès | 08159 | 29 | 113 | 53 |
| Gavet de la Conca | 25098 | 1 | 108 | 50 |
| Breda | 17027 | 26 | 92 | 122 |
| Vielha e Mijaran | 25243 | 84 | 84 | 36 |
| Santa Maria de Palautordera | 08259 | 8 | 83 | 228 |
| Balsareny | 08018 | 1 | 82 | 114 |
| Arres | 25031 | 78 | 78 | 10 |
| Bausen | 25045 | 78 | 78 | 17 |
| Bòrdes | 25057 | 78 | 78 | 55 |
| Bossòst | 25059 | 78 | 78 | 22 |
| Canejan | 25063 | 78 | 78 | 9 |
| Les | 25121 | 78 | 78 | 17 |
| Naut Aran | 25025 | 78 | 78 | 27 |
| Bellvei | 43024 | 5 | 72 | 159 |
| Sant Salvador de Guardiola | 08098 | 4 | 66 | 212 |
| Bellver de Cerdanya | 25051 | 3 | 64 | 126 |
| Olèrdola | 08145 | 3 | 59 | 151 |
| Campdevànol | 17036 | 5 | 56 | 77 |
| Riudellots de la Selva | 17150 | 3 | 54 | 76 |
| Bruc | 08025 | 4 | 50 | 179 |
| Vilanova de Prades | 43168 | 3 | 47 | 33 |
| Juneda | 25119 | 6 | 42 | 25 |
| Rocafort de Queralt | 43130 | 13 | 40 | 8 |
| Berga | 08022 | 4 | 39 | 102 |
| Jonquera | 17086 | 7 | 39 | 104 |
| Àger | 25002 | 4 | 38 | 21 |
| Urús | 17206 | 27 | 36 | 49 |
| Ametlla del Vallès | 08005 | 1 | 36 | 85 |
| Borges del Camp | 43031 | 24 | 35 | 38 |
| Montbrió del Camp | 43088 | 21 | 34 | 150 |
| Franqueses del Vallès | 08086 | 7 | 33 | 358 |
| Vallmoll | 43160 | 26 | 31 | 261 |
| Roca del Vallès | 08181 | 1 | 30 | 161 |
| Sant Iscle de Vallalta | 08193 | 2 | 30 | 328 |
| Ciutadilla | 25074 | 1 | 29 | 15 |
| Masnou | 08118 | 6 | 29 | 546 |
| Alcanó | 25010 | 2 | 28 | 8 |
| Alcoletge | 25012 | 1 | 26 | 159 |
| Lles de Cerdanya | 25127 | 26 | 26 | 30 |
| Prullans | 25179 | 26 | 26 | 65 |
| Vilobí d'Onyar | 17233 | 3 | 26 | 204 |
| Montellà i Martinet | 25139 | 26 | 26 | 33 |
| Barberà del Vallès | 08252 | 3 | 25 | 279 |
| Das | 17061 | 25 | 25 | 34 |
| Guils de Cerdanya | 17082 | 25 | 25 | 52 |
| Meranges | 17099 | 25 | 25 | 32 |
| Prats i Sansor | 25175 | 25 | 25 | 71 |
| Bolvir | 17024 | 25 | 25 | 35 |
| Fontanals de Cerdanya | 17069 | 25 | 25 | 35 |
| Ger | 17078 | 25 | 25 | 39 |
| Castellvell del Camp | 43042 | 2 | 24 | 110 |
| Massoteres | 25132 | 5 | 24 | 20 |
| Sarral | 43142 | 24 | 24 | 22 |
| Figuerola del Camp | 43059 | 8 | 22 | 114 |
| Santa Oliva | 43140 | 20 | 22 | 88 |
| Brunyola i Sant Martí Sapresa | 17028 | 5 | 20 | 31 |
| Santa Susanna | 08261 | 3 | 20 | 213 |
| Morell | 43095 | 2 | 18 | 302 |
| Sant Vicenç de Castellet | 08262 | 18 | 18 | 24 |
| Alguaire | 25016 | 3 | 17 | 91 |
| Constantí | 43047 | 17 | 17 | 26 |
| Artesa de Segre | 25034 | 1 | 16 | 20 |
| Tavèrnoles | 08275 | 9 | 16 | 129 |
| Vilanova i la Geltrú | 08307 | 16 | 16 | 38 |
| Fuliola | 25096 | 3 | 15 | 21 |
| Port de la Selva | 17140 | 15 | 15 | 95 |
| Organyà | 25155 | 14 | 14 | 87 |
| Sant Jaume de Llierca | 17165 | 1 | 14 | 67 |
| Vallromanes | 08296 | 6 | 14 | 457 |
| Ventalló | 17210 | 1 | 14 | 18 |
| Vilablareix | 17215 | 4 | 13 | 33 |
| Guissona | 25110 | 8 | 13 | 34 |
| Caseres | 43041 | 3 | 12 | 39 |
| Sant Joan de les Abadesses | 17167 | 2 | 12 | 128 |
| Sant Martí Vell | 17173 | 4 | 12 | 32 |
| Blancafort | 43029 | 12 | 12 | 28 |
| Pau | 17128 | 11 | 12 | 22 |
| Castellví de la Marca | 08065 | 2 | 11 | 104 |
| Paüls | 43102 | 4 | 11 | 165 |
| Salàs de Pallars | 25190 | 3 | 11 | 51 |
| Torms | 25224 | 1 | 11 | 16 |
| Torrefeta i Florejacs | 25907 | 11 | 11 | 34 |
| Sitges | 08270 | 3 | 11 | 70 |
| Besalú | 17019 | 6 | 10 | 50 |
| Far d'Empordà | 17005 | 1 | 10 | 47 |
| Fatarella | 43056 | 1 | 10 | 323 |
| Mollet de Peralada | 17106 | 1 | 10 | 15 |
| Senterada | 25202 | 10 | 10 | 34 |
| Vallgorguina | 08294 | 2 | 10 | 478 |
| Palau-solità i Plegamans | 08156 | 10 | 10 | 47 |
| Aiguafreda | 08014 | 2 | 9 | 305 |
| Campelles | 17037 | 9 | 9 | 31 |
| Pardines | 17125 | 9 | 9 | 96 |
| Peramola | 25165 | 2 | 9 | 35 |
| Piles | 43105 | 7 | 9 | 29 |
| Planoles | 17134 | 9 | 9 | 37 |
| Queralbs | 17043 | 9 | 9 | 34 |
| Ribes de Freser | 17145 | 9 | 9 | 62 |
| Tallada d'Empordà | 17195 | 1 | 9 | 33 |
| Toses | 17201 | 9 | 9 | 48 |
| Sant Vicenç de Montalt | 08264 | 9 | 9 | 39 |
| Puigpelat | 43119 | 9 | 9 | 47 |
| Avellanes i Santa Linya | 25037 | 2 | 8 | 73 |
| Biure | 17234 | 1 | 8 | 12 |
| Castellbell i el Vilar | 08053 | 8 | 8 | 345 |
| Figaró-Montmany | 08134 | 3 | 8 | 214 |
| Granera | 08095 | 1 | 8 | 65 |
| Pallaresos | 43100 | 3 | 8 | 75 |
| Portella | 25174 | 1 | 8 | 64 |
| Santa Eulàlia de Riuprimer | 08247 | 3 | 8 | 290 |
| Talarn | 25215 | 8 | 8 | 16 |
| Lloret de Mar | 17095 | 3 | 7 | 95 |
| Maials | 25133 | 6 | 7 | 62 |
| Marganell | 08242 | 1 | 7 | 52 |
| Morera de Montsant | 43096 | 1 | 7 | 23 |
| Savallà del Comtat | 43143 | 7 | 7 | 10 |
| Selva del Camp | 43145 | 7 | 7 | 27 |
| Viladecavalls | 08300 | 7 | 7 | 44 |
| Conesa | 43046 | 6 | 6 | 57 |
| Gisclareny | 08093 | 1 | 6 | 36 |
| Lliçà d'Amunt | 08107 | 3 | 6 | 242 |
| Masdenverge | 43078 | 4 | 6 | 82 |
| Odèn | 25148 | 6 | 6 | 24 |
| Palau de Santa Eulàlia | 17119 | 2 | 6 | 24 |
| Pont de Suert | 25173 | 6 | 6 | 29 |
| Pontils | 43141 | 6 | 6 | 32 |
| Senan | 43146 | 4 | 6 | 20 |
| Seròs | 25204 | 2 | 6 | 33 |
| Vilalba Sasserra | 08306 | 2 | 6 | 162 |
| Gelida | 08091 | 6 | 6 | 42 |
| Solsona | 25207 | 6 | 6 | 23 |
| Calafell | 43037 | 5 | 5 | 94 |
| Darnius | 17060 | 1 | 5 | 65 |
| Foradada | 25094 | 1 | 5 | 108 |
| Palau d'Anglesola | 25158 | 5 | 5 | 197 |
| Pla del Penedès | 08164 | 1 | 5 | 108 |
| Rubió | 08185 | 5 | 5 | 78 |
| Sant Jaume d'Enveja | 43902 | 5 | 5 | 157 |
| Sant Llorenç de Morunys | 25193 | 5 | 5 | 41 |
| Santa Eugènia de Berga | 08246 | 5 | 5 | 353 |
| Térmens | 25220 | 1 | 5 | 19 |
| Vilalba dels Arcs | 43175 | 1 | 5 | 69 |
| Matadepera | 08120 | 5 | 5 | 35 |
| Aleixar | 43007 | 5 | 5 | 29 |
| Garriguella | 17077 | 5 | 5 | 29 |
| Olost | 08149 | 5 | 5 | 19 |
| Prades | 43116 | 5 | 5 | 25 |
| Banyeres del Penedès | 43020 | 3 | 4 | 87 |
| Duesaigües | 43053 | 1 | 4 | 44 |
| Espot | 25082 | 4 | 4 | 59 |
| Mont-ral | 43091 | 1 | 4 | 39 |
| Pradell de la Teixeta | 43115 | 1 | 4 | 9 |
| Renau | 43122 | 4 | 4 | 14 |
| Sant Cebrià de Vallalta | 08203 | 4 | 4 | 71 |
| Sant Celoni | 08202 | 4 | 4 | 352 |
| Sant Martí de Centelles | 08224 | 4 | 4 | 134 |
| Seva | 08269 | 1 | 4 | 361 |
| Teià | 08281 | 4 | 4 | 184 |
| Torre de Fontaubella | 43151 | 1 | 4 | 80 |
| Móra d'Ebre | 43093 | 4 | 4 | 21 |
| Calonge i Sant Antoni | 17034 | 4 | 4 | 19 |
| Avinyonet de Puigventós | 17012 | 4 | 4 | 16 |
| Castellví de Rosanes | 08066 | 4 | 4 | 43 |
| Rajadell | 08178 | 4 | 4 | 18 |
| Santa Coloma de Queralt | 43139 | 4 | 4 | 46 |
| Santa Pau | 17184 | 4 | 4 | 24 |
| Vimbodí i Poblet | 43176 | 4 | 4 | 11 |
| Xerta | 43052 | 4 | 4 | 39 |
| Centelles | 08067 | 1 | 3 | 543 |
| Golmés | 25099 | 3 | 3 | 71 |
| Guimerà | 25109 | 3 | 3 | 25 |
| Gurb | 08100 | 3 | 3 | 257 |
| Ivorra | 25114 | 1 | 3 | 55 |
| Olesa de Bonesvalls | 08146 | 3 | 3 | 220 |
| Riner | 25186 | 3 | 3 | 45 |
| Sant Gregori | 17163 | 3 | 3 | 30 |
| Sant Llorenç de la Muga | 17171 | 3 | 3 | 54 |
| Sant Quintí de Mediona | 08236 | 1 | 3 | 144 |
| Santa Cecília de Voltregà | 08243 | 3 | 3 | 148 |
| Sarroca de Bellera | 25201 | 1 | 3 | 61 |
| Susqueda | 17194 | 1 | 3 | 55 |
| Vilajuïga | 17223 | 1 | 3 | 83 |
| Alpicat | 25023 | 3 | 3 | 19 |
| Arboç | 43016 | 3 | 3 | 19 |
| Cervelló | 08068 | 3 | 3 | 47 |
| Pobla de Montornès | 43111 | 3 | 3 | 48 |
| Sils | 17193 | 3 | 3 | 21 |
| Castellet i la Gornal | 08058 | 3 | 3 | 43 |
| Cellera de Ter | 17189 | 3 | 3 | 28 |
| Llambilles | 17090 | 3 | 3 | 15 |
| Vilaverd | 43172 | 3 | 3 | 27 |
| Ràpita | 43136 | 3 | 3 | 16 |
| Aldea | 43904 | 2 | 2 | 80 |
| Bordils | 17025 | 2 | 2 | 22 |
| Cogul | 25076 | 2 | 2 | 17 |
| Horta de Sant Joan | 43071 | 2 | 2 | 131 |
| Margalef | 43075 | 2 | 2 | 76 |
| Monistrol de Montserrat | 08127 | 2 | 2 | 213 |
| Montgai | 25138 | 2 | 2 | 22 |
| Òrrius | 08153 | 1 | 2 | 144 |
| Pratdip | 43118 | 2 | 2 | 42 |
| Sant Agustí de Lluçanès | 08195 | 2 | 2 | 211 |
| Vic | 08298 | 2 | 2 | 1080 |
| Vila-sacra | 17230 | 2 | 2 | 26 |
| Vilaller | 25245 | 1 | 2 | 28 |
| Vilamalla | 17226 | 2 | 2 | 57 |
| Arbúcies | 17009 | 2 | 2 | 26 |
| Martorelles | 08115 | 2 | 2 | 49 |
| Montmeló | 08135 | 2 | 2 | 42 |
| Riudoms | 43129 | 2 | 2 | 25 |
| Sallent | 08191 | 2 | 2 | 19 |
| Tossa de Mar | 17202 | 2 | 2 | 27 |
| Vidreres | 17213 | 2 | 2 | 15 |
| Aiguamúrcia | 43001 | 2 | 2 | 22 |
| Colera | 17054 | 2 | 2 | 19 |
| Gualta | 17081 | 2 | 2 | 22 |
| Olvan | 08144 | 2 | 2 | 26 |
| Oristà | 08151 | 2 | 2 | 23 |
| Pobla de Segur | 25171 | 1 | 2 | 25 |
| Riba | 43124 | 2 | 2 | 14 |
| Sant Julià del Llor i Bonmatí | 17903 | 2 | 2 | 29 |
| Sant Mateu de Bages | 08229 | 2 | 2 | 25 |
| Vall-llobrega | 17209 | 2 | 2 | 80 |
| Valls de Valira | 25239 | 2 | 2 | 13 |
| Vilagrassa | 25244 | 2 | 2 | 16 |
| Esplugues de Llobregat | 08077 | 2 | 2 | 43 |
| Olot | 17114 | 2 | 2 | 24 |
| Salou | 43905 | 2 | 2 | 20 |
| Santa Perpètua de Mogoda | 08260 | 2 | 2 | 42 |
| Tàrrega | 25217 | 2 | 2 | 16 |
| Vilassar de Mar | 08219 | 2 | 2 | 39 |
| Albatàrrec | 25007 | 1 | 1 | 96 |
| Alfara de Carles | 43008 | 1 | 1 | 66 |
| Alins | 25017 | 1 | 1 | 32 |
| Amer | 17007 | 1 | 1 | 40 |
| Arenys de Munt | 08007 | 1 | 1 | 289 |
| Artesa de Lleida | 25033 | 1 | 1 | 30 |
| Begur | 17013 | 1 | 1 | 62 |
| Bellpuig | 25050 | 1 | 1 | 25 |
| Cabrera de Mar | 08029 | 1 | 1 | 224 |
| Cànoves i Samalús | 08042 | 1 | 1 | 170 |
| Corbins | 25078 | 1 | 1 | 24 |
| Esquirol | 08254 | 1 | 1 | 116 |
| Falset | 43055 | 1 | 1 | 111 |
| Febró | 43057 | 1 | 1 | 9 |
| Ginestar | 43067 | 1 | 1 | 100 |
| Guiamets | 43070 | 1 | 1 | 19 |
| Hostalric | 17083 | 1 | 1 | 105 |
| Ivars d'Urgell | 25113 | 1 | 1 | 51 |
| Llinars del Vallès | 08106 | 1 | 1 | 552 |
| Llobera | 25129 | 1 | 1 | 18 |
| Mollet del Vallès | 08124 | 1 | 1 | 374 |
| Montmaneu | 08133 | 1 | 1 | 40 |
| Navès | 25146 | 1 | 1 | 76 |
| Òdena | 08143 | 1 | 1 | 47 |
| Orís | 08150 | 1 | 1 | 185 |
| Pera | 17130 | 1 | 1 | 33 |
| Planes d'Hostoles | 17133 | 1 | 1 | 75 |
| Prat de Comte | 43117 | 1 | 1 | 16 |
| Pujalt | 08176 | 1 | 1 | 119 |
| Quart | 17142 | 1 | 1 | 19 |
| Rialp | 25183 | 1 | 1 | 67 |
| Rosselló | 25189 | 1 | 1 | 37 |
| Rupit i Pruit | 08901 | 1 | 1 | 255 |
| Sant Esteve de Palautordera | 08207 | 1 | 1 | 164 |
| Sant Feliu Sasserra | 08212 | 1 | 1 | 168 |
| Sant Hipòlit de Voltregà | 08215 | 1 | 1 | 215 |
| Sant Julià de Ramis | 17169 | 1 | 1 | 30 |
| Sant Mori | 17176 | 1 | 1 | 16 |
| Secuita | 43144 | 1 | 1 | 45 |
| Ullà | 17204 | 1 | 1 | 43 |
| Vallbona de les Monges | 25238 | 1 | 1 | 25 |
| Vilallonga del Camp | 43166 | 1 | 1 | 104 |
| Vilanova de Sau | 08303 | 1 | 1 | 195 |
| Vilanova de Segrià | 25251 | 1 | 1 | 55 |
| Anglès | 17008 | 1 | 1 | 17 |
| Canonja | 43907 | 1 | 1 | 11 |
| Dosrius | 08075 | 1 | 1 | 42 |
| Lliçà de Vall | 08108 | 1 | 1 | 69 |
| Moià | 08138 | 1 | 1 | 24 |
| Piera | 08161 | 1 | 1 | 24 |
| Sant Andreu de Llavaneres | 08197 | 1 | 1 | 34 |
| Sant Antoni de Vilamajor | 08198 | 1 | 1 | 46 |
| Sant Esteve Sesrovires | 08208 | 1 | 1 | 44 |
| Santa Coloma de Cervelló | 08244 | 1 | 1 | 43 |
| Ulldecona | 43156 | 1 | 1 | 24 |
| Vacarisses | 08291 | 1 | 1 | 64 |
| Vandellòs i l'Hospitalet de l'Infant | 43162 | 1 | 1 | 18 |
| Albi | 25009 | 1 | 1 | 12 |
| Aldover | 43006 | 1 | 1 | 15 |
| Armentera | 17011 | 1 | 1 | 15 |
| Bàscara | 17016 | 1 | 1 | 15 |
| Cabra del Camp | 43036 | 1 | 1 | 25 |
| Campllong | 17038 | 1 | 1 | 20 |
| Carme | 08048 | 1 | 1 | 14 |
| Cassà de la Selva | 17044 | 1 | 1 | 20 |
| Esponellà | 17065 | 1 | 1 | 17 |
| Forallac | 17902 | 1 | 1 | 25 |
| Hostalets de Pierola | 08162 | 1 | 1 | 22 |
| Marçà | 43076 | 1 | 1 | 9 |
| Montagut i Oix | 17109 | 1 | 1 | 14 |
| Montferri | 43089 | 1 | 1 | 12 |
| Olius | 25151 | 1 | 1 | 59 |
| Pallejà | 08157 | 1 | 1 | 45 |
| Porrera | 43114 | 1 | 1 | 15 |
| Rellinars | 08179 | 1 | 1 | 65 |
| Rodonyà | 43132 | 1 | 1 | 17 |
| Sant Quirze Safaja | 08239 | 1 | 1 | 37 |
| Vall de Cardós | 25901 | 1 | 1 | 10 |
| Vilanova d'Escornalbou | 43167 | 1 | 1 | 16 |
| Vilanova del Camí | 08302 | 1 | 1 | 22 |
| Vallirana | 08295 | 1 | 1 | 44 |
| Girona | 17079 | 1 | 1 | 23 |
| Manresa | 08113 | 1 | 1 | 15 |
| Mont-roig del Camp | 43092 | 1 | 1 | 24 |
| Sant Andreu de la Barca | 08196 | 1 | 1 | 51 |
| Viladecans | 08301 | 1 | 1 | 37 |
| Vilafranca del Penedès | 08305 | 1 | 1 | 62 |

## Detall

### Riudarenes (17148)

13 documents pendents · 803 pàgines · 33 ja llegits amb OCR de 1535 documents.

- `ordenances-reguladores/OR-2020-55f2d6` — Pla director de l'aigua — Aprovació definitiva (TA 0) · 124/151 pàg. · https://seu-e.cat/documents/2991893/10138336/PDA_Riudarenes_amb_planols+2020vc.pdf/7fadc6ba-420c-4ef1-9ba0-57392a8c8db2
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--a3d9f5` — Normes Urbanístiques POUM · cap text · https://www.seu-e.cat/documents/2991893/8834528/POUM+Normes_urban%C3%ADstiques.pdf/e46f4eae-8f88-4cb1-928e-c86d639ed617
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--054539` — Catàleg de Bèns Protegits · cap text · https://www.seu-e.cat/documents/2991893/8834528/Cat%C3%A0leg_de_B%C3%A9ns_protegits.pdf/91790cf2-a1f5-449f-8910-6043334cd075
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--ab26e9` — Inventari de Masies i habitatges en sòl no urbanitzable · cap text · https://www.seu-e.cat/documents/2991893/8834528/Cat%C3%A0leg_de_Masies_i_Cases_Rurals_en_s%C3%B2l_no_urbanitzable.pdf/8c8a1066-18d9-4d3c-9341-771a8515e733
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--ad6955` — Ordenació Can Fornaca · cap text · https://www.seu-e.cat/documents/2991893/8834528/Ordenaci%C3%B3-Can-Fornaca.pdf/7738ecc7-48e3-46f1-8ee9-c856d9058179
- `planejament-rpuc/RPUC-198874` — O7. Estudi de l'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=198874&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-198875` — O7a. Estudi de l'avaluació de la mobilitat generada Can Fornaca.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=198875&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-198876` — O7b. Estudi de l'avaluació de la mobilitat generada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=198876&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-201911` — Estudi d'Innundabilitat_Plànol P.01.Situació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=201911&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-201912` — Estudi d'Innundabilitat_Plànol P.02.Conca tributària Riera de l'Esparra.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=201912&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-201913` — Estudi d'Innundabilitat_Plànol P.03.Topogràfic estat actual.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=201913&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-201914` — Estudi d'Innundabilitat_Plànol P.04.Zona fluvial sistema hídric i zona inundable.Amb mesures correctores.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=201914&downloadType=attachment&idioma=ca
- … i 1 més a `dades/ocr-pendents.json`

### Pla de Santa Maria (43108)

17 documents pendents · 701 pàgines · 167 ja llegits amb OCR de 1368 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--915d0d` — Acords JGL 2019-10-01 · cap text · https://seu-e.cat/documents/29052/17129311/Acords+JGL+2019-10-01/9b58c8a4-a0fb-4f45-a709-b6ca64b8b156
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--509da6` — Acords JGL 2020-01-28 · cap text · https://seu-e.cat/documents/29052/17134376/Acords+JGL+2020-01-28/c7e534a5-6b74-45f2-8309-608f96188ab8
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--9771b4` — Acords JGL 2020-02-11 · cap text · https://seu-e.cat/documents/29052/17134376/Acords+JGL+2020-02-11/244d25b0-b6e7-49b4-9388-d3660afd32e9
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--a9f5e9` — Acords JGL 2020-02-25 · cap text · https://seu-e.cat/documents/29052/17134376/Acords+JGL+2020-02-25/86c893db-b873-4976-b5f6-6f2fa9133002
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--1b5979` — Acords JGL 2020-05-19 · cap text · https://seu-e.cat/documents/29052/17134376/Acords+JGL+2020-05-19/e76cbf81-0610-4584-b6e0-8846dd296425
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--45a7ed` — JGL 2021-09-28 · cap text · https://seu-e.cat/documents/29052/17134958/JGL+2021-09-28/cf89fe0e-3a01-4df2-9e80-c1edfbcb7493
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--5e3b8a` — Acords JGL 2022-06-07 · cap text · https://seu-e.cat/documents/29052/17135381/Acords+JGL+2022-06-07/75926276-e18f-4295-a1e6-d830f4ee91aa
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--390f63` — Acords JGL 2024-03-27 · cap text · https://seu-e.cat/documents/29052/17136497/Acords+JGL+2024-03-27/34a4a270-428e-4765-ac02-c622dde29831
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--df3cd3` — Enllaç acta · cap text · https://www.seu-e.cat/documents/29052/17136497/Acords+JGL+2024-03-27/34a4a270-428e-4765-ac02-c622dde29831
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--b82a71` — Enllaç acta · cap text · https://www.seu-e.cat/documents/29052/17135381/Acords+JGL+2022-06-07/75926276-e18f-4295-a1e6-d830f4ee91aa
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--3f6c29` — Enllaç acta · cap text · https://www.seu-e.cat/documents/29052/17134958/JGL+2021-09-28/cf89fe0e-3a01-4df2-9e80-c1edfbcb7493
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--62251e` — Enllaç acta · cap text · https://www.seu-e.cat/documents/29052/17134376/Acords+JGL+2020-05-19/e76cbf81-0610-4584-b6e0-8846dd296425
- … i 5 més a `dades/ocr-pendents.json`

### Sant Jaume dels Domenys (43137)

7 documents pendents · 610 pàgines · 119 ja llegits amb OCR de 2351 documents.

- `actes-de-ple/AP-2021-38237b` — Acta del Ple ordinària del 18 de març de 2021 · 46/50 pàg. · https://media.seu-e.cat/acteca/4313780001/2021/e8088f01-dec2-40c3-8711-2acd616f10a4/ACTA%20PLE%20ORDINARI%2018-03-2021.pdf
- `pagina-sede/doc--contractes-convenis-i-subvencions--convenis-i-subvencions--subvencions-atorgades--bd8b41` — ENLLAÇ BASE NACIONAL DE SUBVENCIONS · cap text · https://santjaumedelsdomenys.eadministracio.cat/preview-document/e7844166-43a4-4325-a552-f8a9ac0a2fe6
- `pagina-sede/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--e3ca5a` — 6-Pla especial urbanístic per a la implantació d&#039;una planta de reciclatges i valorització de residus de la construcció i demolició a les parcel.les 77,82 i 83 del polígon 4 · cap text · https://santjaumedelsdomenys.eadministracio.cat/preview-document/b3fd447d-420b-4fa4-a87a-305f64955646
- `pagina-sede/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--c140c7` — 8-Pla parcial urbanístic del Sector G Sant Jaume Residencial Sud · cap text · https://santjaumedelsdomenys.eadministracio.cat/preview-document/9ac20b7a-4c7b-4ba5-beea-fea779658aec
- `pagina-sede/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--59b9c9` — 10-Modificació puntual del Pla parcial Sector R Els Arcs Industrial · cap text · https://santjaumedelsdomenys.eadministracio.cat/preview-document/2cdb90df-e658-47ee-9507-392621a9333e
- `pagina-sede/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--c0c50f` — 12-Pla especial urbanístic Masies del Gatell · cap text · https://santjaumedelsdomenys.eadministracio.cat/preview-document/54df65c1-8d69-4127-b30d-b740f451a52d
- `pagina-sede/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--actes-de-ple--16dd8a` — PLEC DE CLÀUSULES CONTRACTE AIGUA SANT JAUME DOMENYS · cap text · https://santjaumedelsdomenys.eadministracio.cat/preview-document/9d089528-5b7a-493f-8624-4c8533fdc117

### Olivella (08148)

8 documents pendents · 605 pàgines · 203 ja llegits amb OCR de 1832 documents.

- `actes-de-ple/AP-2017-7413a2` — Acta del Ple ordinària del 27 de juny de 2017 · 47/54 pàg. · https://media.seu-e.cat/acteca/814830008/2017/a5992134-3098-4668-a1b1-3bbef053cceb/Acta%20Ple%20ordinari%2027-06-2017.pdf
- `actes-de-ple/AP-2011-046368` — Acta del Ple extraordinària del 24 de febrer de 2011 · 36/40 pàg. · https://media.seu-e.cat/acteca/814830008/2011/833dee00-032e-4431-8c79-8e7544fe7409/ACTA%20PLE%2024-02-11%20SEGONA%20PART.pdf
- `convenis-col-laboracio/CVL-2017-1dee3b` — Conveni de col·laboració entre l'Ajuntament d'Olivella l'Associació de Mares i Pares d'Alumnes de l'escola El Morsell d'Olivella, per a l'any 2017. · 3/6 pàg. · https://documents.dadesobertes.gencat.cat/convenis/docs/2017/2017_11_0788/2017_11_0788_0.pdf
- `convenis-col-laboracio/CVL-2017-ac831a` — Conveni amb la Diputació de Barcelona de regulació de la concessió del recurs 'Assistència tècnica integral en formació' per a l'actuació Detecció i diagnosi de necessitats formatives del personal de l'Ajuntament d'Olivella. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2017/2017_11_0142/2017_11_0142_0.pdf
- `ordenances-reguladores/OR-2022-a982e4` — Planejament urbanístic — Aprovació definitiva — Text refós del Pla d'ordenació urbanística municipal (POUM) / Anunci emès pel Departament de la Vicepresidència i de Polítiques Digitals i Territori (DOGC 8577) · cap text · https://portaldogc.gencat.cat/utilsEADOP/AppJava/PdfProviderServlet?documentId=917721&type=01&language=ca_ES
- `ordenances-reguladores/OR-2019-4c04ad` — Pla director d'abastament d'aigua potable · 419/532 pàg. · https://seu-e.cat/documents/1125140/9938621/Pla+director+de+l%E2%80%99abastament+d%E2%80%99aigua+potable+del+municipi+d%E2%80%99Olivella/ba01f8c3-ab28-4b4a-b0a4-e216ca2b37fc
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--1d5ae5` — POUM DOGC 04012022 · cap text · https://seu-e.cat/documents/1125140/8738013/POUM+DOGC+04012022/0ecb804d-5814-41c9-bca4-dfde638616a4
- `pagina-portal/doc--contractes-convenis-i-subvencions--convenis-i-subvencions--convenis-de-col-laboracio--52cb0e` — enllaç · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2017/2017_11_0142/2017_11_0142_0.pdf

### Sant Julià de Vilatorta (08220)

5 documents pendents · 533 pàgines · 96 ja llegits amb OCR de 2105 documents.

- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--04e633` — Planejament ordenació del sol urbà i urbanitzable · cap text · https://www.vilatorta.cat/media/repository/urbanisme/2023/01N-ORDENACIO_DEL_SOL_URBA_I_URBANITZABLE.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--69d0bb` — Projecte de sobreeixidor per a la urbanització de la Font d'en Titus · cap text · https://www.vilatorta.cat/media/repository/urbanisme/2021/DOC_No1_MEMORIA_I_ANNEXES.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--d865f7` — Plànols · cap text · https://www.vilatorta.cat/media/repository/urbanisme/2020/planols_24092020.pdf
- `planejament-rpuc/RPUC-217000` — C.01.Catàleg en sòl no urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=217000&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-217002` — C.03.Catàleg en sòl urbà.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=217002&downloadType=attachment&idioma=ca

### Vinyols i els Arcs (43178)

7 documents pendents · 486 pàgines · 107 ja llegits amb OCR de 4285 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--afde4a` — Enllaç acta · cap text · https://www.seu-e.cat/documents/2353464/17872947/JGL+24-01/e6c3cec7-8842-43d9-a6d7-96f617489e50
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--c7f70b` — Enllaç acta · cap text · https://www.seu-e.cat/documents/2353464/17872947/JGL+29-02/81b7c5af-bf61-4ce1-acc0-8570723cbdca
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--09420f` — Enllaç acta · cap text · https://www.seu-e.cat/documents/2353464/17872947/JGL+25-04/c4dccbe7-5f81-4490-88a2-c5eca9fd14e9
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--b899bc` — Enllaç acta · cap text · https://www.seu-e.cat/documents/2353464/17872947/JGL+30-05/1d17cf28-7fde-42c1-a4d1-219912541ae9
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--f46847` — Enllaç acta · cap text · https://www.seu-e.cat/documents/2353464/17872947/JGL+21-06/7b505472-2d77-4b97-8164-7254a7c9c714
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--9d27e7` — Enllaç acta · cap text · https://www.seu-e.cat/documents/2353464/15893975/JGL+29-03+ORD/3c113e8f-16e6-4e87-95a9-919d22fc1df9
- `planejament-rpuc/RPUC-51694` — 7_Plànols d'informació Les normes subsidiàries. El règim jurídic del sòl..pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=51694&downloadType=attachment&idioma=ca

### Viladrau (17220)

5 documents pendents · 439 pàgines · 22 ja llegits amb OCR de 1756 documents.

- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--b17c8d` — u-14.003_tr_mp_doc._comprensiu_planols_ · cap text · https://www.viladrau.cat/sites/default/files/u-14.003_tr_mp_doc._comprensiu_planols_.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--dd3e00` — u-14.003_tr_mp_planols_informacio · cap text · https://www.viladrau.cat/sites/default/files/u-14.003_tr_mp_planols_informacio.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--5751f6` — u-14.003_tr_mp_planols_ordenacio · cap text · https://www.viladrau.cat/sites/default/files/u-14.003_tr_mp_planols_ordenacio.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--5e1030` — mpnnss_planols_informacio_abril04 · cap text · https://www.viladrau.cat/sites/default/files/mpnnss_planols_informacio_abril04_0.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--5547e2` — volum_1_de_2 · cap text · https://www.viladrau.cat/sites/default/files/volum_1_de_2.pdf

### Torelló (08285)

35 documents pendents · 433 pàgines · 580 ja llegits amb OCR de 8309 documents.

- `ordenances-reguladores/OR-2020-0e863d` — Pla director del verd urbà · 111/125 pàg. · https://torello.cat/wp-content/uploads/2021/05/Memoria_PDVU-Torello.pdf
- `ordenances-reguladores/OR-2014-e2ddfb` — Pla de seguretat viària · 122/138 pàg. · https://torello.cat/wp-content/uploads/2021/03/Pla-Local-de-Seguretat-Via%CC%80ria.pdf
- `ordenances-reguladores/OR-2012-b88515` — Pla de mobilitat urbana — Aprovació definitiva (TA 0) · 101/108 pàg. · https://torello.cat/wp-content/uploads/2021/03/Pla-de-mobilitat-urbana-de-Torello%CC%81-memo%CC%80ria.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--gestio-documental-i-arxiu--instruments-de-descripcio-documental--b5ea31` — Pergamí 3. 14 de novembre de 1185 · cap text · https://torello.cat/arxiu/wp-content/uploads/2024/05/AMT_401_1185_03.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--gestio-documental-i-arxiu--instruments-de-descripcio-documental--4532de` — Pergamí 7. 23 d'agost de 1203 · cap text · https://torello.cat/arxiu/wp-content/uploads/2024/05/AMT_401_1203_07.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--gestio-documental-i-arxiu--instruments-de-descripcio-documental--00d16d` — Pergamí 8. 1 de gener de 1206 · cap text · https://torello.cat/arxiu/wp-content/uploads/2024/05/AMT_401_1206_08.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--gestio-documental-i-arxiu--instruments-de-descripcio-documental--02828e` — Pergamí 11. 23 de desembre de 1212 · cap text · https://torello.cat/arxiu/wp-content/uploads/2024/05/AMT_401_1212_11.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--gestio-documental-i-arxiu--instruments-de-descripcio-documental--294e9a` — Pergamí 13. 15 de maig de 1214 · cap text · https://torello.cat/arxiu/wp-content/uploads/2024/05/AMT_401_1214_13.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--gestio-documental-i-arxiu--instruments-de-descripcio-documental--18cf84` — Pergamí 20. 6 de maig de 1219 · cap text · https://torello.cat/arxiu/wp-content/uploads/2024/05/AMT_401_1219_20.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--gestio-documental-i-arxiu--instruments-de-descripcio-documental--923d71` — Pergamí 21. 8 de març de 1220 · cap text · https://torello.cat/arxiu/wp-content/uploads/2024/05/AMT_401_1220_21.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--gestio-documental-i-arxiu--instruments-de-descripcio-documental--4e51d6` — Pergamí 27. 25 de gener de 1228 · cap text · https://torello.cat/arxiu/wp-content/uploads/2024/05/AMT_401_1228_27.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--gestio-documental-i-arxiu--instruments-de-descripcio-documental--7d37b9` — Pergamí 28. 28 de x de 1230 · cap text · https://torello.cat/arxiu/wp-content/uploads/2024/05/AMT_401_1230_28.pdf
- … i 23 més a `dades/ocr-pendents.json`

### Sant Pere Pescador (17178)

7 documents pendents · 396 pàgines · 47 ja llegits amb OCR de 1398 documents.

- `actes-de-ple/AP-2022-1f9f13` — Acta del Ple ordinària del 28 de desembre de 2022 · 76/88 pàg. · https://media.seu-e.cat/acteca/1717880001/2022/05ebd67a-2669-41f5-bbd4-f5500c451351/ACTA%20PLE%20SIGNADA%2028122022.pdf
- `actes-de-ple/AP-2020-0a347c` — Acta del Ple urgent del 6 de agost de 2020 · 50/71 pàg. · https://media.seu-e.cat/acteca/1717880001/2020/4e7b2ed7-cfff-48be-b779-de2dfd97f33b/ACTA%20PLE%20SIGNADA%2006082020.pdf
- `ordenances-reguladores/OR-2025-0f8b13` — Pla local de joventut — Aprovació definitiva — 2025-2030 (TA 0) · cap text · https://seu-e.cat/documents/1634038/15813368/PLA+LOCAL+DE+JOVENTUT+2025-2030/e2d3b2b4-93d6-4664-9846-f5e2afcf73e4
- `ordenances-reguladores/OR-2024-fd1619` — Pla d'acció per a l'energia sostenible i el clima (PAESC) · 2482/2617 pàg. · https://www.santpere.cat/wp-content/uploads/2025/05/PAESC_UP13_Plana_Emporda.pdf
- `pagina-portal/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--memories-i-documents-dels-projectes-normatius-en-curs--a55d14` — PLA LOCAL DE JOVENTUT 2025 · cap text · https://seu-e.cat/documents/1634038/20159786/DOCUMENT+PLA+LOCAL+DE+JOVENTUT.pdf/9a87f068-1547-46f9-bb4b-01e3e37096af
- `planejament-rpuc/RPUC-200074` — 06.Programa d'actuació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=200074&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-201072` — 04.Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=201072&downloadType=attachment&idioma=ca

### Taradell (08278)

4 documents pendents · 379 pàgines · 534 ja llegits amb OCR de 2993 documents.

- `convocatories-personal/CP-2022-a01c22` — 3 places d'Oficial 1a · 2/134 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3362227
- `ordenances-reguladores/OR-2025-50ecae` — Pla de protecció civil · 122/141 pàg. · https://www.taradell.cat/documents/duprocim-versio-publica-30052025-130936.pdf
- `ordenances-reguladores/OR-2016-b5c465` — Pla de mobilitat urbana sostenible — Aprovació definitiva — 2016-2021 (TA 0) · 60/156 pàg. · https://www.taradell.cat/documents/pla-de-mobilitat-urbana-sostenible-taradell-2016-2021.pdf
- `resultats-personal/RP-2022-377119` — 2 places de Tècnic auxiliar (biblioteca) — Bases específiques. Convocatòria (BOPB 0) · 2/134 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3362227

### Masies de Voltregà (08117)

4 documents pendents · 374 pàgines · 216 ja llegits amb OCR de 3017 documents.

- `ordenances-reguladores/OR-2023-7bbf8a` — Planejament urbanístic — Aprovació definitiva de modificació — Text refós del Pla d'ordenació urbanística municipal, àmbit de sòl urbanitzable SUD 02 Despujol / Anunci emès pel Departament de Territori (DOGC 8884) · cap text · https://portaldogc.gencat.cat/utilsEADOP/AppJava/PdfProviderServlet?documentId=956021&type=01&language=ca_ES
- `pagina-portal/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--a6fb8b` — Planejament urbanístic — Aprovació definitiva de modificació — Text refós del Pla d'ordenació urbanística municipal, àmbit de sòl urbanitzable SUD 02 Despujol / Anunci emès pel Departament de Territori (DOGC 8884) · cap text · https://portaldogc.gencat.cat/utilsEADOP/AppJava/PdfProviderServlet?documentId=956021&type=01&language=ca_ES
- `pagina-portal/doc--gestio-economica--pressupost--modificacio-de-pressupostos--fd6a05` — Pressupost i plantilla per a l'any 2023 — Informació pública del compte general (BOPB 0) · cap text · https://bop.diba.cat/anunci/descarrega-pdf/3638648
- `pressupost/PR-2024-093e46` — Pressupost i plantilla per a l'any 2023 · cap text · https://bop.diba.cat/anunci/descarrega-pdf/3638648

### Bagà (08016)

4 documents pendents · 339 pàgines · 171 ja llegits amb OCR de 1332 documents.

- `convenis-col-laboracio/CVL-2018-bdf5c3` — Conveni subvencional i de col·laboració entre l'Ajuntament de la Vila de Bagà i Pangea Attitude, SL, per a l'organització i desenvolupament de la prova esportiva anomenada 'Ultra Pirineu 2018'. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2018/2018_11_1860/2018_11_1860_0.pdf
- `convenis-col-laboracio/CVL-2017-c34e65` — Conveni subvencional i de col·laboració entre l'Ajuntament de la Vila de Bagà i la societat mercantil The Bike Side, S.L. per a l'organització i desenvolupament de la prova esportiva de cicloturisme anomenada '4 Cims'. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2017/2017_11_1235/2017_11_1235_0.pdf
- `convenis-col-laboracio/CVL-2017-8acc21` — Conveni subvencional i de col·laboració entre l'Ajuntament de la Vila de Bagà i Pangea Attitude, SL, per a l'organització i desenvolupament de la prova esportiva anomenada 'Ultra Pirineu 2017'. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2017/2017_11_1234/2017_11_1234_0.pdf
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--estudis-d-impacte-ambiental-i-paisatgistic--61afa1` — 20200226_ESTUDI D'IMPACTE AMBIENTAL PROJECTE CONDICIONAMENT PISTA ESQUÍ BARCELONA I ACTUACIONS COMPLEMENTARIES · cap text · https://seu-e.cat/documents/2238428/14175470/20200226_ESTUDI+D%27IMPACTE+AMBIENTAL+PROJECTE+CONDICIONAMENT+PISTA+ESQU%C3%8D+BARCELONA+I+ACTUACIONS+COMPLEMENTARIES.pdf/b074db30-5946-40c4-b753-397482652a31

### Sant Quirze de Besora (08237)

2 documents pendents · 334 pàgines · 212 ja llegits amb OCR de 1532 documents.

- `ordenances-reguladores/OR-2022-438cfd` — Planejament urbanístic — Aprovació definitiva — Pla d'ordenació urbanística municipal / Anunci emès pel Departament de la Vicepresidència i de Polítiques Digitals i Territori (DOGC 8720) · cap text · https://portaldogc.gencat.cat/utilsEADOP/AppJava/PdfProviderServlet?documentId=935033&type=01&language=ca_ES
- `pagina-portal/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--f15297` — Planejament urbanístic — Aprovació definitiva — Pla d'ordenació urbanística municipal / Anunci emès pel Departament de la Vicepresidència i de Polítiques Digitals i Territori (DOGC 8720) · cap text · https://portaldogc.gencat.cat/utilsEADOP/AppJava/PdfProviderServlet?documentId=935033&type=01&language=ca_ES

### Caldes d'Estrac (08032)

2 documents pendents · 273 pàgines · 128 ja llegits amb OCR de 2270 documents.

- `actes-de-ple/AP-2010-bd64f6` — Acta del Ple extraordinària del 27 de desembre de 2010 · 50/53 pàg. · https://media.seu-e.cat/acteca/803270005/2010/d55a911e-687a-4369-aa96-bffd9ca678c3/ACTA%20N%daM.%2015%20%20DE%20%2027.12.10.pdf
- `pagina-sede/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--cb0259` — 20250505_PU_Les_Escoles_Caldes_dEstracR6-Doc.3.PlecCondicions (1) · cap text · https://caldetes.eadministracio.cat/preview-document/d0764979-c7f5-43cc-8e0e-13a5e13b12db

### Llorenç del Penedès (43074)

5 documents pendents · 257 pàgines · 202 ja llegits amb OCR de 815 documents.

- `actes-de-ple/AP-2019-23fd20` — Acta del Ple extraordinària del 21 de maig de 2019 · 56/111 pàg. · https://media.seu-e.cat/acteca/4307480001/2019/68c87c04-d9da-4c7b-8b70-a3820d85c386/3.2019%20PLE%2021.05.2019.pdf
- `actes-de-ple/AP-2018-28841d` — Acta del Ple ordinària del 25 de gener de 2018 · 70/138 pàg. · https://media.seu-e.cat/acteca/4307480001/2018/3403d65a-ff8d-4f32-a180-e537355ce3a6/1.Acta%20Ple%2025.01.2018.pdf
- `actes-de-ple/AP-2017-63ebce` — Acta del Ple ordinària del 9 de octubre de 2017 · 71/100 pàg. · https://media.seu-e.cat/acteca/4307480001/2017/55fa1593-dde6-4322-aa40-22ddf2ac42fe/4.%20Ple%2009.10.2017.pdf
- `actes-de-ple/AP-2017-c1b0aa` — Acta del Ple ordinària del 24 de gener de 2017 · 70/112 pàg. · https://media.seu-e.cat/acteca/4307480001/2017/936667a5-5c22-490b-a669-1b2bede13a79/1.%20Ple%2024.01.2017.pdf
- `actes-de-ple/AP-2016-96df3f` — Acta del Ple ordinària del 11 de abril de 2016 · 73/136 pàg. · https://media.seu-e.cat/acteca/4307480001/2016/8738813a-e876-4644-927e-8a5ac658277d/2.%20Ple%20ordinaria%2011.04.2016.pdf

### Folgueroles (08083)

5 documents pendents · 218 pàgines · 276 ja llegits amb OCR de 2202 documents.

- `ordenances-reguladores/OR-2024-d05b6d` — Pla de protecció civil — Aprovació definitiva — Document únic de protecció civil municipal (DUPROCIM) (TA 0) · 99/108 pàg. · https://www.folgueroles.cat/media/repository/plans_i_campanyes/DUPROCIM_PUBLIC.pdf
- `ordenances-reguladores/OR-2022-af0850` — Pla director del servei municipal d'abastament d'aigua · 75/83 pàg. · https://www.folgueroles.cat/media/repository/documents_oficials/normativa_general/doc/Pla-20Director-20Aigua.pdf
- `ordenances-reguladores/OR-2022-cddb20` — Pla d'accessibilitat · 427/430 pàg. · https://www.folgueroles.cat/media/repository/documents_oficials/normativa_general/doc/Pla_Accessibilitat.pdf
- `ordenances-reguladores/OR-2021-ea5ad7` — Planejament urbanístic — Aprovació definitiva de modificació — Pla d'ordenació urbanística municipal (POUM) / Anunci emès pel Departament de la Vicepresidència i de Polítiques Digitals i Territori (DOGC 8446) · cap text · https://portaldogc.gencat.cat/utilsEADOP/AppJava/PdfProviderServlet?documentId=904998&type=01&language=ca_ES
- `pagina-portal/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--ef8b3b` — Planejament urbanístic — Aprovació definitiva de modificació — Pla d'ordenació urbanística municipal (POUM) / Anunci emès pel Departament de la Vicepresidència i de Polítiques Digitals i Territori (DOGC 8446) · cap text · https://portaldogc.gencat.cat/utilsEADOP/AppJava/PdfProviderServlet?documentId=904998&type=01&language=ca_ES

### Bigues i Riells del Fai (08023)

2 documents pendents · 216 pàgines · 132 ja llegits amb OCR de 2842 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--b094fa` — 20260116 Acta de la JGL · cap text · https://seu-e.cat/documents/27966/22041856/20260116+Acta+de+la+JGL/b86afe67-cffd-491e-affb-04e1fefcc220
- `pagina-portal/doc--gestio-economica--patrimoni--inventari-de-bens-mobles-de-valor-historic-i-artistic--64e51c` — Catàleg de béns a protegir · cap text · https://seu-e.cat/documents/27966/8602109/Cat%C3%A0leg+de+b%C3%A9ns+a+protegir/06cf66e9-ece3-4de4-8f77-1a5e4c951358

### Albinyana (43002)

9 documents pendents · 207 pàgines · 135 ja llegits amb OCR de 1919 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--4714a4` — Reglament que regula el subministrament d'aigua — Aprovació inicial (BOPT 171) · cap text · https://dibaaps.diba.cat/vnis/temp/CIDO_bopt_2008_07_20080723_BOPT_20080723_007_007.pdf
- `pagina-sede/doc--serveis-i-tramits--serveis--atencio-ciutadana--b607f3` — CALENDARI DEIXALLERIA MÒBIL 2026 · cap text · https://albinyana.eadministracio.cat/preview-document/505d6aa4-d2af-47d1-ab00-ec05e44e2bc6
- `pagina-sede/doc--contractes-convenis-i-subvencions--relacio-de-contractes--licitacions-en-tramit-perfil-de-contractant--d64d08` — Projecte renovació de xarxa subministrament d&#039;aigua Les Peces anoniminitzat · cap text · https://albinyana.eadministracio.cat/preview-document/c359f88c-8841-483e-ad66-c93b5952e13e
- `planejament-rpuc/RPUC-54818` — 3-1_Tipus i categories del sòl_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54818&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54819` — 3-2_Tipus i categories del sòl_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54819&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54820` — 5-1_Tipus i categories del sòl_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54820&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54821` — 5-5_Tipus i categories del sòl_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54821&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54822` — 5-6_Tipus i categories del sòl_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54822&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-43323` — I.7 Planejament vigent.Modificació normes subsidiaries de planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=43323&downloadType=attachment&idioma=ca

### Cardedeu (08046)

5 documents pendents · 199 pàgines · 139 ja llegits amb OCR de 1349 documents.

- `ordenances-reguladores/OR-2024-80adf9` — Pla local d'habitatge — Aprovació definitiva (TA 0) · 199/224 pàg. · https://www.cardedeu.cat/media/repository/plans_campanyes/Pla_Local_Habitatge_Cardedeu.pdf
- `ordenances-reguladores/OR-2024-b2407d` — Pla d'acció per a l'energia sostenible i el clima (PAESC) — Aprovació definitiva — Pla de transició energètica. Cap a un 2050 neutre en emissions (TA 0) · cap text · https://www.cardedeu.cat/media/repository/plans_campanyes/PAESC_-_Juliol_2024.pdf
- `planejament-rpuc/RPUC-278457` — 05.1.Catàleg de patrimoni arquitectònic i urbanístic de Cardedeu.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=278457&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-278458` — 05.2.Catàleg de patrimoni arquitectònic i urbanístic de Cardedeu.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=278458&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-278459` — 05.3.Catàleg de patrimoni arquitectònic i urbanístic de Cardedeu.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=278459&downloadType=attachment&idioma=ca

### Puig-reig (08175)

1 documents pendents · 193 pàgines · 163 ja llegits amb OCR de 1949 documents.

- `ordenances-reguladores/OR-2023-efb2b8` — Planejament urbanístic — Aprovació definitiva de modificació — Pla d'ordenació urbanística municipal / Anunci emès pel Departament de Territori (DOGC 8859) · cap text · https://portaldogc.gencat.cat/utilsEADOP/AppJava/PdfProviderServlet?documentId=952685&type=01&language=ca_ES

### Tona (08283)

16 documents pendents · 182 pàgines · 915 ja llegits amb OCR de 6924 documents.

- `ordenances-reguladores/OR-2024-c0c316` — Pla estratègic de subvencions · 93/116 pàg. · https://tona.cat/wp-content/uploads/DUPROCIM_TONA_2025.pdf
- `ordenances-reguladores/OR-2023-b90988` — Pla director d'abastament d'aigua potable — Aprovació definitiva (TA 0) · 93/116 pàg. · https://tona.cat/wp-content/uploads/DUPROCIM_TONA_2025.pdf
- `ordenances-reguladores/OR-2023-80f5be` — Pla jove · 93/116 pàg. · https://tona.cat/wp-content/uploads/DUPROCIM_TONA_2025.pdf
- `ordenances-reguladores/OR-2023-b2935b` — Pla de mobilitat urbana sostenible · 93/116 pàg. · https://tona.cat/wp-content/uploads/DUPROCIM_TONA_2025.pdf
- `ordenances-reguladores/OR-2022-c9ef96` — Pla de transició energètica — Aprovació inicial (TA 0) · 93/116 pàg. · https://tona.cat/wp-content/uploads/DUPROCIM_TONA_2025.pdf
- `ordenances-reguladores/OR-2022-c34577` — Pla d'actuació estratègica de poble intel·ligent — Aprovació inicial (TA 0) · 93/116 pàg. · https://tona.cat/wp-content/uploads/DUPROCIM_TONA_2025.pdf
- `ordenances-reguladores/OR-2020-721133` — Pla de protecció civil — Aprovació definitiva — Document únic de protecció civil municipal (DUPROCIM) (TA 0) · 93/116 pàg. · https://tona.cat/wp-content/uploads/DUPROCIM_TONA_2025.pdf
- `pagina-web/doc--participacio--processos-participatius-en-tramit--74b00d` — Cartell(PDF, 24,6 MB)(s'obre en una finestra nova) · cap text · https://tona.cat/wp-content/uploads/Cartell_monumentdonantssang.pdf
- `pagina-web/doc--participacio--processos-participatius-en-tramit--c06231` — Imatges(PDF, 6,9 MB)(s'obre en una finestra nova) · cap text · https://tona.cat/wp-content/uploads/Vista_proposta_reforma_2.pdf
- `pagina-web/doc--participacio--processos-participatius-en-tramit--5c4e2f` — Imatges(PDF, 579 KiB)(s'obre en una finestra nova) · cap text · https://tona.cat/wp-content/uploads/Vista_proposta_reforma_3.pdf
- `pagina-web/doc--informacio-institucional-i-organitzativa--organitzacio-politica-i-retribucions--carrecs-electes--6b75fa` — Declaració d’activitats · cap text · https://tona.cat/wp-content/uploads/Declaracio_activitats_Rosalia_extract.pdf
- `pagina-web/doc--informacio-institucional-i-organitzativa--organitzacio-politica-i-retribucions--carrecs-electes--7e11fe` — Declaració béns · cap text · https://tona.cat/wp-content/uploads/Declaracio_bens_Rosalia_extract.pdf
- … i 4 més a `dades/ocr-pendents.json`

### Calaf (08031)

5 documents pendents · 178 pàgines · 186 ja llegits amb OCR de 2648 documents.

- `pagina-portal/doc--gestio-economica--gestio-economica--auditories-de-comptes--5c1afc` — Informe econòmic i financer de l'Ajuntament de Calaf EXERCICI 2014 · cap text · https://seu-e.cat/documents/741689/0/Informe+econ%C3%B2mic+i+financer+de+l%27Ajuntament+de+Calaf+EXERCICI+2014.pdf/a7dc4b99-e9a7-4970-87a1-c5fd7cbf2510
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--resolucions-administratives-judicials-i-rellevants--53b94a` — Sentencia 2026-2021 · cap text · https://seu-e.cat/documents/741689/22285321/20210920_Sent%C3%A8ncia+2026.2021+a+favor+de+l%27Ajuntament+de+Calaf+contra+P.+B.+H.+Recurs+de+suplicaci%C3%B3..pdf/edee83ad-1a79-42d2-9fbd-dae870a60114
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--estudis-d-impacte-ambiental-i-paisatgistic--bb5fdb` — Informe mediambiental · cap text · https://seu-e.cat/documents/741689/8376295/Informe+mediambiental/720df3a3-a3fb-4251-b806-bef3708e5865
- `pagina-sede/doc--informacio-institucional-i-organitzativa--informacio-institucional--competencies-i-funcions--b7ac86` — Responsable de comunicació i premsa · cap text · https://calaf.eadministracio.cat/preview-document/3c1d67e8-250c-4736-b44d-8533eb87c96e
- `pagina-sede/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--0e7c14` — Sentència 2026.2021 a favor de l&#039;Ajuntament de Calaf contra P. B. H. Recurs de suplicació. · cap text · https://calaf.eadministracio.cat/preview-document/c05acf48-3f8f-468a-a47a-4384945c5a4c

### Granollers (08096)

7 documents pendents · 176 pàgines · 450 ja llegits amb OCR de 6387 documents.

- `ordenances-reguladores/OR-2022-258c6a` — Pla director de les Muralles Medievals de Granollers i els seus corredossos · 161/245 pàg. · https://seuelectronica.granollers.cat/portal/sede/RecursosWeb/DOCUMENTOS/1/0_7847_1.pdf
- `ordenances-reguladores/OR-2021-ea3290` — Pla per a la reactivació de la política cultural i creativa de Granollers post COVID-19 · 78/88 pàg. · https://seuelectronica.granollers.cat/portal/sede/RecursosWeb/DOCUMENTOS/1/0_7841_1.pdf
- `ordenances-reguladores/OR-2018-7fadd2` — Pla de protecció civil — Aprovació definitiva — Document únic de protecció civil municipal (DUPROCIM) (TA 0) · 203/258 pàg. · https://seuelectronica.granollers.cat/portal/sede/RecursosWeb/DOCUMENTOS/1/0_3737_1.pdf
- `ordenances-reguladores/OR-2017-ad0f8c` — Pla local d'habitatge — Aprovació inicial — 2018-2023 (TA 0) · 187/211 pàg. · https://seuelectronica.granollers.cat/portal/sede/RecursosWeb/DOCUMENTOS/1/0_3409_1.pdf
- `pagina-portal/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--calendari-i-padrons-fiscals--24a8d2` — Calendari i padrons fiscals per a l'any 2023 — Exposició al públic — Padró de les quotes en concepte de menjador de l'Escola Municipal Salvador Llobet, abril (BOPB 0) · cap text · https://bop.diba.cat/anunci/descarrega-pdf/3475271
- `pagina-portal/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--calendari-i-padrons-fiscals--7f987a` — Calendari i padrons fiscals per a l'any 2023 — Exposició al públic — Padró de les quotes en concepte de menjador de l'Escola Municipal Salvador Llobet, febrer (BOPB 0) · cap text · https://bop.diba.cat/anunci/descarrega-pdf/3422929
- `pagina-portal/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--calendari-i-padrons-fiscals--192ebd` — Calendari i padrons fiscals per a l'any 2023 — Exposició al públic — Padró de les quotes en concepte de menjador de l'Escola Municipal Salvador Llobet, setembre (BOPB 0) · cap text · https://bop.diba.cat/anunci/descarrega-pdf/3553160

### Palamós i Sant Joan (17118)

3 documents pendents · 159 pàgines · 90 ja llegits amb OCR de 3292 documents.

- `ordenances-reguladores/OR-2011-73d36b` — Pla local d'habitatge — Aprovació definitiva — Annexos (TA 0) · 150/188 pàg. · http://documents.palamos.cat/impressio/601_8_66189483.pdf
- `ordenances-reguladores/OR-2011-3a3fe7` — Pla local d'habitatge — Aprovació definitiva (TA 0) · 150/217 pàg. · http://documents.palamos.cat/impressio/600_8_1042029041.pdf
- `ordenances-reguladores/OR-2011-6dadb7` — Pla d'acció local per la sostenibilitat · 150/204 pàg. · http://documents.palamos.cat/impressio/603_8_1897346117.pdf

### Riells i Viabrea (17146)

2 documents pendents · 150 pàgines · 76 ja llegits amb OCR de 1954 documents.

- `ordenances-reguladores/OR-2023-cf306d` — Pla d'acció per la millora de l'activitat econòmica — Aprovació definitiva (TA 33) · 212/318 pàg. · https://www.seu-e.cat/documents/663872/13650104/Projecte+Pla+d%E2%80%99Acci%C3%B3+per+la+Millora+de+l%27Activitat+Econ%C3%B2mica+de+Riells+17102022/62535cd5-de05-459c-ba7f-70d66b32a8a0
- `ordenances-reguladores/OR-2022-a97195` — Pla director d'abastament d'aigua potable · 121/165 pàg. · https://seu-e.cat/documents/663872/13265083/PLA+DIRECTOR+D%E2%80%99ABASTAMENT+D%E2%80%99AIGUA+POTABLE+RIELLS+I+VIABREA/b17ef900-2a52-486b-a339-98acafc07d9a

### Pobla de Claramunt (08165)

1 documents pendents · 147 pàgines · 30 ja llegits amb OCR de 1614 documents.

- `ordenances-reguladores/OR-2021-590183` — Pla de protecció civil — Aprovació inicial — Document únic de protecció civil municipal (DUPROCIM) (TA 0) · cap text · https://www.seu-e.cat/documents/2190725/18246185/ENG04861-05-21+-C%C3%B2pia+p%C3%BAblica.pdf/53612db8-be14-4887-ad6b-c4c5aae99821

### Bisbal del Penedès (43028)

3 documents pendents · 131 pàgines · 72 ja llegits amb OCR de 592 documents.

- `actes-de-ple/AP-2026-9fd73e` — Acta del Ple ordinària del 16 de març de 2026 · 248/251 pàg. · https://media.seu-e.cat/acteca/4302870005/2026/75fd4aad-3f29-4195-956d-872dfbd44184/ACTA%20PLN_2026_2.pdf
- `actes-de-ple/AP-2017-4a5bf2` — Acta del Ple ordinària del 19 de juny de 2017 · cap text · https://media.seu-e.cat/acteca/4302870005/2017/5f8cf603-6234-4e73-b9d0-0d1927869501/Acta%20Ple%20ordinari%2019-06-2017.pdf
- `actes-de-ple/AP-2013-3b5a34` — Acta del Ple extraordinària del 19 de abril de 2013 · 4/8 pàg. · https://media.seu-e.cat/acteca/4302870005/2013/f0543dd4-0df8-49c3-b496-14a946b3b2ea/2013-04-19_ACTA_PLE_EXTRAORDINARI.pdf

### Roda de Ter (08183)

2 documents pendents · 117 pàgines · 662 ja llegits amb OCR de 3676 documents.

- `pagina-portal/doc--gestio-economica--pressupost--pressupost--8b93c2` — Pressupost any 2026 · cap text · https://seu-e.cat/documents/1929353/20618032/PRESSUPOST+2026.pdf/abadcb11-209f-471f-8a5b-ba0ce9f338a2
- `planejament-rpuc/RPUC-204490` — 05.Normes subsidiàries planejament vigent.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204490&downloadType=attachment&idioma=ca

### Cardona (08047)

1 documents pendents · 115 pàgines · 252 ja llegits amb OCR de 2478 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--resolucions-i-decrets--e30f6b` — octubre · cap text · https://seu-e.cat/documents/9567221/21251291/decrets_CARDONA_octubre_2026_anonimitzats.pdf/a53fc1d9-86b7-4547-beed-4839c14c27cc

### Llagosta (08105)

11 documents pendents · 114 pàgines · 389 ja llegits amb OCR de 3023 documents.

- `convocatories-personal/CP-2018-bab9af` — 1 plaça de Conserge — Bases específiques. Convocatòria. Temari (TA 0) · cap text · https://www.llagosta.cat/pdf?pdfurl=https://www.llagosta.cat/media/repository/recursos/avisos/bases_convocatoria_personal/bases_conserges.pdf&iframe=true&height=100%&width=100%
- `convocatories-personal/CP-2018-5c3ac7` — 1 plaça d'Educador social — Bases específiques. Convocatòria. Temari (TA 0) · cap text · https://www.llagosta.cat/pdf?pdfurl=https://www.llagosta.cat/media/repository/recursos/avisos/bases_convocatoria_personal/bases_educador_social.pdf&iframe=true&height=100%&width=100%
- `convocatories-personal/CP-2017-f2149e` — 1 plaça d'Administratiu — Bases específiques. Convocatòria. Temari (TA 0) · cap text · https://www.llagosta.cat/pdf?pdfurl=https://www.llagosta.cat/media/repository/seu-electronica/documents/avisos/bases_contractes_relleu_administratiu-va.pdf&iframe=true&height=100%&width=100%
- `convocatories-subvencions/CS-2017-073eee` — Concurs fotogràfic de la Setmana de la Mobilitat · cap text · https://www.llagosta.cat/pdf?pdfurl=https://www.llagosta.cat/media/repository/recursos/bases_concursos/bases_concurs_foto_mobilitat_2017.pdf&iframe=true&height=100%&width=100%
- `ordenances-reguladores/OR-2007-728932` — Pla de recepció i acollida (PRAM) · 150/194 pàg. · https://www.seu-e.cat/documents/27933/7958193/Pla+acollida+2007/81774938-630c-45b1-96be-af355d849f47
- `pagina-portal/doc--gestio-economica--pressupost--execucio-pressupostaria-trimestral--addfab` — Execució pressupostària 4t T · cap text · https://www.seu-e.cat/documents/29295/11396499/estat+execucio++4+T+2020.pdf/ac6726a3-ba40-4868-b635-22a704cfc9c0
- `pagina-portal/doc--gestio-economica--pressupost--execucio-pressupostaria-trimestral--292fd5` — Execució pressupostària 1r T · cap text · https://www.seu-e.cat/documents/29295/9564942/Execuci%C3%B3+1t+2019/5ab23f2d-b498-4aeb-9b54-edde0bdda668
- `planejament-rpuc/RPUC-155935` — O.06.Programa d'actuació i sectors de desenvoupament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=155935&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-155936` — Plànol Normativa.Solució 1 Alçat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=155936&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-155937` — Plànol Normativa.Solució 2 Alçat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=155937&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-155938` — Plànol Normativa.Solució 3 Alçat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=155938&downloadType=attachment&idioma=ca

### Parets del Vallès (08159)

29 documents pendents · 113 pàgines · 53 ja llegits amb OCR de 434 documents.

- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--3ba0db` — Plànol 0.10 PGO · cap text · https://www.parets.cat/media/repository/ajuntament/Informacio_oficial/Normativa_urbanistica/10.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--0b3ee8` — Memòria · cap text · https://www.parets.cat/media/repository/ajuntament/Informacio_oficial/Normativa_urbanistica/Pla_de_millora_de_l_Eixample/memoria-eix.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--58dd60` — Plànol 2 Estat actual del sòl i topografia · cap text · https://www.parets.cat/media/repository/ajuntament/Informacio_oficial/Normativa_urbanistica/Avanc_del_pla_de_millora_del_sector_PE4_zona_central/p2.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--14f75e` — Plànol 4 Ordenació general del sòl i l'edificació · cap text · https://www.parets.cat/media/repository/ajuntament/Informacio_oficial/Normativa_urbanistica/Avanc_del_pla_de_millora_del_sector_PE4_zona_central/p4.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--8169e3` — Plànol 6.1 Seccions Transversals · cap text · https://www.parets.cat/media/repository/ajuntament/Informacio_oficial/Normativa_urbanistica/Avanc_del_pla_de_millora_del_sector_PE4_zona_central/p6_1.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--04d907` — Plànol 6.2 Seccions Transversals · cap text · https://www.parets.cat/media/repository/ajuntament/Informacio_oficial/Normativa_urbanistica/Avanc_del_pla_de_millora_del_sector_PE4_zona_central/p6_2.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--4b2009` — Plànol 5 Règim del sòl edificable · cap text · https://www.parets.cat/media/repository/ajuntament/Informacio_oficial/Normativa_urbanistica/Avanc_del_pla_de_millora_del_sector_PE4_zona_central/p5.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--0bae3b` — Plànol 6.3 Seccions Transversals · cap text · https://www.parets.cat/media/repository/ajuntament/Informacio_oficial/Normativa_urbanistica/Avanc_del_pla_de_millora_del_sector_PE4_zona_central/p6_3.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--ba5d32` — Plànol 7 Xarxes de serveis · cap text · https://www.parets.cat/media/repository/ajuntament/Informacio_oficial/Normativa_urbanistica/Avanc_del_pla_de_millora_del_sector_PE4_zona_central/p7.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--0732ca` — Plànol 8 Desenvolupament per subsectors · cap text · https://www.parets.cat/media/repository/ajuntament/Informacio_oficial/Normativa_urbanistica/Avanc_del_pla_de_millora_del_sector_PE4_zona_central/p8.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--459a3e` — Plànol 9 Propietat del sòl · cap text · https://www.parets.cat/media/repository/ajuntament/Informacio_oficial/Normativa_urbanistica/Avanc_del_pla_de_millora_del_sector_PE4_zona_central/p9.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--34cd06` — Plànol 10 Resum de les zones afectades per potencial contaminació · cap text · https://www.parets.cat/media/repository/ajuntament/Informacio_oficial/Normativa_urbanistica/Avanc_del_pla_de_millora_del_sector_PE4_zona_central/p1O.pdf
- … i 17 més a `dades/ocr-pendents.json`

### Gavet de la Conca (25098)

1 documents pendents · 108 pàgines · 50 ja llegits amb OCR de 1025 documents.

- `ordenances-reguladores/OR-2020-a2c976` — Pla director de l'aigua · 85/193 pàg. · https://gavet.cat/ajuntament/projectes/pda-municipi-gavet-de-la-conca_signat.pdf

### Breda (17027)

26 documents pendents · 92 pàgines · 122 ja llegits amb OCR de 2929 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--000648` — 2.2+Classificació+del+sòl · cap text · https://seu-e.cat/documents/2739283/15428363/2.2+Classificaci%C3%B3+del+s%C3%B2l/73b5d121-496d-4024-b2b6-4dc9801a9f92
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--72e8f6` — 2.1+Estructura+Orgànica+del+territori · cap text · https://seu-e.cat/documents/2739283/15428363/2.1+Estructura+Org%C3%A0nica+del+territori/738d8fff-f3c6-4db5-a86f-bfa60b0881e2
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--b069cf` — 1.6+Energia+electrica+i+enllumenat+públic · cap text · https://seu-e.cat/documents/2739283/15428363/1.6+Energia+electrica+i+enllumenat+p%C3%BAblic/eca0a6ce-06ce-45e5-ac2c-8c813459a0d5
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--c5a1da` — 1.5+Equipaments · cap text · https://seu-e.cat/documents/2739283/15428363/1.5+Equipaments/296b801d-2171-43c2-bf56-4f9da6eb5175
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--03a82d` — 1.4+Estat+de+la+Vialitat · cap text · https://seu-e.cat/documents/2739283/15428363/1.4+Estat+de+la+Vialitat/1953f456-a997-441d-8733-181b1536d826
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--feef79` — 1.3+Estructura+de+la+propietat · cap text · https://seu-e.cat/documents/2739283/15428363/1.3+Estructura+de+la+propietat/efd9a7b2-ba00-4c7a-9e0e-9ab425f6f3de
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--f37141` — 1.2+Estat+i+emmarcament+urbanistic+actuals · cap text · https://seu-e.cat/documents/2739283/15428363/1.2+Estat+i+emmarcament+urbanistic+actuals/96e6033e-9434-4a58-9e85-8311830851b5
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--adde40` — 1.1+Emmarcament+territorial · cap text · https://seu-e.cat/documents/2739283/15428363/1.1+Emmarcament+territorial/394bd681-0251-4a71-b0d8-1e6f2a0847a4
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--d20d3e` — O-3_Text_Refós.Alçats.pdf · cap text · https://seu-e.cat/documents/2739283/15434152/O-3_Text_Ref%C3%B3s.Al%C3%A7ats.pdf/ec60ed3e-4fb9-4664-8a79-b18a9ab06aa4
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--06e51e` — O-4_Implantació_Vial_de_7.00M_i_Zones_Afectades.pdf · cap text · https://seu-e.cat/documents/2739283/15433671/O-4_Implantaci%C3%B3_Vial_de_7.00M_i_Zones_Afectades.pdf/ee70c44a-2aa1-4cdd-9b8a-6d031be472c3
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--634360` — O-3_Implantació_Vial_de_8.00M_i_Zones_Afectades.pdf · cap text · https://seu-e.cat/documents/2739283/15433671/O-3_Implantaci%C3%B3_Vial_de_8.00M_i_Zones_Afectades.pdf/0acaae29-4d3d-407d-af15-3a79a5cfec07
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--f38306` — I-2_Estat_Actual.pdf · cap text · https://seu-e.cat/documents/2739283/15433671/I-2_Estat_Actual.pdf/dc224a3e-ce80-41cd-8a7e-85e2516ed6a8
- … i 14 més a `dades/ocr-pendents.json`

### Vielha e Mijaran (25243)

84 documents pendents · 84 pàgines · 36 ja llegits amb OCR de 233 documents.

- `planejament-rpuc/RPUC-209420` — I.04.Estudi d'alternatives per a la mobilitat de la N-230.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=209420&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-209421` — I.05.Estudi d'alternatives per a la mobilitat de la C-28.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=209421&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-267310` — I.01. Plànols Annex 4. Àmbit d'estudi del PEU de la Garona. Elements a considerar. Naut Aran.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=267310&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-267311` — I.02. Plànols Annex 4. Àmbit d'estudi del PEU de la Garona. Elements a considerar. Vielha - Mitjaran .pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=267311&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-267312` — I.03. Plànols Annex 4. Àmbit d'estudi del PEU de la Garona. Elements a considerar. Vielha - Mitjaran (Aubèrt).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=267312&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-267313` — I.04. Plànols Annex 4. Àmbit d'estudi del PEU de la Garona. Elements a considerar. Baish Aran.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=267313&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262676` — 403 Nucli urbà. Normativa de l'ús del sòl. Les.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262676&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262677` — 404 Nucli urbà. Normativa de l'ús del sòl. Les.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262677&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262678` — 405 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262678&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262679` — 406 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262679&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262680` — 407 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262680&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262681` — 408 Nucli urbà. Normativa de l'ús del sòl. Vilamós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262681&downloadType=attachment&idioma=ca
- … i 72 més a `dades/ocr-pendents.json`

### Santa Maria de Palautordera (08259)

8 documents pendents · 83 pàgines · 228 ja llegits amb OCR de 2672 documents.

- `convocatories-personal/CP-2021-98347f` — 1 plaça de Psicòleg per a la direcció tècnica del centre Afadis · cap text · https://www.smpalautordera.cat/pdf?file=/media/repository/noticies/Oferta_de_feina_Direccio_Tecnica.pdf&iframe=true&height=100%&width=100%
- `ordenances-reguladores/OR-2020-517788` — Mesures adoptades per la situació de la crisi sanitària ocasionada per la COVID-19 — Exposició al públic — Modificació del calendari fiscal (TA 0) · cap text · https://www.smpalautordera.cat/pdf?file=/media/repository/ajuntament/regidories/Cultura/Altres/Mesures_per_arees.pdf&iframe=true&height=100%&width=100%
- `ordenances-reguladores/OR-2015-226501` — Pla de seguretat viària · 108/122 pàg. · https://www.smpalautordera.cat/media/repository/import/documents/actions/2015-pla-local-seguretat-viaria.pdf
- `ordenances-reguladores/OR-2011-b5b42b` — Pla d'acció per a l'energia sostenible (PAES) · 215/223 pàg. · https://www.smpalautordera.cat/media/repository/import/documents/actions/paes.pdf
- `ordenances-reguladores/OR-2009-d42c0a` — Agenda 21 · 60/68 pàg. · https://www.smpalautordera.cat/media/repository/import/documents/actions/agenda21-doc-sintesi.pdf
- `ordenances-reguladores/OR-1999-5123a7` — Pla d'Actuació Municipal d'Emergències per a Incendis Forestals · cap text · https://dibaaps.diba.cat/vnis/temp/CIDO_bopb_1999_12_19991201_BOPB_19991201_055_055.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--plans-i-programes-sobre-les-politiques-publiques--fc9c98` — PAES_participacio · cap text · https://www.smpalautordera.cat/media/repository/import/documents/actions/paes-participacio.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--plans-i-programes-sobre-les-politiques-publiques--cfb4ca` — PAES_seap_template · cap text · https://www.smpalautordera.cat/media/repository/import/documents/actions/paes-seap-template.pdf

### Balsareny (08018)

1 documents pendents · 82 pàgines · 114 ja llegits amb OCR de 3102 documents.

- `actes-de-ple/AP-2025-304ea5` — Acta del Ple ordinària del 31 de juliol de 2025 · 40/122 pàg. · https://media.seu-e.cat/acteca/801800000/2025/a27a5825-60da-4d4e-9449-f4296f4b5a1f/ACTA%2031-7-2025%20I%20anonimitzada.pdf

### Arres (25031)

78 documents pendents · 78 pàgines · 10 ja llegits amb OCR de 398 documents.

- `planejament-rpuc/RPUC-262676` — 403 Nucli urbà. Normativa de l'ús del sòl. Les.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262676&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262677` — 404 Nucli urbà. Normativa de l'ús del sòl. Les.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262677&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262678` — 405 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262678&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262679` — 406 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262679&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262680` — 407 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262680&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262681` — 408 Nucli urbà. Normativa de l'ús del sòl. Vilamós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262681&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262682` — 409 Nucli urbà. Normativa de l'ús del sòl. Arres de Jus - Arres de Sus.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262682&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262683` — 410 Nucli urbà. Normativa de l'ús del sòl. Es Bordes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262683&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262684` — 411 Nucli urbà. Normativa de l'ús del sòl. Arrú.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262684&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262685` — 412 Nucli urbà. Normativa de l'ús del sòl. Benós i Begós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262685&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262686` — 413 Nucli urbà. Normativa de l'ús del sòl. Arrós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262686&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262687` — 414 Nucli urbà. Normativa de l'ús del sòl. Vila.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262687&downloadType=attachment&idioma=ca
- … i 66 més a `dades/ocr-pendents.json`

### Bausen (25045)

78 documents pendents · 78 pàgines · 17 ja llegits amb OCR de 295 documents.

- `planejament-rpuc/RPUC-262676` — 403 Nucli urbà. Normativa de l'ús del sòl. Les.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262676&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262677` — 404 Nucli urbà. Normativa de l'ús del sòl. Les.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262677&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262678` — 405 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262678&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262679` — 406 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262679&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262680` — 407 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262680&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262681` — 408 Nucli urbà. Normativa de l'ús del sòl. Vilamós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262681&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262682` — 409 Nucli urbà. Normativa de l'ús del sòl. Arres de Jus - Arres de Sus.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262682&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262683` — 410 Nucli urbà. Normativa de l'ús del sòl. Es Bordes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262683&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262684` — 411 Nucli urbà. Normativa de l'ús del sòl. Arrú.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262684&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262685` — 412 Nucli urbà. Normativa de l'ús del sòl. Benós i Begós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262685&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262686` — 413 Nucli urbà. Normativa de l'ús del sòl. Arrós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262686&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262687` — 414 Nucli urbà. Normativa de l'ús del sòl. Vila.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262687&downloadType=attachment&idioma=ca
- … i 66 més a `dades/ocr-pendents.json`

### Bòrdes (25057)

78 documents pendents · 78 pàgines · 55 ja llegits amb OCR de 616 documents.

- `planejament-rpuc/RPUC-262676` — 403 Nucli urbà. Normativa de l'ús del sòl. Les.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262676&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262677` — 404 Nucli urbà. Normativa de l'ús del sòl. Les.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262677&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262678` — 405 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262678&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262679` — 406 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262679&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262680` — 407 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262680&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262681` — 408 Nucli urbà. Normativa de l'ús del sòl. Vilamós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262681&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262682` — 409 Nucli urbà. Normativa de l'ús del sòl. Arres de Jus - Arres de Sus.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262682&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262683` — 410 Nucli urbà. Normativa de l'ús del sòl. Es Bordes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262683&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262684` — 411 Nucli urbà. Normativa de l'ús del sòl. Arrú.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262684&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262685` — 412 Nucli urbà. Normativa de l'ús del sòl. Benós i Begós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262685&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262686` — 413 Nucli urbà. Normativa de l'ús del sòl. Arrós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262686&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262687` — 414 Nucli urbà. Normativa de l'ús del sòl. Vila.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262687&downloadType=attachment&idioma=ca
- … i 66 més a `dades/ocr-pendents.json`

### Bossòst (25059)

78 documents pendents · 78 pàgines · 22 ja llegits amb OCR de 867 documents.

- `planejament-rpuc/RPUC-262676` — 403 Nucli urbà. Normativa de l'ús del sòl. Les.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262676&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262677` — 404 Nucli urbà. Normativa de l'ús del sòl. Les.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262677&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262678` — 405 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262678&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262679` — 406 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262679&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262680` — 407 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262680&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262681` — 408 Nucli urbà. Normativa de l'ús del sòl. Vilamós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262681&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262682` — 409 Nucli urbà. Normativa de l'ús del sòl. Arres de Jus - Arres de Sus.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262682&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262683` — 410 Nucli urbà. Normativa de l'ús del sòl. Es Bordes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262683&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262684` — 411 Nucli urbà. Normativa de l'ús del sòl. Arrú.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262684&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262685` — 412 Nucli urbà. Normativa de l'ús del sòl. Benós i Begós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262685&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262686` — 413 Nucli urbà. Normativa de l'ús del sòl. Arrós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262686&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262687` — 414 Nucli urbà. Normativa de l'ús del sòl. Vila.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262687&downloadType=attachment&idioma=ca
- … i 66 més a `dades/ocr-pendents.json`

### Canejan (25063)

78 documents pendents · 78 pàgines · 9 ja llegits amb OCR de 473 documents.

- `planejament-rpuc/RPUC-262676` — 403 Nucli urbà. Normativa de l'ús del sòl. Les.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262676&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262677` — 404 Nucli urbà. Normativa de l'ús del sòl. Les.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262677&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262678` — 405 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262678&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262679` — 406 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262679&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262680` — 407 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262680&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262681` — 408 Nucli urbà. Normativa de l'ús del sòl. Vilamós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262681&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262682` — 409 Nucli urbà. Normativa de l'ús del sòl. Arres de Jus - Arres de Sus.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262682&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262683` — 410 Nucli urbà. Normativa de l'ús del sòl. Es Bordes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262683&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262684` — 411 Nucli urbà. Normativa de l'ús del sòl. Arrú.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262684&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262685` — 412 Nucli urbà. Normativa de l'ús del sòl. Benós i Begós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262685&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262686` — 413 Nucli urbà. Normativa de l'ús del sòl. Arrós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262686&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262687` — 414 Nucli urbà. Normativa de l'ús del sòl. Vila.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262687&downloadType=attachment&idioma=ca
- … i 66 més a `dades/ocr-pendents.json`

### Les (25121)

78 documents pendents · 78 pàgines · 17 ja llegits amb OCR de 633 documents.

- `planejament-rpuc/RPUC-262676` — 403 Nucli urbà. Normativa de l'ús del sòl. Les.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262676&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262677` — 404 Nucli urbà. Normativa de l'ús del sòl. Les.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262677&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262678` — 405 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262678&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262679` — 406 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262679&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262680` — 407 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262680&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262681` — 408 Nucli urbà. Normativa de l'ús del sòl. Vilamós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262681&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262682` — 409 Nucli urbà. Normativa de l'ús del sòl. Arres de Jus - Arres de Sus.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262682&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262683` — 410 Nucli urbà. Normativa de l'ús del sòl. Es Bordes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262683&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262684` — 411 Nucli urbà. Normativa de l'ús del sòl. Arrú.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262684&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262685` — 412 Nucli urbà. Normativa de l'ús del sòl. Benós i Begós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262685&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262686` — 413 Nucli urbà. Normativa de l'ús del sòl. Arrós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262686&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262687` — 414 Nucli urbà. Normativa de l'ús del sòl. Vila.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262687&downloadType=attachment&idioma=ca
- … i 66 més a `dades/ocr-pendents.json`

### Naut Aran (25025)

78 documents pendents · 78 pàgines · 27 ja llegits amb OCR de 430 documents.

- `planejament-rpuc/RPUC-262676` — 403 Nucli urbà. Normativa de l'ús del sòl. Les.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262676&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262677` — 404 Nucli urbà. Normativa de l'ús del sòl. Les.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262677&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262678` — 405 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262678&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262679` — 406 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262679&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262680` — 407 Nucli urbà. Normativa de l'ús del sòl. Bossost.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262680&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262681` — 408 Nucli urbà. Normativa de l'ús del sòl. Vilamós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262681&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262682` — 409 Nucli urbà. Normativa de l'ús del sòl. Arres de Jus - Arres de Sus.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262682&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262683` — 410 Nucli urbà. Normativa de l'ús del sòl. Es Bordes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262683&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262684` — 411 Nucli urbà. Normativa de l'ús del sòl. Arrú.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262684&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262685` — 412 Nucli urbà. Normativa de l'ús del sòl. Benós i Begós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262685&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262686` — 413 Nucli urbà. Normativa de l'ús del sòl. Arrós.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262686&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262687` — 414 Nucli urbà. Normativa de l'ús del sòl. Vila.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262687&downloadType=attachment&idioma=ca
- … i 66 més a `dades/ocr-pendents.json`

### Bellvei (43024)

5 documents pendents · 72 pàgines · 159 ja llegits amb OCR de 2885 documents.

- `actes-de-ple/AP-2026-f0cf41` — Acta del Ple ordinària del 23 de juliol de 2026 · 1/30 pàg. · https://media.seu-e.cat/acteca/4302490004/2026/03ff9138-71dc-49b8-bc34-a823c628dd7f/20261016_Acta_Acta%20ple_ACTA%20DEL%20PLE%202026-0004%20[Acta%20Ple%20Ordinari%20de%2023%20de%20juliol%20de%202026]%20(1)-71-100.pdf
- `convenis-col-laboracio/CVL-2013-103c23` — Conveni Únic entre l'Ajuntament de Bellvei, el Consell Comarcal del Baix Penedès i l'Empresa Comarcal de Serveis Mediambientals del Baix Penedès, S.L., descriptiu de les condicions tècniques i econòmiques en les quals es prestaran els serveis de recollida, transport, tractament i/o eliminació dels residus municipals. · 30/40 pàg. · https://documents.dadesobertes.gencat.cat/convenis/docs/2013/2013_11_0020/2013_11_0020_0.pdf
- `pagina-sede/doc--serveis-i-tramits--serveis--atencio-ciutadana--7b50e7` — Planols · cap text · https://bellvei.eadministracio.cat/preview-document/d8fc1dc4-609e-4c70-8834-39ec7eeb9176
- `pagina-sede/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--e45c1c` — 2011-000224-Bellvei-Pla-3 · cap text · https://bellvei.eadministracio.cat/preview-document/ac241525-c9a6-4a55-9999-8f72d8855ae9
- `pagina-sede/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--e1a8c5` — 2011-000224-Bellvei-Pla-5 · cap text · https://bellvei.eadministracio.cat/preview-document/60f16fc9-0551-47e7-958f-dcef6beb7738

### Sant Salvador de Guardiola (08098)

4 documents pendents · 66 pàgines · 212 ja llegits amb OCR de 2857 documents.

- `ordenances-reguladores/OR-2024-d52214` — Pla d'actuació municipal (PAM) · cap text · https://www.santsalvadordeguardiola.cat/media/repository/plans_i_campanyes/20240913_Uns_altres_PAM_2023-2027_SSG_v3.pdf
- `pagina-portal/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--a587c4` — Pla d'actuació municipal (PAM) — Aprovació definitiva — 2023-2027 (TA 0) · cap text · https://www.santsalvadordeguardiola.cat/media/repository/plans_i_campanyes/20240913_Uns_altres_PAM_2023-2027_SSG_v3.pdf
- `planejament-rpuc/RPUC-272105` — O.5.1. Catàleg de béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272105&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272106` — O.5.2. Catàleg de béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272106&downloadType=attachment&idioma=ca

### Bellver de Cerdanya (25051)

3 documents pendents · 64 pàgines · 126 ja llegits amb OCR de 2752 documents.

- `convenis-col-laboracio/CVL-2022-58fa28` — Conveni de cooperació entre l'Ajuntament de Bellver de Cerdanya i el Consell Comarcal de la Cerdanya per a la clausura i segellament de l'abocador comarcal construït a Bellver de Cerdanya en el marc del Conveni de cooperació de 1997 signat entre les mateixes parts i l'Agència de Residus de Catalunya, i que estableix el marc jurídic per al manteniment, la millora i la gestió del centre de tractament i transferència de residus municipals existent, construït sobre els terrenys de l'antic abocador. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_1771/2022_11_1771_0.pdf
- `pagina-sede/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--590f0b` — J-2022-05-17 (09) · cap text · https://bellverdecerdanya.eadministracio.cat/preview-document/c957f138-cfbb-4554-9e29-6c9e8753427a
- `planejament-rpuc/RPUC-388` — A Bellver-Martinet-Prullans i Lles. Ambit de les normes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=388&downloadType=attachment&idioma=ca

### Olèrdola (08145)

3 documents pendents · 59 pàgines · 151 ja llegits amb OCR de 3333 documents.

- `ordenances-reguladores/OR-2025-81af46` — Pla d'accessibilitat · 631/688 pàg. · https://seu-e.cat/documents/8582580/0/Pla+Accessibilitat/b50b8d2e-18ec-401f-91f9-14ce813b80d5
- `planejament-rpuc/RPUC-169043` — N.04.Catàleg de masies i cases rurals.Inventari d'altres edificacions en sòl no urbanitzable.Situació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=169043&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-169044` — N.06.Programa d'actuació del territori.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=169044&downloadType=attachment&idioma=ca

### Campdevànol (17036)

5 documents pendents · 56 pàgines · 77 ja llegits amb OCR de 1278 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--a6659c` — Acta 18-2025 · cap text · https://seu-e.cat/documents/3620015/20260986/Acta+18-2025/0ce92051-d461-42b5-bda3-91718bb92227
- `planejament-rpuc/RPUC-241384` — AN.V.1_Estudi variant N260-GI401.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=241384&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-241413` — O.5.1_Catàleg del patrimoni municipal.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=241413&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-241411` — O.5.1.1_Catàleg de masies i cases rurals en sòl no urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=241411&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-241412` — O.5.1.2_Catàleg de masies i cases rurals en sòl no urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=241412&downloadType=attachment&idioma=ca

### Riudellots de la Selva (17150)

3 documents pendents · 54 pàgines · 76 ja llegits amb OCR de 2390 documents.

- `ordenances-reguladores/OR-2025-71bedc` — Pla director de drenatge — Aprovació definitiva — Fase 1 (TA 0) · 36/80 pàg. · https://seu-e.cat/documents/28820/7948680/Pla+director+de+drenatge+de+Riudellots+de+la+Selva+%28Fase+1%29/3926eb8e-87ae-4d89-aa63-fdfa99427eb0
- `ordenances-reguladores/OR-2021-b7029b` — Pla de protecció civil municipal — Aprovació definitiva — Document únic de protecció civil municipal (DUPROCIM) (TA 0) · 138/145 pàg. · https://seu-e.cat/documents/28820/7948680/Pla+de+protecci%C3%B3+civil+any+2021/0659e92b-cfa7-4353-895a-0d2126d50acc
- `ordenances-reguladores/OR-2018-0bd673` — Pla director d'abastament d'aigua potable — Aprovació definitiva (TA 0) · 68/71 pàg. · https://seu-e.cat/documents/28820/7948680/Pla+director+d%27abastament+d%27aigua+potable/57b43e13-482e-4aa1-a83a-86fed0a2d225

### Bruc (08025)

4 documents pendents · 50 pàgines · 179 ja llegits amb OCR de 2239 documents.

- `actes-de-ple/AP-2026-62b533` — Acta del Ple extraordinària del 17 de juny de 2026 · 23/26 pàg. · https://media.seu-e.cat/acteca/802530008/2026/f1dde499-545d-4594-82ab-c617509a654e/ACTA%20PLE%20EXTRAORD%20URG%204%2017062026_s.pdf
- `actes-de-ple/AP-2022-4097d0` — Acta del Ple ordinària del 18 de maig de 2022 · 8/12 pàg. · https://media.seu-e.cat/acteca/802530008/2022/b4ff13db-085d-41b2-900f-5170f0b36cd3/ACTAMAIGPLEPostJP_10062022.pdf
- `ordenances-reguladores/OR-2025-8ae26b` — Mapa del soroll i mapa de capacitat acústica — Aprovació definitiva (TA 0) · 70/109 pàg. · https://www.bruc.cat/media/repository/normativa_documents/informes/Mapa_acustic_del_Bruc/2023_27107_-_mapa_soroll_i_capacitat_-_aj._el_bruc.pdf
- `ordenances-reguladores/OR-2022-2cc945` — Protocol de prevenció i actuació enfront de casos d'assetjament sexual, assetjament per raó de sexe i assetjament per motiu d'orientació sexual — Aprovació inicial (TA 0) · 21/25 pàg. · https://www.bruc.cat/media/repository/documents_generics/XM08025tELBRUCAJUNTAMENT.pdf

### Vilanova de Prades (43168)

3 documents pendents · 47 pàgines · 33 ja llegits amb OCR de 525 documents.

- `ordenances-reguladores/OR-2023-c379a7` — Pla de seguretat viària · 353/398 pàg. · https://www.seu-e.cat/documents/1658702/16456167/les+actuacions+contemplades+en+el+Pla+Local+de+Seguretat+Vi%C3%A0ria+de+Vilanova+de+Prades.pdf/6c6238b6-d85c-4cb8-b684-035bcce02e66
- `planejament-rpuc/RPUC-229554` — O.07.Qualificació sòl urbà. Proposta precatàleg patrimoni. Proposta ordenació edificació PA. Alineacions i rasants.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=229554&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-229557` — O.09.Precatàleg específic de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=229557&downloadType=attachment&idioma=ca

### Juneda (25119)

6 documents pendents · 42 pàgines · 25 ja llegits amb OCR de 2173 documents.

- `convocatories-subvencions/CS-2023-c3df4d` — 24è Premi Joan Duch de Poesia per a Joves Escriptors · 19/26 pàg. · http://www.juneda.cat/noticies/Bases_Duch2023.pdf
- `convocatories-subvencions/CS-2022-b30200` — 1r Concurs de decoració de balcons i carrers amb motiu de la Festa Major · 19/26 pàg. · http://www.juneda.cat/noticies/BASESDECORACICARRERSFM22.pdf
- `convocatories-subvencions/CS-2022-5457ad` — 6è Premi Carles Hac Mor per a plaquetes d'escriptura subversiva · 19/26 pàg. · http://www.juneda.cat/noticies/Bases_Premi_Carles_Hac_Mor_2022_ee2.pdf
- `convocatories-subvencions/CS-2022-59444d` — 23è Premi Joan Duch de Poesia per a Joves Escriptors · 19/26 pàg. · http://www.juneda.cat/noticies/Bases_Premi_Joan_Duch_2022_e2_.pdf
- `convocatories-subvencions/CS-2021-5706fa` — 5è Premi Carles Hac Mor a plaquettes d'escriptura subversiva 2021 · 19/26 pàg. · http://www.juneda.cat/noticies/BasesPremiCarlesHacMor2021.pdf
- `convocatories-subvencions/CS-2021-65847a` — 22è Premi Joan Duch de Poesia per a Joves Escriptors 2021 · 19/26 pàg. · http://www.juneda.cat/noticies/BasesPremiJoanDuch2021.pdf

### Rocafort de Queralt (43130)

13 documents pendents · 40 pàgines · 8 ja llegits amb OCR de 349 documents.

- `actes-de-ple/AP-2026-e04783` — Acta del Ple ordinària del 27 de maig de 2026 · 135/142 pàg. · https://media.seu-e.cat/acteca/4313030008/2026/4520b55b-099a-4c63-891f-53d34cf74752/Acta%20Ple%20ordinari%20de%2027%20de%20maig%20de%202026.pdf
- `actes-de-ple/AP-2025-0b9f28` — Acta del Ple ordinària del 2 de octubre de 2025 · 60/63 pàg. · https://media.seu-e.cat/acteca/4313030008/2025/a8f2762a-fc3b-4a35-aa13-adf2c626cf4b/Acta%20Ple%20ordinari%20de%202%20d%27octubre%20de%202025.pdf
- `actes-de-ple/AP-2025-68e359` — Acta del Ple ordinària del 10 de març de 2025 · 81/89 pàg. · https://media.seu-e.cat/acteca/4313030008/2025/facdb9f9-6bb2-490d-b3fd-e38c5c3f4c11/Acta%20Ple%20ordinari%20de%2010%20de%20mar%e7%20de%202025.pdf
- `actes-de-ple/AP-2024-9a2b6d` — Acta del Ple extraordinària del 16 de abril de 2024 · 26/32 pàg. · https://media.seu-e.cat/acteca/4313030008/2024/cc337064-ba1f-47e3-8bf7-04851676c2d4/Acta%20Ple%20de%20data%2016%20d%27abril%20de%202024.pdf
- `actes-de-ple/AP-2023-c2a161` — Acta del Ple extraordinària del 29 de novembre de 2023 · 61/65 pàg. · https://media.seu-e.cat/acteca/4313030008/2023/e148a182-52d5-410a-91f7-abb6da82a3a1/12-%20Acta%20Ple%20extraordinari%20data%2029%20de%20novembre%20de%202023.pdf
- `actes-de-ple/AP-2022-87f6fd` — Acta del Ple urgent del 1 de juny de 2022 · 24/27 pàg. · https://media.seu-e.cat/acteca/4313030008/2022/75b51333-bafb-4449-95eb-efe06a795b32/4.%20Acta%20Ple%20extraordinari%20urgent%20de%201%20de%20juny%20de%202022.pdf
- `actes-de-ple/AP-2022-aa263c` — Acta del Ple ordinària del 23 de febrer de 2022 · 55/58 pàg. · https://media.seu-e.cat/acteca/4313030008/2022/6686101e-5818-4d58-a11c-1567d00c7186/1-%20Acta%20Ple%20Ordinari%20de%2023%20de%20febrer%20de%202022.pdf
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--ffd8af` — 2022 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/1434093/5037444/2022+Organismes+dependents+o+vinculats.pdf/d12ead02-4948-49f8-a788-7f959b1b7b85
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--8d6feb` — 2021 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/1434093/5037444/2021+Organismes+dependents+o+vinculats.pdf/9d47c098-0bf6-48a1-8dbe-c992036c13ed
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--1b609f` — 2020 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/1434093/5037444/2020+Organismes+dependents+o+vinculats.pdf/8fc1d726-ac7d-4874-93c0-a56810bd1662
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--812596` — 2022 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/1434093/5037444/2022+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/7d2b595b-262d-4ffe-9c3b-4407f9d88889
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--89dace` — 2021 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/1434093/5037444/2021+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/fb065ae2-e672-4edb-a96f-4614cc7c914a
- … i 1 més a `dades/ocr-pendents.json`

### Berga (08022)

4 documents pendents · 39 pàgines · 102 ja llegits amb OCR de 3037 documents.

- `actes-de-ple/AP-2014-158f08` — Acta del Ple ordinària del 4 de setembre de 2014 · 31/38 pàg. · https://media.seu-e.cat/acteca/802290004/2014/afd47105-7057-414a-9b62-92f1df05445c/acta%20PLE-12,%20140904.pdf
- `actes-de-ple/AP-2012-fbe3c3` — Acta del Ple ordinària del 4 de desembre de 2012 · 50/56 pàg. · https://media.seu-e.cat/acteca/802290004/2012/20caa5ed-4a44-4382-a4cf-c002373acf79/acta%20PLE%20121204.pdf
- `actes-de-ple/AP-2012-bec91e` — Acta del Ple ordinària del 6 de setembre de 2012 · 32/57 pàg. · https://media.seu-e.cat/acteca/802290004/2012/de2f942d-ef7e-4761-adb5-556dcdb42325/acta%20ple%20120906.pdf
- `convocatories-personal/CP-2018-ed5f35` — 1 plaça d'Agent d'Ocupació i Desenvolupament Local (PFO) — Bases específiques. Convocatòria (TA 0) · cap text · http://www.adbergueda.cat/media/borsa_de_treball/ADB/bases_aodl__aj__berga.pdf

### Jonquera (17086)

7 documents pendents · 39 pàgines · 104 ja llegits amb OCR de 3152 documents.

- `convenis-col-laboracio/CVL-2024-0f76a1` — Conveni de col·laboració entre l'Ajuntament de la Jonquera i el Club Esportiu Tramuntana X-trem per a l'organització d'una de les competicions del campionat OPEN BTT de Girona a la Jonquera. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2024/2024_11_3448/2024_11_3448_0.pdf
- `convenis-col-laboracio/CVL-2016-894df5` — Conveni entre el consell Comarcal de l'Alt Empordà i l'Ajuntament de la Jonquera per a l'elaboració del Document Unic de Protecció Civil Municipal (DUPROCIM) · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2016/2016_11_0137/2016_11_0137_0.pdf
- `pagina-portal/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--memories-i-documents-dels-projectes-normatius-en-curs--41d715` — Àmbit d'actuació · cap text · https://seu-e.cat/documents/1679215/5051194/ambit_d_actuaci_.pdf/cdbcfae2-f9ba-4d9a-bf1f-53ab38023e66
- `pagina-portal/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--plans-i-programes-sobre-les-politiques-publiques--9028a8` — Plànol mapa general de situació · cap text · https://www.seu-e.cat/documents/1679215/18444229/PLANOL+MAPA+GENERAL+DE+SITUACIO.pdf/2f697ac8-6124-4c02-95a7-2496a43ab675
- `pagina-portal/doc--contractes-convenis-i-subvencions--convenis-i-subvencions--convenis-de-col-laboracio--5ea898` — Conveni de col·laboració entre l'Ajuntament de La Jonquera i l'Associació casal de l'Avi per al foment de la participació social de la gent gran durant l'any 2023 · cap text · https://www.seu-e.cat/documents/1679215/19023455/LLAR+DEL+JUBILAT+2023_compressed_Censurado.pdf/5a8dbf28-1b35-4e20-9a66-5203bdb9438f
- `pagina-portal/doc--contractes-convenis-i-subvencions--convenis-i-subvencions--convenis-de-col-laboracio--587057` — enllaç · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2024/2024_11_3448/2024_11_3448_0.pdf
- `pagina-portal/doc--contractes-convenis-i-subvencions--convenis-i-subvencions--convenis-de-col-laboracio--816b3c` — enllaç · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2016/2016_11_0137/2016_11_0137_0.pdf

### Àger (25002)

4 documents pendents · 38 pàgines · 21 ja llegits amb OCR de 781 documents.

- `actes-de-ple/AP-2025-195a1e` — Acta del Ple ordinària del 24 de juliol de 2025 · 40/54 pàg. · https://media.seu-e.cat/acteca/2500240003/2025/d15b73e3-b808-43eb-ba61-39db402c70d9/20260202_ACTA%20DEL%20PLE%202025-0008%20[ACTA%20PLE%204].pdf
- `actes-de-ple/AP-2024-40d1fd` — Acta del Ple ordinària del 23 de desembre de 2024 · 62/80 pàg. · https://media.seu-e.cat/acteca/2500240003/2024/a1ce981d-c517-4c95-903b-891c1b5882a5/20241230_Acta_Acta%20ple_ACTA%20DEL%20PLE%202024-0001%20[ACTA%20PLE%209-2024].pdf
- `actes-de-ple/AP-2022-3cb5e1` — Acta del Ple ordinària del 17 de març de 2022 · 45/48 pàg. · https://media.seu-e.cat/acteca/2500240003/2022/f8bff58f-db39-4797-aa11-76210c4cf332/20220829_Uns%20altres_Acta%20Ple%20PLN2_anonimitzada%20(1).pdf
- `actes-de-ple/AP-2021-d14e75` — Acta del Ple ordinària del 16 de desembre de 2021 · 52/55 pàg. · https://media.seu-e.cat/acteca/2500240003/2021/d2c4bfeb-0664-4d49-87b4-7bae9f25c31f/20220922_Acta_Acta%20del%20Ple%20PLN8%20anonimitzada.pdf

### Urús (17206)

27 documents pendents · 36 pàgines · 49 ja llegits amb OCR de 1795 documents.

- `actes-de-ple/AP-2014-28ed8e` — Acta del Ple ordinària del 3 de juliol de 2014 · 1/2 pàg. · https://media.seu-e.cat/acteca/1720600000/2014/fcfa935d-df85-401d-8102-186c2359411e/acta.pdf
- `ordenances-reguladores/OR-2025-fa7fcf` — Pla de protecció civil — Aprovació inicial — Document únic de protecció civil municipal (DUPROCIM) (TA 0) · 73/83 pàg. · https://www.seu-e.cat/documents/1761372/0/Pla+de+Protecci%C3%B3+Civil+del+Municipi+d%27Ur%C3%BAs/624b07d6-f828-4b5e-b288-36c51be6cceb
- `planejament-rpuc/RPUC-215716` — O.4.02.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215716&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215717` — O.4.03.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215717&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215718` — O.4.04.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215718&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215719` — O.4.05.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215719&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215720` — O.4.06.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215720&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215721` — O.4.07.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215721&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215722` — O.4.08.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215722&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215723` — O.4.09.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215723&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215724` — O.4.10.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215724&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215725` — O.4.11.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215725&downloadType=attachment&idioma=ca
- … i 15 més a `dades/ocr-pendents.json`

### Ametlla del Vallès (08005)

1 documents pendents · 36 pàgines · 85 ja llegits amb OCR de 348 documents.

- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--16baad` — Modificació Puntual del PGO (PENDENTS I ZONIFICACIÓ UB.) · cap text · https://www.ametlla.cat/media/repository/documents/urbanisme/modificacio_puntual_del_pgo__pendents_i_zonificacio_ub_.pdf

### Borges del Camp (43031)

24 documents pendents · 35 pàgines · 38 ja llegits amb OCR de 1255 documents.

- `actes-de-ple/AP-2026-73b013` — Acta del Ple ordinària del 16 de abril de 2026 · 314/319 pàg. · https://media.seu-e.cat/acteca/4303110007/2026/72b9b16d-18fa-4e7a-a857-10d7410c7959/02-26-ACTA-PLE-16-04-2026.pdf
- `actes-de-ple/AP-2020-5f5527` — Acta del Ple extraordinària del 19 de octubre de 2020 · 66/71 pàg. · https://media.seu-e.cat/acteca/4303110007/2020/2cc87c80-2985-416f-8734-82d01665bba0/Acta%20ple%20extraordinari%2019-10-20.pdf
- `actes-de-ple/AP-2020-25babb` — Acta del Ple ordinària del 16 de juliol de 2020 · 63/67 pàg. · https://media.seu-e.cat/acteca/4303110007/2020/8e5e9a9d-a614-4527-86a4-d205e226f683/Acta%20ple%2016-07-2020_.pdf
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--14cc2f` — 1 . - Plànol topogràfic d'encaix territorial · cap text · https://www.seu-e.cat/documents/635351/6958221/1+.+-+Pl%C3%A0nol+topogr%C3%A0fic+d%27encaix+territorial/695a080f-57f5-4d90-872e-8d6e1a486f53
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--3dadfe` — 2 .- Plànol cadastral de sòl urbà · cap text · https://www.seu-e.cat/documents/635351/6958221/2+.-+Pl%C3%A0nol+cadastral+de+s%C3%B2l+urb%C3%A0/8236a97a-10e2-4adf-9a53-2ee2d6a1621f
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--103324` — 3 .- Plànol cadastral de sòl rústic · cap text · https://www.seu-e.cat/documents/635351/6958221/3+.-+Pl%C3%A0nol+cadastral+de+s%C3%B2l+r%C3%BAstic/a34f7b8d-f99a-411f-b884-4a4345552f43
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--90e336` — 4 .- Plànol de zones inundables · cap text · https://www.seu-e.cat/documents/635351/6958221/4+.-+Pl%C3%A0nol+de+zones+inundables/0028b1f7-cd0d-4c97-9dc0-82d69294af41
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--b906ba` — 5 .- Àrees vulnerables pel risc d'incendi i d'inundabilitat · cap text · https://www.seu-e.cat/documents/635351/6958221/5+.-+%C3%80rees+vulnerables+pel+risc+d%27incendi+i+d%27inundabilitat/0db4b6b6-2a1d-4efb-b433-46660ccfccff
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--9c414b` — 6 .- Àrees vulnerables pel risc d'erosió i afectació dels aqüífers · cap text · https://www.seu-e.cat/documents/635351/6958221/6+.-+%C3%80rees+vulnerables+pel+risc+d%27erosi%C3%B3+i+afectaci%C3%B3+dels+aq%C3%BC%C3%ADfers/0144e925-8f85-45d9-a712-6bd34bd9e82c
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--f534af` — 7 .- Plànol d'hàbitats d'interès comunitari · cap text · https://www.seu-e.cat/documents/635351/6958221/7+.-+Pl%C3%A0nol+d%27h%C3%A0bitats+d%27inter%C3%A8s+comunitari/aed2a655-7f82-4296-9390-ed903b879b5c
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--0d89e4` — 8 .- Plànol d'usos i aprofitament del sòl · cap text · https://www.seu-e.cat/documents/635351/6958221/8+.-+Pl%C3%A0nol+d%27usos+i+aprofitament+del+s%C3%B2l/9b3df937-4611-4cb1-aa1c-6ae234e134e5
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--e7905f` — 9 .- Àrees amb pendents superiors al 20 % · cap text · https://www.seu-e.cat/documents/635351/6958221/9+.-+%C3%80rees+amb+pendents+superiors+al+20+%25/5c64204f-5da2-4ea4-9c94-012cf9404fc7
- … i 12 més a `dades/ocr-pendents.json`

### Montbrió del Camp (43088)

21 documents pendents · 34 pàgines · 150 ja llegits amb OCR de 1480 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--8fb15a` — Reportatge fotogràfic 2005 · cap text · https://seu-e.cat/documents/588317/22225824/reportatge_fotografic_2005.pdf/b85f71aa-a84b-4b32-8363-7a88a97882dd
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--a2af74` — O-03. Zonificació del sòl urbà. Escala 1:1000 · cap text · https://seu-e.cat/documents/588317/22225824/O03ord_sol_urba.pdf/6e313c8f-2689-43e4-a0f4-1d1c7223e76a
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--cf2bed` — O-02. Zonificació del sòl urbà. Escala 1:2000 · cap text · https://seu-e.cat/documents/588317/22225824/O02ord_sol_urba.pdf/e94fa1e8-afc5-4c64-b29c-28ee5c16e1dd
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--ef9ce5` — O-01. Règim del sòl · cap text · https://seu-e.cat/documents/588317/22225824/O01ord_sol.pdf/24e1391f-c87b-4e57-9917-461b4fcf292b
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--40527a` — I-17. Xarxa de clavegueram · cap text · https://seu-e.cat/documents/588317/22225824/I17inf_Xsanejament.pdf/0f271118-bbd4-4e7f-8457-5896e9018582
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--8aba74` — I-16. Xarxa d'aigua potable i reg · cap text · https://seu-e.cat/documents/588317/22225824/I16inf_Xaigua.pdf/df8700ee-4dd8-416b-b415-5aeea27535a5
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--dd08b6` — I-15. Infraestructures de reg · cap text · https://seu-e.cat/documents/588317/22225824/I15inf_regants.pdf/8e23a3fc-a3b9-4eb7-87e1-33856f6f40d0
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--4bf2a0` — I-14. Xarxa de camins · cap text · https://seu-e.cat/documents/588317/22225824/I14inf_camins.pdf/e4bf5c28-55d7-4015-83f2-6a1c1b2b3ded
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--dca23b` — I-13. Vies pecuàries · cap text · https://seu-e.cat/documents/588317/22225824/I13inf_vies+pecuaries.pdf/a5ccf0d4-8a9b-4a00-8f10-353e0da7d821
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--a5b3c8` — I-12. Pla director aeroport Reus · cap text · https://seu-e.cat/documents/588317/22225824/I12inf_aeroport.pdf/5adb868e-7460-4e59-a7c7-4d0b42480396
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--ed189d` — I-11. Pla especial protecció portada aigües Ebre (CAT) · cap text · https://seu-e.cat/documents/588317/22225824/I11inf_cat.pdf/337b37ae-48ce-44ce-9495-faad9bd2411b
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--3b1c03` — I-10. Planejament vigent · cap text · https://seu-e.cat/documents/588317/22225824/I10inf_planejament.pdf/9112cb7b-fb71-44ae-b81a-d8816ad53541
- … i 9 més a `dades/ocr-pendents.json`

### Franqueses del Vallès (08086)

7 documents pendents · 33 pàgines · 358 ja llegits amb OCR de 2677 documents.

- `ordenances-reguladores/OR-2024-b6cd23` — Planejament urbanístic — Aprovació inicial de modificació — Pla parcial del sector B (BOPB 0) · cap text · https://bop.diba.cat/anunci/descarrega-pdf/3589230
- `ordenances-reguladores/OR-2024-707eff` — Planejament urbanístic — Exposició al públic — Pla general d'ordenació urbana en relació amb la regulació de l'ús d'aparcament (BOPB 0) · 1/2 pàg. · https://bop.diba.cat/anunci/veure-pdf/3573791#page=
- `ordenances-reguladores/OR-2024-a35be9` — Planejament urbanístic — Aprovació inicial de modificació — Pla general d'ordenació per a la regulació de l'ús religiós (BOPB 0) · 1/2 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3573792
- `ordenances-reguladores/OR-2022-cf4004` — Planejament urbanístic — Aprovació definitiva de modificació — Avanç de la modificació del Pla general d'ordenació urbana per a la regulació de les condicions per a la implantació d'instal·lacions d'energia renovable fotovoltaica en sòl no urbanitzable (BOPB 0) · 1/2 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3274841
- `ordenances-reguladores/OR-2022-7aae51` — Planejament urbanístic — Aprovació definitiva de modificació — Pla general d'ordenació per l'adaptació a la legislació urbanística en relació amb l'ús del sòl no urbanitzable / Anunci emès pel Departament de la Vicepresidència i de Polítiques Digitals i Territori (DOGC 8620) · cap text · https://portaldogc.gencat.cat/utilsEADOP/AppJava/PdfProviderServlet?documentId=921843&type=01&language=ca_ES
- `pagina-portal/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--2ded13` — Planejament urbanístic — Aprovació definitiva de modificació — Pla general d'ordenació per l'adaptació a la legislació urbanística en relació amb l'ús del sòl no urbanitzable / Anunci emès pel Departament de la Vicepresidència i de Polítiques Digitals i Territori (DOGC 8620) · cap text · https://portaldogc.gencat.cat/utilsEADOP/AppJava/PdfProviderServlet?documentId=921843&type=01&language=ca_ES
- `pagina-portal/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--57693e` — Planejament urbanístic — Aprovació inicial de modificació — Pla parcial del sector B (BOPB 0) · cap text · https://bop.diba.cat/anunci/descarrega-pdf/3589230

### Vallmoll (43160)

26 documents pendents · 31 pàgines · 261 ja llegits amb OCR de 1610 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--d8d4ff` — -------------------------------- 2025 · cap text · https://seu-e.cat/documents/2633030/18554704/--------------------------------+2025/b969341c-cc0c-4317-8511-901aa4b6315f
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--9ba26f` — -------------------------------- 2024 · cap text · https://seu-e.cat/documents/2633030/17039906/--------------------------------+2024/725c9b58-8cf4-4420-a77e-c075f83de116
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--201efc` — Enllaç acta · cap text · https://www.seu-e.cat/documents/2633030/17041443/Acta+JGL+29-05-2020/c743437e-a2c7-4df8-96cb-5951abd2d2e4
- `planejament-rpuc/RPUC-53990` — 1_Situacio_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=53990&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-53993` — 4_Topogràfic_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=53993&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54001` — 13_Parcel.lacio i ordenacio del sector_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54001&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54002` — 14_Zonificacio, Qualificacio del sol i quadres de surpeficies_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54002&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54005` — 17_Definicio geometrica xarxa viaria_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54005&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54006` — 18_Detalls vialitat_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54006&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54007` — 19_Xarxa recollida sanejament_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54007&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54008` — 20_Perfil longitudinal vial 1,3,4,xarxa d'aigües negres_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54008&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54009` — 21_Perfil longitudinal 2 xarxa d'aigües negres_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54009&downloadType=attachment&idioma=ca
- … i 14 més a `dades/ocr-pendents.json`

### Roca del Vallès (08181)

1 documents pendents · 30 pàgines · 161 ja llegits amb OCR de 1931 documents.

- `ordenances-reguladores/OR-2024-1f07c9` — Pla local d'habitatge · 159/189 pàg. · http://laroca.cat/media/repository//plans_i_estudis_municipals/Document_final_PLH_sig.pdf

### Sant Iscle de Vallalta (08193)

2 documents pendents · 30 pàgines · 328 ja llegits amb OCR de 2658 documents.

- `actes-de-ple/AP-2016-8eb0e5` — Acta del Ple extraordinària del 7 de novembre de 2016 · 150/179 pàg. · https://media.seu-e.cat/acteca/819390004/2016/1be80e0d-aa6e-48f4-9a8a-8cbc6872df5b/20161107_PLE_SE_08.pdf
- `planejament-rpuc/RPUC-118332` — 5_Secció Tipus Normativa .pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=118332&downloadType=attachment&idioma=ca

### Ciutadilla (25074)

1 documents pendents · 29 pàgines · 15 ja llegits amb OCR de 1328 documents.

- `ordenances-reguladores/OR-2018-4a5f8f` — Pla de protecció civil — Aprovació definitiva — Document únic de protecció civil municipal (DUPROCIM) (TA 0) · 151/180 pàg. · https://seu-e.cat/documents/920379/9087402/DUPROCIM+CIUTADILLA_v.publica.pdf

### Masnou (08118)

6 documents pendents · 29 pàgines · 546 ja llegits amb OCR de 4703 documents.

- `actes-de-ple/AP-2014-a5f8ca` — Acta del Ple ordinària del 18 de setembre de 2014 · 1/2 pàg. · https://media.seu-e.cat/acteca/811890004/2014/5e13fa57-ca94-427d-9fb7-b7a382ea332f/140918%20extractes%20Ple%20ordinari.pdf
- `convenis-col-laboracio/CVL-2022-288eb0` — Conveni de cessió d'ús d'un despatx en modalitat viver del Centre d'Empreses Casa del Marquès. · 7/10 pàg. · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_1285/2022_11_1285_0.pdf
- `convenis-col-laboracio/CVL-2021-73699c` — Conveni de cessió d'ús d'un despatx en modalitat centre de negocis del Centre d'Empreses Casa del Marquès · 7/10 pàg. · https://documents.dadesobertes.gencat.cat/convenis/docs/2021/2021_11_3189/2021_11_3189_0.pdf
- `convenis-col-laboracio/CVL-2021-a683be` — Conveni de cessió d'ús d'un despatx en modalitat viver del Centre d'Empreses Casa del Marquès. · 7/10 pàg. · https://documents.dadesobertes.gencat.cat/convenis/docs/2021/2021_11_3095/2021_11_3095_0.pdf
- `ordenances-reguladores/OR-2023-328572` — Pla de seguretat viària · 202/217 pàg. · https://elmasnou.cat/media/repository//viapublica_mobilitat/02-Pla_local_de_seguretat_viaria_del_Masnou-vf.pdf
- `ordenances-reguladores/OR-2016-c27248` — Pla municipal de prevenció i atenció a les conductes addictives — Aprovació definitiva — 2015-2019 (TA 0) · 60/64 pàg. · https://www.seu-e.cat/documents/28377/3553083/pmpd+2016+web.pdf/6d369a71-d7b9-4738-8010-3b18105b1a05

### Alcanó (25010)

2 documents pendents · 28 pàgines · 8 ja llegits amb OCR de 1208 documents.

- `ordenances-reguladores/OR-2023-4ee12d` — Pla d'accessibilitat · 130/136 pàg. · https://www.alcano.cat/ajuntament/pla-accessibilitat/alcano-pla-daccessibilitat.pdf
- `ordenances-reguladores/OR-2020-e8e490` — Pla de protecció civil — Aprovació inicial (TA 0) · 123/145 pàg. · https://www.alcano.cat/ajuntament/duprocim_alcano_v-publica.pdf

### Alcoletge (25012)

1 documents pendents · 26 pàgines · 159 ja llegits amb OCR de 2318 documents.

- `actes-de-ple/AP-2013-0c740b` — Acta del Ple ordinària del 25 de febrer de 2013 · 26/52 pàg. · https://media.seu-e.cat/acteca/2501220002/2013/9ff3efce-32c2-4f07-876f-31595497d989/Acta%2025%20de%20febrer%202013.%20bin.pdf

### Lles de Cerdanya (25127)

26 documents pendents · 26 pàgines · 30 ja llegits amb OCR de 1460 documents.

- `planejament-rpuc/RPUC-215716` — O.4.02.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215716&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215717` — O.4.03.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215717&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215718` — O.4.04.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215718&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215719` — O.4.05.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215719&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215720` — O.4.06.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215720&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215721` — O.4.07.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215721&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215722` — O.4.08.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215722&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215723` — O.4.09.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215723&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215724` — O.4.10.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215724&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215725` — O.4.11.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215725&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215726` — O.4.12.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215726&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215727` — O.4.13.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215727&downloadType=attachment&idioma=ca
- … i 14 més a `dades/ocr-pendents.json`

### Prullans (25179)

26 documents pendents · 26 pàgines · 65 ja llegits amb OCR de 1007 documents.

- `planejament-rpuc/RPUC-215716` — O.4.02.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215716&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215717` — O.4.03.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215717&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215718` — O.4.04.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215718&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215719` — O.4.05.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215719&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215720` — O.4.06.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215720&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215721` — O.4.07.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215721&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215722` — O.4.08.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215722&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215723` — O.4.09.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215723&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215724` — O.4.10.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215724&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215725` — O.4.11.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215725&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215726` — O.4.12.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215726&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215727` — O.4.13.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215727&downloadType=attachment&idioma=ca
- … i 14 més a `dades/ocr-pendents.json`

### Vilobí d'Onyar (17233)

3 documents pendents · 26 pàgines · 204 ja llegits amb OCR de 2912 documents.

- `actes-de-ple/AP-2011-aafebf` — Acta del Ple extraordinària del 20 de gener de 2011 · 1/2 pàg. · https://media.seu-e.cat/acteca/1723330008/2011/8267f0b4-d8c6-494b-9862-7745e8775bef/pl2011_01_20.pdf
- `ordenances-reguladores/OR-2023-8808c1` — Pla de protecció civil — Aprovació definitiva — Document Únic de Protecció Civil Municipal (DUPROCIM) (TA 0) · 265/269 pàg. · https://seu-e.cat/documents/2782002/17829928/DUPROCIM+definitiu+versio+publica.pdf/d8e29662-0234-46aa-9c2f-1fc15d1cfb7a
- `ordenances-reguladores/OR-2020-8d4893` — Pla director d'abastament d'aigua potable — Aprovació definitiva (TA 0) · 120/141 pàg. · https://seu-e.cat/documents/2782002/10598758/pla+director+abastament+aigua+potable.pdf/aabb5f58-3676-4a67-a968-5e7896a947f5

### Montellà i Martinet (25139)

26 documents pendents · 26 pàgines · 33 ja llegits amb OCR de 518 documents.

- `planejament-rpuc/RPUC-215716` — O.4.02.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215716&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215717` — O.4.03.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215717&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215718` — O.4.04.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215718&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215719` — O.4.05.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215719&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215720` — O.4.06.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215720&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215721` — O.4.07.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215721&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215722` — O.4.08.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215722&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215723` — O.4.09.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215723&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215724` — O.4.10.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215724&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215725` — O.4.11.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215725&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215726` — O.4.12.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215726&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215727` — O.4.13.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215727&downloadType=attachment&idioma=ca
- … i 14 més a `dades/ocr-pendents.json`

### Barberà del Vallès (08252)

3 documents pendents · 25 pàgines · 279 ja llegits amb OCR de 3605 documents.

- `actes-de-ple/AP-2018-f69593` — Acta del Ple ordinària del 30 de maig de 2018 · 10/30 pàg. · https://media.seu-e.cat/acteca/825200000/2018/cb750968-ca48-4b67-9dea-d73402cda97d/6%20ACTA%20PLE%2030.05.2018signada.pdf
- `planejament-rpuc/RPUC-197106` — Llibre 9.4. Estudis justificatius de l'ARE Sector Porta Sud (Terrassa). Volum II - 06.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=197106&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204935` — 05.Programa d'actuació 2000-2007.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204935&downloadType=attachment&idioma=ca

### Das (17061)

25 documents pendents · 25 pàgines · 34 ja llegits amb OCR de 1734 documents.

- `planejament-rpuc/RPUC-215716` — O.4.02.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215716&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215717` — O.4.03.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215717&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215718` — O.4.04.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215718&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215719` — O.4.05.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215719&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215720` — O.4.06.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215720&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215721` — O.4.07.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215721&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215722` — O.4.08.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215722&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215723` — O.4.09.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215723&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215724` — O.4.10.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215724&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215725` — O.4.11.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215725&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215726` — O.4.12.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215726&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215727` — O.4.13.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215727&downloadType=attachment&idioma=ca
- … i 13 més a `dades/ocr-pendents.json`

### Guils de Cerdanya (17082)

25 documents pendents · 25 pàgines · 52 ja llegits amb OCR de 1222 documents.

- `planejament-rpuc/RPUC-215716` — O.4.02.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215716&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215717` — O.4.03.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215717&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215718` — O.4.04.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215718&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215719` — O.4.05.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215719&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215720` — O.4.06.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215720&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215721` — O.4.07.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215721&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215722` — O.4.08.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215722&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215723` — O.4.09.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215723&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215724` — O.4.10.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215724&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215725` — O.4.11.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215725&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215726` — O.4.12.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215726&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215727` — O.4.13.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215727&downloadType=attachment&idioma=ca
- … i 13 més a `dades/ocr-pendents.json`

### Meranges (17099)

25 documents pendents · 25 pàgines · 32 ja llegits amb OCR de 830 documents.

- `planejament-rpuc/RPUC-215716` — O.4.02.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215716&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215717` — O.4.03.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215717&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215718` — O.4.04.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215718&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215719` — O.4.05.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215719&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215720` — O.4.06.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215720&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215721` — O.4.07.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215721&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215722` — O.4.08.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215722&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215723` — O.4.09.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215723&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215724` — O.4.10.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215724&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215725` — O.4.11.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215725&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215726` — O.4.12.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215726&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215727` — O.4.13.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215727&downloadType=attachment&idioma=ca
- … i 13 més a `dades/ocr-pendents.json`

### Prats i Sansor (25175)

25 documents pendents · 25 pàgines · 71 ja llegits amb OCR de 1575 documents.

- `planejament-rpuc/RPUC-215716` — O.4.02.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215716&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215717` — O.4.03.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215717&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215718` — O.4.04.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215718&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215719` — O.4.05.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215719&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215720` — O.4.06.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215720&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215721` — O.4.07.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215721&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215722` — O.4.08.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215722&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215723` — O.4.09.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215723&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215724` — O.4.10.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215724&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215725` — O.4.11.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215725&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215726` — O.4.12.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215726&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215727` — O.4.13.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215727&downloadType=attachment&idioma=ca
- … i 13 més a `dades/ocr-pendents.json`

### Bolvir (17024)

25 documents pendents · 25 pàgines · 35 ja llegits amb OCR de 691 documents.

- `planejament-rpuc/RPUC-215716` — O.4.02.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215716&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215717` — O.4.03.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215717&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215718` — O.4.04.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215718&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215719` — O.4.05.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215719&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215720` — O.4.06.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215720&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215721` — O.4.07.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215721&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215722` — O.4.08.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215722&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215723` — O.4.09.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215723&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215724` — O.4.10.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215724&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215725` — O.4.11.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215725&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215726` — O.4.12.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215726&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215727` — O.4.13.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215727&downloadType=attachment&idioma=ca
- … i 13 més a `dades/ocr-pendents.json`

### Fontanals de Cerdanya (17069)

25 documents pendents · 25 pàgines · 35 ja llegits amb OCR de 637 documents.

- `planejament-rpuc/RPUC-215716` — O.4.02.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215716&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215717` — O.4.03.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215717&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215718` — O.4.04.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215718&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215719` — O.4.05.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215719&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215720` — O.4.06.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215720&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215721` — O.4.07.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215721&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215722` — O.4.08.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215722&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215723` — O.4.09.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215723&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215724` — O.4.10.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215724&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215725` — O.4.11.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215725&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215726` — O.4.12.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215726&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215727` — O.4.13.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215727&downloadType=attachment&idioma=ca
- … i 13 més a `dades/ocr-pendents.json`

### Ger (17078)

25 documents pendents · 25 pàgines · 39 ja llegits amb OCR de 639 documents.

- `planejament-rpuc/RPUC-215716` — O.4.02.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215716&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215717` — O.4.03.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215717&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215718` — O.4.04.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215718&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215719` — O.4.05.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215719&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215720` — O.4.06.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215720&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215721` — O.4.07.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215721&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215722` — O.4.08.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215722&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215723` — O.4.09.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215723&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215724` — O.4.10.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215724&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215725` — O.4.11.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215725&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215726` — O.4.12.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215726&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-215727` — O.4.13.Catàleg de masies, cases rurals i béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215727&downloadType=attachment&idioma=ca
- … i 13 més a `dades/ocr-pendents.json`

### Castellvell del Camp (43042)

2 documents pendents · 24 pàgines · 110 ja llegits amb OCR de 1299 documents.

- `actes-de-ple/AP-2012-ad5459` — Acta del Ple ordinària del 30 de octubre de 2012 · 85/101 pàg. · https://media.seu-e.cat/acteca/4304240003/2012/c1a026d6-d12b-4daf-80ca-c033396df329/02.-%20Acta%20Ple%2030.10.12.pdf
- `ordenances-reguladores/OR-2024-84a834` — Pla de protecció civil — Aprovació definitiva — Pla de prevenció d'incendis forestals (TA 0) · 103/111 pàg. · https://seu-e.cat/documents/529187/12791386/Pla+de+Prevenci%C3%B3+d%27Incendis+Forestals/fb7e9b07-2a23-474c-984c-228e70dd0741

### Massoteres (25132)

5 documents pendents · 24 pàgines · 20 ja llegits amb OCR de 687 documents.

- `actes-de-ple/AP-2015-6672e1` — Acta del Ple extraordinària del 25 de novembre de 2015 · 2/4 pàg. · https://media.seu-e.cat/acteca/2513270005/2015/d0087a9b-877d-405f-b682-56c27d858c31/Acta%20n%fam.%205%20PE%2025.11.2015.pdf
- `actes-de-ple/AP-2015-5032df` — Acta del Ple ordinària del 12 de novembre de 2015 · 6/12 pàg. · https://media.seu-e.cat/acteca/2513270005/2015/bc96ee88-7f84-4a50-ad1c-60f9fa1184d7/Acta%20n%fam.%204%20PO%2012.11.2015.pdf
- `actes-de-ple/AP-2015-5432f0` — Acta del Ple extraordinària del 1 de setembre de 2015 · 3/6 pàg. · https://media.seu-e.cat/acteca/2513270005/2015/55ed0c5a-95dc-4546-9706-9f374142f8fc/Acta%20n%fam.%203%20PE%201.09.2015.pdf
- `actes-de-ple/AP-2015-db7e43` — Acta del Ple extraordinària del 26 de juny de 2015 · 12/24 pàg. · https://media.seu-e.cat/acteca/2513270005/2015/fdb720dd-3d78-4888-845d-ef71e2ce4b4a/Acta%20n%fam.%202%20cartip%e0s%20PE%2026.06.2015.pdf
- `actes-de-ple/AP-2015-66aa86` — Acta del Ple extraordinària del 10 de juny de 2015 · 1/2 pàg. · https://media.seu-e.cat/acteca/2513270005/2015/1ee7a948-f8ff-4500-a7c5-fb0447fea30d/Acta%20n%fam.%205%20PE%2010.06.2015.pdf

### Sarral (43142)

24 documents pendents · 24 pàgines · 22 ja llegits amb OCR de 190 documents.

- `planejament-rpuc/RPUC-50572` — I-1_Situació general_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=50572&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-50573` — I-2_Topogràfic general_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=50573&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-50574` — I-3a_Estructura general i organica _Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=50574&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-50575` — I-3_Topografic aproximacio_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=50575&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-50576` — I-4_Topografic aproximacio_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=50576&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-50577` — I-5_Toporàfic aproximacio_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=50577&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-50578` — I-6_Cadastral _Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=50578&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-50579` — I-7_Vallverd.cadastral _Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=50579&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-50580` — I-8_Montbrio.Cadstral _Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=50580&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-50581` — I-9_Tipologies i ussos acuals _Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=50581&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-50582` — 0-1a-_Regim de sòl no urbanitzable _Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=50582&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-50583` — 0-1_Classificacio del sol i siostemes generals _Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=50583&downloadType=attachment&idioma=ca
- … i 12 més a `dades/ocr-pendents.json`

### Figuerola del Camp (43059)

8 documents pendents · 22 pàgines · 114 ja llegits amb OCR de 1280 documents.

- `actes-de-ple/AP-2024-8ed9d0` — Acta del Ple extraordinària del 30 de octubre de 2024 · 42/45 pàg. · https://media.seu-e.cat/acteca/4305930008/2024/9d0d8e3e-202a-4af6-b981-ca8d3a0b5f27/16_2024.pdf
- `actes-de-ple/AP-2024-84bebf` — Acta del Ple extraordinària del 17 de octubre de 2024 · 46/49 pàg. · https://media.seu-e.cat/acteca/4305930008/2024/89d02b79-37fb-4162-8c4f-609b02867923/15_2024.pdf
- `actes-de-ple/AP-2024-1813e3` — Acta del Ple extraordinària del 7 de juny de 2024 · 14/17 pàg. · https://media.seu-e.cat/acteca/4305930008/2024/1e0158d5-0abd-46d9-a948-262929e9b1f3/8_2024.pdf
- `actes-de-ple/AP-2023-a44716` — Acta del Ple extraordinària del 23 de maig de 2023 · 32/37 pàg. · https://media.seu-e.cat/acteca/4305930008/2023/1dad2bcd-74ec-40f8-8c8e-48a761babaaf/04_2023.pdf
- `actes-de-ple/AP-2015-e31280` — Acta del Ple extraordinària del 25 de abril de 2015 · 3/6 pàg. · https://media.seu-e.cat/acteca/4305930008/2015/9c8b0251-e079-4cb4-9685-2ce5d20ccd2e/05-201525dabril.pdf
- `actes-de-ple/AP-2011-92dd46` — Acta del Ple extraordinària del 22 de octubre de 2011 · 3/6 pàg. · https://media.seu-e.cat/acteca/4305930008/2011/3f45246a-db5d-44e0-9502-61ac47080679/ACTA%20N%daM.14-2011%20EXTRAOR..pdf
- `actes-de-ple/AP-2011-e241f7` — Acta del Ple extraordinària del 8 de juny de 2011 · 1/2 pàg. · https://media.seu-e.cat/acteca/4305930008/2011/d53066b9-6339-43af-b173-8eabf9c41664/20110610104403.pdf
- `planejament-rpuc/RPUC-41099` — 5. Esquema gràfic d'aplicació d'ordenances.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=41099&downloadType=attachment&idioma=ca

### Santa Oliva (43140)

20 documents pendents · 22 pàgines · 88 ja llegits amb OCR de 2178 documents.

- `ordenances-reguladores/OR-2022-0d35a5` — Mapa de capacitat acústica — Aprovació definitiva de modificació (TA 0) · 13/16 pàg. · https://seu-e.cat/documents/2029193/11611880/APROVACIO+DEFINITIVA+DEL+MAPA+DE+CAPACITAT+ACUSTICA+DEL+MUNICIPI+DE+SANTA+OLIVA/278813df-47b8-4801-8b2e-be990b0c0c95
- `planejament-rpuc/RPUC-54566` — 1a_Classificacio del sòl_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54566&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54567` — 1b_Situacio respecte plànol annex a la resolucio del conseller de P.T.O.P de la generalitat de catalunya _Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54567&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54572` — 02_Topogràfic _Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54572&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54568` — 02.1_Plànol d'ordenacio zonificacio _Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54568&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54569` — 02.2_Plànol d'ordenacio i actuacio _Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54569&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54570` — 02.3._Plànol d'ordenacio cessions _Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54570&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54571` — 02.4._Plànol d'ordenacio indicativa _Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54571&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54589` — 03_Plànol d'informacio cadastral _Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54589&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54573` — 03.1._Plànol de projecte _Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54573&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54574` — 03.10_Plànol de projecte_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54574&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54576` — 03.12_Plànol de projecte_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54576&downloadType=attachment&idioma=ca
- … i 8 més a `dades/ocr-pendents.json`

### Brunyola i Sant Martí Sapresa (17028)

5 documents pendents · 20 pàgines · 31 ja llegits amb OCR de 976 documents.

- `convenis-col-laboracio/CVL-2022-f64dcb` — Conveni de cessió d'ús en precari de terreny per àrea de recollida selectiva de residus. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_3668/2022_11_3668_0.pdf
- `convenis-col-laboracio/CVL-2022-94ab1f` — Conveni de cessió d'ús a precari de terreny per àrea de recollida selectiva de residus de Can Duc per a la seva inscripció. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_3669/2022_11_3669_0.pdf
- `convenis-col-laboracio/CVL-2022-6f432b` — Conveni de cessió d'ús a precari de terreny per àrea de recollida selectiva de residus de Ca l'Anton. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_3670/2022_11_3670_0.pdf
- `convenis-col-laboracio/CVL-2022-28f907` — Conveni de cessió d'ús en precari de terreny per àrea de recollida selectiva de residus. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_3666/2022_11_3666_0.pdf
- `convenis-col-laboracio/CVL-2022-b71241` — Conveni de cessió d'ús a precari de terreny per àrea de recollida selectiva de residus de Can Segarra . · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_3672/2022_11_3672_0.pdf

### Santa Susanna (08261)

3 documents pendents · 20 pàgines · 213 ja llegits amb OCR de 2939 documents.

- `actes-de-ple/AP-2025-97c7dd` — Acta del Ple extraordinària del 4 de novembre de 2025 · 8/26 pàg. · https://media.seu-e.cat/acteca/826130008/2025/51e0360e-acf2-4d13-ad95-f5c15ba0ffa2/13.%20APEX04112025_sgt.pdf
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organigrama-de-l-ens--2bebf5` — Organigrama de l'Àrea de Governació · cap text · https://seu-e.cat/documents/3416283/7034637/Organigrama+de+l%27%C3%80rea+de+Governaci%C3%B3/69cccaf0-ad61-421e-801b-8606ee24a15f
- `planejament-rpuc/RPUC-148582` — I.17.Previsió d'obres programades per organismes públics i zones afectades.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=148582&downloadType=attachment&idioma=ca

### Morell (43095)

2 documents pendents · 18 pàgines · 302 ja llegits amb OCR de 4652 documents.

- `convenis-col-laboracio/CVL-2018-d714de` — Conveni de col·laboració entre l'Ajuntament del Morell i el Consell Comarcal del Tarragonès regulador de la delegació i encàrrec de gestió en diferents serveis mediambientals. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2018/2018_11_2081/2018_11_2081_0.pdf
- `pagina-portal/doc--contractes-convenis-i-subvencions--convenis-i-subvencions--convenis-de-col-laboracio--4beef5` — enllaç · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2018/2018_11_2081/2018_11_2081_0.pdf

### Sant Vicenç de Castellet (08262)

18 documents pendents · 18 pàgines · 24 ja llegits amb OCR de 507 documents.

- `planejament-rpuc/RPUC-159545` — O.01.Zonificació sòl urbà. Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159545&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-159546` — O.02.Zonificació sòl urbà. Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159546&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-159547` — O.03.Zonificació sòl urbà. Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159547&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-159548` — O.04.Zonificació del sòl urbà.Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159548&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-159549` — O.05.Zonificació del sòl urbà.Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159549&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-159550` — O.06.Zonificació del sòl urbà.Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159550&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-159551` — O.07.Zonificació del sòl urbà.Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159551&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-159552` — O.08.Zonificació del sòl urbà.Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159552&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-159553` — O.09.Zonificació del sòl urbà.Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159553&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-159554` — O.10.Zonificació del sòl urbà.Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159554&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-159555` — O.11.Zonificació del sòl urbà.Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159555&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-159556` — O.12.Zonificació del sòl urbà.Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=159556&downloadType=attachment&idioma=ca
- … i 6 més a `dades/ocr-pendents.json`

### Alguaire (25016)

3 documents pendents · 17 pàgines · 91 ja llegits amb OCR de 1064 documents.

- `ordenances-reguladores/OR-2026-948bc9` — Pla de seguretat viària — Aprovació inicial — 2026-2029 (TA 0) · 138/143 pàg. · https://www.alguaire.cat/ajuntament/plans/plsv-alguaire-2026-2029.pdf
- `ordenances-reguladores/OR-2023-c29f72` — Pla de protecció civil — Aprovació inicial — Pla local de prevenció d'incendis forestals (TA 0) · 86/89 pàg. · https://www.alguaire.cat/ajuntament/plans/pla-local-de-prevencio-dincendis-forestals.pdf
- `ordenances-reguladores/OR-2020-c35ae0` — Pla director de l'aigua potable · 237/246 pàg. · https://www.alguaire.cat/ajuntament/plans/pda_aca_alguaire.pdf

### Constantí (43047)

17 documents pendents · 17 pàgines · 26 ja llegits amb OCR de 328 documents.

- `planejament-rpuc/RPUC-187096` — 01.Informe ambiental. Mapa de vulnerabilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187096&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-187097` — 02.Informe ambiental. Mapa de cobertes del sòl de Catalunya.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187097&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-187098` — 03.Informe ambiental. Hàbitats principals de Catalunya.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187098&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-187099` — 04.Informe ambiental. Hàbitats d'interès comunitari.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187099&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-187100` — 05.Informe ambiental. Forest gestionades pel departament de Medi Ambient.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187100&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-187101` — 06.Informe ambiental. Activitats extractives.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187101&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-187102` — 07.Informe ambiental. Perill bàsic d'incendi forestal.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187102&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-187103` — 08.Informe ambiental. Aqüífers protegits.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187103&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-187104` — 09.Informe ambiental. Contaminació de nitrats.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187104&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-187105` — 10.1.Informe ambiental. Nivells sonors.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187105&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-187106` — 10.2.Informe ambiental. Isòfones dels nivells registrats.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187106&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-187107` — 10.3.Informe ambiental. L-90 o soroll de fons.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=187107&downloadType=attachment&idioma=ca
- … i 5 més a `dades/ocr-pendents.json`

### Artesa de Segre (25034)

1 documents pendents · 16 pàgines · 20 ja llegits amb OCR de 2202 documents.

- `actes-de-ple/AP-2016-d80a1c` — Acta del Ple ordinària del 12 de desembre de 2016 · 55/71 pàg. · https://media.seu-e.cat/acteca/2503490004/2016/12281388-5cf7-4b5f-87e5-dffe21d5a948/PLE%2012%2012%202016.pdf

### Tavèrnoles (08275)

9 documents pendents · 16 pàgines · 129 ja llegits amb OCR de 1408 documents.

- `ordenances-reguladores/OR-2018-a9a6f0` — Pla de proteccio civil — Aprovació definitiva — Document únic de protecció civil municipal (DUPROCIM) (BOPB 0) · 70/78 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2018&01/022018001171.pdf&1&02fc2fd1f19118dcf9c037ad6ade914b45eb9a19cd2b0d83145e67b2574ff0f9
- `planejament-rpuc/RPUC-273202` — I.6.7. Planejament vigent. Normes subsidiàries. Divisió bàsica del sòl.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273202&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273203` — I.6.8. Planejament vigent. Normes subsidiàries. Estratègia de planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273203&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273204` — I.6.9. Planejament vigent. Normes subsidiàries. Zonificació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273204&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273213` — E.1. Estudi d'avaluació de la mobilitat generada. Focus de mobilitat generada pels usos del planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273213&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273214` — E.2.1. Estudi d'avaluació de la mobilitat generada. Xarxa d'itineraris principals vianants.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273214&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273215` — E.2.2. Estudi d'avaluació de la mobilitat generada. Xarxa d'itineraris transport.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273215&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273216` — E.2.3. Estudi d'avaluació de la mobilitat generada. Xarxa d'itineraris principals bicicletes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273216&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273217` — E.2.4. Estudi d'avaluació de la mobilitat generada. Xarxa d'itenerari principal de vehicles.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273217&downloadType=attachment&idioma=ca

### Vilanova i la Geltrú (08307)

16 documents pendents · 16 pàgines · 38 ja llegits amb OCR de 341 documents.

- `planejament-rpuc/RPUC-173799` — D.Programa d'actuació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173799&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114580` — U-01.1_Reglamentació Detallada Sols Urbans i Urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114580&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114570` — U-01.10_Reglamentació Detallada Sols Urba i Urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114570&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114572` — U-01.12_Reglamentació Detallada Sols Urba i Urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114572&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114574` — U-01.14_Reglamentació Detallada Sols Urba i Urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114574&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114590` — U-01.2_Reglamentació Detallada Sols Urbans i Urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114590&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114592` — U-01.4_REglamentació Detallada Sols Urba i Urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114592&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114593` — U-01.5_Reglamentació Detallada Sols Urba i Urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114593&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114594` — U-01.6_Reglamentació Detallada Sols Urba i Urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114594&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114595` — U-01.7_Reglamentació Detallada Sols Urba i Urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114595&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114596` — U-01.8_Reglamentació Detallada Sols Urba i Urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114596&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-114597` — U-01.9_Reglamentació Detallada Sols Urba i Urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=114597&downloadType=attachment&idioma=ca
- … i 4 més a `dades/ocr-pendents.json`

### Fuliola (25096)

3 documents pendents · 15 pàgines · 21 ja llegits amb OCR de 982 documents.

- `actes-de-ple/AP-2020-dd3f32` — Acta del Ple extraordinària del 6 de novembre de 2020 · 69/78 pàg. · https://media.seu-e.cat/acteca/2509620002/2020/2cff8667-2fb2-4ad4-9b75-f7d20545a995/1032%200005%202020%20ACTA%20PLE%20EXTRAORDINARI%2006112020.pdf
- `actes-de-ple/AP-2016-ec5236` — Acta del Ple extraordinària del 24 de novembre de 2016 · 26/29 pàg. · https://media.seu-e.cat/acteca/2509620002/2016/556403db-4653-4069-8f19-c69cba7c244d/11.%20Extraordinari_24.11.2016.pdf
- `actes-de-ple/AP-2016-4642fc` — Acta del Ple extraordinària del 22 de novembre de 2016 · 26/29 pàg. · https://media.seu-e.cat/acteca/2509620002/2016/cad6a6a3-e012-4de7-9247-9f365b3639ce/11.%20Extraordinari_22.11.2016.pdf

### Port de la Selva (17140)

15 documents pendents · 15 pàgines · 95 ja llegits amb OCR de 1976 documents.

- `pagina-sede/doc--informacio-institucional-i-organitzativa--informacio-institucional--competencies-i-funcions--d82e57` — Composició del Consistori · cap text · https://elportdelaselva.eadministracio.cat/preview-document/2b580632-c429-41a9-8d14-abb788ffd277
- `pagina-sede/doc--informacio-institucional-i-organitzativa--informacio-institucional--competencies-i-funcions--ec7d68` — Agenda_activitats · cap text · https://elportdelaselva.eadministracio.cat/preview-document/b1f2b1ee-4783-47ba-a846-7270bf478279
- `pagina-sede/doc--informacio-institucional-i-organitzativa--informacio-institucional--competencies-i-funcions--538fd4` — Informació del municipi del Port de la Selva · cap text · https://elportdelaselva.eadministracio.cat/preview-document/1f45cd23-2a7e-4bac-838b-19d2a04b9b2d
- `pagina-sede/doc--informacio-institucional-i-organitzativa--informacio-institucional--competencies-i-funcions--be1775` — Mapa de carrers Port de la Selva · cap text · https://elportdelaselva.eadministracio.cat/preview-document/031d119f-cd16-44ce-ac37-e7c8568f7b44
- `pagina-sede/doc--informacio-institucional-i-organitzativa--informacio-institucional--competencies-i-funcions--1d94ed` — mapa-carrers-7 · cap text · https://elportdelaselva.eadministracio.cat/preview-document/946c6b55-374b-4aa6-b300-f19ea73032e6
- `pagina-sede/doc--informacio-institucional-i-organitzativa--informacio-institucional--competencies-i-funcions--226df3` — 20211215_Consistori_Càrrecs Electes · cap text · https://elportdelaselva.eadministracio.cat/preview-document/26be3fe3-2923-499f-8fe5-4c9f3873e598
- `pagina-sede/doc--informacio-institucional-i-organitzativa--informacio-institucional--competencies-i-funcions--21e904` — Composició del Consistori · cap text · https://elportdelaselva.eadministracio.cat/preview-document/e9282441-33c1-4293-b53a-35d51286de69
- `pagina-sede/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-fiscals--de1807` — Ordenances_Fiscals_exercici2022 · cap text · https://elportdelaselva.eadministracio.cat/preview-document/34a9ed61-ad74-401c-8bdf-425f98d4660e
- `pagina-sede/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--86640c` — Plans territorials_general, parcials, sectorials i directors · cap text · https://elportdelaselva.eadministracio.cat/preview-document/c42ecf7f-a10c-4d01-8083-66548cba8d57
- `pagina-sede/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--1c7c4b` — Calendari de Conservació · cap text · https://elportdelaselva.eadministracio.cat/preview-document/c94a5f91-76c8-46d8-b612-20fa49db6691
- `pagina-sede/doc--contractes-convenis-i-subvencions--convenis-i-subvencions--convenis-de-col-laboracio--0da3ce` — Perfil del contractant · cap text · https://elportdelaselva.eadministracio.cat/preview-document/21c807ee-ce34-491e-b8f8-183ed9c36c63
- `pagina-sede/doc--contractes-convenis-i-subvencions--convenis-i-subvencions--convenis-de-col-laboracio--36ffb5` — Contractes programats · cap text · https://elportdelaselva.eadministracio.cat/preview-document/bd0d599a-7f22-460c-8b2e-a7f8279d7325
- … i 3 més a `dades/ocr-pendents.json`

### Organyà (25155)

14 documents pendents · 14 pàgines · 87 ja llegits amb OCR de 949 documents.

- `actes-de-ple/AP-2015-6854ab` — Acta del Ple extraordinària del 10 de juny de 2015 · 1/2 pàg. · https://media.seu-e.cat/acteca/2515560009/2015/62356b20-10b6-48d8-9ca7-40e210dc8ce7/10-6-2015.pdf
- `planejament-rpuc/RPUC-190249` — I.12.1-IN. Estudi d'inundabilitat. Delimitació zones inundables Torrent.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190249&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190250` — I.12.1.1. Estudi d'inundabilitat. Seccions Riu Cabó.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190250&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190251` — I.12.1.2. Estudi d'inundabilitat. Seccions Riu Cabó.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190251&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190252` — I.12.1.3. Estudi d'inundabilitat. Seccions Riu Cabó.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190252&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190253` — I.12.2-IN. Estudi d'inundabilitat. Delimitació zones inundables Riu de Cabó.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190253&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190254` — I.12.2.1. Estudi d'inundabilitat. Seccions Barranc Fontanet.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190254&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190255` — I.12.2.2. Estudi d'inundabilitat. Seccions Barranc Fontanet.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190255&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190256` — I.12.2.3. Estudi d'inundabilitat. Seccions Barranc Fontanet.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190256&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190257` — I.12.3-IN. Estudi d'inundabilitat. Delimitació zones inundables Barrranc de Fontanet.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190257&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190258` — I.12.3.1. Estudi d'inundabilitat. Seccions Torrent.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190258&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190259` — I.12.3.2. Estudi d'inundabilitat. Seccions Torrent.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190259&downloadType=attachment&idioma=ca
- … i 2 més a `dades/ocr-pendents.json`

### Sant Jaume de Llierca (17165)

1 documents pendents · 14 pàgines · 67 ja llegits amb OCR de 2026 documents.

- `ordenances-reguladores/OR-2017-f4f190` — Pla de seguretat viària — Aprovació inicial — 2017-2020 (TA 0) · 73/87 pàg. · https://seu-e.cat/documents/3145881/6573332/Pla+local+de+seguretat+vi%C3%A0ria/2a7f13fe-0c1f-4ba8-bcfc-a739a114f18d

### Vallromanes (08296)

6 documents pendents · 14 pàgines · 457 ja llegits amb OCR de 3327 documents.

- `actes-de-ple/AP-2013-941793` — Acta del Ple extraordinària del 2 de maig de 2013 · 5/10 pàg. · https://media.seu-e.cat/acteca/829690004/2013/bfd7012b-c754-4c01-8aa2-f372fbac6e54/PLE%202013.05.02%20%20EXTRA..pdf
- `pagina-portal/doc--informacio-institucional-i-organitzativa--empleats-publics--convocatories-de-personal--a86c28` — Borsa de treball de places de Tècnic d'administració general — Convocatòria (BOPB 0) · cap text · https://bop.diba.cat/anunci/descarrega-pdf/3530823
- `pagina-portal/doc--informacio-institucional-i-organitzativa--empleats-publics--convocatories-de-personal--598dab` — 1 plaça d'Auxiliar administratiu — Llista d'admesos i exclosos. Data de la prova (TA 0) · cap text · https://www.vallromanes.cat/pdf?file=/media/repository/plantilla_personal/20211108_Publicacio_Anuncio_de_la_lista_provisional_de_admitidos_y_excluidos_en__la_Sede_Electronica_Tablon_de_Anuncios_.pdf&iframe=true&height=100%&width=100%
- `pagina-sede/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--f21f3a` — PLÀNOL ORDENACIÓ_POUM_VALLROMANES · cap text · https://vallromanes.eadministracio.cat/preview-document/301551ad-ca71-4777-9385-a8bdf1ec1291
- `pagina-sede/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--bc8b2c` — 06 PLÀNOL ORDENACIÓ · cap text · https://vallromanes.eadministracio.cat/preview-document/4bc8bc1f-20c1-47e2-8712-1b493abe23d7
- `pagina-sede/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--2103e6` — Plànol_delimitació_àmbit afectat_suspensió(totalitat del terme municipal) · cap text · https://vallromanes.eadministracio.cat/preview-document/dff57b0d-a8b7-4ed0-b752-fd311265c2d4

### Ventalló (17210)

1 documents pendents · 14 pàgines · 18 ja llegits amb OCR de 225 documents.

- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--2cc43e` — PROGRAMA PARTICIPACIO POUM VENTA compressed · cap text · https://ventallo.cat/media/sites/228/PROGRAMA-PARTICIPACIO-POUM-VENTA_compressed.pdf

### Vilablareix (17215)

4 documents pendents · 13 pàgines · 33 ja llegits amb OCR de 1915 documents.

- `actes-de-ple/AP-2024-a05f6e` — Acta del Ple ordinària del 18 de gener de 2024 · 95/100 pàg. · https://media.seu-e.cat/acteca/1721550006/2024/3224a2e6-d37a-4f9d-9b0f-e7f4d5e09a24/20240118.pdf
- `actes-de-ple/AP-2023-bfbbce` — Acta del Ple ordinària del 20 de juliol de 2023 · 26/32 pàg. · https://media.seu-e.cat/acteca/1721550006/2023/8f8b3241-5d56-42ce-b1b9-4ea9b5a74b6f/20230720.pdf
- `planejament-rpuc/RPUC-24011` — I-2_Normativa Vigent.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=24011&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-62576` — 03_Informació normes subsidiàries vigents als sectors.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=62576&downloadType=attachment&idioma=ca

### Guissona (25110)

8 documents pendents · 13 pàgines · 34 ja llegits amb OCR de 246 documents.

- `planejament-rpuc/RPUC-261175` — 0.4a. Catàleg béns protegits. Terme municipal.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=261175&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-261176` — 0.4b. Catàleg béns protegits. Patrimoni nucli urbà.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=261176&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-261177` — 0.4c. Catàleg béns protegits. Jaciments nucli urbà.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=261177&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-261178` — 0.4d. Catàleg de masies i construccions rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=261178&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-261179` — 0.5. Estructura general del territori. Agenda d'actuacions.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=261179&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-134716` — 7P.Ubicació xarxes serveis i normativa .Ferms transversals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=134716&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-5533` — I-2-A_Planejament Vigent Normes Subsidiàres.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=5533&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-8236` — I-2-A_Planejament Vigent Normes Normes Subsidiàries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=8236&downloadType=attachment&idioma=ca

### Caseres (43041)

3 documents pendents · 12 pàgines · 39 ja llegits amb OCR de 1441 documents.

- `actes-de-ple/AP-2022-e3aa1c` — Acta del Ple extraordinària del 5 de desembre de 2022 · 159/167 pàg. · https://media.seu-e.cat/acteca/4304190004/2022/6fd4aa23-438c-4ab4-a8d5-7903a04ab644/Acta%207-22.pdf
- `actes-de-ple/AP-2022-1bca09` — Acta del Ple ordinària del 26 de setembre de 2022 · 80/83 pàg. · https://media.seu-e.cat/acteca/4304190004/2022/ff9a236b-619b-48a8-8b0a-263c3ef9d3a5/Acta%205-22.pdf
- `planejament-rpuc/RPUC-273089` — O.05 Catàleg arquitectònic, sòl urbà i urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273089&downloadType=attachment&idioma=ca

### Sant Joan de les Abadesses (17167)

2 documents pendents · 12 pàgines · 128 ja llegits amb OCR de 3137 documents.

- `actes-de-ple/AP-2017-3994f2` — Acta del Ple ordinària del 27 de gener de 2017 · 7/18 pàg. · https://media.seu-e.cat/acteca/1716740003/2017/18d2670c-d93f-47d5-bde4-d1063b487210/ACTA%20PLE%20DE%2027012017%20SIGNADA.pdf
- `planejament-rpuc/RPUC-219492` — 4.01_Catàleg de béns protegits. Sòl urbà i urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=219492&downloadType=attachment&idioma=ca

### Sant Martí Vell (17173)

4 documents pendents · 12 pàgines · 32 ja llegits amb OCR de 1132 documents.

- `actes-de-ple/AP-2025-d614cf` — Acta del Ple ordinària del 14 de maig de 2025 · 15/18 pàg. · https://media.seu-e.cat/acteca/1717350006/2025/7aada544-d0ca-4d2c-b727-4a0079168264/ACTA%20DE%20PLE%203-2025.pdf
- `actes-de-ple/AP-2025-cc97b3` — Acta del Ple ordinària del 12 de març de 2025 · 55/58 pàg. · https://media.seu-e.cat/acteca/1717350006/2025/6eccebed-3a0e-4150-99c6-c89181177ea3/ACTA%20DE%20PLE%202-2025.pdf
- `actes-de-ple/AP-2024-e9ba8f` — Acta del Ple ordinària del 15 de maig de 2024 · 15/18 pàg. · https://media.seu-e.cat/acteca/1717350006/2024/ee4374ef-815c-4ed4-b26c-40e75843aad2/ACTA%20DE%20PLE%20ORDINARI%20N%daMERO%204-2024.pdf
- `actes-de-ple/AP-2024-5ab0ed` — Acta del Ple ordinària del 17 de gener de 2024 · 10/13 pàg. · https://media.seu-e.cat/acteca/1717350006/2024/6afe68a3-6d1a-4612-9da5-ad5261a199cd/ACTA%20DE%20PLE%201-2024.pdf

### Blancafort (43029)

12 documents pendents · 12 pàgines · 28 ja llegits amb OCR de 437 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--empleats-publics--alliberats-sindicals--e90940` — 2023_Alliberats sindicals · cap text · https://seu-e.cat/documents/645865/10246598/2023_Alliberats+sindicals/3f187fac-b04b-4906-83c3-ca97ba084c0c
- `pagina-portal/doc--informacio-institucional-i-organitzativa--empleats-publics--alliberats-sindicals--0742e6` — 2022 Alliberats sindicals · cap text · https://seu-e.cat/documents/645865/10246598/2022+Alliberats+sindicals/9a55859d-3b0f-496f-b402-cc6c9ade1152
- `pagina-portal/doc--informacio-institucional-i-organitzativa--empleats-publics--alliberats-sindicals--ecbaf5` — 2021 Alliberats sindicals · cap text · https://seu-e.cat/documents/645865/10246598/2021+Alliberats+sindicals/ca4c678b-da13-4372-8102-b7f2b8f3de38
- `pagina-portal/doc--informacio-institucional-i-organitzativa--empleats-publics--alliberats-sindicals--891c64` — 2020 Alliberats sindicals · cap text · https://seu-e.cat/documents/645865/10246598/2020+Alliberats+sindicals/af9d4622-8bd5-4947-8bd9-ada757f1a8ca
- `pagina-portal/doc--informacio-institucional-i-organitzativa--empleats-publics--alliberats-sindicals--814dfa` — 2024 Alliberats sindicals · cap text · https://seu-e.cat/documents/645865/10246598/2024+Alliberats+sindicals/55cf3d55-b00e-45ba-a8b3-45bf746e930b
- `pagina-portal/doc--informacio-institucional-i-organitzativa--empleats-publics--alliberats-sindicals--dfa629` — 2025 Alliberats sindicals · cap text · https://seu-e.cat/documents/645865/10246598/2025+Alliberats+sindicals/d1911aa0-c48b-4dec-b4ca-fb40ae4d2eea
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--86812e` — 2022 Agenda institucional dels càrecs electes · cap text · https://seu-e.cat/documents/645865/6831086/2022+Agenda+institucional+dels+c%C3%A0recs+electes/ee9e4e84-0e84-4931-8f40-66b965a026c3
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--bbef83` — 2021 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/645865/6831086/2021+Agenda+institucional+dels+c%C3%A0rrecs+electes/0b9de986-15b3-45e6-81a2-479efeff56d8
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--a85f72` — 2023 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/645865/6831086/2023+Agenda+institucional+dels+c%C3%A0rrecs+electes/fddd5642-e112-445a-822f-4bb247f048b7
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--d08cf1` — 2024 Agenda institucional dels alts càrrecs · cap text · https://seu-e.cat/documents/645865/6831086/2024+Agenda+institucional+dels+alts+c%C3%A0rrecs/7af720f0-1afb-425a-bfbe-6a8b6e2e504c
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--d7d91e` — 2025 Agenda institucional dels alts càrrecs · cap text · https://seu-e.cat/documents/645865/6831086/2025+Agenda+institucional+dels+alts+c%C3%A0rrecs/c8d3744a-697d-45a4-a63c-2e09b95c6a12
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organigrama-de-l-ens--5c08d7` — l'organigrama de l'Ajuntament de Blancafort · cap text · https://seu-e.cat/documents/645865/9726742/l%27organigrama+de+l%27Ajuntament+de+Blancafort/d6598a5e-7508-45d6-99ec-7937fe7e87a6

### Pau (17128)

11 documents pendents · 12 pàgines · 22 ja llegits amb OCR de 580 documents.

- `pagina-portal/doc--gestio-economica--pressupost--execucio-pressupostaria-trimestral--d6be50` — Execució pressupost 2T 2022 · cap text · https://seu-e.cat/documents/1408847/14503447/Execuci%C3%B3+pressupost+2T+2022.pdf/7d8976a7-3c9b-41c1-b25a-52b7724246c8
- `pagina-portal/doc--gestio-economica--pressupost--execucio-pressupostaria-trimestral--336b5a` — Execució pressupost 1T 2022 · cap text · https://seu-e.cat/documents/1408847/14503447/Execuci%C3%B3+pressupost+1T+2022.pdf/2661b603-1d5c-4372-a20a-1a877e0b5c3f
- `pagina-portal/doc--gestio-economica--pressupost--execucio-pressupostaria-trimestral--8b838a` — Execució pressupost 3T 2021 · cap text · https://seu-e.cat/documents/1408847/11677031/Execuci%C3%B3+pressupost+3T+2021.pdf/0653b5f3-2640-4c50-8c38-c07a6bb7c32f
- `pagina-portal/doc--gestio-economica--pressupost--execucio-pressupostaria-trimestral--cb788c` — Execució pressupost 2T 2021 · cap text · https://seu-e.cat/documents/1408847/11677031/Execuci%C3%B3+pressupost+2T+2021.pdf/fc29de3f-82c6-4878-85dd-88fe4a78ed65
- `pagina-portal/doc--gestio-economica--pressupost--execucio-pressupostaria-trimestral--01b6cf` — Execució pressupost 1T 2021 · cap text · https://seu-e.cat/documents/1408847/11677031/Execuci%C3%B3+pressupost+1T+2021.pdf/9de4c331-1038-417e-b1d7-0646ff67e15e
- `pagina-portal/doc--gestio-economica--pressupost--execucio-pressupostaria-trimestral--f539ae` — Execució pressupost 3T 2020 · cap text · https://seu-e.cat/documents/1408847/11680642/Execuci%C3%B3+pressupost+3T+2020.pdf/534b85e0-26cf-4311-9101-5c11319e28da
- `pagina-portal/doc--gestio-economica--pressupost--execucio-pressupostaria-trimestral--5da2df` — Execució pressupost 2T 2020 · cap text · https://seu-e.cat/documents/1408847/11680642/Execuci%C3%B3+pressupost+2T+2020.pdf/a0aa2819-dd2b-4239-84ec-cac52704fe29
- `pagina-portal/doc--gestio-economica--pressupost--execucio-pressupostaria-trimestral--588623` — Execució pressupost 1T 2020 · cap text · https://seu-e.cat/documents/1408847/11680642/Execuci%C3%B3+pressupost+1T+2020.pdf/615dee7e-1254-4f44-a984-0be30efac292
- `pagina-portal/doc--gestio-economica--pressupost--execucio-pressupostaria-trimestral--dacf1d` — Execució pressupost 3T 2019 · cap text · https://seu-e.cat/documents/1408847/11680482/Execuci%C3%B3+pressupost+3T+2019.pdf/26cc6fac-a4c9-41ed-9723-2f3bab06d167
- `pagina-portal/doc--gestio-economica--pressupost--execucio-pressupostaria-trimestral--9637ad` — Execució pressupost 2T 2019 · cap text · https://seu-e.cat/documents/1408847/11680482/Execuci%C3%B3+pressupost+2T+2019.pdf/91053e64-3bb2-4813-a0b6-30ea253bafa7
- `pagina-portal/doc--gestio-economica--pressupost--execucio-pressupostaria-trimestral--d8ed6c` — Execució pressupost 1T 2019 · cap text · https://seu-e.cat/documents/1408847/11680482/Execuci%C3%B3+pressupost+1T+2019.pdf/2282bc24-29ff-42aa-83fb-4f211114d0ef

### Castellví de la Marca (08065)

2 documents pendents · 11 pàgines · 104 ja llegits amb OCR de 1457 documents.

- `ordenances-reguladores/OR-2022-2b385f` — Codi de bona conducta i bon govern dels alts càrrecs de l'Ajuntament — Aprovació inicial (BOPB 0) · cap text · https://bop.diba.cat/anunci/descarrega-pdf/3296016
- `ordenances-reguladores/OR-2022-25659d` — Pla director de la xarxa de clavegueram municipal — Aprovació definitiva — 2022 (TA 0) · 624/628 pàg. · https://www.seu-e.cat/documents/3277001/14218343/Pla+director+xarxa+de+clavegueram+municipal/64166636-5958-4404-9d89-040ee05f729b

### Paüls (43102)

4 documents pendents · 11 pàgines · 165 ja llegits amb OCR de 1187 documents.

- `actes-de-ple/AP-2024-b4a8d7` — Acta del Ple extraordinària del 9 de setembre de 2024 · 196/200 pàg. · https://media.seu-e.cat/acteca/4310210007/2024/628d3d1f-bc94-4fd8-9814-2ca5f8866e1a/15.Ple%20extraordinari%209%20de%20setembre%20de%202024.pdf
- `actes-de-ple/AP-2024-7511e5` — Acta del Ple ordinària del 20 de març de 2024 · 30/33 pàg. · https://media.seu-e.cat/acteca/4310210007/2024/36901c5c-e053-4602-af50-9df70c5737e3/4.%20Ple%20ordinari%2020%20de%20mar%e7%20de%202024.pdf
- `pagina-portal/doc--gestio-economica--pressupost--modificacio-de-pressupostos--64e040` — Pressupost i plantilla per a l'any 2020 — Aprovació definitiva de modificació pressupostària — 1/20 i 2/20 (BOPT 0) · cap text · https://www.diputaciodetarragona.cat/ebop/index.php?op=dwn&tipus=i&data=20201104&anyp=2020&num=07954&v=i
- `pressupost/PR-2020-a363e1` — Pressupost i plantilla per a l'any 2020 — Aprovació definitiva de modificació pressupostària — 1/20 i 2/20 (BOPT 0) · cap text · https://www.diputaciodetarragona.cat/ebop/index.php?op=dwn&tipus=i&data=20201104&anyp=2020&num=07954&v=i

### Salàs de Pallars (25190)

3 documents pendents · 11 pàgines · 51 ja llegits amb OCR de 1020 documents.

- `actes-de-ple/AP-2011-dbad43` — Acta del Ple extraordinària del 6 de juny de 2011 · 1/2 pàg. · https://media.seu-e.cat/acteca/2519020002/2011/c47fdfb9-8fd5-449d-b5e1-0236578d517e/ACTA%20PLE%2006-06.pdf
- `convenis-col-laboracio/CVL-2018-d8de82` — Conveni de col·laboració entre el Servei Català de Trànsit i l'Ajuntament de Salàs de Pallars sobre l'assumpció de les facultats de denúncia i sanció per infraccions a normes de circulació en les vies urbanes: c/ Raval de la Carretera i c/ Pirineu. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2018/2018_5_0624/2018_5_0624_0.pdf
- `pagina-portal/doc--contractes-convenis-i-subvencions--convenis-i-subvencions--convenis-de-col-laboracio--706800` — enllaç · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2018/2018_5_0624/2018_5_0624_0.pdf

### Torms (25224)

1 documents pendents · 11 pàgines · 16 ja llegits amb OCR de 245 documents.

- `actes-de-ple/AP-2018-012c42` — Acta del Ple ordinària del 30 de gener de 2018 · 11/22 pàg. · https://media.seu-e.cat/acteca/2522490004/2018/235cd114-6e9b-4c2a-905a-0c754545a3e8/201806261400.pdf

### Torrefeta i Florejacs (25907)

11 documents pendents · 11 pàgines · 34 ja llegits amb OCR de 501 documents.

- `planejament-rpuc/RPUC-13985` — O-0.10_Normes subsidiàries planejament Sedo.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13985&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13986` — O-0.11_Normes subsidiàries planejament Selvanera.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13986&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13987` — O-0.12_Normes subsidiàries planejament Torrefeta.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13987&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13988` — O-0.2_Normes subsidiàries de planejament Bellveí .pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13988&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13989` — O-0.3_normes subsidiàries planejament Florejacs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13989&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13990` — O-0.4_normes subsidiàries planejament Gra.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13990&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13991` — O-0.5_Normes subsidiàries planejament El Llor.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13991&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13992` — O-0.6_Normes Subsidiàries planejament Sant Marti de la Morana.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13992&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13993` — O-0.7_normes subsidiàries de planejament La Morana.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13993&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13994` — O-0.8_Normes Subsidiàries planejament Palou.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13994&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13995` — O-0.9_Normes Subsidiàries planejament Riber.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13995&downloadType=attachment&idioma=ca

### Sitges (08270)

3 documents pendents · 11 pàgines · 70 ja llegits amb OCR de 489 documents.

- `planejament-rpuc/RPUC-185711` — II.1.bis.Catàleg de masies i cases rurals en sòl no urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=185711&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-185678` — Volum XII.12. P.E. del patrimoni arquitectònic i catàleg. Plànols aprovats en data 22.05.1991.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=185678&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-184561` — I3.Delimitació i zonificació Normes subsidiàries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=184561&downloadType=attachment&idioma=ca

### Besalú (17019)

6 documents pendents · 10 pàgines · 50 ja llegits amb OCR de 1425 documents.

- `actes-de-ple/AP-2017-ab0d5b` — Acta del Ple ordinària del 27 de març de 2017 · 54/59 pàg. · https://media.seu-e.cat/acteca/1701950006/2017/c9bb5960-ba32-4cf2-9c90-2f563795ea1c/170327%20acta%20PLE.pdf
- `planejament-rpuc/RPUC-193404` — CB.1. Catàleg de bens a protegir. Elements arquitectònics d'interès (E).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=193404&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-193405` — CB.2. Catàleg de bens a protegir. Resta de bens d'interès (B).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=193405&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-193406` — CB.3. Catàleg de bens a protegir. Arees i jaciments arqueològics d'interès (A).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=193406&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-193408` — CM.1. Catàleg de masies i cases rurals. Plànol de masies.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=193408&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-17388` — 12 CATÀLEG_DEFINITIU.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=17388&downloadType=attachment&idioma=ca

### Far d'Empordà (17005)

1 documents pendents · 10 pàgines · 47 ja llegits amb OCR de 849 documents.

- `actes-de-ple/AP-2018-a5b148` — Acta del Ple ordinària del 4 de octubre de 2018 · 14/24 pàg. · https://media.seu-e.cat/acteca/1700590004/2018/bbbb0102-5b74-4b37-820a-7e63c15ac518/ACTA%2011.pdf

### Fatarella (43056)

1 documents pendents · 10 pàgines · 323 ja llegits amb OCR de 2171 documents.

- `actes-de-ple/AP-2016-a7b27e` — Acta del Ple extraordinària del 26 de maig de 2016 · 20/30 pàg. · https://media.seu-e.cat/acteca/4305680001/2016/3c3c3e69-11c4-42f5-8ae2-9deecf98cc88/Acta%20Ple%202016-05-26.pdf

### Mollet de Peralada (17106)

1 documents pendents · 10 pàgines · 15 ja llegits amb OCR de 332 documents.

- `actes-de-ple/AP-2021-721e0e` — Acta del Ple ordinària del 4 de maig de 2021 · 42/52 pàg. · https://media.seu-e.cat/acteca/1710610007/2021/2c64c326-6cf6-4c2f-aac9-f2a4ec31323d/ACTA%20PLE%20ORDINARI%204%20DE%20MAIG%20DE%202021_Censurado.pdf

### Senterada (25202)

10 documents pendents · 10 pàgines · 34 ja llegits amb OCR de 508 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--cbd88c` — I-1.0 ORDENACIO DEL SOL · cap text · https://seu-e.cat/documents/1915173/0/I-1.0+ORDENACIO+DEL+SOL/30010a88-1aea-4762-bbbf-98ef0efb4c4a
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--643bea` — I-2.1 SENTERADA · cap text · https://seu-e.cat/documents/1915173/0/I-2.1+SENTERADA/e7a2a4be-a734-4911-9313-a5827d863fdd
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--6b0295` — I-2.2 SENTERADA · cap text · https://seu-e.cat/documents/1915173/0/I-2.2+SENTERADA/4cd31523-710e-4982-9fd7-099bf128bc0e
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--2defe9` — I-3.1 REGUARD · cap text · https://seu-e.cat/documents/1915173/0/I-3.1+REGUARD/2b2ee849-813c-44c6-aa76-5c8fe68776bf
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--6886b2` — I-3.2 PUIGCERVER · cap text · https://seu-e.cat/documents/1915173/0/I-3.2+PUIGCERVER/e531bb54-74dc-45d0-a9e1-c8181084afb3
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--f0c055` — I-3.3 CADOLLA · cap text · https://seu-e.cat/documents/1915173/0/I-3.3+CADOLLA/51e58ce9-a5f8-4a41-8a2c-ea768290747d
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--b85ebb` — I-3.4 LLUSSA · cap text · https://seu-e.cat/documents/1915173/0/I-3.4+LLUSSA/c76544c6-8eee-48bd-9191-eebb52fed59e
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--432be6` — I-3.5 NAENS · cap text · https://seu-e.cat/documents/1915173/0/I-3.5+NAENS/d278625e-a8f8-422d-9a52-5bcdb04d10ed
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--deebf9` — I-3.6 CERVOLES · cap text · https://seu-e.cat/documents/1915173/0/I-3.6+CERVOLES/7ea82b72-d624-4f61-9f1a-43c96ad35283
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--8b1467` — I-3.7 BURGUET · cap text · https://seu-e.cat/documents/1915173/0/I-3.7+BURGUET/38157df2-2d38-446a-bf47-c35e9c6d265a

### Vallgorguina (08294)

2 documents pendents · 10 pàgines · 478 ja llegits amb OCR de 1935 documents.

- `actes-de-ple/AP-2016-292435` — Acta del Ple extraordinària del 31 de maig de 2016 · 4/8 pàg. · https://media.seu-e.cat/acteca/829430008/2016/428e46f3-abbd-4244-b308-64aa8db4f50e/Acta%2031_05_2016_201606031243.pdf
- `ordenances-reguladores/OR-2023-f46873` — Ordenança municipal reguladora dels procediments d'intervenció municipal en l'edificació i l'ús del sòl i del subsol — Aprovació definitiva (TA 0) · 202/208 pàg. · https://www.vallgorguina.cat/media/repository/documents_pdf/2023/ORPIME.pdf

### Palau-solità i Plegamans (08156)

10 documents pendents · 10 pàgines · 47 ja llegits amb OCR de 328 documents.

- `planejament-rpuc/RPUC-273650` — P2.03.1. Normativa urbanística (SU-SUD).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273650&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273651` — P2.03.2. Normativa urbanística (SU-SUD).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273651&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273652` — P2.03.3. Normativa urbanística (SU-SUD).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273652&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273653` — P2.03.4. Normativa urbanística (SU-SUD).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273653&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273654` — P2.03.5. Normativa urbanística (SU-SUD).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273654&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273655` — P2.03.6. Normativa urbanística (SU-SUD).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273655&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273656` — P2.03.7. Normativa urbanística (SU-SUD).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273656&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273657` — P2.03.8. Normativa urbanística (SU-SUD).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273657&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273658` — P2.04. Qualificacions i normativa urbanística (SNU).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273658&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273664` — P4.02. Catàleg de masies i cases rurals en SNU.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273664&downloadType=attachment&idioma=ca

### Aiguafreda (08014)

2 documents pendents · 9 pàgines · 305 ja llegits amb OCR de 1556 documents.

- `actes-de-ple/AP-2013-694d3d` — Acta del Ple extraordinària del 26 de novembre de 2013 · 8/16 pàg. · https://media.seu-e.cat/acteca/801420002/2013/efc34edf-76a6-4c6b-bcbe-812df7fc5bc8/Acta%20ple%2026%20novembre%202013.pdf
- `planejament-rpuc/RPUC-281199` — O.2.2. Sistema urbà. Planejament i sistema d'espais oberts.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=281199&downloadType=attachment&idioma=ca

### Campelles (17037)

9 documents pendents · 9 pàgines · 31 ja llegits amb OCR de 1327 documents.

- `planejament-rpuc/RPUC-216581` — I.10.a.Estudi zona inundable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216581&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216582` — I.10.b.Estudi zona inundable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216582&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216583` — I.10.c.Estudi zona inundable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216583&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216672` — O.04.d.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216672&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216673` — O.04.f.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216673&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216674` — O.04.g.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216674&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216675` — O.04.h.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216675&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216676` — O.04.i.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216676&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216677` — O.04.j.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216677&downloadType=attachment&idioma=ca

### Pardines (17125)

9 documents pendents · 9 pàgines · 96 ja llegits amb OCR de 1283 documents.

- `planejament-rpuc/RPUC-216581` — I.10.a.Estudi zona inundable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216581&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216582` — I.10.b.Estudi zona inundable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216582&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216583` — I.10.c.Estudi zona inundable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216583&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216672` — O.04.d.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216672&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216673` — O.04.f.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216673&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216674` — O.04.g.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216674&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216675` — O.04.h.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216675&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216676` — O.04.i.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216676&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216677` — O.04.j.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216677&downloadType=attachment&idioma=ca

### Peramola (25165)

2 documents pendents · 9 pàgines · 35 ja llegits amb OCR de 573 documents.

- `convenis-col-laboracio/CVL-2024-5bedf2` — Conveni entre l'Ajuntament de Peramola i el Consell Comarcal de l'Alt Urgell per a implementar la col·laboració directa del Consell Comarcal de l'Alt Urgell en l'exercici de competències per a l'execució de mesures del Pacte d'Estat en matèria de violència de gènere i adhesió al Projecte d'actuacions de la comarca en relació amb les transferències rebudes per l'Ajuntament des de l'Administració de l'Estat, any 2023. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2024/2024_11_0743/2024_11_0743_0.pdf
- `convenis-col-laboracio/CVL-2024-e6d584` — Conveni entre l'Ajuntament de Peramola i el Consell Comarcal de l'Alt Urgell per al finançament de l'obra 'Camí d'accés a Peramola'. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2024/2024_11_1028/2024_11_1028_0.pdf

### Piles (43105)

7 documents pendents · 9 pàgines · 29 ja llegits amb OCR de 1005 documents.

- `actes-de-ple/AP-2020-43e212` — Acta del Ple extraordinària del 20 de octubre de 2020 · 28/31 pàg. · https://media.seu-e.cat/acteca/4310550006/2020/0fe5f3bd-980a-4fb6-94a4-5d5b55a9d668/acta%2020201020.pdf
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--dbfc8a` — 2022 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/829069/3693007/2022+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/d2aed2b5-40d6-4f46-a7b4-2214a8abd825
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--439aef` — 2021 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/829069/3693007/2021+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/38391e9c-976c-49ac-90fd-3c98c3f22e10
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--d3e0d3` — 2020 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/829069/3693007/2020+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/6fc3a642-868d-4a13-b9d6-5d272dd243b0
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--2d1d29` — 2022 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/829069/3693007/2022+Organismes+dependents+o+vinculats.pdf/cbf12776-d563-45b3-b8a6-f17356c54a27
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--7032d6` — 2021 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/829069/3693007/2021+Organismes+dependents+o+vinculats.pdf/ba8fb00d-b9f8-414d-97d7-645bb1e13bd5
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--e43254` — 2020 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/829069/3693007/2020+Organismes+dependents+o+vinculats.pdf/084ada93-144e-4011-8a20-c5ec34c4f68a

### Planoles (17134)

9 documents pendents · 9 pàgines · 37 ja llegits amb OCR de 640 documents.

- `planejament-rpuc/RPUC-216581` — I.10.a.Estudi zona inundable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216581&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216582` — I.10.b.Estudi zona inundable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216582&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216583` — I.10.c.Estudi zona inundable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216583&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216672` — O.04.d.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216672&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216673` — O.04.f.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216673&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216674` — O.04.g.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216674&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216675` — O.04.h.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216675&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216676` — O.04.i.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216676&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216677` — O.04.j.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216677&downloadType=attachment&idioma=ca

### Queralbs (17043)

9 documents pendents · 9 pàgines · 34 ja llegits amb OCR de 1093 documents.

- `planejament-rpuc/RPUC-216581` — I.10.a.Estudi zona inundable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216581&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216582` — I.10.b.Estudi zona inundable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216582&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216583` — I.10.c.Estudi zona inundable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216583&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216672` — O.04.d.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216672&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216673` — O.04.f.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216673&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216674` — O.04.g.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216674&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216675` — O.04.h.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216675&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216676` — O.04.i.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216676&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216677` — O.04.j.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216677&downloadType=attachment&idioma=ca

### Ribes de Freser (17145)

9 documents pendents · 9 pàgines · 62 ja llegits amb OCR de 1761 documents.

- `planejament-rpuc/RPUC-216581` — I.10.a.Estudi zona inundable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216581&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216582` — I.10.b.Estudi zona inundable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216582&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216583` — I.10.c.Estudi zona inundable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216583&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216672` — O.04.d.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216672&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216673` — O.04.f.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216673&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216674` — O.04.g.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216674&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216675` — O.04.h.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216675&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216676` — O.04.i.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216676&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216677` — O.04.j.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216677&downloadType=attachment&idioma=ca

### Tallada d'Empordà (17195)

1 documents pendents · 9 pàgines · 33 ja llegits amb OCR de 917 documents.

- `ordenances-reguladores/OR-2025-78f191` — Pla director d'abastament d'aigua potable — Aprovació definitiva (TA 0) · 180/189 pàg. · https://www.ddgi.cat/municipis/LaTallada/projectes/Pla%20director%20aigua%20Tallada.pdf

### Toses (17201)

9 documents pendents · 9 pàgines · 48 ja llegits amb OCR de 1309 documents.

- `planejament-rpuc/RPUC-216581` — I.10.a.Estudi zona inundable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216581&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216582` — I.10.b.Estudi zona inundable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216582&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216583` — I.10.c.Estudi zona inundable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216583&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216672` — O.04.d.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216672&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216673` — O.04.f.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216673&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216674` — O.04.g.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216674&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216675` — O.04.h.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216675&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216676` — O.04.i.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216676&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-216677` — O.04.j.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=216677&downloadType=attachment&idioma=ca

### Sant Vicenç de Montalt (08264)

9 documents pendents · 9 pàgines · 39 ja llegits amb OCR de 256 documents.

- `planejament-rpuc/RPUC-154900` — 01.Normes complementàries i subsidiàries de planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154900&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154901` — 02.Normes complementàries i subsidiàries de planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154901&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154902` — 03.Normes complementàries i subsidiàries de planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154902&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154903` — 04.Normes complementàries i subsidiàries de planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154903&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-85545` — normes complementaries i subsidiaries de planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=85545&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-85544` — normes complementaries i subsidiaries de planejament-1.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=85544&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-311745` — Normes Complementàries i Subsidiàries de Planejament-2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=311745&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-311714` — P-1. Normes Complementàries i Subsidiàries de Planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=311714&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-311715` — P-2. Normes Complementàries i Subsidiàries de Planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=311715&downloadType=attachment&idioma=ca

### Puigpelat (43119)

9 documents pendents · 9 pàgines · 47 ja llegits amb OCR de 864 documents.

- `planejament-rpuc/RPUC-51178` — 0. Situació-Emplaçament. Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=51178&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-51179` — 1. Topogràfic amb Delimitació del Pla Parcial i Superposició Cadastral. Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=51179&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-51180` — 2. Topogràfic amb superposició de la trama urbana del sòl. Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=51180&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-51182` — 3. Xarxa Viària. Alineacions i Rasants, Direcció Circulació, Aparcaments i Zones de Protecció Vianants. Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=51182&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-51183` — 5. Perfils longitudinals i esquemes Secciò Transversal Carrers. ZONA 1. Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=51183&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-51184` — 6. Esquema Xarxes de Serveis. Zones 1 i 3. Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=51184&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-51185` — 6. Perfils longitudinals i esquemes Secciò Transversal Carrers. ZONA 2. Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=51185&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-51186` — 7. Esquema Xarxes de Serveis. Zona 2 Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=51186&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-51188` — 8. Aprofitament del Sector. Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=51188&downloadType=attachment&idioma=ca

### Avellanes i Santa Linya (25037)

2 documents pendents · 8 pàgines · 73 ja llegits amb OCR de 642 documents.

- `actes-de-ple/AP-2019-021118` — Acta del Ple extraordinària del 15 de juny de 2019 · 5/10 pàg. · https://media.seu-e.cat/acteca/2503710007/2019/b88876e4-eff6-4724-9141-4fdf63535c8d/Acta%20del%20Ple%20de%2015.06.2019.pdf
- `actes-de-ple/AP-2011-7bb3f7` — Acta del Ple ordinària del 28 de octubre de 2011 · 43/46 pàg. · https://media.seu-e.cat/acteca/2503710007/2011/56fbbab3-f743-45bc-a7ed-625a00974310/sessi%f3%20ordin%e0ria%20de%2028%20d%27octubre%20de%202011.pdf

### Biure (17234)

1 documents pendents · 8 pàgines · 12 ja llegits amb OCR de 1114 documents.

- `pagina-portal/doc--contractes-convenis-i-subvencions--convenis-i-subvencions--convenis-de-col-laboracio--4a0fe5` — enllaç · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2024/2024_11_3231/2024_11_3231_0.pdf

### Castellbell i el Vilar (08053)

8 documents pendents · 8 pàgines · 345 ja llegits amb OCR de 3163 documents.

- `pagina-sede/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--5ad9e1` — 6_Zonificació del sòl. Sòl Urbà · cap text · https://castellbellielvilar.eadministracio.cat/preview-document/b581e987-d27f-4502-9791-5050e731f1ac
- `pagina-sede/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--c7d188` — 1_Zonificació del sòl · cap text · https://castellbellielvilar.eadministracio.cat/preview-document/371fceb2-8a42-4936-adb7-22fc68e42c6b
- `pagina-sede/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--0c2629` — 4_Sectors de desenvolupament · cap text · https://castellbellielvilar.eadministracio.cat/preview-document/45ebdb3c-3319-498c-b401-2d659d3efd41
- `pagina-sede/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--8a99b2` — O.1.Sistemes_generals · cap text · https://castellbellielvilar.eadministracio.cat/preview-document/85a700ba-9f2d-4454-9c12-b04add6c74fa
- `pagina-sede/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--478f9e` — O.7.Zonificació_del_sòl._Sòl_urbà_(2) · cap text · https://castellbellielvilar.eadministracio.cat/preview-document/74e83f97-9edd-4ab0-976f-88966e9e13ab
- `pagina-sede/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--53d5a3` — O.5.Zonificació_del_sòl_(2)._Sectors_de_desenvolupament_(2) · cap text · https://castellbellielvilar.eadministracio.cat/preview-document/db747fc9-14f5-407d-b92b-93b0cc43c7ad
- `pagina-sede/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--ae4ba3` — O.3.Zonificació_del_sòl_(1) · cap text · https://castellbellielvilar.eadministracio.cat/preview-document/ca0728b6-43eb-4317-bff5-10254938f7a2
- `planejament-rpuc/RPUC-269051` — 5. Programa d'actuació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269051&downloadType=attachment&idioma=ca

### Figaró-Montmany (08134)

3 documents pendents · 8 pàgines · 214 ja llegits amb OCR de 1101 documents.

- `ordenances-reguladores/OR-2022-46c8c5` — Pla director d'energia solar fotovoltaica dels equipaments municipals · 84/90 pàg. · https://seu-e.cat/documents/3333098/0/Pla+director+d%E2%80%99energia+solar+fotovoltaica+dels+equipaments+municipals/43538d6f-241b-425a-9a75-fc2839f4905e
- `planejament-rpuc/RPUC-412111` — O.7. Catàleg edificacions en sòl no urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=412111&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-412112` — O.8. Gestió urbanística i programa d'actuació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=412112&downloadType=attachment&idioma=ca

### Granera (08095)

1 documents pendents · 8 pàgines · 65 ja llegits amb OCR de 940 documents.

- `pagina-portal/doc--serveis-i-tramits--estat-dels-serveis--indicadors-de-transparencia--7c9f19` — Informe dels resultats 2022 · 160/168 pàg. · https://www.sindic.cat/site/unitFiles/8537/Informe%20de%20transparencia_cat_mar%C3%A72022_def.pdf

### Pallaresos (43100)

3 documents pendents · 8 pàgines · 75 ja llegits amb OCR de 1409 documents.

- `actes-de-ple/AP-2011-c75260` — Acta del Ple ordinària del 3 de novembre de 2011 · 78/84 pàg. · https://media.seu-e.cat/acteca/4310090004/2011/fbbf8caa-01e4-4e79-b851-9da58527c6a0/Sessi%f3%20ordin%e0ria%2010-2011%20(novembre).pdf
- `planejament-rpuc/RPUC-48945` — 4i_Qualificació normes subsidiàries modificació puntual.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=48945&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-48954` — 14p_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=48954&downloadType=attachment&idioma=ca

### Portella (25174)

1 documents pendents · 8 pàgines · 64 ja llegits amb OCR de 646 documents.

- `actes-de-ple/AP-2017-30f593` — Acta del Ple ordinària del 2 de març de 2017 · 8/16 pàg. · https://media.seu-e.cat/acteca/2517490004/2017/af9e91f1-97ce-4220-926a-453ddbefdec2/Acta%201.pdf

### Santa Eulàlia de Riuprimer (08247)

3 documents pendents · 8 pàgines · 290 ja llegits amb OCR de 1483 documents.

- `actes-de-ple/AP-2015-bfa9ca` — Acta del Ple ordinària del 23 de novembre de 2015 · 6/12 pàg. · https://media.seu-e.cat/acteca/824760009/2015/b048dfd0-a4ec-4855-aa3f-d191929bdc41/Acta%2023-11-2015.pdf
- `pagina-portal/doc--gestio-economica--pressupost--modificacio-de-pressupostos--15a304` — Pressupost i plantilla per a l'any 2024 — Aprovació definitiva de modificació pressupostària — 2024/241 (BOPB 0) · cap text · https://bop.diba.cat/anunci/descarrega-pdf/3662247
- `pressupost/PR-2024-5fd3dc` — Pressupost i plantilla per a l'any 2024 — Aprovació definitiva de modificació pressupostària — 2024/241 (BOPB 0) · cap text · https://bop.diba.cat/anunci/descarrega-pdf/3662247

### Talarn (25215)

8 documents pendents · 8 pàgines · 16 ja llegits amb OCR de 140 documents.

- `planejament-rpuc/RPUC-256350` — 01_Normes_subsidiaries_Talarn.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=256350&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-256351` — 02_00_Normes_subsidiaries_Talarn.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=256351&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-256352` — 02_01_Normes_subsidiaries_Talarn.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=256352&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-256353` — 02_02_Normes_subsidiaries_Talarn.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=256353&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-256354` — 05_Normes_subsidiaries_Talarn.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=256354&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-256355` — 06_Normes_subsidiaries_Talarn.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=256355&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-256358` — 01_Modificacio_puntual_Normes_subsidiaries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=256358&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-256359` — 01_Modificacio_puntual_Normes_subsidiaries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=256359&downloadType=attachment&idioma=ca

### Lloret de Mar (17095)

3 documents pendents · 7 pàgines · 95 ja llegits amb OCR de 3835 documents.

- `ordenances-reguladores/OR-2026-7dd9df` — Pla local d'habitatge · 279/282 pàg. · https://seu.lloret.cat/documentPublic/download/7409
- `ordenances-reguladores/OR-2026-eac4f7` — Pla local d'habitatge — Aprovació definitiva — 2025-2030 (TA 0) · 279/282 pàg. · https://tramits.lloret.org/OAC/download/64146bd5-d953-4d12-b54a-e7e93e3ce22d
- `planejament-rpuc/RPUC-143466` — O.II.3.Catàleg de masies i altres construccions en sòl no urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=143466&downloadType=attachment&idioma=ca

### Maials (25133)

6 documents pendents · 7 pàgines · 62 ja llegits amb OCR de 706 documents.

- `actes-de-ple/AP-2015-82b2f3` — Acta del Ple extraordinària del 10 de juny de 2015 · 2/4 pàg. · https://media.seu-e.cat/acteca/2513330008/2015/c8a093ba-2005-499b-a892-b4224190e792/acta%2010%20de%20juny%202015.pdf
- `planejament-rpuc/RPUC-11951` — 1_Planejament Vigent (Normes Subsidiaries).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=11951&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-11952` — 2_Sud-3 Estructura de ña Propietat (Normes Subsidiaries).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=11952&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-11953` — O_01_Infrastructures de Sanejament i Fontaneria(Estudi Infra).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=11953&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-11954` — O_01_Proposta Planejament (MP NNSS 2004) (Normes Subsidiaries).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=11954&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-11955` — O_02_Sud-3 Proposta Ordenació Viària Bàsica (Normes Subsidiaries).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=11955&downloadType=attachment&idioma=ca

### Marganell (08242)

1 documents pendents · 7 pàgines · 52 ja llegits amb OCR de 484 documents.

- `convenis-col-laboracio/CVL-2023-3d6e61` — Conveni marc entre el Consell Comarcal del Bages i l'Ajuntament de Marganell per a la prestació d'un servei comarcal d'assistència i suport en matèria d'energia. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2023/2023_11_3208/2023_11_3208_0.pdf

### Morera de Montsant (43096)

1 documents pendents · 7 pàgines · 23 ja llegits amb OCR de 373 documents.

- `actes-de-ple/AP-2021-b8f957` — Acta del Ple ordinària del 17 de desembre de 2021 · 70/77 pàg. · https://media.seu-e.cat/acteca/4309600000/2021/34d831e4-8feb-4759-a184-fb901a29fb3d/2021-12-17%20Ordinari.pdf

### Savallà del Comtat (43143)

7 documents pendents · 7 pàgines · 10 ja llegits amb OCR de 726 documents.

- `actes-de-ple/AP-2016-d0bd6d` — Acta del Ple ordinària del 22 de abril de 2016 · 1/2 pàg. · https://media.seu-e.cat/acteca/4314390004/2016/5efd55db-cd9f-40b8-b431-6af83680052b/Acta%2022.04.2016.-.pdf
- `actes-de-ple/AP-2014-ab91dc` — Acta del Ple ordinària del 26 de setembre de 2014 · 1/2 pàg. · https://media.seu-e.cat/acteca/4314390004/2014/ee9ae798-480b-472e-ba82-6f5fe8a12ead/Acta%2026.09.2014.pdf
- `actes-de-ple/AP-2013-63922d` — Acta del Ple ordinària del 24 de maig de 2013 · 1/2 pàg. · https://media.seu-e.cat/acteca/4314390004/2013/a27a6a82-43a5-452d-b455-1c3a5e2ac844/Acta%2024.05.2013.pdf
- `actes-de-ple/AP-2013-c5c16b` — Acta del Ple ordinària del 25 de gener de 2013 · 1/2 pàg. · https://media.seu-e.cat/acteca/4314390004/2013/80b83f6d-60fb-4498-9adf-aaa7e7a7c528/Acta%2025.01.2013.pdf
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--17c5c3` — 2022 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2629576/4914516/2022+Organismes+dependents+o+vinculats.pdf/6248e68f-420a-4659-9b99-f032574944fe
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--aa39c2` — 2021 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2629576/4914516/2021+Organismes+dependents+o+vinculats.pdf/57f94362-b312-4247-935c-37e01613544d
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--a95315` — 2020 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2629576/4914516/2020+Organismes+dependents+o+vinculats.pdf/64a0538c-f3c3-41f8-aef3-24194fe30c05

### Selva del Camp (43145)

7 documents pendents · 7 pàgines · 27 ja llegits amb OCR de 178 documents.

- `planejament-rpuc/RPUC-50379` — 2. Normes Subsidiaries vigents.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=50379&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-50380` — 3. Proposta modificació puntual normes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=50380&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-51602` — 01_Situació_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=51602&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-51603` — 02_Normes subsidiàries _Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=51603&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-51604` — 03_Modificacio puntual zona macresac.Normes subsidiàries _Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=51604&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-53731` — 2_Normes subsidiàries vigents 6421x4620.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=53731&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-53732` — 3_Proposta modificació puntual normes 6447x4641.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=53732&downloadType=attachment&idioma=ca

### Viladecavalls (08300)

7 documents pendents · 7 pàgines · 44 ja llegits amb OCR de 295 documents.

- `planejament-rpuc/RPUC-166629` — I.01.4.Estudi del medi natural.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166629&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-105629` — O.8.1_Ordenances Edificació Fitxa Parcel·la - P.1.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=105629&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-105630` — O.8.2_Ordenances Edificació Fitxa Parcel·la- P.2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=105630&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-105631` — O.8.3'_Ordenances Edificació Aplicació Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=105631&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-105632` — O.8.3_Ordenances Edificació Fitxa Parcel·la- P.3.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=105632&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-105633` — O.8.4_Ordenances Edificació Fitxa Parcel·la- P.4.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=105633&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-105634` — O.8.5-6_Ordenances Edificació Fitxa Parcel·la- P.5 -P.6.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=105634&downloadType=attachment&idioma=ca

### Conesa (43046)

6 documents pendents · 6 pàgines · 57 ja llegits amb OCR de 1006 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--d14754` — 2022 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2730530/4571921/2022+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/4fa47247-e1af-4f73-9730-0641cc6a60e2
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--54a5c2` — 2021 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2730530/4571921/2021+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/1acf4612-3de6-4b96-bcb9-40e867241115
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--a93923` — 2020 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2730530/4571921/2020+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/828a517d-5805-4e01-b64e-6a2eb628f6f0
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--c74f64` — 2022 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2730530/4571921/2022+Organismes+dependents+o+vinculats.pdf/8f1a637b-22e9-4bc6-9c67-9f9597d5efdd
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--509b48` — 2021 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2730530/4571921/2021+Organismes+dependents+o+vinculats.pdf/10aa83f6-3b11-4bf6-9542-a7752f572a5c
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--edc92b` — 2020 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2730530/4571921/2020+Organismes+dependents+o+vinculats.pdf/eee97cc1-1b6c-4057-be41-307fb54bb9c0

### Gisclareny (08093)

1 documents pendents · 6 pàgines · 36 ja llegits amb OCR de 294 documents.

- `convenis-col-laboracio/CVL-2025-853901` — Conveni de col·laboració entre el Consell Comarcal del Berguedà i l'Ajuntament de Gisclareny per a la prestació de serveis d'assistència tècnica en TIC, administració digital, govern obert i gestió documental. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2025/2025_11_0916/2025_11_0916_0.pdf

### Lliçà d'Amunt (08107)

3 documents pendents · 6 pàgines · 242 ja llegits amb OCR de 2255 documents.

- `ordenances-reguladores/OR-2022-c46a68` — Pla local d'habitatge — Aprovació definitiva (TA 0) · 280/284 pàg. · https://www.llicamunt.cat/media/repository/informacio_actualitat/plans_i_campanyes/2022/Pla_Local_Habitatge_de_Llica_d_Amunt_diligenciat1022.pdf
- `planejament-rpuc/RPUC-266189` — O.05. Catàleg de béns protegits. Localització de béns protegits.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=266189&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-266190` — O.06. Catàleg de costruccions en sòl no urbanitzable. Localització de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=266190&downloadType=attachment&idioma=ca

### Masdenverge (43078)

4 documents pendents · 6 pàgines · 82 ja llegits amb OCR de 1573 documents.

- `actes-de-ple/AP-2024-af9f48` — Acta del Ple ordinària del 28 de novembre de 2024 · 36/39 pàg. · https://media.seu-e.cat/acteca/4307860009/2024/8e25fbf6-9b81-4a30-8c95-11bfb377faf3/ACTA%20SIGNADA.pdf
- `planejament-rpuc/RPUC-238549` — 02.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238549&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238550` — 03.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238550&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-238551` — 04.Catàleg masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=238551&downloadType=attachment&idioma=ca

### Odèn (25148)

6 documents pendents · 6 pàgines · 24 ja llegits amb OCR de 1119 documents.

- `planejament-rpuc/RPUC-299792` — I.07.a. Planejament vigent (Su). Normes planejament urbanístic redactades per la direcció general d'urbanisme.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=299792&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-299793` — I.07.b. Planejament vigent (Su). Normes planejament urbanístic redactades per la direcció general d'urbanisme.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=299793&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-299808` — O.04.a. Ordenació del territori. Catàleg de béns protegits. Emplaçament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=299808&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-299809` — O.04.b. Ordenació del territori. Catàleg de béns protegits. Emplaçament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=299809&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-299810` — O.04.c. Ordenació del territori. Catàleg de béns protegits. Emplaçament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=299810&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-299811` — O.04.d. Ordenació del territori. Catàleg de béns protegits. Emplaçament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=299811&downloadType=attachment&idioma=ca

### Palau de Santa Eulàlia (17119)

2 documents pendents · 6 pàgines · 24 ja llegits amb OCR de 958 documents.

- `actes-de-ple/AP-2025-5cd0f0` — Acta del Ple ordinària del 30 de octubre de 2025 · 29/32 pàg. · https://media.seu-e.cat/acteca/1711940003/2025/cced7857-59d8-4ced-a35d-f0cf4c4e92cb/tmp5608821083454833356PLE2025000006_ACTA.pdf
- `actes-de-ple/AP-2025-6d1f98` — Acta del Ple ordinària del 24 de abril de 2025 · 32/35 pàg. · https://media.seu-e.cat/acteca/1711940003/2025/7cac41f4-54bd-4f31-89a1-ee8c9ee10d7a/PLE2025000003.pdf

### Pont de Suert (25173)

6 documents pendents · 6 pàgines · 29 ja llegits amb OCR de 1346 documents.

- `planejament-rpuc/RPUC-6555` — 2_Normativa Actual a Modificar.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=6555&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-6556` — 3_Normativa Modificada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=6556&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-9396` — 2_Normativa Urbanística Actual a Modificar.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=9396&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-9397` — 3_Normativa Urbanística Modificada.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=9397&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-12352` — 2_Normativa Urbanística Actual a Modifcar.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=12352&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-12353` — 3_Normativa Urbanística a Modificar.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=12353&downloadType=attachment&idioma=ca

### Pontils (43141)

6 documents pendents · 6 pàgines · 32 ja llegits amb OCR de 954 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--757294` — 2022 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/1277457/9710628/2022+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/b6eb7854-e06d-4fdd-9ab2-09b4a4af0169
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--f2ae06` — 2021 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/1277457/9710628/2021+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/faae9df7-b733-431d-a7cd-9b3b23d0e924
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--77347f` — 2020 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/1277457/9710628/2020+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/a184155d-5760-45fe-a618-1f67e8703fd0
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--0a7aa8` — 2022 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/1277457/9710628/2022+Organismes+dependents+o+vinculats.pdf/af4d0a9d-d66c-42bb-b46d-debd4a1245df
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--27510b` — 2021 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/1277457/9710628/2021+Organismes+dependents+o+vinculats.pdf/31868291-04d9-4a29-a47d-7a86db48dd45
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--7e810a` — 2020 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/1277457/9710628/2020+Organismes+dependents+o+vinculats.pdf/1ef6ec67-a56d-4bf8-8965-f3e75366b224

### Senan (43146)

4 documents pendents · 6 pàgines · 20 ja llegits amb OCR de 719 documents.

- `actes-de-ple/AP-2023-971fae` — Acta del Ple ordinària del 16 de desembre de 2023 · 56/59 pàg. · https://media.seu-e.cat/acteca/4314600000/2023/27771eb4-5d5f-4ecb-9fe8-44783d0868fc/12-2023%20Acta%20Consell%20Obert%2016%20desembre%202023.pdf
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--032628` — 2022 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2339107/3238424/2022+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/a506197d-9fea-4542-82fc-cbecfaf37e93
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--873810` — 2021 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2339107/3238424/2021+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/722bd060-388d-4e1f-9eac-d8466263578f
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--f537cf` — 2020 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2339107/3238424/2020+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/33974aed-4e03-4d1a-91d9-4d26ee34c246

### Seròs (25204)

2 documents pendents · 6 pàgines · 33 ja llegits amb OCR de 1615 documents.

- `actes-de-ple/AP-2016-9303a5` — Acta del Ple extraordinària del 7 de juliol de 2016 · 7/12 pàg. · https://media.seu-e.cat/acteca/2520430008/2016/9b3e61f3-a344-40ff-8fe7-43bf62c92f93/ACTA%20PLE%20ORDINARI%202016_07_07_anonimitzada_signada_OK.pdf
- `planejament-rpuc/RPUC-270712` — I.08 Normes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270712&downloadType=attachment&idioma=ca

### Vilalba Sasserra (08306)

2 documents pendents · 6 pàgines · 162 ja llegits amb OCR de 935 documents.

- `ordenances-reguladores/OR-2024-f3970a` — Pla de protecció civil — Aprovació inicial — Document únic de protecció civil municipal (DUPROCIM) (TA 0) · 103/108 pàg. · https://www.vilalbasasserra.cat/media/repository/documents_oficials/Medi_Ambient/Document_unic_de_Proteccio_Civil_de_Vilalba_Sasserra__Publica_.pdf
- `pagina-portal/doc--gestio-economica--patrimoni--inventari-de-vehicles-oficials--e6f602` — Inventari de vehicles oficials 2026 · cap text · https://seu-e.cat/documents/4868728/18683580/Inventari+de+Vehicles+any+2026.pdf/21b8ddce-78ed-4268-9cac-bedd09335a65

### Gelida (08091)

6 documents pendents · 6 pàgines · 42 ja llegits amb OCR de 462 documents.

- `planejament-rpuc/RPUC-270294` — N-5.1. Catàleg de patrimoni arquitectònic, arqueològic i natural. Full 1 de 4.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270294&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270295` — N-5.1. Catàleg de patrimoni arquitectònic, arqueològic i natural. Full 2 de 4.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270295&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270296` — N-5.1. Catàleg de patrimoni arquitectònic, arqueològic i natural. Full 3 de 4.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270296&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270297` — N-5.1. Catàleg de patrimoni arquitectònic, arqueològic i natural. Full 4 de 4.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270297&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270298` — N-5.2. Catàleg de patrimoni arquitectònic, arqueològic i natural. Full 1 de 2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270298&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-270299` — N-5.2. Catàleg de patrimoni arquitectònic, arqueològic i natural. Full 2 de 2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=270299&downloadType=attachment&idioma=ca

### Solsona (25207)

6 documents pendents · 6 pàgines · 23 ja llegits amb OCR de 375 documents.

- `planejament-rpuc/RPUC-190400` — I.01.02.Zonificació vigent.Transcripció de les Normes subsidiàries vigents.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190400&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190401` — I.01.03.Zonificació vigent.Transcripció de les Normes subsidiàries vigents.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190401&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190402` — I.01.04.Zonificació vigent.Transcripció de les Normes subsidiàries vigents.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190402&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190403` — I.03.Estudi de les variants Nord i Sud.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190403&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190404` — I.04.Estudi d'inundabilitat del riu Negre i el barranc d'Almoneda.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190404&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190423` — N05.Programa d'actuació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190423&downloadType=attachment&idioma=ca

### Calafell (43037)

5 documents pendents · 5 pàgines · 94 ja llegits amb OCR de 5271 documents.

- `planejament-rpuc/RPUC-225687` — I.17.Estudi de visibilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=225687&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-225802` — O.07.01.Catàleg de béns protegits.Masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=225802&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-225803` — O.07.02.Catàleg de béns protegits.Masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=225803&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-225804` — O.07.03.Catàleg de béns protegits.Masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=225804&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-225805` — O.07.04.Catàleg de béns protegits.Masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=225805&downloadType=attachment&idioma=ca

### Darnius (17060)

1 documents pendents · 5 pàgines · 65 ja llegits amb OCR de 1039 documents.

- `ordenances-reguladores/OR-2025-3f5918` — Pla de protecció civil — Aprovació inicial — Pla de prevenció d'incendis forestals (PCE 0) · 88/93 pàg. · https://seu-e.cat/documents/3985982/0/Pla+de+prevenci%C3%B3+d%27incendis+forestals+de+Darnius/0fc99276-df83-4736-98a0-7c5995be098b

### Foradada (25094)

1 documents pendents · 5 pàgines · 108 ja llegits amb OCR de 764 documents.

- `ordenances-reguladores/OR-2019-2b36e6` — Pla d'acció per a l'energia sostenible i el clima (PAESC) · 159/164 pàg. · https://www.foradada.cat/ajuntament/paesc-foradada-2019/paesc-foradada-2019.pdf

### Palau d'Anglesola (25158)

5 documents pendents · 5 pàgines · 197 ja llegits amb OCR de 1808 documents.

- `planejament-rpuc/RPUC-11259` — 1_Situació i Emplaçament (Memòria).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=11259&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-11260` — 2_Ordenació Vigent (Memòria).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=11260&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-11265` — 4_Ordenació Proposta (Memòria).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=11265&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-2053` — ORDENACIÓ DETALLADA NORMES SUBSIDIARIES 1987.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=2053&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-2054` — QUALIFICACIONS DEL SÒL NORMES SUBSIDIARIES 1987.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=2054&downloadType=attachment&idioma=ca

### Pla del Penedès (08164)

1 documents pendents · 5 pàgines · 108 ja llegits amb OCR de 942 documents.

- `convocatories-subvencions/CS-2021-191786` — 15è Certamen literari "Sol Ixent 1904" · cap text · https://www.elpladelpenedes.cat/pdf?file=/media/repository/noticies/bases_certamen.pdf&iframe=true&height=100%&width=100%

### Rubió (08185)

5 documents pendents · 5 pàgines · 78 ja llegits amb OCR de 559 documents.

- `planejament-rpuc/RPUC-254024` — I.07. Normes subsidiàries. Zonificació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=254024&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-254025` — I.08. Normes subsidiàries. Xarxa aigua actual i ampliació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=254025&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-254026` — I.09. Normes subsidiàries.Sanejament actual i ampliació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=254026&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-254027` — I.10. Normes subsidiàries.Enllumenat actual i ampliació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=254027&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-254028` — I.11. Normes subsidiàries.Baixa tensió actual i ampliació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=254028&downloadType=attachment&idioma=ca

### Sant Jaume d'Enveja (43902)

5 documents pendents · 5 pàgines · 157 ja llegits amb OCR de 1612 documents.

- `planejament-rpuc/RPUC-247184` — N.2.1. Classificació del sòl i zonificació del sòl no urbanitzable. Catàleg de patrimoni i de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=247184&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-247185` — N.2.2. Classificació del sòl i zonificació del sòl no urbanitzable. Catàleg de patrimoni i de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=247185&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-247186` — N.2.3. Classificació del sòl i zonificació del sòl no urbanitzable. Catàleg de patrimoni i de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=247186&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-247187` — N.2.4. Classificació del sòl i zonificació del sòl no urbanitzable. Catàleg de patrimoni i de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=247187&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-247193` — N.4.1. Agenda. Pla d'etapes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=247193&downloadType=attachment&idioma=ca

### Sant Llorenç de Morunys (25193)

5 documents pendents · 5 pàgines · 41 ja llegits amb OCR de 623 documents.

- `planejament-rpuc/RPUC-163267` — Normes Subsidiàries recurs n. 98-1265.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163267&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163268` — Normes Subsidiàries recurs n. 98-1464-1468.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163268&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163269` — Normes Subsidiàries recurs n. 98-1467.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163269&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163271` — Normes Subsidiàries recurs n. 98-2241.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163271&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-163273` — Normes Subsidiàries recurs n. 98-3003.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=163273&downloadType=attachment&idioma=ca

### Santa Eugènia de Berga (08246)

5 documents pendents · 5 pàgines · 353 ja llegits amb OCR de 2299 documents.

- `pagina-portal/doc--gestio-economica--pressupost--informacio-de-les-campanyes-institucionals--7070c8` — Cost de les campanyes institucionals 2017 · cap text · https://seu-e.cat/documents/1040639/0/Cost+de+les+campanyes+institucionals+2017/cd190e77-1a2c-4899-b5ae-d137b45e240e
- `pagina-portal/doc--gestio-economica--pressupost--informacio-de-les-campanyes-institucionals--d6651e` — Cost de les campanyes institucionals 2018 · cap text · https://seu-e.cat/documents/1040639/9206814/Cost+de+les+campanyes+institucionals+2018/323707b5-e8f9-4ce1-81c2-f4fdaa59dd4a
- `pagina-portal/doc--gestio-economica--pressupost--informacio-de-les-campanyes-institucionals--810ac1` — Cost de les campanyes institucionals 2020 · cap text · https://seu-e.cat/documents/1040639/9206814/Cost+de+les+campanyes+institucionals+2020/51227a39-dfa0-4ca1-a174-ac5ac17933b0
- `pagina-portal/doc--gestio-economica--pressupost--informacio-de-les-campanyes-institucionals--ee3e84` — Cost de les campanyes institucionals 2021 · cap text · https://seu-e.cat/documents/1040639/9206814/Cost+de+les+campanyes+institucionals+2021/275a8625-9c5a-4c70-b652-5bd8a1c79c04
- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--ab9a60` — Avanç POUM · cap text · https://www.santaeugenia.cat/media/repository/ajuntament/POUM/i_12_Plan_vig_-_ambit_nucli_urba_RETALL_compressed.pdf

### Térmens (25220)

1 documents pendents · 5 pàgines · 19 ja llegits amb OCR de 1459 documents.

- `actes-de-ple/AP-2018-3339f1` — Acta del Ple extraordinària del 31 de octubre de 2018 · 15/20 pàg. · https://media.seu-e.cat/acteca/2522060009/2018/60041d7c-d46a-44eb-a12d-7867525179c0/acta@32_20190117141542.pdf

### Vilalba dels Arcs (43175)

1 documents pendents · 5 pàgines · 69 ja llegits amb OCR de 1069 documents.

- `actes-de-ple/AP-2019-199c08` — Acta del Ple urgent del 1 de agost de 2019 · 13/18 pàg. · https://media.seu-e.cat/acteca/4317500000/2019/9260765b-fc80-4191-8f3c-65762b87d665/Acta%20Ple%20n%fam%2011%20(01-08-2019).pdf

### Matadepera (08120)

5 documents pendents · 5 pàgines · 35 ja llegits amb OCR de 366 documents.

- `planejament-rpuc/RPUC-204669` — CB.01. Catàleg de béns arquitectònics i arqueològics.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204669&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204670` — CB.02.01. Catàleg de béns arquitectònics i arqueològics. Detall.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204670&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204671` — CB.02.02. Catàleg de béns arquitectònics i arqueològics. Detall.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204671&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204672` — CB.03. Catàleg de béns arquitectònics i arqueològics.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204672&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-204673` — CM.01. Catàleg de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204673&downloadType=attachment&idioma=ca

### Aleixar (43007)

5 documents pendents · 5 pàgines · 29 ja llegits amb OCR de 286 documents.

- `planejament-rpuc/RPUC-190663` — 01.Normes subsidiàries de planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190663&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190664` — 02.Normes subsidiàries de planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190664&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190665` — 03.Normes subsidiàries de planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190665&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190666` — 04.Normes subsidiàries de planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190666&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-190667` — 05.Normes subsidiàries de planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=190667&downloadType=attachment&idioma=ca

### Garriguella (17077)

5 documents pendents · 5 pàgines · 29 ja llegits amb OCR de 342 documents.

- `planejament-rpuc/RPUC-164783` — 04.2A de Normes subsidiàries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=164783&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-164784` — 04.2B de Normes subsidiàries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=164784&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-166399` — 1_Situació Normes Subsidiaries Estat Actual.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166399&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-160185` — 12. Planol de estudio d'urbanitzacio.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160185&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-162694` — 14 grafic d'ordenances i perfil transversal.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=162694&downloadType=attachment&idioma=ca

### Olost (08149)

5 documents pendents · 5 pàgines · 19 ja llegits amb OCR de 168 documents.

- `planejament-rpuc/RPUC-223295` — E.01.Estudi de mobilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=223295&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-223296` — E.02.1.Estudi de mobilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=223296&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-223297` — E.02.2.Estudi de mobilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=223297&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-223298` — E.02.3.Estudi de mobilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=223298&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-223299` — E.02.4.Estudi de mobilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=223299&downloadType=attachment&idioma=ca

### Prades (43116)

5 documents pendents · 5 pàgines · 25 ja llegits amb OCR de 229 documents.

- `planejament-rpuc/RPUC-46282` — I.2.4-normes subsidiaries de planejament 2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=46282&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-46283` — I.2.4-normes subsidiaries de planejament 2b.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=46283&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-53512` — 5.1_Classificacio i qualifacio urbanistica de tot el terme municipal municipal_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=53512&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-53513` — Modificació puntual_Text refòs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=53513&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-55006` — 2_Informe paisatgistic_Situació actual.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=55006&downloadType=attachment&idioma=ca

### Banyeres del Penedès (43020)

3 documents pendents · 4 pàgines · 87 ja llegits amb OCR de 2684 documents.

- `pagina-sede/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--67cb24` — 01-PLANOLS SUSPENSIO LLICENCIA · cap text · https://banyeresdelpenedes.eadministracio.cat/preview-document/d6d37656-bb4c-4e7b-9031-568ed5dcac1e
- `pagina-sede/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--7c2458` — Plànol suspensió llicències SNU · cap text · https://banyeresdelpenedes.eadministracio.cat/preview-document/0114ccd8-e216-417d-9928-2c53ba0c8a83
- `planejament-rpuc/RPUC-41819` — 02. Informació. Ordenació establerta a les normes subsidiàries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=41819&downloadType=attachment&idioma=ca

### Duesaigües (43053)

1 documents pendents · 4 pàgines · 44 ja llegits amb OCR de 950 documents.

- `ordenances-reguladores/OR-2024-4bc767` — Pla local d'habitatge — Aprovació inicial (TA 0) · 126/130 pàg. · https://www.seu-e.cat/documents/4832351/17612928/PLHM/02121bd2-4637-48ff-8f8d-dda3e6169112

### Espot (25082)

4 documents pendents · 4 pàgines · 59 ja llegits amb OCR de 745 documents.

- `planejament-rpuc/RPUC-138419` — 3I.Normativa vigent.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=138419&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-138420` — 3P.Nuclis urbans.Normativa de l'ús del sòl.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=138420&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-6819` — O-Normativa de l'us del sol (Modificacio).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=6819&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-368194` — I. 2c. Transcripció normes subsidiàries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=368194&downloadType=attachment&idioma=ca

### Mont-ral (43091)

1 documents pendents · 4 pàgines · 39 ja llegits amb OCR de 967 documents.

- `actes-de-ple/AP-2021-d9d1b7` — Acta del Ple ordinària del 28 de juliol de 2021 · 69/73 pàg. · https://media.seu-e.cat/acteca/4309180001/2021/4a2a87d9-4de0-4339-9c4d-140086355344/8.%20Acta%202021.07.28%20Ordinari.pdf

### Pradell de la Teixeta (43115)

1 documents pendents · 4 pàgines · 9 ja llegits amb OCR de 357 documents.

- `actes-de-ple/AP-2025-8ea51f` — Acta del Ple ordinària del 18 de desembre de 2025 · 223/227 pàg. · https://media.seu-e.cat/acteca/4311530008/2025/707205fc-65ee-4c9f-96b5-e272e0598ed8/Acta_1_4311530008_2025_0000447-1.pdf

### Renau (43122)

4 documents pendents · 4 pàgines · 14 ja llegits amb OCR de 966 documents.

- `actes-de-ple/AP-2017-05582d` — Acta del Ple extraordinària del 4 de octubre de 2017 · 1/2 pàg. · https://media.seu-e.cat/acteca/4312270005/2017/158cfeb3-21e7-4bee-b9c2-a41adea546c9/Acta%20Ple%20extraordinari%204%20d%27octubre%202017.pdf
- `actes-de-ple/AP-2014-3e144b` — Acta del Ple extraordinària del 28 de abril de 2014 · 1/2 pàg. · https://media.seu-e.cat/acteca/4312270005/2014/0cfbdae8-5821-49b0-bed6-06d0203e6cb2/ACTES%20PLE%20EXTRAORDINARI%2028%20ABRIL%202014.pdf
- `planejament-rpuc/RPUC-149908` — 2.Normes subsidiàries vigents.Zonificació i alineacions.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149908&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-149910` — 3.Normes subsidiàries modificades.Zonificació i alineacions.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149910&downloadType=attachment&idioma=ca

### Sant Cebrià de Vallalta (08203)

4 documents pendents · 4 pàgines · 71 ja llegits amb OCR de 2003 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--588402` — Plànol refosa casc urbà · cap text · https://seu-e.cat/documents/5037633/0/Pl%C3%A0nol+refosa+casc+urb%C3%A0.pdf/a76294ec-e2cc-499f-8d48-a5259bbd317f
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--a6fbb5` — Plànol refosa Vistamar · cap text · https://seu-e.cat/documents/5037633/0/Pl%C3%A0nol+refosa+Vistamar.pdf/c859ae15-d1ef-43ed-ac22-0b44eeef6289
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--27d0e0` — Plànol refosa zona nord de Castellar d'Índies, Can Palau, i Can Domènech · cap text · https://seu-e.cat/documents/5037633/0/Pl%C3%A0nol+refosa++zona+nord+castellar+d%27indies%2C+can+palau+i+can+domenec.pdf/0023d3aa-ae59-4dd0-bb4f-d7cc14e345ee
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--5c07d5` — Plànol refosa casc urbà, zona sud Castellar d'Índies i Can Palau · cap text · https://seu-e.cat/documents/5037633/0/Pl%C3%A0nol+refosa+casc+urb%C3%A0-zona+sud+castellar+d%27indies+i+can+palau.pdf/89adda92-a1f2-4611-9b92-330daa7abece

### Sant Celoni (08202)

4 documents pendents · 4 pàgines · 352 ja llegits amb OCR de 4359 documents.

- `pagina-portal/doc--gestio-economica--pressupost--modificacio-de-pressupostos--fba26a` — Pressupost i plantilla per a l'any 2026 — Aprovació definitiva de modificació pressupostària (BOPB 0) · cap text · https://bop.diba.cat/anunci/descarrega-pdf/4006769
- `pagina-portal/doc--gestio-economica--pressupost--modificacio-de-pressupostos--89dfc1` — Pressupost i plantilla per a l'any 2026 — Aprovació definitiva de modificació pressupostària — 6/26 - Serveis a les persones (BOPB 0) · cap text · https://bop.diba.cat/anunci/descarrega-pdf/4006546
- `pressupost/PR-2026-38a69c` — Pressupost i plantilla per a l'any 2026 — Aprovació definitiva de modificació pressupostària — 6/26 - Serveis a les persones (BOPB 0) · cap text · https://bop.diba.cat/anunci/descarrega-pdf/4006546
- `pressupost/PR-2026-b028dc` — Pressupost i plantilla per a l'any 2026 — Aprovació definitiva de modificació pressupostària (BOPB 0) · cap text · https://bop.diba.cat/anunci/descarrega-pdf/4006769

### Sant Martí de Centelles (08224)

4 documents pendents · 4 pàgines · 134 ja llegits amb OCR de 1251 documents.

- `pagina-sede/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--actes-de-ple--dff1a4` — Videoacta Ple ordinari de data 4 de juliol de 2024 · cap text · https://santmartidecentelles.eadministracio.cat/preview-document/a8dffdce-717e-4a02-a834-815ef3e0ee86
- `planejament-rpuc/RPUC-115067` — Qualificacio segons normes subsidiaries de planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=115067&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-118687` — 3-1_Normes subsidiaries Planejament Piscines de l'Oller.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=118687&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-118689` — 3-3_Normes subsidiaries Planejament Les Comes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=118689&downloadType=attachment&idioma=ca

### Seva (08269)

1 documents pendents · 4 pàgines · 361 ja llegits amb OCR de 2827 documents.

- `actes-de-ple/AP-2016-0cb103` — Acta del Ple extraordinària del 29 de juliol de 2016 · 30/34 pàg. · https://media.seu-e.cat/acteca/826900000/2016/c7798a2f-0a9f-4842-a4c0-d2fd63282728/05%2029.07.2016%20OK.pdf

### Teià (08281)

4 documents pendents · 4 pàgines · 184 ja llegits amb OCR de 2537 documents.

- `pagina-web/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-fiscals--b0145f` — Logo ajteia 1 · cap text · https://teia.cat/documents/aplicacioGrafica/logo-ajteia-1.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-fiscals--486642` — Logo ajteia 2 · cap text · https://teia.cat/documents/aplicacioGrafica/logo-ajteia-2.pdf
- `planejament-rpuc/RPUC-286708` — I.13. Espais interès natural, expectativa arqueològica, precatàleg arquitectònic PGOU 1990, arbrat susceptible protecció.PDF · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=286708&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-286755` — O.05. Catàleg béns protegits, masies i cases rurals en SNU i arbres i arbredes protegits.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=286755&downloadType=attachment&idioma=ca

### Torre de Fontaubella (43151)

1 documents pendents · 4 pàgines · 80 ja llegits amb OCR de 896 documents.

- `actes-de-ple/AP-2026-a15845` — Acta del Ple ordinària del 26 de juny de 2026 · 50/54 pàg. · https://media.seu-e.cat/acteca/4315150006/2026/b3aee4d7-ba31-42d5-943a-b551ac577d77/Acta_1_4315150006_2026_0000133.pdf

### Móra d'Ebre (43093)

4 documents pendents · 4 pàgines · 21 ja llegits amb OCR de 224 documents.

- `planejament-rpuc/RPUC-262037` — 04.Revisio normes subsidiàries de planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262037&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-262038` — 05.Revisió normes subsidiàries de planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=262038&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-71445` — 2_Determinacions Urbanístiques Normes Subsidiàries Vigents.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=71445&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-71446` — 3_Determinacions Urbanístiques Modificació Puntual Normes Subsidiàries Vigents.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=71446&downloadType=attachment&idioma=ca

### Calonge i Sant Antoni (17034)

4 documents pendents · 4 pàgines · 19 ja llegits amb OCR de 437 documents.

- `planejament-rpuc/RPUC-239595` — IE.01.1_Catàleg de béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=239595&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-239596` — IE.01.2_Catàleg de béns a protegir. Nucli històric de Calonge.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=239596&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-239597` — IE.01.3_Catàleg de béns a protegir. Sant Nazari-Puigtavell, Sant Antoni.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=239597&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-239598` — IE.02_Catàleg de masies i cases rurals en sòl no urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=239598&downloadType=attachment&idioma=ca

### Avinyonet de Puigventós (17012)

4 documents pendents · 4 pàgines · 16 ja llegits amb OCR de 299 documents.

- `planejament-rpuc/RPUC-62798` — Modificació Puntual Normes Subsidàries Planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=62798&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-63765` — Text Refòs NNSS de Planejament.Nov2004.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=63765&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-63766` — Text Refòs NNSS de Planejament.Oct2003.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=63766&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-61617` — 4_Aplicació de la Normativa del Pla Parcial.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=61617&downloadType=attachment&idioma=ca

### Castellví de Rosanes (08066)

4 documents pendents · 4 pàgines · 43 ja llegits amb OCR de 429 documents.

- `planejament-rpuc/RPUC-154165` — O.13.Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154165&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-154166` — O.14.Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154166&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-158568` — 13.bis.Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158568&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-158569` — 13.Miralles.Sòl urbanitzable programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=158569&downloadType=attachment&idioma=ca

### Rajadell (08178)

4 documents pendents · 4 pàgines · 18 ja llegits amb OCR de 269 documents.

- `planejament-rpuc/RPUC-272364` — i_09a. Planejament vigent. Normes subsidiàries i planejament derivat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272364&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272365` — i_09b. Planejament vigent. Normes subsidiàries i planejament derivat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272365&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-272374` — n_03. Zonificació del sòl no urbanitzable. Catàleg del patrimoni arquitectònic i vegetal i catàleg de masies rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=272374&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-112917` — 7_Estudi d'Inundabilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=112917&downloadType=attachment&idioma=ca

### Santa Coloma de Queralt (43139)

4 documents pendents · 4 pàgines · 46 ja llegits amb OCR de 296 documents.

- `planejament-rpuc/RPUC-141047` — I.2-Normativa vigent PP SAU13SCL.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=141047&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-141049` — O.3-Normativa proposada PP SAU13 SCL.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=141049&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-141050` — O.3-Normativa proposada SAU 13PP.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=141050&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-189244` — 01.Normes subsidiàries de planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=189244&downloadType=attachment&idioma=ca

### Santa Pau (17184)

4 documents pendents · 4 pàgines · 24 ja llegits amb OCR de 294 documents.

- `pagina-portal/doc--contractes-convenis-i-subvencions--convenis-i-subvencions--subvencions-atorgades--d0f683` — document · cap text · https://seu-e.cat/documents/1715274/16507715/03ddgi2030.pdf/6b68a586-d1e0-46f3-95dd-92f92abae898
- `planejament-rpuc/RPUC-179495` — 07.Estudi hidràulic.Planta i perfils longitudinals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=179495&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-179496` — 08.Estudi hidràulic 100.Seccions transversals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=179496&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-179497` — 09.Estudi hidràulic 500.Seccions transversals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=179497&downloadType=attachment&idioma=ca

### Vimbodí i Poblet (43176)

4 documents pendents · 4 pàgines · 11 ja llegits amb OCR de 173 documents.

- `planejament-rpuc/RPUC-212338` — M-01. Estudi de la mobilitat generada. Xarxa viària.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=212338&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-212339` — M-02. Estudi de la mobilitat generada. Itineraris per a vehicles i transport col·lectiu.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=212339&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-212340` — M-03. Estudi de la mobilitat generada. Itineraris per a bicicleta i vianants.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=212340&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-212341` — M-04. Estudi de la mobilitat generada. Itineraris per a bicicleta i vianants.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=212341&downloadType=attachment&idioma=ca

### Xerta (43052)

4 documents pendents · 4 pàgines · 39 ja llegits amb OCR de 532 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--64775e` — /documents/31346/12973368/Situaci%C3%B3+%C3%A0mbit+topogr%C3%A0fic/4e72168c-eca4-4e9f-ad55-6571a7ea15bf · cap text · https://seu-e.cat/documents/31346/12973368/Situaci%C3%B3+%C3%A0mbit+topogr%C3%A0fic/4e72168c-eca4-4e9f-ad55-6571a7ea15bf
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--e143ec` — /documents/31346/12973368/O_02_Suspensi%C3%B3+de+llic%C3%A8ncies/1f1181d4-bfde-41c4-802d-9a51f7ea86e0 · cap text · https://seu-e.cat/documents/31346/12973368/O_02_Suspensi%C3%B3+de+llic%C3%A8ncies/1f1181d4-bfde-41c4-802d-9a51f7ea86e0
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--68da34` — /documents/31346/12974267/I-02_SIGNAT.pdf/ed5bdd3e-a43c-437d-9c82-c540d41bb663 · cap text · https://seu-e.cat/documents/31346/12974267/I-02_SIGNAT.pdf/ed5bdd3e-a43c-437d-9c82-c540d41bb663
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--375a13` — /documents/31346/12974267/O-02_SIGNAT.pdf/f1c902d9-d738-4fe9-b6ec-833cfb9930a6 · cap text · https://seu-e.cat/documents/31346/12974267/O-02_SIGNAT.pdf/f1c902d9-d738-4fe9-b6ec-833cfb9930a6

### Centelles (08067)

1 documents pendents · 3 pàgines · 543 ja llegits amb OCR de 2860 documents.

- `ordenances-reguladores/OR-2011-43c57f` — Pla d'acció per a l'energia sostenible (PAES) · 32/35 pàg. · https://www.seu-e.cat/documents/2691568/7286647/Pla+acci%C3%B3+energia+sostenible/0dc950ac-331c-4111-ab7a-f30d784e9231

### Golmés (25099)

3 documents pendents · 3 pàgines · 71 ja llegits amb OCR de 1906 documents.

- `planejament-rpuc/RPUC-145193` — I.10.F1.Documentació fotogràfica catàleg de béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=145193&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-145194` — I.10.F2.Documentació fotogràfica catàleg de béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=145194&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-3077` — 1_Normes Subsidiares 1988.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=3077&downloadType=attachment&idioma=ca

### Guimerà (25109)

3 documents pendents · 3 pàgines · 25 ja llegits amb OCR de 1054 documents.

- `actes-de-ple/AP-2019-db03a2` — Acta del Ple extraordinària del 12 de juny de 2019 · 1/2 pàg. · https://media.seu-e.cat/acteca/2510950006/2019/5f562642-a499-4073-945c-ed5a5288715a/acta%20ple%20extraordinari%20tancament%20legislatura.pdf
- `actes-de-ple/AP-2018-a62385` — Acta del Ple ordinària del 25 de juliol de 2018 · 1/2 pàg. · https://media.seu-e.cat/acteca/2510950006/2018/d26d2dd8-592f-4231-a2b2-7be9f58c1d96/25%20juliol%20018.pdf
- `actes-de-ple/AP-2016-003632` — Acta del Ple extraordinària del 27 de desembre de 2016 · 1/2 pàg. · https://media.seu-e.cat/acteca/2510950006/2016/5259e08e-fa60-4764-9353-03c38b1c4c3d/extraordinari%20desembre.pdf

### Gurb (08100)

3 documents pendents · 3 pàgines · 257 ja llegits amb OCR de 2274 documents.

- `convocatories-personal/CP-2025-c70a0f` — 1 plaça d'Arquitecte municipal · cap text · https://bop.diba.cat/anunci/descarrega-pdf/3759189
- `pagina-portal/doc--informacio-institucional-i-organitzativa--empleats-publics--convocatories-de-personal--c4e821` — 1 plaça d'Arquitecte municipal — Resolució de la convocatòria (BOPB 0) · cap text · https://bop.diba.cat/anunci/descarrega-pdf/3759189
- `resultats-personal/RP-2025-c70a0f` — 1 plaça d'Arquitecte municipal · cap text · https://bop.diba.cat/anunci/descarrega-pdf/3759189

### Ivorra (25114)

1 documents pendents · 3 pàgines · 55 ja llegits amb OCR de 402 documents.

- `actes-de-ple/AP-2017-1b3dc7` — Acta del Ple extraordinària del 1 de desembre de 2017 · 4/7 pàg. · https://media.seu-e.cat/acteca/2511420002/2017/8d11ed80-fa42-4a2b-9332-856066a3aac2/ACTA%20P.E%201.12.17.pdf

### Olesa de Bonesvalls (08146)

3 documents pendents · 3 pàgines · 220 ja llegits amb OCR de 1629 documents.

- `pagina-sede/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--429171` — Calendari fiscal 2016 · cap text · https://olesadebonesvalls.eadministracio.cat/preview-document/707f5fb4-f7a5-496d-aabf-124fb037cdf6
- `pagina-sede/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--460c58` — Calendari fiscal 2017 · cap text · https://olesadebonesvalls.eadministracio.cat/preview-document/9824cebe-77e3-45aa-91d1-5b221f89fd35
- `pagina-sede/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--a95d62` — P08_FRANGESPERIMETRALS_ZonaD_A2_5000_AJOLESAB2019 · cap text · https://olesadebonesvalls.eadministracio.cat/preview-document/90baed69-019c-4555-8220-5e35baef9c26

### Riner (25186)

3 documents pendents · 3 pàgines · 45 ja llegits amb OCR de 1135 documents.

- `planejament-rpuc/RPUC-209688` — O.04.A.Catàleg de patrimoni.Emplaçament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=209688&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-209689` — O.04.B.Catàleg de patrimoni.Emplaçament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=209689&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-209690` — O.04.C.Catàleg de patrimoni.Emplaçament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=209690&downloadType=attachment&idioma=ca

### Sant Gregori (17163)

3 documents pendents · 3 pàgines · 30 ja llegits amb OCR de 1397 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--b35fb5` — 09-JGL 06-05-2024 ACTA · cap text · https://www.seu-e.cat/documents/1430575/17581709/09-JGL+06-05-2024+ACTA+anonimitzada.pdf/b8cbf0de-0616-4c8a-ba48-3df0cf3e089e
- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--acords-de-junta-de-govern--88fecd` — 16-JGL 07-08-2023 ACTA · cap text · https://www.seu-e.cat/documents/1430575/17369763/16-JGL+07-08-2023+ACTA+anonimitzada.pdf/81aa1804-3f1b-4ca0-b52f-5278c0ab473d
- `pagina-portal/doc--serveis-i-tramits--tramits--gestio-tributaria--a2d978` — calendari · cap text · https://seu-e.cat/documents/1430575/4039575/Calendari+fiscal+2016.pdf/3a755dfa-6153-4ac3-ac1b-328c17b0c1e2

### Sant Llorenç de la Muga (17171)

3 documents pendents · 3 pàgines · 54 ja llegits amb OCR de 1754 documents.

- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--f550ce` — 3. Cadastre (PDF) · cap text · https://docs.hoobaweb.com/2258/i3-cadastre-1752145.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--59f210` — 01e Estructura bàsica i territorial (PDF) · cap text · https://docs.hoobaweb.com/2258/01e-estructura-basica-i-terrtorial-1789542.pdf
- `planejament-rpuc/RPUC-149645` — 02.Planejament superior normes subsidiaries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149645&downloadType=attachment&idioma=ca

### Sant Quintí de Mediona (08236)

1 documents pendents · 3 pàgines · 144 ja llegits amb OCR de 1849 documents.

- `ordenances-reguladores/OR-2025-742ac5` — Pla director d'abastament d'aigua potable — Aprovació definitiva (TA 0) · 80/83 pàg. · https://www.santquintimediona.cat/media/repository/documents_oficials/normativa_general/Pla_Director_d_Abastament_d_aigua_potable_del_municipi_de_Sant_Quint_de_Mediona.pdf

### Santa Cecília de Voltregà (08243)

3 documents pendents · 3 pàgines · 148 ja llegits amb OCR de 1118 documents.

- `planejament-rpuc/RPUC-311563` — 06 A. Catàleg de masies i cases rurals. Inventari de construccions al SNU.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=311563&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-311564` — 06 B. Catàleg de masies i cases rurals. Inventari de construccions al SNU.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=311564&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-311565` — 07. Catàleg de Béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=311565&downloadType=attachment&idioma=ca

### Sarroca de Bellera (25201)

1 documents pendents · 3 pàgines · 61 ja llegits amb OCR de 602 documents.

- `actes-de-ple/AP-2015-d93a6d` — Acta del Ple ordinària del 30 de setembre de 2015 · 15/18 pàg. · https://media.seu-e.cat/acteca/2520170005/2015/b0f1f3ed-cfab-4395-a9ea-acc29f601d3d/30%20de%20setembre%20de%202015.pdf

### Susqueda (17194)

1 documents pendents · 3 pàgines · 55 ja llegits amb OCR de 1370 documents.

- `ordenances-reguladores/OR-2026-50b2d2` — Pla de prevenció d'incendis forestals · 82/85 pàg. · https://seu-e.cat/documents/5594529/17467256/Pla+de+Prevenci%C3%B3+d%E2%80%99Incendis+Forestals/4ea433cf-4897-457c-9b58-2a012841c3d4

### Vilajuïga (17223)

1 documents pendents · 3 pàgines · 83 ja llegits amb OCR de 1421 documents.

- `convenis-col-laboracio/CVL-2022-53ad8b` — Conveni de col·laboració entre l'Ajuntament de Vilajuïga i Aigües Minerals de Vilajuïga, SA. · 3/6 pàg. · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_0921/2022_11_0921_0.pdf

### Alpicat (25023)

3 documents pendents · 3 pàgines · 19 ja llegits amb OCR de 229 documents.

- `planejament-rpuc/RPUC-228619` — I.05. Normativa anterior. Normes Subsidiàries de 1999.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=228619&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-8400` — I2_Ordenació i Topografia segnos Normes, Topogràfic Real, Superposició Plànol de Ordenació segons Normes i Topogràfic Real .pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=8400&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-8406` — P4_Àmbits de Estudis de Detall.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=8406&downloadType=attachment&idioma=ca

### Arboç (43016)

3 documents pendents · 3 pàgines · 19 ja llegits amb OCR de 220 documents.

- `planejament-rpuc/RPUC-273914` — O.07.1.Agenda. Pla d'etapes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273914&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-273915` — O.07.2.Agenda. Pla d'etapes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=273915&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-202505` — O.07.3.Agenda. Pla d'etapes.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=202505&downloadType=attachment&idioma=ca

### Cervelló (08068)

3 documents pendents · 3 pàgines · 47 ja llegits amb OCR de 341 documents.

- `planejament-rpuc/RPUC-173283` — 2.Localització Precatàleg Històric-Artistic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=173283&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-103995` — P6 Estudi comparatiu vialitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=103995&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-104407` — I2.1.7 estudis del sistema viaria i proposta de parcel·lari segons proposta.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=104407&downloadType=attachment&idioma=ca

### Pobla de Montornès (43111)

3 documents pendents · 3 pàgines · 48 ja llegits amb OCR de 571 documents.

- `planejament-rpuc/RPUC-45239` — 3..Estado Actual. Clasificacion del suelo y ambito de actuacion (Text refos).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=45239&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-54231` — 1.Situació i Emplaçament (Text Refos).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54231&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-53003` — O-05_zonificació sobre topogràfic(Text refos).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=53003&downloadType=attachment&idioma=ca

### Sils (17193)

3 documents pendents · 3 pàgines · 21 ja llegits amb OCR de 283 documents.

- `planejament-rpuc/RPUC-234028` — 09.A.Normes subsidiàries zonificació sòl urbà.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=234028&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-234029` — 09.B.Normes subsidiàries zonificació sòl urbà.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=234029&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-199072` — 02.Normativa urbanística.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=199072&downloadType=attachment&idioma=ca

### Castellet i la Gornal (08058)

3 documents pendents · 3 pàgines · 43 ja llegits amb OCR de 349 documents.

- `planejament-rpuc/RPUC-175993` — 04.1.Sistema d'espais lliures.Equipaments i zones protegides.Catàleg de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175993&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175994` — 04.2.Sistema d'espais lliures.Equipaments i zones protegides.Catàleg de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175994&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-175996` — 04.2.Sistema d'espais lliures.Equipaments i zones protegides.Catàleg de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=175996&downloadType=attachment&idioma=ca

### Cellera de Ter (17189)

3 documents pendents · 3 pàgines · 28 ja llegits amb OCR de 564 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--empleats-publics--retribucions-indemnitzacions-i-dietes-dels-empleats-publics--35ebe2` — Retribucions per l'any 2023 · cap text · https://seu-e.cat/documents/2923246/11385771/Retribucions+2023.pdf/6957b7c2-3b59-4b51-8fdd-664aa65ea7c1
- `planejament-rpuc/RPUC-26732` — 2.2 modificacio puntual normes subsidiaries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=26732&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-26733` — 2.3 modificacio puntual normes subsidiaries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=26733&downloadType=attachment&idioma=ca

### Llambilles (17090)

3 documents pendents · 3 pàgines · 15 ja llegits amb OCR de 332 documents.

- `planejament-rpuc/RPUC-32405` — I-6 Proposta d'incorporacio d'edificacions existents a la cartografia normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=32405&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-127017` — 2_Plànol Normes Subsidiàries Actuals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=127017&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-127018` — 3_plànol modificació puntual normes subsidiaries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=127018&downloadType=attachment&idioma=ca

### Vilaverd (43172)

3 documents pendents · 3 pàgines · 27 ja llegits amb OCR de 222 documents.

- `planejament-rpuc/RPUC-212602` — 01.Estudi mobilitat. Avaluació de la mobilitat generada. Sectors.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=212602&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-212603` — 02.Estudi mobilitat. Xarxa viària.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=212603&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-212604` — 03.Estudi mobilitat. Transport públic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=212604&downloadType=attachment&idioma=ca

### Ràpita (43136)

3 documents pendents · 3 pàgines · 16 ja llegits amb OCR de 338 documents.

- `planejament-rpuc/RPUC-68721` — Modificació normativa planol general.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=68721&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-68722` — Normativa actual pla general.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=68722&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-256731` — O.04.Catàleg béns protegits. Catàleg masies i cases rurals. Catàleg arbres i arbredes protegides.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=256731&downloadType=attachment&idioma=ca

### Aldea (43904)

2 documents pendents · 2 pàgines · 80 ja llegits amb OCR de 2015 documents.

- `pagina-portal/doc--serveis-i-tramits--serveis--atencio-ciutadana--216cc0` — Horari del servei d'aigües SOREA · cap text · https://www.seu-e.cat/documents/28831/11205545/HORARI+DE+SOREA.pdf/677f5bb5-593f-4a58-ae5d-fb0b2716c057
- `planejament-rpuc/RPUC-68518` — Normes Subsidiàries - 3.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=68518&downloadType=attachment&idioma=ca

### Bordils (17025)

2 documents pendents · 2 pàgines · 22 ja llegits amb OCR de 1553 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--f6ae28` — Plànol P1 · cap text · https://seu-e.cat/documents/3221084/10585186/P1+S%C3%92L+NO+URBANITZABLE.pdf/c14db370-1055-415e-8d9c-ff505208e7f1
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--46b5d9` — Plànol P2 · cap text · https://seu-e.cat/documents/3221084/10585186/P2+USOS+FORESTALS+A0+2014.pdf/64de3542-d151-44e8-89f7-8cbf7f37a4cb

### Cogul (25076)

2 documents pendents · 2 pàgines · 17 ja llegits amb OCR de 1195 documents.

- `planejament-rpuc/RPUC-248038` — I.5. Elements de paisatge i valors. Catàleg de paisatge de terres de Lleida.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=248038&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-248052` — O.3. Catàleg de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=248052&downloadType=attachment&idioma=ca

### Horta de Sant Joan (43071)

2 documents pendents · 2 pàgines · 131 ja llegits amb OCR de 1463 documents.

- `pagina-sede/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--316af1` — DECRET 2020-0007 (anul·lat) · cap text · https://hortadesantjoan.eadministracio.cat/preview-document/b098c4f9-bbd8-4496-aeef-c5e04bec9595
- `pagina-sede/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--d5d3c6` — DECRET 2020-0008 (anul·lat) · cap text · https://hortadesantjoan.eadministracio.cat/preview-document/de631868-6cdf-4ae0-b171-b0ba0a24e08f

### Margalef (43075)

2 documents pendents · 2 pàgines · 76 ja llegits amb OCR de 859 documents.

- `planejament-rpuc/RPUC-269379` — I.09 Catàleg de paisatge.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269379&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-269380` — I.10 Catàleg de béns.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=269380&downloadType=attachment&idioma=ca

### Monistrol de Montserrat (08127)

2 documents pendents · 2 pàgines · 213 ja llegits amb OCR de 2166 documents.

- `planejament-rpuc/RPUC-115846` — I.6_Estudi Visual Muntanya Montserrat Segons Avanç Pla Especial.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=115846&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-82274` — 1 Situacio dins el planejament de les normes subsidiaries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=82274&downloadType=attachment&idioma=ca

### Montgai (25138)

2 documents pendents · 2 pàgines · 22 ja llegits amb OCR de 633 documents.

- `planejament-rpuc/RPUC-201705` — O.06.Catàleg de béns protegits.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=201705&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-201706` — O.07.Agenda d'actuacions.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=201706&downloadType=attachment&idioma=ca

### Òrrius (08153)

1 documents pendents · 2 pàgines · 144 ja llegits amb OCR de 1144 documents.

- `pagina-sede/doc--informacio-institucional-i-organitzativa--informacio-institucional--competencies-i-funcions--4afa84` — Declaració de béns Jordi Albets · cap text · https://orrius.eadministracio.cat/preview-document/37d56cf7-9150-4467-94da-e323e158871b

### Pratdip (43118)

2 documents pendents · 2 pàgines · 42 ja llegits amb OCR de 770 documents.

- `planejament-rpuc/RPUC-203180` — Plànol de catàleg. Emplaçament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=203180&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-143099` — B-18-Criteris de sostenibilitat i encaix paisatgístic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=143099&downloadType=attachment&idioma=ca

### Sant Agustí de Lluçanès (08195)

2 documents pendents · 2 pàgines · 211 ja llegits amb OCR de 1183 documents.

- `actes-de-ple/AP-2015-6ebb0c` — Acta del Ple extraordinària del 2 de setembre de 2015 · 1/2 pàg. · https://media.seu-e.cat/acteca/819570005/2015/2bd4b154-88e4-44b4-aa01-5f06041d858f/09_2015.pdf
- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--dd5ad8` — Rètol PUOSC · cap text · https://www.santagustidellucanes.cat/media/repository/Obres_i_urbanisme/Documents/MILLORA_ACCES_RODAT_I_CONNECTIVITAT/Foto_Retol_PUOSC_2.pdf

### Vic (08298)

2 documents pendents · 2 pàgines · 1080 ja llegits amb OCR de 7648 documents.

- `convenis-col-laboracio/CVL-2020-bd6ab6` — Acord de col·laboració entre l'Escola Vedruna Escorial i l'Ajuntament de Vic per a la formació pràctica d'un/a estudiant de formació professional en centres de treball (núm. de registre: 2020120240). · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2020/2020_11_1068/2020_11_1068_0.pdf
- `pagina-portal/doc--contractes-convenis-i-subvencions--convenis-i-subvencions--convenis-de-col-laboracio--fe7d05` — enllaç · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2020/2020_11_1068/2020_11_1068_0.pdf

### Vila-sacra (17230)

2 documents pendents · 2 pàgines · 26 ja llegits amb OCR de 786 documents.

- `actes-de-ple/AP-2017-4afabd` — Acta del Ple extraordinària del 22 de novembre de 2017 · 1/2 pàg. · https://media.seu-e.cat/acteca/1723050006/2017/4beb0d70-abf5-4055-a043-dadad5391148/ple%209.2017%20extraordinari%2022%20novembre.pdf
- `actes-de-ple/AP-2015-3b73b7` — Acta del Ple extraordinària del 29 de abril de 2015 · 1/2 pàg. · https://media.seu-e.cat/acteca/1723050006/2015/c5ffa9a7-f1a8-456e-b148-ac75dee6e8f0/2.2015%20abril.pdf

### Vilaller (25245)

1 documents pendents · 2 pàgines · 28 ja llegits amb OCR de 491 documents.

- `actes-de-ple/AP-2010-5d23d4` — Acta del Ple urgent del 3 de novembre de 2010 · 2/4 pàg. · https://media.seu-e.cat/acteca/2524580001/2010/e1baa22c-c386-4493-92c2-2606c6f31e94/3.-%203%20novembre%202010.pdf

### Vilamalla (17226)

2 documents pendents · 2 pàgines · 57 ja llegits amb OCR de 1612 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--cb1542` — Plànol d'ordenació 8.1 Ordenació de sòl Urbà i urbanitzable · cap text · https://www.seu-e.cat/documents/1266780/7859562/car_8_1_modif.pdf/9d01fc09-f8b9-4a96-b00a-0f7e76c478da
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--638502` — Plànol d'ordenació 8.10 Ordenació de sòl Urbà i urbanitzable · cap text · https://www.seu-e.cat/documents/1266780/7859562/car_8_10_modif.pdf/94ecdfac-5d7d-4ccb-9fcc-47ef67791028

### Arbúcies (17009)

2 documents pendents · 2 pàgines · 26 ja llegits amb OCR de 276 documents.

- `planejament-rpuc/RPUC-25417` — 7-A Sol urbanitzable programat i no programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=25417&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-254607` — 7b_Sòl_urbanitzable_programat_i_ no_programat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=254607&downloadType=attachment&idioma=ca

### Martorelles (08115)

2 documents pendents · 2 pàgines · 49 ja llegits amb OCR de 312 documents.

- `pagina-web/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--0e13fc` — Plànol relacionat amb l'anunci · cap text · https://www.martorelles.cat/media/repository/documents_oficials/PLaNOL_SUSPENSIo_LLICeNCIES_C_BARCELONA.pdf
- `planejament-rpuc/RPUC-136120` — O.06.Programa actuació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=136120&downloadType=attachment&idioma=ca

### Montmeló (08135)

2 documents pendents · 2 pàgines · 42 ja llegits amb OCR de 365 documents.

- `planejament-rpuc/RPUC-231719` — O.10.1. Catàleg de béns arquitectònics i arqueològics.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=231719&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-231720` — O.10.2. Catàleg d'àrees i elements naturals de valor ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=231720&downloadType=attachment&idioma=ca

### Riudoms (43129)

2 documents pendents · 2 pàgines · 25 ja llegits amb OCR de 183 documents.

- `planejament-rpuc/RPUC-215865` — O.04.Ordenances i alineacions al sòl urbà.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=215865&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-50390` — O4- NORMATIU VIGENT. ORDENANCES I ALINEACIONS.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=50390&downloadType=attachment&idioma=ca

### Sallent (08191)

2 documents pendents · 2 pàgines · 19 ja llegits amb OCR de 536 documents.

- `planejament-rpuc/RPUC-209302` — O.08a.Estudi d'inundabilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=209302&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-209303` — O.08b.Estudi d'inundabilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=209303&downloadType=attachment&idioma=ca

### Tossa de Mar (17202)

2 documents pendents · 2 pàgines · 27 ja llegits amb OCR de 485 documents.

- `planejament-rpuc/RPUC-271727` — 2.07.00_Front marítim. Estudi façana.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=271727&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-225112` — O.4.2.Front marítim.Estudi façana front marítim.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=225112&downloadType=attachment&idioma=ca

### Vidreres (17213)

2 documents pendents · 2 pàgines · 15 ja llegits amb OCR de 251 documents.

- `planejament-rpuc/RPUC-56018` — A7 PROGRAMA D'ACTUACIÓ.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=56018&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-56025` — P6 ESTUDI RIERES.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=56025&downloadType=attachment&idioma=ca

### Aiguamúrcia (43001)

2 documents pendents · 2 pàgines · 22 ja llegits amb OCR de 293 documents.

- `planejament-rpuc/RPUC-204006` — 42.Proteccions arqueològiques, béns protegits i catàlegs de masos.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=204006&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-237547` — I.5. Estudi pendents.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=237547&downloadType=attachment&idioma=ca

### Colera (17054)

2 documents pendents · 2 pàgines · 19 ja llegits amb OCR de 318 documents.

- `planejament-rpuc/RPUC-17046` — N 04 zones sol urba selectors sol urbanitzable programata 4.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=17046&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-17047` — N 05 zones sol urba selectors sol urbanitzable programata 5.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=17047&downloadType=attachment&idioma=ca

### Gualta (17081)

2 documents pendents · 2 pàgines · 22 ja llegits amb OCR de 235 documents.

- `planejament-rpuc/RPUC-19531` — 1_Informació urbanística-Modifiació Normes subsidiàries-Zonificació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=19531&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-31661` — 1. Cadastre normes subsidiaries situacio.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=31661&downloadType=attachment&idioma=ca

### Olvan (08144)

2 documents pendents · 2 pàgines · 26 ja llegits amb OCR de 315 documents.

- `planejament-rpuc/RPUC-149545` — 6.A.Sòl Urbà_Nucli Olvan. Plànol d'Ordenació_Àrees de Referències de les Ordenances. Alineacions..pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149545&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-149546` — 6.B.Sòl Urbà_Nucli Rosal. Plànol d'Ordenació_Àrees de Referències de les Ordenances. Alineacions..pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=149546&downloadType=attachment&idioma=ca

### Oristà (08151)

2 documents pendents · 2 pàgines · 23 ja llegits amb OCR de 142 documents.

- `planejament-rpuc/RPUC-221565` — O.03.0.Catàleg de masies i cases rurals.Inventari edificacions SNU.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221565&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-221570` — O.04.0.Catàleg - Inventari béns interés arquitectònic, natural i cultural a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=221570&downloadType=attachment&idioma=ca

### Pobla de Segur (25171)

1 documents pendents · 2 pàgines · 25 ja llegits amb OCR de 283 documents.

- `pagina-web/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-fiscals--1bef69` — Medida 02_Plaques fotovoltaiques coberta 2 · cap text · https://www.lapobladesegur.cat/wp-content/uploads/2025/05/Medida-02_Plaques-fotovoltaiques-coberta-2.pdf

### Riba (43124)

2 documents pendents · 2 pàgines · 14 ja llegits amb OCR de 147 documents.

- `planejament-rpuc/RPUC-140859` — 6. Zonificació del sòl no urbanitzable.Catàleg de masos,cases rurals i àrees arqueològiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=140859&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-140860` — 7.Catàleg de bens protegits.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=140860&downloadType=attachment&idioma=ca

### Sant Julià del Llor i Bonmatí (17903)

2 documents pendents · 2 pàgines · 29 ja llegits amb OCR de 536 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--tauler-d-edictes-i-anuncis--d5a043` — PROVA · cap text · https://seu-e.cat/documents/932205/4591086/PROVA.pdf/ae8c320d-9c22-4ac6-bdd0-12abc382d12d
- `planejament-rpuc/RPUC-64784` — 4_aplicació normativa permetre edificació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=64784&downloadType=attachment&idioma=ca

### Sant Mateu de Bages (08229)

2 documents pendents · 2 pàgines · 25 ja llegits amb OCR de 425 documents.

- `planejament-rpuc/RPUC-107490` — 1- Normativa Actual De Navàs.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=107490&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-107491` — 3-Adequació Directa De La Normativa A Sant Mateu.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=107491&downloadType=attachment&idioma=ca

### Vall-llobrega (17209)

2 documents pendents · 2 pàgines · 80 ja llegits amb OCR de 472 documents.

- `planejament-rpuc/RPUC-243223` — I-B Classificació del sòl segons normes subsidiàries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=243223&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-31745` — 1. Normativa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=31745&downloadType=attachment&idioma=ca

### Valls de Valira (25239)

2 documents pendents · 2 pàgines · 13 ja llegits amb OCR de 219 documents.

- `planejament-rpuc/RPUC-13528` — 2-5_Planta Emplaçament, Estudi de Cessions.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13528&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-13532` — 3-5_Planta Emplaçament, Estudi Paisagistic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=13532&downloadType=attachment&idioma=ca

### Vilagrassa (25244)

2 documents pendents · 2 pàgines · 16 ja llegits amb OCR de 149 documents.

- `planejament-rpuc/RPUC-211268` — 6.a.Catàleg de patrimoni i inventari d'edificacions fora del SU.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=211268&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-211269` — 6.b.Catàleg de patrimoni i inventari d'edificacions fora del SU.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=211269&downloadType=attachment&idioma=ca

### Esplugues de Llobregat (08077)

2 documents pendents · 2 pàgines · 43 ja llegits amb OCR de 725 documents.

- `planejament-rpuc/RPUC-160551` — 07.Subàmbit territorial sud.Estudi de zones verdes.Annex.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160551&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-160561` — 12.Subàmbit territorial sud.Estudis volumètrics i d'ocupació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=160561&downloadType=attachment&idioma=ca

### Olot (17114)

2 documents pendents · 2 pàgines · 24 ja llegits amb OCR de 267 documents.

- `planejament-rpuc/RPUC-333397` — I.7. Sòls de valor agrícola. Estudis realitzats.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=333397&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-333398` — I.8. Sòls de valor forestal. Estudis realitzats.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=333398&downloadType=attachment&idioma=ca

### Salou (43905)

2 documents pendents · 2 pàgines · 20 ja llegits amb OCR de 432 documents.

- `planejament-rpuc/RPUC-50824` — 7. Catàleg de béns protegits.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=50824&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-55322` — P9. Estudi informatiu de la connexió ferroviària_corredor mediterrani - LAV Madrid-Barcelona_Frontera francesa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=55322&downloadType=attachment&idioma=ca

### Santa Perpètua de Mogoda (08260)

2 documents pendents · 2 pàgines · 42 ja llegits amb OCR de 281 documents.

- `planejament-rpuc/RPUC-162253` — Estudi econòmic i financer. Accions (part dreta).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=162253&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-162254` — Estudi econòmic i financer. Accions (part esquerra).pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=162254&downloadType=attachment&idioma=ca

### Tàrrega (25217)

2 documents pendents · 2 pàgines · 16 ja llegits amb OCR de 168 documents.

- `planejament-rpuc/RPUC-14965` — O-2-b_Catàleg Béns Protegits Catàleg de Masies en Sòl No Urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=14965&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-14974` — O-4-a_Tàrrega Agenda Actuació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=14974&downloadType=attachment&idioma=ca

### Vilassar de Mar (08219)

2 documents pendents · 2 pàgines · 39 ja llegits amb OCR de 292 documents.

- `planejament-rpuc/RPUC-79207` — O-D2_Ordenances 2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=79207&downloadType=attachment&idioma=ca
- `planejament-rpuc/RPUC-79210` — O-D3_Ordenances_2.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=79210&downloadType=attachment&idioma=ca

### Albatàrrec (25007)

1 documents pendents · 1 pàgines · 96 ja llegits amb OCR de 1608 documents.

- `actes-de-ple/AP-2023-6d25b4` — Acta del Ple extraordinària del 12 de juny de 2023 · 1/2 pàg. · https://media.seu-e.cat/acteca/2500770005/2023/2038b864-df7e-4568-a001-1b01ee191f0c/ACTA%2012%20DE%20JUNY%20DE%202023.pdf

### Alfara de Carles (43008)

1 documents pendents · 1 pàgines · 66 ja llegits amb OCR de 1422 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organigrama-de-l-ens--b92208` — Organigrama 2023-2027 · cap text · https://seu-e.cat/documents/1222386/11337301/Organigrama+2023-2027/5a995f47-7bb5-45d3-b543-45aa13bcda36

### Alins (25017)

1 documents pendents · 1 pàgines · 32 ja llegits amb OCR de 413 documents.

- `planejament-rpuc/RPUC-210703` — O.7. Programa d'actuacions.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=210703&downloadType=attachment&idioma=ca

### Amer (17007)

1 documents pendents · 1 pàgines · 40 ja llegits amb OCR de 1261 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organigrama-de-l-ens--3cec3b` — ENLLAÇ · cap text · https://seu-e.cat/documents/3199131/11837786/ORGANIGRAMA.pdf/d452c816-89d7-462c-8985-4ef7c523d40f

### Arenys de Munt (08007)

1 documents pendents · 1 pàgines · 289 ja llegits amb OCR de 2419 documents.

- `ordenances-reguladores/OR-1999-007d66` — Ordenança municipal d'intervenció integral de l'Administració ambiental reguladora de l'obertura d'establiments i control d'activitats classificades — Aprovació inicial (BOPB 227) · cap text · https://dibaaps.diba.cat/vnis/temp/CIDO_bopb_1999_09_19990922_BOPB_19990922_018_018.pdf

### Artesa de Lleida (25033)

1 documents pendents · 1 pàgines · 30 ja llegits amb OCR de 1599 documents.

- `planejament-rpuc/RPUC-5590` — Modificacions Puntuals i Revisió de Normes Subsidiaries de Planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=5590&downloadType=attachment&idioma=ca

### Begur (17013)

1 documents pendents · 1 pàgines · 62 ja llegits amb OCR de 2080 documents.

- `pagina-sede/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--808dd9` — A-6-2_Secció · cap text · https://begur.eadministracio.cat/preview-document/c340ee7c-449e-43ea-870f-1c39d8d9168b

### Bellpuig (25050)

1 documents pendents · 1 pàgines · 25 ja llegits amb OCR de 738 documents.

- `planejament-rpuc/RPUC-232607` — I.04.Catàleg del paisatge de les terres de Lleida.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232607&downloadType=attachment&idioma=ca

### Cabrera de Mar (08029)

1 documents pendents · 1 pàgines · 224 ja llegits amb OCR de 1451 documents.

- `pressupost/PR-2023-17782b` — Pressupost i plantilla per a l'any 2023 — Aprovació definitiva de modificació pressupostària — 10/23 (BOPB 0) · cap text · https://bop.diba.cat/anunci/descarrega-pdf/3453117

### Cànoves i Samalús (08042)

1 documents pendents · 1 pàgines · 170 ja llegits amb OCR de 1613 documents.

- `planejament-rpuc/RPUC-214816` — N.06.Agenda i Avaluació econòmica.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=214816&downloadType=attachment&idioma=ca

### Corbins (25078)

1 documents pendents · 1 pàgines · 24 ja llegits amb OCR de 1661 documents.

- `planejament-rpuc/RPUC-12082` — 2_Determinacions del Planejament Vigent - Normes Subsidiàries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=12082&downloadType=attachment&idioma=ca

### Esquirol (08254)

1 documents pendents · 1 pàgines · 116 ja llegits amb OCR de 948 documents.

- `planejament-rpuc/RPUC-177828` — 02.3.Catàleg de masies i cases rurals.Catàleg de béns d'interès arquitectònic,natural i cultural a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=177828&downloadType=attachment&idioma=ca

### Falset (43055)

1 documents pendents · 1 pàgines · 111 ja llegits amb OCR de 1757 documents.

- `pagina-sede/doc--informacio-institucional-i-organitzativa--informacio-institucional--competencies-i-funcions--012bd6` — Incompatibilitats dels empleats públics · cap text · https://falset.eadministracio.cat/preview-document/f02abf97-1760-42a0-bc26-62bed6b5aa12

### Febró (43057)

1 documents pendents · 1 pàgines · 9 ja llegits amb OCR de 517 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organigrama-de-l-ens--0c2677` — Organigrama_Ajuntament_de_La_Febro · cap text · https://seu-e.cat/documents/3835531/3907111/Organigrama_Ajuntament_de_La_Febro.pdf/0cbfd49a-6578-47b0-bcac-cefa17b6e018

### Ginestar (43067)

1 documents pendents · 1 pàgines · 100 ja llegits amb OCR de 1014 documents.

- `pagina-sede/doc--gestio-economica--pressupost--pressupost--932e30` — Organigrama Municipal Polític i Administratiu · cap text · https://ginestar.eadministracio.cat/preview-document/a1758f69-83e3-47ca-a954-50971d80769f

### Guiamets (43070)

1 documents pendents · 1 pàgines · 19 ja llegits amb OCR de 1016 documents.

- `planejament-rpuc/RPUC-54960` — Informe ambiental.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54960&downloadType=attachment&idioma=ca

### Hostalric (17083)

1 documents pendents · 1 pàgines · 105 ja llegits amb OCR de 2568 documents.

- `convocatories-personal/CP-2023-63497e` — 1 plaça de Dinamitzador juvenil de l'espai jove · 1/2 pàg. · https://www.seu-e.cat/documents/7738142/16226041/RESULTAT+WEB/1a5905cc-6ff6-479c-ba65-e8070b8da6fe

### Ivars d'Urgell (25113)

1 documents pendents · 1 pàgines · 51 ja llegits amb OCR de 2008 documents.

- `actes-de-ple/AP-2019-2b57ae` — Acta del Ple extraordinària del 12 de juny de 2019 · 1/2 pàg. · https://media.seu-e.cat/acteca/2511370005/2019/af0ea3a3-4611-4999-bb3f-edf7e5344aa5/ACTA%20SESSI%d3%20EXTRAORDIN%c0RIA%20DEL%20PLE%20DEL%20DIA%2012%20de%20JUNY%20DE%202019.pdf

### Llinars del Vallès (08106)

1 documents pendents · 1 pàgines · 552 ja llegits amb OCR de 3246 documents.

- `planejament-rpuc/RPUC-96873` — N6 Programa d'Actuació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=96873&downloadType=attachment&idioma=ca

### Llobera (25129)

1 documents pendents · 1 pàgines · 18 ja llegits amb OCR de 1132 documents.

- `planejament-rpuc/RPUC-229077` — O.04. Catàleg de béns a protegir. Emplaçament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=229077&downloadType=attachment&idioma=ca

### Mollet del Vallès (08124)

1 documents pendents · 1 pàgines · 374 ja llegits amb OCR de 1495 documents.

- `ordenances-reguladores/OR-1998-c0efff` — Ordenança municipal sobre conservació i seguretat dels elements exteriors dels edificis · cap text · https://dibaaps.diba.cat/vnis/temp/CIDO_bopb_1998_12_19981222_BOPB_19981222_026_026.pdf

### Montmaneu (08133)

1 documents pendents · 1 pàgines · 40 ja llegits amb OCR de 1135 documents.

- `planejament-rpuc/RPUC-186114` — CR.01.Catàleg de béns.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=186114&downloadType=attachment&idioma=ca

### Navès (25146)

1 documents pendents · 1 pàgines · 76 ja llegits amb OCR de 298 documents.

- `planejament-rpuc/RPUC-162649` — I.8.Qualificació de les normes subsidiaries del PU del sector.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=162649&downloadType=attachment&idioma=ca

### Òdena (08143)

1 documents pendents · 1 pàgines · 47 ja llegits amb OCR de 2551 documents.

- `planejament-rpuc/RPUC-179532` — 14.Seccions tipus de l'estudi hidrològic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=179532&downloadType=attachment&idioma=ca

### Orís (08150)

1 documents pendents · 1 pàgines · 185 ja llegits amb OCR de 1246 documents.

- `pagina-sede/doc--gestio-economica--pressupost--pressupost--0fcdcf` — Vehicle Ajuntament · cap text · https://oris.eadministracio.cat/preview-document/0743c1cf-698c-4e88-b077-bf4cf7ff74e6

### Pera (17130)

1 documents pendents · 1 pàgines · 33 ja llegits amb OCR de 492 documents.

- `actes-de-ple/AP-2015-090853` — Acta del Ple extraordinària del 10 de juny de 2015 · 1/2 pàg. · https://media.seu-e.cat/acteca/1713060009/2015/b3685e8e-73df-4351-a745-d31d14417464/10-06-2015.pdf

### Planes d'Hostoles (17133)

1 documents pendents · 1 pàgines · 75 ja llegits amb OCR de 1399 documents.

- `planejament-rpuc/RPUC-209791` — Plànol Catàleg de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=209791&downloadType=attachment&idioma=ca

### Prat de Comte (43117)

1 documents pendents · 1 pàgines · 16 ja llegits amb OCR de 723 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--empleats-publics--retribucions-indemnitzacions-i-dietes-dels-empleats-publics--e373df` — Retribucions_empleats_publics_2016 · cap text · https://seu-e.cat/documents/565883/0/Retribucions_empleats_publics_2016/f03db89d-fb86-487b-9d13-9d358973a2e4

### Pujalt (08176)

1 documents pendents · 1 pàgines · 119 ja llegits amb OCR de 715 documents.

- `planejament-rpuc/RPUC-168683` — ANNEX A L'INFORME AMBIENTAL.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=168683&downloadType=attachment&idioma=ca

### Quart (17142)

1 documents pendents · 1 pàgines · 19 ja llegits amb OCR de 739 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--normativa-d-urbanisme--0ab5fe` — Camins històrics · cap text · https://seu-e.cat/documents/2305750/15016376/Camins+hist%C3%B2rics/60a1d87a-3dc6-4d59-b2aa-fa4d5b0d3e4c

### Rialp (25183)

1 documents pendents · 1 pàgines · 67 ja llegits amb OCR de 602 documents.

- `planejament-rpuc/RPUC-11850` — I-1_Normes Subsidiàries Inicials.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=11850&downloadType=attachment&idioma=ca

### Rosselló (25189)

1 documents pendents · 1 pàgines · 37 ja llegits amb OCR de 1333 documents.

- `planejament-rpuc/RPUC-10226` — O-1-I_Estructura General i Orgànica del Terrotori Agenda d'Actuació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=10226&downloadType=attachment&idioma=ca

### Rupit i Pruit (08901)

1 documents pendents · 1 pàgines · 255 ja llegits amb OCR de 1246 documents.

- `actes-de-ple/AP-2011-d6d758` — Acta del Ple extraordinària del 8 de juny de 2011 · 1/2 pàg. · https://media.seu-e.cat/acteca/890190004/2011/b25f2323-cb5b-4dce-8d1b-a6a1b7077b8e/acta%20ple%2047.pdf

### Sant Esteve de Palautordera (08207)

1 documents pendents · 1 pàgines · 164 ja llegits amb OCR de 2557 documents.

- `planejament-rpuc/RPUC-112850` — 2_Planejament Actual Normes Subsidiàries inf.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=112850&downloadType=attachment&idioma=ca

### Sant Feliu Sasserra (08212)

1 documents pendents · 1 pàgines · 168 ja llegits amb OCR de 673 documents.

- `planejament-rpuc/RPUC-220455` — O.03.Catàleg de masies i cases rurals.Inventari patrimonial i d'altres edificacions en SNU.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=220455&downloadType=attachment&idioma=ca

### Sant Hipòlit de Voltregà (08215)

1 documents pendents · 1 pàgines · 215 ja llegits amb OCR de 2581 documents.

- `pagina-web/doc--accio-de-govern-i-normativa--normativa-plans-i-programes--ordenances-reguladores-i-reglaments--46a3e0` — Plànol Annex Ordenança ZB · cap text · https://www.santhipolitdevoltrega.cat/media/repository/ajuntament/informacio-oficial/2404170423_plannolannexordenanasazb.pdf

### Sant Julià de Ramis (17169)

1 documents pendents · 1 pàgines · 30 ja llegits amb OCR de 1791 documents.

- `planejament-rpuc/RPUC-178653` — 01.6.Catàleg béns protegits.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=178653&downloadType=attachment&idioma=ca

### Sant Mori (17176)

1 documents pendents · 1 pàgines · 16 ja llegits amb OCR de 775 documents.

- `planejament-rpuc/RPUC-193507` — O.03.Gestió urbanística.Paràmetres i programa d'actuació_pàg. 1918.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=193507&downloadType=attachment&idioma=ca

### Secuita (43144)

1 documents pendents · 1 pàgines · 45 ja llegits amb OCR de 1424 documents.

- `planejament-rpuc/RPUC-51505` — 2_Normativa vigent.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=51505&downloadType=attachment&idioma=ca

### Ullà (17204)

1 documents pendents · 1 pàgines · 43 ja llegits amb OCR de 955 documents.

- `planejament-rpuc/RPUC-183234` — 06.Catàleg de masies i àrees arqueològiques.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=183234&downloadType=attachment&idioma=ca

### Vallbona de les Monges (25238)

1 documents pendents · 1 pàgines · 25 ja llegits amb OCR de 394 documents.

- `planejament-rpuc/RPUC-236674` — P.01 Catàleg-béns protegits-masos i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=236674&downloadType=attachment&idioma=ca

### Vilallonga del Camp (43166)

1 documents pendents · 1 pàgines · 104 ja llegits amb OCR de 2193 documents.

- `planejament-rpuc/RPUC-46909` — P1.Normes subsidiàries de planejament urbanístic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=46909&downloadType=attachment&idioma=ca

### Vilanova de Sau (08303)

1 documents pendents · 1 pàgines · 195 ja llegits amb OCR de 1498 documents.

- `planejament-rpuc/RPUC-87739` — 1 situació i normes subsidiaries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=87739&downloadType=attachment&idioma=ca

### Vilanova de Segrià (25251)

1 documents pendents · 1 pàgines · 55 ja llegits amb OCR de 920 documents.

- `planejament-rpuc/RPUC-14125` — 3_Normes Subsidiàries Ordenació Vigent.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=14125&downloadType=attachment&idioma=ca

### Anglès (17008)

1 documents pendents · 1 pàgines · 17 ja llegits amb OCR de 274 documents.

- `planejament-rpuc/RPUC-229364` — O.16.Estudi inundabilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=229364&downloadType=attachment&idioma=ca

### Canonja (43907)

1 documents pendents · 1 pàgines · 11 ja llegits amb OCR de 338 documents.

- `planejament-rpuc/RPUC-307472` — Annex 2. Estudi d'inundabilitat.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=307472&downloadType=attachment&idioma=ca

### Dosrius (08075)

1 documents pendents · 1 pàgines · 42 ja llegits amb OCR de 277 documents.

- `planejament-rpuc/RPUC-109082` — Qualificacio Actual Segons Les Normes Subsidies.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=109082&downloadType=attachment&idioma=ca

### Lliçà de Vall (08108)

1 documents pendents · 1 pàgines · 69 ja llegits amb OCR de 301 documents.

- `planejament-rpuc/RPUC-154293` — O.F4.Estudi del sòl urbà.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154293&downloadType=attachment&idioma=ca

### Moià (08138)

1 documents pendents · 1 pàgines · 24 ja llegits amb OCR de 191 documents.

- `planejament-rpuc/RPUC-116874` — 4_Modificació Normativa i Finques Aportades Ampliació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=116874&downloadType=attachment&idioma=ca

### Piera (08161)

1 documents pendents · 1 pàgines · 24 ja llegits amb OCR de 544 documents.

- `planejament-rpuc/RPUC-87680` — A-3 Fragment Plànol Nº 12 Normes Subsidiàries.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=87680&downloadType=attachment&idioma=ca

### Sant Andreu de Llavaneres (08197)

1 documents pendents · 1 pàgines · 34 ja llegits amb OCR de 315 documents.

- `planejament-rpuc/RPUC-331152` — O.09. Catàleg de béns a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=331152&downloadType=attachment&idioma=ca

### Sant Antoni de Vilamajor (08198)

1 documents pendents · 1 pàgines · 46 ja llegits amb OCR de 225 documents.

- `planejament-rpuc/RPUC-232068` — N5. Programa d'actuació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=232068&downloadType=attachment&idioma=ca

### Sant Esteve Sesrovires (08208)

1 documents pendents · 1 pàgines · 44 ja llegits amb OCR de 611 documents.

- `planejament-rpuc/RPUC-165270` — M.P.1.Qualificació proposada sòl urbanitzable programat clau 8b i Clau 8e.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=165270&downloadType=attachment&idioma=ca

### Santa Coloma de Cervelló (08244)

1 documents pendents · 1 pàgines · 43 ja llegits amb OCR de 677 documents.

- `planejament-rpuc/RPUC-125405` — 1_Àmbit d'Estudi i Índex.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=125405&downloadType=attachment&idioma=ca

### Ulldecona (43156)

1 documents pendents · 1 pàgines · 24 ja llegits amb OCR de 179 documents.

- `planejament-rpuc/RPUC-70071` — Normes Subsidiàries d'Ordenació Urbana d'Ulldecona.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=70071&downloadType=attachment&idioma=ca

### Vacarisses (08291)

1 documents pendents · 1 pàgines · 64 ja llegits amb OCR de 347 documents.

- `planejament-rpuc/RPUC-154998` — O.63.E.Programa d'Actuació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154998&downloadType=attachment&idioma=ca

### Vandellòs i l'Hospitalet de l'Infant (43162)

1 documents pendents · 1 pàgines · 18 ja llegits amb OCR de 376 documents.

- `planejament-rpuc/RPUC-257679` — O.05.Catàleg béns protegits, catàleg masies i cases rurals en SNU i catàleg arbredes protegides.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=257679&downloadType=attachment&idioma=ca

### Albi (25009)

1 documents pendents · 1 pàgines · 12 ja llegits amb OCR de 154 documents.

- `planejament-rpuc/RPUC-11515` — 12_Catàleg de Masies i Cases Rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=11515&downloadType=attachment&idioma=ca

### Aldover (43006)

1 documents pendents · 1 pàgines · 15 ja llegits amb OCR de 244 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organigrama-de-l-ens--dbb97f` — ORGANIGRAMA DE L'ENS · cap text · https://seu-e.cat/documents/1164387/10648714/ORGANIGRAMA+DE+L%27ENS/692fc83f-b438-42bf-9979-3fe88fa5b6eb

### Armentera (17011)

1 documents pendents · 1 pàgines · 15 ja llegits amb OCR de 492 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--empleats-publics--plantilla-empleats-publics--b05ea4` — PLANTILLA ORGÀNICA DE PERSONAL 2026 · cap text · https://seu-e.cat/documents/3110071/11804144/PLANTILLA+ORG%C3%80NICA+DE+PERSONAL+2026/1e8b369f-34e7-4b26-9caf-dc5013840c92

### Bàscara (17016)

1 documents pendents · 1 pàgines · 15 ja llegits amb OCR de 215 documents.

- `pagina-portal/doc--gestio-economica--patrimoni--inventari-de-vehicles-oficials--8bd2e4` — INVENTARI VEHICLES · cap text · https://seu-e.cat/documents/505032/0/INVENTARI+VEHICLES/f74c8c31-7a94-467a-8855-849773fdd164

### Cabra del Camp (43036)

1 documents pendents · 1 pàgines · 25 ja llegits amb OCR de 193 documents.

- `planejament-rpuc/RPUC-54339` — I-3. Normativa vigent segons la modificació puntual de setembre 1995.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=54339&downloadType=attachment&idioma=ca

### Campllong (17038)

1 documents pendents · 1 pàgines · 20 ja llegits amb OCR de 244 documents.

- `planejament-rpuc/RPUC-174769` — 2.O.Catàleg de masies i cases rurals.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=174769&downloadType=attachment&idioma=ca

### Carme (08048)

1 documents pendents · 1 pàgines · 14 ja llegits amb OCR de 228 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--organitzacio-politica-i-retribucions--carrecs-electes--753b37` — organigrama polític · cap text · https://seu-e.cat/documents/1996806/3457767/organigrama+pol%C3%ADtic.pdf/7f4ecdcf-d091-4ef0-b5ca-d21d4c49a8e3

### Cassà de la Selva (17044)

1 documents pendents · 1 pàgines · 20 ja llegits amb OCR de 210 documents.

- `planejament-rpuc/RPUC-200419` — 08.Catàleg de patrimoni arquitectònic.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=200419&downloadType=attachment&idioma=ca

### Esponellà (17065)

1 documents pendents · 1 pàgines · 17 ja llegits amb OCR de 538 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--resolucions-i-decrets--2a869c` — 2024DECR000130 · cap text · https://www.seu-e.cat/documents/794345/18071890/2024DECR000130_compressed.pdf/ed35e357-7b39-4a25-8f0b-4198933f0b71

### Forallac (17902)

1 documents pendents · 1 pàgines · 25 ja llegits amb OCR de 283 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organigrama-de-l-ens--f32809` — Organigrama de l'ens · cap text · https://seu-e.cat/documents/1840318/14534250/Organigrama+de+l%27ens/d4421872-6d8a-4680-9236-417e95f1ab81

### Hostalets de Pierola (08162)

1 documents pendents · 1 pàgines · 22 ja llegits amb OCR de 196 documents.

- `planejament-rpuc/RPUC-194197` — 02.03.02.Normes subsidiàries prèvies a la modificació.Zonificació i ordenació.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=194197&downloadType=attachment&idioma=ca

### Marçà (43076)

1 documents pendents · 1 pàgines · 9 ja llegits amb OCR de 132 documents.

- `planejament-rpuc/RPUC-52906` — 4._Informe ambietal de les normes urbanístiques de Marçà.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=52906&downloadType=attachment&idioma=ca

### Montagut i Oix (17109)

1 documents pendents · 1 pàgines · 14 ja llegits amb OCR de 190 documents.

- `planejament-rpuc/RPUC-24377` — 19_Sòl No Urbanitzable. Catàleg..pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=24377&downloadType=attachment&idioma=ca

### Montferri (43089)

1 documents pendents · 1 pàgines · 12 ja llegits amb OCR de 178 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--accio-de-govern-i-grups-politics--tauler-d-edictes-i-anuncis--a3628b` — Enllaç edicte · cap text · http://www.ajuntamentmontferri.cat/wp-content/uploads/2020/11/Publicaci___1_4308970005_2020_0000508.pdf

### Olius (25151)

1 documents pendents · 1 pàgines · 59 ja llegits amb OCR de 392 documents.

- `planejament-rpuc/RPUC-164637` — 01.Situació i qualificació segons normes subsidiaries de planejament.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=164637&downloadType=attachment&idioma=ca

### Pallejà (08157)

1 documents pendents · 1 pàgines · 45 ja llegits amb OCR de 273 documents.

- `planejament-rpuc/RPUC-378141` — Plànol adjunt informe Junta d'aigües.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=378141&downloadType=attachment&idioma=ca

### Porrera (43114)

1 documents pendents · 1 pàgines · 15 ja llegits amb OCR de 306 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--94c4e0` — Agenda institucional_desembre-17 · cap text · https://seu-e.cat/documents/1475051/6230135/Agenda+institucional_desembre-17/b9269e56-bf59-4e36-b18d-ab1d10570004

### Rellinars (08179)

1 documents pendents · 1 pàgines · 65 ja llegits amb OCR de 394 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--841e9e` — O_05b5_SU · cap text · https://seu-e.cat/documents/3315642/10855365/O_05b5_SU/f4779c39-0c9c-40d8-82be-d3624b59484f

### Rodonyà (43132)

1 documents pendents · 1 pàgines · 17 ja llegits amb OCR de 261 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--1fc89c` — PLANOL SUSP LLICENCIES OK · cap text · https://seu-e.cat/documents/628438/17507804/PLANOL+SUSP+LLICENCIES+OK.pdf/6d69219f-bc3c-4708-a0d3-3ed1e0132e33

### Sant Quirze Safaja (08239)

1 documents pendents · 1 pàgines · 37 ja llegits amb OCR de 279 documents.

- `planejament-rpuc/RPUC-166308` — I.02.Planejament vigent segons normes subsidiàries de Castellcir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=166308&downloadType=attachment&idioma=ca

### Vall de Cardós (25901)

1 documents pendents · 1 pàgines · 10 ja llegits amb OCR de 223 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organigrama-de-l-ens--a57d05` — Organigrama de l'ens · cap text · https://seu-e.cat/documents/1939851/0/Organigrama+de+l%27ens/bff04b18-bca8-4f83-a3c4-8b6e0ac61802

### Vilanova d'Escornalbou (43167)

1 documents pendents · 1 pàgines · 16 ja llegits amb OCR de 203 documents.

- `planejament-rpuc/RPUC-300755` — I.04.2.Catàleg del paisatge.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=300755&downloadType=attachment&idioma=ca

### Vilanova del Camí (08302)

1 documents pendents · 1 pàgines · 22 ja llegits amb OCR de 580 documents.

- `planejament-rpuc/RPUC-169184` — C.08.Catàleg d'elements a protegir.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=169184&downloadType=attachment&idioma=ca

### Vallirana (08295)

1 documents pendents · 1 pàgines · 44 ja llegits amb OCR de 222 documents.

- `planejament-rpuc/RPUC-162901` — 03.Aplicació ordenances segons pla general d'ordenació de Vallirana.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=162901&downloadType=attachment&idioma=ca

### Girona (17079)

1 documents pendents · 1 pàgines · 23 ja llegits amb OCR de 341 documents.

- `planejament-rpuc/RPUC-210844` — I.02.05.Medi natural.Estudis de connectivitat en procés.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=210844&downloadType=attachment&idioma=ca

### Manresa (08113)

1 documents pendents · 1 pàgines · 15 ja llegits amb OCR de 707 documents.

- `planejament-rpuc/RPUC-316492` — I.12 Catàleg de masies i cases rurals de manresa.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=316492&downloadType=attachment&idioma=ca

### Mont-roig del Camp (43092)

1 documents pendents · 1 pàgines · 24 ja llegits amb OCR de 348 documents.

- `planejament-rpuc/RPUC-144197` — O.5.Catàleg de masies i cases rurals en sòl no urbanitzable.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=144197&downloadType=attachment&idioma=ca

### Sant Andreu de la Barca (08196)

1 documents pendents · 1 pàgines · 51 ja llegits amb OCR de 358 documents.

- `planejament-rpuc/RPUC-134399` — P.3.12.Altures reguladores en sectors del casc antic.Ordenances existents.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=134399&downloadType=attachment&idioma=ca

### Viladecans (08301)

1 documents pendents · 1 pàgines · 37 ja llegits amb OCR de 359 documents.

- `planejament-rpuc/RPUC-154635` — 01.Àmbit dels sòls objecte d'estudi.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=154635&downloadType=attachment&idioma=ca

### Vilafranca del Penedès (08305)

1 documents pendents · 1 pàgines · 62 ja llegits amb OCR de 330 documents.

- `planejament-rpuc/RPUC-174289` — E.2.Agenda.pdf · cap text · https://planejamenturbanisme.territori.gencat.cat/RPUC-portal/rest/consulta/documents?documentId=174289&downloadType=attachment&idioma=ca


## Fitxa de cada municipi ingerit

Una línia per municipi: portal, documents amb text per tipus i estat de l'OCR.
El detall complet és a `dades/<tipus>/<slug>/_index.json`.

- **Abella de la Conca** (25001) · https://seu-e.cat/ca/web/abelladelaconca/govern-obert-i-transparencia
  788 documents, 630 amb text, 69 per OCR · actes-de-ple 97, calendaris-padrons 72, pressupost 57, planejament-rpuc 45, pagina-web 42
  portal: la data més recent és 2026-12-18, però 1 de 30 seccions amb data són d'abans del 2019
- **Abrera** (08001) · https://seu-e.cat/ca/web/abrera/govern-obert-i-transparencia
  1069 documents, 393 amb text, 65 per OCR · planejament-rpuc 247
  portal: la data més recent és 2026-12-13, però 1 de 70 seccions amb data són d'abans del 2019
- **Àger** (25002) · https://seu-e.cat/ca/web/ager/govern-obert-i-transparencia
  781 documents, 693 amb text, 21 per OCR, **38 pàgines pendents** · actes-de-ple 130, pressupost 129, pagina-sede 126, calendaris-padrons 120, ordenances-reguladores 76
  portal: la data més recent és 2026-12-16, però 5 de 40 seccions amb data són d'abans del 2019
- **Agramunt** (25003) · https://seu-e.cat/ca/web/agramunt/govern-obert-i-transparencia
  76 documents, 62 amb text, 5 per OCR · planejament-rpuc 62
  portal: la data més recent és 2026-12-19, però 3 de 75 seccions amb data són d'abans del 2019
- **Aguilar de Segarra** (08002) · https://seu-e.cat/ca/web/aguilardesegarra/govern-obert-i-transparencia
  199 documents, 73 amb text, 17 per OCR · planejament-rpuc 73
  portal: la data més recent és 2026-12-15, però 0 de 88 seccions amb data són d'abans del 2019
- **Agullana** (17001) · https://seu-e.cat/ca/web/agullana/govern-obert-i-transparencia
  182 documents, 56 amb text, 11 per OCR · planejament-rpuc 51
  portal: la data més recent és 2026-12-13, però 1 de 31 seccions amb data són d'abans del 2019
- **Aiguafreda** (08014) · https://seu-e.cat/ca/web/aiguafreda/govern-obert-i-transparencia
  1556 documents, 1265 amb text, 305 per OCR, **9 pàgines pendents** · planejament-rpuc 200, pressupost 156, pagina-web 113, convocatories-personal 92, ordenances-reguladores 70
  portal: la data més recent és 2026-12-18, però 1 de 32 seccions amb data són d'abans del 2019
- **Aiguamúrcia** (43001) · https://seu-e.cat/ca/web/aiguamurcia/govern-obert-i-transparencia
  293 documents, 99 amb text, 22 per OCR, **2 pàgines pendents** · planejament-rpuc 58
  portal: la data més recent és 2026-12-15, però 4 de 56 seccions amb data són d'abans del 2019
- **Aiguaviva** (17002) · https://seu-e.cat/ca/web/aiguaviva/govern-obert-i-transparencia
  389 documents, 123 amb text, 14 per OCR · planejament-rpuc 89
  portal: la data més recent és 2026-12-13, però 18 de 59 seccions amb data són d'abans del 2019
- **Aitona** (25038) · https://seu-e.cat/ca/web/aitona/govern-obert-i-transparencia
  156 documents, 99 amb text, 24 per OCR · planejament-rpuc 66
  portal: la data més recent és 2026-12-15, però 31 de 74 seccions amb data són d'abans del 2019
- **Alamús** (25004) · https://seu-e.cat/ca/web/alamus/govern-obert-i-transparencia
  224 documents, 91 amb text, 22 per OCR · planejament-rpuc 82
  portal: la data més recent és 2026-12-13, però 6 de 46 seccions amb data són d'abans del 2019
- **Alàs i Cerc** (25005) · https://seu-e.cat/ca/web/alasicerc/govern-obert-i-transparencia
  488 documents, 392 amb text, 26 per OCR · calendaris-padrons 136, pressupost 68, planejament-rpuc 60, actes-de-ple 41, ordenances-reguladores 30
  portal: la data més recent és 2026-12-16, però 10 de 38 seccions amb data són d'abans del 2019
- **Albagés** (25006) · https://seu-e.cat/ca/web/albages/govern-obert-i-transparencia
  728 documents, 678 amb text, 8 per OCR · calendaris-padrons 230, pressupost 191, actes-de-ple 109, ordenances-reguladores 63, planejament-rpuc 55
  portal: la data més recent és 2026-12-16, però 10 de 40 seccions amb data són d'abans del 2019
- **Albanyà** (17003) · https://seu-e.cat/ca/web/albanya/govern-obert-i-transparencia
  810 documents, 237 amb text, 11 per OCR · planejament-rpuc 55, actes-de-ple 41, ordenances-reguladores 12, convenis-col-laboracio 8, convocatories-personal 2
  portal: la data més recent és 2026-12-17, però 1 de 34 seccions amb data són d'abans del 2019
- **Albatàrrec** (25007) · https://seu-e.cat/ca/web/albatarrec/govern-obert-i-transparencia
  1608 documents, 1474 amb text, 96 per OCR, **1 pàgines pendents** · calendaris-padrons 204, pressupost 179, pagina-web 131, actes-de-ple 129, pagina-sede 83
  portal: la data més recent és 2026-12-19, però 1 de 32 seccions amb data són d'abans del 2019
- **Albesa** (25008) · https://seu-e.cat/ca/web/albesa/govern-obert-i-transparencia
  1596 documents, 1357 amb text, 34 per OCR · pressupost 278, calendaris-padrons 143, actes-de-ple 131, planejament-rpuc 63, convocatories-personal 48
  portal: la data més recent és 2026-12-17, però 5 de 62 seccions amb data són d'abans del 2019
- **Albi** (25009) · https://seu-e.cat/ca/web/albi/govern-obert-i-transparencia
  154 documents, 70 amb text, 12 per OCR, **1 pàgines pendents** · planejament-rpuc 69
  portal: la data més recent és 2026-12-13, però 12 de 44 seccions amb data són d'abans del 2019
- **Albinyana** (43002) · https://seu-e.cat/ca/web/albinyana/govern-obert-i-transparencia
  1919 documents, 1707 amb text, 135 per OCR, **207 pàgines pendents** · pagina-sede 354, pressupost 189, actes-de-ple 122, calendaris-padrons 68, ordenances-reguladores 66
  portal: la data més recent és 2026-12-19, però 15 de 46 seccions amb data són d'abans del 2019
- **Albiol** (43003) · https://seu-e.cat/ca/web/albiol/govern-obert-i-transparencia
  145 documents, 72 amb text, 11 per OCR · planejament-rpuc 46
  portal: la data més recent és 2026-12-13, però 4 de 69 seccions amb data són d'abans del 2019
- **Albons** (17004) · https://seu-e.cat/ca/web/albons/govern-obert-i-transparencia
  180 documents, 58 amb text, 12 per OCR · planejament-rpuc 57
  portal: la data més recent és 2026-12-13, però 1 de 61 seccions amb data són d'abans del 2019
- **Alcanar** (43004) · https://seu-e.cat/ca/web/alcanar/govern-obert-i-transparencia
  254 documents, 64 amb text, 23 per OCR · planejament-rpuc 64
  portal: cap secció no declara data d'actualització
- **Alcanó** (25010) · https://seu-e.cat/ca/web/alcano/govern-obert-i-transparencia
  1208 documents, 1073 amb text, 8 per OCR, **28 pàgines pendents** · actes-de-ple 231, calendaris-padrons 95, pressupost 75, planejament-rpuc 59, ordenances-reguladores 52
  portal: la data més recent és 2026-12-18, però 20 de 55 seccions amb data són d'abans del 2019
- **Alcarràs** (25011) · https://seu-e.cat/ca/web/alcarras/govern-obert-i-transparencia
  270 documents, 96 amb text, 20 per OCR · planejament-rpuc 89
  portal: la data més recent és 2026-12-15, però 8 de 49 seccions amb data són d'abans del 2019
- **Alcoletge** (25012) · https://seu-e.cat/ca/web/alcoletge/govern-obert-i-transparencia
  2318 documents, 1698 amb text, 159 per OCR, **26 pàgines pendents** · calendaris-padrons 210, actes-de-ple 182, pressupost 121, pagina-sede 94, resultats-personal 75
  portal: la data més recent és 2026-12-17, però 27 de 62 seccions amb data són d'abans del 2019
- **Alcover** (43005) · https://seu-e.cat/ca/web/alcover/govern-obert-i-transparencia
  1837 documents, 1365 amb text, 54 per OCR · ordenances-reguladores 185, actes-de-ple 169, pressupost 144, planejament-rpuc 65, convocatories-personal 62
  portal: la data més recent és 2026-12-17, però 7 de 81 seccions amb data són d'abans del 2019
- **Aldea** (43904) · https://seu-e.cat/ca/web/aldea/govern-obert-i-transparencia
  2015 documents, 1721 amb text, 80 per OCR, **2 pàgines pendents** · pressupost 241, convocatories-personal 202, ordenances-reguladores 182, resultats-personal 169, actes-de-ple 106
  portal: la data més recent és 2026-12-19, però 21 de 72 seccions amb data són d'abans del 2019
- **Aldover** (43006) · https://seu-e.cat/ca/web/aldover/govern-obert-i-transparencia
  244 documents, 153 amb text, 15 per OCR, **1 pàgines pendents** · planejament-rpuc 46
  portal: la data més recent és 2026-12-14, però 15 de 59 seccions amb data són d'abans del 2019
- **Aleixar** (43007) · https://seu-e.cat/ca/web/aleixar/govern-obert-i-transparencia
  286 documents, 196 amb text, 29 per OCR, **5 pàgines pendents** · planejament-rpuc 44
  portal: la data més recent és 2026-12-15, però 9 de 54 seccions amb data són d'abans del 2019
- **Alella** (08003) · https://seu-e.cat/ca/web/alella/govern-obert-i-transparencia
  298 documents, 158 amb text, 53 per OCR · planejament-rpuc 154
  portal: la data més recent és 2026-12-15, però 2 de 89 seccions amb data són d'abans del 2019
- **Alfara de Carles** (43008) · https://seu-e.cat/ca/web/alfaradecarles/govern-obert-i-transparencia
  1422 documents, 1277 amb text, 66 per OCR, **1 pàgines pendents** · pressupost 193, actes-de-ple 162, planejament-rpuc 53, calendaris-padrons 52, ordenances-reguladores 31
  portal: la data més recent és 2026-12-19, però 5 de 75 seccions amb data són d'abans del 2019
- **Alfarràs** (25013) · https://seu-e.cat/ca/web/alfarras/govern-obert-i-transparencia
  2343 documents, 1958 amb text, 17 per OCR · calendaris-padrons 319, pressupost 185, actes-de-ple 161, convocatories-personal 128, ordenances-reguladores 112
  portal: la data més recent és 2026-12-17, però 6 de 38 seccions amb data són d'abans del 2019
- **Alfés** (25014) · https://seu-e.cat/ca/web/alfes/govern-obert-i-transparencia
  716 documents, 648 amb text, 103 per OCR · pressupost 181, calendaris-padrons 165, actes-de-ple 118, planejament-rpuc 59, ordenances-reguladores 45
  portal: la data més recent és 2026-12-16, però 10 de 41 seccions amb data són d'abans del 2019
- **Alforja** (43009) · https://seu-e.cat/ca/web/alforja/govern-obert-i-transparencia
  224 documents, 122 amb text, 15 per OCR · planejament-rpuc 48
  portal: la data més recent és 2026-12-15, però 2 de 49 seccions amb data són d'abans del 2019
- **Algerri** (25015) · https://seu-e.cat/ca/web/algerri/govern-obert-i-transparencia
  552 documents, 496 amb text, 13 per OCR · calendaris-padrons 166, pressupost 117, actes-de-ple 89, planejament-rpuc 59, ordenances-reguladores 19
  portal: la data més recent és 2026-12-16, però 10 de 40 seccions amb data són d'abans del 2019
- **Alguaire** (25016) · https://seu-e.cat/ca/web/alguaire/govern-obert-i-transparencia
  1064 documents, 888 amb text, 91 per OCR, **17 pàgines pendents** · pressupost 204, calendaris-padrons 179, actes-de-ple 140, ordenances-reguladores 129, planejament-rpuc 72
  portal: la data més recent és 2026-12-16, però 3 de 56 seccions amb data són d'abans del 2019
- **Alins** (25017) · https://seu-e.cat/ca/web/alins/govern-obert-i-transparencia
  413 documents, 326 amb text, 32 per OCR, **1 pàgines pendents** · calendaris-padrons 110, pressupost 78, planejament-rpuc 60, actes-de-ple 30, ordenances-reguladores 21
  portal: la data més recent és 2026-12-16, però 1 de 33 seccions amb data són d'abans del 2019
- **Alió** (43010) · https://seu-e.cat/ca/web/alio/govern-obert-i-transparencia
  383 documents, 275 amb text, 12 per OCR · planejament-rpuc 50
  portal: la data més recent és 2026-12-13, però 4 de 81 seccions amb data són d'abans del 2019
- **Almacelles** (25019) · https://seu-e.cat/ca/web/almacelles/govern-obert-i-transparencia
  174 documents, 77 amb text, 15 per OCR · planejament-rpuc 77
  portal: cap secció no declara data d'actualització
- **Almatret** (25020) · https://seu-e.cat/ca/web/almatret/govern-obert-i-transparencia
  784 documents, 728 amb text, 83 per OCR · pressupost 203, pagina-sede 133, actes-de-ple 130, calendaris-padrons 129, planejament-rpuc 54
  portal: la data més recent és 2026-12-16, però 9 de 39 seccions amb data són d'abans del 2019
- **Almenar** (25021) · https://seu-e.cat/ca/web/almenar/govern-obert-i-transparencia
  1715 documents, 1342 amb text, 16 per OCR · actes-de-ple 133, ordenances-reguladores 130, calendaris-padrons 125, pressupost 104, planejament-rpuc 62
  portal: la data més recent és 2026-12-17, però 9 de 41 seccions amb data són d'abans del 2019
- **Almoster** (43011) · https://seu-e.cat/ca/web/almoster/govern-obert-i-transparencia
  372 documents, 199 amb text, 22 per OCR · planejament-rpuc 64
  portal: la data més recent és 2026-12-15, però 1 de 76 seccions amb data són d'abans del 2019
- **Alòs de Balaguer** (25022) · https://seu-e.cat/ca/web/alosdebalaguer/govern-obert-i-transparencia
  1087 documents, 789 amb text, 44 per OCR · actes-de-ple 120, calendaris-padrons 89, pressupost 88, planejament-rpuc 66, ordenances-reguladores 19
  portal: la data més recent és 2026-12-18, però 36 de 68 seccions amb data són d'abans del 2019
- **Alp** (17006) · https://seu-e.cat/ca/web/alp/govern-obert-i-transparencia
  448 documents, 95 amb text, 21 per OCR · planejament-rpuc 81
  portal: la data més recent és 2026-12-15, però 2 de 40 seccions amb data són d'abans del 2019
- **Alpens** (08004) · https://seu-e.cat/ca/web/alpens/govern-obert-i-transparencia
  1003 documents, 764 amb text, 171 per OCR · actes-de-ple 113, pressupost 70, planejament-rpuc 68, calendaris-padrons 54, convenis-col-laboracio 40
  portal: la data més recent és 2026-12-18, però 1 de 61 seccions amb data són d'abans del 2019
- **Alpicat** (25023) · https://seu-e.cat/ca/web/alpicat/govern-obert-i-transparencia
  229 documents, 70 amb text, 19 per OCR, **3 pàgines pendents** · planejament-rpuc 70
  portal: cap secció no declara data d'actualització
- **Alt Àneu** (25024) · https://seu-e.cat/ca/web/altaneu/govern-obert-i-transparencia
  707 documents, 546 amb text, 25 per OCR · pressupost 129, calendaris-padrons 106, actes-de-ple 81, planejament-rpuc 70, ordenances-reguladores 57
  portal: la data més recent és 2026-12-16, però 3 de 35 seccions amb data són d'abans del 2019
- **Altafulla** (43012) · https://seu-e.cat/ca/web/altafulla/govern-obert-i-transparencia
  324 documents, 61 amb text, 23 per OCR · planejament-rpuc 61
  portal: cap secció no declara data d'actualització
- **Amer** (17007) · https://seu-e.cat/ca/web/amer/govern-obert-i-transparencia
  1261 documents, 533 amb text, 40 per OCR, **1 pàgines pendents** · actes-de-ple 95, planejament-rpuc 61, convenis-col-laboracio 36, pressupost 31, ordenances-reguladores 30
  portal: la data més recent és 2026-12-16, però 1 de 96 seccions amb data són d'abans del 2019
- **Ametlla de Mar** (43013) · https://seu-e.cat/ca/web/ametllademar/govern-obert-i-transparencia
  281 documents, 62 amb text, 11 per OCR · planejament-rpuc 62
  portal: cap secció no declara data d'actualització
- **Ametlla del Vallès** (08005) · https://seu-e.cat/ca/web/ametlladelvalles/govern-obert-i-transparencia
  348 documents, 213 amb text, 85 per OCR, **36 pàgines pendents** · planejament-rpuc 168, pagina-web 45
  portal: cap secció no declara data d'actualització
- **Ampolla** (43906) · https://seu-e.cat/ca/web/ampolla/govern-obert-i-transparencia
  2157 documents, 1612 amb text, 70 per OCR · ordenances-reguladores 206, actes-de-ple 193, pressupost 191, calendaris-padrons 69, planejament-rpuc 63
  portal: la data més recent és 2026-12-17, però 4 de 72 seccions amb data són d'abans del 2019
- **Amposta** (43014) · https://seu-e.cat/ca/web/amposta/govern-obert-i-transparencia
  426 documents, 78 amb text, 12 per OCR · planejament-rpuc 75, pagina-sede 3
  portal: cap secció no declara data d'actualització
- **Anglès** (17008) · https://seu-e.cat/ca/web/angles/govern-obert-i-transparencia
  274 documents, 69 amb text, 17 per OCR, **1 pàgines pendents** · planejament-rpuc 69
  portal: cap secció no declara data d'actualització
- **Anglesola** (25027) · https://seu-e.cat/ca/web/anglesola/govern-obert-i-transparencia
  186 documents, 104 amb text, 22 per OCR · planejament-rpuc 66
  portal: la data més recent és 2026-12-15, però 4 de 39 seccions amb data són d'abans del 2019
- **Arbeca** (25029) · https://seu-e.cat/ca/web/arbeca/govern-obert-i-transparencia
  281 documents, 156 amb text, 30 per OCR · pagina-web 94, planejament-rpuc 62
  portal: la data més recent és 2026-12-15, però 9 de 40 seccions amb data són d'abans del 2019
- **Arboç** (43016) · https://seu-e.cat/ca/web/arboc/govern-obert-i-transparencia
  220 documents, 81 amb text, 19 per OCR, **3 pàgines pendents** · planejament-rpuc 81
  portal: cap secció no declara data d'actualització
- **Arbolí** (43015) · https://seu-e.cat/ca/web/arboli/govern-obert-i-transparencia
  932 documents, 764 amb text, 27 per OCR · actes-de-ple 127, pressupost 91, planejament-rpuc 46, ordenances-reguladores 42, calendaris-padrons 35
  portal: la data més recent és 2026-12-18, però 8 de 53 seccions amb data són d'abans del 2019
- **Arbúcies** (17009) · https://seu-e.cat/ca/web/arbucies/govern-obert-i-transparencia
  276 documents, 62 amb text, 26 per OCR, **2 pàgines pendents** · planejament-rpuc 62
  portal: cap secció no declara data d'actualització
- **Arenys de Mar** (08006) · https://seu-e.cat/ca/web/arenysdemar/govern-obert-i-transparencia
  320 documents, 141 amb text, 35 per OCR · planejament-rpuc 141
  portal: la data més recent és 2026-12-17, però 30 de 104 seccions amb data són d'abans del 2019
- **Arenys de Munt** (08007) · https://seu-e.cat/ca/web/arenysdemunt/govern-obert-i-transparencia
  2419 documents, 2079 amb text, 289 per OCR, **1 pàgines pendents** · convocatories-personal 387, pressupost 347, resultats-personal 259, ordenances-reguladores 242, actes-de-ple 222
  portal: la data més recent és 2026-12-17, però 26 de 85 seccions amb data són d'abans del 2019
- **Argelaguer** (17010) · https://seu-e.cat/ca/web/argelaguer/govern-obert-i-transparencia
  224 documents, 69 amb text, 21 per OCR · planejament-rpuc 66
  portal: la data més recent és 2026-12-13, però 2 de 35 seccions amb data són d'abans del 2019
- **Argençola** (08008) · https://seu-e.cat/ca/web/argencola/govern-obert-i-transparencia
  924 documents, 571 amb text, 40 per OCR · pressupost 89, planejament-rpuc 79, calendaris-padrons 48, ordenances-reguladores 28, cartipas 21
  portal: la data més recent és 2026-12-18, però 1 de 96 seccions amb data són d'abans del 2019
- **Argentera** (43017) · https://seu-e.cat/ca/web/argentera/govern-obert-i-transparencia
  739 documents, 549 amb text, 23 per OCR · actes-de-ple 107, pressupost 74, planejament-rpuc 44, calendaris-padrons 35, ordenances-reguladores 25
  portal: la data més recent és 2026-12-18, però 0 de 58 seccions amb data són d'abans del 2019
- **Argentona** (08009) · https://seu-e.cat/ca/web/argentona/govern-obert-i-transparencia
  307 documents, 164 amb text, 34 per OCR · planejament-rpuc 164
  portal: cap secció no declara data d'actualització
- **Armentera** (17011) · https://seu-e.cat/ca/web/armentera/govern-obert-i-transparencia
  492 documents, 313 amb text, 15 per OCR, **1 pàgines pendents** · planejament-rpuc 55
  portal: la data més recent és 2026-12-15, però 0 de 68 seccions amb data són d'abans del 2019
- **Arnes** (43018) · https://seu-e.cat/ca/web/arnes/govern-obert-i-transparencia
  413 documents, 174 amb text, 24 per OCR · planejament-rpuc 54
  portal: la data més recent és 2026-12-13, però 3 de 75 seccions amb data són d'abans del 2019
- **Arres** (25031) · https://seu-e.cat/ca/web/arres/govern-obert-i-transparencia
  398 documents, 215 amb text, 10 per OCR, **78 pàgines pendents** · calendaris-padrons 105, planejament-rpuc 56, pressupost 39, ordenances-reguladores 8, convocatories-personal 4
  portal: la data més recent és 2026-12-16, però 3 de 34 seccions amb data són d'abans del 2019
- **Arsèguel** (25032) · https://seu-e.cat/ca/web/arseguel/govern-obert-i-transparencia
  468 documents, 419 amb text, 29 per OCR · calendaris-padrons 138, actes-de-ple 91, pressupost 77, planejament-rpuc 61, ordenances-reguladores 28
  portal: la data més recent és 2026-12-16, però 7 de 26 seccions amb data són d'abans del 2019
- **Artés** (08010) · https://seu-e.cat/ca/web/artes/govern-obert-i-transparencia
  353 documents, 75 amb text, 20 per OCR · planejament-rpuc 75
  portal: cap secció no declara data d'actualització
- **Artesa de Lleida** (25033) · https://seu-e.cat/ca/web/artesadelleida/govern-obert-i-transparencia
  1599 documents, 1285 amb text, 30 per OCR, **1 pàgines pendents** · calendaris-padrons 222, pressupost 195, actes-de-ple 164, planejament-rpuc 71, convocatories-personal 41
  portal: la data més recent és 2026-12-17, però 9 de 42 seccions amb data són d'abans del 2019
- **Artesa de Segre** (25034) · https://seu-e.cat/ca/web/artesadesegre/govern-obert-i-transparencia
  2202 documents, 1636 amb text, 20 per OCR, **16 pàgines pendents** · pagina-sede 219, actes-de-ple 172, pressupost 105, calendaris-padrons 100, ordenances-reguladores 97
  portal: la data més recent és 2026-12-17, però 2 de 34 seccions amb data són d'abans del 2019
- **Ascó** (43019) · https://seu-e.cat/ca/web/asco/govern-obert-i-transparencia
  3068 documents, 2536 amb text, 247 per OCR · pressupost 223, ordenances-reguladores 190, actes-de-ple 150, convocatories-subvencions 122, convocatories-personal 77
  portal: la data més recent és 2026-12-17, però 1 de 62 seccions amb data són d'abans del 2019
- **Aspa** (25036) · https://seu-e.cat/ca/web/aspa/govern-obert-i-transparencia
  1282 documents, 1027 amb text, 7 per OCR · calendaris-padrons 153, actes-de-ple 143, pressupost 127, planejament-rpuc 57, ordenances-reguladores 30
  portal: la data més recent és 2026-12-18, però 7 de 37 seccions amb data són d'abans del 2019
- **Avellanes i Santa Linya** (25037) · https://seu-e.cat/ca/web/lesavellanesisantalinya/govern-obert-i-transparencia
  642 documents, 588 amb text, 73 per OCR, **8 pàgines pendents** · pressupost 152, calendaris-padrons 138, actes-de-ple 137, planejament-rpuc 54, ordenances-reguladores 41
  portal: la data més recent és 2026-12-16, però 9 de 39 seccions amb data són d'abans del 2019
- **Avià** (08011) · https://seu-e.cat/ca/web/avia/govern-obert-i-transparencia
  384 documents, 142 amb text, 29 per OCR · planejament-rpuc 89
  portal: la data més recent és 2026-12-15, però 2 de 85 seccions amb data són d'abans del 2019
- **Avinyó** (08012) · https://seu-e.cat/ca/web/avinyo/govern-obert-i-transparencia
  401 documents, 178 amb text, 21 per OCR · planejament-rpuc 74
  portal: la data més recent és 2026-12-15, però 0 de 80 seccions amb data són d'abans del 2019
- **Avinyonet de Puigventós** (17012) · https://seu-e.cat/ca/web/avinyonetdepuigventos/govern-obert-i-transparencia
  299 documents, 104 amb text, 16 per OCR, **4 pàgines pendents** · planejament-rpuc 62
  portal: la data més recent és 2026-12-15, però 4 de 74 seccions amb data són d'abans del 2019
- **Avinyonet del Penedès** (08013) · https://seu-e.cat/ca/web/avinyonetdelpenedes/govern-obert-i-transparencia
  320 documents, 172 amb text, 58 per OCR · planejament-rpuc 142
  portal: la data més recent és 2026-12-15, però 0 de 81 seccions amb data són d'abans del 2019
- **Badalona** (08015) · https://seu-e.cat/ca/web/badalona/govern-obert-i-transparencia
  592 documents, 206 amb text, 66 per OCR · planejament-rpuc 206
  portal: cap secció no declara data d'actualització
- **Badia del Vallès** (08904) · https://seu-e.cat/ca/web/badiadelvalles/govern-obert-i-transparencia
  163 documents, 126 amb text, 30 per OCR · planejament-rpuc 126
  portal: cap secció no declara data d'actualització
- **Bagà** (08016) · https://seu-e.cat/ca/web/baga/govern-obert-i-transparencia
  1332 documents, 857 amb text, 171 per OCR, **339 pàgines pendents** · actes-de-ple 168, ordenances-reguladores 118, planejament-rpuc 76, pressupost 75, convenis-col-laboracio 71
  portal: la data més recent és 2026-12-16, però 0 de 103 seccions amb data són d'abans del 2019
- **Baix Pallars** (25039) · https://seu-e.cat/ca/web/baixpallars/govern-obert-i-transparencia
  1771 documents, 1697 amb text, 740 per OCR · calendaris-padrons 150, pressupost 107, actes-de-ple 106, planejament-rpuc 53, ordenances-reguladores 32
  portal: la data més recent és 2026-12-16, però 19 de 61 seccions amb data són d'abans del 2019
- **Balaguer** (25040) · https://seu-e.cat/ca/web/balaguer/govern-obert-i-transparencia
  181 documents, 82 amb text, 23 per OCR · planejament-rpuc 82
  portal: cap secció no declara data d'actualització
- **Balenyà** (08017) · https://seu-e.cat/ca/web/balenya/govern-obert-i-transparencia
  2681 documents, 2337 amb text, 407 per OCR · pressupost 307, ordenances-reguladores 197, actes-de-ple 178, planejament-rpuc 133, calendaris-padrons 88
  portal: la data més recent és 2026-12-18, però 7 de 54 seccions amb data són d'abans del 2019
- **Balsareny** (08018) · https://seu-e.cat/ca/web/balsareny/govern-obert-i-transparencia
  3102 documents, 1877 amb text, 114 per OCR, **82 pàgines pendents** · convocatories-personal 196, pressupost 185, resultats-personal 163, actes-de-ple 136, planejament-rpuc 95
  portal: la data més recent és 2026-12-17, però 0 de 86 seccions amb data són d'abans del 2019
- **Banyeres del Penedès** (43020) · https://seu-e.cat/ca/web/banyeresdelpenedes/govern-obert-i-transparencia
  2684 documents, 1854 amb text, 87 per OCR, **4 pàgines pendents** · pagina-sede 326, actes-de-ple 165, calendaris-padrons 148, pressupost 145, ordenances-reguladores 71
  portal: la data més recent és 2026-12-17, però 2 de 53 seccions amb data són d'abans del 2019
- **Banyoles** (17015) · https://seu-e.cat/ca/web/banyoles/govern-obert-i-transparencia
  293 documents, 120 amb text, 14 per OCR · planejament-rpuc 120
  portal: cap secció no declara data d'actualització
- **Barbens** (25041) · https://seu-e.cat/ca/web/barbens/govern-obert-i-transparencia
  860 documents, 766 amb text, 47 per OCR · calendaris-padrons 223, pressupost 208, actes-de-ple 126, planejament-rpuc 55, ordenances-reguladores 32
  portal: la data més recent és 2026-12-16, però 8 de 50 seccions amb data són d'abans del 2019
- **Barberà de la Conca** (43021) · https://seu-e.cat/ca/web/barberadelaconca/govern-obert-i-transparencia
  184 documents, 96 amb text, 21 per OCR · planejament-rpuc 56
  portal: la data més recent és 2026-12-13, però 8 de 37 seccions amb data són d'abans del 2019
- **Barberà del Vallès** (08252) · https://seu-e.cat/ca/web/barberadelvalles/govern-obert-i-transparencia
  3605 documents, 2039 amb text, 279 per OCR, **25 pàgines pendents** · convocatories-personal 488, resultats-personal 416, actes-de-ple 209, planejament-rpuc 173, ordenances-reguladores 134
  portal: la data més recent és 2026-12-18, però 11 de 120 seccions amb data són d'abans del 2019
- **Barcelona** (08019) · https://seuelectronica.ajuntament.barcelona.cat/ca
  638 documents, 215 amb text, 107 per OCR · planejament-rpuc 215
  portal: cap secció no declara data d'actualització
- **Baronia de Rialb** (25042) · https://seu-e.cat/ca/web/labaroniaderialb/govern-obert-i-transparencia
  451 documents, 347 amb text, 74 per OCR · actes-de-ple 97, planejament-rpuc 83, ordenances-reguladores 39, pressupost 19, convocatories-personal 17
  portal: la data més recent és 2026-12-13, però 4 de 34 seccions amb data són d'abans del 2019
- **Bàscara** (17016) · https://seu-e.cat/ca/web/bascara/govern-obert-i-transparencia
  215 documents, 78 amb text, 15 per OCR, **1 pàgines pendents** · planejament-rpuc 59
  portal: la data més recent és 2026-12-15, però 1 de 76 seccions amb data són d'abans del 2019
- **Bassella** (25044) · https://seu-e.cat/ca/web/bassella/govern-obert-i-transparencia
  806 documents, 693 amb text, 32 per OCR · actes-de-ple 160, pressupost 144, calendaris-padrons 128, planejament-rpuc 67, ordenances-reguladores 40
  portal: la data més recent és 2026-12-16, però 6 de 37 seccions amb data són d'abans del 2019
- **Batea** (43022) · https://seu-e.cat/ca/web/batea/govern-obert-i-transparencia
  276 documents, 172 amb text, 22 per OCR · planejament-rpuc 59
  portal: la data més recent és 2026-12-15, però 6 de 76 seccions amb data són d'abans del 2019
- **Bausen** (25045) · https://seu-e.cat/ca/web/bausen/govern-obert-i-transparencia
  295 documents, 110 amb text, 17 per OCR, **78 pàgines pendents** · planejament-rpuc 48, actes-de-ple 26, pressupost 20, calendaris-padrons 9, convocatories-personal 2
  portal: la data més recent és 2026-12-13, però 2 de 35 seccions amb data són d'abans del 2019
- **Begues** (08020) · https://seu-e.cat/ca/web/begues/govern-obert-i-transparencia
  186 documents, 135 amb text, 47 per OCR · planejament-rpuc 135
  portal: cap secció no declara data d'actualització
- **Begur** (17013) · https://seu-e.cat/ca/web/begur/govern-obert-i-transparencia
  2080 documents, 1203 amb text, 62 per OCR, **1 pàgines pendents** · actes-de-ple 222, ordenances-reguladores 222, pagina-sede 220, pressupost 110, planejament-rpuc 75
  portal: la data més recent és 2026-12-19, però 15 de 46 seccions amb data són d'abans del 2019
- **Belianes** (25046) · https://seu-e.cat/ca/web/belianes/govern-obert-i-transparencia
  608 documents, 582 amb text, 23 per OCR · calendaris-padrons 150, actes-de-ple 144, pressupost 109, planejament-rpuc 61, ordenances-reguladores 54
  portal: la data més recent és 2026-12-16, però 2 de 37 seccions amb data són d'abans del 2019
- **Bell-lloc d'Urgell** (25048) · https://seu-e.cat/ca/web/bell-llocdurgell/govern-obert-i-transparencia
  232 documents, 85 amb text, 22 per OCR · planejament-rpuc 81
  portal: la data més recent és 2026-12-15, però 24 de 52 seccions amb data són d'abans del 2019
- **Bellaguarda** (25170) · https://seu-e.cat/ca/web/bellaguarda/govern-obert-i-transparencia
  1092 documents, 963 amb text, 99 per OCR · calendaris-padrons 191, actes-de-ple 120, pressupost 101, planejament-rpuc 63, ordenances-reguladores 19
  portal: la data més recent és 2026-12-18, però 10 de 41 seccions amb data són d'abans del 2019
- **Bellcaire d'Empordà** (17018) · https://seu-e.cat/ca/web/bellcairedemporda/govern-obert-i-transparencia
  226 documents, 68 amb text, 18 per OCR · planejament-rpuc 61
  portal: la data més recent és 2026-12-13, però 6 de 79 seccions amb data són d'abans del 2019
- **Bellcaire d'Urgell** (25047) · https://seu-e.cat/ca/web/bellcairedurgell/govern-obert-i-transparencia
  641 documents, 602 amb text, 53 per OCR · pressupost 160, calendaris-padrons 145, actes-de-ple 105, planejament-rpuc 64, pagina-sede 57
  portal: la data més recent és 2026-12-16, però 9 de 40 seccions amb data són d'abans del 2019
- **Bellmunt d'Urgell** (25049) · https://seu-e.cat/ca/web/bellmuntdurgell/govern-obert-i-transparencia
  652 documents, 638 amb text, 20 per OCR · calendaris-padrons 188, pressupost 157, actes-de-ple 148, planejament-rpuc 57, ordenances-reguladores 25
  portal: la data més recent és 2026-12-16, però 2 de 37 seccions amb data són d'abans del 2019
- **Bellmunt del Priorat** (43023) · https://seu-e.cat/ca/web/bellmuntdelpriorat/govern-obert-i-transparencia
  316 documents, 250 amb text, 7 per OCR · planejament-rpuc 46
  portal: la data més recent és 2026-12-18, però 10 de 35 seccions amb data són d'abans del 2019
- **Bellprat** (08021) · https://seu-e.cat/ca/web/bellprat/govern-obert-i-transparencia
  287 documents, 259 amb text, 43 per OCR · planejament-rpuc 65, calendaris-padrons 35, pressupost 32, convenis-col-laboracio 5, convocatories-personal 4
  portal: la data més recent és 2026-12-17, però 0 de 76 seccions amb data són d'abans del 2019
- **Bellpuig** (25050) · https://seu-e.cat/ca/web/bellpuig/govern-obert-i-transparencia
  738 documents, 583 amb text, 25 per OCR, **1 pàgines pendents** · calendaris-padrons 186, actes-de-ple 126, planejament-rpuc 70, ordenances-fiscals 12
  portal: la data més recent és 2026-12-19, però 12 de 53 seccions amb data són d'abans del 2019
- **Bellvei** (43024) · https://seu-e.cat/ca/web/bellvei/govern-obert-i-transparencia
  2885 documents, 2560 amb text, 159 per OCR, **72 pàgines pendents** · pagina-sede 487, calendaris-padrons 291, pressupost 219, actes-de-ple 145, ordenances-reguladores 143
  portal: la data més recent és 2026-12-19, però 12 de 55 seccions amb data són d'abans del 2019
- **Bellver de Cerdanya** (25051) · https://seu-e.cat/ca/web/bellverdecerdanya/govern-obert-i-transparencia
  2752 documents, 2199 amb text, 126 per OCR, **64 pàgines pendents** · pagina-sede 329, pressupost 204, actes-de-ple 187, calendaris-padrons 178, ordenances-reguladores 168
  portal: la data més recent és 2026-12-19, però 4 de 36 seccions amb data són d'abans del 2019
- **Bellvís** (25052) · https://seu-e.cat/ca/web/bellvis/govern-obert-i-transparencia
  1002 documents, 886 amb text, 38 per OCR · pressupost 244, calendaris-padrons 186, actes-de-ple 127, ordenances-reguladores 88, planejament-rpuc 62
  portal: la data més recent és 2026-12-16, però 6 de 40 seccions amb data són d'abans del 2019
- **Benavent de Segrià** (25053) · https://seu-e.cat/ca/web/benaventdesegria/govern-obert-i-transparencia
  1495 documents, 1205 amb text, 46 per OCR · calendaris-padrons 205, actes-de-ple 167, pressupost 156, planejament-rpuc 76, ordenances-reguladores 61
  portal: la data més recent és 2026-12-17, però 24 de 54 seccions amb data són d'abans del 2019
- **Benifallet** (43025) · https://seu-e.cat/ca/web/benifallet/govern-obert-i-transparencia
  282 documents, 107 amb text, 18 per OCR · planejament-rpuc 55
  portal: la data més recent és 2026-12-13, però 0 de 100 seccions amb data són d'abans del 2019
- **Benissanet** (43026) · https://seu-e.cat/ca/web/benissanet/govern-obert-i-transparencia
  205 documents, 116 amb text, 21 per OCR · planejament-rpuc 55
  portal: la data més recent és 2026-12-15, però 13 de 57 seccions amb data són d'abans del 2019
- **Berga** (08022) · https://seu-e.cat/ca/web/berga/govern-obert-i-transparencia
  3037 documents, 2223 amb text, 102 per OCR, **39 pàgines pendents** · convocatories-personal 317, calendaris-padrons 291, actes-de-ple 286, resultats-personal 240, pressupost 199
  portal: la data més recent és 2026-12-17, però 14 de 59 seccions amb data són d'abans del 2019
- **Besalú** (17019) · https://seu-e.cat/ca/web/besalu/govern-obert-i-transparencia
  1425 documents, 816 amb text, 50 per OCR, **10 pàgines pendents** · actes-de-ple 151, ordenances-reguladores 96, pressupost 81, planejament-rpuc 66, convenis-col-laboracio 40
  portal: la data més recent és 2026-12-16, però 13 de 102 seccions amb data són d'abans del 2019
- **Bescanó** (17020) · https://seu-e.cat/ca/web/bescano/govern-obert-i-transparencia
  1586 documents, 839 amb text, 45 per OCR · actes-de-ple 162, ordenances-reguladores 75, planejament-rpuc 72, pressupost 63, calendaris-padrons 20
  portal: la data més recent és 2026-12-19, però 9 de 97 seccions amb data són d'abans del 2019
- **Beuda** (17021) · https://seu-e.cat/ca/web/beuda/govern-obert-i-transparencia
  987 documents, 321 amb text, 15 per OCR · actes-de-ple 69, planejament-rpuc 58, convenis-col-laboracio 30, convocatories-subvencions 15, ordenances-reguladores 13
  portal: la data més recent és 2026-12-18, però 1 de 42 seccions amb data són d'abans del 2019
- **Bigues i Riells del Fai** (08023) · https://seu-e.cat/ca/web/biguesiriells/govern-obert-i-transparencia
  2842 documents, 2108 amb text, 132 per OCR, **216 pàgines pendents** · convocatories-personal 243, resultats-personal 192, pressupost 146, planejament-rpuc 137, ordenances-reguladores 121
  portal: la data més recent és 2026-12-17, però 25 de 117 seccions amb data són d'abans del 2019
- **Biosca** (25055) · https://seu-e.cat/ca/web/biosca/govern-obert-i-transparencia
  649 documents, 467 amb text, 73 per OCR · actes-de-ple 125, pressupost 119, calendaris-padrons 107, planejament-rpuc 59, ordenances-reguladores 33
  portal: la data més recent és 2026-12-16, però 5 de 37 seccions amb data són d'abans del 2019
- **Bisbal d'Empordà** (17022) · https://seu-e.cat/ca/web/labisbaldemporda/govern-obert-i-transparencia
  202 documents, 70 amb text, 15 per OCR · planejament-rpuc 70
  portal: la data més recent és 2026-12-17, però 15 de 83 seccions amb data són d'abans del 2019
- **Bisbal de Montsant** (43027) · https://seu-e.cat/ca/web/labisbaldemontsant/govern-obert-i-transparencia
  415 documents, 320 amb text, 22 per OCR · actes-de-ple 48, planejament-rpuc 44, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 2
  portal: la data més recent és 2026-12-18, però 10 de 47 seccions amb data són d'abans del 2019
- **Bisbal del Penedès** (43028) · https://seu-e.cat/ca/web/labisbaldelpenedes/govern-obert-i-transparencia
  592 documents, 209 amb text, 72 per OCR, **131 pàgines pendents** · actes-de-ple 110, planejament-rpuc 75, convenis-col-laboracio 24
  portal: cap secció no declara data d'actualització
- **Biure** (17234) · https://seu-e.cat/ca/web/biure/govern-obert-i-transparencia
  1114 documents, 272 amb text, 12 per OCR, **8 pàgines pendents** · actes-de-ple 61, planejament-rpuc 52, calendaris-padrons 13, convocatories-personal 9, resultats-personal 8
  portal: la data més recent és 2026-12-18, però 1 de 36 seccions amb data són d'abans del 2019
- **Blancafort** (43029) · https://seu-e.cat/ca/web/blancafort/govern-obert-i-transparencia
  437 documents, 333 amb text, 28 per OCR, **12 pàgines pendents** · planejament-rpuc 51
  portal: la data més recent és 2026-12-13, però 1 de 74 seccions amb data són d'abans del 2019
- **Blanes** (17023) · https://seu-e.cat/ca/web/blanes/govern-obert-i-transparencia
  349 documents, 94 amb text, 8 per OCR · planejament-rpuc 94
  portal: cap secció no declara data d'actualització
- **Boadella i les Escaules** (17029) · https://seu-e.cat/ca/web/boadellailesescaules/govern-obert-i-transparencia
  1264 documents, 469 amb text, 37 per OCR · actes-de-ple 119, planejament-rpuc 55, pressupost 51, calendaris-padrons 24, ordenances-reguladores 24
  portal: la data més recent és 2026-12-18, però 1 de 35 seccions amb data són d'abans del 2019
- **Bolvir** (17024) · https://seu-e.cat/ca/web/bolvir/govern-obert-i-transparencia
  691 documents, 140 amb text, 35 per OCR, **25 pàgines pendents** · planejament-rpuc 90
  portal: la data més recent és 2026-12-13, però 9 de 91 seccions amb data són d'abans del 2019
- **Bonastre** (43030) · https://seu-e.cat/ca/web/bonastre/govern-obert-i-transparencia
  213 documents, 122 amb text, 47 per OCR · planejament-rpuc 46
  portal: la data més recent és 2026-12-13, però 3 de 52 seccions amb data són d'abans del 2019
- **Bòrdes** (25057) · https://seu-e.cat/ca/web/esbordes/govern-obert-i-transparencia
  616 documents, 424 amb text, 55 per OCR, **78 pàgines pendents** · pressupost 108, calendaris-padrons 106, actes-de-ple 96, planejament-rpuc 54, ordenances-reguladores 32
  portal: la data més recent és 2026-12-16, però 2 de 33 seccions amb data són d'abans del 2019
- **Bordils** (17025) · https://seu-e.cat/ca/web/bordils/govern-obert-i-transparencia
  1553 documents, 1028 amb text, 22 per OCR, **2 pàgines pendents** · actes-de-ple 248, pressupost 100, calendaris-padrons 61, planejament-rpuc 61, ordenances-reguladores 48
  portal: la data més recent és 2026-12-17, però 7 de 77 seccions amb data són d'abans del 2019
- **Borges Blanques** (25058) · https://seu-e.cat/ca/web/lesborgesblanques/govern-obert-i-transparencia
  226 documents, 88 amb text, 11 per OCR · planejament-rpuc 88
  portal: cap secció no declara data d'actualització
- **Borges del Camp** (43031) · https://seu-e.cat/ca/web/lesborgesdelcamp/govern-obert-i-transparencia
  1255 documents, 813 amb text, 38 per OCR, **35 pàgines pendents** · pressupost 254, actes-de-ple 98, ordenances-reguladores 69, calendaris-padrons 68, convocatories-personal 56
  portal: la data més recent és 2026-12-16, però 9 de 59 seccions amb data són d'abans del 2019
- **Borrassà** (17026) · https://seu-e.cat/ca/web/borrassa/govern-obert-i-transparencia
  277 documents, 66 amb text, 18 per OCR · planejament-rpuc 66
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Borredà** (08024) · https://seu-e.cat/ca/web/borreda/govern-obert-i-transparencia
  672 documents, 624 amb text, 84 per OCR · pagina-sede 134, actes-de-ple 120, pressupost 101, planejament-rpuc 64, calendaris-padrons 54
  portal: la data més recent és 2026-12-16, però 1 de 81 seccions amb data són d'abans del 2019
- **Bossòst** (25059) · https://seu-e.cat/ca/web/bossost/govern-obert-i-transparencia
  867 documents, 559 amb text, 22 per OCR, **78 pàgines pendents** · calendaris-padrons 139, pressupost 139, actes-de-ple 106, ordenances-reguladores 63, planejament-rpuc 52
  portal: la data més recent és 2026-12-16, però 2 de 34 seccions amb data són d'abans del 2019
- **Bot** (43032) · https://seu-e.cat/ca/web/bot/govern-obert-i-transparencia
  263 documents, 188 amb text, 21 per OCR · planejament-rpuc 54
  portal: la data més recent és 2026-12-13, però 12 de 79 seccions amb data són d'abans del 2019
- **Botarell** (43033) · https://seu-e.cat/ca/web/botarell/govern-obert-i-transparencia
  164 documents, 80 amb text, 26 per OCR · planejament-rpuc 56
  portal: la data més recent és 2026-12-15, però 5 de 46 seccions amb data són d'abans del 2019
- **Bovera** (25056) · https://seu-e.cat/ca/web/bovera/govern-obert-i-transparencia
  989 documents, 894 amb text, 13 per OCR · calendaris-padrons 136, actes-de-ple 118, pressupost 107, planejament-rpuc 57, ordenances-reguladores 16
  portal: la data més recent és 2026-12-18, però 8 de 38 seccions amb data són d'abans del 2019
- **Bràfim** (43034) · https://seu-e.cat/ca/web/brafim/govern-obert-i-transparencia
  240 documents, 99 amb text, 28 per OCR · planejament-rpuc 63
  portal: la data més recent és 2026-12-13, però 5 de 51 seccions amb data són d'abans del 2019
- **Breda** (17027) · https://seu-e.cat/ca/web/breda/govern-obert-i-transparencia
  2929 documents, 1082 amb text, 122 per OCR, **92 pàgines pendents** · actes-de-ple 139, ordenances-reguladores 120, pressupost 83, planejament-rpuc 56, convenis-col-laboracio 55
  portal: la data més recent és 2026-12-17, però 9 de 60 seccions amb data són d'abans del 2019
- **Bruc** (08025) · https://seu-e.cat/ca/web/elbruc/govern-obert-i-transparencia
  2239 documents, 1275 amb text, 179 per OCR, **50 pàgines pendents** · actes-de-ple 175, ordenances-reguladores 154, calendaris-padrons 87, planejament-rpuc 77, ordenances-fiscals 70
  portal: la data més recent és 2026-12-19, però 1 de 104 seccions amb data són d'abans del 2019
- **Brull** (08026) · https://seu-e.cat/ca/web/elbrull/govern-obert-i-transparencia
  1582 documents, 1217 amb text, 405 per OCR · actes-de-ple 216, pressupost 179, planejament-rpuc 123, ordenances-reguladores 89, calendaris-padrons 54
  portal: la data més recent és 2026-12-18, però 0 de 106 seccions amb data són d'abans del 2019
- **Brunyola i Sant Martí Sapresa** (17028) · https://seu-e.cat/ca/web/brunyola/govern-obert-i-transparencia
  976 documents, 605 amb text, 31 per OCR, **20 pàgines pendents** · actes-de-ple 138, pressupost 104, ordenances-reguladores 103, calendaris-padrons 65, planejament-rpuc 65
  portal: la data més recent és 2026-12-13, però 20 de 91 seccions amb data són d'abans del 2019
- **Cabacés** (43035) · https://seu-e.cat/ca/web/cabaces/govern-obert-i-transparencia
  252 documents, 124 amb text, 12 per OCR · planejament-rpuc 44, convocatories-personal 19, resultats-personal 17, ordenances-reguladores 12, pressupost 11
  portal: la data més recent és 2026-12-13, però 11 de 48 seccions amb data són d'abans del 2019
- **Cabanabona** (25060) · https://seu-e.cat/ca/web/cabanabona/govern-obert-i-transparencia
  880 documents, 747 amb text, 121 per OCR · calendaris-padrons 115, actes-de-ple 106, pressupost 77, planejament-rpuc 53, ordenances-reguladores 19
  portal: la data més recent és 2026-12-18, però 6 de 43 seccions amb data són d'abans del 2019
- **Cabanelles** (17031) · https://seu-e.cat/ca/web/cabanelles/govern-obert-i-transparencia
  262 documents, 83 amb text, 19 per OCR · planejament-rpuc 62
  portal: la data més recent és 2026-12-13, però 0 de 71 seccions amb data són d'abans del 2019
- **Cabanes** (17030) · https://seu-e.cat/ca/web/cabanes/govern-obert-i-transparencia
  234 documents, 55 amb text, 5 per OCR · planejament-rpuc 54
  portal: la data més recent és 2026-12-15, però 6 de 38 seccions amb data són d'abans del 2019
- **Cabanyes** (08027) · https://seu-e.cat/ca/web/lescabanyes/govern-obert-i-transparencia
  298 documents, 171 amb text, 49 per OCR · planejament-rpuc 137
  portal: la data més recent és 2026-12-15, però 0 de 87 seccions amb data són d'abans del 2019
- **Cabó** (25061) · https://seu-e.cat/ca/web/cabo/govern-obert-i-transparencia
  496 documents, 392 amb text, 25 per OCR · calendaris-padrons 104, actes-de-ple 92, pressupost 78, planejament-rpuc 60, convenis-col-laboracio 22
  portal: la data més recent és 2026-12-16, però 17 de 43 seccions amb data són d'abans del 2019
- **Cabra del Camp** (43036) · https://seu-e.cat/ca/web/cabradelcamp/govern-obert-i-transparencia
  193 documents, 85 amb text, 25 per OCR, **1 pàgines pendents** · planejament-rpuc 56
  portal: la data més recent és 2026-12-15, però 9 de 48 seccions amb data són d'abans del 2019
- **Cabrera d'Anoia** (08028) · https://seu-e.cat/ca/web/cabreradanoia/govern-obert-i-transparencia
  235 documents, 70 amb text, 11 per OCR · planejament-rpuc 68
  portal: la data més recent és 2026-12-15, però 0 de 95 seccions amb data són d'abans del 2019
- **Cabrera de Mar** (08029) · https://seu-e.cat/ca/web/cabrerademar/govern-obert-i-transparencia
  1451 documents, 1267 amb text, 224 per OCR, **1 pàgines pendents** · pressupost 271, ordenances-reguladores 207, planejament-rpuc 138, actes-de-ple 130, calendaris-padrons 78
  portal: la data més recent és 2026-12-19, però 12 de 109 seccions amb data són d'abans del 2019
- **Cabrils** (08030) · https://seu-e.cat/ca/web/cabrils/govern-obert-i-transparencia
  229 documents, 141 amb text, 36 per OCR · planejament-rpuc 141
  portal: cap secció no declara data d'actualització
- **Cadaqués** (17032) · https://seu-e.cat/ca/web/cadaques/govern-obert-i-transparencia
  2163 documents, 712 amb text, 47 per OCR · convocatories-personal 138, actes-de-ple 124, resultats-personal 100, ordenances-reguladores 81, planejament-rpuc 70
  portal: la data més recent és 2026-12-16, però 1 de 83 seccions amb data són d'abans del 2019
- **Calaf** (08031) · https://seu-e.cat/ca/web/calaf/govern-obert-i-transparencia
  2648 documents, 1342 amb text, 186 per OCR, **178 pàgines pendents** · actes-de-ple 190, pagina-sede 162, ordenances-reguladores 129, planejament-rpuc 81, pressupost 77
  portal: la data més recent és 2026-12-17, però 18 de 104 seccions amb data són d'abans del 2019
- **Calafell** (43037) · https://seu-e.cat/ca/web/calafell/govern-obert-i-transparencia
  5271 documents, 2433 amb text, 94 per OCR, **5 pàgines pendents** · convocatories-personal 501, resultats-personal 342, pressupost 301, ordenances-reguladores 267, actes-de-ple 237
  portal: la data més recent és 2026-12-18, però 0 de 133 seccions amb data són d'abans del 2019
- **Calders** (08034) · https://seu-e.cat/ca/web/calders/govern-obert-i-transparencia
  1165 documents, 805 amb text, 136 per OCR · actes-de-ple 173, pressupost 161, ordenances-reguladores 133, convocatories-personal 69, planejament-rpuc 60
  portal: la data més recent és 2026-12-16, però 0 de 82 seccions amb data són d'abans del 2019
- **Caldes d'Estrac** (08032) · https://seu-e.cat/ca/web/caldetes/govern-obert-i-transparencia
  2270 documents, 1713 amb text, 128 per OCR, **273 pàgines pendents** · pagina-sede 286, pressupost 183, planejament-rpuc 131, ordenances-reguladores 124, convocatories-personal 63
  portal: la data més recent és 2026-12-17, però 1 de 48 seccions amb data són d'abans del 2019
- **Caldes de Malavella** (17033) · https://seu-e.cat/ca/web/caldesdemalavella/govern-obert-i-transparencia
  388 documents, 76 amb text, 24 per OCR · planejament-rpuc 76
  portal: cap secció no declara data d'actualització
- **Caldes de Montbui** (08033) · https://seu-e.cat/ca/web/caldesdemontbui/govern-obert-i-transparencia
  545 documents, 486 amb text, 46 per OCR · planejament-rpuc 136, pagina-web 8
  portal: la data més recent és 2026-12-19, però 3 de 107 seccions amb data són d'abans del 2019
- **Calella** (08035) · https://seu-e.cat/ca/web/calella/govern-obert-i-transparencia
  287 documents, 135 amb text, 38 per OCR · planejament-rpuc 135
  portal: cap secció no declara data d'actualització
- **Calldetenes** (08037) · https://seu-e.cat/ca/web/calldetenes/govern-obert-i-transparencia
  2212 documents, 2063 amb text, 302 per OCR · pressupost 237, pagina-web 229, actes-de-ple 185, ordenances-reguladores 145, convocatories-personal 140
  portal: la data més recent és 2026-12-19, però 4 de 61 seccions amb data són d'abans del 2019
- **Callús** (08038) · https://seu-e.cat/ca/web/callus/govern-obert-i-transparencia
  1840 documents, 1123 amb text, 182 per OCR · actes-de-ple 228, pressupost 196, ordenances-reguladores 136, planejament-rpuc 98, convenis-col-laboracio 80
  portal: la data més recent és 2026-12-17, però 0 de 98 seccions amb data són d'abans del 2019
- **Calonge de Segarra** (08036) · https://seu-e.cat/ca/web/calongedesegarra/govern-obert-i-transparencia
  147 documents, 87 amb text, 10 per OCR · planejament-rpuc 71, pagina-web 16
  portal: la data més recent és 2026-12-13, però 0 de 100 seccions amb data són d'abans del 2019
- **Calonge i Sant Antoni** (17034) · https://seu-e.cat/ca/web/calonge/govern-obert-i-transparencia
  437 documents, 80 amb text, 19 per OCR, **4 pàgines pendents** · planejament-rpuc 80
  portal: cap secció no declara data d'actualització
- **Camarasa** (25062) · https://seu-e.cat/ca/web/camarasa/govern-obert-i-transparencia
  601 documents, 544 amb text, 74 per OCR · actes-de-ple 192, calendaris-padrons 175, ordenances-reguladores 79, planejament-rpuc 68, pagina-sede 13
  portal: la data més recent és 2026-12-16, però 7 de 37 seccions amb data són d'abans del 2019
- **Camarles** (43903) · https://seu-e.cat/ca/web/camarles/govern-obert-i-transparencia
  287 documents, 83 amb text, 19 per OCR · planejament-rpuc 58
  portal: la data més recent és 2026-12-15, però 13 de 51 seccions amb data són d'abans del 2019
- **Cambrils** (43038) · https://seu-e.cat/ca/web/cambrils/govern-obert-i-transparencia
  451 documents, 105 amb text, 20 per OCR · planejament-rpuc 105
  portal: cap secció no declara data d'actualització
- **Camós** (17035) · https://seu-e.cat/ca/web/camos/govern-obert-i-transparencia
  272 documents, 62 amb text, 20 per OCR · planejament-rpuc 61
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Campdevànol** (17036) · https://seu-e.cat/ca/web/campdevanol/govern-obert-i-transparencia
  1278 documents, 570 amb text, 77 per OCR, **56 pàgines pendents** · actes-de-ple 141, pressupost 80, ordenances-reguladores 75, planejament-rpuc 68, convenis-col-laboracio 63
  portal: la data més recent és 2026-12-16, però 5 de 39 seccions amb data són d'abans del 2019
- **Campelles** (17037) · https://seu-e.cat/ca/web/campelles/govern-obert-i-transparencia
  1327 documents, 380 amb text, 31 per OCR, **9 pàgines pendents** · actes-de-ple 105, planejament-rpuc 57, convenis-col-laboracio 27, calendaris-padrons 21, ordenances-reguladores 20
  portal: la data més recent és 2026-12-18, però 13 de 52 seccions amb data són d'abans del 2019
- **Campins** (08039) · https://seu-e.cat/ca/web/campins/govern-obert-i-transparencia
  734 documents, 687 amb text, 201 per OCR · planejament-rpuc 188, pressupost 128, actes-de-ple 118, ordenances-reguladores 66, calendaris-padrons 64
  portal: la data més recent és 2026-12-13, però 16 de 56 seccions amb data són d'abans del 2019
- **Campllong** (17038) · https://seu-e.cat/ca/web/campllong/govern-obert-i-transparencia
  244 documents, 119 amb text, 20 per OCR, **1 pàgines pendents** · planejament-rpuc 67
  portal: la data més recent és 2026-12-13, però 1 de 60 seccions amb data són d'abans del 2019
- **Camprodon** (17039) · https://seu-e.cat/ca/web/camprodon/govern-obert-i-transparencia
  214 documents, 71 amb text, 16 per OCR · planejament-rpuc 60
  portal: la data més recent és 2026-12-15, però 12 de 44 seccions amb data són d'abans del 2019
- **Canejan** (25063) · https://seu-e.cat/ca/web/canejan/govern-obert-i-transparencia
  473 documents, 315 amb text, 9 per OCR, **78 pàgines pendents** · calendaris-padrons 107, pressupost 106, planejament-rpuc 46, actes-de-ple 16, ordenances-reguladores 16
  portal: la data més recent és 2026-12-16, però 3 de 34 seccions amb data són d'abans del 2019
- **Canet d'Adri** (17040) · https://seu-e.cat/ca/web/canetdadri/govern-obert-i-transparencia
  237 documents, 111 amb text, 21 per OCR · planejament-rpuc 56
  portal: la data més recent és 2026-12-13, però 2 de 104 seccions amb data són d'abans del 2019
- **Canet de Mar** (08040) · https://seu-e.cat/ca/web/canetdemar/govern-obert-i-transparencia
  264 documents, 136 amb text, 31 per OCR · planejament-rpuc 136
  portal: cap secció no declara data d'actualització
- **Canonja** (43907) · https://seu-e.cat/ca/web/lacanonja/govern-obert-i-transparencia
  338 documents, 97 amb text, 11 per OCR, **1 pàgines pendents** · planejament-rpuc 97
  portal: cap secció no declara data d'actualització
- **Canovelles** (08041) · https://seu-e.cat/ca/web/canovelles/govern-obert-i-transparencia
  212 documents, 131 amb text, 44 per OCR · planejament-rpuc 129, pagina-web 2
  portal: cap secció no declara data d'actualització
- **Cànoves i Samalús** (08042) · https://seu-e.cat/ca/web/canovesisamalus/govern-obert-i-transparencia
  1613 documents, 1291 amb text, 170 per OCR, **1 pàgines pendents** · planejament-rpuc 201, actes-de-ple 124, pressupost 109, ordenances-reguladores 78, convocatories-personal 51
  portal: la data més recent és 2026-12-17, però 14 de 61 seccions amb data són d'abans del 2019
- **Cantallops** (17041) · https://seu-e.cat/ca/web/cantallops/govern-obert-i-transparencia
  408 documents, 278 amb text, 71 per OCR · actes-de-ple 132, planejament-rpuc 56, pressupost 27, calendaris-padrons 22, convenis-col-laboracio 11
  portal: la data més recent és 2026-12-13, però 43 de 72 seccions amb data són d'abans del 2019
- **Canyelles** (08043) · https://seu-e.cat/ca/web/canyelles/govern-obert-i-transparencia
  223 documents, 140 amb text, 32 per OCR · planejament-rpuc 140
  portal: la data més recent és 2026-12-19, però 10 de 59 seccions amb data són d'abans del 2019
- **Capafonts** (43039) · https://seu-e.cat/ca/web/capafonts/govern-obert-i-transparencia
  887 documents, 699 amb text, 18 per OCR · pressupost 113, actes-de-ple 97, planejament-rpuc 47, calendaris-padrons 38, convocatories-personal 22
  portal: la data més recent és 2026-12-18, però 4 de 42 seccions amb data són d'abans del 2019
- **Capçanes** (43040) · https://seu-e.cat/ca/web/capcanes/govern-obert-i-transparencia
  291 documents, 214 amb text, 38 per OCR · planejament-rpuc 47
  portal: la data més recent és 2026-12-13, però 1 de 66 seccions amb data són d'abans del 2019
- **Capellades** (08044) · https://seu-e.cat/ca/web/capellades/govern-obert-i-transparencia
  416 documents, 101 amb text, 18 per OCR · planejament-rpuc 101
  portal: la data més recent és 2026-12-19, però 0 de 117 seccions amb data són d'abans del 2019
- **Capmany** (17042) · https://seu-e.cat/ca/web/capmany/govern-obert-i-transparencia
  209 documents, 68 amb text, 22 per OCR · planejament-rpuc 66
  portal: la data més recent és 2026-12-13, però 2 de 38 seccions amb data són d'abans del 2019
- **Capolat** (08045) · https://seu-e.cat/ca/web/capolat/govern-obert-i-transparencia
  850 documents, 779 amb text, 90 per OCR · pressupost 111, actes-de-ple 99, planejament-rpuc 66, calendaris-padrons 51, ordenances-reguladores 27
  portal: la data més recent és 2026-12-17, però 0 de 92 seccions amb data són d'abans del 2019
- **Cardedeu** (08046) · https://seu-e.cat/ca/web/cardedeu/govern-obert-i-transparencia
  1349 documents, 1221 amb text, 139 per OCR, **199 pàgines pendents** · ordenances-reguladores 461, actes-de-ple 219, planejament-rpuc 153, calendaris-padrons 74, ordenances-fiscals 17
  portal: la data més recent és 2026-12-19, però 9 de 97 seccions amb data són d'abans del 2019
- **Cardona** (08047) · https://seu-e.cat/ca/web/cardona/govern-obert-i-transparencia
  2478 documents, 1829 amb text, 252 per OCR, **115 pàgines pendents** · pressupost 198, pagina-sede 180, ordenances-reguladores 178, actes-de-ple 153, convocatories-personal 129
  portal: la data més recent és 2026-12-19, però 0 de 95 seccions amb data són d'abans del 2019
- **Carme** (08048) · https://seu-e.cat/ca/web/carme/govern-obert-i-transparencia
  228 documents, 83 amb text, 14 per OCR, **1 pàgines pendents** · planejament-rpuc 71
  portal: la data més recent és 2026-12-13, però 0 de 101 seccions amb data són d'abans del 2019
- **Caseres** (43041) · https://seu-e.cat/ca/web/caseres/govern-obert-i-transparencia
  1441 documents, 1117 amb text, 39 per OCR, **12 pàgines pendents** · pressupost 232, actes-de-ple 154, planejament-rpuc 52, calendaris-padrons 47, ordenances-reguladores 43
  portal: la data més recent és 2026-12-18, però 4 de 75 seccions amb data són d'abans del 2019
- **Cassà de la Selva** (17044) · https://seu-e.cat/ca/web/cassadelaselva/govern-obert-i-transparencia
  210 documents, 69 amb text, 20 per OCR, **1 pàgines pendents** · planejament-rpuc 64
  portal: la data més recent és 2026-12-15, però 11 de 74 seccions amb data són d'abans del 2019
- **Casserres** (08049) · https://seu-e.cat/ca/web/casserres/govern-obert-i-transparencia
  327 documents, 135 amb text, 33 per OCR · planejament-rpuc 79
  portal: la data més recent és 2026-12-15, però 7 de 98 seccions amb data són d'abans del 2019
- **Castell d'Aro, Platja d'Aro i s'Agaró** (17048) · https://seu-e.cat/ca/web/castellplatjadaro/govern-obert-i-transparencia
  324 documents, 75 amb text, 13 per OCR · planejament-rpuc 75
  portal: cap secció no declara data d'actualització
- **Castell de l'Areny** (08057) · https://seu-e.cat/ca/web/castelldelareny/govern-obert-i-transparencia
  714 documents, 631 amb text, 88 per OCR · pressupost 77, planejament-rpuc 64, actes-de-ple 59, calendaris-padrons 38, convocatories-personal 32
  portal: la data més recent és 2026-12-18, però 1 de 90 seccions amb data són d'abans del 2019
- **Castell de Mur** (25904) · https://seu-e.cat/ca/web/castelldemur/govern-obert-i-transparencia
  572 documents, 533 amb text, 16 per OCR · actes-de-ple 151, calendaris-padrons 106, pressupost 97, pagina-sede 59, planejament-rpuc 51
  portal: la data més recent és 2026-12-16, però 1 de 33 seccions amb data són d'abans del 2019
- **Castellar de la Ribera** (25064) · https://seu-e.cat/ca/web/castellardelaribera/govern-obert-i-transparencia
  109 documents, 77 amb text, 11 per OCR · planejament-rpuc 64, pagina-web 13
  portal: la data més recent és 2026-12-13, però 2 de 35 seccions amb data són d'abans del 2019
- **Castellar de n'Hug** (08052) · https://seu-e.cat/ca/web/castellardenhug/govern-obert-i-transparencia
  1006 documents, 772 amb text, 156 per OCR · pressupost 135, actes-de-ple 77, planejament-rpuc 75, convocatories-personal 47, calendaris-padrons 40
  portal: la data més recent és 2026-12-18, però 2 de 88 seccions amb data són d'abans del 2019
- **Castellar del Riu** (08050) · https://seu-e.cat/ca/web/castellardelriu/govern-obert-i-transparencia
  350 documents, 316 amb text, 75 per OCR · pressupost 85, actes-de-ple 60, planejament-rpuc 60, calendaris-padrons 39, ordenances-reguladores 24
  portal: la data més recent és 2026-12-16, però 0 de 84 seccions amb data són d'abans del 2019
- **Castellar del Vallès** (08051) · https://seu-e.cat/ca/web/castellardelvalles/govern-obert-i-transparencia
  361 documents, 170 amb text, 40 per OCR · planejament-rpuc 170
  portal: cap secció no declara data d'actualització
- **Castellbell i el Vilar** (08053) · https://seu-e.cat/ca/web/castellbellielvilar/govern-obert-i-transparencia
  3163 documents, 2068 amb text, 345 per OCR, **8 pàgines pendents** · pagina-sede 233, convocatories-personal 213, pressupost 197, actes-de-ple 191, ordenances-reguladores 178
  portal: la data més recent és 2026-12-17, però 0 de 114 seccions amb data són d'abans del 2019
- **Castellbisbal** (08054) · https://seu-e.cat/ca/web/castellbisbal/govern-obert-i-transparencia
  519 documents, 141 amb text, 37 per OCR · planejament-rpuc 141
  portal: cap secció no declara data d'actualització
- **Castellcir** (08055) · https://seu-e.cat/ca/web/castellcir/govern-obert-i-transparencia
  173 documents, 116 amb text, 29 per OCR · planejament-rpuc 100
  portal: la data més recent és 2026-12-13, però 1 de 82 seccions amb data són d'abans del 2019
- **Castelldans** (25067) · https://seu-e.cat/ca/web/castelldans/govern-obert-i-transparencia
  156 documents, 92 amb text, 10 per OCR · planejament-rpuc 59
  portal: la data més recent és 2026-12-14, però 9 de 40 seccions amb data són d'abans del 2019
- **Castelldefels** (08056) · https://seu-e.cat/ca/web/castelldefels/govern-obert-i-transparencia
  380 documents, 126 amb text, 39 per OCR · planejament-rpuc 126
  portal: cap secció no declara data d'actualització
- **Castellet i la Gornal** (08058) · https://seu-e.cat/ca/web/castelletilagornal/govern-obert-i-transparencia
  349 documents, 182 amb text, 43 per OCR, **3 pàgines pendents** · planejament-rpuc 137
  portal: la data més recent és 2026-12-15, però 1 de 54 seccions amb data són d'abans del 2019
- **Castellfollit de la Roca** (17046) · https://seu-e.cat/ca/web/castellfollitdelaroca/govern-obert-i-transparencia
  318 documents, 168 amb text, 35 per OCR · planejament-rpuc 65
  portal: la data més recent és 2026-12-14, però 4 de 95 seccions amb data són d'abans del 2019
- **Castellfollit de Riubregós** (08060) · https://seu-e.cat/ca/web/castellfollitderiubregos/govern-obert-i-transparencia
  163 documents, 160 amb text, 21 per OCR · planejament-rpuc 67, pressupost 25, calendaris-padrons 22, actes-de-ple 17, ordenances-reguladores 11
  portal: la data més recent és 2026-12-13, però 0 de 99 seccions amb data són d'abans del 2019
- **Castellfollit del Boix** (08059) · https://seu-e.cat/ca/web/castellfollitdelboix/govern-obert-i-transparencia
  233 documents, 68 amb text, 15 per OCR · planejament-rpuc 68
  portal: la data més recent és 2026-12-13, però 0 de 104 seccions amb data són d'abans del 2019
- **Castellgalí** (08061) · https://seu-e.cat/ca/web/castellgali/govern-obert-i-transparencia
  369 documents, 117 amb text, 20 per OCR · planejament-rpuc 78
  portal: la data més recent és 2026-12-15, però 0 de 106 seccions amb data són d'abans del 2019
- **Castellnou de Bages** (08062) · https://seu-e.cat/ca/web/castellnoudebages/govern-obert-i-transparencia
  1860 documents, 1238 amb text, 222 per OCR · pressupost 150, actes-de-ple 136, ordenances-reguladores 118, planejament-rpuc 80, convocatories-personal 63
  portal: la data més recent és 2026-12-16, però 0 de 94 seccions amb data són d'abans del 2019
- **Castellnou de Seana** (25068) · https://seu-e.cat/ca/web/castellnoudeseana/govern-obert-i-transparencia
  114 documents, 62 amb text, 13 per OCR · planejament-rpuc 61
  portal: la data més recent és 2026-12-13, però 7 de 38 seccions amb data són d'abans del 2019
- **Castelló d'Empúries** (17047) · https://seu-e.cat/ca/web/castellodempuries/govern-obert-i-transparencia
  330 documents, 79 amb text, 14 per OCR · planejament-rpuc 79
  portal: cap secció no declara data d'actualització
- **Castelló de Farfanya** (25069) · https://seu-e.cat/ca/web/castellodefarfanya/govern-obert-i-transparencia
  755 documents, 734 amb text, 77 per OCR · pressupost 164, calendaris-padrons 141, actes-de-ple 96, pagina-sede 72, planejament-rpuc 59
  portal: la data més recent és 2026-12-16, però 11 de 44 seccions amb data són d'abans del 2019
- **Castellolí** (08063) · https://seu-e.cat/ca/web/castelloli/govern-obert-i-transparencia
  319 documents, 107 amb text, 23 per OCR · planejament-rpuc 79
  portal: la data més recent és 2026-12-13, però 1 de 102 seccions amb data són d'abans del 2019
- **Castellserà** (25070) · https://seu-e.cat/ca/web/castellsera/govern-obert-i-transparencia
  116 documents, 78 amb text, 12 per OCR · planejament-rpuc 65, pagina-sede 11
  portal: la data més recent és 2026-12-16, però 5 de 40 seccions amb data són d'abans del 2019
- **Castellterçol** (08064) · https://seu-e.cat/ca/web/castelltercol/govern-obert-i-transparencia
  1609 documents, 948 amb text, 188 per OCR · actes-de-ple 164, planejament-rpuc 115, pressupost 85, ordenances-reguladores 63, convenis-col-laboracio 42
  portal: la data més recent és 2026-12-16, però 1 de 110 seccions amb data són d'abans del 2019
- **Castellvell del Camp** (43042) · https://seu-e.cat/ca/web/castellvelldelcamp/govern-obert-i-transparencia
  1299 documents, 1077 amb text, 110 per OCR, **24 pàgines pendents** · pressupost 210, ordenances-reguladores 171, actes-de-ple 133, convocatories-personal 62, calendaris-padrons 59
  portal: la data més recent és 2026-12-16, però 15 de 55 seccions amb data són d'abans del 2019
- **Castellví de la Marca** (08065) · https://seu-e.cat/ca/web/castellvidelamarca/govern-obert-i-transparencia
  1457 documents, 1204 amb text, 104 per OCR, **11 pàgines pendents** · pressupost 246, planejament-rpuc 132, ordenances-reguladores 110, actes-de-ple 100, convocatories-personal 74
  portal: la data més recent és 2026-12-17, però 6 de 85 seccions amb data són d'abans del 2019
- **Castellví de Rosanes** (08066) · https://seu-e.cat/ca/web/castellviderosanes/govern-obert-i-transparencia
  429 documents, 152 amb text, 43 per OCR, **4 pàgines pendents** · planejament-rpuc 143
  portal: la data més recent és 2026-12-15, però 14 de 102 seccions amb data són d'abans del 2019
- **Catllar** (43043) · https://seu-e.cat/ca/web/elcatllar/govern-obert-i-transparencia
  232 documents, 60 amb text, 23 per OCR · planejament-rpuc 60
  portal: la data més recent és 2026-12-19, però 0 de 60 seccions amb data són d'abans del 2019
- **Cava** (25071) · https://seu-e.cat/ca/web/cava/govern-obert-i-transparencia
  376 documents, 339 amb text, 24 per OCR · calendaris-padrons 97, pressupost 58, planejament-rpuc 46, pagina-sede 45, actes-de-ple 44
  portal: la data més recent és 2026-12-16, però 7 de 34 seccions amb data són d'abans del 2019
- **Cellera de Ter** (17189) · https://seu-e.cat/ca/web/lacelleradeter/govern-obert-i-transparencia
  564 documents, 317 amb text, 28 per OCR, **3 pàgines pendents** · planejament-rpuc 60
  portal: la data més recent és 2026-12-15, però 1 de 109 seccions amb data són d'abans del 2019
- **Celrà** (17049) · https://seu-e.cat/ca/web/celra/govern-obert-i-transparencia
  133 documents, 50 amb text, 14 per OCR · planejament-rpuc 50
  portal: la data més recent és 2026-12-19, però 10 de 85 seccions amb data són d'abans del 2019
- **Centelles** (08067) · https://seu-e.cat/ca/web/centelles/govern-obert-i-transparencia
  2860 documents, 2686 amb text, 543 per OCR, **3 pàgines pendents** · pagina-web 492, pressupost 323, ordenances-reguladores 193, planejament-rpuc 169, convocatories-personal 154
  portal: la data més recent és 2026-12-18, però 28 de 69 seccions amb data són d'abans del 2019
- **Cercs** (08268) · https://seu-e.cat/ca/web/cercs/govern-obert-i-transparencia
  349 documents, 90 amb text, 8 per OCR · planejament-rpuc 82
  portal: la data més recent és 2026-12-15, però 2 de 83 seccions amb data són d'abans del 2019
- **Cerdanyola del Vallès** (08266) · https://seu-e.cat/ca/web/cerdanyoladelvalles/govern-obert-i-transparencia
  439 documents, 178 amb text, 39 per OCR · planejament-rpuc 178
  portal: cap secció no declara data d'actualització
- **Cervelló** (08068) · https://seu-e.cat/ca/web/cervello/govern-obert-i-transparencia
  341 documents, 136 amb text, 47 per OCR, **3 pàgines pendents** · planejament-rpuc 133, pagina-sede 3
  portal: cap secció no declara data d'actualització
- **Cervera** (25072) · https://seu-e.cat/ca/web/cervera/govern-obert-i-transparencia
  376 documents, 82 amb text, 13 per OCR · planejament-rpuc 82
  portal: cap secció no declara data d'actualització
- **Cervià de les Garrigues** (25073) · https://seu-e.cat/ca/web/cerviadelesgarrigues/govern-obert-i-transparencia
  137 documents, 110 amb text, 10 per OCR · planejament-rpuc 56, pagina-web 54
  portal: la data més recent és 2026-12-13, però 3 de 33 seccions amb data són d'abans del 2019
- **Cervià de Ter** (17050) · https://seu-e.cat/ca/web/cerviadeter/govern-obert-i-transparencia
  281 documents, 136 amb text, 11 per OCR · planejament-rpuc 43
  portal: la data més recent és 2026-12-15, però 0 de 32 seccions amb data són d'abans del 2019
- **Cistella** (17051) · https://seu-e.cat/ca/web/cistella/govern-obert-i-transparencia
  405 documents, 269 amb text, 19 per OCR · actes-de-ple 169, planejament-rpuc 60, ordenances-reguladores 21, calendaris-padrons 19
  portal: cap secció no declara data d'actualització
- **Ciutadilla** (25074) · https://seu-e.cat/ca/web/ciutadilla/govern-obert-i-transparencia
  1328 documents, 1188 amb text, 15 per OCR, **29 pàgines pendents** · calendaris-padrons 195, pressupost 140, actes-de-ple 133, planejament-rpuc 61, ordenances-reguladores 34
  portal: la data més recent és 2026-12-18, però 9 de 45 seccions amb data són d'abans del 2019
- **Clariana de Cardener** (25075) · https://seu-e.cat/ca/web/clarianadecardener/govern-obert-i-transparencia
  692 documents, 574 amb text, 22 per OCR · actes-de-ple 159, pressupost 133, calendaris-padrons 114, planejament-rpuc 70, ordenances-reguladores 59
  portal: la data més recent és 2026-12-16, però 1 de 34 seccions amb data són d'abans del 2019
- **Cogul** (25076) · https://seu-e.cat/ca/web/elcogul/govern-obert-i-transparencia
  1195 documents, 910 amb text, 17 per OCR, **2 pàgines pendents** · calendaris-padrons 152, pressupost 109, actes-de-ple 107, planejament-rpuc 63, ordenances-reguladores 19
  portal: la data més recent és 2026-12-17, però 10 de 41 seccions amb data són d'abans del 2019
- **Colera** (17054) · https://seu-e.cat/ca/web/colera/govern-obert-i-transparencia
  318 documents, 80 amb text, 19 per OCR, **2 pàgines pendents** · planejament-rpuc 68
  portal: la data més recent és 2026-12-13, però 1 de 37 seccions amb data són d'abans del 2019
- **Coll de Nargó** (25077) · https://seu-e.cat/ca/web/colldenargo/govern-obert-i-transparencia
  133 documents, 59 amb text, 13 per OCR · planejament-rpuc 56
  portal: la data més recent és 2026-12-13, però 2 de 39 seccions amb data són d'abans del 2019
- **Collbató** (08069) · https://seu-e.cat/ca/web/collbato/govern-obert-i-transparencia
  1187 documents, 622 amb text, 58 per OCR · actes-de-ple 147, planejament-rpuc 139, convenis-col-laboracio 24
  portal: la data més recent és 2026-12-19, però 1 de 66 seccions amb data són d'abans del 2019
- **Colldejou** (43045) · https://seu-e.cat/ca/web/colldejou/govern-obert-i-transparencia
  919 documents, 719 amb text, 19 per OCR · actes-de-ple 153, pressupost 75, planejament-rpuc 48, calendaris-padrons 32, convocatories-personal 25
  portal: la data més recent és 2026-12-18, però 5 de 46 seccions amb data són d'abans del 2019
- **Collsuspina** (08070) · https://seu-e.cat/ca/web/collsuspina/govern-obert-i-transparencia
  121 documents, 57 amb text, 20 per OCR · planejament-rpuc 52
  portal: la data més recent és 2026-12-13, però 1 de 95 seccions amb data són d'abans del 2019
- **Colomers** (17055) · https://seu-e.cat/ca/web/colomers/govern-obert-i-transparencia
  729 documents, 482 amb text, 33 per OCR · actes-de-ple 130, planejament-rpuc 46, pressupost 25, calendaris-padrons 16, ordenances-reguladores 11
  portal: la data més recent és 2026-12-18, però 3 de 68 seccions amb data són d'abans del 2019
- **Coma i la Pedra** (25163) · https://seu-e.cat/ca/web/lacomailapedra/govern-obert-i-transparencia
  1489 documents, 1187 amb text, 33 per OCR · actes-de-ple 194, calendaris-padrons 148, pressupost 87, planejament-rpuc 65, ordenances-reguladores 59
  portal: la data més recent és 2026-12-18, però 11 de 55 seccions amb data són d'abans del 2019
- **Conca de Dalt** (25161) · https://seu-e.cat/ca/web/concadedalt/govern-obert-i-transparencia
  311 documents, 174 amb text, 13 per OCR · pagina-web 110, planejament-rpuc 64
  portal: la data més recent és 2026-12-13, però 2 de 26 seccions amb data són d'abans del 2019
- **Conesa** (43046) · https://seu-e.cat/ca/web/conesa/govern-obert-i-transparencia
  1006 documents, 761 amb text, 57 per OCR, **6 pàgines pendents** · pressupost 114, actes-de-ple 108, planejament-rpuc 61, calendaris-padrons 51, ordenances-reguladores 19
  portal: la data més recent és 2026-12-18, però 6 de 60 seccions amb data són d'abans del 2019
- **Constantí** (43047) · https://seu-e.cat/ca/web/constanti/govern-obert-i-transparencia
  328 documents, 65 amb text, 26 per OCR, **17 pàgines pendents** · planejament-rpuc 65
  portal: cap secció no declara data d'actualització
- **Copons** (08071) · https://seu-e.cat/ca/web/copons/govern-obert-i-transparencia
  675 documents, 407 amb text, 67 per OCR · actes-de-ple 192, planejament-rpuc 96, ordenances-reguladores 27, pressupost 27, calendaris-padrons 23
  portal: cap secció no declara data d'actualització
- **Corbera d'Ebre** (43048) · https://seu-e.cat/ca/web/corberadebre/govern-obert-i-transparencia
  146 documents, 62 amb text, 9 per OCR · planejament-rpuc 46
  portal: la data més recent és 2026-12-15, però 1 de 98 seccions amb data són d'abans del 2019
- **Corbera de Llobregat** (08072) · https://seu-e.cat/ca/web/corberadellobregat/govern-obert-i-transparencia
  318 documents, 137 amb text, 53 per OCR · planejament-rpuc 116
  portal: la data més recent és 2026-12-15, però 23 de 77 seccions amb data són d'abans del 2019
- **Corbins** (25078) · https://seu-e.cat/ca/web/corbins/govern-obert-i-transparencia
  1661 documents, 1250 amb text, 24 per OCR, **1 pàgines pendents** · calendaris-padrons 165, pressupost 160, actes-de-ple 131, planejament-rpuc 63, convocatories-personal 59
  portal: la data més recent és 2026-12-17, però 2 de 39 seccions amb data són d'abans del 2019
- **Corçà** (17057) · https://seu-e.cat/ca/web/corca/govern-obert-i-transparencia
  206 documents, 61 amb text, 19 per OCR · planejament-rpuc 60
  portal: la data més recent és 2026-12-15, però 1 de 39 seccions amb data són d'abans del 2019
- **Cornellà de Llobregat** (08073) · https://seu-e.cat/ca/web/cornella/govern-obert-i-transparencia
  647 documents, 226 amb text, 43 per OCR · planejament-rpuc 226
  portal: cap secció no declara data d'actualització
- **Cornellà del Terri** (17056) · https://seu-e.cat/ca/web/cornelladelterri/govern-obert-i-transparencia
  1290 documents, 665 amb text, 31 per OCR · actes-de-ple 192, pressupost 101, ordenances-reguladores 94, planejament-rpuc 60, convenis-col-laboracio 56
  portal: la data més recent és 2026-12-16, però 6 de 46 seccions amb data són d'abans del 2019
- **Cornudella de Montsant** (43049) · https://seu-e.cat/ca/web/cornudellademontsant/govern-obert-i-transparencia
  143 documents, 51 amb text, 12 per OCR · planejament-rpuc 51
  portal: la data més recent és 2026-12-15, però 1 de 31 seccions amb data són d'abans del 2019
- **Creixell** (43050) · https://seu-e.cat/ca/web/creixell/govern-obert-i-transparencia
  937 documents, 558 amb text, 103 per OCR · actes-de-ple 165, pagina-sede 108, planejament-rpuc 57, convenis-col-laboracio 17
  portal: la data més recent és 2026-12-19, però 1 de 63 seccions amb data són d'abans del 2019
- **Crespià** (17058) · https://seu-e.cat/ca/web/crespia/govern-obert-i-transparencia
  484 documents, 164 amb text, 21 per OCR · planejament-rpuc 51, calendaris-padrons 30, convenis-col-laboracio 29, ordenances-reguladores 24, pressupost 24
  portal: la data més recent és 2026-12-16, però 5 de 35 seccions amb data són d'abans del 2019
- **Cruïlles, Monells i Sant Sadurní de l'Heura** (17901) · https://seu-e.cat/ca/web/cruillesmonellsisantsadurnidelheura/govern-obert-i-transparencia
  1087 documents, 549 amb text, 28 per OCR · actes-de-ple 78, pressupost 61, planejament-rpuc 60, ordenances-reguladores 59, pagina-web 29
  portal: la data més recent és 2026-12-17, però 2 de 37 seccions amb data són d'abans del 2019
- **Cubelles** (08074) · https://seu-e.cat/ca/web/cubelles/govern-obert-i-transparencia
  274 documents, 145 amb text, 53 per OCR · planejament-rpuc 145
  portal: cap secció no declara data d'actualització
- **Cubells** (25079) · https://seu-e.cat/ca/web/cubells/govern-obert-i-transparencia
  258 documents, 198 amb text, 31 per OCR · actes-de-ple 101, planejament-rpuc 56, pressupost 15, calendaris-padrons 13, ordenances-reguladores 6
  portal: la data més recent és 2026-12-13, però 7 de 37 seccions amb data són d'abans del 2019
- **Cunit** (43051) · https://seu-e.cat/ca/web/cunit/govern-obert-i-transparencia
  535 documents, 145 amb text, 15 per OCR · planejament-rpuc 79
  portal: la data més recent és 2026-12-15, però 14 de 46 seccions amb data són d'abans del 2019
- **Darnius** (17060) · https://seu-e.cat/ca/web/darnius/govern-obert-i-transparencia
  1039 documents, 368 amb text, 65 per OCR, **5 pàgines pendents** · actes-de-ple 70, planejament-rpuc 54, ordenances-reguladores 29, calendaris-padrons 17, pressupost 14
  portal: la data més recent és 2026-12-18, però 1 de 39 seccions amb data són d'abans del 2019
- **Das** (17061) · https://seu-e.cat/ca/web/das/govern-obert-i-transparencia
  1734 documents, 476 amb text, 34 per OCR, **25 pàgines pendents** · actes-de-ple 143, planejament-rpuc 86, calendaris-padrons 16, convocatories-subvencions 15, convocatories-personal 13
  portal: la data més recent és 2026-12-18, però 1 de 34 seccions amb data són d'abans del 2019
- **Deltebre** (43901) · https://seu-e.cat/ca/web/deltebre/govern-obert-i-transparencia
  268 documents, 67 amb text, 6 per OCR · planejament-rpuc 66
  portal: la data més recent és 2026-12-15, però 22 de 61 seccions amb data són d'abans del 2019
- **Dosrius** (08075) · https://seu-e.cat/ca/web/dosrius/govern-obert-i-transparencia
  277 documents, 130 amb text, 42 per OCR, **1 pàgines pendents** · planejament-rpuc 130
  portal: cap secció no declara data d'actualització
- **Duesaigües** (43053) · https://seu-e.cat/ca/web/duesaigues/govern-obert-i-transparencia
  950 documents, 791 amb text, 44 per OCR, **4 pàgines pendents** · actes-de-ple 128, pressupost 91, planejament-rpuc 53, calendaris-padrons 45, ordenances-reguladores 32
  portal: la data més recent és 2026-12-18, però 1 de 85 seccions amb data són d'abans del 2019
- **Escala** (17062) · https://seu-e.cat/ca/web/escala/govern-obert-i-transparencia
  312 documents, 71 amb text, 19 per OCR · planejament-rpuc 71
  portal: la data més recent és 2026-12-17, però 0 de 94 seccions amb data són d'abans del 2019
- **Esparreguera** (08076) · https://seu-e.cat/ca/web/esparreguera/govern-obert-i-transparencia
  453 documents, 143 amb text, 35 per OCR · planejament-rpuc 143
  portal: cap secció no declara data d'actualització
- **Espinelves** (17063) · https://seu-e.cat/ca/web/espinelves/govern-obert-i-transparencia
  877 documents, 463 amb text, 16 per OCR · actes-de-ple 116, planejament-rpuc 75, pressupost 32, ordenances-reguladores 21, convenis-col-laboracio 11
  portal: la data més recent és 2026-12-18, però 3 de 40 seccions amb data són d'abans del 2019
- **Espluga Calba** (25081) · https://seu-e.cat/ca/web/esplugacalba/govern-obert-i-transparencia
  735 documents, 699 amb text, 38 per OCR · calendaris-padrons 240, pressupost 178, actes-de-ple 136, planejament-rpuc 65, ordenances-reguladores 50
  portal: la data més recent és 2026-12-16, però 11 de 41 seccions amb data són d'abans del 2019
- **Espluga de Francolí** (43054) · https://seu-e.cat/ca/web/esplugadefrancoli/govern-obert-i-transparencia
  3030 documents, 1896 amb text, 44 per OCR · actes-de-ple 220, pressupost 162, convocatories-personal 140, ordenances-reguladores 130, resultats-personal 123
  portal: la data més recent és 2026-12-17, però 2 de 38 seccions amb data són d'abans del 2019
- **Esplugues de Llobregat** (08077) · https://seu-e.cat/ca/web/espluguesdellobregat/govern-obert-i-transparencia
  725 documents, 233 amb text, 43 per OCR, **2 pàgines pendents** · planejament-rpuc 233
  portal: cap secció no declara data d'actualització
- **Espolla** (17064) · https://seu-e.cat/ca/web/espolla/govern-obert-i-transparencia
  183 documents, 63 amb text, 12 per OCR · planejament-rpuc 60
  portal: la data més recent és 2026-12-13, però 1 de 36 seccions amb data són d'abans del 2019
- **Esponellà** (17065) · https://seu-e.cat/ca/web/esponella/govern-obert-i-transparencia
  538 documents, 340 amb text, 17 per OCR, **1 pàgines pendents** · planejament-rpuc 60
  portal: la data més recent és 2026-12-13, però 1 de 84 seccions amb data són d'abans del 2019
- **Espot** (25082) · https://seu-e.cat/ca/web/espot/govern-obert-i-transparencia
  745 documents, 546 amb text, 59 per OCR, **4 pàgines pendents** · pressupost 151, actes-de-ple 111, calendaris-padrons 89, planejament-rpuc 69, ordenances-reguladores 41
  portal: la data més recent és 2026-12-16, però 8 de 50 seccions amb data són d'abans del 2019
- **Espunyola** (08078) · https://seu-e.cat/ca/web/espunyola/govern-obert-i-transparencia
  781 documents, 682 amb text, 55 per OCR · actes-de-ple 84, pressupost 74, planejament-rpuc 72, calendaris-padrons 49, ordenances-reguladores 38
  portal: la data més recent és 2026-12-18, però 1 de 85 seccions amb data són d'abans del 2019
- **Esquirol** (08254) · https://seu-e.cat/ca/web/esquirol/govern-obert-i-transparencia
  948 documents, 701 amb text, 116 per OCR, **1 pàgines pendents** · ordenances-reguladores 123, pressupost 115, actes-de-ple 90, planejament-rpuc 75, calendaris-padrons 70
  portal: la data més recent és 2026-12-16, però 6 de 66 seccions amb data són d'abans del 2019
- **Estamariu** (25088) · https://seu-e.cat/ca/web/estamariu/govern-obert-i-transparencia
  315 documents, 294 amb text, 20 per OCR · calendaris-padrons 111, pressupost 67, planejament-rpuc 51, convenis-col-laboracio 23, actes-de-ple 22
  portal: la data més recent és 2026-12-16, però 7 de 35 seccions amb data són d'abans del 2019
- **Estany** (08079) · https://seu-e.cat/ca/web/estany/govern-obert-i-transparencia
  159 documents, 85 amb text, 31 per OCR · planejament-rpuc 53
  portal: la data més recent és 2026-12-14, però 0 de 94 seccions amb data són d'abans del 2019
- **Estaràs** (25085) · https://seu-e.cat/ca/web/estaras/govern-obert-i-transparencia
  944 documents, 779 amb text, 110 per OCR · actes-de-ple 116, calendaris-padrons 101, pressupost 78, planejament-rpuc 60, ordenances-reguladores 21
  portal: la data més recent és 2026-12-18, però 8 de 40 seccions amb data són d'abans del 2019
- **Esterri d'Àneu** (25086) · https://seu-e.cat/ca/web/esterrianeu/govern-obert-i-transparencia
  730 documents, 582 amb text, 52 per OCR · pressupost 167, calendaris-padrons 138, actes-de-ple 115, planejament-rpuc 49, convocatories-personal 36
  portal: la data més recent és 2026-12-16, però 2 de 37 seccions amb data són d'abans del 2019
- **Esterri de Cardós** (25087) · https://seu-e.cat/ca/web/esterridecardos/govern-obert-i-transparencia
  665 documents, 566 amb text, 6 per OCR · calendaris-padrons 103, actes-de-ple 84, planejament-rpuc 52, pressupost 52, ordenances-reguladores 12
  portal: la data més recent és 2026-12-17, però 1 de 34 seccions amb data són d'abans del 2019
- **Falset** (43055) · https://seu-e.cat/ca/web/falset/govern-obert-i-transparencia
  1757 documents, 1570 amb text, 111 per OCR, **1 pàgines pendents** · pagina-sede 586, pressupost 245, actes-de-ple 182, calendaris-padrons 165, ordenances-reguladores 130
  portal: cap secció no declara data d'actualització
- **Far d'Empordà** (17005) · https://seu-e.cat/ca/web/elfardemporda/govern-obert-i-transparencia
  849 documents, 374 amb text, 47 per OCR, **10 pàgines pendents** · actes-de-ple 160, pressupost 64, planejament-rpuc 61, calendaris-padrons 33, ordenances-reguladores 20
  portal: la data més recent és 2026-12-13, però 7 de 42 seccions amb data són d'abans del 2019
- **Farrera** (25089) · https://seu-e.cat/ca/web/farrera/govern-obert-i-transparencia
  506 documents, 456 amb text, 7 per OCR · calendaris-padrons 124, actes-de-ple 106, pressupost 101, planejament-rpuc 52, pagina-sede 34
  portal: la data més recent és 2026-12-16, però 1 de 33 seccions amb data són d'abans del 2019
- **Fatarella** (43056) · https://seu-e.cat/ca/web/lafatarella/govern-obert-i-transparencia
  2171 documents, 1857 amb text, 323 per OCR, **10 pàgines pendents** · pagina-sede 448, actes-de-ple 250, pressupost 201, calendaris-padrons 88, planejament-rpuc 62
  portal: la data més recent és 2026-12-16, però 3 de 98 seccions amb data són d'abans del 2019
- **Febró** (43057) · https://seu-e.cat/ca/web/lafebro/govern-obert-i-transparencia
  517 documents, 403 amb text, 9 per OCR, **1 pàgines pendents** · pressupost 65, planejament-rpuc 45, calendaris-padrons 34, actes-de-ple 28, cartipas 11
  portal: la data més recent és 2026-12-17, però 2 de 51 seccions amb data són d'abans del 2019
- **Figaró-Montmany** (08134) · https://seu-e.cat/ca/web/figaro-montmany/govern-obert-i-transparencia
  1101 documents, 878 amb text, 214 per OCR, **8 pàgines pendents** · actes-de-ple 196, planejament-rpuc 188, ordenances-reguladores 112, pressupost 97, calendaris-padrons 51
  portal: la data més recent és 2026-12-15, però 0 de 135 seccions amb data són d'abans del 2019
- **Fígols** (08080) · https://seu-e.cat/ca/web/figols/govern-obert-i-transparencia
  856 documents, 611 amb text, 59 per OCR · actes-de-ple 71, planejament-rpuc 69, pressupost 56, calendaris-padrons 32, ordenances-reguladores 31
  portal: la data més recent és 2026-12-18, però 1 de 84 seccions amb data són d'abans del 2019
- **Fígols i Alinyà** (25908) · https://seu-e.cat/ca/web/figolsialinya/govern-obert-i-transparencia
  862 documents, 645 amb text, 18 per OCR · actes-de-ple 129, calendaris-padrons 86, planejament-rpuc 56, pressupost 43, convenis-col-laboracio 20
  portal: la data més recent és 2026-12-18, però 6 de 28 seccions amb data són d'abans del 2019
- **Figuera** (43058) · https://seu-e.cat/ca/web/lafiguera/govern-obert-i-transparencia
  366 documents, 276 amb text, 20 per OCR · planejament-rpuc 46
  portal: la data més recent és 2026-12-17, però 1 de 63 seccions amb data són d'abans del 2019
- **Figueres** (17066) · https://seu-e.cat/ca/web/figueres/govern-obert-i-transparencia
  519 documents, 124 amb text, 14 per OCR · planejament-rpuc 124
  portal: cap secció no declara data d'actualització
- **Figuerola del Camp** (43059) · https://seu-e.cat/ca/web/figueroladelcamp/govern-obert-i-transparencia
  1280 documents, 1145 amb text, 114 per OCR, **22 pàgines pendents** · pressupost 211, actes-de-ple 163, calendaris-padrons 65, planejament-rpuc 44, ordenances-reguladores 41
  portal: la data més recent és 2026-12-19, però 13 de 47 seccions amb data són d'abans del 2019
- **Flaçà** (17067) · https://seu-e.cat/ca/web/flaca/govern-obert-i-transparencia
  97 documents, 50 amb text, 15 per OCR · planejament-rpuc 50
  portal: la data més recent és 2026-12-15, però 1 de 35 seccions amb data són d'abans del 2019
- **Flix** (43060) · https://seu-e.cat/ca/web/flix/govern-obert-i-transparencia
  2374 documents, 1562 amb text, 84 per OCR · actes-de-ple 188, pressupost 172, convocatories-personal 140, resultats-personal 114, ordenances-reguladores 73
  portal: la data més recent és 2026-12-17, però 2 de 67 seccions amb data són d'abans del 2019
- **Floresta** (25092) · https://seu-e.cat/ca/web/lafloresta/govern-obert-i-transparencia
  616 documents, 589 amb text, 13 per OCR · calendaris-padrons 183, pressupost 169, actes-de-ple 141, planejament-rpuc 57, ordenances-reguladores 22
  portal: la data més recent és 2026-12-16, però 11 de 45 seccions amb data són d'abans del 2019
- **Fogars de la Selva** (08082) · https://seu-e.cat/ca/web/fogarsdelaselva/govern-obert-i-transparencia
  393 documents, 139 amb text, 46 per OCR · planejament-rpuc 62
  portal: la data més recent és 2026-12-15, però 6 de 85 seccions amb data són d'abans del 2019
- **Fogars de Montclús** (08081) · https://seu-e.cat/ca/web/fogarsdemontclus/govern-obert-i-transparencia
  1250 documents, 1138 amb text, 148 per OCR · planejament-rpuc 185, actes-de-ple 182, pressupost 96, ordenances-reguladores 90, calendaris-padrons 52
  portal: la data més recent és 2026-12-19, però 0 de 123 seccions amb data són d'abans del 2019
- **Foixà** (17068) · https://seu-e.cat/ca/web/foixa/govern-obert-i-transparencia
  420 documents, 261 amb text, 14 per OCR · actes-de-ple 129, planejament-rpuc 60, pressupost 25, calendaris-padrons 21, ordenances-reguladores 10
  portal: la data més recent és 2026-12-13, però 1 de 45 seccions amb data són d'abans del 2019
- **Folgueroles** (08083) · https://seu-e.cat/ca/web/folgueroles/govern-obert-i-transparencia
  2202 documents, 1864 amb text, 276 per OCR, **218 pàgines pendents** · pagina-web 226, ordenances-reguladores 172, pressupost 161, calendaris-padrons 138, actes-de-ple 130
  portal: la data més recent és 2026-12-18, però 5 de 92 seccions amb data són d'abans del 2019
- **Fondarella** (25093) · https://seu-e.cat/ca/web/fondarella/govern-obert-i-transparencia
  136 documents, 64 amb text, 17 per OCR · planejament-rpuc 63
  portal: la data més recent és 2026-12-13, però 5 de 42 seccions amb data són d'abans del 2019
- **Fonollosa** (08084) · https://seu-e.cat/ca/web/fonollosa/govern-obert-i-transparencia
  660 documents, 516 amb text, 24 per OCR · planejament-rpuc 70
  portal: la data més recent és 2026-12-15, però 10 de 100 seccions amb data són d'abans del 2019
- **Font-rubí** (08085) · https://seu-e.cat/ca/web/font-rubi/govern-obert-i-transparencia
  491 documents, 327 amb text, 59 per OCR · planejament-rpuc 137
  portal: la data més recent és 2026-12-15, però 0 de 102 seccions amb data són d'abans del 2019
- **Fontanals de Cerdanya** (17069) · https://seu-e.cat/ca/web/fontanalsdecerdanya/govern-obert-i-transparencia
  637 documents, 93 amb text, 35 per OCR, **25 pàgines pendents** · planejament-rpuc 92
  portal: la data més recent és 2026-12-13, però 6 de 42 seccions amb data són d'abans del 2019
- **Fontanilles** (17070) · https://seu-e.cat/ca/web/fontanilles/govern-obert-i-transparencia
  434 documents, 164 amb text, 15 per OCR · planejament-rpuc 53, pressupost 27, calendaris-padrons 16, convenis-col-laboracio 10, ordenances-reguladores 4
  portal: la data més recent és 2026-12-18, però 0 de 35 seccions amb data són d'abans del 2019
- **Fontcoberta** (17071) · https://seu-e.cat/ca/web/fontcoberta/govern-obert-i-transparencia
  338 documents, 119 amb text, 18 per OCR · planejament-rpuc 59
  portal: la data més recent és 2026-12-15, però 11 de 66 seccions amb data són d'abans del 2019
- **Foradada** (25094) · https://seu-e.cat/ca/web/foradada/govern-obert-i-transparencia
  764 documents, 728 amb text, 108 per OCR, **5 pàgines pendents** · actes-de-ple 165, pressupost 165, calendaris-padrons 122, ordenances-reguladores 66, planejament-rpuc 55
  portal: la data més recent és 2026-12-16, però 43 de 92 seccions amb data són d'abans del 2019
- **Forallac** (17902) · https://seu-e.cat/ca/web/forallac/govern-obert-i-transparencia
  283 documents, 71 amb text, 25 per OCR, **1 pàgines pendents** · planejament-rpuc 64
  portal: la data més recent és 2026-12-15, però 1 de 63 seccions amb data són d'abans del 2019
- **Forès** (43061) · https://seu-e.cat/ca/web/fores/govern-obert-i-transparencia
  948 documents, 658 amb text, 15 per OCR · actes-de-ple 111, pressupost 103, planejament-rpuc 49, calendaris-padrons 37, ordenances-reguladores 22
  portal: la data més recent és 2026-12-18, però 16 de 41 seccions amb data són d'abans del 2019
- **Fornells de la Selva** (17073) · https://seu-e.cat/ca/web/fornellsdelaselva/govern-obert-i-transparencia
  1423 documents, 752 amb text, 81 per OCR · actes-de-ple 177, pressupost 82, ordenances-reguladores 74, planejament-rpuc 61, calendaris-padrons 27
  portal: la data més recent és 2026-12-16, però 1 de 90 seccions amb data són d'abans del 2019
- **Fortià** (17074) · https://seu-e.cat/ca/web/fortia/govern-obert-i-transparencia
  221 documents, 66 amb text, 22 per OCR · planejament-rpuc 61
  portal: la data més recent és 2026-12-13, però 5 de 38 seccions amb data són d'abans del 2019
- **Franqueses del Vallès** (08086) · https://seu-e.cat/ca/web/lesfranquesesdelvalles/govern-obert-i-transparencia
  2677 documents, 2511 amb text, 358 per OCR, **33 pàgines pendents** · ordenances-reguladores 336, actes-de-ple 215, pressupost 149, convocatories-subvencions 139, planejament-rpuc 129
  portal: la data més recent és 2026-12-19, però 0 de 120 seccions amb data són d'abans del 2019
- **Freginals** (43062) · https://seu-e.cat/ca/web/freginals/govern-obert-i-transparencia
  333 documents, 85 amb text, 10 per OCR · planejament-rpuc 53
  portal: la data més recent és 2026-12-13, però 1 de 66 seccions amb data són d'abans del 2019
- **Fuliola** (25096) · https://seu-e.cat/ca/web/lafuliola/govern-obert-i-transparencia
  982 documents, 862 amb text, 21 per OCR, **15 pàgines pendents** · calendaris-padrons 222, pressupost 159, actes-de-ple 128, convocatories-personal 72, planejament-rpuc 60
  portal: la data més recent és 2026-12-16, però 8 de 48 seccions amb data són d'abans del 2019
- **Fulleda** (25097) · https://seu-e.cat/ca/web/fulleda/govern-obert-i-transparencia
  538 documents, 488 amb text, 43 per OCR · pressupost 157, calendaris-padrons 120, actes-de-ple 97, planejament-rpuc 58, ordenances-reguladores 25
  portal: la data més recent és 2026-12-16, però 9 de 39 seccions amb data són d'abans del 2019
- **Gaià** (08090) · https://seu-e.cat/ca/web/gaia/govern-obert-i-transparencia
  1344 documents, 960 amb text, 83 per OCR · actes-de-ple 169, pressupost 90, planejament-rpuc 75, ordenances-reguladores 49, calendaris-padrons 48
  portal: la data més recent és 2026-12-18, però 0 de 94 seccions amb data són d'abans del 2019
- **Galera** (43063) · https://seu-e.cat/ca/web/lagalera/govern-obert-i-transparencia
  487 documents, 373 amb text, 30 per OCR · planejament-rpuc 55
  portal: la data més recent és 2026-12-13, però 12 de 60 seccions amb data són d'abans del 2019
- **Gallifa** (08087) · https://seu-e.cat/ca/web/gallifa/govern-obert-i-transparencia
  850 documents, 741 amb text, 144 per OCR · planejament-rpuc 129, pressupost 110, actes-de-ple 90, ordenances-reguladores 61, calendaris-padrons 36
  portal: la data més recent és 2026-12-18, però 0 de 69 seccions amb data són d'abans del 2019
- **Gandesa** (43064) · https://seu-e.cat/ca/web/gandesa/govern-obert-i-transparencia
  228 documents, 114 amb text, 23 per OCR · pagina-web 59, planejament-rpuc 55
  portal: la data més recent és 2026-12-15, però 4 de 35 seccions amb data són d'abans del 2019
- **Garcia** (43065) · https://seu-e.cat/ca/web/garcia/govern-obert-i-transparencia
  396 documents, 312 amb text, 59 per OCR · planejament-rpuc 53
  portal: la data més recent és 2026-12-13, però 6 de 70 seccions amb data són d'abans del 2019
- **Garidells** (43066) · https://seu-e.cat/ca/web/garidells/govern-obert-i-transparencia
  1129 documents, 985 amb text, 42 per OCR · pressupost 147, actes-de-ple 137, calendaris-padrons 50, planejament-rpuc 46, ordenances-reguladores 42
  portal: la data més recent és 2026-12-18, però 1 de 44 seccions amb data són d'abans del 2019
- **Garriga** (08088) · https://seu-e.cat/ca/web/lagarriga/govern-obert-i-transparencia
  293 documents, 231 amb text, 46 per OCR · planejament-rpuc 134, pagina-sede 74
  portal: la data més recent és 2026-12-15, però 24 de 102 seccions amb data són d'abans del 2019
- **Garrigàs** (17075) · https://seu-e.cat/ca/web/garrigas/govern-obert-i-transparencia
  296 documents, 144 amb text, 14 per OCR · planejament-rpuc 55
  portal: la data més recent és 2026-12-13, però 5 de 63 seccions amb data són d'abans del 2019
- **Garrigoles** (17076) · https://seu-e.cat/ca/web/garrigoles/govern-obert-i-transparencia
  505 documents, 253 amb text, 8 per OCR · actes-de-ple 58, planejament-rpuc 49, pressupost 26, ordenances-reguladores 17, calendaris-padrons 15
  portal: la data més recent és 2026-12-18, però 1 de 35 seccions amb data són d'abans del 2019
- **Garriguella** (17077) · https://seu-e.cat/ca/web/garriguella/govern-obert-i-transparencia
  342 documents, 78 amb text, 29 per OCR, **5 pàgines pendents** · planejament-rpuc 70
  portal: la data més recent és 2026-12-15, però 10 de 65 seccions amb data són d'abans del 2019
- **Gavà** (08089) · https://seu-e.cat/ca/web/gava/govern-obert-i-transparencia
  332 documents, 122 amb text, 35 per OCR · planejament-rpuc 122
  portal: cap secció no declara data d'actualització
- **Gavet de la Conca** (25098) · https://seu-e.cat/ca/web/gavetdelaconca/govern-obert-i-transparencia
  1025 documents, 857 amb text, 50 per OCR, **108 pàgines pendents** · actes-de-ple 135, calendaris-padrons 129, pressupost 71, planejament-rpuc 54, ordenances-reguladores 25
  portal: la data més recent és 2026-12-18, però 1 de 39 seccions amb data són d'abans del 2019
- **Gelida** (08091) · https://seu-e.cat/ca/web/gelida/govern-obert-i-transparencia
  462 documents, 155 amb text, 42 per OCR, **6 pàgines pendents** · planejament-rpuc 155
  portal: cap secció no declara data d'actualització
- **Ger** (17078) · https://seu-e.cat/ca/web/ger/govern-obert-i-transparencia
  639 documents, 92 amb text, 39 per OCR, **25 pàgines pendents** · planejament-rpuc 92
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Gimenells i el Pla de la Font** (25912) · https://seu-e.cat/ca/web/gimenellsielpladelafont/govern-obert-i-transparencia
  160 documents, 110 amb text, 23 per OCR · planejament-rpuc 66, pagina-sede 44
  portal: la data més recent és 2026-12-16, però 7 de 37 seccions amb data són d'abans del 2019
- **Ginestar** (43067) · https://seu-e.cat/ca/web/ginestar/govern-obert-i-transparencia
  1014 documents, 881 amb text, 100 per OCR, **1 pàgines pendents** · pagina-sede 343, actes-de-ple 172, pressupost 144, calendaris-padrons 56, planejament-rpuc 52
  portal: la data més recent és 2026-12-16, però 4 de 38 seccions amb data són d'abans del 2019
- **Girona** (17079) · https://seu-e.cat/ca/web/girona/govern-obert-i-transparencia
  341 documents, 117 amb text, 23 per OCR, **1 pàgines pendents** · planejament-rpuc 117
  portal: cap secció no declara data d'actualització
- **Gironella** (08092) · https://seu-e.cat/ca/web/gironella/govern-obert-i-transparencia
  1464 documents, 1147 amb text, 120 per OCR · ordenances-reguladores 162, actes-de-ple 127, pressupost 107, planejament-rpuc 77, convocatories-personal 73
  portal: la data més recent és 2026-12-19, però 6 de 75 seccions amb data són d'abans del 2019
- **Gisclareny** (08093) · https://seu-e.cat/ca/web/gisclareny/govern-obert-i-transparencia
  294 documents, 273 amb text, 36 per OCR, **6 pàgines pendents** · actes-de-ple 100, planejament-rpuc 76, convenis-col-laboracio 25, pressupost 25, calendaris-padrons 22
  portal: cap secció no declara data d'actualització
- **Godall** (43068) · https://seu-e.cat/ca/web/godall/govern-obert-i-transparencia
  688 documents, 493 amb text, 15 per OCR · pressupost 127, pagina-sede 100, actes-de-ple 97, planejament-rpuc 49, calendaris-padrons 44
  portal: la data més recent és 2026-12-16, però 3 de 65 seccions amb data són d'abans del 2019
- **Golmés** (25099) · https://seu-e.cat/ca/web/golmes/govern-obert-i-transparencia
  1906 documents, 1418 amb text, 71 per OCR, **3 pàgines pendents** · pressupost 258, calendaris-padrons 189, actes-de-ple 150, planejament-rpuc 69, convocatories-personal 44
  portal: la data més recent és 2026-12-17, però 10 de 43 seccions amb data són d'abans del 2019
- **Gombrèn** (17080) · https://seu-e.cat/ca/web/gombren/govern-obert-i-transparencia
  1078 documents, 397 amb text, 65 per OCR · actes-de-ple 119, planejament-rpuc 48, convenis-col-laboracio 44, calendaris-padrons 37, convocatories-personal 6
  portal: la data més recent és 2026-12-18, però 1 de 35 seccions amb data són d'abans del 2019
- **Gósol** (25100) · https://seu-e.cat/ca/web/gosol/govern-obert-i-transparencia
  1165 documents, 921 amb text, 43 per OCR · actes-de-ple 132, calendaris-padrons 123, pressupost 100, planejament-rpuc 71, ordenances-reguladores 27
  portal: la data més recent és 2026-12-18, però 1 de 89 seccions amb data són d'abans del 2019
- **Granada** (08094) · https://seu-e.cat/ca/web/lagranada/govern-obert-i-transparencia
  305 documents, 158 amb text, 29 per OCR · planejament-rpuc 130
  portal: la data més recent és 2026-12-15, però 5 de 88 seccions amb data són d'abans del 2019
- **Granadella** (25101) · https://seu-e.cat/ca/web/lagranadella/govern-obert-i-transparencia
  804 documents, 722 amb text, 127 per OCR · actes-de-ple 216, calendaris-padrons 163, pressupost 142, planejament-rpuc 57, ordenances-reguladores 42
  portal: la data més recent és 2026-12-16, però 10 de 41 seccions amb data són d'abans del 2019
- **Granera** (08095) · https://seu-e.cat/ca/web/granera/govern-obert-i-transparencia
  940 documents, 798 amb text, 65 per OCR, **8 pàgines pendents** · actes-de-ple 124, planejament-rpuc 101, pressupost 87, ordenances-reguladores 43, calendaris-padrons 28
  portal: la data més recent és 2026-12-18, però 0 de 97 seccions amb data són d'abans del 2019
- **Granja d'Escarp** (25102) · https://seu-e.cat/ca/web/lagranjadescarp/govern-obert-i-transparencia
  985 documents, 869 amb text, 21 per OCR · pagina-sede 370, pressupost 142, calendaris-padrons 129, planejament-rpuc 57, ordenances-reguladores 47
  portal: la data més recent és 2026-12-16, però 7 de 39 seccions amb data són d'abans del 2019
- **Granollers** (08096) · https://seu-e.cat/ca/web/granollers/govern-obert-i-transparencia
  6387 documents, 4176 amb text, 450 per OCR, **176 pàgines pendents** · convocatories-personal 702, resultats-personal 671, ordenances-reguladores 434, pressupost 334, actes-de-ple 212
  portal: la data més recent és 2026-12-18, però 1 de 59 seccions amb data són d'abans del 2019
- **Granyanella** (25103) · https://seu-e.cat/ca/web/granyanella/govern-obert-i-transparencia
  413 documents, 332 amb text, 23 per OCR · calendaris-padrons 120, pressupost 65, planejament-rpuc 64, actes-de-ple 48, ordenances-reguladores 12
  portal: la data més recent és 2026-12-16, però 8 de 39 seccions amb data són d'abans del 2019
- **Granyena de les Garrigues** (25105) · https://seu-e.cat/ca/web/granyenadelesgarrigues/govern-obert-i-transparencia
  77 documents, 69 amb text, 17 per OCR · planejament-rpuc 57
  portal: la data més recent és 2026-12-13, però 8 de 38 seccions amb data són d'abans del 2019
- **Granyena de Segarra** (25104) · https://seu-e.cat/ca/web/granyenadesegarra/govern-obert-i-transparencia
  283 documents, 88 amb text, 10 per OCR · planejament-rpuc 57, pressupost 16, calendaris-padrons 9, ordenances-reguladores 3, actes-de-ple 2
  portal: la data més recent és 2026-12-13, però 7 de 38 seccions amb data són d'abans del 2019
- **Gratallops** (43069) · https://seu-e.cat/ca/web/gratallops/govern-obert-i-transparencia
  726 documents, 588 amb text, 26 per OCR · actes-de-ple 89, pressupost 73, calendaris-padrons 47, planejament-rpuc 45, ordenances-reguladores 16
  portal: la data més recent és 2026-12-18, però 5 de 51 seccions amb data són d'abans del 2019
- **Gualba** (08097) · https://seu-e.cat/ca/web/gualba/govern-obert-i-transparencia
  1472 documents, 1276 amb text, 211 per OCR · pressupost 185, ordenances-reguladores 133, planejament-rpuc 131, convocatories-personal 71, calendaris-padrons 66
  portal: la data més recent és 2026-12-19, però 2 de 34 seccions amb data són d'abans del 2019
- **Gualta** (17081) · https://seu-e.cat/ca/web/gualta/govern-obert-i-transparencia
  235 documents, 63 amb text, 22 per OCR, **2 pàgines pendents** · planejament-rpuc 62
  portal: la data més recent és 2026-12-13, però 11 de 60 seccions amb data són d'abans del 2019
- **Guardiola de Berguedà** (08099) · https://seu-e.cat/ca/web/guardioladebergueda/govern-obert-i-transparencia
  309 documents, 90 amb text, 21 per OCR · planejament-rpuc 82
  portal: la data més recent és 2026-12-14, però 3 de 87 seccions amb data són d'abans del 2019
- **Guiamets** (43070) · https://seu-e.cat/ca/web/elsguiamets/govern-obert-i-transparencia
  1016 documents, 801 amb text, 19 per OCR, **1 pàgines pendents** · actes-de-ple 143, pressupost 99, planejament-rpuc 50, calendaris-padrons 46, ordenances-reguladores 24
  portal: la data més recent és 2026-12-18, però 17 de 55 seccions amb data són d'abans del 2019
- **Guils de Cerdanya** (17082) · https://seu-e.cat/ca/web/guilsdecerdanya/govern-obert-i-transparencia
  1222 documents, 557 amb text, 52 per OCR, **25 pàgines pendents** · actes-de-ple 118, pagina-sede 118, calendaris-padrons 92, planejament-rpuc 84, ordenances-reguladores 55
  portal: la data més recent és 2026-12-16, però 2 de 39 seccions amb data són d'abans del 2019
- **Guimerà** (25109) · https://seu-e.cat/ca/web/guimera/govern-obert-i-transparencia
  1054 documents, 912 amb text, 25 per OCR, **3 pàgines pendents** · calendaris-padrons 164, actes-de-ple 148, pressupost 85, planejament-rpuc 53, ordenances-reguladores 12
  portal: la data més recent és 2026-12-18, però 10 de 44 seccions amb data són d'abans del 2019
- **Guingueta d'Àneu** (25903) · https://seu-e.cat/ca/web/laguinguetadaneu/govern-obert-i-transparencia
  617 documents, 506 amb text, 36 per OCR · pressupost 160, actes-de-ple 104, calendaris-padrons 90, planejament-rpuc 48, convocatories-personal 29
  portal: la data més recent és 2026-12-16, però 6 de 50 seccions amb data són d'abans del 2019
- **Guissona** (25110) · https://seu-e.cat/ca/web/guissona/govern-obert-i-transparencia
  246 documents, 80 amb text, 34 per OCR, **13 pàgines pendents** · planejament-rpuc 80
  portal: cap secció no declara data d'actualització
- **Guixers** (25111) · https://seu-e.cat/ca/web/guixers/govern-obert-i-transparencia
  1312 documents, 1089 amb text, 58 per OCR · actes-de-ple 159, calendaris-padrons 121, pressupost 117, planejament-rpuc 70, ordenances-reguladores 47
  portal: la data més recent és 2026-12-18, però 2 de 37 seccions amb data són d'abans del 2019
- **Gurb** (08100) · https://seu-e.cat/ca/web/gurb/govern-obert-i-transparencia
  2274 documents, 1849 amb text, 257 per OCR, **3 pàgines pendents** · actes-de-ple 224, pagina-web 217, pressupost 210, ordenances-reguladores 153, planejament-rpuc 73
  portal: la data més recent és 2026-12-19, però 1 de 91 seccions amb data són d'abans del 2019
- **Horta de Sant Joan** (43071) · https://seu-e.cat/ca/web/hortadesantjoan/govern-obert-i-transparencia
  1463 documents, 1160 amb text, 131 per OCR, **2 pàgines pendents** · pagina-sede 488, actes-de-ple 171, pressupost 96, ordenances-reguladores 60, planejament-rpuc 57
  portal: la data més recent és 2026-12-16, però 5 de 69 seccions amb data són d'abans del 2019
- **Hospitalet de Llobregat** (08101) · https://seu-e.cat/ca/web/hospitaletdellobregat/govern-obert-i-transparencia
  6033 documents, 3539 amb text, 957 per OCR · convocatories-personal 840, pressupost 685, resultats-personal 542, ordenances-reguladores 406, actes-de-ple 239
  portal: la data més recent és 2026-12-18, però 1 de 95 seccions amb data són d'abans del 2019
- **Hostalets de Pierola** (08162) · https://seu-e.cat/ca/web/hostaletsdepierola/govern-obert-i-transparencia
  196 documents, 111 amb text, 22 per OCR, **1 pàgines pendents** · planejament-rpuc 80
  portal: la data més recent és 2026-12-15, però 15 de 50 seccions amb data són d'abans del 2019
- **Hostalric** (17083) · https://seu-e.cat/ca/web/hostalric/govern-obert-i-transparencia
  2568 documents, 1715 amb text, 105 per OCR, **1 pàgines pendents** · convocatories-personal 175, actes-de-ple 158, resultats-personal 125, ordenances-reguladores 87, planejament-rpuc 78
  portal: la data més recent és 2026-12-19, però 2 de 104 seccions amb data són d'abans del 2019
- **Igualada** (08102) · https://seu-e.cat/ca/web/igualada/govern-obert-i-transparencia
  507 documents, 140 amb text, 19 per OCR · planejament-rpuc 140
  portal: cap secció no declara data d'actualització
- **Isona i Conca Dellà** (25115) · https://seu-e.cat/ca/web/isonaiconcadella/govern-obert-i-transparencia
  115 documents, 56 amb text, 11 per OCR · planejament-rpuc 54
  portal: la data més recent és 2026-12-15, però 2 de 30 seccions amb data són d'abans del 2019
- **Isòvol** (17084) · https://seu-e.cat/ca/web/isovol/govern-obert-i-transparencia
  590 documents, 248 amb text, 41 per OCR · actes-de-ple 103, planejament-rpuc 70, pressupost 25, calendaris-padrons 18, ordenances-reguladores 16
  portal: la data més recent és 2026-12-13, però 3 de 37 seccions amb data són d'abans del 2019
- **Ivars d'Urgell** (25113) · https://seu-e.cat/ca/web/ivarsdurgell/govern-obert-i-transparencia
  2008 documents, 1619 amb text, 51 per OCR, **1 pàgines pendents** · calendaris-padrons 246, pressupost 244, actes-de-ple 146, convocatories-personal 77, ordenances-reguladores 75
  portal: la data més recent és 2026-12-17, però 7 de 44 seccions amb data són d'abans del 2019
- **Ivars de Noguera** (25112) · https://seu-e.cat/ca/web/ivarsdenoguera/govern-obert-i-transparencia
  642 documents, 596 amb text, 31 per OCR · pressupost 132, actes-de-ple 130, calendaris-padrons 122, planejament-rpuc 63, ordenances-reguladores 35
  portal: la data més recent és 2026-12-16, però 5 de 52 seccions amb data són d'abans del 2019
- **Ivorra** (25114) · https://seu-e.cat/ca/web/ivorra/govern-obert-i-transparencia
  402 documents, 392 amb text, 55 per OCR, **3 pàgines pendents** · actes-de-ple 111, pressupost 99, calendaris-padrons 98, planejament-rpuc 58, ordenances-reguladores 11
  portal: la data més recent és 2026-12-16, però 8 de 40 seccions amb data són d'abans del 2019
- **Jafre** (17085) · https://seu-e.cat/ca/web/jafre/govern-obert-i-transparencia
  269 documents, 62 amb text, 15 per OCR · planejament-rpuc 57
  portal: la data més recent és 2026-12-15, però 1 de 39 seccions amb data són d'abans del 2019
- **Jonquera** (17086) · https://seu-e.cat/ca/web/lajonquera/govern-obert-i-transparencia
  3152 documents, 1477 amb text, 104 per OCR, **39 pàgines pendents** · actes-de-ple 179, convenis-col-laboracio 62, planejament-rpuc 61, ordenances-reguladores 42, convocatories-personal 41
  portal: la data més recent és 2026-12-17, però 0 de 94 seccions amb data són d'abans del 2019
- **Jorba** (08103) · https://seu-e.cat/ca/web/jorba/govern-obert-i-transparencia
  520 documents, 150 amb text, 22 per OCR · planejament-rpuc 79
  portal: la data més recent és 2026-12-13, però 0 de 98 seccions amb data són d'abans del 2019
- **Josa i Tuixén** (25910) · https://seu-e.cat/ca/web/josaituixen/govern-obert-i-transparencia
  972 documents, 716 amb text, 25 per OCR · actes-de-ple 137, calendaris-padrons 110, planejament-rpuc 62, pressupost 39, convenis-col-laboracio 24
  portal: la data més recent és 2026-12-17, però 8 de 37 seccions amb data són d'abans del 2019
- **Juià** (17087) · https://seu-e.cat/ca/web/juia/govern-obert-i-transparencia
  329 documents, 221 amb text, 12 per OCR · actes-de-ple 80, planejament-rpuc 51, pressupost 26, ordenances-reguladores 24, calendaris-padrons 18
  portal: la data més recent és 2026-12-13, però 1 de 33 seccions amb data són d'abans del 2019
- **Juncosa** (25118) · https://seu-e.cat/ca/web/juncosa/govern-obert-i-transparencia
  753 documents, 724 amb text, 43 per OCR · calendaris-padrons 246, actes-de-ple 231, pressupost 109, planejament-rpuc 68, ordenances-reguladores 31
  portal: la data més recent és 2026-12-16, però 8 de 40 seccions amb data són d'abans del 2019
- **Juneda** (25119) · https://seu-e.cat/ca/web/juneda/govern-obert-i-transparencia
  2173 documents, 2036 amb text, 25 per OCR, **42 pàgines pendents** · pressupost 305, calendaris-padrons 187, actes-de-ple 162, ordenances-reguladores 129, pagina-sede 109
  portal: la data més recent és 2026-12-19, però 9 de 47 seccions amb data són d'abans del 2019
- **Les** (25121) · https://seu-e.cat/ca/web/les/govern-obert-i-transparencia
  633 documents, 431 amb text, 17 per OCR, **78 pàgines pendents** · pressupost 123, calendaris-padrons 88, actes-de-ple 74, planejament-rpuc 61, ordenances-reguladores 42
  portal: la data més recent és 2026-12-16, però 5 de 36 seccions amb data són d'abans del 2019
- **Linyola** (25122) · https://seu-e.cat/ca/web/linyola/govern-obert-i-transparencia
  87 documents, 64 amb text, 12 per OCR · planejament-rpuc 62
  portal: la data més recent és 2026-12-15, però 9 de 42 seccions amb data són d'abans del 2019
- **Llacuna** (08104) · https://seu-e.cat/ca/web/lallacuna/govern-obert-i-transparencia
  584 documents, 483 amb text, 23 per OCR · pressupost 180, actes-de-ple 89, planejament-rpuc 73, calendaris-padrons 71, ordenances-reguladores 26
  portal: la data més recent és 2026-12-13, però 0 de 68 seccions amb data són d'abans del 2019
- **Lladó** (17088) · https://seu-e.cat/ca/web/llado/govern-obert-i-transparencia
  234 documents, 56 amb text, 12 per OCR · planejament-rpuc 53
  portal: la data més recent és 2026-12-13, però 10 de 45 seccions amb data són d'abans del 2019
- **Lladorre** (25123) · https://seu-e.cat/ca/web/lladorre/govern-obert-i-transparencia
  1153 documents, 966 amb text, 46 per OCR · actes-de-ple 135, calendaris-padrons 128, pressupost 102, planejament-rpuc 61, ordenances-reguladores 43
  portal: la data més recent és 2026-12-18, però 17 de 53 seccions amb data són d'abans del 2019
- **Lladurs** (25124) · https://seu-e.cat/ca/web/lladurs/govern-obert-i-transparencia
  533 documents, 449 amb text, 26 per OCR · calendaris-padrons 112, actes-de-ple 102, pressupost 94, planejament-rpuc 77, ordenances-reguladores 36
  portal: la data més recent és 2026-12-16, però 2 de 32 seccions amb data són d'abans del 2019
- **Llagosta** (08105) · https://seu-e.cat/ca/web/lallagosta/govern-obert-i-transparencia
  3023 documents, 2719 amb text, 389 per OCR, **114 pàgines pendents** · calendaris-padrons 355, pressupost 324, ordenances-reguladores 210, planejament-rpuc 145, actes-de-ple 110
  portal: la data més recent és 2026-12-17, però 15 de 83 seccions amb data són d'abans del 2019
- **Llagostera** (17089) · https://seu-e.cat/ca/web/llagostera/govern-obert-i-transparencia
  213 documents, 60 amb text, 24 per OCR · planejament-rpuc 60
  portal: cap secció no declara data d'actualització
- **Llambilles** (17090) · https://seu-e.cat/ca/web/llambilles/govern-obert-i-transparencia
  332 documents, 107 amb text, 15 per OCR, **3 pàgines pendents** · planejament-rpuc 59
  portal: la data més recent és 2026-12-13, però 15 de 114 seccions amb data són d'abans del 2019
- **Llanars** (17091) · https://seu-e.cat/ca/web/llanars/govern-obert-i-transparencia
  213 documents, 59 amb text, 15 per OCR · planejament-rpuc 58
  portal: la data més recent és 2026-12-13, però 1 de 44 seccions amb data són d'abans del 2019
- **Llançà** (17092) · https://seu-e.cat/ca/web/llanca/govern-obert-i-transparencia
  2103 documents, 876 amb text, 48 per OCR · actes-de-ple 153, ordenances-reguladores 136, planejament-rpuc 69, pressupost 69, convocatories-personal 66
  portal: la data més recent és 2026-12-19, però 3 de 73 seccions amb data són d'abans del 2019
- **Llardecans** (25125) · https://seu-e.cat/ca/web/llardecans/govern-obert-i-transparencia
  678 documents, 586 amb text, 82 per OCR · pressupost 144, calendaris-padrons 130, actes-de-ple 110, planejament-rpuc 76, ordenances-reguladores 54
  portal: la data més recent és 2026-12-16, però 6 de 36 seccions amb data són d'abans del 2019
- **Llavorsí** (25126) · https://seu-e.cat/ca/web/llavorsi/govern-obert-i-transparencia
  462 documents, 381 amb text, 16 per OCR · calendaris-padrons 99, actes-de-ple 94, pressupost 77, planejament-rpuc 58, ordenances-reguladores 28
  portal: la data més recent és 2026-12-16, però 1 de 33 seccions amb data són d'abans del 2019
- **Lleida** (25120) · https://seu-e.cat/ca/web/lleida/govern-obert-i-transparencia
  286 documents, 101 amb text, 19 per OCR · planejament-rpuc 101
  portal: cap secció no declara data d'actualització
- **Llers** (17093) · https://seu-e.cat/ca/web/llers/govern-obert-i-transparencia
  342 documents, 184 amb text, 20 per OCR · planejament-rpuc 65
  portal: la data més recent és 2026-12-15, però 14 de 62 seccions amb data són d'abans del 2019
- **Lles de Cerdanya** (25127) · https://seu-e.cat/ca/web/llesdecerdanya/govern-obert-i-transparencia
  1460 documents, 860 amb text, 30 per OCR, **26 pàgines pendents** · calendaris-padrons 124, actes-de-ple 112, planejament-rpuc 80, pressupost 68, ordenances-reguladores 39
  portal: la data més recent és 2026-12-18, però 1 de 39 seccions amb data són d'abans del 2019
- **Lliçà d'Amunt** (08107) · https://seu-e.cat/ca/web/llicadamunt/govern-obert-i-transparencia
  2255 documents, 1557 amb text, 242 per OCR, **6 pàgines pendents** · ordenances-reguladores 294, pressupost 233, convocatories-personal 231, resultats-personal 180, convocatories-subvencions 154
  portal: la data més recent és 2026-12-15, però 3 de 32 seccions amb data són d'abans del 2019
- **Lliçà de Vall** (08108) · https://seu-e.cat/ca/web/llicadevall/govern-obert-i-transparencia
  301 documents, 206 amb text, 69 per OCR, **1 pàgines pendents** · planejament-rpuc 152, pagina-web 54
  portal: cap secció no declara data d'actualització
- **Llimiana** (25128) · https://seu-e.cat/ca/web/llimiana/govern-obert-i-transparencia
  888 documents, 700 amb text, 64 per OCR · calendaris-padrons 99, actes-de-ple 86, pressupost 78, planejament-rpuc 60, ordenances-reguladores 15
  portal: la data més recent és 2026-12-18, però 2 de 26 seccions amb data són d'abans del 2019
- **Llinars del Vallès** (08106) · https://seu-e.cat/ca/web/llinarsdelvalles/govern-obert-i-transparencia
  3246 documents, 2978 amb text, 552 per OCR, **1 pàgines pendents** · pressupost 343, ordenances-reguladores 254, convocatories-personal 247, resultats-personal 214, actes-de-ple 167
  portal: la data més recent és 2026-12-19, però 8 de 61 seccions amb data són d'abans del 2019
- **Llívia** (17094) · https://seu-e.cat/ca/web/llivia/govern-obert-i-transparencia
  1910 documents, 893 amb text, 103 per OCR · pagina-sede 255, calendaris-padrons 115, actes-de-ple 94, planejament-rpuc 83, pressupost 56
  portal: la data més recent és 2026-12-17, però 1 de 34 seccions amb data són d'abans del 2019
- **Lloar** (43072) · https://seu-e.cat/ca/web/ellloar/govern-obert-i-transparencia
  567 documents, 419 amb text, 54 per OCR · pressupost 63, planejament-rpuc 46, actes-de-ple 32, calendaris-padrons 32, convocatories-personal 14
  portal: la data més recent és 2026-12-17, però 0 de 43 seccions amb data són d'abans del 2019
- **Llobera** (25129) · https://seu-e.cat/ca/web/llobera/govern-obert-i-transparencia
  1132 documents, 976 amb text, 18 per OCR, **1 pàgines pendents** · actes-de-ple 227, calendaris-padrons 103, planejament-rpuc 71, pressupost 70, ordenances-reguladores 29
  portal: la data més recent és 2026-12-18, però 1 de 33 seccions amb data són d'abans del 2019
- **Llorac** (43073) · https://seu-e.cat/ca/web/llorac/govern-obert-i-transparencia
  1076 documents, 757 amb text, 28 per OCR · pressupost 122, actes-de-ple 109, planejament-rpuc 62, ordenances-reguladores 34, calendaris-padrons 30
  portal: la data més recent és 2026-12-18, però 15 de 51 seccions amb data són d'abans del 2019
- **Llorenç del Penedès** (43074) · https://seu-e.cat/ca/web/llorencdelpenedes/govern-obert-i-transparencia
  815 documents, 668 amb text, 202 per OCR, **257 pàgines pendents** · actes-de-ple 159, calendaris-padrons 125, ordenances-reguladores 93, planejament-rpuc 62, ordenances-fiscals 12
  portal: la data més recent és 2026-12-16, però 5 de 64 seccions amb data són d'abans del 2019
- **Lloret de Mar** (17095) · https://seu-e.cat/ca/web/lloretdemar/govern-obert-i-transparencia
  3835 documents, 1493 amb text, 95 per OCR, **7 pàgines pendents** · ordenances-reguladores 246, convocatories-personal 225, pressupost 218, actes-de-ple 208, resultats-personal 155
  portal: la data més recent és 2026-12-18, però 0 de 117 seccions amb data són d'abans del 2019
- **Llosses** (17096) · https://seu-e.cat/ca/web/lesllosses/govern-obert-i-transparencia
  1169 documents, 469 amb text, 22 per OCR · actes-de-ple 129, planejament-rpuc 47, calendaris-padrons 36, convenis-col-laboracio 31, convocatories-personal 10
  portal: la data més recent és 2026-12-18, però 1 de 32 seccions amb data són d'abans del 2019
- **Lluçà** (08109) · https://seu-e.cat/ca/web/lluca/govern-obert-i-transparencia
  400 documents, 321 amb text, 59 per OCR · actes-de-ple 118, planejament-rpuc 67, convenis-col-laboracio 27, pressupost 26, ordenances-reguladores 24
  portal: la data més recent és 2026-12-13, però 0 de 54 seccions amb data són d'abans del 2019
- **Maçanet de Cabrenys** (17102) · https://seu-e.cat/ca/web/macanetdecabrenys/govern-obert-i-transparencia
  179 documents, 53 amb text, 12 per OCR · planejament-rpuc 52
  portal: la data més recent és 2026-12-13, però 2 de 42 seccions amb data són d'abans del 2019
- **Maçanet de la Selva** (17103) · https://seu-e.cat/ca/web/macanetdelaselva/govern-obert-i-transparencia
  2514 documents, 990 amb text, 54 per OCR · actes-de-ple 229, ordenances-reguladores 124, pressupost 114, convenis-col-laboracio 98, planejament-rpuc 86
  portal: la data més recent és 2026-12-17, però 0 de 77 seccions amb data són d'abans del 2019
- **Madremanya** (17097) · https://seu-e.cat/ca/web/madremanya/govern-obert-i-transparencia
  786 documents, 212 amb text, 13 per OCR · planejament-rpuc 51, actes-de-ple 41, pressupost 10, convenis-col-laboracio 9, convocatories-personal 3
  portal: la data més recent és 2026-12-18, però 2 de 33 seccions amb data són d'abans del 2019
- **Maià de Montcal** (17098) · https://seu-e.cat/ca/web/maiademontcal/govern-obert-i-transparencia
  277 documents, 76 amb text, 13 per OCR · planejament-rpuc 61
  portal: la data més recent és 2026-12-13, però 1 de 39 seccions amb data són d'abans del 2019
- **Maials** (25133) · https://seu-e.cat/ca/web/maials/govern-obert-i-transparencia
  706 documents, 628 amb text, 62 per OCR, **7 pàgines pendents** · calendaris-padrons 163, pressupost 148, actes-de-ple 108, ordenances-reguladores 70, planejament-rpuc 62
  portal: la data més recent és 2026-12-16, però 7 de 39 seccions amb data són d'abans del 2019
- **Maldà** (25130) · https://seu-e.cat/ca/web/malda/govern-obert-i-transparencia
  798 documents, 683 amb text, 30 per OCR · calendaris-padrons 192, actes-de-ple 139, pressupost 130, planejament-rpuc 59, convocatories-personal 53
  portal: la data més recent és 2026-12-16, però 7 de 43 seccions amb data són d'abans del 2019
- **Malgrat de Mar** (08110) · https://seu-e.cat/ca/web/malgratdemar/govern-obert-i-transparencia
  2683 documents, 1715 amb text, 238 per OCR · ordenances-reguladores 337, actes-de-ple 224, convocatories-personal 184, planejament-rpuc 147, resultats-personal 136
  portal: la data més recent és 2026-12-17, però 1 de 114 seccions amb data són d'abans del 2019
- **Malla** (08111) · https://seu-e.cat/ca/web/malla/govern-obert-i-transparencia
  1410 documents, 1220 amb text, 176 per OCR · actes-de-ple 167, pressupost 167, planejament-rpuc 83, ordenances-reguladores 58, calendaris-padrons 53
  portal: la data més recent és 2026-12-18, però 0 de 110 seccions amb data són d'abans del 2019
- **Manlleu** (08112) · https://seu-e.cat/ca/web/manlleu/govern-obert-i-transparencia
  8145 documents, 6272 amb text, 1347 per OCR · convocatories-personal 760, convenis-col-laboracio 692, resultats-personal 634, pressupost 620, ordenances-reguladores 380
  portal: la data més recent és 2026-12-18, però 0 de 86 seccions amb data són d'abans del 2019
- **Manresa** (08113) · https://seu-e.cat/ca/web/manresa/govern-obert-i-transparencia
  707 documents, 170 amb text, 15 per OCR, **1 pàgines pendents** · planejament-rpuc 170
  portal: cap secció no declara data d'actualització
- **Marçà** (43076) · https://seu-e.cat/ca/web/marca/govern-obert-i-transparencia
  132 documents, 59 amb text, 9 per OCR, **1 pàgines pendents** · planejament-rpuc 45
  portal: la data més recent és 2026-12-13, però 8 de 42 seccions amb data són d'abans del 2019
- **Margalef** (43075) · https://seu-e.cat/ca/web/margalef/govern-obert-i-transparencia
  859 documents, 700 amb text, 76 per OCR, **2 pàgines pendents** · pressupost 107, actes-de-ple 66, planejament-rpuc 55, calendaris-padrons 43, ordenances-reguladores 25
  portal: la data més recent és 2026-12-18, però 11 de 57 seccions amb data són d'abans del 2019
- **Marganell** (08242) · https://seu-e.cat/ca/web/marganell/govern-obert-i-transparencia
  484 documents, 339 amb text, 52 per OCR, **7 pàgines pendents** · actes-de-ple 120, planejament-rpuc 68, convenis-col-laboracio 34, pressupost 27, calendaris-padrons 22
  portal: la data més recent és 2026-12-13, però 0 de 101 seccions amb data són d'abans del 2019
- **Martorell** (08114) · https://seu-e.cat/ca/web/martorell/govern-obert-i-transparencia
  890 documents, 239 amb text, 37 per OCR · planejament-rpuc 239
  portal: cap secció no declara data d'actualització
- **Martorelles** (08115) · https://seu-e.cat/ca/web/martorelles/govern-obert-i-transparencia
  312 documents, 189 amb text, 49 per OCR, **2 pàgines pendents** · planejament-rpuc 132, pagina-web 57
  portal: cap secció no declara data d'actualització
- **Mas de Barberans** (43077) · https://seu-e.cat/ca/web/masdebarberans/govern-obert-i-transparencia
  147 documents, 78 amb text, 7 per OCR · planejament-rpuc 50
  portal: la data més recent és 2026-12-13, però 9 de 41 seccions amb data són d'abans del 2019
- **Masarac i Vilarnadal** (17100) · https://seu-e.cat/ca/web/masarac/govern-obert-i-transparencia
  763 documents, 225 amb text, 64 per OCR · planejament-rpuc 53, actes-de-ple 52, pagina-web 18, ordenances-reguladores 6, convenis-col-laboracio 5
  portal: la data més recent és 2026-12-18, però 1 de 32 seccions amb data són d'abans del 2019
- **Masdenverge** (43078) · https://seu-e.cat/ca/web/masdenverge/govern-obert-i-transparencia
  1573 documents, 1274 amb text, 82 per OCR, **6 pàgines pendents** · actes-de-ple 186, pressupost 141, ordenances-reguladores 65, planejament-rpuc 58, calendaris-padrons 41
  portal: la data més recent és 2026-12-18, però 7 de 64 seccions amb data són d'abans del 2019
- **Masies de Roda** (08116) · https://seu-e.cat/ca/web/lesmasiesderoda/govern-obert-i-transparencia
  1393 documents, 1145 amb text, 181 per OCR · actes-de-ple 152, pressupost 151, ordenances-reguladores 68, planejament-rpuc 68, pagina-web 64
  portal: la data més recent és 2026-12-18, però 67 de 117 seccions amb data són d'abans del 2019
- **Masies de Voltregà** (08117) · https://seu-e.cat/ca/web/masiesdevoltrega/govern-obert-i-transparencia
  3017 documents, 2101 amb text, 216 per OCR, **374 pàgines pendents** · pressupost 194, convocatories-personal 151, ordenances-reguladores 148, actes-de-ple 141, pagina-web 126
  portal: la data més recent és 2026-12-17, però 22 de 90 seccions amb data són d'abans del 2019
- **Masllorenç** (43079) · https://seu-e.cat/ca/web/masllorenc/govern-obert-i-transparencia
  265 documents, 189 amb text, 19 per OCR · planejament-rpuc 45
  portal: la data més recent és 2026-12-13, però 6 de 50 seccions amb data són d'abans del 2019
- **Masnou** (08118) · https://seu-e.cat/ca/web/elmasnou/govern-obert-i-transparencia
  4703 documents, 2847 amb text, 546 per OCR, **29 pàgines pendents** · calendaris-padrons 655, ordenances-reguladores 546, convocatories-personal 247, actes-de-ple 239, convenis-col-laboracio 205
  portal: la data més recent és 2026-12-17, però 9 de 78 seccions amb data són d'abans del 2019
- **Masó** (43080) · https://seu-e.cat/ca/web/lamaso/govern-obert-i-transparencia
  826 documents, 740 amb text, 28 per OCR · pressupost 194, planejament-rpuc 46, calendaris-padrons 42, ordenances-reguladores 26, convocatories-personal 19
  portal: la data més recent és 2026-12-18, però 5 de 50 seccions amb data són d'abans del 2019
- **Maspujols** (43081) · https://seu-e.cat/ca/web/maspujols/govern-obert-i-transparencia
  158 documents, 69 amb text, 16 per OCR · planejament-rpuc 53
  portal: la data més recent és 2026-12-14, però 8 de 49 seccions amb data són d'abans del 2019
- **Masquefa** (08119) · https://seu-e.cat/ca/web/masquefa/govern-obert-i-transparencia
  188 documents, 94 amb text, 25 per OCR · planejament-rpuc 94
  portal: cap secció no declara data d'actualització
- **Masroig** (43082) · https://seu-e.cat/ca/web/elmasroig/govern-obert-i-transparencia
  176 documents, 110 amb text, 29 per OCR · planejament-rpuc 45
  portal: la data més recent és 2026-12-13, però 13 de 46 seccions amb data són d'abans del 2019
- **Massalcoreig** (25131) · https://seu-e.cat/ca/web/massalcoreig/govern-obert-i-transparencia
  64 documents, 57 amb text, 5 per OCR · planejament-rpuc 57
  portal: la data més recent és 2026-12-13, però 8 de 38 seccions amb data són d'abans del 2019
- **Massanes** (17101) · https://seu-e.cat/ca/web/massanes/govern-obert-i-transparencia
  374 documents, 225 amb text, 25 per OCR · planejament-rpuc 63
  portal: la data més recent és 2026-12-13, però 0 de 115 seccions amb data són d'abans del 2019
- **Massoteres** (25132) · https://seu-e.cat/ca/web/massoteres/govern-obert-i-transparencia
  687 documents, 499 amb text, 20 per OCR, **24 pàgines pendents** · calendaris-padrons 150, pressupost 130, actes-de-ple 67, planejament-rpuc 59, ordenances-reguladores 34
  portal: la data més recent és 2026-12-16, però 6 de 38 seccions amb data són d'abans del 2019
- **Matadepera** (08120) · https://seu-e.cat/ca/web/matadepera/govern-obert-i-transparencia
  366 documents, 132 amb text, 35 per OCR, **5 pàgines pendents** · planejament-rpuc 132
  portal: cap secció no declara data d'actualització
- **Mataró** (08121) · https://seu-e.cat/ca/web/mataro/govern-obert-i-transparencia
  309 documents, 112 amb text, 40 per OCR · planejament-rpuc 112
  portal: cap secció no declara data d'actualització
- **Mediona** (08122) · https://seu-e.cat/ca/web/mediona/govern-obert-i-transparencia
  1385 documents, 947 amb text, 178 per OCR · actes-de-ple 223, planejament-rpuc 135, ordenances-reguladores 66, convocatories-personal 63, resultats-personal 55
  portal: la data més recent és 2026-12-16, però 6 de 86 seccions amb data són d'abans del 2019
- **Menàrguens** (25134) · https://seu-e.cat/ca/web/menarguens/govern-obert-i-transparencia
  820 documents, 750 amb text, 26 per OCR · calendaris-padrons 238, pressupost 167, actes-de-ple 115, pagina-sede 68, planejament-rpuc 66
  portal: la data més recent és 2026-12-16, però 9 de 39 seccions amb data són d'abans del 2019
- **Meranges** (17099) · https://seu-e.cat/ca/web/meranges/govern-obert-i-transparencia
  830 documents, 274 amb text, 32 per OCR, **25 pàgines pendents** · calendaris-padrons 84, planejament-rpuc 78, pagina-sede 52, actes-de-ple 28, pressupost 24
  portal: la data més recent és 2026-12-16, però 1 de 32 seccions amb data són d'abans del 2019
- **Mieres** (17105) · https://seu-e.cat/ca/web/mieres/govern-obert-i-transparencia
  551 documents, 426 amb text, 21 per OCR · actes-de-ple 175, planejament-rpuc 66, convenis-col-laboracio 61, ordenances-reguladores 31, convocatories-subvencions 26
  portal: la data més recent és 2026-12-13, però 0 de 54 seccions amb data són d'abans del 2019
- **Milà** (43083) · https://seu-e.cat/ca/web/elmila/govern-obert-i-transparencia
  812 documents, 539 amb text, 14 per OCR · pressupost 90, actes-de-ple 84, calendaris-padrons 44, planejament-rpuc 44, convocatories-personal 13
  portal: la data més recent és 2026-12-18, però 1 de 42 seccions amb data són d'abans del 2019
- **Miralcamp** (25135) · https://seu-e.cat/ca/web/miralcamp/govern-obert-i-transparencia
  340 documents, 236 amb text, 21 per OCR · pagina-web 171, planejament-rpuc 65
  portal: la data més recent és 2026-12-15, però 4 de 38 seccions amb data són d'abans del 2019
- **Miravet** (43084) · https://seu-e.cat/ca/web/miravet/govern-obert-i-transparencia
  578 documents, 440 amb text, 32 per OCR · planejament-rpuc 53
  portal: la data més recent és 2026-12-13, però 17 de 86 seccions amb data són d'abans del 2019
- **Moià** (08138) · https://seu-e.cat/ca/web/moia/govern-obert-i-transparencia
  191 documents, 52 amb text, 24 per OCR, **1 pàgines pendents** · planejament-rpuc 52
  portal: cap secció no declara data d'actualització
- **Molar** (43085) · https://seu-e.cat/ca/web/elmolar/govern-obert-i-transparencia
  1123 documents, 843 amb text, 54 per OCR · actes-de-ple 138, pressupost 88, planejament-rpuc 56, ordenances-reguladores 48, calendaris-padrons 46
  portal: la data més recent és 2026-12-18, però 8 de 46 seccions amb data són d'abans del 2019
- **Molins de Rei** (08123) · https://seu-e.cat/ca/web/molinsderei/govern-obert-i-transparencia
  311 documents, 130 amb text, 43 per OCR · planejament-rpuc 130
  portal: cap secció no declara data d'actualització
- **Mollerussa** (25137) · https://seu-e.cat/ca/web/mollerussa/govern-obert-i-transparencia
  179 documents, 83 amb text, 17 per OCR · planejament-rpuc 82
  portal: la data més recent és 2026-12-15, però 9 de 42 seccions amb data són d'abans del 2019
- **Mollet de Peralada** (17106) · https://seu-e.cat/ca/web/molletdeperalada/govern-obert-i-transparencia
  332 documents, 209 amb text, 15 per OCR, **10 pàgines pendents** · actes-de-ple 77, planejament-rpuc 55, pressupost 27, calendaris-padrons 17, ordenances-reguladores 12
  portal: la data més recent és 2026-12-13, però 1 de 38 seccions amb data són d'abans del 2019
- **Mollet del Vallès** (08124) · https://seu-e.cat/ca/web/molletdelvalles/govern-obert-i-transparencia
  1495 documents, 1267 amb text, 374 per OCR, **1 pàgines pendents** · ordenances-reguladores 417, calendaris-padrons 256, convenis-col-laboracio 212, actes-de-ple 163, planejament-rpuc 146
  portal: cap secció no declara data d'actualització
- **Molló** (17107) · https://seu-e.cat/ca/web/mollo/govern-obert-i-transparencia
  585 documents, 390 amb text, 42 per OCR · actes-de-ple 155, planejament-rpuc 66, convenis-col-laboracio 38, pressupost 28, ordenances-reguladores 27
  portal: la data més recent és 2026-12-13, però 18 de 72 seccions amb data són d'abans del 2019
- **Molsosa** (25136) · https://seu-e.cat/ca/web/lamolsosa/govern-obert-i-transparencia
  785 documents, 714 amb text, 26 per OCR · actes-de-ple 119, calendaris-padrons 99, pressupost 83, planejament-rpuc 67, convenis-col-laboracio 7
  portal: la data més recent és 2026-12-18, però 1 de 32 seccions amb data són d'abans del 2019
- **Monistrol de Calders** (08128) · https://seu-e.cat/ca/web/monistroldecalders/govern-obert-i-transparencia
  188 documents, 112 amb text, 31 per OCR · planejament-rpuc 44
  portal: la data més recent és 2026-12-13, però 10 de 80 seccions amb data són d'abans del 2019
- **Monistrol de Montserrat** (08127) · https://seu-e.cat/ca/web/monistroldemontserrat/govern-obert-i-transparencia
  2166 documents, 1434 amb text, 213 per OCR, **2 pàgines pendents** · pressupost 246, convocatories-personal 186, actes-de-ple 166, resultats-personal 160, ordenances-reguladores 135
  portal: la data més recent és 2026-12-16, però 6 de 96 seccions amb data són d'abans del 2019
- **Mont-ral** (43091) · https://seu-e.cat/ca/web/mont-ral/govern-obert-i-transparencia
  967 documents, 672 amb text, 39 per OCR, **4 pàgines pendents** · pressupost 140, actes-de-ple 73, convocatories-personal 45, planejament-rpuc 45, calendaris-padrons 44
  portal: la data més recent és 2026-12-18, però 5 de 53 seccions amb data són d'abans del 2019
- **Mont-ras** (17110) · https://seu-e.cat/ca/web/mont-ras/govern-obert-i-transparencia
  393 documents, 172 amb text, 15 per OCR · planejament-rpuc 66
  portal: la data més recent és 2026-12-15, però 2 de 90 seccions amb data són d'abans del 2019
- **Mont-roig del Camp** (43092) · https://seu-e.cat/ca/web/mont-roigdelcamp/govern-obert-i-transparencia
  348 documents, 63 amb text, 24 per OCR, **1 pàgines pendents** · planejament-rpuc 63
  portal: cap secció no declara data d'actualització
- **Montagut i Oix** (17109) · https://seu-e.cat/ca/web/montagutioix/govern-obert-i-transparencia
  190 documents, 73 amb text, 14 per OCR, **1 pàgines pendents** · planejament-rpuc 63
  portal: la data més recent és 2026-12-15, però 2 de 36 seccions amb data són d'abans del 2019
- **Montblanc** (43086) · https://seu-e.cat/ca/web/montblanc/govern-obert-i-transparencia
  297 documents, 101 amb text, 23 per OCR · planejament-rpuc 101
  portal: cap secció no declara data d'actualització
- **Montbrió del Camp** (43088) · https://seu-e.cat/ca/web/montbriodelcamp/govern-obert-i-transparencia
  1480 documents, 1288 amb text, 150 per OCR, **34 pàgines pendents** · pressupost 217, actes-de-ple 171, ordenances-reguladores 102, calendaris-padrons 63, planejament-rpuc 56
  portal: la data més recent és 2026-12-16, però 2 de 100 seccions amb data són d'abans del 2019
- **Montcada i Reixac** (08125) · https://seu-e.cat/ca/web/montcadaireixac/govern-obert-i-transparencia
  382 documents, 160 amb text, 39 per OCR · planejament-rpuc 160
  portal: cap secció no declara data d'actualització
- **Montclar** (08130) · https://seu-e.cat/ca/web/montclar/govern-obert-i-transparencia
  271 documents, 263 amb text, 21 per OCR · actes-de-ple 85, planejament-rpuc 65, convenis-col-laboracio 28, pressupost 25, calendaris-padrons 22
  portal: cap secció no declara data d'actualització
- **Montellà i Martinet** (25139) · https://seu-e.cat/ca/web/montellaimartinet/govern-obert-i-transparencia
  518 documents, 95 amb text, 33 per OCR, **26 pàgines pendents** · planejament-rpuc 84
  portal: la data més recent és 2026-12-13, però 16 de 49 seccions amb data són d'abans del 2019
- **Montesquiu** (08131) · https://seu-e.cat/ca/web/montesquiu/govern-obert-i-transparencia
  1439 documents, 1262 amb text, 109 per OCR · actes-de-ple 189, pressupost 140, ordenances-reguladores 100, planejament-rpuc 67, calendaris-padrons 59
  portal: la data més recent és 2026-12-19, però 2 de 84 seccions amb data són d'abans del 2019
- **Montferrer i Castellbò** (25140) · https://seu-e.cat/ca/web/montferrericastellbo/govern-obert-i-transparencia
  216 documents, 63 amb text, 11 per OCR · planejament-rpuc 61
  portal: la data més recent és 2026-12-15, però 8 de 38 seccions amb data són d'abans del 2019
- **Montferri** (43089) · https://seu-e.cat/ca/web/montferri/govern-obert-i-transparencia
  178 documents, 80 amb text, 12 per OCR, **1 pàgines pendents** · planejament-rpuc 47
  portal: la data més recent és 2026-12-13, però 15 de 53 seccions amb data són d'abans del 2019
- **Montgai** (25138) · https://seu-e.cat/ca/web/montgai/govern-obert-i-transparencia
  633 documents, 584 amb text, 22 per OCR, **2 pàgines pendents** · pressupost 142, actes-de-ple 120, calendaris-padrons 104, ordenances-reguladores 73, planejament-rpuc 64
  portal: la data més recent és 2026-12-16, però 15 de 44 seccions amb data són d'abans del 2019
- **Montgat** (08126) · https://seu-e.cat/ca/web/montgat/govern-obert-i-transparencia
  356 documents, 126 amb text, 39 per OCR · planejament-rpuc 126
  portal: cap secció no declara data d'actualització
- **Montmajor** (08132) · https://seu-e.cat/ca/web/montmajor/govern-obert-i-transparencia
  115 documents, 72 amb text, 15 per OCR · planejament-rpuc 71
  portal: la data més recent és 2026-12-13, però 1 de 91 seccions amb data són d'abans del 2019
- **Montmaneu** (08133) · https://seu-e.cat/ca/web/montmaneu/govern-obert-i-transparencia
  1135 documents, 772 amb text, 40 per OCR, **1 pàgines pendents** · actes-de-ple 173, pressupost 110, planejament-rpuc 70, calendaris-padrons 59, ordenances-reguladores 19
  portal: la data més recent és 2026-12-18, però 1 de 105 seccions amb data són d'abans del 2019
- **Montmell** (43090) · https://seu-e.cat/ca/web/elmontmell/govern-obert-i-transparencia
  276 documents, 87 amb text, 32 per OCR · planejament-rpuc 64
  portal: la data més recent és 2026-12-15, però 3 de 51 seccions amb data són d'abans del 2019
- **Montmeló** (08135) · https://seu-e.cat/ca/web/montmelo/govern-obert-i-transparencia
  365 documents, 190 amb text, 42 per OCR, **2 pàgines pendents** · planejament-rpuc 164, pagina-web 26
  portal: cap secció no declara data d'actualització
- **Montoliu de Lleida** (25142) · https://seu-e.cat/ca/web/montoliudelleida/govern-obert-i-transparencia
  974 documents, 929 amb text, 13 per OCR · pagina-sede 352, pressupost 180, calendaris-padrons 150, actes-de-ple 127, planejament-rpuc 55
  portal: la data més recent és 2026-12-16, però 13 de 45 seccions amb data són d'abans del 2019
- **Montoliu de Segarra** (25141) · https://seu-e.cat/ca/web/montoliudesegarra/govern-obert-i-transparencia
  526 documents, 480 amb text, 33 per OCR · calendaris-padrons 158, pressupost 127, actes-de-ple 66, planejament-rpuc 60, ordenances-reguladores 36
  portal: la data més recent és 2026-12-16, però 5 de 37 seccions amb data són d'abans del 2019
- **Montornès de Segarra** (25143) · https://seu-e.cat/ca/web/montornesdesegarra/govern-obert-i-transparencia
  596 documents, 416 amb text, 18 per OCR · calendaris-padrons 123, pressupost 112, planejament-rpuc 61, actes-de-ple 36, ordenances-reguladores 18
  portal: la data més recent és 2026-12-16, però 5 de 39 seccions amb data són d'abans del 2019
- **Montornès del Vallès** (08136) · https://seu-e.cat/ca/web/montornesdelvalles/govern-obert-i-transparencia
  248 documents, 147 amb text, 49 per OCR · planejament-rpuc 135, pagina-web 2
  portal: la data més recent és 2026-12-19, però 5 de 59 seccions amb data són d'abans del 2019
- **Montseny** (08137) · https://seu-e.cat/ca/web/montseny/govern-obert-i-transparencia
  914 documents, 782 amb text, 128 per OCR · actes-de-ple 213, planejament-rpuc 180, pressupost 143, ordenances-reguladores 84, calendaris-padrons 69
  portal: la data més recent és 2026-12-15, però 0 de 117 seccions amb data són d'abans del 2019
- **Móra d'Ebre** (43093) · https://seu-e.cat/ca/web/moradebre/govern-obert-i-transparencia
  224 documents, 78 amb text, 21 per OCR, **4 pàgines pendents** · planejament-rpuc 78
  portal: cap secció no declara data d'actualització
- **Móra la Nova** (43094) · https://seu-e.cat/ca/web/moralanova/govern-obert-i-transparencia
  2479 documents, 1476 amb text, 243 per OCR · pressupost 172, actes-de-ple 168, ordenances-reguladores 120, convocatories-personal 63, planejament-rpuc 60
  portal: la data més recent és 2026-12-17, però 6 de 80 seccions amb data són d'abans del 2019
- **Morell** (43095) · https://seu-e.cat/ca/web/elmorell/govern-obert-i-transparencia
  4652 documents, 3421 amb text, 302 per OCR, **18 pàgines pendents** · calendaris-padrons 355, convocatories-personal 355, resultats-personal 293, ordenances-reguladores 189, pressupost 168
  portal: la data més recent és 2026-12-17, però 0 de 83 seccions amb data són d'abans del 2019
- **Morera de Montsant** (43096) · https://seu-e.cat/ca/web/lamorerademontsant/govern-obert-i-transparencia
  373 documents, 220 amb text, 23 per OCR, **7 pàgines pendents** · actes-de-ple 98, planejament-rpuc 50, pressupost 11, convenis-col-laboracio 9, calendaris-padrons 6
  portal: la data més recent és 2026-12-13, però 4 de 68 seccions amb data són d'abans del 2019
- **Muntanyola** (08129) · https://seu-e.cat/ca/web/muntanyola/govern-obert-i-transparencia
  1210 documents, 972 amb text, 179 per OCR · pressupost 139, actes-de-ple 108, calendaris-padrons 71, planejament-rpuc 63, ordenances-reguladores 40
  portal: la data més recent és 2026-12-19, però 2 de 46 seccions amb data són d'abans del 2019
- **Mura** (08139) · https://seu-e.cat/ca/web/mura/govern-obert-i-transparencia
  1277 documents, 986 amb text, 77 per OCR · pressupost 131, actes-de-ple 116, planejament-rpuc 69, ordenances-reguladores 62, calendaris-padrons 53
  portal: la data més recent és 2026-12-18, però 0 de 96 seccions amb data són d'abans del 2019
- **Nalec** (25145) · https://seu-e.cat/ca/web/nalec/govern-obert-i-transparencia
  489 documents, 477 amb text, 13 per OCR · calendaris-padrons 134, actes-de-ple 116, pressupost 101, planejament-rpuc 58, ordenances-reguladores 18
  portal: la data més recent és 2026-12-16, però 9 de 41 seccions amb data són d'abans del 2019
- **Naut Aran** (25025) · https://seu-e.cat/ca/web/nautaran/govern-obert-i-transparencia
  430 documents, 142 amb text, 27 per OCR, **78 pàgines pendents** · planejament-rpuc 69
  portal: la data més recent és 2026-12-15, però 2 de 37 seccions amb data són d'abans del 2019
- **Navarcles** (08140) · https://seu-e.cat/ca/web/navarcles/govern-obert-i-transparencia
  348 documents, 79 amb text, 24 per OCR · planejament-rpuc 79
  portal: cap secció no declara data d'actualització
- **Navàs** (08141) · https://seu-e.cat/ca/web/navas/govern-obert-i-transparencia
  1904 documents, 1435 amb text, 262 per OCR · pressupost 260, ordenances-reguladores 256, actes-de-ple 163, convenis-col-laboracio 93, convocatories-personal 89
  portal: la data més recent és 2026-12-17, però 0 de 116 seccions amb data són d'abans del 2019
- **Navata** (17111) · https://seu-e.cat/ca/web/navata/govern-obert-i-transparencia
  426 documents, 289 amb text, 9 per OCR · planejament-rpuc 60
  portal: la data més recent és 2026-12-15, però 12 de 70 seccions amb data són d'abans del 2019
- **Navès** (25146) · https://seu-e.cat/ca/web/naves/govern-obert-i-transparencia
  298 documents, 184 amb text, 76 per OCR, **1 pàgines pendents** · actes-de-ple 113, planejament-rpuc 71
  portal: cap secció no declara data d'actualització
- **Nou de Berguedà** (08142) · https://seu-e.cat/ca/web/lanoudebergueda/govern-obert-i-transparencia
  617 documents, 444 amb text, 55 per OCR · planejament-rpuc 78, actes-de-ple 53, calendaris-padrons 39, ordenances-reguladores 28, ordenances-fiscals 7
  portal: la data més recent és 2026-12-17, però 1 de 34 seccions amb data són d'abans del 2019
- **Nou de Gaià** (43097) · https://seu-e.cat/ca/web/lanoudegaia/govern-obert-i-transparencia
  191 documents, 100 amb text, 17 per OCR · planejament-rpuc 52
  portal: la data més recent és 2026-12-13, però 2 de 86 seccions amb data són d'abans del 2019
- **Nulles** (43098) · https://seu-e.cat/ca/web/nulles/govern-obert-i-transparencia
  185 documents, 83 amb text, 21 per OCR · planejament-rpuc 48
  portal: la data més recent és 2026-12-13, però 9 de 48 seccions amb data són d'abans del 2019
- **Odèn** (25148) · https://seu-e.cat/ca/web/oden/govern-obert-i-transparencia
  1119 documents, 928 amb text, 24 per OCR, **6 pàgines pendents** · calendaris-padrons 152, actes-de-ple 113, pressupost 83, planejament-rpuc 75, ordenances-reguladores 45
  portal: la data més recent és 2026-12-18, però 1 de 32 seccions amb data són d'abans del 2019
- **Òdena** (08143) · https://seu-e.cat/ca/web/odena/govern-obert-i-transparencia
  2551 documents, 986 amb text, 47 per OCR, **1 pàgines pendents** · actes-de-ple 231, planejament-rpuc 89, ordenances-reguladores 65, calendaris-padrons 43, convenis-col-laboracio 31
  portal: la data més recent és 2026-12-17, però 5 de 43 seccions amb data són d'abans del 2019
- **Ogassa** (17112) · https://seu-e.cat/ca/web/ogassa/govern-obert-i-transparencia
  986 documents, 530 amb text, 149 per OCR · actes-de-ple 123, pressupost 54, planejament-rpuc 53, calendaris-padrons 35, convenis-col-laboracio 25
  portal: la data més recent és 2026-12-18, però 1 de 55 seccions amb data són d'abans del 2019
- **Olèrdola** (08145) · https://seu-e.cat/ca/web/olerdola/govern-obert-i-transparencia
  3333 documents, 1899 amb text, 151 per OCR, **59 pàgines pendents** · convenis-col-laboracio 150, actes-de-ple 149, convocatories-personal 138, planejament-rpuc 137, pressupost 129
  portal: la data més recent és 2026-12-17, però 15 de 71 seccions amb data són d'abans del 2019
- **Olesa de Bonesvalls** (08146) · https://seu-e.cat/ca/web/olesadebonesvalls/govern-obert-i-transparencia
  1629 documents, 1352 amb text, 220 per OCR, **3 pàgines pendents** · pagina-sede 528, pressupost 255, planejament-rpuc 134, actes-de-ple 122, ordenances-reguladores 116
  portal: cap secció no declara data d'actualització
- **Olesa de Montserrat** (08147) · https://seu-e.cat/ca/web/olesademontserrat/govern-obert-i-transparencia
  816 documents, 236 amb text, 39 per OCR · planejament-rpuc 236
  portal: cap secció no declara data d'actualització
- **Oliana** (25149) · https://seu-e.cat/ca/web/oliana/govern-obert-i-transparencia
  148 documents, 68 amb text, 13 per OCR · planejament-rpuc 62
  portal: la data més recent és 2026-12-15, però 2 de 35 seccions amb data són d'abans del 2019
- **Oliola** (25150) · https://seu-e.cat/ca/web/oliola/govern-obert-i-transparencia
  525 documents, 505 amb text, 42 per OCR · pressupost 171, calendaris-padrons 120, actes-de-ple 101, planejament-rpuc 58, ordenances-reguladores 23
  portal: la data més recent és 2026-12-16, però 8 de 38 seccions amb data són d'abans del 2019
- **Olius** (25151) · https://seu-e.cat/ca/web/olius/govern-obert-i-transparencia
  392 documents, 192 amb text, 59 per OCR, **1 pàgines pendents** · planejament-rpuc 83
  portal: la data més recent és 2026-12-15, però 4 de 42 seccions amb data són d'abans del 2019
- **Olivella** (08148) · https://seu-e.cat/ca/web/olivella/govern-obert-i-transparencia
  1832 documents, 1421 amb text, 203 per OCR, **605 pàgines pendents** · pressupost 191, actes-de-ple 150, convenis-col-laboracio 139, ordenances-reguladores 135, planejament-rpuc 135
  portal: la data més recent és 2026-12-19, però 7 de 84 seccions amb data són d'abans del 2019
- **Olost** (08149) · https://seu-e.cat/ca/web/olost/govern-obert-i-transparencia
  168 documents, 81 amb text, 19 per OCR, **5 pàgines pendents** · planejament-rpuc 75
  portal: la data més recent és 2026-12-15, però 3 de 67 seccions amb data són d'abans del 2019
- **Olot** (17114) · https://seu-e.cat/ca/web/olot/govern-obert-i-transparencia
  267 documents, 124 amb text, 24 per OCR, **2 pàgines pendents** · planejament-rpuc 124
  portal: cap secció no declara data d'actualització
- **Oluges** (25152) · https://seu-e.cat/ca/web/lesoluges/govern-obert-i-transparencia
  1071 documents, 847 amb text, 105 per OCR · calendaris-padrons 158, pressupost 97, actes-de-ple 90, planejament-rpuc 59, ordenances-reguladores 27
  portal: la data més recent és 2026-12-18, però 6 de 40 seccions amb data són d'abans del 2019
- **Olvan** (08144) · https://seu-e.cat/ca/web/olvan/govern-obert-i-transparencia
  315 documents, 113 amb text, 26 per OCR, **2 pàgines pendents** · planejament-rpuc 84
  portal: la data més recent és 2026-12-14, però 3 de 78 seccions amb data són d'abans del 2019
- **Omellons** (25153) · https://seu-e.cat/ca/web/elsomellons/govern-obert-i-transparencia
  544 documents, 526 amb text, 42 per OCR · calendaris-padrons 149, actes-de-ple 132, pressupost 130, planejament-rpuc 61, ordenances-reguladores 31
  portal: la data més recent és 2026-12-16, però 10 de 41 seccions amb data són d'abans del 2019
- **Omells de na Gaia** (25154) · https://seu-e.cat/ca/web/elsomellsdenagaia/govern-obert-i-transparencia
  551 documents, 518 amb text, 30 per OCR · calendaris-padrons 150, pressupost 121, actes-de-ple 107, planejament-rpuc 57, ordenances-reguladores 28
  portal: la data més recent és 2026-12-16, però 7 de 43 seccions amb data són d'abans del 2019
- **Ordis** (17115) · https://seu-e.cat/ca/web/ordis/govern-obert-i-transparencia
  228 documents, 65 amb text, 17 per OCR · planejament-rpuc 62
  portal: la data més recent és 2026-12-13, però 1 de 34 seccions amb data són d'abans del 2019
- **Organyà** (25155) · https://seu-e.cat/ca/web/organya/govern-obert-i-transparencia
  949 documents, 741 amb text, 87 per OCR, **14 pàgines pendents** · pressupost 191, actes-de-ple 176, calendaris-padrons 84, planejament-rpuc 69, convocatories-personal 49
  portal: la data més recent és 2026-12-16, però 3 de 36 seccions amb data són d'abans del 2019
- **Orís** (08150) · https://seu-e.cat/ca/web/oris/govern-obert-i-transparencia
  1246 documents, 1078 amb text, 185 per OCR, **1 pàgines pendents** · pagina-sede 323, pressupost 265, actes-de-ple 147, convocatories-subvencions 99, planejament-rpuc 75
  portal: la data més recent és 2026-12-16, però 1 de 51 seccions amb data són d'abans del 2019
- **Oristà** (08151) · https://seu-e.cat/ca/web/orista/govern-obert-i-transparencia
  142 documents, 75 amb text, 23 per OCR, **2 pàgines pendents** · planejament-rpuc 75
  portal: la data més recent és 2026-12-13, però 1 de 33 seccions amb data són d'abans del 2019
- **Orpí** (08152) · https://seu-e.cat/ca/web/orpi/govern-obert-i-transparencia
  831 documents, 506 amb text, 81 per OCR · pressupost 83, planejament-rpuc 73, calendaris-padrons 60, ordenances-reguladores 29, actes-de-ple 28
  portal: la data més recent és 2026-12-18, però 1 de 91 seccions amb data són d'abans del 2019
- **Òrrius** (08153) · https://seu-e.cat/ca/web/orrius/govern-obert-i-transparencia
  1144 documents, 949 amb text, 144 per OCR, **2 pàgines pendents** · pagina-sede 174, pressupost 138, planejament-rpuc 120, actes-de-ple 118, ordenances-reguladores 64
  portal: la data més recent és 2026-12-16, però 1 de 108 seccions amb data són d'abans del 2019
- **Os de Balaguer** (25156) · https://seu-e.cat/ca/web/osdebalaguer/govern-obert-i-transparencia
  197 documents, 66 amb text, 14 per OCR · planejament-rpuc 66
  portal: la data més recent és 2026-12-15, però 6 de 37 seccions amb data són d'abans del 2019
- **Osor** (17116) · https://seu-e.cat/ca/web/osor/govern-obert-i-transparencia
  226 documents, 132 amb text, 5 per OCR · planejament-rpuc 53
  portal: la data més recent és 2026-12-13, però 0 de 88 seccions amb data són d'abans del 2019
- **Ossó de Sió** (25157) · https://seu-e.cat/ca/web/ossodesio/govern-obert-i-transparencia
  593 documents, 528 amb text, 7 per OCR · calendaris-padrons 103, planejament-rpuc 60, actes-de-ple 59, pressupost 44, ordenances-reguladores 13
  portal: la data més recent és 2026-12-18, però 7 de 39 seccions amb data són d'abans del 2019
- **Pacs del Penedès** (08154) · https://seu-e.cat/ca/web/pacsdelpenedes/govern-obert-i-transparencia
  369 documents, 202 amb text, 56 per OCR · planejament-rpuc 136
  portal: la data més recent és 2026-12-15, però 0 de 88 seccions amb data són d'abans del 2019
- **Palafolls** (08155) · https://seu-e.cat/ca/web/palafolls/govern-obert-i-transparencia
  244 documents, 132 amb text, 42 per OCR · planejament-rpuc 132
  portal: cap secció no declara data d'actualització
- **Palafrugell** (17117) · https://seu-e.cat/ca/web/palafrugell/govern-obert-i-transparencia
  493 documents, 122 amb text, 11 per OCR · planejament-rpuc 122
  portal: cap secció no declara data d'actualització
- **Palamós i Sant Joan** (17118) · https://seu-e.cat/ca/web/palamos/govern-obert-i-transparencia
  3292 documents, 1264 amb text, 90 per OCR, **159 pàgines pendents** · convenis-col-laboracio 197, actes-de-ple 182, convocatories-personal 145, planejament-rpuc 132, ordenances-reguladores 119
  portal: la data més recent és 2026-12-17, però 4 de 90 seccions amb data són d'abans del 2019
- **Palau d'Anglesola** (25158) · https://seu-e.cat/ca/web/elpalaudanglesola/govern-obert-i-transparencia
  1808 documents, 1346 amb text, 197 per OCR, **5 pàgines pendents** · calendaris-padrons 140, actes-de-ple 132, pressupost 125, planejament-rpuc 65, ordenances-reguladores 61
  portal: la data més recent és 2026-12-17, però 5 de 54 seccions amb data són d'abans del 2019
- **Palau de Santa Eulàlia** (17119) · https://seu-e.cat/ca/web/palaudesantaeulalia/govern-obert-i-transparencia
  958 documents, 384 amb text, 24 per OCR, **6 pàgines pendents** · planejament-rpuc 56, pressupost 49, actes-de-ple 47, ordenances-reguladores 32, convenis-col-laboracio 14
  portal: la data més recent és 2026-12-18, però 0 de 93 seccions amb data són d'abans del 2019
- **Palau-sator** (17121) · https://seu-e.cat/ca/web/palau-sator/govern-obert-i-transparencia
  459 documents, 320 amb text, 10 per OCR · actes-de-ple 151, planejament-rpuc 56, ordenances-reguladores 25, pressupost 25, calendaris-padrons 21
  portal: la data més recent és 2026-12-13, però 3 de 42 seccions amb data són d'abans del 2019
- **Palau-saverdera** (17120) · https://seu-e.cat/ca/web/palau-saverdera/govern-obert-i-transparencia
  295 documents, 68 amb text, 22 per OCR · planejament-rpuc 68
  portal: la data més recent és 2026-12-15, però 1 de 40 seccions amb data són d'abans del 2019
- **Palau-solità i Plegamans** (08156) · https://seu-e.cat/ca/web/palau-solitaiplegamans/govern-obert-i-transparencia
  328 documents, 161 amb text, 47 per OCR, **10 pàgines pendents** · planejament-rpuc 161
  portal: cap secció no declara data d'actualització
- **Pallaresos** (43100) · https://seu-e.cat/ca/web/elspallaresos/govern-obert-i-transparencia
  1409 documents, 1087 amb text, 75 per OCR, **8 pàgines pendents** · pressupost 208, ordenances-reguladores 174, convocatories-personal 133, actes-de-ple 114, planejament-rpuc 106
  portal: la data més recent és 2026-12-19, però 4 de 72 seccions amb data són d'abans del 2019
- **Pallejà** (08157) · https://seu-e.cat/ca/web/palleja/govern-obert-i-transparencia
  273 documents, 155 amb text, 45 per OCR, **1 pàgines pendents** · planejament-rpuc 132, pagina-web 23
  portal: la data més recent és 2026-12-15, però 0 de 34 seccions amb data són d'abans del 2019
- **Palma d'Ebre** (43099) · https://seu-e.cat/ca/web/palmadebre/govern-obert-i-transparencia
  1310 documents, 1152 amb text, 35 per OCR · pressupost 191, actes-de-ple 118, calendaris-padrons 52, planejament-rpuc 50, convocatories-personal 32
  portal: la data més recent és 2026-12-19, però 7 de 73 seccions amb data són d'abans del 2019
- **Palma de Cervelló** (08905) · https://seu-e.cat/ca/web/lapalmadecervello/govern-obert-i-transparencia
  1079 documents, 742 amb text, 165 per OCR · pressupost 187, actes-de-ple 146, planejament-rpuc 125, convocatories-personal 103, calendaris-padrons 66
  portal: la data més recent és 2026-12-13, però 3 de 55 seccions amb data són d'abans del 2019
- **Palol de Revardit** (17123) · https://seu-e.cat/ca/web/palolderevardit/govern-obert-i-transparencia
  269 documents, 87 amb text, 15 per OCR · planejament-rpuc 58
  portal: la data més recent és 2026-12-13, però 3 de 37 seccions amb data són d'abans del 2019
- **Pals** (17124) · https://seu-e.cat/ca/web/pals/govern-obert-i-transparencia
  2355 documents, 1436 amb text, 41 per OCR · pagina-sede 661, actes-de-ple 207, ordenances-reguladores 193, pressupost 88, convocatories-personal 81
  portal: cap secció no declara data d'actualització
- **Papiol** (08158) · https://seu-e.cat/ca/web/elpapiol/govern-obert-i-transparencia
  1530 documents, 1274 amb text, 194 per OCR · pressupost 260, convocatories-personal 165, ordenances-reguladores 149, actes-de-ple 147, resultats-personal 140
  portal: la data més recent és 2026-12-13, però 22 de 67 seccions amb data són d'abans del 2019
- **Pardines** (17125) · https://seu-e.cat/ca/web/pardines/govern-obert-i-transparencia
  1283 documents, 562 amb text, 96 per OCR, **9 pàgines pendents** · actes-de-ple 99, planejament-rpuc 56, pressupost 44, convenis-col-laboracio 39, calendaris-padrons 37
  portal: la data més recent és 2026-12-18, però 3 de 67 seccions amb data són d'abans del 2019
- **Parets del Vallès** (08159) · https://seu-e.cat/ca/web/paretsdelvalles/govern-obert-i-transparencia
  434 documents, 250 amb text, 53 per OCR, **113 pàgines pendents** · planejament-rpuc 158, pagina-web 92
  portal: la data més recent és 2026-12-17, però 0 de 104 seccions amb data són d'abans del 2019
- **Parlavà** (17126) · https://seu-e.cat/ca/web/parlava/govern-obert-i-transparencia
  233 documents, 79 amb text, 19 per OCR · planejament-rpuc 68
  portal: la data més recent és 2026-12-13, però 15 de 61 seccions amb data són d'abans del 2019
- **Passanant i Belltall** (43101) · https://seu-e.cat/ca/web/passanantibelltall/govern-obert-i-transparencia
  803 documents, 607 amb text, 18 per OCR · actes-de-ple 113, planejament-rpuc 48, convocatories-personal 44, resultats-personal 44, ordenances-reguladores 27
  portal: la data més recent és 2026-12-17, però 14 de 43 seccions amb data són d'abans del 2019
- **Pau** (17128) · https://seu-e.cat/ca/web/pau/govern-obert-i-transparencia
  580 documents, 329 amb text, 22 per OCR, **12 pàgines pendents** · planejament-rpuc 59
  portal: la data més recent és 2026-12-13, però 11 de 62 seccions amb data són d'abans del 2019
- **Paüls** (43102) · https://seu-e.cat/ca/web/pauls/govern-obert-i-transparencia
  1187 documents, 951 amb text, 165 per OCR, **11 pàgines pendents** · actes-de-ple 175, pressupost 83, planejament-rpuc 47, calendaris-padrons 46, pagina-web 42
  portal: la data més recent és 2026-12-18, però 3 de 60 seccions amb data són d'abans del 2019
- **Pedret i Marzà** (17129) · https://seu-e.cat/ca/web/pedretimarza/govern-obert-i-transparencia
  1421 documents, 577 amb text, 11 per OCR · actes-de-ple 125, planejament-rpuc 54, calendaris-padrons 18, pressupost 16, ordenances-reguladores 15
  portal: la data més recent és 2026-12-18, però 1 de 47 seccions amb data són d'abans del 2019
- **Penelles** (25164) · https://seu-e.cat/ca/web/penelles/govern-obert-i-transparencia
  644 documents, 599 amb text, 41 per OCR · calendaris-padrons 188, actes-de-ple 143, pressupost 140, planejament-rpuc 61, ordenances-reguladores 20
  portal: la data més recent és 2026-12-16, però 7 de 37 seccions amb data són d'abans del 2019
- **Pera** (17130) · https://seu-e.cat/ca/web/lapera/govern-obert-i-transparencia
  492 documents, 298 amb text, 33 per OCR, **1 pàgines pendents** · actes-de-ple 144, planejament-rpuc 59, pressupost 26, calendaris-padrons 24, ordenances-reguladores 14
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Perafita** (08160) · https://seu-e.cat/ca/web/perafita/govern-obert-i-transparencia
  163 documents, 70 amb text, 16 per OCR · planejament-rpuc 68
  portal: la data més recent és 2026-12-13, però 10 de 53 seccions amb data són d'abans del 2019
- **Perafort** (43103) · https://seu-e.cat/ca/web/perafort/govern-obert-i-transparencia
  1016 documents, 785 amb text, 51 per OCR · pressupost 176, actes-de-ple 149, pagina-sede 125, planejament-rpuc 105, ordenances-reguladores 69
  portal: la data més recent és 2026-12-16, però 1 de 89 seccions amb data són d'abans del 2019
- **Peralada** (17132) · https://seu-e.cat/ca/web/peralada/govern-obert-i-transparencia
  1632 documents, 718 amb text, 104 per OCR · actes-de-ple 165, pressupost 92, ordenances-reguladores 80, planejament-rpuc 78, convocatories-personal 42
  portal: la data més recent és 2026-12-17, però 4 de 83 seccions amb data són d'abans del 2019
- **Peramola** (25165) · https://seu-e.cat/ca/web/peramola/govern-obert-i-transparencia
  573 documents, 450 amb text, 35 per OCR, **9 pàgines pendents** · actes-de-ple 151, planejament-rpuc 66, convocatories-personal 26, convenis-col-laboracio 24, resultats-personal 24
  portal: la data més recent és 2026-12-13, però 7 de 37 seccions amb data són d'abans del 2019
- **Perelló** (43104) · https://seu-e.cat/ca/web/elperello/govern-obert-i-transparencia
  344 documents, 123 amb text, 13 per OCR · planejament-rpuc 56
  portal: la data més recent és 2026-12-15, però 7 de 87 seccions amb data són d'abans del 2019
- **Piera** (08161) · https://seu-e.cat/ca/web/piera/govern-obert-i-transparencia
  544 documents, 294 amb text, 24 per OCR, **1 pàgines pendents** · planejament-rpuc 94
  portal: la data més recent és 2026-12-17, però 2 de 92 seccions amb data són d'abans del 2019
- **Piles** (43105) · https://seu-e.cat/ca/web/lespiles/govern-obert-i-transparencia
  1005 documents, 760 amb text, 29 per OCR, **9 pàgines pendents** · actes-de-ple 115, pressupost 109, calendaris-padrons 65, planejament-rpuc 46, ordenances-reguladores 15
  portal: la data més recent és 2026-12-18, però 6 de 63 seccions amb data són d'abans del 2019
- **Pineda de Mar** (08163) · https://seu-e.cat/ca/web/pinedademar/govern-obert-i-transparencia
  303 documents, 142 amb text, 35 per OCR · planejament-rpuc 142
  portal: cap secció no declara data d'actualització
- **Pinell de Brai** (43106) · https://seu-e.cat/ca/web/pinelldebrai/govern-obert-i-transparencia
  246 documents, 103 amb text, 21 per OCR · planejament-rpuc 52
  portal: la data més recent és 2026-12-14, però 2 de 72 seccions amb data són d'abans del 2019
- **Pinell de Solsonès** (25166) · https://seu-e.cat/ca/web/pinelldesolsones/govern-obert-i-transparencia
  356 documents, 277 amb text, 26 per OCR · actes-de-ple 165, planejament-rpuc 71, pressupost 17, calendaris-padrons 9, convenis-col-laboracio 7
  portal: la data més recent és 2026-12-13, però 3 de 34 seccions amb data són d'abans del 2019
- **Pinós** (25167) · https://seu-e.cat/ca/web/pinos/govern-obert-i-transparencia
  1180 documents, 801 amb text, 24 per OCR · actes-de-ple 146, calendaris-padrons 108, planejament-rpuc 78, pressupost 77, ordenances-reguladores 16
  portal: la data més recent és 2026-12-18, però 2 de 32 seccions amb data són d'abans del 2019
- **Pira** (43107) · https://seu-e.cat/ca/web/pira/govern-obert-i-transparencia
  185 documents, 63 amb text, 18 per OCR · planejament-rpuc 53
  portal: la data més recent és 2026-12-13, però 0 de 52 seccions amb data són d'abans del 2019
- **Pla de Santa Maria** (43108) · https://seu-e.cat/ca/web/pladesantamaria/govern-obert-i-transparencia
  1368 documents, 1138 amb text, 167 per OCR, **701 pàgines pendents** · pressupost 143, calendaris-padrons 96, ordenances-reguladores 87, actes-de-ple 86, convocatories-personal 69
  portal: la data més recent és 2026-12-16, però 1 de 49 seccions amb data són d'abans del 2019
- **Pla del Penedès** (08164) · https://seu-e.cat/ca/web/elpladelpenedes/govern-obert-i-transparencia
  942 documents, 684 amb text, 108 per OCR, **5 pàgines pendents** · actes-de-ple 178, pressupost 160, planejament-rpuc 131, calendaris-padrons 53, ordenances-reguladores 47
  portal: la data més recent és 2026-12-13, però 0 de 107 seccions amb data són d'abans del 2019
- **Planes d'Hostoles** (17133) · https://seu-e.cat/ca/web/lesplanesdhostoles/govern-obert-i-transparencia
  1399 documents, 1198 amb text, 75 per OCR, **1 pàgines pendents** · calendaris-padrons 177, pressupost 120, actes-de-ple 115, ordenances-reguladores 83, planejament-rpuc 64
  portal: la data més recent és 2026-12-13, però 5 de 91 seccions amb data són d'abans del 2019
- **Planoles** (17134) · https://seu-e.cat/ca/web/planoles/govern-obert-i-transparencia
  640 documents, 362 amb text, 37 per OCR, **9 pàgines pendents** · actes-de-ple 165, planejament-rpuc 61, convenis-col-laboracio 40, pressupost 26, ordenances-reguladores 24
  portal: la data més recent és 2026-12-13, però 3 de 44 seccions amb data són d'abans del 2019
- **Plans de Sió** (25911) · https://seu-e.cat/ca/web/elsplansdesio/govern-obert-i-transparencia
  266 documents, 67 amb text, 10 per OCR · planejament-rpuc 57, pagina-web 10
  portal: la data més recent és 2026-12-13, però 11 de 40 seccions amb data són d'abans del 2019
- **Poal** (25168) · https://seu-e.cat/ca/web/elpoal/govern-obert-i-transparencia
  731 documents, 683 amb text, 36 per OCR · calendaris-padrons 223, actes-de-ple 126, pressupost 104, planejament-rpuc 63, ordenances-reguladores 30
  portal: la data més recent és 2026-12-16, però 8 de 45 seccions amb data són d'abans del 2019
- **Pobla de Cérvoles** (25169) · https://seu-e.cat/ca/web/lapobladecervoles/govern-obert-i-transparencia
  225 documents, 187 amb text, 9 per OCR · actes-de-ple 88, planejament-rpuc 52, pressupost 18, calendaris-padrons 13, ordenances-reguladores 13
  portal: la data més recent és 2026-12-13, però 10 de 41 seccions amb data són d'abans del 2019
- **Pobla de Claramunt** (08165) · https://seu-e.cat/ca/web/lapobladeclaramunt/govern-obert-i-transparencia
  1614 documents, 956 amb text, 30 per OCR, **147 pàgines pendents** · actes-de-ple 206, pressupost 205, planejament-rpuc 104, convocatories-personal 100, ordenances-reguladores 90
  portal: la data més recent és 2026-12-13, però 0 de 87 seccions amb data són d'abans del 2019
- **Pobla de Lillet** (08166) · https://seu-e.cat/ca/web/lapobladelillet/govern-obert-i-transparencia
  843 documents, 685 amb text, 58 per OCR · pressupost 144, actes-de-ple 92, convocatories-personal 77, planejament-rpuc 77, ordenances-reguladores 74
  portal: la data més recent és 2026-12-13, però 1 de 79 seccions amb data són d'abans del 2019
- **Pobla de Mafumet** (43109) · https://seu-e.cat/ca/web/lapoblademafumet/govern-obert-i-transparencia
  941 documents, 487 amb text, 48 per OCR · actes-de-ple 200, planejament-rpuc 55, convenis-col-laboracio 13
  portal: la data més recent és 2026-12-19, però 2 de 61 seccions amb data són d'abans del 2019
- **Pobla de Massaluca** (43110) · https://seu-e.cat/ca/web/lapoblademassaluca/govern-obert-i-transparencia
  977 documents, 884 amb text, 143 per OCR · actes-de-ple 133, pressupost 126, calendaris-padrons 100, planejament-rpuc 54, ordenances-reguladores 21
  portal: la data més recent és 2026-12-19, però 11 de 73 seccions amb data són d'abans del 2019
- **Pobla de Montornès** (43111) · https://seu-e.cat/ca/web/poblademontornes/govern-obert-i-transparencia
  571 documents, 217 amb text, 48 per OCR, **3 pàgines pendents** · pagina-web 156, planejament-rpuc 61
  portal: la data més recent és 2026-12-15, però 0 de 33 seccions amb data són d'abans del 2019
- **Pobla de Segur** (25171) · https://seu-e.cat/ca/web/lapobladesegur/govern-obert-i-transparencia
  283 documents, 187 amb text, 25 per OCR, **2 pàgines pendents** · pagina-web 113, planejament-rpuc 74
  portal: la data més recent és 2026-12-15, però 2 de 32 seccions amb data són d'abans del 2019
- **Poboleda** (43112) · https://seu-e.cat/ca/web/poboleda/govern-obert-i-transparencia
  742 documents, 588 amb text, 26 per OCR · pressupost 172, actes-de-ple 105, planejament-rpuc 51, convocatories-personal 50, resultats-personal 33
  portal: la data més recent és 2026-12-13, però 0 de 68 seccions amb data són d'abans del 2019
- **Polinyà** (08167) · https://seu-e.cat/ca/web/polinya/govern-obert-i-transparencia
  193 documents, 131 amb text, 43 per OCR · planejament-rpuc 131
  portal: cap secció no declara data d'actualització
- **Pont d'Armentera** (43113) · https://seu-e.cat/ca/web/elpontdarmentera/govern-obert-i-transparencia
  1351 documents, 1062 amb text, 49 per OCR · actes-de-ple 173, pressupost 123, calendaris-padrons 62, pagina-web 49, ordenances-reguladores 46
  portal: la data més recent és 2026-12-18, però 16 de 50 seccions amb data són d'abans del 2019
- **Pont de Bar** (25030) · https://seu-e.cat/ca/web/elpontdebar/govern-obert-i-transparencia
  732 documents, 584 amb text, 46 per OCR · calendaris-padrons 99, actes-de-ple 74, planejament-rpuc 53, pressupost 39, ordenances-reguladores 34
  portal: la data més recent és 2026-12-18, però 23 de 53 seccions amb data són d'abans del 2019
- **Pont de Molins** (17135) · https://seu-e.cat/ca/web/pontdemolins/govern-obert-i-transparencia
  516 documents, 78 amb text, 18 per OCR · planejament-rpuc 65
  portal: la data més recent és 2026-12-13, però 6 de 53 seccions amb data són d'abans del 2019
- **Pont de Suert** (25173) · https://seu-e.cat/ca/web/elpontdesuert/govern-obert-i-transparencia
  1346 documents, 1113 amb text, 29 per OCR, **6 pàgines pendents** · calendaris-padrons 143, pressupost 104, pagina-web 101, actes-de-ple 99, planejament-rpuc 69
  portal: la data més recent és 2026-12-19, però 1 de 32 seccions amb data són d'abans del 2019
- **Pont de Vilomara i Rocafort** (08182) · https://seu-e.cat/ca/web/elpontdevilomarairocafort/govern-obert-i-transparencia
  1161 documents, 677 amb text, 107 per OCR · pressupost 112, ordenances-reguladores 111, planejament-rpuc 96, convenis-col-laboracio 78, calendaris-padrons 60
  portal: la data més recent és 2026-12-13, però 26 de 83 seccions amb data són d'abans del 2019
- **Pontils** (43141) · https://seu-e.cat/ca/web/pontils/govern-obert-i-transparencia
  954 documents, 743 amb text, 32 per OCR, **6 pàgines pendents** · pressupost 113, actes-de-ple 109, calendaris-padrons 60, planejament-rpuc 46, ordenances-reguladores 16
  portal: la data més recent és 2026-12-18, però 4 de 61 seccions amb data són d'abans del 2019
- **Pontons** (08168) · https://seu-e.cat/ca/web/pontons/govern-obert-i-transparencia
  663 documents, 483 amb text, 52 per OCR · planejament-rpuc 146
  portal: la data més recent és 2026-12-13, però 5 de 90 seccions amb data són d'abans del 2019
- **Pontós** (17136) · https://seu-e.cat/ca/web/pontos/govern-obert-i-transparencia
  234 documents, 98 amb text, 9 per OCR · planejament-rpuc 54, calendaris-padrons 17, ordenances-reguladores 16, actes-de-ple 11
  portal: cap secció no declara data d'actualització
- **Ponts** (25172) · https://seu-e.cat/ca/web/ponts/govern-obert-i-transparencia
  2024 documents, 1862 amb text, 71 per OCR · pagina-sede 452, pressupost 155, calendaris-padrons 153, actes-de-ple 145, ordenances-reguladores 88
  portal: la data més recent és 2026-12-19, però 10 de 40 seccions amb data són d'abans del 2019
- **Porqueres** (17137) · https://seu-e.cat/ca/web/porqueres/govern-obert-i-transparencia
  2045 documents, 1239 amb text, 73 per OCR · actes-de-ple 227, pressupost 101, ordenances-reguladores 92, planejament-rpuc 68, convenis-col-laboracio 66
  portal: la data més recent és 2026-12-19, però 2 de 93 seccions amb data són d'abans del 2019
- **Porrera** (43114) · https://seu-e.cat/ca/web/porrera/govern-obert-i-transparencia
  306 documents, 238 amb text, 15 per OCR, **1 pàgines pendents** · planejament-rpuc 48
  portal: la data més recent és 2026-12-13, però 8 de 41 seccions amb data són d'abans del 2019
- **Port de la Selva** (17140) · https://seu-e.cat/ca/web/elportdelaselva/govern-obert-i-transparencia
  1976 documents, 1516 amb text, 95 per OCR, **15 pàgines pendents** · pagina-sede 548, pressupost 253, ordenances-reguladores 143, actes-de-ple 137, convocatories-personal 121
  portal: la data més recent és 2026-12-16, però 11 de 40 seccions amb data són d'abans del 2019
- **Portbou** (17138) · https://seu-e.cat/ca/web/portbou/govern-obert-i-transparencia
  284 documents, 102 amb text, 14 per OCR · planejament-rpuc 69
  portal: la data més recent és 2026-12-15, però 1 de 48 seccions amb data són d'abans del 2019
- **Portella** (25174) · https://seu-e.cat/ca/web/laportella/govern-obert-i-transparencia
  646 documents, 578 amb text, 64 per OCR, **8 pàgines pendents** · calendaris-padrons 172, pressupost 117, actes-de-ple 102, planejament-rpuc 65, ordenances-reguladores 58
  portal: la data més recent és 2026-12-16, però 4 de 35 seccions amb data són d'abans del 2019
- **Pradell de la Teixeta** (43115) · https://seu-e.cat/ca/web/pradelldelateixeta/govern-obert-i-transparencia
  357 documents, 241 amb text, 9 per OCR, **4 pàgines pendents** · actes-de-ple 161, planejament-rpuc 49, pressupost 8, calendaris-padrons 6, ordenances-reguladores 6
  portal: la data més recent és 2026-12-13, però 3 de 53 seccions amb data són d'abans del 2019
- **Prades** (43116) · https://seu-e.cat/ca/web/prades/govern-obert-i-transparencia
  229 documents, 95 amb text, 25 per OCR, **5 pàgines pendents** · planejament-rpuc 62
  portal: la data més recent és 2026-12-13, però 6 de 54 seccions amb data són d'abans del 2019
- **Prat de Comte** (43117) · https://seu-e.cat/ca/web/pratdecomte/govern-obert-i-transparencia
  723 documents, 561 amb text, 16 per OCR, **1 pàgines pendents** · pressupost 97, actes-de-ple 87, calendaris-padrons 57, planejament-rpuc 56, ordenances-reguladores 18
  portal: la data més recent és 2026-12-18, però 7 de 67 seccions amb data són d'abans del 2019
- **Prat de Llobregat** (08169) · https://seu-e.cat/ca/web/elpratdellobregat/govern-obert-i-transparencia
  738 documents, 219 amb text, 34 per OCR · planejament-rpuc 219
  portal: cap secció no declara data d'actualització
- **Pratdip** (43118) · https://seu-e.cat/ca/web/pratdip/govern-obert-i-transparencia
  770 documents, 628 amb text, 42 per OCR, **2 pàgines pendents** · pressupost 151, actes-de-ple 114, pagina-sede 96, calendaris-padrons 53, planejament-rpuc 53
  portal: la data més recent és 2026-12-16, però 5 de 55 seccions amb data són d'abans del 2019
- **Prats de Lluçanès** (08171) · https://seu-e.cat/ca/web/pratsdellucanes/govern-obert-i-transparencia
  308 documents, 262 amb text, 8 per OCR · pagina-web 188, planejament-rpuc 74
  portal: la data més recent és 2026-12-15, però 0 de 33 seccions amb data són d'abans del 2019
- **Prats de Rei** (08170) · https://seu-e.cat/ca/web/elspratsderei/govern-obert-i-transparencia
  699 documents, 526 amb text, 21 per OCR · pressupost 134, actes-de-ple 86, planejament-rpuc 73, calendaris-padrons 65, ordenances-reguladores 51
  portal: la data més recent és 2026-12-13, però 1 de 95 seccions amb data són d'abans del 2019
- **Prats i Sansor** (25175) · https://seu-e.cat/ca/web/pratsisansor/govern-obert-i-transparencia
  1575 documents, 848 amb text, 71 per OCR, **25 pàgines pendents** · pagina-sede 183, pressupost 182, calendaris-padrons 159, planejament-rpuc 97, ordenances-reguladores 70
  portal: la data més recent és 2026-12-16, però 9 de 44 seccions amb data són d'abans del 2019
- **Preixana** (25176) · https://seu-e.cat/ca/web/preixana/govern-obert-i-transparencia
  121 documents, 66 amb text, 5 per OCR · planejament-rpuc 63
  portal: la data més recent és 2026-12-13, però 9 de 46 seccions amb data són d'abans del 2019
- **Preixens** (25177) · https://seu-e.cat/ca/web/preixens/govern-obert-i-transparencia
  115 documents, 80 amb text, 13 per OCR · planejament-rpuc 60, pagina-web 20
  portal: la data més recent és 2026-12-13, però 6 de 38 seccions amb data són d'abans del 2019
- **Premià de Dalt** (08230) · https://seu-e.cat/ca/web/premiadedalt/govern-obert-i-transparencia
  220 documents, 135 amb text, 40 per OCR · planejament-rpuc 135
  portal: la data més recent és 2026-12-17, però 37 de 76 seccions amb data són d'abans del 2019
- **Premià de Mar** (08172) · https://seu-e.cat/ca/web/premiademar/govern-obert-i-transparencia
  312 documents, 136 amb text, 40 per OCR · planejament-rpuc 136
  portal: cap secció no declara data d'actualització
- **Preses** (17139) · https://seu-e.cat/ca/web/lespreses/govern-obert-i-transparencia
  1640 documents, 1152 amb text, 33 per OCR · actes-de-ple 135, calendaris-padrons 126, pressupost 100, convenis-col-laboracio 84, ordenances-reguladores 73
  portal: la data més recent és 2026-12-13, però 5 de 88 seccions amb data són d'abans del 2019
- **Prullans** (25179) · https://seu-e.cat/ca/web/prullans/govern-obert-i-transparencia
  1007 documents, 531 amb text, 65 per OCR, **26 pàgines pendents** · calendaris-padrons 153, pressupost 102, actes-de-ple 100, planejament-rpuc 86, ordenances-reguladores 54
  portal: la data més recent és 2026-12-16, però 13 de 53 seccions amb data són d'abans del 2019
- **Puig-reig** (08175) · https://seu-e.cat/ca/web/puig-reig/govern-obert-i-transparencia
  1949 documents, 1676 amb text, 163 per OCR, **193 pàgines pendents** · actes-de-ple 228, pressupost 171, ordenances-reguladores 120, planejament-rpuc 79, convocatories-personal 77
  portal: la data més recent és 2026-12-19, però 0 de 79 seccions amb data són d'abans del 2019
- **Puigcerdà** (17141) · https://puigcerda.eadministracio.cat/
  311 documents, 94 amb text, 24 per OCR · planejament-rpuc 94
  portal: cap secció no declara data d'actualització
- **Puigdàlber** (08174) · https://seu-e.cat/ca/web/puigdalber/govern-obert-i-transparencia
  204 documents, 135 amb text, 39 per OCR · planejament-rpuc 133
  portal: la data més recent és 2026-12-13, però 0 de 91 seccions amb data són d'abans del 2019
- **Puiggròs** (25180) · https://seu-e.cat/ca/web/puiggros/govern-obert-i-transparencia
  662 documents, 630 amb text, 42 per OCR · calendaris-padrons 262, pressupost 171, actes-de-ple 88, planejament-rpuc 54, ordenances-reguladores 29
  portal: la data més recent és 2026-12-16, però 9 de 40 seccions amb data són d'abans del 2019
- **Puigpelat** (43119) · https://seu-e.cat/ca/web/puigpelat/govern-obert-i-transparencia
  864 documents, 742 amb text, 47 per OCR, **9 pàgines pendents** · planejament-rpuc 62
  portal: la data més recent és 2026-12-15, però 2 de 53 seccions amb data són d'abans del 2019
- **Puigverd d'Agramunt** (25181) · https://seu-e.cat/ca/web/puigverdagramunt/govern-obert-i-transparencia
  298 documents, 274 amb text, 13 per OCR · calendaris-padrons 108, pressupost 61, planejament-rpuc 59, actes-de-ple 21, ordenances-reguladores 14
  portal: la data més recent és 2026-12-16, però 2 de 35 seccions amb data són d'abans del 2019
- **Puigverd de Lleida** (25182) · https://seu-e.cat/ca/web/puigverddelleida/govern-obert-i-transparencia
  110 documents, 73 amb text, 26 per OCR · planejament-rpuc 60
  portal: la data més recent és 2026-12-15, però 6 de 36 seccions amb data són d'abans del 2019
- **Pujalt** (08176) · https://seu-e.cat/ca/web/pujalt/govern-obert-i-transparencia
  715 documents, 604 amb text, 119 per OCR, **1 pàgines pendents** · actes-de-ple 135, planejament-rpuc 79, pressupost 58, calendaris-padrons 48, ordenances-reguladores 12
  portal: la data més recent és 2026-12-18, però 0 de 107 seccions amb data són d'abans del 2019
- **Quar** (08177) · https://seu-e.cat/ca/web/laquar/govern-obert-i-transparencia
  332 documents, 279 amb text, 48 per OCR · pressupost 76, planejament-rpuc 66, calendaris-padrons 51, convenis-col-laboracio 26, ordenances-reguladores 25
  portal: la data més recent és 2026-12-16, però 1 de 80 seccions amb data són d'abans del 2019
- **Quart** (17142) · https://seu-e.cat/ca/web/quart/govern-obert-i-transparencia
  739 documents, 438 amb text, 19 per OCR, **1 pàgines pendents** · actes-de-ple 146, planejament-rpuc 48, convenis-col-laboracio 18
  portal: la data més recent és 2026-12-19, però 1 de 75 seccions amb data són d'abans del 2019
- **Queralbs** (17043) · https://seu-e.cat/ca/web/queralbs/govern-obert-i-transparencia
  1093 documents, 349 amb text, 34 per OCR, **9 pàgines pendents** · actes-de-ple 83, planejament-rpuc 63, convenis-col-laboracio 40, calendaris-padrons 37, ordenances-reguladores 3
  portal: la data més recent és 2026-12-18, però 1 de 36 seccions amb data són d'abans del 2019
- **Querol** (43120) · https://seu-e.cat/ca/web/querol/govern-obert-i-transparencia
  138 documents, 60 amb text, 14 per OCR · planejament-rpuc 48
  portal: la data més recent és 2026-12-13, però 3 de 45 seccions amb data són d'abans del 2019
- **Rabós** (17143) · https://seu-e.cat/ca/web/rabos/govern-obert-i-transparencia
  346 documents, 193 amb text, 5 per OCR · calendaris-padrons 67, planejament-rpuc 54, pressupost 43, ordenances-reguladores 21, pagina-sede 6
  portal: la data més recent és 2026-12-16, però 1 de 32 seccions amb data són d'abans del 2019
- **Rajadell** (08178) · https://seu-e.cat/ca/web/rajadell/govern-obert-i-transparencia
  269 documents, 101 amb text, 18 per OCR, **4 pàgines pendents** · planejament-rpuc 77
  portal: la data més recent és 2026-12-13, però 0 de 87 seccions amb data són d'abans del 2019
- **Ràpita** (43136) · https://seu-e.cat/ca/web/larapita/govern-obert-i-transparencia
  338 documents, 65 amb text, 16 per OCR, **3 pàgines pendents** · planejament-rpuc 65
  portal: cap secció no declara data d'actualització
- **Rasquera** (43121) · https://seu-e.cat/ca/web/rasquera/govern-obert-i-transparencia
  290 documents, 221 amb text, 7 per OCR · planejament-rpuc 48
  portal: la data més recent és 2026-12-13, però 2 de 54 seccions amb data són d'abans del 2019
- **Regencós** (17144) · https://seu-e.cat/ca/web/regencos/govern-obert-i-transparencia
  1023 documents, 422 amb text, 21 per OCR · actes-de-ple 131, planejament-rpuc 58, ordenances-reguladores 19, pressupost 12, convenis-col-laboracio 11
  portal: la data més recent és 2026-12-18, però 2 de 41 seccions amb data són d'abans del 2019
- **Rellinars** (08179) · https://seu-e.cat/ca/web/rellinars/govern-obert-i-transparencia
  394 documents, 319 amb text, 65 per OCR, **1 pàgines pendents** · planejament-rpuc 123
  portal: la data més recent és 2026-12-14, però 0 de 103 seccions amb data són d'abans del 2019
- **Renau** (43122) · https://seu-e.cat/ca/web/renau/govern-obert-i-transparencia
  966 documents, 823 amb text, 14 per OCR, **4 pàgines pendents** · pressupost 143, actes-de-ple 139, calendaris-padrons 55, planejament-rpuc 44, ordenances-reguladores 22
  portal: la data més recent és 2026-12-18, però 1 de 81 seccions amb data són d'abans del 2019
- **Reus** (43123) · https://seu-e.cat/ca/web/reus/govern-obert-i-transparencia
  314 documents, 95 amb text, 16 per OCR · planejament-rpuc 95
  portal: cap secció no declara data d'actualització
- **Rialp** (25183) · https://seu-e.cat/ca/web/rialp/govern-obert-i-transparencia
  602 documents, 476 amb text, 67 per OCR, **1 pàgines pendents** · calendaris-padrons 113, pressupost 96, planejament-rpuc 71, ordenances-reguladores 49, convocatories-personal 33
  portal: la data més recent és 2026-12-16, però 7 de 41 seccions amb data són d'abans del 2019
- **Riba** (43124) · https://seu-e.cat/ca/web/lariba/govern-obert-i-transparencia
  147 documents, 67 amb text, 14 per OCR, **2 pàgines pendents** · planejament-rpuc 51
  portal: la data més recent és 2026-12-13, però 4 de 58 seccions amb data són d'abans del 2019
- **Riba-roja d'Ebre** (43125) · https://seu-e.cat/ca/web/riba-rojadebre/govern-obert-i-transparencia
  203 documents, 77 amb text, 15 per OCR · planejament-rpuc 55
  portal: la data més recent és 2026-12-15, però 3 de 41 seccions amb data són d'abans del 2019
- **Ribera d'Ondara** (25905) · https://seu-e.cat/ca/web/riberadondara/govern-obert-i-transparencia
  206 documents, 64 amb text, 5 per OCR · planejament-rpuc 62
  portal: la data més recent és 2026-12-13, però 6 de 37 seccions amb data són d'abans del 2019
- **Ribera d'Urgellet** (25185) · https://seu-e.cat/ca/web/riberadurgellet/govern-obert-i-transparencia
  2267 documents, 2098 amb text, 38 per OCR · pressupost 218, actes-de-ple 151, calendaris-padrons 92, planejament-rpuc 67, pagina-web 59
  portal: la data més recent és 2026-12-16, però 2 de 34 seccions amb data són d'abans del 2019
- **Ribes de Freser** (17145) · https://seu-e.cat/ca/web/ribesdefreser/govern-obert-i-transparencia
  1761 documents, 697 amb text, 62 per OCR, **9 pàgines pendents** · actes-de-ple 144, pressupost 124, calendaris-padrons 114, planejament-rpuc 68, convenis-col-laboracio 66
  portal: la data més recent és 2026-12-17, però 7 de 68 seccions amb data són d'abans del 2019
- **Riells i Viabrea** (17146) · https://seu-e.cat/ca/web/riellsiviabrea/govern-obert-i-transparencia
  1954 documents, 1055 amb text, 76 per OCR, **150 pàgines pendents** · actes-de-ple 134, ordenances-reguladores 98, planejament-rpuc 85, pressupost 58, convocatories-personal 51
  portal: la data més recent és 2026-12-19, però 1 de 84 seccions amb data són d'abans del 2019
- **Riera de Gaià** (43126) · https://seu-e.cat/ca/web/rieradegaia/govern-obert-i-transparencia
  232 documents, 121 amb text, 24 per OCR · planejament-rpuc 58
  portal: la data més recent és 2026-12-15, però 1 de 63 seccions amb data són d'abans del 2019
- **Riner** (25186) · https://seu-e.cat/ca/web/riner/govern-obert-i-transparencia
  1135 documents, 834 amb text, 45 per OCR, **3 pàgines pendents** · calendaris-padrons 115, actes-de-ple 114, pressupost 99, planejament-rpuc 71, ordenances-reguladores 22
  portal: la data més recent és 2026-12-18, però 1 de 32 seccions amb data són d'abans del 2019
- **Ripoll** (17147) · https://seu-e.cat/ca/web/ripoll/govern-obert-i-transparencia
  245 documents, 117 amb text, 23 per OCR · planejament-rpuc 117
  portal: la data més recent és 2026-12-17, però 7 de 60 seccions amb data són d'abans del 2019
- **Ripollet** (08180) · https://seu-e.cat/ca/web/ripollet/govern-obert-i-transparencia
  229 documents, 128 amb text, 40 per OCR · planejament-rpuc 128
  portal: cap secció no declara data d'actualització
- **Riu de Cerdanya** (25913) · https://seu-e.cat/ca/web/riudecerdanya/govern-obert-i-transparencia
  1214 documents, 627 amb text, 31 per OCR · calendaris-padrons 117, pressupost 77, planejament-rpuc 74, actes-de-ple 45, ordenances-reguladores 10
  portal: la data més recent és 2026-12-17, però 12 de 42 seccions amb data són d'abans del 2019
- **Riudarenes** (17148) · https://seu-e.cat/ca/web/riudarenes/govern-obert-i-transparencia
  1535 documents, 682 amb text, 33 per OCR, **803 pàgines pendents** · actes-de-ple 113, ordenances-reguladores 64, planejament-rpuc 61, pressupost 49, convocatories-personal 29
  portal: la data més recent és 2026-12-16, però 6 de 64 seccions amb data són d'abans del 2019
- **Riudaura** (17149) · https://seu-e.cat/ca/web/riudaura/govern-obert-i-transparencia
  165 documents, 66 amb text, 15 per OCR · planejament-rpuc 61
  portal: la data més recent és 2026-12-13, però 10 de 63 seccions amb data són d'abans del 2019
- **Riudecanyes** (43127) · https://seu-e.cat/ca/web/riudecanyes/govern-obert-i-transparencia
  232 documents, 127 amb text, 40 per OCR · planejament-rpuc 42
  portal: la data més recent és 2026-12-15, però 6 de 49 seccions amb data són d'abans del 2019
- **Riudecols** (43128) · https://seu-e.cat/ca/web/riudecols/govern-obert-i-transparencia
  146 documents, 55 amb text, 14 per OCR · planejament-rpuc 51
  portal: la data més recent és 2026-12-15, però 3 de 54 seccions amb data són d'abans del 2019
- **Riudellots de la Selva** (17150) · https://seu-e.cat/ca/web/riudellotsdelaselva/govern-obert-i-transparencia
  2390 documents, 1127 amb text, 76 per OCR, **54 pàgines pendents** · actes-de-ple 209, ordenances-reguladores 153, convocatories-personal 69, planejament-rpuc 58, resultats-personal 57
  portal: la data més recent és 2026-12-17, però 21 de 83 seccions amb data són d'abans del 2019
- **Riudoms** (43129) · https://seu-e.cat/ca/web/riudoms/govern-obert-i-transparencia
  183 documents, 57 amb text, 25 per OCR, **2 pàgines pendents** · planejament-rpuc 57
  portal: cap secció no declara data d'actualització
- **Riumors** (17151) · https://seu-e.cat/ca/web/riumors/govern-obert-i-transparencia
  389 documents, 187 amb text, 7 per OCR · calendaris-padrons 80, planejament-rpuc 55, pressupost 23, actes-de-ple 14, ordenances-reguladores 10
  portal: la data més recent és 2026-12-16, però 2 de 33 seccions amb data són d'abans del 2019
- **Roca del Vallès** (08181) · https://seu-e.cat/ca/web/larocadelvalles/govern-obert-i-transparencia
  1931 documents, 1516 amb text, 161 per OCR, **30 pàgines pendents** · pressupost 223, actes-de-ple 197, planejament-rpuc 153, ordenances-reguladores 133, pagina-web 114
  portal: la data més recent és 2026-12-17, però 0 de 121 seccions amb data són d'abans del 2019
- **Rocafort de Queralt** (43130) · https://seu-e.cat/ca/web/rocafortdequeralt/govern-obert-i-transparencia
  349 documents, 218 amb text, 8 per OCR, **40 pàgines pendents** · actes-de-ple 119, planejament-rpuc 47, calendaris-padrons 11, pressupost 9, ordenances-reguladores 8
  portal: la data més recent és 2026-12-18, però 5 de 52 seccions amb data són d'abans del 2019
- **Roda de Berà** (43131) · https://seu-e.cat/ca/web/rodadebera/govern-obert-i-transparencia
  233 documents, 55 amb text, 17 per OCR · planejament-rpuc 55
  portal: cap secció no declara data d'actualització
- **Roda de Ter** (08183) · https://seu-e.cat/ca/web/rodadeter/govern-obert-i-transparencia
  3676 documents, 2796 amb text, 662 per OCR, **117 pàgines pendents** · pressupost 330, actes-de-ple 214, ordenances-reguladores 199, pagina-web 175, convocatories-personal 169
  portal: la data més recent és 2026-12-18, però 28 de 92 seccions amb data són d'abans del 2019
- **Rodonyà** (43132) · https://seu-e.cat/ca/web/rodonya/govern-obert-i-transparencia
  261 documents, 174 amb text, 17 per OCR, **1 pàgines pendents** · planejament-rpuc 50
  portal: la data més recent és 2026-12-13, però 8 de 58 seccions amb data són d'abans del 2019
- **Roquetes** (43133) · https://seu-e.cat/ca/web/roquetes/govern-obert-i-transparencia
  154 documents, 51 amb text, 16 per OCR · planejament-rpuc 51
  portal: cap secció no declara data d'actualització
- **Roses** (17152) · https://seu-e.cat/ca/web/roses/govern-obert-i-transparencia
  467 documents, 118 amb text, 8 per OCR · planejament-rpuc 118
  portal: la data més recent és 2026-12-17, però 24 de 101 seccions amb data són d'abans del 2019
- **Rosselló** (25189) · https://seu-e.cat/ca/web/rossello/govern-obert-i-transparencia
  1333 documents, 946 amb text, 37 per OCR, **1 pàgines pendents** · pressupost 145, calendaris-padrons 131, planejament-rpuc 70, ordenances-reguladores 52, pagina-sede 32
  portal: la data més recent és 2026-12-17, però 14 de 61 seccions amb data són d'abans del 2019
- **Rourell** (43134) · https://seu-e.cat/ca/web/elrourell/govern-obert-i-transparencia
  231 documents, 113 amb text, 18 per OCR · planejament-rpuc 52
  portal: la data més recent és 2026-12-15, però 2 de 56 seccions amb data són d'abans del 2019
- **Rubí** (08184) · https://seu-e.cat/ca/web/rubi/govern-obert-i-transparencia
  194 documents, 127 amb text, 41 per OCR · planejament-rpuc 127
  portal: cap secció no declara data d'actualització
- **Rubió** (08185) · https://seu-e.cat/ca/web/rubio/govern-obert-i-transparencia
  559 documents, 321 amb text, 78 per OCR, **5 pàgines pendents** · actes-de-ple 138, planejament-rpuc 86, pressupost 25, calendaris-padrons 22, ordenances-reguladores 19
  portal: la data més recent és 2026-12-13, però 1 de 98 seccions amb data són d'abans del 2019
- **Rupià** (17153) · https://seu-e.cat/ca/web/rupia/govern-obert-i-transparencia
  379 documents, 241 amb text, 44 per OCR · actes-de-ple 88, planejament-rpuc 56, ordenances-reguladores 41, pressupost 25, calendaris-padrons 16
  portal: la data més recent és 2026-12-13, però 8 de 38 seccions amb data són d'abans del 2019
- **Rupit i Pruit** (08901) · https://seu-e.cat/ca/web/rupitipruit/govern-obert-i-transparencia
  1246 documents, 1177 amb text, 255 per OCR, **1 pàgines pendents** · pressupost 165, actes-de-ple 145, pagina-web 79, ordenances-reguladores 72, planejament-rpuc 69
  portal: la data més recent és 2026-12-18, però 4 de 72 seccions amb data són d'abans del 2019
- **Sabadell** (08187) · https://seu-e.cat/ca/web/sabadell/govern-obert-i-transparencia
  347 documents, 162 amb text, 42 per OCR · planejament-rpuc 162
  portal: cap secció no declara data d'actualització
- **Sagàs** (08188) · https://seu-e.cat/ca/web/sagas/govern-obert-i-transparencia
  487 documents, 447 amb text, 92 per OCR · planejament-rpuc 67, pressupost 56, calendaris-padrons 47, convenis-col-laboracio 28, ordenances-reguladores 17
  portal: la data més recent és 2026-12-18, però 1 de 90 seccions amb data són d'abans del 2019
- **Salàs de Pallars** (25190) · https://seu-e.cat/ca/web/salasdepallars/govern-obert-i-transparencia
  1020 documents, 939 amb text, 51 per OCR, **11 pàgines pendents** · actes-de-ple 114, calendaris-padrons 109, pressupost 89, planejament-rpuc 65, ordenances-reguladores 31
  portal: la data més recent és 2026-12-19, però 1 de 54 seccions amb data són d'abans del 2019
- **Saldes** (08190) · https://seu-e.cat/ca/web/saldes/govern-obert-i-transparencia
  214 documents, 155 amb text, 23 per OCR · actes-de-ple 79, planejament-rpuc 76
  portal: cap secció no declara data d'actualització
- **Sales de Llierca** (17154) · https://seu-e.cat/ca/web/salesdellierca/govern-obert-i-transparencia
  711 documents, 349 amb text, 13 per OCR · actes-de-ple 87, planejament-rpuc 57, convenis-col-laboracio 27, ordenances-reguladores 17, calendaris-padrons 6
  portal: la data més recent és 2026-12-18, però 1 de 35 seccions amb data són d'abans del 2019
- **Sallent** (08191) · https://seu-e.cat/ca/web/sallent/govern-obert-i-transparencia
  536 documents, 120 amb text, 19 per OCR, **2 pàgines pendents** · planejament-rpuc 120
  portal: cap secció no declara data d'actualització
- **Salomó** (43135) · https://seu-e.cat/ca/web/salomo/govern-obert-i-transparencia
  365 documents, 260 amb text, 6 per OCR · planejament-rpuc 53
  portal: la data més recent és 2026-12-13, però 3 de 72 seccions amb data són d'abans del 2019
- **Salou** (43905) · https://seu-e.cat/ca/web/salou/govern-obert-i-transparencia
  432 documents, 68 amb text, 20 per OCR, **2 pàgines pendents** · planejament-rpuc 68
  portal: cap secció no declara data d'actualització
- **Salt** (17155) · https://seu-e.cat/ca/web/salt/govern-obert-i-transparencia
  240 documents, 57 amb text, 20 per OCR · planejament-rpuc 57
  portal: cap secció no declara data d'actualització
- **Sanaüja** (25191) · https://seu-e.cat/ca/web/sanauja/govern-obert-i-transparencia
  142 documents, 105 amb text, 17 per OCR · planejament-rpuc 64
  portal: la data més recent és 2026-12-15, però 5 de 45 seccions amb data són d'abans del 2019
- **Sant Adrià de Besòs** (08194) · https://seu-e.cat/ca/web/santadriadebesos/govern-obert-i-transparencia
  541 documents, 172 amb text, 34 per OCR · planejament-rpuc 172
  portal: cap secció no declara data d'actualització
- **Sant Agustí de Lluçanès** (08195) · https://seu-e.cat/ca/web/santagustidellucanes/govern-obert-i-transparencia
  1183 documents, 1074 amb text, 211 per OCR, **2 pàgines pendents** · pagina-web 238, actes-de-ple 121, pressupost 93, planejament-rpuc 73, calendaris-padrons 48
  portal: la data més recent és 2026-12-18, però 1 de 101 seccions amb data són d'abans del 2019
- **Sant Andreu de la Barca** (08196) · https://seu-e.cat/ca/web/santandreudelabarca/govern-obert-i-transparencia
  358 documents, 137 amb text, 51 per OCR, **1 pàgines pendents** · planejament-rpuc 137
  portal: cap secció no declara data d'actualització
- **Sant Andreu de Llavaneres** (08197) · https://seu-e.cat/ca/web/santandreudellavaneres/govern-obert-i-transparencia
  315 documents, 141 amb text, 34 per OCR, **1 pàgines pendents** · planejament-rpuc 141
  portal: cap secció no declara data d'actualització
- **Sant Andreu Salou** (17157) · https://seu-e.cat/ca/web/santandreusalou/govern-obert-i-transparencia
  1046 documents, 380 amb text, 49 per OCR · actes-de-ple 111, planejament-rpuc 59, convocatories-personal 13, convenis-col-laboracio 9, resultats-personal 8
  portal: la data més recent és 2026-12-18, però 0 de 93 seccions amb data són d'abans del 2019
- **Sant Aniol de Finestres** (17183) · https://seu-e.cat/ca/web/santanioldefinestres/govern-obert-i-transparencia
  224 documents, 76 amb text, 15 per OCR · planejament-rpuc 67
  portal: la data més recent és 2026-12-15, però 1 de 56 seccions amb data són d'abans del 2019
- **Sant Antoni de Vilamajor** (08198) · https://seu-e.cat/ca/web/santantonidevilamajor/govern-obert-i-transparencia
  225 documents, 148 amb text, 46 per OCR, **1 pàgines pendents** · planejament-rpuc 143, pagina-web 5
  portal: cap secció no declara data d'actualització
- **Sant Bartomeu del Grau** (08199) · https://seu-e.cat/ca/web/santbartomeudelgrau/govern-obert-i-transparencia
  1517 documents, 1280 amb text, 222 per OCR · pressupost 190, actes-de-ple 168, ordenances-reguladores 99, planejament-rpuc 70, calendaris-padrons 54
  portal: la data més recent és 2026-12-19, però 1 de 74 seccions amb data són d'abans del 2019
- **Sant Boi de Llobregat** (08200) · https://seu-e.cat/ca/web/santboidellobregat/govern-obert-i-transparencia
  774 documents, 224 amb text, 41 per OCR · planejament-rpuc 224
  portal: cap secció no declara data d'actualització
- **Sant Boi de Lluçanès** (08201) · https://seu-e.cat/ca/web/santboidellucanes/govern-obert-i-transparencia
  1454 documents, 1171 amb text, 153 per OCR · pressupost 168, pagina-web 154, actes-de-ple 120, ordenances-reguladores 78, planejament-rpuc 70
  portal: la data més recent és 2026-12-19, però 7 de 97 seccions amb data són d'abans del 2019
- **Sant Cebrià de Vallalta** (08203) · https://seu-e.cat/ca/web/stcebria/govern-obert-i-transparencia
  2003 documents, 761 amb text, 71 per OCR, **4 pàgines pendents** · planejament-rpuc 129, ordenances-reguladores 56, convenis-col-laboracio 43, pressupost 22, convocatories-personal 12
  portal: la data més recent és 2026-12-17, però 0 de 84 seccions amb data són d'abans del 2019
- **Sant Celoni** (08202) · https://seu-e.cat/ca/web/santceloni/govern-obert-i-transparencia
  4359 documents, 3223 amb text, 352 per OCR, **4 pàgines pendents** · pressupost 378, convocatories-personal 331, ordenances-reguladores 243, actes-de-ple 201, resultats-personal 178
  portal: la data més recent és 2026-12-17, però 3 de 72 seccions amb data són d'abans del 2019
- **Sant Climent de Llobregat** (08204) · https://seu-e.cat/ca/web/santclimentdellobregat/govern-obert-i-transparencia
  1292 documents, 865 amb text, 99 per OCR · actes-de-ple 198, planejament-rpuc 128, convenis-col-laboracio 29, pagina-sede 15
  portal: la data més recent és 2026-12-19, però 2 de 62 seccions amb data són d'abans del 2019
- **Sant Climent Sescebes** (17158) · https://seu-e.cat/ca/web/santclimentsescebes/govern-obert-i-transparencia
  196 documents, 57 amb text, 10 per OCR · planejament-rpuc 56
  portal: la data més recent és 2026-12-13, però 1 de 46 seccions amb data són d'abans del 2019
- **Sant Cugat del Vallès** (08205) · https://seu-e.cat/ca/web/santcugatdelvalles/govern-obert-i-transparencia
  542 documents, 182 amb text, 76 per OCR · planejament-rpuc 182
  portal: cap secció no declara data d'actualització
- **Sant Cugat Sesgarrigues** (08206) · https://seu-e.cat/ca/web/santcugatsesgarrigues/govern-obert-i-transparencia
  400 documents, 244 amb text, 38 per OCR · planejament-rpuc 133
  portal: la data més recent és 2026-12-15, però 2 de 87 seccions amb data són d'abans del 2019
- **Sant Esteve de la Sarga** (25196) · https://seu-e.cat/ca/web/santestevedelasarga/govern-obert-i-transparencia
  347 documents, 305 amb text, 11 per OCR · actes-de-ple 110, calendaris-padrons 90, planejament-rpuc 55, pagina-web 26, ordenances-reguladores 9
  portal: la data més recent és 2026-12-16, però 2 de 28 seccions amb data són d'abans del 2019
- **Sant Esteve de Palautordera** (08207) · https://seu-e.cat/ca/web/santestevedepalautordera/govern-obert-i-transparencia
  2557 documents, 2275 amb text, 164 per OCR, **1 pàgines pendents** · pagina-sede 332, pressupost 284, convocatories-personal 171, planejament-rpuc 136, actes-de-ple 129
  portal: la data més recent és 2026-12-19, però 1 de 56 seccions amb data són d'abans del 2019
- **Sant Esteve Sesrovires** (08208) · https://seu-e.cat/ca/web/santestevesesrovires/govern-obert-i-transparencia
  611 documents, 149 amb text, 44 per OCR, **1 pàgines pendents** · planejament-rpuc 149
  portal: cap secció no declara data d'actualització
- **Sant Feliu de Buixalleu** (17159) · https://seu-e.cat/ca/web/santfeliudebuixalleu/govern-obert-i-transparencia
  291 documents, 59 amb text, 20 per OCR · planejament-rpuc 56
  portal: la data més recent és 2026-12-13, però 0 de 34 seccions amb data són d'abans del 2019
- **Sant Feliu de Codines** (08210) · https://seu-e.cat/ca/web/santfeliudecodines/govern-obert-i-transparencia
  2044 documents, 1893 amb text, 286 per OCR · pressupost 362, actes-de-ple 173, ordenances-reguladores 172, planejament-rpuc 131, calendaris-padrons 55
  portal: la data més recent és 2026-12-19, però 2 de 68 seccions amb data són d'abans del 2019
- **Sant Feliu de Guíxols** (17160) · https://seu-e.cat/ca/web/santfeliudeguixols/govern-obert-i-transparencia
  463 documents, 119 amb text, 11 per OCR · planejament-rpuc 119
  portal: cap secció no declara data d'actualització
- **Sant Feliu de Llobregat** (08211) · https://seu-e.cat/ca/web/sant-feliu-de-llobregat/govern-obert-i-transparencia
  302 documents, 126 amb text, 39 per OCR · planejament-rpuc 126
  portal: cap secció no declara data d'actualització
- **Sant Feliu de Pallerols** (17161) · https://seu-e.cat/ca/web/santfeliudepallerols/govern-obert-i-transparencia
  332 documents, 208 amb text, 24 per OCR · planejament-rpuc 75
  portal: la data més recent és 2026-12-15, però 2 de 48 seccions amb data són d'abans del 2019
- **Sant Feliu Sasserra** (08212) · https://seu-e.cat/ca/web/santfeliusasserra/govern-obert-i-transparencia
  673 documents, 569 amb text, 168 per OCR, **1 pàgines pendents** · actes-de-ple 216, pressupost 70, planejament-rpuc 67, calendaris-padrons 45, convenis-col-laboracio 45
  portal: la data més recent és 2026-12-16, però 0 de 90 seccions amb data són d'abans del 2019
- **Sant Ferriol** (17162) · https://seu-e.cat/ca/web/santferriol/govern-obert-i-transparencia
  922 documents, 272 amb text, 51 per OCR · actes-de-ple 69, planejament-rpuc 66, convenis-col-laboracio 25, ordenances-reguladores 6, convocatories-personal 2
  portal: la data més recent és 2026-12-18, però 1 de 38 seccions amb data són d'abans del 2019
- **Sant Fost de Campsentelles** (08209) · https://seu-e.cat/ca/web/santfostdecampsentelles/govern-obert-i-transparencia
  286 documents, 156 amb text, 35 per OCR · planejament-rpuc 129, pagina-web 27
  portal: cap secció no declara data d'actualització
- **Sant Fruitós de Bages** (08213) · https://seu-e.cat/ca/web/santfruitosdebages/govern-obert-i-transparencia
  483 documents, 109 amb text, 17 per OCR · planejament-rpuc 109
  portal: cap secció no declara data d'actualització
- **Sant Gregori** (17163) · https://seu-e.cat/ca/web/santgregori/govern-obert-i-transparencia
  1397 documents, 782 amb text, 30 per OCR, **3 pàgines pendents** · actes-de-ple 155, planejament-rpuc 64, convenis-col-laboracio 19
  portal: la data més recent és 2026-12-19, però 11 de 94 seccions amb data són d'abans del 2019
- **Sant Guim de Freixenet** (25192) · https://seu-e.cat/ca/web/santguimdefreixenet/govern-obert-i-transparencia
  127 documents, 76 amb text, 24 per OCR · planejament-rpuc 64
  portal: la data més recent és 2026-12-15, però 23 de 61 seccions amb data són d'abans del 2019
- **Sant Guim de la Plana** (25197) · https://seu-e.cat/ca/web/santguimplana/govern-obert-i-transparencia
  917 documents, 644 amb text, 30 per OCR · calendaris-padrons 115, pressupost 84, planejament-rpuc 57, actes-de-ple 54, ordenances-reguladores 11
  portal: la data més recent és 2026-12-18, però 8 de 42 seccions amb data són d'abans del 2019
- **Sant Hilari Sacalm** (17164) · https://seu-e.cat/ca/web/santhilarisacalm/govern-obert-i-transparencia
  252 documents, 59 amb text, 20 per OCR · planejament-rpuc 59
  portal: cap secció no declara data d'actualització
- **Sant Hipòlit de Voltregà** (08215) · https://seu-e.cat/ca/web/santhipolitdevoltrega/govern-obert-i-transparencia
  2581 documents, 2032 amb text, 215 per OCR, **1 pàgines pendents** · pagina-web 343, pressupost 236, actes-de-ple 161, convocatories-personal 155, ordenances-reguladores 117
  portal: la data més recent és 2026-12-17, però 11 de 40 seccions amb data són d'abans del 2019
- **Sant Iscle de Vallalta** (08193) · https://seu-e.cat/ca/web/santiscledevallalta/govern-obert-i-transparencia
  2658 documents, 2124 amb text, 328 per OCR, **30 pàgines pendents** · pressupost 573, calendaris-padrons 205, actes-de-ple 195, ordenances-reguladores 192, planejament-rpuc 132
  portal: la data més recent és 2026-12-16, però 0 de 95 seccions amb data són d'abans del 2019
- **Sant Jaume d'Enveja** (43902) · https://seu-e.cat/ca/web/santjaumedenveja/govern-obert-i-transparencia
  1612 documents, 1060 amb text, 157 per OCR, **5 pàgines pendents** · actes-de-ple 185, pressupost 106, ordenances-reguladores 101, planejament-rpuc 60, calendaris-padrons 29
  portal: la data més recent és 2026-12-17, però 9 de 41 seccions amb data són d'abans del 2019
- **Sant Jaume de Frontanyà** (08216) · https://seu-e.cat/ca/web/santjaumedefrontanya/govern-obert-i-transparencia
  226 documents, 204 amb text, 20 per OCR · planejament-rpuc 61, actes-de-ple 58, pressupost 25, calendaris-padrons 23, convenis-col-laboracio 17
  portal: la data més recent és 2026-12-13, però 10 de 84 seccions amb data són d'abans del 2019
- **Sant Jaume de Llierca** (17165) · https://seu-e.cat/ca/web/santjaumedellierca/govern-obert-i-transparencia
  2026 documents, 1188 amb text, 67 per OCR, **14 pàgines pendents** · actes-de-ple 132, convenis-col-laboracio 69, planejament-rpuc 67, ordenances-reguladores 59, pressupost 54
  portal: la data més recent és 2026-12-16, però 1 de 120 seccions amb data són d'abans del 2019
- **Sant Jaume dels Domenys** (43137) · https://seu-e.cat/ca/web/santjaumedelsdomenys/govern-obert-i-transparencia
  2351 documents, 2143 amb text, 119 per OCR, **610 pàgines pendents** · pagina-sede 459, pressupost 251, actes-de-ple 145, ordenances-reguladores 138, convocatories-personal 94
  portal: la data més recent és 2026-12-19, però 2 de 33 seccions amb data són d'abans del 2019
- **Sant Joan de les Abadesses** (17167) · https://seu-e.cat/ca/web/santjoandelesabadesses/govern-obert-i-transparencia
  3137 documents, 958 amb text, 128 per OCR, **12 pàgines pendents** · actes-de-ple 151, convenis-col-laboracio 76, convocatories-personal 62, planejament-rpuc 61, resultats-personal 58
  portal: la data més recent és 2026-12-17, però 11 de 88 seccions amb data són d'abans del 2019
- **Sant Joan de Mollet** (17168) · https://seu-e.cat/ca/web/santjoandemollet/govern-obert-i-transparencia
  176 documents, 76 amb text, 14 per OCR · planejament-rpuc 50, pagina-web 26
  portal: la data més recent és 2026-12-13, però 1 de 35 seccions amb data són d'abans del 2019
- **Sant Joan de Vilatorrada** (08218) · https://seu-e.cat/ca/web/santjoandevilatorrada/govern-obert-i-transparencia
  550 documents, 144 amb text, 19 per OCR · planejament-rpuc 133
  portal: la data més recent és 2026-12-15, però 8 de 58 seccions amb data són d'abans del 2019
- **Sant Joan Despí** (08217) · https://seu-e.cat/ca/web/santjoandespi/govern-obert-i-transparencia
  643 documents, 225 amb text, 42 per OCR · planejament-rpuc 225
  portal: cap secció no declara data d'actualització
- **Sant Joan les Fonts** (17185) · https://seu-e.cat/ca/web/santjoanlesfonts/govern-obert-i-transparencia
  268 documents, 88 amb text, 18 per OCR · planejament-rpuc 63
  portal: la data més recent és 2026-12-15, però 0 de 55 seccions amb data són d'abans del 2019
- **Sant Jordi Desvalls** (17166) · https://seu-e.cat/ca/web/santjordidesvalls/govern-obert-i-transparencia
  411 documents, 287 amb text, 10 per OCR · planejament-rpuc 47
  portal: la data més recent és 2026-12-14, però 1 de 68 seccions amb data són d'abans del 2019
- **Sant Julià de Cerdanyola** (08903) · https://seu-e.cat/ca/web/santjuliadecerdanyola/govern-obert-i-transparencia
  750 documents, 588 amb text, 108 per OCR · actes-de-ple 153, pagina-sede 101, pressupost 97, calendaris-padrons 70, planejament-rpuc 70
  portal: la data més recent és 2026-12-16, però 1 de 88 seccions amb data són d'abans del 2019
- **Sant Julià de Ramis** (17169) · https://seu-e.cat/ca/web/santjuliaderamis/govern-obert-i-transparencia
  1791 documents, 508 amb text, 30 per OCR, **1 pàgines pendents** · actes-de-ple 163, planejament-rpuc 62, convenis-col-laboracio 22, ordenances-reguladores 19, convocatories-personal 11
  portal: la data més recent és 2026-12-17, però 5 de 55 seccions amb data són d'abans del 2019
- **Sant Julià de Vilatorta** (08220) · https://seu-e.cat/ca/web/santjuliadevilatorta/govern-obert-i-transparencia
  2105 documents, 1617 amb text, 96 per OCR, **533 pàgines pendents** · actes-de-ple 164, pressupost 159, convocatories-personal 91, planejament-rpuc 76, ordenances-reguladores 74
  portal: la data més recent és 2026-12-17, però 1 de 83 seccions amb data són d'abans del 2019
- **Sant Julià del Llor i Bonmatí** (17903) · https://seu-e.cat/ca/web/santjuliadellloribonmati/govern-obert-i-transparencia
  536 documents, 362 amb text, 29 per OCR, **2 pàgines pendents** · planejament-rpuc 66
  portal: la data més recent és 2026-12-15, però 4 de 47 seccions amb data són d'abans del 2019
- **Sant Just Desvern** (08221) · https://seu-e.cat/ca/web/santjustdesvern/govern-obert-i-transparencia
  309 documents, 128 amb text, 41 per OCR · planejament-rpuc 128
  portal: cap secció no declara data d'actualització
- **Sant Llorenç d'Hortons** (08222) · https://seu-e.cat/ca/web/santllorencdhortons/govern-obert-i-transparencia
  390 documents, 212 amb text, 59 per OCR · planejament-rpuc 163
  portal: la data més recent és 2026-12-15, però 1 de 82 seccions amb data són d'abans del 2019
- **Sant Llorenç de la Muga** (17171) · https://seu-e.cat/ca/web/santllorencdelamuga/govern-obert-i-transparencia
  1754 documents, 917 amb text, 54 per OCR, **3 pàgines pendents** · actes-de-ple 171, pagina-web 77, planejament-rpuc 60, pressupost 26, ordenances-reguladores 23
  portal: la data més recent és 2026-12-18, però 2 de 39 seccions amb data són d'abans del 2019
- **Sant Llorenç de Morunys** (25193) · https://seu-e.cat/ca/web/santllorencdemorunys/govern-obert-i-transparencia
  623 documents, 553 amb text, 41 per OCR, **5 pàgines pendents** · calendaris-padrons 131, pressupost 128, actes-de-ple 127, planejament-rpuc 80, ordenances-reguladores 35
  portal: la data més recent és 2026-12-16, però 2 de 31 seccions amb data són d'abans del 2019
- **Sant Llorenç Savall** (08223) · https://seu-e.cat/ca/web/santllorencsavall/govern-obert-i-transparencia
  283 documents, 169 amb text, 52 per OCR · planejament-rpuc 137
  portal: la data més recent és 2026-12-15, però 2 de 105 seccions amb data són d'abans del 2019
- **Sant Martí d'Albars** (08225) · https://seu-e.cat/ca/web/santmartidalbars/govern-obert-i-transparencia
  148 documents, 91 amb text, 7 per OCR · planejament-rpuc 67
  portal: la data més recent és 2026-12-17, però 1 de 97 seccions amb data són d'abans del 2019
- **Sant Martí de Centelles** (08224) · https://seu-e.cat/ca/web/santmartidecentelles/govern-obert-i-transparencia
  1251 documents, 1107 amb text, 134 per OCR, **4 pàgines pendents** · pagina-sede 372, pressupost 182, actes-de-ple 149, ordenances-reguladores 104, planejament-rpuc 80
  portal: la data més recent és 2026-12-16, però 2 de 32 seccions amb data són d'abans del 2019
- **Sant Martí de Llémena** (17172) · https://seu-e.cat/ca/web/santmartidellemena/govern-obert-i-transparencia
  244 documents, 67 amb text, 17 per OCR · planejament-rpuc 56
  portal: la data més recent és 2026-12-13, però 12 de 58 seccions amb data són d'abans del 2019
- **Sant Martí de Riucorb** (25902) · https://seu-e.cat/ca/web/santmartideriucorb/govern-obert-i-transparencia
  500 documents, 432 amb text, 25 per OCR · calendaris-padrons 114, pressupost 82, actes-de-ple 75, planejament-rpuc 60, ordenances-reguladores 29
  portal: la data més recent és 2026-12-16, però 10 de 43 seccions amb data són d'abans del 2019
- **Sant Martí de Tous** (08226) · https://seu-e.cat/ca/web/santmartidetous/govern-obert-i-transparencia
  238 documents, 194 amb text, 17 per OCR · planejament-rpuc 66
  portal: la data més recent és 2026-12-15, però 8 de 116 seccions amb data són d'abans del 2019
- **Sant Martí Sarroca** (08227) · https://seu-e.cat/ca/web/santmartisarroca/govern-obert-i-transparencia
  1974 documents, 1194 amb text, 68 per OCR · pressupost 152, planejament-rpuc 140, actes-de-ple 111, ordenances-reguladores 77, convocatories-personal 62
  portal: la data més recent és 2026-12-17, però 0 de 68 seccions amb data són d'abans del 2019
- **Sant Martí Sesgueioles** (08228) · https://seu-e.cat/ca/web/santmartisesgueioles/govern-obert-i-transparencia
  103 documents, 90 amb text, 17 per OCR · planejament-rpuc 66, pagina-web 24
  portal: la data més recent és 2026-12-13, però 1 de 104 seccions amb data són d'abans del 2019
- **Sant Martí Vell** (17173) · https://seu-e.cat/ca/web/santmartivell/govern-obert-i-transparencia
  1132 documents, 376 amb text, 32 per OCR, **12 pàgines pendents** · actes-de-ple 147, planejament-rpuc 58, convenis-col-laboracio 5, ordenances-reguladores 3, cartipas 2
  portal: la data més recent és 2026-12-18, però 1 de 50 seccions amb data són d'abans del 2019
- **Sant Mateu de Bages** (08229) · https://seu-e.cat/ca/web/santmateudebages/govern-obert-i-transparencia
  425 documents, 93 amb text, 25 per OCR, **2 pàgines pendents** · planejament-rpuc 83
  portal: la data més recent és 2026-12-13, però 0 de 88 seccions amb data són d'abans del 2019
- **Sant Miquel de Campmajor** (17174) · https://seu-e.cat/ca/web/santmiqueldecampmajor/govern-obert-i-transparencia
  236 documents, 72 amb text, 15 per OCR · planejament-rpuc 70
  portal: la data més recent és 2026-12-13, però 0 de 73 seccions amb data són d'abans del 2019
- **Sant Miquel de Fluvià** (17175) · https://seu-e.cat/ca/web/santmiqueldefluvia/govern-obert-i-transparencia
  173 documents, 56 amb text, 11 per OCR · planejament-rpuc 52
  portal: la data més recent és 2026-12-13, però 1 de 34 seccions amb data són d'abans del 2019
- **Sant Mori** (17176) · https://seu-e.cat/ca/web/santmori/govern-obert-i-transparencia
  775 documents, 259 amb text, 16 per OCR, **1 pàgines pendents** · planejament-rpuc 57, pressupost 48, actes-de-ple 21, calendaris-padrons 18, ordenances-reguladores 9
  portal: la data més recent és 2026-12-18, però 1 de 33 seccions amb data són d'abans del 2019
- **Sant Pau de Segúries** (17177) · https://seu-e.cat/ca/web/santpaudeseguries/govern-obert-i-transparencia
  180 documents, 67 amb text, 13 per OCR · planejament-rpuc 59
  portal: la data més recent és 2026-12-13, però 2 de 39 seccions amb data són d'abans del 2019
- **Sant Pere de Ribes** (08231) · https://seu-e.cat/ca/web/santperederibes/govern-obert-i-transparencia
  341 documents, 137 amb text, 44 per OCR · planejament-rpuc 137
  portal: cap secció no declara data d'actualització
- **Sant Pere de Riudebitlles** (08232) · https://seu-e.cat/ca/web/santperederiudebitlles/govern-obert-i-transparencia
  253 documents, 147 amb text, 37 per OCR · planejament-rpuc 111
  portal: la data més recent és 2026-12-15, però 1 de 85 seccions amb data són d'abans del 2019
- **Sant Pere de Torelló** (08233) · https://seu-e.cat/ca/web/santperedetorello/govern-obert-i-transparencia
  2124 documents, 1550 amb text, 176 per OCR · actes-de-ple 175, pressupost 166, convocatories-personal 121, calendaris-padrons 119, ordenances-reguladores 96
  portal: la data més recent és 2026-12-19, però 17 de 51 seccions amb data són d'abans del 2019
- **Sant Pere de Vilamajor** (08234) · https://seu-e.cat/ca/web/santperedevilamajor/govern-obert-i-transparencia
  279 documents, 215 amb text, 97 per OCR · planejament-rpuc 192, pagina-web 23
  portal: cap secció no declara data d'actualització
- **Sant Pere Pescador** (17178) · https://seu-e.cat/ca/web/santperepescador/govern-obert-i-transparencia
  1398 documents, 526 amb text, 47 per OCR, **396 pàgines pendents** · actes-de-ple 84, planejament-rpuc 76, pressupost 74, ordenances-reguladores 60, calendaris-padrons 40
  portal: la data més recent és 2026-12-16, però 1 de 58 seccions amb data són d'abans del 2019
- **Sant Pere Sallavinera** (08189) · https://seu-e.cat/ca/web/santperesallavinera/govern-obert-i-transparencia
  443 documents, 368 amb text, 21 per OCR · actes-de-ple 211, planejament-rpuc 70, pressupost 25, calendaris-padrons 22, convenis-col-laboracio 21
  portal: la data més recent és 2026-12-13, però 0 de 94 seccions amb data són d'abans del 2019
- **Sant Pol de Mar** (08235) · https://seu-e.cat/ca/web/santpoldemar/govern-obert-i-transparencia
  263 documents, 135 amb text, 43 per OCR · planejament-rpuc 135
  portal: cap secció no declara data d'actualització
- **Sant Quintí de Mediona** (08236) · https://seu-e.cat/ca/web/santquintidemediona/govern-obert-i-transparencia
  1849 documents, 795 amb text, 144 per OCR, **3 pàgines pendents** · planejament-rpuc 135, actes-de-ple 83, ordenances-reguladores 60, calendaris-padrons 47, pressupost 37
  portal: la data més recent és 2026-12-18, però 1 de 55 seccions amb data són d'abans del 2019
- **Sant Quirze de Besora** (08237) · https://seu-e.cat/ca/web/santquirzedebesora/govern-obert-i-transparencia
  1532 documents, 1163 amb text, 212 per OCR, **334 pàgines pendents** · pagina-web 166, actes-de-ple 126, pressupost 114, ordenances-reguladores 111, planejament-rpuc 72
  portal: la data més recent és 2026-12-19, però 1 de 89 seccions amb data són d'abans del 2019
- **Sant Quirze del Vallès** (08238) · https://seu-e.cat/ca/web/santquirzedelvalles/govern-obert-i-transparencia
  169 documents, 131 amb text, 31 per OCR · planejament-rpuc 131
  portal: cap secció no declara data d'actualització
- **Sant Quirze Safaja** (08239) · https://seu-e.cat/ca/web/santquirzesafaja/govern-obert-i-transparencia
  279 documents, 190 amb text, 37 per OCR, **1 pàgines pendents** · planejament-rpuc 104
  portal: la data més recent és 2026-12-13, però 14 de 93 seccions amb data són d'abans del 2019
- **Sant Ramon** (25194) · https://seu-e.cat/ca/web/santramon/govern-obert-i-transparencia
  662 documents, 576 amb text, 72 per OCR · calendaris-padrons 164, pressupost 144, actes-de-ple 106, planejament-rpuc 63, ordenances-reguladores 42
  portal: la data més recent és 2026-12-16, però 1 de 36 seccions amb data són d'abans del 2019
- **Sant Sadurní d'Anoia** (08240) · https://seu-e.cat/ca/web/santsadurnidanoia/govern-obert-i-transparencia
  435 documents, 142 amb text, 37 per OCR · planejament-rpuc 142
  portal: cap secció no declara data d'actualització
- **Sant Sadurní d'Osormort** (08241) · https://seu-e.cat/ca/web/santsadurnidosormort/govern-obert-i-transparencia
  900 documents, 766 amb text, 86 per OCR · pagina-web 114, actes-de-ple 98, pressupost 87, planejament-rpuc 60, calendaris-padrons 48
  portal: la data més recent és 2026-12-18, però 18 de 93 seccions amb data són d'abans del 2019
- **Sant Salvador de Guardiola** (08098) · https://seu-e.cat/ca/web/santsalvadordeguardiola/govern-obert-i-transparencia
  2857 documents, 1793 amb text, 212 per OCR, **66 pàgines pendents** · actes-de-ple 201, ordenances-reguladores 121, convenis-col-laboracio 86, pressupost 83, planejament-rpuc 81
  portal: la data més recent és 2026-12-17, però 0 de 89 seccions amb data són d'abans del 2019
- **Sant Vicenç de Castellet** (08262) · https://seu-e.cat/ca/web/santvicencdecastellet/govern-obert-i-transparencia
  507 documents, 138 amb text, 24 per OCR, **18 pàgines pendents** · planejament-rpuc 138
  portal: la data més recent és 2026-12-17, però 1 de 107 seccions amb data són d'abans del 2019
- **Sant Vicenç de Montalt** (08264) · https://seu-e.cat/ca/web/santvicencdemontalt/govern-obert-i-transparencia
  256 documents, 131 amb text, 39 per OCR, **9 pàgines pendents** · planejament-rpuc 131
  portal: cap secció no declara data d'actualització
- **Sant Vicenç de Torelló** (08265) · https://seu-e.cat/ca/web/santvicencdetorello/govern-obert-i-transparencia
  1967 documents, 1727 amb text, 222 per OCR · pagina-sede 351, pressupost 266, ordenances-reguladores 135, actes-de-ple 119, convocatories-personal 80
  portal: la data més recent és 2026-12-17, però 1 de 51 seccions amb data són d'abans del 2019
- **Sant Vicenç dels Horts** (08263) · https://seu-e.cat/ca/web/santvicencdelshorts/govern-obert-i-transparencia
  654 documents, 225 amb text, 42 per OCR · planejament-rpuc 225
  portal: la data més recent és 2026-12-18, però 14 de 95 seccions amb data són d'abans del 2019
- **Santa Bàrbara** (43138) · https://seu-e.cat/ca/web/santabarbara/govern-obert-i-transparencia
  1578 documents, 1043 amb text, 24 per OCR · actes-de-ple 140, pressupost 112, convocatories-personal 81, ordenances-reguladores 76, planejament-rpuc 53
  portal: la data més recent és 2026-12-17, però 11 de 49 seccions amb data són d'abans del 2019
- **Santa Cecília de Voltregà** (08243) · https://seu-e.cat/ca/web/santaceciliadevoltrega/govern-obert-i-transparencia
  1118 documents, 1042 amb text, 148 per OCR, **3 pàgines pendents** · pressupost 163, actes-de-ple 98, pagina-web 77, planejament-rpuc 75, ordenances-reguladores 66
  portal: la data més recent és 2026-12-18, però 4 de 96 seccions amb data són d'abans del 2019
- **Santa Coloma de Cervelló** (08244) · https://seu-e.cat/ca/web/santacolomadecervello/govern-obert-i-transparencia
  677 documents, 226 amb text, 43 per OCR, **1 pàgines pendents** · planejament-rpuc 226
  portal: cap secció no declara data d'actualització
- **Santa Coloma de Farners** (17180) · https://seu-e.cat/ca/web/santacolomadefarners/govern-obert-i-transparencia
  202 documents, 58 amb text, 22 per OCR · planejament-rpuc 58
  portal: cap secció no declara data d'actualització
- **Santa Coloma de Gramenet** (08245) · https://seu-e.cat/ca/web/santacolomadegramenet/govern-obert-i-transparencia
  355 documents, 169 amb text, 38 per OCR · planejament-rpuc 169
  portal: cap secció no declara data d'actualització
- **Santa Coloma de Queralt** (43139) · https://seu-e.cat/ca/web/santacolomadequeralt/govern-obert-i-transparencia
  296 documents, 183 amb text, 46 per OCR, **4 pàgines pendents** · planejament-rpuc 59
  portal: la data més recent és 2026-12-15, però 4 de 36 seccions amb data són d'abans del 2019
- **Santa Cristina d'Aro** (17181) · https://seu-e.cat/ca/web/santacristinadaro/govern-obert-i-transparencia
  299 documents, 87 amb text, 20 per OCR · planejament-rpuc 87
  portal: cap secció no declara data d'actualització
- **Santa Eugènia de Berga** (08246) · https://seu-e.cat/ca/web/santaeugeniadeberga/govern-obert-i-transparencia
  2299 documents, 1950 amb text, 353 per OCR, **5 pàgines pendents** · pagina-web 260, pressupost 258, ordenances-reguladores 144, actes-de-ple 128, planejament-rpuc 78
  portal: la data més recent és 2026-12-19, però 7 de 49 seccions amb data són d'abans del 2019
- **Santa Eulàlia de Riuprimer** (08247) · https://seu-e.cat/ca/web/santaeulaliaderiuprimer/govern-obert-i-transparencia
  1483 documents, 1245 amb text, 290 per OCR, **8 pàgines pendents** · pressupost 201, pagina-web 139, ordenances-reguladores 111, actes-de-ple 97, planejament-rpuc 68
  portal: la data més recent és 2026-12-19, però 17 de 53 seccions amb data són d'abans del 2019
- **Santa Eulàlia de Ronçana** (08248) · https://seu-e.cat/ca/web/santaeulaliaderoncana/govern-obert-i-transparencia
  198 documents, 130 amb text, 35 per OCR · planejament-rpuc 129, pagina-web 1
  portal: cap secció no declara data d'actualització
- **Santa Fe del Penedès** (08249) · https://seu-e.cat/ca/web/santafedelpenedes/govern-obert-i-transparencia
  836 documents, 753 amb text, 202 per OCR · planejament-rpuc 125, pressupost 89, actes-de-ple 80, calendaris-padrons 52, ordenances-reguladores 41
  portal: la data més recent és 2026-12-19, però 0 de 88 seccions amb data són d'abans del 2019
- **Santa Llogaia d'Àlguema** (17182) · https://seu-e.cat/ca/web/santallogaia/govern-obert-i-transparencia
  560 documents, 337 amb text, 18 per OCR · pressupost 103, calendaris-padrons 87, planejament-rpuc 61, pagina-sede 51, ordenances-reguladores 32
  portal: la data més recent és 2026-12-16, però 1 de 32 seccions amb data són d'abans del 2019
- **Santa Margarida de Montbui** (08250) · https://seu-e.cat/ca/web/santamargaridademontbui/govern-obert-i-transparencia
  457 documents, 122 amb text, 20 per OCR · planejament-rpuc 121
  portal: la data més recent és 2026-12-18, però 20 de 99 seccions amb data són d'abans del 2019
- **Santa Margarida i els Monjos** (08251) · https://seu-e.cat/ca/web/santamargaridaielsmonjos/govern-obert-i-transparencia
  290 documents, 137 amb text, 28 per OCR · planejament-rpuc 137
  portal: cap secció no declara data d'actualització
- **Santa Maria d'Oló** (08258) · https://seu-e.cat/ca/web/santamariadolo/govern-obert-i-transparencia
  208 documents, 66 amb text, 27 per OCR · planejament-rpuc 50
  portal: la data més recent és 2026-12-15, però 1 de 82 seccions amb data són d'abans del 2019
- **Santa Maria de Besora** (08253) · https://seu-e.cat/ca/web/santamariadebesora/govern-obert-i-transparencia
  952 documents, 918 amb text, 48 per OCR · actes-de-ple 186, pressupost 131, planejament-rpuc 61, calendaris-padrons 48, ordenances-reguladores 22
  portal: la data més recent és 2026-12-18, però 1 de 45 seccions amb data són d'abans del 2019
- **Santa Maria de Martorelles** (08256) · https://seu-e.cat/ca/web/santamariademartorelles/govern-obert-i-transparencia
  880 documents, 775 amb text, 166 per OCR · pressupost 209, actes-de-ple 163, planejament-rpuc 118, ordenances-reguladores 54, convocatories-personal 49
  portal: la data més recent és 2026-12-16, però 1 de 120 seccions amb data són d'abans del 2019
- **Santa Maria de Merlès** (08255) · https://seu-e.cat/ca/web/santamariademerles/govern-obert-i-transparencia
  81 documents, 69 amb text, 7 per OCR · planejament-rpuc 67
  portal: la data més recent és 2026-12-13, però 0 de 92 seccions amb data són d'abans del 2019
- **Santa Maria de Miralles** (08257) · https://seu-e.cat/ca/web/santamariademiralles/govern-obert-i-transparencia
  374 documents, 310 amb text, 14 per OCR · actes-de-ple 139, planejament-rpuc 71, pressupost 25, calendaris-padrons 23, ordenances-reguladores 15
  portal: la data més recent és 2026-12-13, però 0 de 95 seccions amb data són d'abans del 2019
- **Santa Maria de Palautordera** (08259) · https://seu-e.cat/ca/web/santamariadepalautordera/govern-obert-i-transparencia
  2672 documents, 1878 amb text, 228 per OCR, **83 pàgines pendents** · convenis-col-laboracio 396, ordenances-reguladores 362, convocatories-personal 214, actes-de-ple 207, pagina-web 184
  portal: la data més recent és 2026-12-13, però 25 de 54 seccions amb data són d'abans del 2019
- **Santa Oliva** (43140) · https://seu-e.cat/ca/web/santaoliva/govern-obert-i-transparencia
  2178 documents, 1483 amb text, 88 per OCR, **22 pàgines pendents** · pagina-sede 277, actes-de-ple 139, pressupost 135, planejament-rpuc 106, ordenances-reguladores 65
  portal: la data més recent és 2026-12-17, però 6 de 79 seccions amb data són d'abans del 2019
- **Santa Pau** (17184) · https://seu-e.cat/ca/web/santapau/govern-obert-i-transparencia
  294 documents, 87 amb text, 24 per OCR, **4 pàgines pendents** · planejament-rpuc 70
  portal: la data més recent és 2026-12-15, però 1 de 84 seccions amb data són d'abans del 2019
- **Santa Perpètua de Mogoda** (08260) · https://seu-e.cat/ca/web/santaperpetuademogoda/govern-obert-i-transparencia
  281 documents, 162 amb text, 42 per OCR, **2 pàgines pendents** · planejament-rpuc 162
  portal: cap secció no declara data d'actualització
- **Santa Susanna** (08261) · https://seu-e.cat/ca/web/santasusanna/govern-obert-i-transparencia
  2939 documents, 1045 amb text, 213 per OCR, **20 pàgines pendents** · actes-de-ple 202, planejament-rpuc 133, ordenances-reguladores 69, pressupost 44, calendaris-padrons 41
  portal: la data més recent és 2026-12-17, però 23 de 70 seccions amb data són d'abans del 2019
- **Santpedor** (08192) · https://seu-e.cat/ca/web/santpedor/govern-obert-i-transparencia
  482 documents, 117 amb text, 17 per OCR · planejament-rpuc 117
  portal: cap secció no declara data d'actualització
- **Sarral** (43142) · https://seu-e.cat/ca/web/sarral/govern-obert-i-transparencia
  190 documents, 66 amb text, 22 per OCR, **24 pàgines pendents** · planejament-rpuc 58
  portal: la data més recent és 2026-12-15, però 3 de 42 seccions amb data són d'abans del 2019
- **Sarrià de Ter** (17186) · https://seu-e.cat/ca/web/sarriadeter/govern-obert-i-transparencia
  1908 documents, 615 amb text, 21 per OCR · actes-de-ple 98, ordenances-reguladores 78, pressupost 74, planejament-rpuc 53, convocatories-personal 40
  portal: la data més recent és 2026-12-19, però 1 de 66 seccions amb data són d'abans del 2019
- **Sarroca de Bellera** (25201) · https://seu-e.cat/ca/web/sarrocadebellera/govern-obert-i-transparencia
  602 documents, 517 amb text, 61 per OCR, **3 pàgines pendents** · calendaris-padrons 126, actes-de-ple 122, pressupost 119, planejament-rpuc 61, pagina-sede 33
  portal: la data més recent és 2026-12-16, però 2 de 30 seccions amb data són d'abans del 2019
- **Sarroca de Lleida** (25200) · https://seu-e.cat/ca/web/sarrocadelleida/govern-obert-i-transparencia
  86 documents, 74 amb text, 5 per OCR · planejament-rpuc 59
  portal: la data més recent és 2026-12-15, però 3 de 42 seccions amb data són d'abans del 2019
- **Saus, Camallera i Llampaies** (17187) · https://seu-e.cat/ca/web/sauscamalleraillampaies/govern-obert-i-transparencia
  194 documents, 51 amb text, 10 per OCR · planejament-rpuc 51
  portal: la data més recent és 2026-12-14, però 1 de 35 seccions amb data són d'abans del 2019
- **Savallà del Comtat** (43143) · https://seu-e.cat/ca/web/savalladelcomtat/govern-obert-i-transparencia
  726 documents, 545 amb text, 10 per OCR, **7 pàgines pendents** · pressupost 87, actes-de-ple 68, planejament-rpuc 48, calendaris-padrons 34, ordenances-reguladores 15
  portal: la data més recent és 2026-12-18, però 4 de 54 seccions amb data són d'abans del 2019
- **Secuita** (43144) · https://seu-e.cat/ca/web/lasecuita/govern-obert-i-transparencia
  1424 documents, 1196 amb text, 45 per OCR, **1 pàgines pendents** · pagina-sede 183, actes-de-ple 171, pressupost 137, ordenances-reguladores 78, planejament-rpuc 56
  portal: la data més recent és 2026-12-17, però 1 de 56 seccions amb data són d'abans del 2019
- **Selva de Mar** (17188) · https://seu-e.cat/ca/web/laselvademar/govern-obert-i-transparencia
  372 documents, 218 amb text, 18 per OCR · calendaris-padrons 68, planejament-rpuc 54, pressupost 54, ordenances-reguladores 17, pagina-sede 8
  portal: la data més recent és 2026-12-16, però 1 de 32 seccions amb data són d'abans del 2019
- **Selva del Camp** (43145) · https://seu-e.cat/ca/web/laselvadelcamp/govern-obert-i-transparencia
  178 documents, 59 amb text, 27 per OCR, **7 pàgines pendents** · planejament-rpuc 59
  portal: cap secció no declara data d'actualització
- **Senan** (43146) · https://seu-e.cat/ca/web/senan/govern-obert-i-transparencia
  719 documents, 552 amb text, 20 per OCR, **6 pàgines pendents** · pressupost 95, planejament-rpuc 48, actes-de-ple 45, calendaris-padrons 36, ordenances-reguladores 32
  portal: la data més recent és 2026-12-17, però 0 de 57 seccions amb data són d'abans del 2019
- **Sénia** (43044) · https://seu-e.cat/ca/web/lasenia/govern-obert-i-transparencia
  131 documents, 54 amb text, 7 per OCR · planejament-rpuc 54
  portal: la data més recent és 2026-12-19, però 8 de 61 seccions amb data són d'abans del 2019
- **Senterada** (25202) · https://seu-e.cat/ca/web/senterada/govern-obert-i-transparencia
  508 documents, 464 amb text, 34 per OCR, **10 pàgines pendents** · pressupost 162, actes-de-ple 118, calendaris-padrons 91, planejament-rpuc 46, convenis-col-laboracio 11
  portal: la data més recent és 2026-12-16, però 8 de 36 seccions amb data són d'abans del 2019
- **Sentiu de Sió** (25035) · https://seu-e.cat/ca/web/lasentiudesio/govern-obert-i-transparencia
  123 documents, 64 amb text, 15 per OCR · planejament-rpuc 62
  portal: la data més recent és 2026-12-13, però 8 de 45 seccions amb data són d'abans del 2019
- **Sentmenat** (08267) · https://seu-e.cat/ca/web/sentmenat/govern-obert-i-transparencia
  2207 documents, 1332 amb text, 245 per OCR · actes-de-ple 200, planejament-rpuc 130, convenis-col-laboracio 117, convocatories-personal 114, ordenances-reguladores 106
  portal: la data més recent és 2026-12-18, però 31 de 74 seccions amb data són d'abans del 2019
- **Serinyà** (17190) · https://seu-e.cat/ca/web/serinya/govern-obert-i-transparencia
  341 documents, 132 amb text, 37 per OCR · planejament-rpuc 62
  portal: la data més recent és 2026-12-15, però 1 de 46 seccions amb data són d'abans del 2019
- **Seròs** (25204) · https://seu-e.cat/ca/web/seros/govern-obert-i-transparencia
  1615 documents, 1355 amb text, 33 per OCR, **6 pàgines pendents** · calendaris-padrons 400, actes-de-ple 146, pressupost 142, convocatories-personal 91, ordenances-reguladores 86
  portal: la data més recent és 2026-12-17, però 13 de 47 seccions amb data són d'abans del 2019
- **Serra de Daró** (17191) · https://seu-e.cat/ca/web/serradedaro/govern-obert-i-transparencia
  811 documents, 266 amb text, 20 per OCR · planejament-rpuc 58, actes-de-ple 41, ordenances-reguladores 13, convenis-col-laboracio 5, convocatories-subvencions 2
  portal: la data més recent és 2026-12-18, però 11 de 46 seccions amb data són d'abans del 2019
- **Setcases** (17192) · https://seu-e.cat/ca/web/setcases/govern-obert-i-transparencia
  442 documents, 327 amb text, 94 per OCR · actes-de-ple 127, planejament-rpuc 51, convenis-col-laboracio 38, pressupost 26, calendaris-padrons 18
  portal: la data més recent és 2026-12-15, però 2 de 100 seccions amb data són d'abans del 2019
- **Seu d'Urgell** (25203) · https://seu-e.cat/ca/web/laseudurgell/govern-obert-i-transparencia
  255 documents, 82 amb text, 27 per OCR · planejament-rpuc 82
  portal: cap secció no declara data d'actualització
- **Seva** (08269) · https://seu-e.cat/ca/web/seva/govern-obert-i-transparencia
  2827 documents, 2213 amb text, 361 per OCR, **4 pàgines pendents** · ordenances-reguladores 239, pressupost 238, planejament-rpuc 190, actes-de-ple 156, convocatories-personal 127
  portal: la data més recent és 2026-12-18, però 15 de 51 seccions amb data són d'abans del 2019
- **Sidamon** (25205) · https://seu-e.cat/ca/web/sidamon/govern-obert-i-transparencia
  147 documents, 66 amb text, 21 per OCR · planejament-rpuc 64
  portal: la data més recent és 2026-12-13, però 6 de 40 seccions amb data són d'abans del 2019
- **Sils** (17193) · https://seu-e.cat/ca/web/sils/govern-obert-i-transparencia
  283 documents, 74 amb text, 21 per OCR, **3 pàgines pendents** · planejament-rpuc 74
  portal: cap secció no declara data d'actualització
- **Sitges** (08270) · https://seu-e.cat/ca/web/sitges/govern-obert-i-transparencia
  489 documents, 165 amb text, 70 per OCR, **11 pàgines pendents** · planejament-rpuc 165
  portal: cap secció no declara data d'actualització
- **Siurana** (17052) · https://seu-e.cat/ca/web/siurana/govern-obert-i-transparencia
  747 documents, 228 amb text, 13 per OCR · planejament-rpuc 53, actes-de-ple 46, calendaris-padrons 17, ordenances-reguladores 6, convenis-col-laboracio 4
  portal: la data més recent és 2026-12-18, però 1 de 39 seccions amb data són d'abans del 2019
- **Sobremunt** (08271) · https://seu-e.cat/ca/web/sobremunt/govern-obert-i-transparencia
  1013 documents, 909 amb text, 55 per OCR · actes-de-ple 136, pressupost 125, planejament-rpuc 69, ordenances-reguladores 68, calendaris-padrons 35
  portal: la data més recent és 2026-12-17, però 1 de 42 seccions amb data són d'abans del 2019
- **Soleràs** (25206) · https://seu-e.cat/ca/web/elsoleras/govern-obert-i-transparencia
  1273 documents, 1242 amb text, 30 per OCR · calendaris-padrons 184, pressupost 168, actes-de-ple 134, planejament-rpuc 54, ordenances-reguladores 42
  portal: la data més recent és 2026-12-19, però 13 de 44 seccions amb data són d'abans del 2019
- **Solivella** (43147) · https://seu-e.cat/ca/web/solivella/govern-obert-i-transparencia
  130 documents, 60 amb text, 7 per OCR · planejament-rpuc 44
  portal: la data més recent és 2026-12-13, però 5 de 48 seccions amb data són d'abans del 2019
- **Solsona** (25207) · https://seu-e.cat/ca/web/solsona/govern-obert-i-transparencia
  375 documents, 118 amb text, 23 per OCR, **6 pàgines pendents** · planejament-rpuc 118
  portal: cap secció no declara data d'actualització
- **Sora** (08272) · https://seu-e.cat/ca/web/sora/govern-obert-i-transparencia
  1415 documents, 1321 amb text, 198 per OCR · pressupost 198, actes-de-ple 120, ordenances-reguladores 71, planejament-rpuc 67, calendaris-padrons 52
  portal: la data més recent és 2026-12-18, però 0 de 113 seccions amb data són d'abans del 2019
- **Soriguera** (25208) · https://seu-e.cat/ca/web/soriguera/govern-obert-i-transparencia
  130 documents, 51 amb text, 6 per OCR · planejament-rpuc 50
  portal: la data més recent és 2026-12-13, però 19 de 50 seccions amb data són d'abans del 2019
- **Sort** (25209) · https://seu-e.cat/ca/web/sort/govern-obert-i-transparencia
  208 documents, 89 amb text, 18 per OCR · planejament-rpuc 61
  portal: la data més recent és 2026-12-15, però 17 de 59 seccions amb data són d'abans del 2019
- **Soses** (25210) · https://seu-e.cat/ca/web/soses/govern-obert-i-transparencia
  1702 documents, 1384 amb text, 45 per OCR · pressupost 226, calendaris-padrons 153, actes-de-ple 140, ordenances-reguladores 108, convocatories-personal 77
  portal: la data més recent és 2026-12-17, però 8 de 42 seccions amb data són d'abans del 2019
- **Subirats** (08273) · https://seu-e.cat/ca/web/subirats/govern-obert-i-transparencia
  892 documents, 533 amb text, 40 per OCR · planejament-rpuc 144
  portal: la data més recent és 2026-12-15, però 2 de 82 seccions amb data són d'abans del 2019
- **Sudanell** (25211) · https://seu-e.cat/ca/web/sudanell/govern-obert-i-transparencia
  764 documents, 728 amb text, 40 per OCR · calendaris-padrons 207, pressupost 168, actes-de-ple 106, pagina-sede 77, planejament-rpuc 61
  portal: la data més recent és 2026-12-16, però 6 de 40 seccions amb data són d'abans del 2019
- **Sunyer** (25212) · https://seu-e.cat/ca/web/sunyer/govern-obert-i-transparencia
  117 documents, 97 amb text, 8 per OCR · planejament-rpuc 58, ordenances-reguladores 29, calendaris-padrons 10
  portal: cap secció no declara data d'actualització
- **Súria** (08274) · https://seu-e.cat/ca/web/suria/govern-obert-i-transparencia
  425 documents, 102 amb text, 26 per OCR · planejament-rpuc 102
  portal: cap secció no declara data d'actualització
- **Susqueda** (17194) · https://seu-e.cat/ca/web/susqueda/govern-obert-i-transparencia
  1370 documents, 493 amb text, 55 per OCR, **3 pàgines pendents** · actes-de-ple 120, planejament-rpuc 53, ordenances-reguladores 18, convenis-col-laboracio 12, convocatories-subvencions 6
  portal: la data més recent és 2026-12-18, però 2 de 99 seccions amb data són d'abans del 2019
- **Tagamanent** (08276) · https://seu-e.cat/ca/web/tagamanent/govern-obert-i-transparencia
  816 documents, 758 amb text, 172 per OCR · planejament-rpuc 185, actes-de-ple 171, pressupost 146, ordenances-reguladores 82, calendaris-padrons 78
  portal: la data més recent és 2026-12-16, però 1 de 34 seccions amb data són d'abans del 2019
- **Talamanca** (08277) · https://seu-e.cat/ca/web/talamanca/govern-obert-i-transparencia
  1338 documents, 895 amb text, 79 per OCR · actes-de-ple 153, planejament-rpuc 96, pressupost 82, calendaris-padrons 46, ordenances-reguladores 41
  portal: la data més recent és 2026-12-18, però 1 de 95 seccions amb data són d'abans del 2019
- **Talarn** (25215) · https://seu-e.cat/ca/web/talarn/govern-obert-i-transparencia
  140 documents, 66 amb text, 16 per OCR, **8 pàgines pendents** · planejament-rpuc 63
  portal: la data més recent és 2026-12-13, però 3 de 31 seccions amb data són d'abans del 2019
- **Talavera** (25216) · https://seu-e.cat/ca/web/talavera/govern-obert-i-transparencia
  716 documents, 515 amb text, 39 per OCR · pressupost 156, calendaris-padrons 131, actes-de-ple 71, planejament-rpuc 57, ordenances-reguladores 35
  portal: la data més recent és 2026-12-16, però 19 de 50 seccions amb data són d'abans del 2019
- **Tallada d'Empordà** (17195) · https://seu-e.cat/ca/web/latalladademporda/govern-obert-i-transparencia
  917 documents, 462 amb text, 33 per OCR, **9 pàgines pendents** · actes-de-ple 111, ordenances-reguladores 58, planejament-rpuc 58, pressupost 57, calendaris-padrons 56
  portal: la data més recent és 2026-12-13, però 0 de 97 seccions amb data són d'abans del 2019
- **Taradell** (08278) · https://seu-e.cat/ca/web/taradell/govern-obert-i-transparencia
  2993 documents, 2811 amb text, 534 per OCR, **379 pàgines pendents** · pressupost 333, ordenances-reguladores 310, convocatories-personal 226, actes-de-ple 205, resultats-personal 185
  portal: la data més recent és 2026-12-18, però 0 de 54 seccions amb data són d'abans del 2019
- **Tarragona** (43148) · https://seu-e.cat/ca/web/tarragona/govern-obert-i-transparencia
  360 documents, 97 amb text, 13 per OCR · planejament-rpuc 97
  portal: cap secció no declara data d'actualització
- **Tàrrega** (25217) · https://seu-e.cat/ca/web/tarrega/govern-obert-i-transparencia
  168 documents, 76 amb text, 16 per OCR, **2 pàgines pendents** · planejament-rpuc 76
  portal: cap secció no declara data d'actualització
- **Tarrés** (25218) · https://seu-e.cat/ca/web/tarres/govern-obert-i-transparencia
  698 documents, 646 amb text, 20 per OCR · pressupost 196, calendaris-padrons 191, actes-de-ple 126, planejament-rpuc 61, ordenances-reguladores 45
  portal: la data més recent és 2026-12-16, però 9 de 39 seccions amb data són d'abans del 2019
- **Tarroja de Segarra** (25219) · https://seu-e.cat/ca/web/tarrojadesegarra/govern-obert-i-transparencia
  296 documents, 290 amb text, 5 per OCR · calendaris-padrons 114, pressupost 86, planejament-rpuc 63, ordenances-reguladores 12, actes-de-ple 5
  portal: la data més recent és 2026-12-16, però 4 de 31 seccions amb data són d'abans del 2019
- **Tavèrnoles** (08275) · https://seu-e.cat/ca/web/tavernoles/govern-obert-i-transparencia
  1408 documents, 1225 amb text, 129 per OCR, **16 pàgines pendents** · pagina-web 169, actes-de-ple 140, pressupost 114, ordenances-reguladores 85, planejament-rpuc 68
  portal: la data més recent és 2026-12-18, però 0 de 102 seccions amb data són d'abans del 2019
- **Tavertet** (08280) · https://seu-e.cat/ca/web/tavertet/govern-obert-i-transparencia
  935 documents, 761 amb text, 105 per OCR · pressupost 97, actes-de-ple 91, planejament-rpuc 62, calendaris-padrons 49, ordenances-reguladores 28
  portal: la data més recent és 2026-12-18, però 1 de 35 seccions amb data són d'abans del 2019
- **Teià** (08281) · https://seu-e.cat/ca/web/teia/govern-obert-i-transparencia
  2537 documents, 1198 amb text, 184 per OCR, **4 pàgines pendents** · pagina-web 197, actes-de-ple 173, planejament-rpuc 137, ordenances-reguladores 98, convenis-col-laboracio 90
  portal: la data més recent és 2026-12-17, però 15 de 60 seccions amb data són d'abans del 2019
- **Térmens** (25220) · https://seu-e.cat/ca/web/termens/govern-obert-i-transparencia
  1459 documents, 1201 amb text, 19 per OCR, **5 pàgines pendents** · calendaris-padrons 195, actes-de-ple 133, pressupost 123, ordenances-reguladores 65, planejament-rpuc 60
  portal: la data més recent és 2026-12-16, però 10 de 41 seccions amb data són d'abans del 2019
- **Terrades** (17196) · https://seu-e.cat/ca/web/terrades/govern-obert-i-transparencia
  273 documents, 164 amb text, 10 per OCR · planejament-rpuc 47, actes-de-ple 37, ordenances-reguladores 26, pressupost 23, calendaris-padrons 18
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Terrassa** (08279) · https://seuelectronica.terrassa.cat/web/seu/inici
  436 documents, 183 amb text, 63 per OCR · planejament-rpuc 183
  portal: cap secció no declara data d'actualització
- **Tiana** (08282) · https://seu-e.cat/ca/web/tiana/govern-obert-i-transparencia
  912 documents, 780 amb text, 62 per OCR · planejament-rpuc 136
  portal: la data més recent és 2026-12-13, però 0 de 71 seccions amb data són d'abans del 2019
- **Tírvia** (25221) · https://seu-e.cat/ca/web/tirvia/govern-obert-i-transparencia
  485 documents, 421 amb text, 11 per OCR · calendaris-padrons 96, pressupost 87, actes-de-ple 75, planejament-rpuc 60, ordenances-reguladores 36
  portal: la data més recent és 2026-12-16, però 20 de 51 seccions amb data són d'abans del 2019
- **Tiurana** (25222) · https://seu-e.cat/ca/web/tiurana/govern-obert-i-transparencia
  530 documents, 443 amb text, 25 per OCR · pressupost 118, calendaris-padrons 106, actes-de-ple 83, planejament-rpuc 71, ordenances-reguladores 24
  portal: la data més recent és 2026-12-16, però 10 de 40 seccions amb data són d'abans del 2019
- **Tivenys** (43149) · https://seu-e.cat/ca/web/tivenys/govern-obert-i-transparencia
  264 documents, 135 amb text, 90 per OCR · planejament-rpuc 46
  portal: la data més recent és 2026-12-14, però 2 de 45 seccions amb data són d'abans del 2019
- **Tivissa** (43150) · https://seu-e.cat/ca/web/tivissa/govern-obert-i-transparencia
  1336 documents, 1065 amb text, 171 per OCR · pressupost 146, actes-de-ple 132, planejament-rpuc 67, ordenances-reguladores 59, pagina-sede 53
  portal: la data més recent és 2026-12-17, però 0 de 61 seccions amb data són d'abans del 2019
- **Tona** (08283) · https://seu-e.cat/ca/web/tona/govern-obert-i-transparencia
  6924 documents, 6066 amb text, 915 per OCR, **182 pàgines pendents** · pagina-web 3272, ordenances-reguladores 300, convocatories-personal 276, pressupost 275, resultats-personal 163
  portal: la data més recent és 2026-12-19, però 7 de 57 seccions amb data són d'abans del 2019
- **Torà** (25223) · https://seu-e.cat/ca/web/tora/govern-obert-i-transparencia
  859 documents, 686 amb text, 100 per OCR · actes-de-ple 196, planejament-rpuc 144, convocatories-personal 80, resultats-personal 44, ordenances-reguladores 35
  portal: la data més recent és 2026-12-13, però 5 de 41 seccions amb data són d'abans del 2019
- **Tordera** (08284) · https://seu-e.cat/ca/web/tordera/govern-obert-i-transparencia
  300 documents, 151 amb text, 48 per OCR · planejament-rpuc 151
  portal: cap secció no declara data d'actualització
- **Torelló** (08285) · https://seu-e.cat/ca/web/torello/govern-obert-i-transparencia
  8309 documents, 5842 amb text, 580 per OCR, **433 pàgines pendents** · pagina-web 930, pressupost 779, convocatories-personal 547, resultats-personal 468, ordenances-reguladores 360
  portal: la data més recent és 2026-12-17, però 25 de 89 seccions amb data són d'abans del 2019
- **Torms** (25224) · https://seu-e.cat/ca/web/torms/govern-obert-i-transparencia
  245 documents, 205 amb text, 16 per OCR, **11 pàgines pendents** · actes-de-ple 101, planejament-rpuc 54, pressupost 17, calendaris-padrons 15, ordenances-reguladores 3
  portal: la data més recent és 2026-12-13, però 10 de 41 seccions amb data són d'abans del 2019
- **Tornabous** (25225) · https://seu-e.cat/ca/web/tornabous/govern-obert-i-transparencia
  681 documents, 614 amb text, 13 per OCR · pressupost 153, calendaris-padrons 144, actes-de-ple 89, pagina-sede 60, planejament-rpuc 55
  portal: la data més recent és 2026-12-16, però 11 de 46 seccions amb data són d'abans del 2019
- **Torre de Cabdella** (25227) · https://seu-e.cat/ca/web/latorredecabdella/govern-obert-i-transparencia
  184 documents, 73 amb text, 25 per OCR · planejament-rpuc 72
  portal: la data més recent és 2026-12-13, però 1 de 40 seccions amb data són d'abans del 2019
- **Torre de Claramunt** (08286) · https://seu-e.cat/ca/web/latorredeclaramunt/govern-obert-i-transparencia
  1372 documents, 815 amb text, 89 per OCR · pressupost 210, convocatories-personal 98, planejament-rpuc 86, actes-de-ple 83, resultats-personal 77
  portal: la data més recent és 2026-12-13, però 1 de 95 seccions amb data són d'abans del 2019
- **Torre de Fontaubella** (43151) · https://seu-e.cat/ca/web/latorredefontaubella/govern-obert-i-transparencia
  896 documents, 792 amb text, 80 per OCR, **4 pàgines pendents** · pressupost 129, actes-de-ple 119, planejament-rpuc 51, calendaris-padrons 48, ordenances-reguladores 26
  portal: la data més recent és 2026-12-18, però 1 de 62 seccions amb data són d'abans del 2019
- **Torre de l'Espanyol** (43152) · https://seu-e.cat/ca/web/torredelespanyol/govern-obert-i-transparencia
  461 documents, 372 amb text, 10 per OCR · planejament-rpuc 51
  portal: la data més recent és 2026-12-13, però 17 de 75 seccions amb data són d'abans del 2019
- **Torre-serona** (25233) · https://seu-e.cat/ca/web/torreserona/govern-obert-i-transparencia
  409 documents, 311 amb text, 32 per OCR · calendaris-padrons 136, planejament-rpuc 61, pressupost 50, convocatories-personal 10, resultats-personal 10
  portal: la data més recent és 2026-12-16, però 13 de 43 seccions amb data són d'abans del 2019
- **Torrebesses** (25226) · https://seu-e.cat/ca/web/torrebesses/govern-obert-i-transparencia
  597 documents, 516 amb text, 11 per OCR · calendaris-padrons 147, pressupost 122, actes-de-ple 83, planejament-rpuc 54, ordenances-reguladores 33
  portal: la data més recent és 2026-12-16, però 7 de 38 seccions amb data són d'abans del 2019
- **Torredembarra** (43153) · https://seu-e.cat/ca/web/torredembarra/govern-obert-i-transparencia
  278 documents, 58 amb text, 19 per OCR · planejament-rpuc 58
  portal: cap secció no declara data d'actualització
- **Torrefarrera** (25228) · https://seu-e.cat/ca/web/torrefarrera/govern-obert-i-transparencia
  1508 documents, 1305 amb text, 28 per OCR · calendaris-padrons 416, pressupost 174, convocatories-personal 138, actes-de-ple 134, resultats-personal 106
  portal: la data més recent és 2026-12-19, però 5 de 48 seccions amb data són d'abans del 2019
- **Torrefeta i Florejacs** (25907) · https://seu-e.cat/ca/web/torrefetaiflorejacs/govern-obert-i-transparencia
  501 documents, 464 amb text, 34 per OCR, **11 pàgines pendents** · calendaris-padrons 147, pressupost 106, planejament-rpuc 57, actes-de-ple 35, ordenances-reguladores 21
  portal: la data més recent és 2026-12-16, però 8 de 37 seccions amb data són d'abans del 2019
- **Torregrossa** (25230) · https://seu-e.cat/ca/web/torregrossa/govern-obert-i-transparencia
  116 documents, 56 amb text, 10 per OCR · planejament-rpuc 56
  portal: la data més recent és 2026-12-15, però 6 de 35 seccions amb data són d'abans del 2019
- **Torrelameu** (25231) · https://seu-e.cat/ca/web/torrelameu/govern-obert-i-transparencia
  693 documents, 577 amb text, 25 per OCR · pressupost 152, actes-de-ple 130, calendaris-padrons 123, planejament-rpuc 59, ordenances-reguladores 40
  portal: la data més recent és 2026-12-16, però 11 de 41 seccions amb data són d'abans del 2019
- **Torrelavit** (08287) · https://seu-e.cat/ca/web/torrelavit/govern-obert-i-transparencia
  311 documents, 163 amb text, 56 per OCR · planejament-rpuc 136
  portal: la data més recent és 2026-12-15, però 1 de 88 seccions amb data són d'abans del 2019
- **Torrelles de Foix** (08288) · https://seu-e.cat/ca/web/torrellesdefoix/govern-obert-i-transparencia
  1148 documents, 608 amb text, 124 per OCR · actes-de-ple 137, planejament-rpuc 129, convenis-col-laboracio 52, ordenances-reguladores 37, calendaris-padrons 25
  portal: la data més recent és 2026-12-16, però 8 de 101 seccions amb data són d'abans del 2019
- **Torrelles de Llobregat** (08289) · https://seu-e.cat/ca/web/torrellesdellobregat/govern-obert-i-transparencia
  199 documents, 130 amb text, 43 per OCR · planejament-rpuc 130
  portal: cap secció no declara data d'actualització
- **Torrent** (17197) · https://seu-e.cat/ca/web/torrent/govern-obert-i-transparencia
  1173 documents, 448 amb text, 20 per OCR · actes-de-ple 135, planejament-rpuc 57, ordenances-reguladores 16, pressupost 13, convenis-col-laboracio 11
  portal: la data més recent és 2026-12-18, però 3 de 38 seccions amb data són d'abans del 2019
- **Torres de Segre** (25232) · https://seu-e.cat/ca/web/torres-de-segre/govern-obert-i-transparencia
  177 documents, 79 amb text, 30 per OCR · planejament-rpuc 79
  portal: la data més recent és 2026-12-15, però 0 de 34 seccions amb data són d'abans del 2019
- **Torroella de Fluvià** (17198) · https://seu-e.cat/ca/web/torroelladefluvia/govern-obert-i-transparencia
  235 documents, 77 amb text, 21 per OCR · planejament-rpuc 65
  portal: la data més recent és 2026-12-14, però 2 de 40 seccions amb data són d'abans del 2019
- **Torroella de Montgrí** (17199) · https://seu-e.cat/ca/web/torroellademontgri/govern-obert-i-transparencia
  355 documents, 120 amb text, 14 per OCR · planejament-rpuc 120
  portal: cap secció no declara data d'actualització
- **Torroja del Priorat** (43154) · https://seu-e.cat/ca/web/torrojadelpriorat/govern-obert-i-transparencia
  644 documents, 527 amb text, 56 per OCR · pressupost 91, actes-de-ple 53, calendaris-padrons 48, planejament-rpuc 44, convocatories-personal 16
  portal: la data més recent és 2026-12-18, però 1 de 48 seccions amb data són d'abans del 2019
- **Tortellà** (17200) · https://seu-e.cat/ca/web/tortella/govern-obert-i-transparencia
  265 documents, 80 amb text, 21 per OCR · planejament-rpuc 66
  portal: la data més recent és 2026-12-13, però 1 de 41 seccions amb data són d'abans del 2019
- **Tortosa** (43155) · https://seu-e.cat/ca/web/tortosa/govern-obert-i-transparencia
  423 documents, 90 amb text, 30 per OCR · planejament-rpuc 90
  portal: cap secció no declara data d'actualització
- **Toses** (17201) · https://seu-e.cat/ca/web/toses/govern-obert-i-transparencia
  1309 documents, 438 amb text, 48 per OCR, **9 pàgines pendents** · actes-de-ple 129, planejament-rpuc 56, convenis-col-laboracio 45, calendaris-padrons 37, convocatories-subvencions 2
  portal: la data més recent és 2026-12-18, però 3 de 47 seccions amb data són d'abans del 2019
- **Tossa de Mar** (17202) · https://seu-e.cat/ca/web/tossademar/govern-obert-i-transparencia
  485 documents, 86 amb text, 27 per OCR, **2 pàgines pendents** · planejament-rpuc 86
  portal: cap secció no declara data d'actualització
- **Tremp** (25234) · https://seu-e.cat/ca/web/ajuntamentdetremp/govern-obert-i-transparencia
  195 documents, 77 amb text, 23 per OCR · planejament-rpuc 77
  portal: cap secció no declara data d'actualització
- **Ullà** (17204) · https://seu-e.cat/ca/web/ulla/govern-obert-i-transparencia
  955 documents, 398 amb text, 43 per OCR, **1 pàgines pendents** · actes-de-ple 84, planejament-rpuc 58, pressupost 34, ordenances-reguladores 26, convenis-col-laboracio 15
  portal: la data més recent és 2026-12-18, però 16 de 47 seccions amb data són d'abans del 2019
- **Ullastrell** (08290) · https://seu-e.cat/ca/web/ullastrell/govern-obert-i-transparencia
  235 documents, 142 amb text, 31 per OCR · planejament-rpuc 133
  portal: la data més recent és 2026-12-15, però 76 de 101 seccions amb data són d'abans del 2019
- **Ullastret** (17205) · https://seu-e.cat/ca/web/ullastret/govern-obert-i-transparencia
  776 documents, 246 amb text, 14 per OCR · actes-de-ple 67, planejament-rpuc 50, convocatories-personal 8, convenis-col-laboracio 7, ordenances-reguladores 6
  portal: la data més recent és 2026-12-18, però 1 de 34 seccions amb data són d'abans del 2019
- **Ulldecona** (43156) · https://seu-e.cat/ca/web/ulldecona/govern-obert-i-transparencia
  179 documents, 59 amb text, 24 per OCR, **1 pàgines pendents** · planejament-rpuc 59
  portal: cap secció no declara data d'actualització
- **Ulldemolins** (43157) · https://seu-e.cat/ca/web/ulldemolins/govern-obert-i-transparencia
  151 documents, 71 amb text, 20 per OCR · planejament-rpuc 47
  portal: la data més recent és 2026-12-15, però 14 de 46 seccions amb data són d'abans del 2019
- **Ultramort** (17203) · https://seu-e.cat/ca/web/ultramort/govern-obert-i-transparencia
  903 documents, 420 amb text, 18 per OCR · planejament-rpuc 62, actes-de-ple 22, ordenances-reguladores 9, convenis-col-laboracio 6, convocatories-personal 2
  portal: la data més recent és 2026-12-18, però 7 de 55 seccions amb data són d'abans del 2019
- **Urús** (17206) · https://seu-e.cat/ca/web/urus/govern-obert-i-transparencia
  1795 documents, 599 amb text, 49 per OCR, **36 pàgines pendents** · actes-de-ple 148, planejament-rpuc 83, calendaris-padrons 29, ordenances-reguladores 13, convocatories-personal 10
  portal: la data més recent és 2026-12-18, però 15 de 56 seccions amb data són d'abans del 2019
- **Vacarisses** (08291) · https://seu-e.cat/ca/web/vacarisses/govern-obert-i-transparencia
  347 documents, 155 amb text, 64 per OCR, **1 pàgines pendents** · planejament-rpuc 155
  portal: cap secció no declara data d'actualització
- **Vajol** (17014) · https://seu-e.cat/ca/web/lavajol/govern-obert-i-transparencia
  836 documents, 276 amb text, 12 per OCR · actes-de-ple 82, planejament-rpuc 50, calendaris-padrons 14, convenis-col-laboracio 6, convocatories-personal 3
  portal: la data més recent és 2026-12-17, però 1 de 34 seccions amb data són d'abans del 2019
- **Vall d'en Bas** (17207) · https://seu-e.cat/ca/web/lavalldenbas/govern-obert-i-transparencia
  292 documents, 85 amb text, 20 per OCR · planejament-rpuc 70
  portal: la data més recent és 2026-12-15, però 4 de 48 seccions amb data són d'abans del 2019
- **Vall de Bianya** (17208) · https://seu-e.cat/ca/web/valldebianya/govern-obert-i-transparencia
  324 documents, 168 amb text, 27 per OCR · planejament-rpuc 66
  portal: la data més recent és 2026-12-15, però 1 de 86 seccions amb data són d'abans del 2019
- **Vall de Boí** (25043) · https://seu-e.cat/ca/web/lavalldeboi/govern-obert-i-transparencia
  778 documents, 639 amb text, 24 per OCR · calendaris-padrons 139, actes-de-ple 122, pressupost 84, planejament-rpuc 69, pagina-sede 57
  portal: la data més recent és 2026-12-16, però 1 de 32 seccions amb data són d'abans del 2019
- **Vall de Cardós** (25901) · https://seu-e.cat/ca/web/valldecardos/govern-obert-i-transparencia
  223 documents, 92 amb text, 10 per OCR, **1 pàgines pendents** · planejament-rpuc 61
  portal: la data més recent és 2026-12-15, però 9 de 37 seccions amb data són d'abans del 2019
- **Vall-llobrega** (17209) · https://seu-e.cat/ca/web/vall-llobrega/govern-obert-i-transparencia
  472 documents, 161 amb text, 80 per OCR, **2 pàgines pendents** · planejament-rpuc 68
  portal: la data més recent és 2026-12-13, però 2 de 79 seccions amb data són d'abans del 2019
- **Vallbona d'Anoia** (08292) · https://seu-e.cat/ca/web/vallbonadanoia/govern-obert-i-transparencia
  1129 documents, 718 amb text, 96 per OCR · pressupost 184, actes-de-ple 111, planejament-rpuc 98, ordenances-reguladores 73, calendaris-padrons 61
  portal: la data més recent és 2026-12-16, però 1 de 103 seccions amb data són d'abans del 2019
- **Vallbona de les Monges** (25238) · https://seu-e.cat/ca/web/vallbonadelesmonges/govern-obert-i-transparencia
  394 documents, 291 amb text, 25 per OCR, **1 pàgines pendents** · actes-de-ple 135, planejament-rpuc 63, pressupost 17, calendaris-padrons 15, ordenances-reguladores 15
  portal: la data més recent és 2026-12-13, però 7 de 42 seccions amb data són d'abans del 2019
- **Vallcebre** (08293) · https://seu-e.cat/ca/web/vallcebre/govern-obert-i-transparencia
  1452 documents, 1104 amb text, 81 per OCR · actes-de-ple 91, ordenances-reguladores 74, planejament-rpuc 66, pressupost 65, calendaris-padrons 39
  portal: la data més recent és 2026-12-18, però 1 de 96 seccions amb data són d'abans del 2019
- **Vallclara** (43158) · https://seu-e.cat/ca/web/vallclara/govern-obert-i-transparencia
  995 documents, 752 amb text, 78 per OCR · actes-de-ple 114, pressupost 103, planejament-rpuc 46, calendaris-padrons 34, ordenances-reguladores 23
  portal: la data més recent és 2026-12-17, però 8 de 50 seccions amb data són d'abans del 2019
- **Vallfogona de Balaguer** (25240) · https://seu-e.cat/ca/web/vallfogonadebalaguer/govern-obert-i-transparencia
  119 documents, 65 amb text, 21 per OCR · planejament-rpuc 65
  portal: la data més recent és 2026-12-15, però 11 de 41 seccions amb data són d'abans del 2019
- **Vallfogona de Ripollès** (17170) · https://seu-e.cat/ca/web/vallfogonaderipolles/govern-obert-i-transparencia
  468 documents, 323 amb text, 44 per OCR · actes-de-ple 151, planejament-rpuc 56, convenis-col-laboracio 37, pressupost 26, calendaris-padrons 18
  portal: la data més recent és 2026-12-13, però 1 de 49 seccions amb data són d'abans del 2019
- **Vallfogona de Riucorb** (43159) · https://seu-e.cat/ca/web/vallfogonaderiucorb/govern-obert-i-transparencia
  1106 documents, 777 amb text, 12 per OCR · actes-de-ple 121, pressupost 115, planejament-rpuc 45, calendaris-padrons 30, ordenances-reguladores 23
  portal: la data més recent és 2026-12-17, però 14 de 48 seccions amb data són d'abans del 2019
- **Vallgorguina** (08294) · https://seu-e.cat/ca/web/vallgorguina/govern-obert-i-transparencia
  1935 documents, 1853 amb text, 478 per OCR, **10 pàgines pendents** · pressupost 276, ordenances-reguladores 229, planejament-rpuc 122, actes-de-ple 115, convocatories-subvencions 75
  portal: la data més recent és 2026-12-19, però 9 de 69 seccions amb data són d'abans del 2019
- **Vallirana** (08295) · https://seu-e.cat/ca/web/vallirana/govern-obert-i-transparencia
  222 documents, 155 amb text, 44 per OCR, **1 pàgines pendents** · planejament-rpuc 130, pagina-sede 25
  portal: cap secció no declara data d'actualització
- **Vallmoll** (43160) · https://seu-e.cat/ca/web/vallmoll/govern-obert-i-transparencia
  1610 documents, 1272 amb text, 261 per OCR, **31 pàgines pendents** · pressupost 122, actes-de-ple 101, planejament-rpuc 61, convocatories-personal 57, ordenances-reguladores 49
  portal: la data més recent és 2026-12-17, però 0 de 47 seccions amb data són d'abans del 2019
- **Vallromanes** (08296) · https://seu-e.cat/ca/web/vallromanes/govern-obert-i-transparencia
  3327 documents, 3015 amb text, 457 per OCR, **14 pàgines pendents** · pagina-sede 1045, ordenances-reguladores 263, pressupost 258, actes-de-ple 192, planejament-rpuc 145
  portal: la data més recent és 2026-12-19, però 6 de 39 seccions amb data són d'abans del 2019
- **Valls** (43161) · https://seu-e.cat/ca/web/valls/govern-obert-i-transparencia
  320 documents, 99 amb text, 6 per OCR · planejament-rpuc 99
  portal: cap secció no declara data d'actualització
- **Valls d'Aguilar** (25906) · https://seu-e.cat/ca/web/lesvallsdaguilar/govern-obert-i-transparencia
  699 documents, 548 amb text, 69 per OCR · pressupost 147, calendaris-padrons 135, actes-de-ple 103, planejament-rpuc 53, convenis-col-laboracio 29
  portal: la data més recent és 2026-12-16, però 15 de 42 seccions amb data són d'abans del 2019
- **Valls de Valira** (25239) · https://seu-e.cat/ca/web/lesvallsdevalira/govern-obert-i-transparencia
  219 documents, 76 amb text, 13 per OCR, **2 pàgines pendents** · planejament-rpuc 58
  portal: la data més recent és 2026-12-13, però 6 de 37 seccions amb data són d'abans del 2019
- **Vandellòs i l'Hospitalet de l'Infant** (43162) · https://seu-e.cat/ca/web/vandellosilhospitaletdelinfant/govern-obert-i-transparencia
  376 documents, 61 amb text, 18 per OCR, **1 pàgines pendents** · planejament-rpuc 61
  portal: cap secció no declara data d'actualització
- **Vansa i Fórnols** (25909) · https://seu-e.cat/ca/web/lavansaifornols/govern-obert-i-transparencia
  710 documents, 510 amb text, 33 per OCR · calendaris-padrons 92, planejament-rpuc 52, pressupost 42, convenis-col-laboracio 30, actes-de-ple 26
  portal: la data més recent és 2026-12-18, però 7 de 36 seccions amb data són d'abans del 2019
- **Veciana** (08297) · https://seu-e.cat/ca/web/veciana/govern-obert-i-transparencia
  1147 documents, 804 amb text, 197 per OCR · pressupost 130, actes-de-ple 97, planejament-rpuc 73, ordenances-reguladores 72, calendaris-padrons 51
  portal: la data més recent és 2026-12-18, però 0 de 73 seccions amb data són d'abans del 2019
- **Vendrell** (43163) · https://seu-e.cat/ca/web/elvendrell/govern-obert-i-transparencia
  463 documents, 121 amb text, 17 per OCR · planejament-rpuc 121
  portal: cap secció no declara data d'actualització
- **Ventalló** (17210) · https://seu-e.cat/ca/web/ventallo/govern-obert-i-transparencia
  225 documents, 79 amb text, 18 per OCR, **14 pàgines pendents** · planejament-rpuc 60, pagina-web 19
  portal: la data més recent és 2026-12-14, però 3 de 35 seccions amb data són d'abans del 2019
- **Verdú** (25242) · https://seu-e.cat/ca/web/verdu/govern-obert-i-transparencia
  693 documents, 609 amb text, 49 per OCR · pressupost 219, calendaris-padrons 121, actes-de-ple 103, planejament-rpuc 56, ordenances-reguladores 33
  portal: la data més recent és 2026-12-16, però 5 de 42 seccions amb data són d'abans del 2019
- **Verges** (17211) · https://seu-e.cat/ca/web/verges/govern-obert-i-transparencia
  569 documents, 305 amb text, 45 per OCR · planejament-rpuc 57
  portal: la data més recent és 2026-12-15, però 8 de 80 seccions amb data són d'abans del 2019
- **Vespella de Gaià** (43164) · https://seu-e.cat/ca/web/vespelladegaia/govern-obert-i-transparencia
  332 documents, 175 amb text, 39 per OCR · planejament-rpuc 63
  portal: la data més recent és 2026-12-13, però 0 de 91 seccions amb data són d'abans del 2019
- **Vic** (08298) · https://seu-e.cat/ca/web/vic/govern-obert-i-transparencia
  7648 documents, 5838 amb text, 1080 per OCR, **2 pàgines pendents** · pressupost 675, ordenances-reguladores 550, convocatories-personal 495, convenis-col-laboracio 427, actes-de-ple 240
  portal: la data més recent és 2026-12-18, però 0 de 94 seccions amb data són d'abans del 2019
- **Vidrà** (17212) · https://seu-e.cat/ca/web/vidra/govern-obert-i-transparencia
  1161 documents, 721 amb text, 36 per OCR · actes-de-ple 189, planejament-rpuc 63, calendaris-padrons 39, pressupost 30, ordenances-reguladores 17
  portal: la data més recent és 2026-12-18, però 9 de 42 seccions amb data són d'abans del 2019
- **Vidreres** (17213) · https://seu-e.cat/ca/web/vidreres/govern-obert-i-transparencia
  251 documents, 111 amb text, 15 per OCR, **2 pàgines pendents** · planejament-rpuc 111
  portal: cap secció no declara data d'actualització
- **Vielha e Mijaran** (25243) · https://seu-e.cat/ca/web/vielhaemijaran/govern-obert-i-transparencia
  233 documents, 71 amb text, 36 per OCR, **84 pàgines pendents** · planejament-rpuc 71
  portal: cap secció no declara data d'actualització
- **Vila-rodona** (43170) · https://seu-e.cat/ca/web/vila-rodona/govern-obert-i-transparencia
  1950 documents, 1651 amb text, 47 per OCR · pagina-sede 598, actes-de-ple 148, calendaris-padrons 128, pressupost 120, ordenances-reguladores 62
  portal: la data més recent és 2026-12-16, però 3 de 35 seccions amb data són d'abans del 2019
- **Vila-sacra** (17230) · https://seu-e.cat/ca/web/vila-sacra/govern-obert-i-transparencia
  786 documents, 355 amb text, 26 per OCR, **2 pàgines pendents** · actes-de-ple 142, planejament-rpuc 66, pressupost 49, ordenances-reguladores 29, calendaris-padrons 25
  portal: la data més recent és 2026-12-16, però 8 de 43 seccions amb data són d'abans del 2019
- **Vila-sana** (25252) · https://seu-e.cat/ca/web/vila-sana/govern-obert-i-transparencia
  575 documents, 482 amb text, 30 per OCR · pressupost 148, actes-de-ple 101, calendaris-padrons 81, planejament-rpuc 54, ordenances-reguladores 36
  portal: la data més recent és 2026-12-16, però 12 de 43 seccions amb data són d'abans del 2019
- **Vila-seca** (43171) · https://seu-e.cat/ca/web/vilaseca/govern-obert-i-transparencia
  426 documents, 107 amb text, 14 per OCR · planejament-rpuc 107
  portal: cap secció no declara data d'actualització
- **Vilabella** (43165) · https://seu-e.cat/ca/web/vilabella/govern-obert-i-transparencia
  594 documents, 490 amb text, 33 per OCR · planejament-rpuc 55
  portal: la data més recent és 2026-12-14, però 10 de 58 seccions amb data són d'abans del 2019
- **Vilabertran** (17214) · https://seu-e.cat/ca/web/vilabertran/govern-obert-i-transparencia
  322 documents, 162 amb text, 45 per OCR · planejament-rpuc 62
  portal: la data més recent és 2026-12-14, però 3 de 73 seccions amb data són d'abans del 2019
- **Vilablareix** (17215) · https://seu-e.cat/ca/web/vilablareix/govern-obert-i-transparencia
  1915 documents, 727 amb text, 33 per OCR, **13 pàgines pendents** · actes-de-ple 139, ordenances-reguladores 124, pressupost 96, planejament-rpuc 58, convenis-col-laboracio 22
  portal: la data més recent és 2026-12-17, però 0 de 57 seccions amb data són d'abans del 2019
- **Vilada** (08299) · https://seu-e.cat/ca/web/vilada/govern-obert-i-transparencia
  882 documents, 814 amb text, 125 per OCR · pagina-sede 493, pressupost 72, planejament-rpuc 71, calendaris-padrons 55, convenis-col-laboracio 30
  portal: la data més recent és 2026-12-16, però 3 de 49 seccions amb data són d'abans del 2019
- **Viladamat** (17217) · https://seu-e.cat/ca/web/viladamat/govern-obert-i-transparencia
  177 documents, 62 amb text, 16 per OCR · planejament-rpuc 56
  portal: la data més recent és 2026-12-13, però 34 de 63 seccions amb data són d'abans del 2019
- **Viladasens** (17216) · https://seu-e.cat/ca/web/viladasens/govern-obert-i-transparencia
  349 documents, 254 amb text, 12 per OCR · actes-de-ple 124, planejament-rpuc 53, pressupost 27, calendaris-padrons 23, ordenances-reguladores 13
  portal: cap secció no declara data d'actualització
- **Viladecans** (08301) · https://seu-e.cat/ca/web/viladecans/govern-obert-i-transparencia
  359 documents, 124 amb text, 37 per OCR, **1 pàgines pendents** · planejament-rpuc 124
  portal: cap secció no declara data d'actualització
- **Viladecavalls** (08300) · https://seu-e.cat/ca/web/viladecavalls/govern-obert-i-transparencia
  295 documents, 144 amb text, 44 per OCR, **7 pàgines pendents** · planejament-rpuc 144
  portal: cap secció no declara data d'actualització
- **Vilademuls** (17218) · https://seu-e.cat/ca/web/vilademuls/govern-obert-i-transparencia
  310 documents, 68 amb text, 10 per OCR · planejament-rpuc 66
  portal: la data més recent és 2026-12-14, però 2 de 35 seccions amb data són d'abans del 2019
- **Viladrau** (17220) · https://seu-e.cat/ca/web/viladrau/govern-obert-i-transparencia
  1756 documents, 1081 amb text, 22 per OCR, **439 pàgines pendents** · pagina-web 207, actes-de-ple 146, pressupost 80, planejament-rpuc 76, ordenances-reguladores 75
  portal: la data més recent és 2026-12-19, però 8 de 49 seccions amb data són d'abans del 2019
- **Vilafant** (17221) · https://seu-e.cat/ca/web/vilafant/govern-obert-i-transparencia
  246 documents, 64 amb text, 22 per OCR · planejament-rpuc 64
  portal: cap secció no declara data d'actualització
- **Vilafranca del Penedès** (08305) · https://seu-e.cat/ca/web/vilafrancadelpenedes/govern-obert-i-transparencia
  330 documents, 155 amb text, 62 per OCR, **1 pàgines pendents** · planejament-rpuc 155
  portal: cap secció no declara data d'actualització
- **Vilagrassa** (25244) · https://seu-e.cat/ca/web/vilagrassa/govern-obert-i-transparencia
  149 documents, 82 amb text, 16 per OCR, **2 pàgines pendents** · planejament-rpuc 61
  portal: la data més recent és 2026-12-13, però 6 de 52 seccions amb data són d'abans del 2019
- **Vilajuïga** (17223) · https://seu-e.cat/ca/web/vilajuiga/govern-obert-i-transparencia
  1421 documents, 692 amb text, 83 per OCR, **3 pàgines pendents** · pagina-web 166, pressupost 85, actes-de-ple 81, planejament-rpuc 56, ordenances-reguladores 47
  portal: la data més recent és 2026-12-18, però 8 de 53 seccions amb data són d'abans del 2019
- **Vilalba dels Arcs** (43175) · https://seu-e.cat/ca/web/vilalbadelsarcs/govern-obert-i-transparencia
  1069 documents, 934 amb text, 69 per OCR, **5 pàgines pendents** · actes-de-ple 173, pressupost 166, ordenances-reguladores 73, pagina-sede 72, calendaris-padrons 60
  portal: la data més recent és 2026-12-16, però 8 de 76 seccions amb data són d'abans del 2019
- **Vilalba Sasserra** (08306) · https://seu-e.cat/ca/web/vilalbasasserra/govern-obert-i-transparencia
  935 documents, 848 amb text, 162 per OCR, **6 pàgines pendents** · pressupost 258, actes-de-ple 142, ordenances-reguladores 125, planejament-rpuc 124, calendaris-padrons 67
  portal: la data més recent és 2026-12-13, però 0 de 103 seccions amb data són d'abans del 2019
- **Vilaller** (25245) · https://seu-e.cat/ca/web/vilaller/govern-obert-i-transparencia
  491 documents, 432 amb text, 28 per OCR, **2 pàgines pendents** · calendaris-padrons 139, pressupost 97, actes-de-ple 79, planejament-rpuc 51, ordenances-reguladores 43
  portal: la data més recent és 2026-12-16, però 1 de 33 seccions amb data són d'abans del 2019
- **Vilallonga de Ter** (17224) · https://seu-e.cat/ca/web/vilallongadeter/govern-obert-i-transparencia
  225 documents, 69 amb text, 15 per OCR · planejament-rpuc 53
  portal: la data més recent és 2026-12-13, però 3 de 68 seccions amb data són d'abans del 2019
- **Vilallonga del Camp** (43166) · https://seu-e.cat/ca/web/vilallongadelcamp/govern-obert-i-transparencia
  2193 documents, 1953 amb text, 104 per OCR, **1 pàgines pendents** · pagina-sede 568, pressupost 163, calendaris-padrons 112, actes-de-ple 110, convocatories-personal 98
  portal: la data més recent és 2026-12-19, però 0 de 60 seccions amb data són d'abans del 2019
- **Vilamacolum** (17225) · https://seu-e.cat/ca/web/vilamacolum/govern-obert-i-transparencia
  379 documents, 197 amb text, 22 per OCR · planejament-rpuc 58, calendaris-padrons 55, pressupost 51, ordenances-reguladores 15, actes-de-ple 6
  portal: la data més recent és 2026-12-16, però 2 de 32 seccions amb data són d'abans del 2019
- **Vilamalla** (17226) · https://seu-e.cat/ca/web/vilamalla/govern-obert-i-transparencia
  1612 documents, 769 amb text, 57 per OCR, **2 pàgines pendents** · actes-de-ple 116, pressupost 111, ordenances-reguladores 103, planejament-rpuc 69, convocatories-personal 46
  portal: la data més recent és 2026-12-16, però 33 de 79 seccions amb data són d'abans del 2019
- **Vilamaniscle** (17227) · https://seu-e.cat/ca/web/vilamaniscle/govern-obert-i-transparencia
  639 documents, 223 amb text, 14 per OCR · planejament-rpuc 57, actes-de-ple 56, calendaris-padrons 15, ordenances-reguladores 5, convenis-col-laboracio 3
  portal: la data més recent és 2026-12-18, però 1 de 33 seccions amb data són d'abans del 2019
- **Vilamòs** (25247) · https://seu-e.cat/ca/web/vilamos/govern-obert-i-transparencia
  483 documents, 293 amb text, 12 per OCR · pressupost 126, actes-de-ple 85, planejament-rpuc 50, calendaris-padrons 15, ordenances-reguladores 11
  portal: la data més recent és 2026-12-13, però 3 de 34 seccions amb data són d'abans del 2019
- **Vilanant** (17228) · https://seu-e.cat/ca/web/vilanant/govern-obert-i-transparencia
  219 documents, 69 amb text, 8 per OCR · planejament-rpuc 56
  portal: la data més recent és 2026-12-13, però 2 de 37 seccions amb data són d'abans del 2019
- **Vilanova d'Escornalbou** (43167) · https://seu-e.cat/ca/web/vilanovadescornalbou/govern-obert-i-transparencia
  203 documents, 104 amb text, 16 per OCR, **1 pàgines pendents** · planejament-rpuc 53
  portal: la data més recent és 2026-12-13, però 10 de 64 seccions amb data són d'abans del 2019
- **Vilanova de Bellpuig** (25248) · https://seu-e.cat/ca/web/vilanovadebellpuig/govern-obert-i-transparencia
  159 documents, 70 amb text, 16 per OCR · planejament-rpuc 62
  portal: la data més recent és 2026-12-15, però 4 de 39 seccions amb data són d'abans del 2019
- **Vilanova de l'Aguda** (25249) · https://seu-e.cat/ca/web/vilanovadelaguda/govern-obert-i-transparencia
  260 documents, 188 amb text, 58 per OCR · actes-de-ple 87, planejament-rpuc 57, pressupost 18, calendaris-padrons 15, ordenances-reguladores 8
  portal: la data més recent és 2026-12-13, però 7 de 37 seccions amb data són d'abans del 2019
- **Vilanova de la Barca** (25254) · https://seu-e.cat/ca/web/vilanovadelabarca/govern-obert-i-transparencia
  889 documents, 750 amb text, 33 per OCR · pressupost 192, actes-de-ple 175, calendaris-padrons 122, ordenances-reguladores 98, planejament-rpuc 62
  portal: la data més recent és 2026-12-16, però 8 de 39 seccions amb data són d'abans del 2019
- **Vilanova de Meià** (25250) · https://seu-e.cat/ca/web/vilanovademeia/govern-obert-i-transparencia
  95 documents, 72 amb text, 5 per OCR · planejament-rpuc 56
  portal: la data més recent és 2026-12-13, però 9 de 43 seccions amb data són d'abans del 2019
- **Vilanova de Prades** (43168) · https://seu-e.cat/ca/web/vilanovadeprades/govern-obert-i-transparencia
  525 documents, 362 amb text, 33 per OCR, **47 pàgines pendents** · actes-de-ple 132, planejament-rpuc 50, pressupost 11, calendaris-padrons 6, ordenances-reguladores 6
  portal: la data més recent és 2026-12-17, però 9 de 48 seccions amb data són d'abans del 2019
- **Vilanova de Sau** (08303) · https://seu-e.cat/ca/web/vilanovadesau/govern-obert-i-transparencia
  1498 documents, 1308 amb text, 195 per OCR, **1 pàgines pendents** · pagina-web 256, actes-de-ple 166, pressupost 155, planejament-rpuc 73, ordenances-reguladores 55
  portal: la data més recent és 2026-12-18, però 0 de 77 seccions amb data són d'abans del 2019
- **Vilanova de Segrià** (25251) · https://seu-e.cat/ca/web/vilanovadesegria/govern-obert-i-transparencia
  920 documents, 742 amb text, 55 per OCR, **1 pàgines pendents** · pressupost 228, calendaris-padrons 178, actes-de-ple 125, ordenances-reguladores 84, planejament-rpuc 68
  portal: la data més recent és 2026-12-16, però 7 de 43 seccions amb data són d'abans del 2019
- **Vilanova del Camí** (08302) · https://seu-e.cat/ca/web/vilanovadelcami/govern-obert-i-transparencia
  580 documents, 133 amb text, 22 per OCR, **1 pàgines pendents** · planejament-rpuc 106
  portal: la data més recent és 2026-12-15, però 9 de 97 seccions amb data són d'abans del 2019
- **Vilanova del Vallès** (08902) · https://seu-e.cat/ca/web/vilanovadelvalles/govern-obert-i-transparencia
  2437 documents, 2013 amb text, 225 per OCR · ordenances-reguladores 271, actes-de-ple 180, pressupost 170, convocatories-personal 142, planejament-rpuc 134
  portal: la data més recent és 2026-12-19, però 7 de 58 seccions amb data són d'abans del 2019
- **Vilanova i la Geltrú** (08307) · https://seu-e.cat/ca/web/vilanovailageltru/govern-obert-i-transparencia
  341 documents, 130 amb text, 38 per OCR, **16 pàgines pendents** · planejament-rpuc 130
  portal: cap secció no declara data d'actualització
- **Vilaplana** (43169) · https://seu-e.cat/ca/web/vilaplana/govern-obert-i-transparencia
  176 documents, 93 amb text, 40 per OCR · planejament-rpuc 52
  portal: la data més recent és 2026-12-13, però 3 de 47 seccions amb data són d'abans del 2019
- **Vilassar de Dalt** (08214) · https://seu-e.cat/ca/web/vilassardedalt/govern-obert-i-transparencia
  247 documents, 140 amb text, 43 per OCR · planejament-rpuc 140
  portal: cap secció no declara data d'actualització
- **Vilassar de Mar** (08219) · https://seu-e.cat/ca/web/vilassardemar/govern-obert-i-transparencia
  292 documents, 131 amb text, 39 per OCR, **2 pàgines pendents** · planejament-rpuc 131
  portal: cap secció no declara data d'actualització
- **Vilaür** (17222) · https://seu-e.cat/ca/web/vilaur/govern-obert-i-transparencia
  951 documents, 521 amb text, 38 per OCR · actes-de-ple 151, planejament-rpuc 59, pressupost 46, calendaris-padrons 18, ordenances-reguladores 15
  portal: la data més recent és 2026-12-18, però 1 de 31 seccions amb data són d'abans del 2019
- **Vilaverd** (43172) · https://seu-e.cat/ca/web/vilaverd/govern-obert-i-transparencia
  222 documents, 67 amb text, 27 per OCR, **3 pàgines pendents** · planejament-rpuc 62
  portal: la data més recent és 2026-12-13, però 0 de 51 seccions amb data són d'abans del 2019
- **Vilella Alta** (43173) · https://seu-e.cat/ca/web/lavilellaalta/govern-obert-i-transparencia
  574 documents, 428 amb text, 13 per OCR · pressupost 58, actes-de-ple 52, planejament-rpuc 45, convocatories-personal 22, resultats-personal 19
  portal: la data més recent és 2026-12-18, però 7 de 38 seccions amb data són d'abans del 2019
- **Vilella Baixa** (43174) · https://seu-e.cat/ca/web/lavilellabaixa/govern-obert-i-transparencia
  622 documents, 377 amb text, 12 per OCR · pressupost 78, calendaris-padrons 48, planejament-rpuc 46, actes-de-ple 38, convocatories-personal 16
  portal: la data més recent és 2026-12-18, però 4 de 44 seccions amb data són d'abans del 2019
- **Vilobí d'Onyar** (17233) · https://seu-e.cat/ca/web/vilobidonyar/govern-obert-i-transparencia
  2912 documents, 1351 amb text, 204 per OCR, **26 pàgines pendents** · actes-de-ple 140, ordenances-reguladores 80, planejament-rpuc 60, convocatories-personal 53, resultats-personal 48
  portal: la data més recent és 2026-12-17, però 13 de 79 seccions amb data són d'abans del 2019
- **Vilobí del Penedès** (08304) · https://seu-e.cat/ca/web/vilobidelpenedes/govern-obert-i-transparencia
  654 documents, 565 amb text, 35 per OCR · planejament-rpuc 129
  portal: la data més recent és 2026-12-15, però 2 de 86 seccions amb data són d'abans del 2019
- **Vilopriu** (17232) · https://seu-e.cat/ca/web/vilopriu/govern-obert-i-transparencia
  674 documents, 294 amb text, 14 per OCR · actes-de-ple 107, planejament-rpuc 57, convenis-col-laboracio 4, ordenances-reguladores 4
  portal: la data més recent és 2026-12-18, però 1 de 33 seccions amb data són d'abans del 2019
- **Vilosell** (25253) · https://seu-e.cat/ca/web/elvilosell/govern-obert-i-transparencia
  671 documents, 633 amb text, 12 per OCR · calendaris-padrons 200, pressupost 164, actes-de-ple 142, planejament-rpuc 60, ordenances-reguladores 44
  portal: la data més recent és 2026-12-16, però 10 de 41 seccions amb data són d'abans del 2019
- **Vimbodí i Poblet** (43176) · https://seu-e.cat/ca/web/vimbodiipoblet/govern-obert-i-transparencia
  173 documents, 66 amb text, 11 per OCR, **4 pàgines pendents** · planejament-rpuc 55
  portal: la data més recent és 2026-12-13, però 4 de 40 seccions amb data són d'abans del 2019
- **Vinaixa** (25255) · https://seu-e.cat/ca/web/vinaixa/govern-obert-i-transparencia
  687 documents, 644 amb text, 14 per OCR · actes-de-ple 170, pressupost 156, calendaris-padrons 132, ordenances-reguladores 60, planejament-rpuc 58
  portal: la data més recent és 2026-12-16, però 10 de 42 seccions amb data són d'abans del 2019
- **Vinebre** (43177) · https://seu-e.cat/ca/web/vinebre/govern-obert-i-transparencia
  412 documents, 347 amb text, 23 per OCR · planejament-rpuc 52
  portal: la data més recent és 2026-12-13, però 23 de 77 seccions amb data són d'abans del 2019
- **Vinyols i els Arcs** (43178) · https://seu-e.cat/ca/web/vinyolsielsarcs/govern-obert-i-transparencia
  4285 documents, 4041 amb text, 107 per OCR, **486 pàgines pendents** · ordenances-reguladores 228, pressupost 204, actes-de-ple 185, convocatories-personal 102, calendaris-padrons 58
  portal: la data més recent és 2026-12-16, però 12 de 55 seccions amb data són d'abans del 2019
- **Viver i Serrateix** (08308) · https://seu-e.cat/ca/web/viveriserrateix/govern-obert-i-transparencia
  536 documents, 394 amb text, 83 per OCR · planejament-rpuc 68, calendaris-padrons 55, pressupost 51, convenis-col-laboracio 22, convocatories-personal 19
  portal: la data més recent és 2026-12-18, però 1 de 88 seccions amb data són d'abans del 2019
- **Xerta** (43052) · https://seu-e.cat/ca/web/xerta/govern-obert-i-transparencia
  532 documents, 402 amb text, 39 per OCR, **4 pàgines pendents** · planejament-rpuc 55
  portal: la data més recent és 2026-12-15, però 3 de 110 seccions amb data són d'abans del 2019

