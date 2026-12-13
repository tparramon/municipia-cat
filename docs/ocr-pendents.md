# OCR pendent

Generat per `npm run informa:ocr` (municipia-cat-ops). No s'edita a mà.

**669 documents** de **66 municipis** tenen fulls sense
llegir: **113107 pàgines** en total. La resta del corpus ja té text.

Només compten els documents on falta mitja part del text o tres fulls: una
pàgina solta sense llegir sol ser la coberta o un full en blanc.

## Com repescar-los

```bash
npm run repara:ocr                  # en sec, sobre tot el corpus
npm run repara:ocr -- --aplica      # ho desa
npm run repara:ocr -- --nomes <slug> --aplica
```

Cada municipi té la carpeta `dades/<tipus>/<slug>/` amb `_index.json`.
Els documents pendents hi surten amb `estat: "sense-text"` (no se n'ha
pogut llegir res) o amb `pagines_text` més petit que `pagines`. L'URL del
PDF és a `pdf` o `url`: es pot tornar a baixar i passar per Tesseract amb
`psm 3` a 300 dpi.

## Municipis

| Municipi | INE | Docs pendents | Pàgines | Ja amb OCR |
|---|---|---|---|---|
| Balenyà | 08017 | 18 | 3107 | 17 |
| Fígols | 08080 | 18 | 3097 | 17 |
| Sobremunt | 08271 | 17 | 3093 | 14 |
| Alpens | 08004 | 17 | 3092 | 67 |
| Marganell | 08242 | 17 | 3092 | 38 |
| Gisclareny | 08093 | 17 | 3091 | 12 |
| Sagàs | 08188 | 17 | 3091 | 15 |
| Centelles | 08067 | 17 | 3087 | 70 |
| Argençola | 08008 | 16 | 3085 | 2 |
| Bellprat | 08021 | 16 | 3085 | 0 |
| Castellar del Riu | 08050 | 16 | 3085 | 23 |
| Copons | 08071 | 16 | 3085 | 45 |
| Espunyola | 08078 | 16 | 3085 | 16 |
| Gaià | 08090 | 16 | 3085 | 25 |
| Gallifa | 08087 | 16 | 3085 | 5 |
| Malla | 08111 | 16 | 3085 | 0 |
| Montclar | 08130 | 16 | 3085 | 15 |
| Montmaneu | 08133 | 16 | 3085 | 2 |
| Mura | 08139 | 16 | 3085 | 24 |
| Orpí | 08152 | 16 | 3085 | 1 |
| Pujalt | 08176 | 16 | 3085 | 38 |
| Sant Jaume de Frontanyà | 08216 | 16 | 3085 | 10 |
| Santa Maria de Miralles | 08257 | 16 | 3085 | 1 |
| Tavertet | 08280 | 16 | 3085 | 31 |
| Vallcebre | 08293 | 16 | 3085 | 21 |
| Veciana | 08297 | 16 | 3083 | 36 |
| Quar | 08177 | 16 | 3081 | 14 |
| Orís | 08150 | 16 | 3064 | 21 |
| Capolat | 08045 | 16 | 3024 | 37 |
| Granera | 08095 | 19 | 3019 | 11 |
| Lluçà | 08109 | 16 | 2993 | 44 |
| Tavèrnoles | 08275 | 15 | 2989 | 20 |
| Sora | 08272 | 16 | 2973 | 28 |
| Sant Agustí de Lluçanès | 08195 | 15 | 2932 | 61 |
| Tagamanent | 08276 | 16 | 2838 | 3 |
| Talamanca | 08277 | 15 | 2823 | 19 |
| Rubió | 08185 | 15 | 2816 | 26 |
| Vilanova de Prades | 43168 | 1 | 45 | 3 |
| Cistella | 17051 | 3 | 36 | 1 |
| Guixers | 25111 | 3 | 25 | 22 |
| Massoteres | 25132 | 5 | 24 | 10 |
| Alcanó | 25010 | 1 | 22 | 3 |
| Caseres | 43041 | 2 | 11 | 17 |
| Torms | 25224 | 1 | 11 | 11 |
| Peramola | 25165 | 2 | 9 | 20 |
| Senterada | 25202 | 8 | 8 | 24 |
| Morera de Montsant | 43096 | 1 | 7 | 8 |
| Savallà del Comtat | 43143 | 7 | 7 | 1 |
| Bassella | 25044 | 1 | 6 | 19 |
| Cabanabona | 25060 | 1 | 6 | 57 |
| Conesa | 43046 | 6 | 6 | 10 |
| Pontils | 43141 | 6 | 6 | 7 |
| Senan | 43146 | 4 | 6 | 4 |
| Vidrà | 17212 | 1 | 6 | 10 |
| Foradada | 25094 | 1 | 5 | 79 |
| Nalec | 25145 | 1 | 5 | 6 |
| Cava | 25071 | 1 | 4 | 13 |
| Mont-ral | 43091 | 1 | 4 | 19 |
| Torre de Fontaubella | 43151 | 1 | 4 | 4 |
| Guimerà | 25109 | 3 | 3 | 10 |
| Ivorra | 25114 | 1 | 3 | 50 |
| Sarroca de Bellera | 25201 | 1 | 3 | 49 |
| Renau | 43122 | 2 | 2 | 2 |
| Febró | 43057 | 1 | 1 | 0 |
| Pera | 17130 | 1 | 1 | 16 |
| Urús | 17206 | 1 | 1 | 7 |

## Detall

### Balenyà (08017)

18 documents pendents · 3107 pàgines · 17 ja llegits amb OCR de 727 documents.

- `calendaris-padrons/CF-2026-5a1dfe` — Calendari i padrons fiscals per a l'any 2026 · 4/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-cf23cc` — Calendari i padrons fiscals per a l'any 2025 · 4/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-bb9568` — Calendari i padrons fiscals per a l'any 2024 · 4/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-616eb7` — Calendari i padrons fiscals per a l'any 2023 · 4/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-3df3e7` — Calendari i padrons fiscals per a l'any 2022 · 4/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-73174a` — Calendari i padrons fiscals per a l'any 2021 · 4/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2020-4ede15` — Calendari i padrons fiscals per a l'any 2020 · 4/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2019-2e5cef` — Calendari i padrons fiscals per a l'any 2019 · 4/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2018-dff4bb` — Calendari i padrons fiscals per a l'any 2018 · 4/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2017-774d2c` — Calendari i padrons fiscals per a l'any 2017 · 4/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2016-587b04` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2015-60305d` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- … i 6 més a `dades/ocr-pendents.json`

### Fígols (08080)

18 documents pendents · 3097 pàgines · 17 ja llegits amb OCR de 193 documents.

- `calendaris-padrons/CF-2026-c7ea75` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2024-9ab418` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2023-1bc464` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2022-f2eb7a` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2021-68476f` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-d3f557` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2020-32b784` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2020-cda8f2` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2018-4d8311` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2017-f18ad0` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2015-f3e46d` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2014-75e68d` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- … i 6 més a `dades/ocr-pendents.json`

### Sobremunt (08271)

17 documents pendents · 3093 pàgines · 14 ja llegits amb OCR de 254 documents.

- `calendaris-padrons/CF-2025-cadbb8` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2024-2b724a` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-ace2e0` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-878b43` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-ee0ca1` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-b47150` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2020-937144` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2018-24a4f4` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2018-dfe8eb` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2016-795ae8` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2016-67eacc` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2014-0bef8f` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- … i 5 més a `dades/ocr-pendents.json`

### Alpens (08004)

17 documents pendents · 3092 pàgines · 67 ja llegits amb OCR de 251 documents.

- `calendaris-padrons/CF-2026-4dcd21` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-f65e50` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-266e7e` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-629369` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-d0261f` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-f75992` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-3e9422` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-53ff39` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-e79f97` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-aab0c4` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-c71c99` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-0870ca` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 5 més a `dades/ocr-pendents.json`

### Marganell (08242)

17 documents pendents · 3092 pàgines · 38 ja llegits amb OCR de 277 documents.

- `calendaris-padrons/CF-2026-d69283` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-2a2b40` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-54a6db` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-5a638b` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-2c1bd8` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-371c08` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-c95338` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-86746e` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-6afea9` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-c1e84d` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-f9b0ec` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-1aec4f` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 5 més a `dades/ocr-pendents.json`

### Gisclareny (08093)

17 documents pendents · 3091 pàgines · 12 ja llegits amb OCR de 198 documents.

- `calendaris-padrons/CF-2025-d081a4` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2024-5cf7d0` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2023-154e92` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-106965` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2021-faf242` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-8b0c26` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2020-b3ccb9` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2018-2e2718` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2018-293465` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2016-1c5831` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2015-6d9ec1` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2014-c91c3b` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- … i 5 més a `dades/ocr-pendents.json`

### Sagàs (08188)

17 documents pendents · 3091 pàgines · 15 ja llegits amb OCR de 108 documents.

- `calendaris-padrons/CF-2026-5f6918` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-d9a934` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-f716cc` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-e15980` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-b33e79` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-d67410` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2020-2e4d25` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2019-ab2960` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2018-fc8210` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2017-465b86` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2016-7a1d0b` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2015-54345e` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- … i 5 més a `dades/ocr-pendents.json`

### Centelles (08067)

17 documents pendents · 3087 pàgines · 70 ja llegits amb OCR de 565 documents.

- `calendaris-padrons/CF-2026-e9cafa` — Calendari i padrons fiscals per a l'any 2026 · 4/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-bfe788` — Calendari i padrons fiscals per a l'any 2025 · 4/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-03f0c5` — Calendari i padrons fiscals per a l'any 2024 · 4/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-505f83` — Calendari i padrons fiscals per a l'any 2023 · 4/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-756c30` — Calendari i padrons fiscals per a l'any 2022 · 4/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-f5fe87` — Calendari i padrons fiscals per a l'any 2021 · 4/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2020-1012b1` — Calendari i padrons fiscals per a l'any 2020 · 4/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2019-1b1c4b` — Calendari i padrons fiscals per a l'any 2019 · 4/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2018-421d81` — Calendari i padrons fiscals per a l'any 2018 · 4/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2017-ec8830` — Calendari i padrons fiscals per a l'any 2017 · 4/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2016-6881bd` — Calendari i padrons fiscals per a l'any 2016 · 4/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2015-9fafa0` — Calendari i padrons fiscals per a l'any 2015 · 4/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- … i 5 més a `dades/ocr-pendents.json`

### Argençola (08008)

16 documents pendents · 3085 pàgines · 2 ja llegits amb OCR de 123 documents.

- `calendaris-padrons/CF-2026-3f63ce` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-cc0cee` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-4470d9` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-677e4c` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-92e537` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-7615b1` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-cd3cac` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-8107c3` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-de3965` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-46b26a` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-4f8c6d` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-a7d5c7` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 4 més a `dades/ocr-pendents.json`

### Bellprat (08021)

16 documents pendents · 3085 pàgines · 0 ja llegits amb OCR de 64 documents.

- `calendaris-padrons/CF-2025-df4d2b` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2024-33f69d` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2023-d64e7c` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-389dc1` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2021-526ad6` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-1bb032` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2020-a8a4a2` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2018-6d00c4` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2018-c40452` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2016-b4a51d` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2016-6e3a4d` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2015-f2a9e8` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- … i 4 més a `dades/ocr-pendents.json`

### Castellar del Riu (08050)

16 documents pendents · 3085 pàgines · 23 ja llegits amb OCR de 162 documents.

- `calendaris-padrons/CF-2026-c5c48b` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-d7090e` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-25f7ec` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2022-3417ec` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2021-9a562c` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-4f7cc8` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-7f5a77` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-eb905a` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-5b571b` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-7a9b03` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-0f9b67` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2014-346152` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 4 més a `dades/ocr-pendents.json`

### Copons (08071)

16 documents pendents · 3085 pàgines · 45 ja llegits amb OCR de 315 documents.

- `calendaris-padrons/CF-2026-6473a7` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-a978a6` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-5878dc` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-e1e9c9` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-ac7369` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-c908d1` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-897d50` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-90827f` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-e81873` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-7de1de` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-609fa0` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-3cbd75` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 4 més a `dades/ocr-pendents.json`

### Espunyola (08078)

16 documents pendents · 3085 pàgines · 16 ja llegits amb OCR de 190 documents.

- `calendaris-padrons/CF-2026-7bbef0` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-d10a0b` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-45d3de` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-3fa543` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-1a333d` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-7dac57` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-55cc94` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-63960c` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-a3b215` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-43d514` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-695494` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-b57233` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 4 més a `dades/ocr-pendents.json`

### Gaià (08090)

16 documents pendents · 3085 pàgines · 25 ja llegits amb OCR de 312 documents.

- `calendaris-padrons/CF-2026-3a6b92` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-f188b5` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-d78c10` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-2ef977` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-5e5210` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-d8e448` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-c332a4` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-1e37ed` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-a26288` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-725f30` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-7b1ee4` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-8fbf2b` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 4 més a `dades/ocr-pendents.json`

### Gallifa (08087)

16 documents pendents · 3085 pàgines · 5 ja llegits amb OCR de 195 documents.

- `calendaris-padrons/CF-2026-42839a` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2024-11b45e` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-39f885` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2022-2caae9` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2021-e36273` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-b635c9` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-df94b6` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-3ee06a` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-cfcdb5` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-81c3b7` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-ee8475` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2014-82b169` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 4 més a `dades/ocr-pendents.json`

### Malla (08111)

16 documents pendents · 3085 pàgines · 0 ja llegits amb OCR de 222 documents.

- `calendaris-padrons/CF-2026-5fcca4` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-ace4aa` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-c564ea` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-97833b` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-5f86f0` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-40d699` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-87a48b` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-530db4` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-96daba` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-9bcad0` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-0c9e5d` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-16910d` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 4 més a `dades/ocr-pendents.json`

### Montclar (08130)

16 documents pendents · 3085 pàgines · 15 ja llegits amb OCR de 198 documents.

- `calendaris-padrons/CF-2026-0ee6f4` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-d0acad` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-e0c120` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-4167a2` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-19e0a5` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-9485a8` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2020-6edda5` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2019-1fdda7` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2018-3b60f5` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2017-3c6fcb` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2016-d8e8e5` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2015-01a4b3` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- … i 4 més a `dades/ocr-pendents.json`

### Montmaneu (08133)

16 documents pendents · 3085 pàgines · 2 ja llegits amb OCR de 256 documents.

- `calendaris-padrons/CF-2026-697ca4` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-764128` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-872b7e` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-e192dd` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-5cf448` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-00f0c2` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-88871c` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-4954a3` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-874065` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-e587a4` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-6f6575` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-ee4c0e` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 4 més a `dades/ocr-pendents.json`

### Mura (08139)

16 documents pendents · 3085 pàgines · 24 ja llegits amb OCR de 287 documents.

- `calendaris-padrons/CF-2025-9a8f02` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-d45982` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-b7a73d` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2024-96c5ac` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2023-7c336d` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-6b674e` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-141e1c` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-8cf054` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-508fa7` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-8a3968` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-85fee9` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-1374c3` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 4 més a `dades/ocr-pendents.json`

### Orpí (08152)

16 documents pendents · 3085 pàgines · 1 ja llegits amb OCR de 138 documents.

- `calendaris-padrons/CF-2026-5f2737` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-a6495b` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-f2fdb2` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-11bdae` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-dabef0` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-1ac6ef` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-45a3ce` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-93830b` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-62bca6` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-490557` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-9c770a` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-147022` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 4 més a `dades/ocr-pendents.json`

### Pujalt (08176)

16 documents pendents · 3085 pàgines · 38 ja llegits amb OCR de 207 documents.

- `calendaris-padrons/CF-2026-5e6f0e` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-2c74a0` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-6faa35` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-f1ae0a` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-2b812e` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-fb510a` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-3f1feb` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-186513` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-22624d` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-f8f5c3` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-d0ce01` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-be4945` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 4 més a `dades/ocr-pendents.json`

### Sant Jaume de Frontanyà (08216)

16 documents pendents · 3085 pàgines · 10 ja llegits amb OCR de 145 documents.

- `calendaris-padrons/CF-2026-d1320b` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-4f57be` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-a08a84` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2022-ec1c10` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2021-cf154e` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-5d0fcf` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-2fb356` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-4cdd59` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-2e413c` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-beb22b` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-b234d8` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2014-29610a` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 4 més a `dades/ocr-pendents.json`

### Santa Maria de Miralles (08257)

16 documents pendents · 3085 pàgines · 1 ja llegits amb OCR de 239 documents.

- `calendaris-padrons/CF-2026-d51d2d` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-445c91` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-d0e76f` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-266e0c` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-48bcf0` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-0eabda` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-e0d161` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-697149` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-cd99c7` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-fb94f9` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-617023` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-fc53d8` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 4 més a `dades/ocr-pendents.json`

### Tavertet (08280)

16 documents pendents · 3085 pàgines · 31 ja llegits amb OCR de 205 documents.

- `calendaris-padrons/CF-2026-ccd5a9` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-d4412e` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-3a18ec` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-c12efb` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-d53af5` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-ec4af2` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2020-28ee57` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2019-b5b5e2` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2018-a85a53` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2017-1c9cff` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2016-5dc672` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2015-f82d43` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- … i 4 més a `dades/ocr-pendents.json`

### Vallcebre (08293)

16 documents pendents · 3085 pàgines · 21 ja llegits amb OCR de 237 documents.

- `calendaris-padrons/CF-2025-fd183a` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2024-a4f80c` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2023-3f2c0b` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2022-c33797` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2021-f90a13` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-c3583d` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-6b8388` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-213f0c` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-17947c` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-9ca185` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-e7e85f` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-3d3d36` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 4 més a `dades/ocr-pendents.json`

### Veciana (08297)

16 documents pendents · 3083 pàgines · 36 ja llegits amb OCR de 186 documents.

- `calendaris-padrons/CF-2026-9fa037` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-e32da1` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-114e41` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-2b42c9` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-c1534f` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-f6ee56` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-de25ec` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-0f0907` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-3e4612` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-d16550` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-a7fe03` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-dbb7ff` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 4 més a `dades/ocr-pendents.json`

### Quar (08177)

16 documents pendents · 3081 pàgines · 14 ja llegits amb OCR de 108 documents.

- `calendaris-padrons/CF-2026-d3af36` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-b0aa50` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-cd5c2e` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-3d78f5` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-18358c` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-dbd555` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-5c5562` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-d4cf2a` — Calendari i padrons fiscals per a l'any 2019 · 4/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-15aa81` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-16c0a5` — Calendari i padrons fiscals per a l'any 2017 · 4/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-c90d9b` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-14a5f8` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 4 més a `dades/ocr-pendents.json`

### Orís (08150)

16 documents pendents · 3064 pàgines · 21 ja llegits amb OCR de 345 documents.

- `calendaris-padrons/CF-2026-bf3458` — Calendari i padrons fiscals per a l'any 2026 · 4/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-275914` — Calendari i padrons fiscals per a l'any 2025 · 4/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-e3c485` — Calendari i padrons fiscals per a l'any 2024 · 3/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-a249f0` — Calendari i padrons fiscals per a l'any 2023 · 4/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-471c2e` — Calendari i padrons fiscals per a l'any 2022 · 4/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-9ad63a` — Calendari i padrons fiscals per a l'any 2021 · 4/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-e54082` — Calendari i padrons fiscals per a l'any 2020 · 3/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-8132e8` — Calendari i padrons fiscals per a l'any 2019 · 4/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-a7f035` — Calendari i padrons fiscals per a l'any 2018 · 3/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-0a5e75` — Calendari i padrons fiscals per a l'any 2017 · 4/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-82968c` — Calendari i padrons fiscals per a l'any 2016 · 3/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-55739a` — Calendari i padrons fiscals per a l'any 2015 · 3/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 4 més a `dades/ocr-pendents.json`

### Capolat (08045)

16 documents pendents · 3024 pàgines · 37 ja llegits amb OCR de 246 documents.

- `calendaris-padrons/CF-2026-d3c733` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-0f0a09` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-1d233c` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-52b358` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-511ffc` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-0fb5a4` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2020-5293ae` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2019-6e80aa` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2018-55e54b` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2017-e823df` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2016-54d490` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2015-fa24bf` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- … i 4 més a `dades/ocr-pendents.json`

### Granera (08095)

19 documents pendents · 3019 pàgines · 11 ja llegits amb OCR de 246 documents.

- `calendaris-padrons/CF-2025-9e874c` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2024-f6b894` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2023-571142` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2022-d42433` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-74a05e` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2020-d2c63b` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2020-73675c` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2018-46f020` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2018-9f4af1` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2016-156b4b` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2015-8500e3` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- `calendaris-padrons/CF-2014-dc9c8b` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&b5fd34867f894f6541a38143df1dd4dbf7c1501d05ec9fa183361500525fc2a2
- … i 7 més a `dades/ocr-pendents.json`

### Lluçà (08109)

16 documents pendents · 2993 pàgines · 44 ja llegits amb OCR de 257 documents.

- `calendaris-padrons/CF-2026-312e24` — Calendari i padrons fiscals per a l'any 2026 · 8/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-e525b9` — Calendari i padrons fiscals per a l'any 2025 · 8/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-6dc78d` — Calendari i padrons fiscals per a l'any 2024 · 8/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-51156b` — Calendari i padrons fiscals per a l'any 2023 · 8/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-778970` — Calendari i padrons fiscals per a l'any 2022 · 8/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-985a9e` — Calendari i padrons fiscals per a l'any 2021 · 8/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-69cb2f` — Calendari i padrons fiscals per a l'any 2020 · 8/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-cabe52` — Calendari i padrons fiscals per a l'any 2019 · 8/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-0633bb` — Calendari i padrons fiscals per a l'any 2018 · 8/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-4c7b98` — Calendari i padrons fiscals per a l'any 2017 · 8/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-1e13d7` — Calendari i padrons fiscals per a l'any 2016 · 8/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-caa80b` — Calendari i padrons fiscals per a l'any 2015 · 7/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 4 més a `dades/ocr-pendents.json`

### Tavèrnoles (08275)

15 documents pendents · 2989 pàgines · 20 ja llegits amb OCR de 342 documents.

- `calendaris-padrons/CF-2026-f563ab` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-1b1804` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-65db04` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-db07ab` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-d6d0e0` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-778adb` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-789add` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-df994b` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-fda500` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-b61618` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-ee226f` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2014-0c65c5` — Calendari i padrons fiscals per a l'any 2014 · 2/91 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2013&12/022013030087.pdf&ca3006f6cf4a0bab663b9dff9837a5d59ee28872ee8a03dc58b385ec892f2221
- … i 3 més a `dades/ocr-pendents.json`

### Sora (08272)

16 documents pendents · 2973 pàgines · 28 ja llegits amb OCR de 477 documents.

- `calendaris-padrons/CF-2026-72d44b` — Calendari i padrons fiscals per a l'any 2026 · 11/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-21999c` — Calendari i padrons fiscals per a l'any 2025 · 11/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-eb7058` — Calendari i padrons fiscals per a l'any 2024 · 10/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-3b67f3` — Calendari i padrons fiscals per a l'any 2023 · 11/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-38fb95` — Calendari i padrons fiscals per a l'any 2022 · 11/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-9ce9d6` — Calendari i padrons fiscals per a l'any 2021 · 10/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-76bde8` — Calendari i padrons fiscals per a l'any 2020 · 11/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-2f71f4` — Calendari i padrons fiscals per a l'any 2019 · 10/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-229d9d` — Calendari i padrons fiscals per a l'any 2018 · 10/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-16ce8a` — Calendari i padrons fiscals per a l'any 2017 · 8/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-21cd32` — Calendari i padrons fiscals per a l'any 2016 · 6/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-222928` — Calendari i padrons fiscals per a l'any 2015 · 6/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 4 més a `dades/ocr-pendents.json`

### Sant Agustí de Lluçanès (08195)

15 documents pendents · 2932 pàgines · 61 ja llegits amb OCR de 244 documents.

- `actes-de-ple/AP-2015-6ebb0c` — Acta del Ple extraordinària del 2 de setembre de 2015 · 1/2 pàg. · https://media.seu-e.cat/acteca/819570005/2015/2bd4b154-88e4-44b4-aa01-5f06041d858f/09_2015.pdf
- `calendaris-padrons/CF-2026-ddab6c` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-a2b9b0` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-b59480` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-0a8c6d` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2022-bf2810` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-39780b` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-e16c3e` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-4e651b` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-d608f4` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-f9a37b` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-ba4c8b` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- … i 3 més a `dades/ocr-pendents.json`

### Tagamanent (08276)

16 documents pendents · 2838 pàgines · 3 ja llegits amb OCR de 325 documents.

- `calendaris-padrons/CF-2026-46ecfd` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2026-45f0ed` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2025-1587d2` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-d104d2` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-029717` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-9e59ff` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-3d018b` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-431c25` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-a7a905` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-438b73` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-539ba3` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2014-90217c` — Calendari i padrons fiscals per a l'any 2014 · 2/91 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2013&12/022013030087.pdf&ca3006f6cf4a0bab663b9dff9837a5d59ee28872ee8a03dc58b385ec892f2221
- … i 4 més a `dades/ocr-pendents.json`

### Talamanca (08277)

15 documents pendents · 2823 pàgines · 19 ja llegits amb OCR de 258 documents.

- `calendaris-padrons/CF-2026-b151b4` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-027b1e` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-9bf015` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2022-98c432` — Calendari i padrons fiscals per a l'any 2022 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3160123
- `calendaris-padrons/CF-2021-cea967` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-3a7b29` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-a8d010` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-1d397b` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-95ba09` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-558568` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-460ac4` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2014-ee7a92` — Calendari i padrons fiscals per a l'any 2014 · 2/91 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2013&12/022013030087.pdf&ca3006f6cf4a0bab663b9dff9837a5d59ee28872ee8a03dc58b385ec892f2221
- … i 3 més a `dades/ocr-pendents.json`

### Rubió (08185)

15 documents pendents · 2816 pàgines · 26 ja llegits amb OCR de 247 documents.

- `calendaris-padrons/CF-2026-6d2019` — Calendari i padrons fiscals per a l'any 2026 · 2/271 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3872372
- `calendaris-padrons/CF-2025-8765cb` — Calendari i padrons fiscals per a l'any 2025 · 2/334 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3710750
- `calendaris-padrons/CF-2024-7c1a05` — Calendari i padrons fiscals per a l'any 2024 · 2/284 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3561744
- `calendaris-padrons/CF-2023-b9f845` — Calendari i padrons fiscals per a l'any 2023 · 2/264 pàg. · https://bop.diba.cat/anunci/descarrega-pdf/3350410
- `calendaris-padrons/CF-2021-4b06b5` — Calendari i padrons fiscals per a l'any 2021 · 2/266 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2020&12/022020019584.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2020-3c99e6` — Calendari i padrons fiscals per a l'any 2020 · 2/262 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2019&12/022019021581.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2019-939432` — Calendari i padrons fiscals per a l'any 2019 · 2/247 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2018&12/022018024161.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2018-a02eb9` — Calendari i padrons fiscals per a l'any 2018 · 2/184 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2017&12/022017024038.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2017-ec5c91` — Calendari i padrons fiscals per a l'any 2017 · 2/234 pàg. · https://bop.diba.cat/scripts/ftpisa.aspx?fnew?bop2016&12/022016021863.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2016-ad542a` — Calendari i padrons fiscals per a l'any 2016 · 2/98 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2015&12/022015026769.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2015-6e0008` — Calendari i padrons fiscals per a l'any 2015 · 2/72 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2014&12/022014032413.pdf&1&2f2429283dc16e2c7b2b04d513fa67d670db58a7a71138d9fabdc618b8024119
- `calendaris-padrons/CF-2014-3e848f` — Calendari i padrons fiscals per a l'any 2014 · 2/91 pàg. · https://bop.diba.cat/scripts/ftpisa.asp?fnew?bop2013&12/022013030087.pdf&ca3006f6cf4a0bab663b9dff9837a5d59ee28872ee8a03dc58b385ec892f2221
- … i 3 més a `dades/ocr-pendents.json`

### Vilanova de Prades (43168)

1 documents pendents · 45 pàgines · 3 ja llegits amb OCR de 208 documents.

- `ordenances-reguladores/OR-2023-c379a7` — Pla de seguretat viària · 353/398 pàg. · https://www.seu-e.cat/documents/1658702/16456167/les+actuacions+contemplades+en+el+Pla+Local+de+Seguretat+Vi%C3%A0ria+de+Vilanova+de+Prades.pdf/6c6238b6-d85c-4cb8-b684-035bcce02e66

### Cistella (17051)

3 documents pendents · 36 pàgines · 1 ja llegits amb OCR de 210 documents.

- `ordenances-reguladores/OR-2009-ad4d45` — Ordenança reguladora de la incorporació de sistemes d'aprofitament de les aigües · 26/38 pàg. · https://dibaaps.diba.cat/vnis/temp/CIDO_bopg_2009_12_20091203_BOPG_20091203_007_044.pdf
- `ordenances-reguladores/OR-2009-2ba054` — Ordenança núm. 19 reguladora per l'ús de la via pública i del domini públic · 26/38 pàg. · https://dibaaps.diba.cat/vnis/temp/CIDO_bopg_2009_12_20091203_BOPG_20091203_007_044.pdf
- `ordenances-reguladores/OR-2009-983a6e` — Ordenança núm. 18 per a la instal·lació i el funcionament d'antenes de telecomunicació · 26/38 pàg. · https://dibaaps.diba.cat/vnis/temp/CIDO_bopg_2009_12_20091203_BOPG_20091203_007_044.pdf

### Guixers (25111)

3 documents pendents · 25 pàgines · 22 ja llegits amb OCR de 258 documents.

- `convenis-col-laboracio/CVL-2023-b70d75` — Conveni de col·laboració entre el Consell Comarcal del Solsonès i els ajuntaments de la comarca en relació amb la prestació dels serveis inclosos en l'àrea de drets socials, igualtat i feminismes. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2023/2023_11_2438/2023_11_2438_0.pdf
- `convenis-col-laboracio/CVL-2022-ac0f50` — Conveni de col·laboració entre el Consell Comarcal del Solsonès i diversos ajuntaments de la comarca amb relació a la regulació d'espais fluvials i serveis d'inspecció i vigilància d'aquests. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_1496/2022_11_1496_0.pdf
- `convenis-col-laboracio/CVL-2022-79aafb` — Conveni de col·laboració entre el Consell Comarcal del Solsonès i els ajuntaments de la comarca del Solsonès per a l'execució de l'Operació 'Camins tradicionals dels Pirineus'. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_1497/2022_11_1497_0.pdf

### Massoteres (25132)

5 documents pendents · 24 pàgines · 10 ja llegits amb OCR de 151 documents.

- `actes-de-ple/AP-2015-6672e1` — Acta del Ple extraordinària del 25 de novembre de 2015 · 2/4 pàg. · https://media.seu-e.cat/acteca/2513270005/2015/d0087a9b-877d-405f-b682-56c27d858c31/Acta%20n%fam.%205%20PE%2025.11.2015.pdf
- `actes-de-ple/AP-2015-5032df` — Acta del Ple ordinària del 12 de novembre de 2015 · 6/12 pàg. · https://media.seu-e.cat/acteca/2513270005/2015/bc96ee88-7f84-4a50-ad1c-60f9fa1184d7/Acta%20n%fam.%204%20PO%2012.11.2015.pdf
- `actes-de-ple/AP-2015-5432f0` — Acta del Ple extraordinària del 1 de setembre de 2015 · 3/6 pàg. · https://media.seu-e.cat/acteca/2513270005/2015/55ed0c5a-95dc-4546-9706-9f374142f8fc/Acta%20n%fam.%203%20PE%201.09.2015.pdf
- `actes-de-ple/AP-2015-db7e43` — Acta del Ple extraordinària del 26 de juny de 2015 · 12/24 pàg. · https://media.seu-e.cat/acteca/2513270005/2015/fdb720dd-3d78-4888-845d-ef71e2ce4b4a/Acta%20n%fam.%202%20cartip%e0s%20PE%2026.06.2015.pdf
- `actes-de-ple/AP-2015-66aa86` — Acta del Ple extraordinària del 10 de juny de 2015 · 1/2 pàg. · https://media.seu-e.cat/acteca/2513270005/2015/1ee7a948-f8ff-4500-a7c5-fb0447fea30d/Acta%20n%fam.%205%20PE%2010.06.2015.pdf

### Alcanó (25010)

1 documents pendents · 22 pàgines · 3 ja llegits amb OCR de 319 documents.

- `ordenances-reguladores/OR-2022-026f53` — Pla de protecció civil · 123/145 pàg. · https://www.alcano.cat/ajuntament/duprocim_alcano_v-publica.pdf

### Caseres (43041)

2 documents pendents · 11 pàgines · 17 ja llegits amb OCR de 305 documents.

- `actes-de-ple/AP-2022-e3aa1c` — Acta del Ple extraordinària del 5 de desembre de 2022 · 159/167 pàg. · https://media.seu-e.cat/acteca/4304190004/2022/6fd4aa23-438c-4ab4-a8d5-7903a04ab644/Acta%207-22.pdf
- `actes-de-ple/AP-2022-1bca09` — Acta del Ple ordinària del 26 de setembre de 2022 · 80/83 pàg. · https://media.seu-e.cat/acteca/4304190004/2022/ff9a236b-619b-48a8-8b0a-263c3ef9d3a5/Acta%205-22.pdf

### Torms (25224)

1 documents pendents · 11 pàgines · 11 ja llegits amb OCR de 181 documents.

- `actes-de-ple/AP-2018-012c42` — Acta del Ple ordinària del 30 de gener de 2018 · 11/22 pàg. · https://media.seu-e.cat/acteca/2522490004/2018/235cd114-6e9b-4c2a-905a-0c754545a3e8/201806261400.pdf

### Peramola (25165)

2 documents pendents · 9 pàgines · 20 ja llegits amb OCR de 262 documents.

- `convenis-col-laboracio/CVL-2024-5bedf2` — Conveni entre l'Ajuntament de Peramola i el Consell Comarcal de l'Alt Urgell per a implementar la col·laboració directa del Consell Comarcal de l'Alt Urgell en l'exercici de competències per a l'execució de mesures del Pacte d'Estat en matèria de violència de gènere i adhesió al Projecte d'actuacions de la comarca en relació amb les transferències rebudes per l'Ajuntament des de l'Administració de l'Estat, any 2023. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2024/2024_11_0743/2024_11_0743_0.pdf
- `convenis-col-laboracio/CVL-2024-e6d584` — Conveni entre l'Ajuntament de Peramola i el Consell Comarcal de l'Alt Urgell per al finançament de l'obra 'Camí d'accés a Peramola'. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2024/2024_11_1028/2024_11_1028_0.pdf

### Senterada (25202)

8 documents pendents · 8 pàgines · 24 ja llegits amb OCR de 204 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--cbd88c` — I-1.0 ORDENACIO DEL SOL · cap text · https://seu-e.cat/documents/1915173/0/I-1.0+ORDENACIO+DEL+SOL/30010a88-1aea-4762-bbbf-98ef0efb4c4a
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--6b0295` — I-2.2 SENTERADA · cap text · https://seu-e.cat/documents/1915173/0/I-2.2+SENTERADA/4cd31523-710e-4982-9fd7-099bf128bc0e
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--6886b2` — I-3.2 PUIGCERVER · cap text · https://seu-e.cat/documents/1915173/0/I-3.2+PUIGCERVER/e531bb54-74dc-45d0-a9e1-c8181084afb3
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--f0c055` — I-3.3 CADOLLA · cap text · https://seu-e.cat/documents/1915173/0/I-3.3+CADOLLA/51e58ce9-a5f8-4a41-8a2c-ea768290747d
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--b85ebb` — I-3.4 LLUSSA · cap text · https://seu-e.cat/documents/1915173/0/I-3.4+LLUSSA/c76544c6-8eee-48bd-9191-eebb52fed59e
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--432be6` — I-3.5 NAENS · cap text · https://seu-e.cat/documents/1915173/0/I-3.5+NAENS/d278625e-a8f8-422d-9a52-5bcdb04d10ed
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--deebf9` — I-3.6 CERVOLES · cap text · https://seu-e.cat/documents/1915173/0/I-3.6+CERVOLES/7ea82b72-d624-4f61-9f1a-43c96ad35283
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--8b1467` — I-3.7 BURGUET · cap text · https://seu-e.cat/documents/1915173/0/I-3.7+BURGUET/38157df2-2d38-446a-bf47-c35e9c6d265a

### Morera de Montsant (43096)

1 documents pendents · 7 pàgines · 8 ja llegits amb OCR de 235 documents.

- `actes-de-ple/AP-2021-b8f957` — Acta del Ple ordinària del 17 de desembre de 2021 · 70/77 pàg. · https://media.seu-e.cat/acteca/4309600000/2021/34d831e4-8feb-4759-a184-fb901a29fb3d/2021-12-17%20Ordinari.pdf

### Savallà del Comtat (43143)

7 documents pendents · 7 pàgines · 1 ja llegits amb OCR de 159 documents.

- `actes-de-ple/AP-2016-d0bd6d` — Acta del Ple ordinària del 22 de abril de 2016 · 1/2 pàg. · https://media.seu-e.cat/acteca/4314390004/2016/5efd55db-cd9f-40b8-b431-6af83680052b/Acta%2022.04.2016.-.pdf
- `actes-de-ple/AP-2014-ab91dc` — Acta del Ple ordinària del 26 de setembre de 2014 · 1/2 pàg. · https://media.seu-e.cat/acteca/4314390004/2014/ee9ae798-480b-472e-ba82-6f5fe8a12ead/Acta%2026.09.2014.pdf
- `actes-de-ple/AP-2013-63922d` — Acta del Ple ordinària del 24 de maig de 2013 · 1/2 pàg. · https://media.seu-e.cat/acteca/4314390004/2013/a27a6a82-43a5-452d-b455-1c3a5e2ac844/Acta%2024.05.2013.pdf
- `actes-de-ple/AP-2013-c5c16b` — Acta del Ple ordinària del 25 de gener de 2013 · 1/2 pàg. · https://media.seu-e.cat/acteca/4314390004/2013/80b83f6d-60fb-4498-9adf-aaa7e7a7c528/Acta%2025.01.2013.pdf
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--17c5c3` — 2022 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2629576/4914516/2022+Organismes+dependents+o+vinculats.pdf/6248e68f-420a-4659-9b99-f032574944fe
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--aa39c2` — 2021 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2629576/4914516/2021+Organismes+dependents+o+vinculats.pdf/57f94362-b312-4247-935c-37e01613544d
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--a95315` — 2020 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2629576/4914516/2020+Organismes+dependents+o+vinculats.pdf/64a0538c-f3c3-41f8-aef3-24194fe30c05

### Bassella (25044)

1 documents pendents · 6 pàgines · 19 ja llegits amb OCR de 262 documents.

- `convenis-col-laboracio/CVL-2024-ccabed` — Conveni entre l'Ajuntament de Bassella i el Consell Comarcal de l'Alt Urgell per a implementar la col·laboració directa del Consell Comarcal de l'Alt Urgell en l'exercici de competències per a l'execució de mesures del Pacte d'Estat en matèria de violència de gènere i adhesió al Projecte d'actuacions de la comarca en relació amb les transferències rebudes per l'Ajuntament des de l'Administració de l'Estat, any 2023. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2024/2024_11_0734/2024_11_0734_0.pdf

### Cabanabona (25060)

1 documents pendents · 6 pàgines · 57 ja llegits amb OCR de 182 documents.

- `convenis-col-laboracio/CVL-2022-dcd479` — Conveni de col·laboració entre el Consell Comarcal de la Noguera i l'Ajuntament de Cabanabona en matèria de serveis socials i altres programes relatius al benestar social per al període 2022-2025. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_2434/2022_11_2434_0.pdf

### Conesa (43046)

6 documents pendents · 6 pàgines · 10 ja llegits amb OCR de 232 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--d14754` — 2022 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2730530/4571921/2022+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/4fa47247-e1af-4f73-9730-0641cc6a60e2
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--54a5c2` — 2021 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2730530/4571921/2021+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/1acf4612-3de6-4b96-bcb9-40e867241115
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--a93923` — 2020 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2730530/4571921/2020+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/828a517d-5805-4e01-b64e-6a2eb628f6f0
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--c74f64` — 2022 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2730530/4571921/2022+Organismes+dependents+o+vinculats.pdf/8f1a637b-22e9-4bc6-9c67-9f9597d5efdd
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--509b48` — 2021 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2730530/4571921/2021+Organismes+dependents+o+vinculats.pdf/10aa83f6-3b11-4bf6-9542-a7752f572a5c
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--edc92b` — 2020 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2730530/4571921/2020+Organismes+dependents+o+vinculats.pdf/eee97cc1-1b6c-4057-be41-307fb54bb9c0

### Pontils (43141)

6 documents pendents · 6 pàgines · 7 ja llegits amb OCR de 212 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--757294` — 2022 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/1277457/9710628/2022+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/b6eb7854-e06d-4fdd-9ab2-09b4a4af0169
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--f2ae06` — 2021 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/1277457/9710628/2021+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/faae9df7-b733-431d-a7cd-9b3b23d0e924
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--77347f` — 2020 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/1277457/9710628/2020+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/a184155d-5760-45fe-a618-1f67e8703fd0
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--0a7aa8` — 2022 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/1277457/9710628/2022+Organismes+dependents+o+vinculats.pdf/af4d0a9d-d66c-42bb-b46d-debd4a1245df
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--27510b` — 2021 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/1277457/9710628/2021+Organismes+dependents+o+vinculats.pdf/31868291-04d9-4a29-a47d-7a86db48dd45
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--7e810a` — 2020 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/1277457/9710628/2020+Organismes+dependents+o+vinculats.pdf/1ef6ec67-a56d-4bf8-8965-f3e75366b224

### Senan (43146)

4 documents pendents · 6 pàgines · 4 ja llegits amb OCR de 134 documents.

- `actes-de-ple/AP-2023-971fae` — Acta del Ple ordinària del 16 de desembre de 2023 · 56/59 pàg. · https://media.seu-e.cat/acteca/4314600000/2023/27771eb4-5d5f-4ecb-9fe8-44783d0868fc/12-2023%20Acta%20Consell%20Obert%2016%20desembre%202023.pdf
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--032628` — 2022 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2339107/3238424/2022+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/a506197d-9fea-4542-82fc-cbecfaf37e93
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--873810` — 2021 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2339107/3238424/2021+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/722bd060-388d-4e1f-9eac-d8466263578f
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--f537cf` — 2020 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2339107/3238424/2020+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/33974aed-4e03-4d1a-91d9-4d26ee34c246

### Vidrà (17212)

1 documents pendents · 6 pàgines · 10 ja llegits amb OCR de 276 documents.

- `convenis-col-laboracio/CVL-2022-36c1e5` — Conveni entre el Consell Comarcal d'Osona i l'Ajuntament de Vidrà regulador de la delegació de competències per a la prestació del servei de recollida selectiva de residus. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_1417/2022_11_1417_0.pdf

### Foradada (25094)

1 documents pendents · 5 pàgines · 79 ja llegits amb OCR de 277 documents.

- `ordenances-reguladores/OR-2019-80937a` — Pla d'acció per a l'energia sostenible i el clima (PAESC) · 159/164 pàg. · https://www.foradada.cat/ajuntament/paesc-foradada-2019/paesc-foradada-2019.pdf

### Nalec (25145)

1 documents pendents · 5 pàgines · 6 ja llegits amb OCR de 184 documents.

- `convenis-col-laboracio/CVL-2024-2b3ec6` — Conveni de col·laboració entre el Consell Comarcal de l'Urgell i l'Ajuntament de Nalec per al finançament de polítiques de joventut recollit en el Contracte Programa per als exercicis 2024-2025. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2024/2024_11_2567/2024_11_2567_0.pdf

### Cava (25071)

1 documents pendents · 4 pàgines · 13 ja llegits amb OCR de 121 documents.

- `convenis-col-laboracio/CVL-2022-c79607` — Conveni marc per a la coordinació, la cooperació i la col·laboració entre el Consell Comarcal de l'Alt Urgell i l'Ajuntament de Cava en matèria de serveis socials, urgències socials i altres programes relatius al benestar social, període 2022-2025. · cap text · https://documents.dadesobertes.gencat.cat/convenis/docs/2022/2022_11_1733/2022_11_1733_0.pdf

### Mont-ral (43091)

1 documents pendents · 4 pàgines · 19 ja llegits amb OCR de 216 documents.

- `actes-de-ple/AP-2021-d9d1b7` — Acta del Ple ordinària del 28 de juliol de 2021 · 69/73 pàg. · https://media.seu-e.cat/acteca/4309180001/2021/4a2a87d9-4de0-4339-9c4d-140086355344/8.%20Acta%202021.07.28%20Ordinari.pdf

### Torre de Fontaubella (43151)

1 documents pendents · 4 pàgines · 4 ja llegits amb OCR de 213 documents.

- `actes-de-ple/AP-2026-a15845` — Acta del Ple ordinària del 26 de juny de 2026 · 50/54 pàg. · https://media.seu-e.cat/acteca/4315150006/2026/b3aee4d7-ba31-42d5-943a-b551ac577d77/Acta_1_4315150006_2026_0000133.pdf

### Guimerà (25109)

3 documents pendents · 3 pàgines · 10 ja llegits amb OCR de 223 documents.

- `actes-de-ple/AP-2019-db03a2` — Acta del Ple extraordinària del 12 de juny de 2019 · 1/2 pàg. · https://media.seu-e.cat/acteca/2510950006/2019/5f562642-a499-4073-945c-ed5a5288715a/acta%20ple%20extraordinari%20tancament%20legislatura.pdf
- `actes-de-ple/AP-2018-a62385` — Acta del Ple ordinària del 25 de juliol de 2018 · 1/2 pàg. · https://media.seu-e.cat/acteca/2510950006/2018/d26d2dd8-592f-4231-a2b2-7be9f58c1d96/25%20juliol%20018.pdf
- `actes-de-ple/AP-2016-003632` — Acta del Ple extraordinària del 27 de desembre de 2016 · 1/2 pàg. · https://media.seu-e.cat/acteca/2510950006/2016/5259e08e-fa60-4764-9353-03c38b1c4c3d/extraordinari%20desembre.pdf

### Ivorra (25114)

1 documents pendents · 3 pàgines · 50 ja llegits amb OCR de 168 documents.

- `actes-de-ple/AP-2017-1b3dc7` — Acta del Ple extraordinària del 1 de desembre de 2017 · 4/7 pàg. · https://media.seu-e.cat/acteca/2511420002/2017/8d11ed80-fa42-4a2b-9332-856066a3aac2/ACTA%20P.E%201.12.17.pdf

### Sarroca de Bellera (25201)

1 documents pendents · 3 pàgines · 49 ja llegits amb OCR de 196 documents.

- `actes-de-ple/AP-2015-d93a6d` — Acta del Ple ordinària del 30 de setembre de 2015 · 15/18 pàg. · https://media.seu-e.cat/acteca/2520170005/2015/b0f1f3ed-cfab-4395-a9ea-acc29f601d3d/30%20de%20setembre%20de%202015.pdf

### Renau (43122)

2 documents pendents · 2 pàgines · 2 ja llegits amb OCR de 256 documents.

- `actes-de-ple/AP-2017-05582d` — Acta del Ple extraordinària del 4 de octubre de 2017 · 1/2 pàg. · https://media.seu-e.cat/acteca/4312270005/2017/158cfeb3-21e7-4bee-b9c2-a41adea546c9/Acta%20Ple%20extraordinari%204%20d%27octubre%202017.pdf
- `actes-de-ple/AP-2014-3e144b` — Acta del Ple extraordinària del 28 de abril de 2014 · 1/2 pàg. · https://media.seu-e.cat/acteca/4312270005/2014/0cfbdae8-5821-49b0-bed6-06d0203e6cb2/ACTES%20PLE%20EXTRAORDINARI%2028%20ABRIL%202014.pdf

### Febró (43057)

1 documents pendents · 1 pàgines · 0 ja llegits amb OCR de 96 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organigrama-de-l-ens--0c2677` — Organigrama_Ajuntament_de_La_Febro · cap text · https://seu-e.cat/documents/3835531/3907111/Organigrama_Ajuntament_de_La_Febro.pdf/0cbfd49a-6578-47b0-bcac-cefa17b6e018

### Pera (17130)

1 documents pendents · 1 pàgines · 16 ja llegits amb OCR de 240 documents.

- `actes-de-ple/AP-2015-090853` — Acta del Ple extraordinària del 10 de juny de 2015 · 1/2 pàg. · https://media.seu-e.cat/acteca/1713060009/2015/b3685e8e-73df-4351-a745-d31d14417464/10-06-2015.pdf

### Urús (17206)

1 documents pendents · 1 pàgines · 7 ja llegits amb OCR de 264 documents.

- `actes-de-ple/AP-2014-28ed8e` — Acta del Ple ordinària del 3 de juliol de 2014 · 1/2 pàg. · https://media.seu-e.cat/acteca/1720600000/2014/fcfa935d-df85-401d-8102-186c2359411e/acta.pdf


## Fitxa de cada municipi ingerit

Una línia per municipi: portal, documents amb text per tipus i estat de l'OCR.
El detall complet és a `dades/<tipus>/<slug>/_index.json`.

- **Abella de la Conca** (25001) · https://seu-e.cat/ca/web/abelladelaconca/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR
  portal: la data més recent és 2026-12-13, però 1 de 30 seccions amb data són d'abans del 2019
- **Albagés** (25006) · https://seu-e.cat/ca/web/albages/govern-obert-i-transparencia
  201 documents, 104 amb text, 1 per OCR · actes-de-ple 51, ordenances-reguladores 18, pressupost 18, calendaris-padrons 14, convenis-col-laboracio 2
  portal: la data més recent és 2026-12-13, però 10 de 40 seccions amb data són d'abans del 2019
- **Albanyà** (17003) · https://seu-e.cat/ca/web/albanya/govern-obert-i-transparencia
  127 documents, 125 amb text, 5 per OCR · actes-de-ple 41, pressupost 27, calendaris-padrons 23, ordenances-reguladores 20, convenis-col-laboracio 8
  portal: la data més recent és 2026-12-13, però 1 de 34 seccions amb data són d'abans del 2019
- **Alcanó** (25010) · https://seu-e.cat/ca/web/alcano/govern-obert-i-transparencia
  319 documents, 220 amb text, 3 per OCR, **22 pàgines pendents** · actes-de-ple 160, calendaris-padrons 16, pressupost 15, ordenances-reguladores 13, convocatories-personal 3
  portal: la data més recent és 2026-12-13, però 20 de 55 seccions amb data són d'abans del 2019
- **Alfés** (25014) · https://seu-e.cat/ca/web/alfes/govern-obert-i-transparencia
  142 documents, 37 amb text, 15 per OCR · actes-de-ple 32, calendaris-padrons 5
  portal: cap secció no declara data d'actualització
- **Alins** (25017) · https://seu-e.cat/ca/web/alins/govern-obert-i-transparencia
  101 documents, 76 amb text, 8 per OCR · actes-de-ple 30, calendaris-padrons 15, pressupost 15, ordenances-reguladores 10, convocatories-personal 3
  portal: la data més recent és 2026-12-13, però 1 de 33 seccions amb data són d'abans del 2019
- **Almatret** (25020) · https://seu-e.cat/ca/web/almatret/govern-obert-i-transparencia
  161 documents, 90 amb text, 13 per OCR · actes-de-ple 69, calendaris-padrons 9, ordenances-reguladores 7, convenis-col-laboracio 3, convocatories-subvencions 2
  portal: cap secció no declara data d'actualització
- **Alòs de Balaguer** (25022) · https://seu-e.cat/ca/web/alosdebalaguer/govern-obert-i-transparencia
  200 documents, 171 amb text, 15 per OCR · actes-de-ple 120, pressupost 17, calendaris-padrons 14, ordenances-reguladores 8, convocatories-personal 4
  portal: la data més recent és 2026-12-13, però 36 de 68 seccions amb data són d'abans del 2019
- **Alpens** (08004) · https://seu-e.cat/ca/web/alpens/govern-obert-i-transparencia
  251 documents, 240 amb text, 67 per OCR, **3092 pàgines pendents** · actes-de-ple 113, convenis-col-laboracio 39, pressupost 27, calendaris-padrons 22, ordenances-reguladores 18
  portal: la data més recent és 2026-12-13, però 1 de 61 seccions amb data són d'abans del 2019
- **Arbolí** (43015) · https://seu-e.cat/ca/web/arboli/govern-obert-i-transparencia
  238 documents, 175 amb text, 6 per OCR · actes-de-ple 127, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 5, ordenances-reguladores 4
  portal: la data més recent és 2026-12-13, però 8 de 53 seccions amb data són d'abans del 2019
- **Argençola** (08008) · https://seu-e.cat/ca/web/argencola/govern-obert-i-transparencia
  123 documents, 107 amb text, 2 per OCR, **3085 pàgines pendents** · pressupost 27, calendaris-padrons 22, ordenances-reguladores 18, convocatories-personal 12, convenis-col-laboracio 4
  portal: la data més recent és 2026-12-13, però 1 de 96 seccions amb data són d'abans del 2019
- **Argentera** (43017) · https://seu-e.cat/ca/web/argentera/govern-obert-i-transparencia
  198 documents, 143 amb text, 5 per OCR · actes-de-ple 107, calendaris-padrons 6, pressupost 6, convocatories-subvencions 2, convenis-col-laboracio 1
  portal: la data més recent és 2026-12-13, però 0 de 58 seccions amb data són d'abans del 2019
- **Arres** (25031) · https://seu-e.cat/ca/web/arres/govern-obert-i-transparencia
  47 documents, 25 amb text, 2 per OCR · pressupost 13, calendaris-padrons 9, actes-de-ple 2, convenis-col-laboracio 1
  portal: la data més recent és 2026-12-13, però 3 de 34 seccions amb data són d'abans del 2019
- **Arsèguel** (25032) · https://seu-e.cat/ca/web/arseguel/govern-obert-i-transparencia
  171 documents, 149 amb text, 17 per OCR · actes-de-ple 91, convenis-col-laboracio 20, pressupost 16, calendaris-padrons 15, ordenances-reguladores 6
  portal: la data més recent és 2026-12-13, però 7 de 26 seccions amb data són d'abans del 2019
- **Aspa** (25036) · https://seu-e.cat/ca/web/aspa/govern-obert-i-transparencia
  229 documents, 191 amb text, 2 per OCR · actes-de-ple 143, pressupost 16, calendaris-padrons 14, ordenances-reguladores 10, convenis-col-laboracio 2
  portal: la data més recent és 2026-12-13, però 7 de 37 seccions amb data són d'abans del 2019
- **Balenyà** (08017) · https://seu-e.cat/ca/web/balenya/govern-obert-i-transparencia
  727 documents, 662 amb text, 17 per OCR, **3107 pàgines pendents** · actes-de-ple 178, convocatories-subvencions 47, ordenances-reguladores 42, convenis-col-laboracio 32, convocatories-personal 29
  portal: la data més recent és 2026-12-13, però 7 de 54 seccions amb data són d'abans del 2019
- **Bassella** (25044) · https://seu-e.cat/ca/web/bassella/govern-obert-i-transparencia
  262 documents, 226 amb text, 19 per OCR, **6 pàgines pendents** · actes-de-ple 159, convenis-col-laboracio 24, pressupost 16, calendaris-padrons 9, convocatories-subvencions 9
  portal: la data més recent és 2026-12-13, però 6 de 37 seccions amb data són d'abans del 2019
- **Bausen** (25045) · https://seu-e.cat/ca/web/bausen/govern-obert-i-transparencia
  81 documents, 62 amb text, 7 per OCR · actes-de-ple 26, pressupost 20, calendaris-padrons 9, convocatories-personal 2, cartipas 1
  portal: la data més recent és 2026-12-13, però 2 de 35 seccions amb data són d'abans del 2019
- **Bellaguarda** (25170) · https://seu-e.cat/ca/web/bellaguarda/govern-obert-i-transparencia
  193 documents, 154 amb text, 45 per OCR · actes-de-ple 119, pressupost 16, calendaris-padrons 11, ordenances-reguladores 4, cartipas 1
  portal: la data més recent és 2026-12-13, però 10 de 41 seccions amb data són d'abans del 2019
- **Bellprat** (08021) · https://seu-e.cat/ca/web/bellprat/govern-obert-i-transparencia
  64 documents, 62 amb text, 0 per OCR, **3085 pàgines pendents** · pressupost 27, calendaris-padrons 22, convenis-col-laboracio 5, actes-de-ple 3, ordenances-reguladores 2
  portal: la data més recent és 2026-12-13, però 0 de 76 seccions amb data són d'abans del 2019
- **Beuda** (17021) · https://seu-e.cat/ca/web/beuda/govern-obert-i-transparencia
  213 documents, 209 amb text, 4 per OCR · actes-de-ple 69, convenis-col-laboracio 30, pressupost 26, ordenances-reguladores 22, calendaris-padrons 19
  portal: la data més recent és 2026-12-13, però 1 de 42 seccions amb data són d'abans del 2019
- **Biosca** (25055) · https://seu-e.cat/ca/web/biosca/govern-obert-i-transparencia
  195 documents, 173 amb text, 63 per OCR · actes-de-ple 125, pressupost 16, ordenances-reguladores 13, calendaris-padrons 9, convocatories-personal 2
  portal: la data més recent és 2026-12-13, però 5 de 37 seccions amb data són d'abans del 2019
- **Biure** (17234) · https://seu-e.cat/ca/web/biure/govern-obert-i-transparencia
  157 documents, 154 amb text, 2 per OCR · actes-de-ple 59, pressupost 27, calendaris-padrons 24, ordenances-reguladores 18, convocatories-personal 7
  portal: la data més recent és 2026-12-13, però 1 de 36 seccions amb data són d'abans del 2019
- **Bovera** (25056) · https://seu-e.cat/ca/web/bovera/govern-obert-i-transparencia
  183 documents, 155 amb text, 6 per OCR · actes-de-ple 117, pressupost 18, calendaris-padrons 11, ordenances-reguladores 3, convenis-col-laboracio 2
  portal: la data més recent és 2026-12-13, però 8 de 38 seccions amb data són d'abans del 2019
- **Cabacés** (43035) · https://seu-e.cat/ca/web/cabaces/govern-obert-i-transparencia
  77 documents, 31 amb text, 1 per OCR · pressupost 11, ordenances-reguladores 4, convenis-col-laboracio 3, convocatories-personal 1, resultats-personal 1
  portal: la data més recent és 2026-12-13, però 11 de 48 seccions amb data són d'abans del 2019
- **Cabanabona** (25060) · https://seu-e.cat/ca/web/cabanabona/govern-obert-i-transparencia
  182 documents, 153 amb text, 57 per OCR, **6 pàgines pendents** · actes-de-ple 106, pressupost 17, calendaris-padrons 14, ordenances-reguladores 8, convenis-col-laboracio 2
  portal: la data més recent és 2026-12-13, però 6 de 43 seccions amb data són d'abans del 2019
- **Cabó** (25061) · https://seu-e.cat/ca/web/cabo/govern-obert-i-transparencia
  179 documents, 155 amb text, 19 per OCR · actes-de-ple 92, convenis-col-laboracio 22, pressupost 17, calendaris-padrons 11, ordenances-reguladores 6
  portal: la data més recent és 2026-12-13, però 17 de 43 seccions amb data són d'abans del 2019
- **Campelles** (17037) · https://seu-e.cat/ca/web/campelles/govern-obert-i-transparencia
  213 documents, 210 amb text, 12 per OCR · actes-de-ple 105, convenis-col-laboracio 27, pressupost 27, calendaris-padrons 18, ordenances-reguladores 15
  portal: la data més recent és 2026-12-13, però 13 de 52 seccions amb data són d'abans del 2019
- **Canejan** (25063) · https://seu-e.cat/ca/web/canejan/govern-obert-i-transparencia
  70 documents, 53 amb text, 0 per OCR · actes-de-ple 16, pressupost 16, calendaris-padrons 9, ordenances-reguladores 6, convocatories-personal 3
  portal: la data més recent és 2026-12-13, però 3 de 34 seccions amb data són d'abans del 2019
- **Cantallops** (17041) · https://seu-e.cat/ca/web/cantallops/govern-obert-i-transparencia
  226 documents, 222 amb text, 57 per OCR · actes-de-ple 132, pressupost 27, calendaris-padrons 22, convenis-col-laboracio 11, ordenances-reguladores 11
  portal: la data més recent és 2026-12-13, però 43 de 72 seccions amb data són d'abans del 2019
- **Capafonts** (43039) · https://seu-e.cat/ca/web/capafonts/govern-obert-i-transparencia
  218 documents, 162 amb text, 2 per OCR · actes-de-ple 97, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 4, convocatories-personal 1
  portal: la data més recent és 2026-12-13, però 4 de 42 seccions amb data són d'abans del 2019
- **Capolat** (08045) · https://seu-e.cat/ca/web/capolat/govern-obert-i-transparencia
  246 documents, 235 amb text, 37 per OCR, **3024 pàgines pendents** · actes-de-ple 99, convenis-col-laboracio 25, calendaris-padrons 22, pressupost 22, ordenances-reguladores 11
  portal: la data més recent és 2026-12-13, però 0 de 92 seccions amb data són d'abans del 2019
- **Caseres** (43041) · https://seu-e.cat/ca/web/caseres/govern-obert-i-transparencia
  305 documents, 216 amb text, 17 per OCR, **11 pàgines pendents** · actes-de-ple 154, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 6, ordenances-reguladores 5
  portal: la data més recent és 2026-12-13, però 4 de 74 seccions amb data són d'abans del 2019
- **Castell de l'Areny** (08057) · https://seu-e.cat/ca/web/castelldelareny/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR
  portal: la data més recent és 2026-12-13, però 1 de 90 seccions amb data són d'abans del 2019
- **Castell de Mur** (25904) · https://seu-e.cat/ca/web/castelldemur/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR
  portal: la data més recent és 2026-12-13, però 1 de 33 seccions amb data són d'abans del 2019
- **Castellar de la Ribera** (25064) · https://seu-e.cat/ca/web/castellardelaribera/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR
  portal: la data més recent és 2026-12-13, però 2 de 35 seccions amb data són d'abans del 2019
- **Castellar del Riu** (08050) · https://seu-e.cat/ca/web/castellardelriu/govern-obert-i-transparencia
  162 documents, 159 amb text, 23 per OCR, **3085 pàgines pendents** · actes-de-ple 60, pressupost 27, convenis-col-laboracio 23, calendaris-padrons 22, convocatories-personal 11
  portal: cap secció no declara data d'actualització
- **Castellfollit de Riubregós** (08060) · https://seu-e.cat/ca/web/castellfollitderiubregos/govern-obert-i-transparencia
  17 documents, 17 amb text, 3 per OCR · actes-de-ple 17
  portal: cap secció no declara data d'actualització
- **Cava** (25071) · https://seu-e.cat/ca/web/cava/govern-obert-i-transparencia
  121 documents, 100 amb text, 13 per OCR, **4 pàgines pendents** · actes-de-ple 44, convenis-col-laboracio 23, pressupost 17, calendaris-padrons 9, ordenances-reguladores 6
  portal: la data més recent és 2026-12-13, però 7 de 34 seccions amb data són d'abans del 2019
- **Centelles** (08067) · https://seu-e.cat/ca/web/centelles/govern-obert-i-transparencia
  565 documents, 547 amb text, 70 per OCR, **3087 pàgines pendents** · actes-de-ple 116, convocatories-personal 60, convocatories-subvencions 49, convenis-col-laboracio 47, ordenances-reguladores 44
  portal: la data més recent és 2026-12-13, però 28 de 69 seccions amb data són d'abans del 2019
- **Cistella** (17051) · https://seu-e.cat/ca/web/cistella/govern-obert-i-transparencia
  210 documents, 114 amb text, 1 per OCR, **36 pàgines pendents** · actes-de-ple 74, ordenances-reguladores 21, calendaris-padrons 19
  portal: cap secció no declara data d'actualització
- **Ciutadilla** (25074) · https://seu-e.cat/ca/web/ciutadilla/govern-obert-i-transparencia
  218 documents, 179 amb text, 8 per OCR · actes-de-ple 133, pressupost 15, calendaris-padrons 12, convenis-col-laboracio 6, ordenances-reguladores 5
  portal: la data més recent és 2026-12-13, però 9 de 45 seccions amb data són d'abans del 2019
- **Clariana de Cardener** (25075) · https://seu-e.cat/ca/web/clarianadecardener/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR
  portal: la data més recent és 2026-12-13, però 1 de 34 seccions amb data són d'abans del 2019
- **Colldejou** (43045) · https://seu-e.cat/ca/web/colldejou/govern-obert-i-transparencia
  255 documents, 201 amb text, 3 per OCR · actes-de-ple 153, pressupost 11, convenis-col-laboracio 9, calendaris-padrons 6, ordenances-reguladores 2
  portal: la data més recent és 2026-12-13, però 5 de 46 seccions amb data són d'abans del 2019
- **Colomers** (17055) · https://seu-e.cat/ca/web/colomers/govern-obert-i-transparencia
  398 documents, 267 amb text, 27 per OCR · actes-de-ple 62, pressupost 25, calendaris-padrons 16, ordenances-reguladores 11, convenis-col-laboracio 7
  portal: la data més recent és 2026-12-13, però 3 de 68 seccions amb data són d'abans del 2019
- **Conesa** (43046) · https://seu-e.cat/ca/web/conesa/govern-obert-i-transparencia
  232 documents, 171 amb text, 10 per OCR, **6 pàgines pendents** · actes-de-ple 108, pressupost 11, calendaris-padrons 6, ordenances-reguladores 6, convenis-col-laboracio 1
  portal: la data més recent és 2026-12-13, però 6 de 60 seccions amb data són d'abans del 2019
- **Copons** (08071) · https://seu-e.cat/ca/web/copons/govern-obert-i-transparencia
  315 documents, 311 amb text, 45 per OCR, **3085 pàgines pendents** · actes-de-ple 192, ordenances-reguladores 27, pressupost 27, calendaris-padrons 23, convenis-col-laboracio 17
  portal: cap secció no declara data d'actualització
- **Crespià** (17058) · https://seu-e.cat/ca/web/crespia/govern-obert-i-transparencia
  97 documents, 96 amb text, 10 per OCR · convenis-col-laboracio 29, pressupost 23, ordenances-reguladores 20, calendaris-padrons 19, cartipas 2
  portal: la data més recent és 2026-12-13, però 5 de 35 seccions amb data són d'abans del 2019
- **Cubells** (25079) · https://seu-e.cat/ca/web/cubells/govern-obert-i-transparencia
  182 documents, 117 amb text, 21 per OCR · actes-de-ple 76, pressupost 15, calendaris-padrons 13, ordenances-reguladores 6, convocatories-personal 3
  portal: la data més recent és 2026-12-13, però 7 de 37 seccions amb data són d'abans del 2019
- **Das** (17061) · https://seu-e.cat/ca/web/das/govern-obert-i-transparencia
  250 documents, 248 amb text, 0 per OCR · actes-de-ple 142, pressupost 27, calendaris-padrons 24, ordenances-reguladores 16, convocatories-personal 15
  portal: la data més recent és 2026-12-13, però 1 de 34 seccions amb data són d'abans del 2019
- **Duesaigües** (43053) · https://seu-e.cat/ca/web/duesaigues/govern-obert-i-transparencia
  164 documents, 151 amb text, 15 per OCR · actes-de-ple 127, calendaris-padrons 6
  portal: la data més recent és 2026-12-13, però 1 de 85 seccions amb data són d'abans del 2019
- **Espinelves** (17063) · https://seu-e.cat/ca/web/espinelves/govern-obert-i-transparencia
  217 documents, 217 amb text, 7 per OCR · actes-de-ple 116, pressupost 26, ordenances-reguladores 21, calendaris-padrons 17, convenis-col-laboracio 11
  portal: la data més recent és 2026-12-13, però 3 de 40 seccions amb data són d'abans del 2019
- **Espunyola** (08078) · https://seu-e.cat/ca/web/espunyola/govern-obert-i-transparencia
  190 documents, 170 amb text, 16 per OCR, **3085 pàgines pendents** · actes-de-ple 65, convenis-col-laboracio 29, pressupost 27, calendaris-padrons 22, ordenances-reguladores 12
  portal: la data més recent és 2026-12-13, però 1 de 85 seccions amb data són d'abans del 2019
- **Estamariu** (25088) · https://seu-e.cat/ca/web/estamariu/govern-obert-i-transparencia
  103 documents, 78 amb text, 15 per OCR · convenis-col-laboracio 23, actes-de-ple 22, pressupost 17, calendaris-padrons 11, ordenances-reguladores 4
  portal: la data més recent és 2026-12-13, però 7 de 35 seccions amb data són d'abans del 2019
- **Estaràs** (25085) · https://seu-e.cat/ca/web/estaras/govern-obert-i-transparencia
  215 documents, 190 amb text, 53 per OCR · actes-de-ple 116, pressupost 17, calendaris-padrons 9, ordenances-reguladores 6, cartipas 1
  portal: la data més recent és 2026-12-13, però 8 de 40 seccions amb data són d'abans del 2019
- **Esterri de Cardós** (25087) · https://seu-e.cat/ca/web/esterridecardos/govern-obert-i-transparencia
  145 documents, 122 amb text, 0 per OCR · actes-de-ple 84, pressupost 17, calendaris-padrons 9, ordenances-reguladores 4, convenis-col-laboracio 1
  portal: la data més recent és 2026-12-13, però 1 de 34 seccions amb data són d'abans del 2019
- **Farrera** (25089) · https://seu-e.cat/ca/web/farrera/govern-obert-i-transparencia
  182 documents, 155 amb text, 1 per OCR · actes-de-ple 106, pressupost 16, calendaris-padrons 15, ordenances-reguladores 5, convenis-col-laboracio 2
  portal: la data més recent és 2026-12-13, però 1 de 33 seccions amb data són d'abans del 2019
- **Febró** (43057) · https://seu-e.cat/ca/web/lafebro/govern-obert-i-transparencia
  96 documents, 53 amb text, 0 per OCR, **1 pàgines pendents** · actes-de-ple 28, pressupost 9, calendaris-padrons 6, convenis-col-laboracio 1, convocatories-personal 1
  portal: la data més recent és 2026-12-13, però 2 de 51 seccions amb data són d'abans del 2019
- **Fígols** (08080) · https://seu-e.cat/ca/web/figols/govern-obert-i-transparencia
  193 documents, 190 amb text, 17 per OCR, **3097 pàgines pendents** · actes-de-ple 71, convenis-col-laboracio 28, pressupost 25, calendaris-padrons 22, ordenances-reguladores 16
  portal: la data més recent és 2026-12-13, però 1 de 84 seccions amb data són d'abans del 2019
- **Figuera** (43058) · https://seu-e.cat/ca/web/lafiguera/govern-obert-i-transparencia
  51 documents, 50 amb text, 1 per OCR
  portal: la data més recent és 2026-12-13, però 1 de 63 seccions amb data són d'abans del 2019
- **Floresta** (25092) · https://seu-e.cat/ca/web/lafloresta/govern-obert-i-transparencia
  3 documents, 3 amb text, 0 per OCR
  portal: la data més recent és 2026-12-13, però 11 de 45 seccions amb data són d'abans del 2019
- **Foixà** (17068) · https://seu-e.cat/ca/web/foixa/govern-obert-i-transparencia
  202 documents, 198 amb text, 0 per OCR · actes-de-ple 129, pressupost 25, calendaris-padrons 21, ordenances-reguladores 10, convenis-col-laboracio 5
  portal: la data més recent és 2026-12-13, però 1 de 45 seccions amb data són d'abans del 2019
- **Fontanilles** (17070) · https://seu-e.cat/ca/web/fontanilles/govern-obert-i-transparencia
  59 documents, 59 amb text, 2 per OCR · pressupost 27, calendaris-padrons 16, convenis-col-laboracio 10, ordenances-reguladores 4, convocatories-personal 2
  portal: la data més recent és 2026-12-13, però 0 de 35 seccions amb data són d'abans del 2019
- **Foradada** (25094) · https://seu-e.cat/ca/web/foradada/govern-obert-i-transparencia
  277 documents, 243 amb text, 79 per OCR, **5 pàgines pendents** · actes-de-ple 164, pressupost 17, calendaris-padrons 14, ordenances-reguladores 14, convocatories-personal 3
  portal: la data més recent és 2026-12-13, però 43 de 92 seccions amb data són d'abans del 2019
- **Forès** (43061) · https://seu-e.cat/ca/web/fores/govern-obert-i-transparencia
  251 documents, 210 amb text, 8 per OCR · actes-de-ple 111, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 4, ordenances-reguladores 4
  portal: la data més recent és 2026-12-13, però 16 de 41 seccions amb data són d'abans del 2019
- **Fulleda** (25097) · https://seu-e.cat/ca/web/fulleda/govern-obert-i-transparencia
  167 documents, 141 amb text, 30 per OCR · actes-de-ple 97, pressupost 18, calendaris-padrons 15, ordenances-reguladores 7, convocatories-personal 2
  portal: la data més recent és 2026-12-13, però 9 de 39 seccions amb data són d'abans del 2019
- **Gaià** (08090) · https://seu-e.cat/ca/web/gaia/govern-obert-i-transparencia
  312 documents, 309 amb text, 25 per OCR, **3085 pàgines pendents** · actes-de-ple 169, convenis-col-laboracio 34, pressupost 26, calendaris-padrons 22, ordenances-reguladores 20
  portal: la data més recent és 2026-12-13, però 0 de 94 seccions amb data són d'abans del 2019
- **Gallifa** (08087) · https://seu-e.cat/ca/web/gallifa/govern-obert-i-transparencia
  195 documents, 194 amb text, 5 per OCR, **3085 pàgines pendents** · actes-de-ple 90, pressupost 26, convenis-col-laboracio 24, calendaris-padrons 23, ordenances-reguladores 19
  portal: la data més recent és 2026-12-13, però 0 de 69 seccions amb data són d'abans del 2019
- **Garidells** (43066) · https://seu-e.cat/ca/web/garidells/govern-obert-i-transparencia
  293 documents, 196 amb text, 12 per OCR · actes-de-ple 137, convenis-col-laboracio 13, pressupost 11, calendaris-padrons 6, convocatories-personal 2
  portal: la data més recent és 2026-12-13, però 1 de 44 seccions amb data són d'abans del 2019
- **Garrigoles** (17076) · https://seu-e.cat/ca/web/garrigoles/govern-obert-i-transparencia
  138 documents, 137 amb text, 0 per OCR · actes-de-ple 58, pressupost 26, calendaris-padrons 15, ordenances-reguladores 9, convocatories-personal 3
  portal: la data més recent és 2026-12-13, però 1 de 35 seccions amb data són d'abans del 2019
- **Gisclareny** (08093) · https://seu-e.cat/ca/web/gisclareny/govern-obert-i-transparencia
  198 documents, 197 amb text, 12 per OCR, **3091 pàgines pendents** · actes-de-ple 100, convenis-col-laboracio 25, pressupost 25, calendaris-padrons 22, ordenances-reguladores 13
  portal: cap secció no declara data d'actualització
- **Gombrèn** (17080) · https://seu-e.cat/ca/web/gombren/govern-obert-i-transparencia
  247 documents, 246 amb text, 40 per OCR · actes-de-ple 119, convenis-col-laboracio 44, pressupost 27, ordenances-reguladores 21, calendaris-padrons 18
  portal: la data més recent és 2026-12-13, però 1 de 35 seccions amb data són d'abans del 2019
- **Gósol** (25100) · https://seu-e.cat/ca/web/gosol/govern-obert-i-transparencia
  222 documents, 160 amb text, 12 per OCR · actes-de-ple 100, pressupost 17, convenis-col-laboracio 16, calendaris-padrons 15, ordenances-reguladores 9
  portal: la data més recent és 2026-12-13, però 1 de 89 seccions amb data són d'abans del 2019
- **Granera** (08095) · https://seu-e.cat/ca/web/granera/govern-obert-i-transparencia
  246 documents, 232 amb text, 11 per OCR, **3019 pàgines pendents** · actes-de-ple 124, pressupost 27, calendaris-padrons 22, convenis-col-laboracio 18, ordenances-reguladores 12
  portal: la data més recent és 2026-12-13, però 0 de 97 seccions amb data són d'abans del 2019
- **Granyanella** (25103) · https://seu-e.cat/ca/web/granyanella/govern-obert-i-transparencia
  102 documents, 82 amb text, 5 per OCR · actes-de-ple 48, pressupost 16, calendaris-padrons 9, ordenances-reguladores 3, cartipas 2
  portal: la data més recent és 2026-12-13, però 8 de 39 seccions amb data són d'abans del 2019
- **Granyena de Segarra** (25104) · https://seu-e.cat/ca/web/granyenadesegarra/govern-obert-i-transparencia
  53 documents, 31 amb text, 0 per OCR · pressupost 16, calendaris-padrons 9, ordenances-reguladores 3, actes-de-ple 2, convenis-col-laboracio 1
  portal: la data més recent és 2026-12-13, però 7 de 38 seccions amb data són d'abans del 2019
- **Gratallops** (43069) · https://seu-e.cat/ca/web/gratallops/govern-obert-i-transparencia
  165 documents, 80 amb text, 8 per OCR · actes-de-ple 46, pressupost 12, calendaris-padrons 6, convenis-col-laboracio 5, ordenances-reguladores 3
  portal: la data més recent és 2026-12-13, però 5 de 51 seccions amb data són d'abans del 2019
- **Guimerà** (25109) · https://seu-e.cat/ca/web/guimera/govern-obert-i-transparencia
  223 documents, 142 amb text, 10 per OCR, **3 pàgines pendents** · actes-de-ple 93, pressupost 18, calendaris-padrons 17, ordenances-reguladores 7, convenis-col-laboracio 2
  portal: la data més recent és 2026-12-13, però 10 de 44 seccions amb data són d'abans del 2019
- **Guixers** (25111) · https://seu-e.cat/ca/web/guixers/govern-obert-i-transparencia
  258 documents, 218 amb text, 22 per OCR, **25 pàgines pendents** · actes-de-ple 159, pressupost 18, calendaris-padrons 14, ordenances-reguladores 13, convenis-col-laboracio 10
  portal: la data més recent és 2026-12-13, però 2 de 37 seccions amb data són d'abans del 2019
- **Isòvol** (17084) · https://seu-e.cat/ca/web/isovol/govern-obert-i-transparencia
  178 documents, 172 amb text, 20 per OCR · actes-de-ple 97, pressupost 25, calendaris-padrons 18, ordenances-reguladores 16, convocatories-personal 7
  portal: la data més recent és 2026-12-13, però 3 de 37 seccions amb data són d'abans del 2019
- **Ivorra** (25114) · https://seu-e.cat/ca/web/ivorra/govern-obert-i-transparencia
  168 documents, 146 amb text, 50 per OCR, **3 pàgines pendents** · actes-de-ple 111, pressupost 16, calendaris-padrons 9, ordenances-reguladores 5, cartipas 1
  portal: la data més recent és 2026-12-13, però 8 de 40 seccions amb data són d'abans del 2019
- **Josa i Tuixén** (25910) · https://seu-e.cat/ca/web/josaituixen/govern-obert-i-transparencia
  221 documents, 200 amb text, 15 per OCR · actes-de-ple 137, convenis-col-laboracio 24, pressupost 16, calendaris-padrons 12, ordenances-reguladores 10
  portal: la data més recent és 2026-12-13, però 8 de 37 seccions amb data són d'abans del 2019
- **Juià** (17087) · https://seu-e.cat/ca/web/juia/govern-obert-i-transparencia
  173 documents, 156 amb text, 1 per OCR · actes-de-ple 66, pressupost 26, ordenances-reguladores 24, calendaris-padrons 18, convenis-col-laboracio 6
  portal: la data més recent és 2026-12-13, però 1 de 33 seccions amb data són d'abans del 2019
- **Lladorre** (25123) · https://seu-e.cat/ca/web/lladorre/govern-obert-i-transparencia
  253 documents, 196 amb text, 20 per OCR · actes-de-ple 132, pressupost 16, convocatories-personal 12, ordenances-reguladores 11, calendaris-padrons 10
  portal: la data més recent és 2026-12-13, però 17 de 53 seccions amb data són d'abans del 2019
- **Lladurs** (25124) · https://seu-e.cat/ca/web/lladurs/govern-obert-i-transparencia
  169 documents, 132 amb text, 7 per OCR · actes-de-ple 90, pressupost 16, calendaris-padrons 9, convenis-col-laboracio 8, ordenances-reguladores 8
  portal: la data més recent és 2026-12-13, però 2 de 32 seccions amb data són d'abans del 2019
- **Llavorsí** (25126) · https://seu-e.cat/ca/web/llavorsi/govern-obert-i-transparencia
  177 documents, 97 amb text, 7 per OCR · actes-de-ple 49, pressupost 17, calendaris-padrons 11, convenis-col-laboracio 6, convocatories-personal 6
  portal: la data més recent és 2026-12-13, però 1 de 33 seccions amb data són d'abans del 2019
- **Llimiana** (25128) · https://seu-e.cat/ca/web/llimiana/govern-obert-i-transparencia
  167 documents, 134 amb text, 30 per OCR · actes-de-ple 86, pressupost 18, calendaris-padrons 14, convenis-col-laboracio 9, ordenances-reguladores 4
  portal: la data més recent és 2026-12-13, però 2 de 26 seccions amb data són d'abans del 2019
- **Lloar** (43072) · https://seu-e.cat/ca/web/ellloar/govern-obert-i-transparencia
  103 documents, 60 amb text, 32 per OCR · actes-de-ple 32, pressupost 11, calendaris-padrons 6, ordenances-reguladores 3, convenis-col-laboracio 2
  portal: la data més recent és 2026-12-13, però 0 de 43 seccions amb data són d'abans del 2019
- **Llobera** (25129) · https://seu-e.cat/ca/web/llobera/govern-obert-i-transparencia
  300 documents, 272 amb text, 6 per OCR · actes-de-ple 227, pressupost 17, calendaris-padrons 9, convenis-col-laboracio 9, ordenances-reguladores 9
  portal: la data més recent és 2026-12-13, però 1 de 33 seccions amb data són d'abans del 2019
- **Llorac** (43073) · https://seu-e.cat/ca/web/llorac/govern-obert-i-transparencia
  226 documents, 173 amb text, 2 per OCR · actes-de-ple 108, pressupost 11, calendaris-padrons 6, convocatories-subvencions 6, ordenances-reguladores 5
  portal: la data més recent és 2026-12-13, però 15 de 51 seccions amb data són d'abans del 2019
- **Lluçà** (08109) · https://seu-e.cat/ca/web/lluca/govern-obert-i-transparencia
  257 documents, 254 amb text, 44 per OCR, **2993 pàgines pendents** · actes-de-ple 118, convenis-col-laboracio 27, pressupost 26, ordenances-reguladores 24, calendaris-padrons 22
  portal: la data més recent és 2026-12-13, però 0 de 54 seccions amb data són d'abans del 2019
- **Madremanya** (17097) · https://seu-e.cat/ca/web/madremanya/govern-obert-i-transparencia
  117 documents, 102 amb text, 1 per OCR · actes-de-ple 27, pressupost 27, calendaris-padrons 17, ordenances-reguladores 16, convenis-col-laboracio 9
  portal: la data més recent és 2026-12-13, però 2 de 33 seccions amb data són d'abans del 2019
- **Maldà** (25130) · https://seu-e.cat/ca/web/malda/govern-obert-i-transparencia
  310 documents, 210 amb text, 18 per OCR · actes-de-ple 121, convocatories-personal 30, pressupost 16, calendaris-padrons 14, resultats-personal 10
  portal: la data més recent és 2026-12-13, però 7 de 43 seccions amb data són d'abans del 2019
- **Malla** (08111) · https://seu-e.cat/ca/web/malla/govern-obert-i-transparencia
  222 documents, 55 amb text, 0 per OCR, **3085 pàgines pendents** · calendaris-padrons 22, actes-de-ple 16, ordenances-reguladores 15, convenis-col-laboracio 2
  portal: cap secció no declara data d'actualització
- **Margalef** (43075) · https://seu-e.cat/ca/web/margalef/govern-obert-i-transparencia
  236 documents, 176 amb text, 27 per OCR · actes-de-ple 63, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 2, ordenances-reguladores 1
  portal: la data més recent és 2026-12-13, però 11 de 57 seccions amb data són d'abans del 2019
- **Marganell** (08242) · https://seu-e.cat/ca/web/marganell/govern-obert-i-transparencia
  277 documents, 226 amb text, 38 per OCR, **3092 pàgines pendents** · actes-de-ple 75, convenis-col-laboracio 34, pressupost 27, calendaris-padrons 22, convocatories-personal 21
  portal: la data més recent és 2026-12-13, però 0 de 101 seccions amb data són d'abans del 2019
- **Massoteres** (25132) · https://seu-e.cat/ca/web/massoteres/govern-obert-i-transparencia
  151 documents, 121 amb text, 10 per OCR, **24 pàgines pendents** · actes-de-ple 67, pressupost 16, ordenances-reguladores 10, calendaris-padrons 9, cartipas 1
  portal: la data més recent és 2026-12-13, però 6 de 38 seccions amb data són d'abans del 2019
- **Meranges** (17099) · https://seu-e.cat/ca/web/meranges/govern-obert-i-transparencia
  84 documents, 84 amb text, 0 per OCR · actes-de-ple 28, pressupost 25, calendaris-padrons 18, ordenances-reguladores 8, convenis-col-laboracio 3
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Mieres** (17105) · https://seu-e.cat/ca/web/mieres/govern-obert-i-transparencia
  362 documents, 360 amb text, 5 per OCR · actes-de-ple 175, convenis-col-laboracio 61, ordenances-reguladores 31, convocatories-subvencions 26, pressupost 26
  portal: la data més recent és 2026-12-13, però 0 de 54 seccions amb data són d'abans del 2019
- **Molló** (17107) · https://seu-e.cat/ca/web/mollo/govern-obert-i-transparencia
  333 documents, 324 amb text, 21 per OCR · actes-de-ple 155, convenis-col-laboracio 38, pressupost 28, ordenances-reguladores 27, convocatories-personal 22
  portal: la data més recent és 2026-12-13, però 18 de 72 seccions amb data són d'abans del 2019
- **Molsosa** (25136) · https://seu-e.cat/ca/web/lamolsosa/govern-obert-i-transparencia
  181 documents, 155 amb text, 12 per OCR · actes-de-ple 119, pressupost 15, calendaris-padrons 9, convenis-col-laboracio 7, ordenances-reguladores 3
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Mont-ral** (43091) · https://seu-e.cat/ca/web/mont-ral/govern-obert-i-transparencia
  216 documents, 151 amb text, 19 per OCR, **4 pàgines pendents** · actes-de-ple 73, pressupost 11, convenis-col-laboracio 8, calendaris-padrons 6, ordenances-reguladores 4
  portal: la data més recent és 2026-12-13, però 5 de 53 seccions amb data són d'abans del 2019
- **Montclar** (08130) · https://seu-e.cat/ca/web/montclar/govern-obert-i-transparencia
  198 documents, 198 amb text, 15 per OCR, **3085 pàgines pendents** · actes-de-ple 85, convenis-col-laboracio 28, pressupost 25, calendaris-padrons 22, ordenances-reguladores 22
  portal: cap secció no declara data d'actualització
- **Montmaneu** (08133) · https://seu-e.cat/ca/web/montmaneu/govern-obert-i-transparencia
  256 documents, 256 amb text, 2 per OCR, **3085 pàgines pendents** · actes-de-ple 173, pressupost 25, calendaris-padrons 22, convocatories-personal 9, convenis-col-laboracio 8
  portal: la data més recent és 2026-12-13, però 1 de 105 seccions amb data són d'abans del 2019
- **Montornès de Segarra** (25143) · https://seu-e.cat/ca/web/montornesdesegarra/govern-obert-i-transparencia
  125 documents, 98 amb text, 5 per OCR · actes-de-ple 36, pressupost 16, calendaris-padrons 9, ordenances-reguladores 6, convocatories-personal 2
  portal: la data més recent és 2026-12-13, però 5 de 39 seccions amb data són d'abans del 2019
- **Morera de Montsant** (43096) · https://seu-e.cat/ca/web/lamorerademontsant/govern-obert-i-transparencia
  235 documents, 170 amb text, 8 per OCR, **7 pàgines pendents** · actes-de-ple 98, pressupost 11, convenis-col-laboracio 9, calendaris-padrons 6, ordenances-reguladores 5
  portal: la data més recent és 2026-12-13, però 4 de 68 seccions amb data són d'abans del 2019
- **Mura** (08139) · https://seu-e.cat/ca/web/mura/govern-obert-i-transparencia
  287 documents, 257 amb text, 24 per OCR, **3085 pàgines pendents** · actes-de-ple 103, convenis-col-laboracio 47, pressupost 25, ordenances-reguladores 23, calendaris-padrons 22
  portal: la data més recent és 2026-12-13, però 0 de 96 seccions amb data són d'abans del 2019
- **Nalec** (25145) · https://seu-e.cat/ca/web/nalec/govern-obert-i-transparencia
  184 documents, 153 amb text, 6 per OCR, **5 pàgines pendents** · actes-de-ple 116, pressupost 15, calendaris-padrons 12, convenis-col-laboracio 4, ordenances-reguladores 3
  portal: la data més recent és 2026-12-13, però 9 de 41 seccions amb data són d'abans del 2019
- **Navès** (25146) · https://seu-e.cat/ca/web/naves/govern-obert-i-transparencia
  113 documents, 59 amb text, 4 per OCR · actes-de-ple 59
  portal: cap secció no declara data d'actualització
- **Odèn** (25148) · https://seu-e.cat/ca/web/oden/govern-obert-i-transparencia
  202 documents, 156 amb text, 8 per OCR · actes-de-ple 110, pressupost 15, convenis-col-laboracio 10, calendaris-padrons 9, ordenances-reguladores 6
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Ogassa** (17112) · https://seu-e.cat/ca/web/ogassa/govern-obert-i-transparencia
  219 documents, 205 amb text, 68 per OCR · actes-de-ple 112, pressupost 26, convenis-col-laboracio 25, calendaris-padrons 18, ordenances-reguladores 15
  portal: la data més recent és 2026-12-13, però 1 de 55 seccions amb data són d'abans del 2019
- **Oliola** (25150) · https://seu-e.cat/ca/web/oliola/govern-obert-i-transparencia
  168 documents, 137 amb text, 30 per OCR · actes-de-ple 96, pressupost 16, calendaris-padrons 15, ordenances-reguladores 3, convenis-col-laboracio 2
  portal: la data més recent és 2026-12-13, però 8 de 38 seccions amb data són d'abans del 2019
- **Omells de na Gaia** (25154) · https://seu-e.cat/ca/web/elsomellsdenagaia/govern-obert-i-transparencia
  4 documents, 3 amb text, 0 per OCR
  portal: la data més recent és 2026-12-13, però 7 de 43 seccions amb data són d'abans del 2019
- **Orís** (08150) · https://seu-e.cat/ca/web/oris/govern-obert-i-transparencia
  345 documents, 308 amb text, 21 per OCR, **3064 pàgines pendents** · actes-de-ple 110, convocatories-subvencions 99, pressupost 25, calendaris-padrons 22, convenis-col-laboracio 20
  portal: la data més recent és 2026-12-13, però 1 de 51 seccions amb data són d'abans del 2019
- **Orpí** (08152) · https://seu-e.cat/ca/web/orpi/govern-obert-i-transparencia
  138 documents, 133 amb text, 1 per OCR, **3085 pàgines pendents** · actes-de-ple 28, pressupost 26, calendaris-padrons 22, convocatories-personal 12, ordenances-reguladores 12
  portal: la data més recent és 2026-12-13, però 1 de 91 seccions amb data són d'abans del 2019
- **Palau de Santa Eulàlia** (17119) · https://seu-e.cat/ca/web/palaudesantaeulalia/govern-obert-i-transparencia
  28 documents, 25 amb text, 0 per OCR
  portal: la data més recent és 2026-12-13, però 0 de 93 seccions amb data són d'abans del 2019
- **Palau-sator** (17121) · https://seu-e.cat/ca/web/palau-sator/govern-obert-i-transparencia
  264 documents, 243 amb text, 5 per OCR · actes-de-ple 131, ordenances-reguladores 25, pressupost 25, calendaris-padrons 21, convenis-col-laboracio 17
  portal: la data més recent és 2026-12-13, però 3 de 42 seccions amb data són d'abans del 2019
- **Pardines** (17125) · https://seu-e.cat/ca/web/pardines/govern-obert-i-transparencia
  217 documents, 216 amb text, 39 per OCR · actes-de-ple 99, convenis-col-laboracio 39, pressupost 27, calendaris-padrons 17, ordenances-reguladores 13
  portal: la data més recent és 2026-12-13, però 3 de 67 seccions amb data són d'abans del 2019
- **Passanant i Belltall** (43101) · https://seu-e.cat/ca/web/passanantibelltall/govern-obert-i-transparencia
  314 documents, 252 amb text, 7 per OCR · actes-de-ple 113, pressupost 11, convenis-col-laboracio 7, calendaris-padrons 6, ordenances-reguladores 4
  portal: la data més recent és 2026-12-13, però 14 de 43 seccions amb data són d'abans del 2019
- **Pera** (17130) · https://seu-e.cat/ca/web/lapera/govern-obert-i-transparencia
  240 documents, 239 amb text, 16 per OCR, **1 pàgines pendents** · actes-de-ple 144, pressupost 26, calendaris-padrons 24, ordenances-reguladores 14, convenis-col-laboracio 10
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Peramola** (25165) · https://seu-e.cat/ca/web/peramola/govern-obert-i-transparencia
  262 documents, 222 amb text, 20 per OCR, **9 pàgines pendents** · actes-de-ple 151, convenis-col-laboracio 24, pressupost 17, calendaris-padrons 13, ordenances-reguladores 7
  portal: la data més recent és 2026-12-13, però 7 de 37 seccions amb data són d'abans del 2019
- **Pinós** (25167) · https://seu-e.cat/ca/web/pinos/govern-obert-i-transparencia
  217 documents, 188 amb text, 9 per OCR · actes-de-ple 146, pressupost 18, convenis-col-laboracio 11, calendaris-padrons 9, ordenances-reguladores 2
  portal: la data més recent és 2026-12-13, però 2 de 32 seccions amb data són d'abans del 2019
- **Planoles** (17134) · https://seu-e.cat/ca/web/planoles/govern-obert-i-transparencia
  304 documents, 301 amb text, 16 per OCR · actes-de-ple 165, convenis-col-laboracio 40, pressupost 26, ordenances-reguladores 24, calendaris-padrons 18
  portal: la data més recent és 2026-12-13, però 3 de 44 seccions amb data són d'abans del 2019
- **Poboleda** (43112) · https://seu-e.cat/ca/web/poboleda/govern-obert-i-transparencia
  318 documents, 238 amb text, 10 per OCR · actes-de-ple 99, pressupost 10, calendaris-padrons 6, convenis-col-laboracio 5, ordenances-reguladores 5
  portal: la data més recent és 2026-12-13, però 0 de 68 seccions amb data són d'abans del 2019
- **Pontils** (43141) · https://seu-e.cat/ca/web/pontils/govern-obert-i-transparencia
  212 documents, 158 amb text, 7 per OCR, **6 pàgines pendents** · actes-de-ple 108, pressupost 10, calendaris-padrons 6, ordenances-reguladores 5, convenis-col-laboracio 2
  portal: la data més recent és 2026-12-13, però 4 de 61 seccions amb data són d'abans del 2019
- **Pontós** (17136) · https://seu-e.cat/ca/web/pontos/govern-obert-i-transparencia
  44 documents, 44 amb text, 0 per OCR · calendaris-padrons 17, ordenances-reguladores 16, actes-de-ple 11
  portal: cap secció no declara data d'actualització
- **Prullans** (25179) · https://seu-e.cat/ca/web/prullans/govern-obert-i-transparencia
  199 documents, 148 amb text, 26 per OCR · actes-de-ple 93, pressupost 17, calendaris-padrons 15, ordenances-reguladores 11, convenis-col-laboracio 2
  portal: la data més recent és 2026-12-13, però 13 de 53 seccions amb data són d'abans del 2019
- **Puiggròs** (25180) · https://seu-e.cat/ca/web/puiggros/govern-obert-i-transparencia
  157 documents, 124 amb text, 33 per OCR · actes-de-ple 83, pressupost 17, calendaris-padrons 16, ordenances-reguladores 7, cartipas 1
  portal: la data més recent és 2026-12-13, però 9 de 40 seccions amb data són d'abans del 2019
- **Pujalt** (08176) · https://seu-e.cat/ca/web/pujalt/govern-obert-i-transparencia
  207 documents, 204 amb text, 38 per OCR, **3085 pàgines pendents** · actes-de-ple 135, pressupost 24, calendaris-padrons 22, ordenances-reguladores 10, convenis-col-laboracio 7
  portal: la data més recent és 2026-12-13, però 0 de 107 seccions amb data són d'abans del 2019
- **Quar** (08177) · https://seu-e.cat/ca/web/laquar/govern-obert-i-transparencia
  108 documents, 107 amb text, 14 per OCR, **3081 pàgines pendents** · convenis-col-laboracio 26, pressupost 23, calendaris-padrons 22, actes-de-ple 18, ordenances-reguladores 8
  portal: la data més recent és 2026-12-13, però 1 de 80 seccions amb data són d'abans del 2019
- **Queralbs** (17043) · https://seu-e.cat/ca/web/queralbs/govern-obert-i-transparencia
  196 documents, 179 amb text, 12 per OCR · actes-de-ple 69, convenis-col-laboracio 40, pressupost 25, ordenances-reguladores 23, calendaris-padrons 18
  portal: la data més recent és 2026-12-13, però 1 de 36 seccions amb data són d'abans del 2019
- **Rabós** (17143) · https://seu-e.cat/ca/web/rabos/govern-obert-i-transparencia
  59 documents, 58 amb text, 0 per OCR · pressupost 25, calendaris-padrons 20, ordenances-reguladores 11, convenis-col-laboracio 2
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Regencós** (17144) · https://seu-e.cat/ca/web/regencos/govern-obert-i-transparencia
  224 documents, 203 amb text, 6 per OCR · actes-de-ple 110, pressupost 25, calendaris-padrons 21, ordenances-reguladores 18, convenis-col-laboracio 11
  portal: la data més recent és 2026-12-13, però 2 de 41 seccions amb data són d'abans del 2019
- **Renau** (43122) · https://seu-e.cat/ca/web/renau/govern-obert-i-transparencia
  256 documents, 209 amb text, 2 per OCR, **2 pàgines pendents** · actes-de-ple 139, pressupost 11, calendaris-padrons 8, convenis-col-laboracio 5, ordenances-reguladores 1
  portal: la data més recent és 2026-12-13, però 1 de 80 seccions amb data són d'abans del 2019
- **Riner** (25186) · https://seu-e.cat/ca/web/riner/govern-obert-i-transparencia
  196 documents, 152 amb text, 17 per OCR · actes-de-ple 97, pressupost 15, calendaris-padrons 14, convenis-col-laboracio 13, ordenances-reguladores 7
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Riu de Cerdanya** (25913) · https://seu-e.cat/ca/web/riudecerdanya/govern-obert-i-transparencia
  109 documents, 81 amb text, 3 per OCR · actes-de-ple 45, pressupost 16, calendaris-padrons 10, ordenances-reguladores 6, convenis-col-laboracio 2
  portal: la data més recent és 2026-12-13, però 12 de 42 seccions amb data són d'abans del 2019
- **Riumors** (17151) · https://seu-e.cat/ca/web/riumors/govern-obert-i-transparencia
  79 documents, 70 amb text, 1 per OCR · pressupost 23, calendaris-padrons 18, ordenances-reguladores 15, actes-de-ple 7, convocatories-personal 3
  portal: la data més recent és 2026-12-13, però 2 de 33 seccions amb data són d'abans del 2019
- **Rubió** (08185) · https://seu-e.cat/ca/web/rubio/govern-obert-i-transparencia
  247 documents, 198 amb text, 26 per OCR, **2816 pàgines pendents** · actes-de-ple 104, pressupost 25, calendaris-padrons 22, ordenances-reguladores 19, convenis-col-laboracio 8
  portal: la data més recent és 2026-12-13, però 1 de 98 seccions amb data són d'abans del 2019
- **Rupià** (17153) · https://seu-e.cat/ca/web/rupia/govern-obert-i-transparencia
  162 documents, 161 amb text, 32 per OCR · actes-de-ple 88, pressupost 25, ordenances-reguladores 17, calendaris-padrons 16, convenis-col-laboracio 14
  portal: la data més recent és 2026-12-13, però 8 de 38 seccions amb data són d'abans del 2019
- **Sagàs** (08188) · https://seu-e.cat/ca/web/sagas/govern-obert-i-transparencia
  108 documents, 106 amb text, 15 per OCR, **3091 pàgines pendents** · convenis-col-laboracio 27, pressupost 25, calendaris-padrons 22, convocatories-personal 9, ordenances-reguladores 9
  portal: la data més recent és 2026-12-13, però 1 de 90 seccions amb data són d'abans del 2019
- **Saldes** (08190) · https://seu-e.cat/ca/web/saldes/govern-obert-i-transparencia
  79 documents, 49 amb text, 0 per OCR · actes-de-ple 49
  portal: cap secció no declara data d'actualització
- **Sant Agustí de Lluçanès** (08195) · https://seu-e.cat/ca/web/santagustidellucanes/govern-obert-i-transparencia
  244 documents, 235 amb text, 61 per OCR, **2932 pàgines pendents** · actes-de-ple 121, convenis-col-laboracio 37, pressupost 25, calendaris-padrons 21, ordenances-reguladores 13
  portal: la data més recent és 2026-12-13, però 1 de 101 seccions amb data són d'abans del 2019
- **Sant Esteve de la Sarga** (25196) · https://seu-e.cat/ca/web/santestevedelasarga/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR
  portal: la data més recent és 2026-12-13, però 2 de 28 seccions amb data són d'abans del 2019
- **Sant Esteve de Palautordera** (08207) · https://seu-e.cat/ca/web/santestevedepalautordera/govern-obert-i-transparencia
  165 documents, 162 amb text, 0 per OCR · actes-de-ple 129
  portal: la data més recent és 2026-12-13, però 1 de 56 seccions amb data són d'abans del 2019
- **Sant Jaume de Frontanyà** (08216) · https://seu-e.cat/ca/web/santjaumedefrontanya/govern-obert-i-transparencia
  145 documents, 128 amb text, 10 per OCR, **3085 pàgines pendents** · actes-de-ple 44, pressupost 25, calendaris-padrons 23, convenis-col-laboracio 16, ordenances-reguladores 9
  portal: la data més recent és 2026-12-13, però 10 de 84 seccions amb data són d'abans del 2019
- **Sant Martí d'Albars** (08225) · https://seu-e.cat/ca/web/santmartidalbars/govern-obert-i-transparencia
  23 documents, 18 amb text, 0 per OCR
  portal: la data més recent és 2026-12-13, però 1 de 97 seccions amb data són d'abans del 2019
- **Sant Sadurní d'Osormort** (08241) · https://seu-e.cat/ca/web/santsadurnidosormort/govern-obert-i-transparencia
  26 documents, 9 amb text, 4 per OCR
  portal: la data més recent és 2026-12-13, però 18 de 93 seccions amb data són d'abans del 2019
- **Santa Maria de Miralles** (08257) · https://seu-e.cat/ca/web/santamariademiralles/govern-obert-i-transparencia
  239 documents, 234 amb text, 1 per OCR, **3085 pàgines pendents** · actes-de-ple 139, pressupost 25, calendaris-padrons 23, ordenances-reguladores 15, convenis-col-laboracio 11
  portal: la data més recent és 2026-12-13, però 0 de 95 seccions amb data són d'abans del 2019
- **Santa Maria de Palautordera** (08259) · https://seu-e.cat/ca/web/santamariadepalautordera/govern-obert-i-transparencia
  207 documents, 207 amb text, 2 per OCR · actes-de-ple 207
  portal: cap secció no declara data d'actualització
- **Sarroca de Bellera** (25201) · https://seu-e.cat/ca/web/sarrocadebellera/govern-obert-i-transparencia
  196 documents, 171 amb text, 49 per OCR, **3 pàgines pendents** · actes-de-ple 122, pressupost 17, calendaris-padrons 15, convenis-col-laboracio 10, ordenances-reguladores 4
  portal: la data més recent és 2026-12-13, però 2 de 30 seccions amb data són d'abans del 2019
- **Savallà del Comtat** (43143) · https://seu-e.cat/ca/web/savalladelcomtat/govern-obert-i-transparencia
  159 documents, 103 amb text, 1 per OCR, **7 pàgines pendents** · actes-de-ple 68, pressupost 10, calendaris-padrons 6, ordenances-reguladores 5, convenis-col-laboracio 1
  portal: la data més recent és 2026-12-13, però 4 de 54 seccions amb data són d'abans del 2019
- **Senan** (43146) · https://seu-e.cat/ca/web/senan/govern-obert-i-transparencia
  134 documents, 86 amb text, 4 per OCR, **6 pàgines pendents** · actes-de-ple 45, pressupost 11, calendaris-padrons 6, ordenances-reguladores 6, convenis-col-laboracio 2
  portal: la data més recent és 2026-12-13, però 0 de 57 seccions amb data són d'abans del 2019
- **Senterada** (25202) · https://seu-e.cat/ca/web/senterada/govern-obert-i-transparencia
  204 documents, 170 amb text, 24 per OCR, **8 pàgines pendents** · actes-de-ple 118, pressupost 16, calendaris-padrons 15, convenis-col-laboracio 11, ordenances-reguladores 5
  portal: la data més recent és 2026-12-13, però 8 de 36 seccions amb data són d'abans del 2019
- **Setcases** (17192) · https://seu-e.cat/ca/web/setcases/govern-obert-i-transparencia
  255 documents, 246 amb text, 82 per OCR · actes-de-ple 127, convenis-col-laboracio 38, pressupost 26, calendaris-padrons 18, ordenances-reguladores 16
  portal: la data més recent és 2026-12-13, però 2 de 100 seccions amb data són d'abans del 2019
- **Siurana** (17052) · https://seu-e.cat/ca/web/siurana/govern-obert-i-transparencia
  128 documents, 127 amb text, 1 per OCR · actes-de-ple 46, ordenances-reguladores 27, pressupost 25, calendaris-padrons 18, convenis-col-laboracio 4
  portal: la data més recent és 2026-12-13, però 1 de 39 seccions amb data són d'abans del 2019
- **Sobremunt** (08271) · https://seu-e.cat/ca/web/sobremunt/govern-obert-i-transparencia
  254 documents, 251 amb text, 14 per OCR, **3093 pàgines pendents** · actes-de-ple 136, ordenances-reguladores 30, pressupost 27, convenis-col-laboracio 23, calendaris-padrons 22
  portal: la data més recent és 2026-12-13, però 1 de 42 seccions amb data són d'abans del 2019
- **Sora** (08272) · https://seu-e.cat/ca/web/sora/govern-obert-i-transparencia
  477 documents, 460 amb text, 28 per OCR, **2973 pàgines pendents** · actes-de-ple 115, pressupost 27, calendaris-padrons 23, convenis-col-laboracio 20, ordenances-reguladores 20
  portal: la data més recent és 2026-12-13, però 0 de 113 seccions amb data són d'abans del 2019
- **Sunyer** (25212) · https://seu-e.cat/ca/web/sunyer/govern-obert-i-transparencia
  31 documents, 20 amb text, 0 per OCR · calendaris-padrons 10, ordenances-reguladores 10
  portal: cap secció no declara data d'actualització
- **Susqueda** (17194) · https://seu-e.cat/ca/web/susqueda/govern-obert-i-transparencia
  328 documents, 314 amb text, 23 per OCR · actes-de-ple 120, ordenances-reguladores 29, pressupost 26, calendaris-padrons 19, convenis-col-laboracio 12
  portal: cap secció no declara data d'actualització
- **Tagamanent** (08276) · https://seu-e.cat/ca/web/tagamanent/govern-obert-i-transparencia
  325 documents, 294 amb text, 3 per OCR, **2838 pàgines pendents** · actes-de-ple 159, ordenances-reguladores 37, pressupost 25, calendaris-padrons 22, convocatories-subvencions 20
  portal: la data més recent és 2026-12-13, però 1 de 34 seccions amb data són d'abans del 2019
- **Talamanca** (08277) · https://seu-e.cat/ca/web/talamanca/govern-obert-i-transparencia
  258 documents, 249 amb text, 19 per OCR, **2823 pàgines pendents** · actes-de-ple 145, convenis-col-laboracio 30, pressupost 25, calendaris-padrons 22, ordenances-reguladores 14
  portal: la data més recent és 2026-12-13, però 1 de 95 seccions amb data són d'abans del 2019
- **Talavera** (25216) · https://seu-e.cat/ca/web/talavera/govern-obert-i-transparencia
  151 documents, 75 amb text, 2 per OCR · actes-de-ple 32, pressupost 17, calendaris-padrons 9, ordenances-reguladores 6, convocatories-subvencions 5
  portal: la data més recent és 2026-12-13, però 19 de 50 seccions amb data són d'abans del 2019
- **Tarrés** (25218) · https://seu-e.cat/ca/web/tarres/govern-obert-i-transparencia
  204 documents, 176 amb text, 11 per OCR · actes-de-ple 126, pressupost 18, calendaris-padrons 15, ordenances-reguladores 15, cartipas 1
  portal: la data més recent és 2026-12-13, però 9 de 39 seccions amb data són d'abans del 2019
- **Tavèrnoles** (08275) · https://seu-e.cat/ca/web/tavernoles/govern-obert-i-transparencia
  342 documents, 279 amb text, 20 per OCR, **2989 pàgines pendents** · actes-de-ple 91, convocatories-subvencions 47, convenis-col-laboracio 31, ordenances-reguladores 29, pressupost 27
  portal: la data més recent és 2026-12-13, però 0 de 102 seccions amb data són d'abans del 2019
- **Tavertet** (08280) · https://seu-e.cat/ca/web/tavertet/govern-obert-i-transparencia
  205 documents, 203 amb text, 31 per OCR, **3085 pàgines pendents** · actes-de-ple 91, convenis-col-laboracio 25, pressupost 25, calendaris-padrons 22, ordenances-reguladores 13
  portal: la data més recent és 2026-12-13, però 1 de 35 seccions amb data són d'abans del 2019
- **Terrades** (17196) · https://seu-e.cat/ca/web/terrades/govern-obert-i-transparencia
  104 documents, 103 amb text, 3 per OCR · actes-de-ple 37, pressupost 23, calendaris-padrons 18, ordenances-reguladores 12, convenis-col-laboracio 5
  portal: la data més recent és 2026-12-13, però 1 de 32 seccions amb data són d'abans del 2019
- **Tírvia** (25221) · https://seu-e.cat/ca/web/tirvia/govern-obert-i-transparencia
  159 documents, 131 amb text, 0 per OCR · actes-de-ple 75, pressupost 17, calendaris-padrons 15, convocatories-personal 5, ordenances-reguladores 5
  portal: la data més recent és 2026-12-13, però 20 de 51 seccions amb data són d'abans del 2019
- **Tiurana** (25222) · https://seu-e.cat/ca/web/tiurana/govern-obert-i-transparencia
  153 documents, 125 amb text, 13 per OCR · actes-de-ple 83, pressupost 17, calendaris-padrons 8, ordenances-reguladores 5, convenis-col-laboracio 3
  portal: la data més recent és 2026-12-13, però 10 de 40 seccions amb data són d'abans del 2019
- **Torà** (25223) · https://seu-e.cat/ca/web/tora/govern-obert-i-transparencia
  506 documents, 415 amb text, 2 per OCR · actes-de-ple 196, convocatories-personal 22, pressupost 16, calendaris-padrons 13, ordenances-reguladores 7
  portal: la data més recent és 2026-12-13, però 5 de 41 seccions amb data són d'abans del 2019
- **Torms** (25224) · https://seu-e.cat/ca/web/torms/govern-obert-i-transparencia
  181 documents, 151 amb text, 11 per OCR, **11 pàgines pendents** · actes-de-ple 101, pressupost 17, calendaris-padrons 15, ordenances-reguladores 3, convocatories-personal 2
  portal: la data més recent és 2026-12-13, però 10 de 41 seccions amb data són d'abans del 2019
- **Torre de Fontaubella** (43151) · https://seu-e.cat/ca/web/latorredefontaubella/govern-obert-i-transparencia
  213 documents, 162 amb text, 4 per OCR, **4 pàgines pendents** · actes-de-ple 119, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 3, ordenances-reguladores 3
  portal: la data més recent és 2026-12-13, però 1 de 62 seccions amb data són d'abans del 2019
- **Torrebesses** (25226) · https://seu-e.cat/ca/web/torrebesses/govern-obert-i-transparencia
  192 documents, 143 amb text, 5 per OCR · actes-de-ple 83, pressupost 16, calendaris-padrons 15, ordenances-reguladores 12, convocatories-personal 8
  portal: la data més recent és 2026-12-13, però 7 de 38 seccions amb data són d'abans del 2019
- **Torrent** (17197) · https://seu-e.cat/ca/web/torrent/govern-obert-i-transparencia
  229 documents, 229 amb text, 4 per OCR · actes-de-ple 135, pressupost 26, calendaris-padrons 22, ordenances-reguladores 15, convenis-col-laboracio 11
  portal: la data més recent és 2026-12-13, però 3 de 38 seccions amb data són d'abans del 2019
- **Torroja del Priorat** (43154) · https://seu-e.cat/ca/web/torrojadelpriorat/govern-obert-i-transparencia
  4 documents, 3 amb text, 0 per OCR
  portal: la data més recent és 2026-12-13, però 1 de 48 seccions amb data són d'abans del 2019
- **Toses** (17201) · https://seu-e.cat/ca/web/toses/govern-obert-i-transparencia
  249 documents, 249 amb text, 24 per OCR · actes-de-ple 129, convenis-col-laboracio 45, pressupost 26, calendaris-padrons 18, ordenances-reguladores 18
  portal: la data més recent és 2026-12-13, però 3 de 47 seccions amb data són d'abans del 2019
- **Ullastret** (17205) · https://seu-e.cat/ca/web/ullastret/govern-obert-i-transparencia
  149 documents, 114 amb text, 2 per OCR · actes-de-ple 33, pressupost 26, calendaris-padrons 24, ordenances-reguladores 13, convenis-col-laboracio 7
  portal: la data més recent és 2026-12-13, però 1 de 34 seccions amb data són d'abans del 2019
- **Ultramort** (17203) · https://seu-e.cat/ca/web/ultramort/govern-obert-i-transparencia
  327 documents, 309 amb text, 1 per OCR · pressupost 26, calendaris-padrons 20, actes-de-ple 14, ordenances-reguladores 7, convenis-col-laboracio 5
  portal: la data més recent és 2026-12-13, però 7 de 55 seccions amb data són d'abans del 2019
- **Urús** (17206) · https://seu-e.cat/ca/web/urus/govern-obert-i-transparencia
  264 documents, 236 amb text, 7 per OCR, **1 pàgines pendents** · actes-de-ple 122, pressupost 26, calendaris-padrons 24, ordenances-reguladores 14, convocatories-personal 6
  portal: la data més recent és 2026-12-13, però 15 de 56 seccions amb data són d'abans del 2019
- **Vajol** (17014) · https://seu-e.cat/ca/web/lavajol/govern-obert-i-transparencia
  1 documents, 1 amb text, 0 per OCR
  portal: la data més recent és 2026-12-13, però 1 de 34 seccions amb data són d'abans del 2019
- **Vallcebre** (08293) · https://seu-e.cat/ca/web/vallcebre/govern-obert-i-transparencia
  237 documents, 194 amb text, 21 per OCR, **3085 pàgines pendents** · actes-de-ple 52, convenis-col-laboracio 39, pressupost 25, calendaris-padrons 22, ordenances-reguladores 22
  portal: la data més recent és 2026-12-13, però 1 de 96 seccions amb data són d'abans del 2019
- **Vallclara** (43158) · https://seu-e.cat/ca/web/vallclara/govern-obert-i-transparencia
  260 documents, 202 amb text, 39 per OCR · actes-de-ple 114, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 4, ordenances-reguladores 4
  portal: la data més recent és 2026-12-13, però 8 de 50 seccions amb data són d'abans del 2019
- **Vallfogona de Riucorb** (43159) · https://seu-e.cat/ca/web/vallfogonaderiucorb/govern-obert-i-transparencia
  231 documents, 174 amb text, 3 per OCR · actes-de-ple 121, pressupost 12, calendaris-padrons 8, ordenances-reguladores 5, convenis-col-laboracio 1
  portal: la data més recent és 2026-12-13, però 14 de 48 seccions amb data són d'abans del 2019
- **Veciana** (08297) · https://seu-e.cat/ca/web/veciana/govern-obert-i-transparencia
  186 documents, 181 amb text, 36 per OCR, **3083 pàgines pendents** · actes-de-ple 97, pressupost 25, calendaris-padrons 22, ordenances-reguladores 18, convenis-col-laboracio 11
  portal: la data més recent és 2026-12-13, però 0 de 73 seccions amb data són d'abans del 2019
- **Vidrà** (17212) · https://seu-e.cat/ca/web/vidra/govern-obert-i-transparencia
  276 documents, 267 amb text, 10 per OCR, **6 pàgines pendents** · actes-de-ple 189, calendaris-padrons 25, pressupost 25, convenis-col-laboracio 11, ordenances-reguladores 8
  portal: la data més recent és 2026-12-13, però 9 de 42 seccions amb data són d'abans del 2019
- **Viladasens** (17216) · https://seu-e.cat/ca/web/viladasens/govern-obert-i-transparencia
  204 documents, 198 amb text, 2 per OCR · actes-de-ple 121, pressupost 27, calendaris-padrons 23, ordenances-reguladores 13, convenis-col-laboracio 11
  portal: cap secció no declara data d'actualització
- **Vilamaniscle** (17227) · https://seu-e.cat/ca/web/vilamaniscle/govern-obert-i-transparencia
  128 documents, 115 amb text, 0 per OCR · actes-de-ple 56, pressupost 20, calendaris-padrons 18, ordenances-reguladores 11, convocatories-personal 4
  portal: la data més recent és 2026-12-13, però 1 de 33 seccions amb data són d'abans del 2019
- **Vilamòs** (25247) · https://seu-e.cat/ca/web/vilamos/govern-obert-i-transparencia
  157 documents, 134 amb text, 0 per OCR · actes-de-ple 85, pressupost 17, calendaris-padrons 15, ordenances-reguladores 11, convocatories-personal 3
  portal: la data més recent és 2026-12-13, però 3 de 34 seccions amb data són d'abans del 2019
- **Vilanova de Prades** (43168) · https://seu-e.cat/ca/web/vilanovadeprades/govern-obert-i-transparencia
  208 documents, 159 amb text, 3 per OCR, **45 pàgines pendents** · actes-de-ple 132, pressupost 11, calendaris-padrons 6, ordenances-reguladores 6, convocatories-personal 2
  portal: cap secció no declara data d'actualització
- **Vilaür** (17222) · https://seu-e.cat/ca/web/vilaur/govern-obert-i-transparencia
  212 documents, 211 amb text, 3 per OCR · actes-de-ple 151, pressupost 26, calendaris-padrons 17, ordenances-reguladores 8, convenis-col-laboracio 3
  portal: la data més recent és 2026-12-13, però 1 de 31 seccions amb data són d'abans del 2019
- **Vilella Alta** (43173) · https://seu-e.cat/ca/web/lavilellaalta/govern-obert-i-transparencia
  128 documents, 78 amb text, 3 per OCR · actes-de-ple 52, pressupost 8, calendaris-padrons 6, convenis-col-laboracio 3, convocatories-personal 1
  portal: la data més recent és 2026-12-13, però 7 de 38 seccions amb data són d'abans del 2019
- **Vilopriu** (17232) · https://seu-e.cat/ca/web/vilopriu/govern-obert-i-transparencia
  159 documents, 140 amb text, 0 per OCR · actes-de-ple 88, pressupost 26, calendaris-padrons 16, ordenances-reguladores 6, convenis-col-laboracio 4
  portal: la data més recent és 2026-12-13, però 1 de 33 seccions amb data són d'abans del 2019

