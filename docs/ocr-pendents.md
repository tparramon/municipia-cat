# OCR pendent

Generat per `npm run informa:ocr` (municipia-cat-ops). No s'edita a mà.

**33 documents** de **7 municipis** tenen fulls sense
llegir: **40 pàgines** en total. La resta del corpus ja té text.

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
| Centelles | 08067 | 8 | 8 | 44 |
| Granera | 08095 | 1 | 8 | 1 |
| Senterada | 25202 | 8 | 8 | 2 |
| Conesa | 43046 | 6 | 6 | 2 |
| Pontils | 43141 | 6 | 6 | 3 |
| Senan | 43146 | 3 | 3 | 3 |
| Febró | 43057 | 1 | 1 | 0 |

## Detall

### Centelles (08067)

8 documents pendents · 8 pàgines · 44 ja llegits amb OCR de 169 documents.

- `pagina-portal/doc--gestio-economica--pressupost--compliment-dels-objectius-d-estabilitat-pressupostaria--c631f0` — Execucions 4t trimestre 2022 · 38/39 pàg. · https://seu-e.cat/documents/2691568/5458547/Ajuntament_4t_trimestre2022.pdf/26f07da2-392b-4cfe-a4f7-066e16fb992d
- `pagina-portal/doc--gestio-economica--pressupost--compliment-dels-objectius-d-estabilitat-pressupostaria--a44fa0` — Execucions 3r trimestre 2022 · 32/33 pàg. · https://seu-e.cat/documents/2691568/5458547/Ajuntament_3t_trimestre2022.pdf/c6928381-e2bb-4f6c-aafb-b2242a5b1c75
- `pagina-portal/doc--gestio-economica--pressupost--compliment-dels-objectius-d-estabilitat-pressupostaria--b8f4db` — Execucions 2n trimestre 2022 · 32/33 pàg. · https://seu-e.cat/documents/2691568/5458547/Ajuntament_2n_trimestre2022.pdf/40c56b0b-eb7a-4c86-8daa-e4f5d02c14d1
- `pagina-portal/doc--gestio-economica--pressupost--compliment-dels-objectius-d-estabilitat-pressupostaria--ee6e91` — Execucions 1r trimestre 2022 · 34/35 pàg. · https://seu-e.cat/documents/2691568/5458547/Ajuntament_1r_trimestre2022.pdf/7cbb57ef-b8fb-4879-a94f-3b2cb446e81f
- `pagina-portal/doc--gestio-economica--pressupost--execucio-pressupostaria-trimestral--8a0c52` — 4t trimestre 2022 · 29/30 pàg. · https://seu-e.cat/documents/2691568/5458547/Residencia_4t_trimestre2022.pdf/dd856a99-9c0d-4616-a77f-1e7466cfb152
- `pagina-portal/doc--gestio-economica--pressupost--execucio-pressupostaria-trimestral--039a60` — 3r trimestre 2022 · 26/27 pàg. · https://seu-e.cat/documents/2691568/5458547/Residencia_3r_trimestre2022.pdf/2a4249c8-7a9f-4545-9b77-ef1c3edd6ad9
- `pagina-portal/doc--gestio-economica--pressupost--execucio-pressupostaria-trimestral--4f6273` — 2n trimestre 2022 · 26/27 pàg. · https://seu-e.cat/documents/2691568/5458547/Residencia_2n_trimestre2022.pdf/e4dbef66-bd2c-4829-8b01-667c27f6e825
- `pagina-portal/doc--gestio-economica--pressupost--execucio-pressupostaria-trimestral--0f5a1f` — 1r trimestre 2022 · 24/25 pàg. · https://seu-e.cat/documents/2691568/5458547/Residencia_1r_trimestre2022.pdf/4a9dd584-cad7-473c-a96d-5b57fae0423f

### Granera (08095)

1 documents pendents · 8 pàgines · 1 ja llegits amb OCR de 20 documents.

- `pagina-portal/doc--serveis-i-tramits--estat-dels-serveis--indicadors-de-transparencia--7c9f19` — Informe dels resultats 2022 · 160/168 pàg. · https://www.sindic.cat/site/unitFiles/8537/Informe%20de%20transparencia_cat_mar%C3%A72022_def.pdf

### Senterada (25202)

8 documents pendents · 8 pàgines · 2 ja llegits amb OCR de 12 documents.

- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--cbd88c` — I-1.0 ORDENACIO DEL SOL · cap text · https://seu-e.cat/documents/1915173/0/I-1.0+ORDENACIO+DEL+SOL/30010a88-1aea-4762-bbbf-98ef0efb4c4a
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--6b0295` — I-2.2 SENTERADA · cap text · https://seu-e.cat/documents/1915173/0/I-2.2+SENTERADA/4cd31523-710e-4982-9fd7-099bf128bc0e
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--6886b2` — I-3.2 PUIGCERVER · cap text · https://seu-e.cat/documents/1915173/0/I-3.2+PUIGCERVER/e531bb54-74dc-45d0-a9e1-c8181084afb3
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--f0c055` — I-3.3 CADOLLA · cap text · https://seu-e.cat/documents/1915173/0/I-3.3+CADOLLA/51e58ce9-a5f8-4a41-8a2c-ea768290747d
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--b85ebb` — I-3.4 LLUSSA · cap text · https://seu-e.cat/documents/1915173/0/I-3.4+LLUSSA/c76544c6-8eee-48bd-9191-eebb52fed59e
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--432be6` — I-3.5 NAENS · cap text · https://seu-e.cat/documents/1915173/0/I-3.5+NAENS/d278625e-a8f8-422d-9a52-5bcdb04d10ed
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--deebf9` — I-3.6 CERVOLES · cap text · https://seu-e.cat/documents/1915173/0/I-3.6+CERVOLES/7ea82b72-d624-4f61-9f1a-43c96ad35283
- `pagina-portal/doc--accio-de-govern-i-normativa--urbanisme--planejament-urbanistic--8b1467` — I-3.7 BURGUET · cap text · https://seu-e.cat/documents/1915173/0/I-3.7+BURGUET/38157df2-2d38-446a-bf47-c35e9c6d265a

### Conesa (43046)

6 documents pendents · 6 pàgines · 2 ja llegits amb OCR de 26 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--d14754` — 2022 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2730530/4571921/2022+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/4fa47247-e1af-4f73-9730-0641cc6a60e2
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--54a5c2` — 2021 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2730530/4571921/2021+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/1acf4612-3de6-4b96-bcb9-40e867241115
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--a93923` — 2020 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2730530/4571921/2020+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/828a517d-5805-4e01-b64e-6a2eb628f6f0
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--c74f64` — 2022 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2730530/4571921/2022+Organismes+dependents+o+vinculats.pdf/8f1a637b-22e9-4bc6-9c67-9f9597d5efdd
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--509b48` — 2021 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2730530/4571921/2021+Organismes+dependents+o+vinculats.pdf/10aa83f6-3b11-4bf6-9542-a7752f572a5c
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--edc92b` — 2020 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/2730530/4571921/2020+Organismes+dependents+o+vinculats.pdf/eee97cc1-1b6c-4057-be41-307fb54bb9c0

### Pontils (43141)

6 documents pendents · 6 pàgines · 3 ja llegits amb OCR de 27 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--757294` — 2022 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/1277457/9710628/2022+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/b6eb7854-e06d-4fdd-9ab2-09b4a4af0169
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--f2ae06` — 2021 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/1277457/9710628/2021+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/faae9df7-b733-431d-a7cd-9b3b23d0e924
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--77347f` — 2020 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/1277457/9710628/2020+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/a184155d-5760-45fe-a618-1f67e8703fd0
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--0a7aa8` — 2022 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/1277457/9710628/2022+Organismes+dependents+o+vinculats.pdf/af4d0a9d-d66c-42bb-b46d-debd4a1245df
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--27510b` — 2021 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/1277457/9710628/2021+Organismes+dependents+o+vinculats.pdf/31868291-04d9-4a29-a47d-7a86db48dd45
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organismes-dependents-o-vinculats--7e810a` — 2020 Organismes dependents o vinculats · cap text · https://seu-e.cat/documents/1277457/9710628/2020+Organismes+dependents+o+vinculats.pdf/1ef6ec67-a56d-4bf8-8965-f3e75366b224

### Senan (43146)

3 documents pendents · 3 pàgines · 3 ja llegits amb OCR de 17 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--032628` — 2022 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2339107/3238424/2022+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/a506197d-9fea-4542-82fc-cbecfaf37e93
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--873810` — 2021 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2339107/3238424/2021+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/722bd060-388d-4e1f-9eac-d8466263578f
- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--agenda-institucional-dels-alts-carrecs--f537cf` — 2020 Agenda institucional dels càrrecs electes · cap text · https://seu-e.cat/documents/2339107/3238424/2020+Agenda+institucional+dels+c%C3%A0rrecs+electes.pdf/33974aed-4e03-4d1a-91d9-4d26ee34c246

### Febró (43057)

1 documents pendents · 1 pàgines · 0 ja llegits amb OCR de 7 documents.

- `pagina-portal/doc--informacio-institucional-i-organitzativa--informacio-institucional--organigrama-de-l-ens--0c2677` — Organigrama_Ajuntament_de_La_Febro · cap text · https://seu-e.cat/documents/3835531/3907111/Organigrama_Ajuntament_de_La_Febro.pdf/0cbfd49a-6578-47b0-bcac-cefa17b6e018


## Fitxa de cada municipi ingerit

Una línia per municipi: portal, documents amb text per tipus i estat de l'OCR.
El detall complet és a `dades/<tipus>/<slug>/_index.json`.

- **Albagés** (25006) · https://seu-e.cat/ca/web/albages/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 51, ordenances-reguladores 18, pressupost 18, calendaris-padrons 14, convenis-col-laboracio 2
- **Albanyà** (17003) · https://seu-e.cat/ca/web/albanya/govern-obert-i-transparencia
  1 documents, 1 amb text, 0 per OCR · actes-de-ple 41, pressupost 27, calendaris-padrons 23, ordenances-reguladores 20, convenis-col-laboracio 8
- **Alcanó** (25010) · https://seu-e.cat/ca/web/alcano/govern-obert-i-transparencia
  9 documents, 9 amb text, 2 per OCR · actes-de-ple 160, calendaris-padrons 16, pressupost 15, ordenances-reguladores 13, convocatories-personal 3
- **Alfés** (25014) · https://seu-e.cat/ca/web/alfes/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 32, calendaris-padrons 5
- **Alins** (25017) · https://seu-e.cat/ca/web/alins/govern-obert-i-transparencia
  1 documents, 1 amb text, 0 per OCR · actes-de-ple 30, calendaris-padrons 15, pressupost 15, ordenances-reguladores 10, convocatories-personal 3
- **Almatret** (25020) · https://seu-e.cat/ca/web/almatret/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 69, calendaris-padrons 9, ordenances-reguladores 7, convenis-col-laboracio 3, convocatories-subvencions 2
- **Alpens** (08004) · https://seu-e.cat/ca/web/alpens/govern-obert-i-transparencia
  6 documents, 6 amb text, 0 per OCR · actes-de-ple 113, convenis-col-laboracio 39, pressupost 27, calendaris-padrons 22, ordenances-reguladores 18
- **Arbolí** (43015) · https://seu-e.cat/ca/web/arboli/govern-obert-i-transparencia
  16 documents, 16 amb text, 2 per OCR · actes-de-ple 127, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 5, ordenances-reguladores 4
- **Argençola** (08008) · https://seu-e.cat/ca/web/argencola/govern-obert-i-transparencia
  11 documents, 11 amb text, 2 per OCR · pressupost 27, calendaris-padrons 22, ordenances-reguladores 18, convocatories-personal 12, convenis-col-laboracio 4
- **Argentera** (43017) · https://seu-e.cat/ca/web/argentera/govern-obert-i-transparencia
  18 documents, 18 amb text, 1 per OCR · actes-de-ple 107, calendaris-padrons 6, pressupost 6, convocatories-subvencions 2, convenis-col-laboracio 1
- **Arres** (25031) · https://seu-e.cat/ca/web/arres/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · pressupost 13, calendaris-padrons 9, actes-de-ple 2, convenis-col-laboracio 1
- **Arsèguel** (25032) · https://seu-e.cat/ca/web/arseguel/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 91, convenis-col-laboracio 20, pressupost 16, calendaris-padrons 15, ordenances-reguladores 6
- **Aspa** (25036) · https://seu-e.cat/ca/web/aspa/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 143, pressupost 16, calendaris-padrons 14, ordenances-reguladores 10, convenis-col-laboracio 2
- **Balenyà** (08017) · https://seu-e.cat/ca/web/balenya/govern-obert-i-transparencia
  258 documents, 255 amb text, 4 per OCR · actes-de-ple 178, convocatories-subvencions 47, ordenances-reguladores 42, convenis-col-laboracio 32, convocatories-personal 29
- **Bassella** (25044) · https://seu-e.cat/ca/web/bassella/govern-obert-i-transparencia
  3 documents, 3 amb text, 0 per OCR · actes-de-ple 159, convenis-col-laboracio 24, pressupost 16, calendaris-padrons 9, convocatories-subvencions 9
- **Bausen** (25045) · https://seu-e.cat/ca/web/bausen/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 26, pressupost 20, calendaris-padrons 9, convocatories-personal 2, cartipas 1
- **Bellaguarda** (25170) · https://seu-e.cat/ca/web/bellaguarda/govern-obert-i-transparencia
  1 documents, 1 amb text, 0 per OCR · actes-de-ple 119, pressupost 16, calendaris-padrons 11, ordenances-reguladores 4, cartipas 1
- **Bellprat** (08021) · https://seu-e.cat/ca/web/bellprat/govern-obert-i-transparencia
  1 documents, 1 amb text, 0 per OCR · pressupost 27, calendaris-padrons 22, convenis-col-laboracio 5, actes-de-ple 3, ordenances-reguladores 2
- **Beuda** (17021) · https://seu-e.cat/ca/web/beuda/govern-obert-i-transparencia
  23 documents, 22 amb text, 0 per OCR · actes-de-ple 69, convenis-col-laboracio 30, pressupost 26, ordenances-reguladores 22, calendaris-padrons 19
- **Biosca** (25055) · https://seu-e.cat/ca/web/biosca/govern-obert-i-transparencia
  5 documents, 5 amb text, 2 per OCR · actes-de-ple 125, pressupost 16, ordenances-reguladores 13, calendaris-padrons 9, convocatories-personal 2
- **Biure** (17234) · https://seu-e.cat/ca/web/biure/govern-obert-i-transparencia
  3 documents, 3 amb text, 0 per OCR · actes-de-ple 59, pressupost 27, calendaris-padrons 24, ordenances-reguladores 18, convocatories-personal 7
- **Bovera** (25056) · https://seu-e.cat/ca/web/bovera/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 117, pressupost 18, calendaris-padrons 11, ordenances-reguladores 3, convenis-col-laboracio 2
- **Cabacés** (43035) · https://seu-e.cat/ca/web/cabaces/govern-obert-i-transparencia
  11 documents, 11 amb text, 0 per OCR · pressupost 11, ordenances-reguladores 4, convenis-col-laboracio 3, convocatories-personal 1, resultats-personal 1
- **Cabanabona** (25060) · https://seu-e.cat/ca/web/cabanabona/govern-obert-i-transparencia
  3 documents, 3 amb text, 0 per OCR · actes-de-ple 106, pressupost 17, calendaris-padrons 14, ordenances-reguladores 8, convenis-col-laboracio 2
- **Cabó** (25061) · https://seu-e.cat/ca/web/cabo/govern-obert-i-transparencia
  2 documents, 2 amb text, 0 per OCR · actes-de-ple 92, convenis-col-laboracio 22, pressupost 17, calendaris-padrons 11, ordenances-reguladores 6
- **Campelles** (17037) · https://seu-e.cat/ca/web/campelles/govern-obert-i-transparencia
  2 documents, 2 amb text, 0 per OCR · actes-de-ple 105, convenis-col-laboracio 27, pressupost 27, calendaris-padrons 18, ordenances-reguladores 15
- **Canejan** (25063) · https://seu-e.cat/ca/web/canejan/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 16, pressupost 16, calendaris-padrons 9, ordenances-reguladores 6, convocatories-personal 3
- **Capafonts** (43039) · https://seu-e.cat/ca/web/capafonts/govern-obert-i-transparencia
  30 documents, 30 amb text, 1 per OCR · actes-de-ple 97, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 4, convocatories-personal 1
- **Capolat** (08045) · https://seu-e.cat/ca/web/capolat/govern-obert-i-transparencia
  32 documents, 27 amb text, 2 per OCR · actes-de-ple 99, convenis-col-laboracio 25, calendaris-padrons 22, pressupost 22, ordenances-reguladores 11
- **Caseres** (43041) · https://seu-e.cat/ca/web/caseres/govern-obert-i-transparencia
  30 documents, 30 amb text, 6 per OCR · actes-de-ple 154, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 6, ordenances-reguladores 5
- **Cava** (25071) · https://seu-e.cat/ca/web/cava/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 44, convenis-col-laboracio 23, pressupost 17, calendaris-padrons 9, ordenances-reguladores 6
- **Centelles** (08067) · https://seu-e.cat/ca/web/centelles/govern-obert-i-transparencia
  169 documents, 154 amb text, 44 per OCR, **8 pàgines pendents** · actes-de-ple 116, convocatories-personal 60, convocatories-subvencions 49, convenis-col-laboracio 47, ordenances-reguladores 44
- **Cistella** (17051) · https://seu-e.cat/ca/web/cistella/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 74, ordenances-reguladores 21, calendaris-padrons 19
- **Ciutadilla** (25074) · https://seu-e.cat/ca/web/ciutadilla/govern-obert-i-transparencia
  4 documents, 3 amb text, 0 per OCR · actes-de-ple 133, pressupost 15, calendaris-padrons 12, convenis-col-laboracio 6, ordenances-reguladores 5
- **Colldejou** (43045) · https://seu-e.cat/ca/web/colldejou/govern-obert-i-transparencia
  9 documents, 9 amb text, 1 per OCR · actes-de-ple 153, pressupost 11, convenis-col-laboracio 9, calendaris-padrons 6, ordenances-reguladores 2
- **Colomers** (17055) · https://seu-e.cat/ca/web/colomers/govern-obert-i-transparencia
  198 documents, 135 amb text, 25 per OCR · actes-de-ple 62, pressupost 25, calendaris-padrons 16, ordenances-reguladores 11, convenis-col-laboracio 7
- **Conesa** (43046) · https://seu-e.cat/ca/web/conesa/govern-obert-i-transparencia
  26 documents, 20 amb text, 2 per OCR, **6 pàgines pendents** · actes-de-ple 108, pressupost 11, calendaris-padrons 6, ordenances-reguladores 6, convenis-col-laboracio 1
- **Copons** (08071) · https://seu-e.cat/ca/web/copons/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 192, ordenances-reguladores 27, pressupost 27, calendaris-padrons 23, convenis-col-laboracio 17
- **Crespià** (17058) · https://seu-e.cat/ca/web/crespia/govern-obert-i-transparencia
  2 documents, 2 amb text, 0 per OCR · convenis-col-laboracio 29, pressupost 23, ordenances-reguladores 20, calendaris-padrons 19, cartipas 2
- **Cubells** (25079) · https://seu-e.cat/ca/web/cubells/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 76, pressupost 15, calendaris-padrons 13, ordenances-reguladores 6, convocatories-personal 3
- **Das** (17061) · https://seu-e.cat/ca/web/das/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 142, pressupost 27, calendaris-padrons 24, ordenances-reguladores 16, convocatories-personal 15
- **Duesaigües** (43053) · https://seu-e.cat/ca/web/duesaigues/govern-obert-i-transparencia
  18 documents, 18 amb text, 1 per OCR · actes-de-ple 127, calendaris-padrons 6
- **Espinelves** (17063) · https://seu-e.cat/ca/web/espinelves/govern-obert-i-transparencia
  12 documents, 12 amb text, 0 per OCR · actes-de-ple 116, pressupost 26, ordenances-reguladores 21, calendaris-padrons 17, convenis-col-laboracio 11
- **Espunyola** (08078) · https://seu-e.cat/ca/web/espunyola/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 65, convenis-col-laboracio 29, pressupost 27, calendaris-padrons 22, ordenances-reguladores 12
- **Estamariu** (25088) · https://seu-e.cat/ca/web/estamariu/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · convenis-col-laboracio 23, actes-de-ple 22, pressupost 17, calendaris-padrons 11, ordenances-reguladores 4
- **Estaràs** (25085) · https://seu-e.cat/ca/web/estaras/govern-obert-i-transparencia
  40 documents, 40 amb text, 7 per OCR · actes-de-ple 116, pressupost 17, calendaris-padrons 9, ordenances-reguladores 6, cartipas 1
- **Farrera** (25089) · https://seu-e.cat/ca/web/farrera/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 106, pressupost 16, calendaris-padrons 15, ordenances-reguladores 5, convenis-col-laboracio 2
- **Febró** (43057) · https://seu-e.cat/ca/web/lafebro/govern-obert-i-transparencia
  7 documents, 6 amb text, 0 per OCR, **1 pàgines pendents** · actes-de-ple 28, pressupost 9, calendaris-padrons 6, convenis-col-laboracio 1, convocatories-personal 1
- **Fígols** (08080) · https://seu-e.cat/ca/web/figols/govern-obert-i-transparencia
  10 documents, 9 amb text, 0 per OCR · actes-de-ple 71, convenis-col-laboracio 28, pressupost 25, calendaris-padrons 22, ordenances-reguladores 16
- **Foixà** (17068) · https://seu-e.cat/ca/web/foixa/govern-obert-i-transparencia
  2 documents, 2 amb text, 0 per OCR · actes-de-ple 129, pressupost 25, calendaris-padrons 21, ordenances-reguladores 10, convenis-col-laboracio 5
- **Fontanilles** (17070) · https://seu-e.cat/ca/web/fontanilles/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · pressupost 27, calendaris-padrons 16, convenis-col-laboracio 10, ordenances-reguladores 4, convocatories-personal 2
- **Foradada** (25094) · https://seu-e.cat/ca/web/foradada/govern-obert-i-transparencia
  27 documents, 25 amb text, 1 per OCR · actes-de-ple 164, pressupost 17, calendaris-padrons 14, ordenances-reguladores 14, convocatories-personal 3
- **Forès** (43061) · https://seu-e.cat/ca/web/fores/govern-obert-i-transparencia
  22 documents, 22 amb text, 6 per OCR · actes-de-ple 111, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 4, ordenances-reguladores 4
- **Fulleda** (25097) · https://seu-e.cat/ca/web/fulleda/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 97, pressupost 18, calendaris-padrons 15, ordenances-reguladores 7, convocatories-personal 2
- **Gaià** (08090) · https://seu-e.cat/ca/web/gaia/govern-obert-i-transparencia
  10 documents, 10 amb text, 0 per OCR · actes-de-ple 169, convenis-col-laboracio 34, pressupost 26, calendaris-padrons 22, ordenances-reguladores 20
- **Gallifa** (08087) · https://seu-e.cat/ca/web/gallifa/govern-obert-i-transparencia
  4 documents, 3 amb text, 0 per OCR · actes-de-ple 90, pressupost 26, convenis-col-laboracio 24, calendaris-padrons 23, ordenances-reguladores 19
- **Garidells** (43066) · https://seu-e.cat/ca/web/garidells/govern-obert-i-transparencia
  24 documents, 24 amb text, 1 per OCR · actes-de-ple 137, convenis-col-laboracio 13, pressupost 11, calendaris-padrons 6, convocatories-personal 2
- **Garrigoles** (17076) · https://seu-e.cat/ca/web/garrigoles/govern-obert-i-transparencia
  19 documents, 19 amb text, 0 per OCR · actes-de-ple 58, pressupost 26, calendaris-padrons 15, ordenances-reguladores 9, convocatories-personal 3
- **Gisclareny** (08093) · https://seu-e.cat/ca/web/gisclareny/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 100, convenis-col-laboracio 25, pressupost 25, calendaris-padrons 22, ordenances-reguladores 13
- **Gombrèn** (17080) · https://seu-e.cat/ca/web/gombren/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 119, convenis-col-laboracio 44, pressupost 27, ordenances-reguladores 21, calendaris-padrons 18
- **Gósol** (25100) · https://seu-e.cat/ca/web/gosol/govern-obert-i-transparencia
  1 documents, 1 amb text, 0 per OCR · actes-de-ple 100, pressupost 17, convenis-col-laboracio 16, calendaris-padrons 15, ordenances-reguladores 9
- **Granera** (08095) · https://seu-e.cat/ca/web/granera/govern-obert-i-transparencia
  20 documents, 14 amb text, 1 per OCR, **8 pàgines pendents** · actes-de-ple 124, pressupost 27, calendaris-padrons 22, convenis-col-laboracio 18, ordenances-reguladores 12
- **Granyanella** (25103) · https://seu-e.cat/ca/web/granyanella/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 48, pressupost 16, calendaris-padrons 9, ordenances-reguladores 3, cartipas 2
- **Gratallops** (43069) · https://seu-e.cat/ca/web/gratallops/govern-obert-i-transparencia
  8 documents, 7 amb text, 0 per OCR · actes-de-ple 46, pressupost 12, calendaris-padrons 6, convenis-col-laboracio 5, ordenances-reguladores 3
- **Guimerà** (25109) · https://seu-e.cat/ca/web/guimera/govern-obert-i-transparencia
  5 documents, 5 amb text, 0 per OCR · actes-de-ple 93, pressupost 18, calendaris-padrons 17, ordenances-reguladores 7, convenis-col-laboracio 2
- **Guixers** (25111) · https://seu-e.cat/ca/web/guixers/govern-obert-i-transparencia
  2 documents, 2 amb text, 0 per OCR · actes-de-ple 159, pressupost 18, calendaris-padrons 14, ordenances-reguladores 13, convenis-col-laboracio 10
- **Isòvol** (17084) · https://seu-e.cat/ca/web/isovol/govern-obert-i-transparencia
  1 documents, 1 amb text, 0 per OCR · actes-de-ple 97, pressupost 25, calendaris-padrons 18, ordenances-reguladores 16, convocatories-personal 7
- **Ivorra** (25114) · https://seu-e.cat/ca/web/ivorra/govern-obert-i-transparencia
  3 documents, 3 amb text, 0 per OCR · actes-de-ple 111, pressupost 16, calendaris-padrons 9, ordenances-reguladores 5, cartipas 1
- **Juià** (17087) · https://seu-e.cat/ca/web/juia/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 66, pressupost 26, ordenances-reguladores 24, calendaris-padrons 18, convenis-col-laboracio 6
- **Lladorre** (25123) · https://seu-e.cat/ca/web/lladorre/govern-obert-i-transparencia
  6 documents, 6 amb text, 1 per OCR · actes-de-ple 132, pressupost 16, convocatories-personal 12, ordenances-reguladores 11, calendaris-padrons 10
- **Lladurs** (25124) · https://seu-e.cat/ca/web/lladurs/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 90, pressupost 16, calendaris-padrons 9, convenis-col-laboracio 8, ordenances-reguladores 8
- **Llavorsí** (25126) · https://seu-e.cat/ca/web/llavorsi/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 49, pressupost 17, calendaris-padrons 11, convenis-col-laboracio 6, convocatories-personal 6
- **Llimiana** (25128) · https://seu-e.cat/ca/web/llimiana/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 86, pressupost 18, calendaris-padrons 14, convenis-col-laboracio 9, ordenances-reguladores 4
- **Llobera** (25129) · https://seu-e.cat/ca/web/llobera/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 227, pressupost 17, calendaris-padrons 9, convenis-col-laboracio 9, ordenances-reguladores 9
- **Llorac** (43073) · https://seu-e.cat/ca/web/llorac/govern-obert-i-transparencia
  25 documents, 25 amb text, 1 per OCR · actes-de-ple 108, pressupost 11, calendaris-padrons 6, convocatories-subvencions 6, ordenances-reguladores 5
- **Lluçà** (08109) · https://seu-e.cat/ca/web/lluca/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 118, convenis-col-laboracio 27, pressupost 26, ordenances-reguladores 24, calendaris-padrons 22
- **Madremanya** (17097) · https://seu-e.cat/ca/web/madremanya/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 27, pressupost 27, calendaris-padrons 17, ordenances-reguladores 16, convenis-col-laboracio 9
- **Maldà** (25130) · https://seu-e.cat/ca/web/malda/govern-obert-i-transparencia
  4 documents, 3 amb text, 0 per OCR · actes-de-ple 121, convocatories-personal 30, pressupost 16, calendaris-padrons 14, resultats-personal 10
- **Malla** (08111) · https://seu-e.cat/ca/web/malla/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · calendaris-padrons 22, actes-de-ple 16, ordenances-reguladores 15, convenis-col-laboracio 2
- **Margalef** (43075) · https://seu-e.cat/ca/web/margalef/govern-obert-i-transparencia
  56 documents, 55 amb text, 0 per OCR · actes-de-ple 63, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 2, ordenances-reguladores 1
- **Marganell** (08242) · https://seu-e.cat/ca/web/marganell/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 75, convenis-col-laboracio 34, pressupost 27, calendaris-padrons 22, convocatories-personal 21
- **Massoteres** (25132) · https://seu-e.cat/ca/web/massoteres/govern-obert-i-transparencia
  16 documents, 16 amb text, 0 per OCR · actes-de-ple 67, pressupost 16, ordenances-reguladores 10, calendaris-padrons 9, cartipas 1
- **Meranges** (17099) · https://seu-e.cat/ca/web/meranges/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 28, pressupost 25, calendaris-padrons 18, ordenances-reguladores 8, convenis-col-laboracio 3
- **Molló** (17107) · https://seu-e.cat/ca/web/mollo/govern-obert-i-transparencia
  10 documents, 9 amb text, 2 per OCR · actes-de-ple 155, convenis-col-laboracio 38, pressupost 28, ordenances-reguladores 27, convocatories-personal 22
- **Mont-ral** (43091) · https://seu-e.cat/ca/web/mont-ral/govern-obert-i-transparencia
  49 documents, 46 amb text, 16 per OCR · actes-de-ple 73, pressupost 11, convenis-col-laboracio 8, calendaris-padrons 6, ordenances-reguladores 4
- **Montclar** (08130) · https://seu-e.cat/ca/web/montclar/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 85, convenis-col-laboracio 28, pressupost 25, calendaris-padrons 22, ordenances-reguladores 22
- **Montmaneu** (08133) · https://seu-e.cat/ca/web/montmaneu/govern-obert-i-transparencia
  2 documents, 2 amb text, 1 per OCR · actes-de-ple 173, pressupost 25, calendaris-padrons 22, convocatories-personal 9, convenis-col-laboracio 8
- **Mura** (08139) · https://seu-e.cat/ca/web/mura/govern-obert-i-transparencia
  4 documents, 4 amb text, 0 per OCR · actes-de-ple 103, convenis-col-laboracio 47, pressupost 25, ordenances-reguladores 23, calendaris-padrons 22
- **Nalec** (25145) · https://seu-e.cat/ca/web/nalec/govern-obert-i-transparencia
  2 documents, 0 amb text, 0 per OCR · actes-de-ple 116, pressupost 15, calendaris-padrons 12, convenis-col-laboracio 4, ordenances-reguladores 3
- **Navès** (25146) · https://seu-e.cat/ca/web/naves/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 59
- **Odèn** (25148) · https://seu-e.cat/ca/web/oden/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 110, pressupost 15, convenis-col-laboracio 10, calendaris-padrons 9, ordenances-reguladores 6
- **Ogassa** (17112) · https://seu-e.cat/ca/web/ogassa/govern-obert-i-transparencia
  4 documents, 3 amb text, 0 per OCR · actes-de-ple 112, pressupost 26, convenis-col-laboracio 25, calendaris-padrons 18, ordenances-reguladores 15
- **Oliola** (25150) · https://seu-e.cat/ca/web/oliola/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 96, pressupost 16, calendaris-padrons 15, ordenances-reguladores 3, convenis-col-laboracio 2
- **Orpí** (08152) · https://seu-e.cat/ca/web/orpi/govern-obert-i-transparencia
  13 documents, 13 amb text, 0 per OCR · actes-de-ple 28, pressupost 26, calendaris-padrons 22, convocatories-personal 12, ordenances-reguladores 12
- **Palau-sator** (17121) · https://seu-e.cat/ca/web/palau-sator/govern-obert-i-transparencia
  8 documents, 7 amb text, 0 per OCR · actes-de-ple 131, ordenances-reguladores 25, pressupost 25, calendaris-padrons 21, convenis-col-laboracio 17
- **Pardines** (17125) · https://seu-e.cat/ca/web/pardines/govern-obert-i-transparencia
  5 documents, 4 amb text, 0 per OCR · actes-de-ple 99, convenis-col-laboracio 39, pressupost 27, calendaris-padrons 17, ordenances-reguladores 13
- **Peramola** (25165) · https://seu-e.cat/ca/web/peramola/govern-obert-i-transparencia
  6 documents, 6 amb text, 0 per OCR · actes-de-ple 151, convenis-col-laboracio 24, pressupost 17, calendaris-padrons 13, ordenances-reguladores 7
- **Pinós** (25167) · https://seu-e.cat/ca/web/pinos/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 146, pressupost 18, convenis-col-laboracio 11, calendaris-padrons 9, ordenances-reguladores 2
- **Planoles** (17134) · https://seu-e.cat/ca/web/planoles/govern-obert-i-transparencia
  4 documents, 4 amb text, 0 per OCR · actes-de-ple 165, convenis-col-laboracio 40, pressupost 26, ordenances-reguladores 24, calendaris-padrons 18
- **Poboleda** (43112) · https://seu-e.cat/ca/web/poboleda/govern-obert-i-transparencia
  105 documents, 104 amb text, 3 per OCR · actes-de-ple 99, pressupost 10, calendaris-padrons 6, convenis-col-laboracio 5, ordenances-reguladores 5
- **Pontils** (43141) · https://seu-e.cat/ca/web/pontils/govern-obert-i-transparencia
  27 documents, 21 amb text, 3 per OCR, **6 pàgines pendents** · actes-de-ple 108, pressupost 10, calendaris-padrons 6, ordenances-reguladores 5, convenis-col-laboracio 2
- **Pontós** (17136) · https://seu-e.cat/ca/web/pontos/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · calendaris-padrons 17, ordenances-reguladores 16, actes-de-ple 11
- **Prullans** (25179) · https://seu-e.cat/ca/web/prullans/govern-obert-i-transparencia
  9 documents, 8 amb text, 1 per OCR · actes-de-ple 93, pressupost 17, calendaris-padrons 15, ordenances-reguladores 11, convenis-col-laboracio 2
- **Puiggròs** (25180) · https://seu-e.cat/ca/web/puiggros/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 83, pressupost 17, calendaris-padrons 16, ordenances-reguladores 7, cartipas 1
- **Pujalt** (08176) · https://seu-e.cat/ca/web/pujalt/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 135, pressupost 24, calendaris-padrons 22, ordenances-reguladores 10, convenis-col-laboracio 7
- **Queralbs** (17043) · https://seu-e.cat/ca/web/queralbs/govern-obert-i-transparencia
  1 documents, 1 amb text, 0 per OCR · actes-de-ple 69, convenis-col-laboracio 40, pressupost 25, ordenances-reguladores 23, calendaris-padrons 18
- **Rabós** (17143) · https://seu-e.cat/ca/web/rabos/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · pressupost 25, calendaris-padrons 20, ordenances-reguladores 11, convenis-col-laboracio 2
- **Regencós** (17144) · https://seu-e.cat/ca/web/regencos/govern-obert-i-transparencia
  7 documents, 7 amb text, 2 per OCR · actes-de-ple 110, pressupost 25, calendaris-padrons 21, ordenances-reguladores 18, convenis-col-laboracio 11
- **Renau** (43122) · https://seu-e.cat/ca/web/renau/govern-obert-i-transparencia
  45 documents, 45 amb text, 1 per OCR · actes-de-ple 139, pressupost 11, calendaris-padrons 8, convenis-col-laboracio 5, ordenances-reguladores 1
- **Riner** (25186) · https://seu-e.cat/ca/web/riner/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 97, pressupost 15, calendaris-padrons 14, convenis-col-laboracio 13, ordenances-reguladores 7
- **Riumors** (17151) · https://seu-e.cat/ca/web/riumors/govern-obert-i-transparencia
  1 documents, 1 amb text, 1 per OCR · pressupost 23, calendaris-padrons 18, ordenances-reguladores 15, actes-de-ple 7, convocatories-personal 3
- **Rubió** (08185) · https://seu-e.cat/ca/web/rubio/govern-obert-i-transparencia
  5 documents, 2 amb text, 1 per OCR · actes-de-ple 104, pressupost 25, calendaris-padrons 22, ordenances-reguladores 19, convenis-col-laboracio 8
- **Rupià** (17153) · https://seu-e.cat/ca/web/rupia/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 88, pressupost 25, ordenances-reguladores 17, calendaris-padrons 16, convenis-col-laboracio 14
- **Sagàs** (08188) · https://seu-e.cat/ca/web/sagas/govern-obert-i-transparencia
  11 documents, 10 amb text, 0 per OCR · convenis-col-laboracio 27, pressupost 25, calendaris-padrons 22, convocatories-personal 9, ordenances-reguladores 9
- **Saldes** (08190) · https://seu-e.cat/ca/web/saldes/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 49
- **Sant Jaume de Frontanyà** (08216) · https://seu-e.cat/ca/web/santjaumedefrontanya/govern-obert-i-transparencia
  1 documents, 0 amb text, 0 per OCR · actes-de-ple 44, pressupost 25, calendaris-padrons 23, convenis-col-laboracio 16, ordenances-reguladores 9
- **Senan** (43146) · https://seu-e.cat/ca/web/senan/govern-obert-i-transparencia
  17 documents, 14 amb text, 3 per OCR, **3 pàgines pendents** · actes-de-ple 45, pressupost 11, calendaris-padrons 6, ordenances-reguladores 6, convenis-col-laboracio 2
- **Senterada** (25202) · https://seu-e.cat/ca/web/senterada/govern-obert-i-transparencia
  12 documents, 2 amb text, 2 per OCR, **8 pàgines pendents** · actes-de-ple 118, pressupost 16, calendaris-padrons 15, convenis-col-laboracio 11, ordenances-reguladores 5
- **Setcases** (17192) · https://seu-e.cat/ca/web/setcases/govern-obert-i-transparencia
  15 documents, 9 amb text, 1 per OCR · actes-de-ple 127, convenis-col-laboracio 38, pressupost 26, calendaris-padrons 18, ordenances-reguladores 16
- **Siurana** (17052) · https://seu-e.cat/ca/web/siurana/govern-obert-i-transparencia
  4 documents, 4 amb text, 0 per OCR · actes-de-ple 46, ordenances-reguladores 27, pressupost 25, calendaris-padrons 18, convenis-col-laboracio 4
- **Sobremunt** (08271) · https://seu-e.cat/ca/web/sobremunt/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 136, ordenances-reguladores 30, pressupost 27, convenis-col-laboracio 23, calendaris-padrons 22
- **Sora** (08272) · https://seu-e.cat/ca/web/sora/govern-obert-i-transparencia
  251 documents, 239 amb text, 6 per OCR · actes-de-ple 115, pressupost 27, calendaris-padrons 23, convenis-col-laboracio 20, ordenances-reguladores 20
- **Sunyer** (25212) · https://seu-e.cat/ca/web/sunyer/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · calendaris-padrons 10, ordenances-reguladores 10
- **Susqueda** (17194) · https://seu-e.cat/ca/web/susqueda/govern-obert-i-transparencia
  101 documents, 89 amb text, 7 per OCR · actes-de-ple 120, ordenances-reguladores 29, pressupost 26, calendaris-padrons 19, convenis-col-laboracio 12
- **Tagamanent** (08276) · https://seu-e.cat/ca/web/tagamanent/govern-obert-i-transparencia
  1 documents, 0 amb text, 0 per OCR · actes-de-ple 159, ordenances-reguladores 37, pressupost 25, calendaris-padrons 22, convocatories-subvencions 20
- **Talamanca** (08277) · https://seu-e.cat/ca/web/talamanca/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 145, convenis-col-laboracio 30, pressupost 25, calendaris-padrons 22, ordenances-reguladores 14
- **Talavera** (25216) · https://seu-e.cat/ca/web/talavera/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 32, pressupost 17, calendaris-padrons 9, ordenances-reguladores 6, convocatories-subvencions 5
- **Tarrés** (25218) · https://seu-e.cat/ca/web/tarres/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 126, pressupost 18, calendaris-padrons 15, ordenances-reguladores 15, cartipas 1
- **Tavèrnoles** (08275) · https://seu-e.cat/ca/web/tavernoles/govern-obert-i-transparencia
  21 documents, 13 amb text, 0 per OCR · actes-de-ple 91, convocatories-subvencions 47, convenis-col-laboracio 31, ordenances-reguladores 29, pressupost 27
- **Tavertet** (08280) · https://seu-e.cat/ca/web/tavertet/govern-obert-i-transparencia
  1 documents, 1 amb text, 0 per OCR · actes-de-ple 91, convenis-col-laboracio 25, pressupost 25, calendaris-padrons 22, ordenances-reguladores 13
- **Terrades** (17196) · https://seu-e.cat/ca/web/terrades/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 37, pressupost 23, calendaris-padrons 18, ordenances-reguladores 12, convenis-col-laboracio 5
- **Tírvia** (25221) · https://seu-e.cat/ca/web/tirvia/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 75, pressupost 17, calendaris-padrons 15, convocatories-personal 5, ordenances-reguladores 5
- **Tiurana** (25222) · https://seu-e.cat/ca/web/tiurana/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 83, pressupost 17, calendaris-padrons 8, ordenances-reguladores 5, convenis-col-laboracio 3
- **Torà** (25223) · https://seu-e.cat/ca/web/tora/govern-obert-i-transparencia
  151 documents, 150 amb text, 1 per OCR · actes-de-ple 196, convocatories-personal 22, pressupost 16, calendaris-padrons 13, ordenances-reguladores 7
- **Torms** (25224) · https://seu-e.cat/ca/web/torms/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 101, pressupost 17, calendaris-padrons 15, ordenances-reguladores 3, convocatories-personal 2
- **Torrebesses** (25226) · https://seu-e.cat/ca/web/torrebesses/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 83, pressupost 16, calendaris-padrons 15, ordenances-reguladores 12, convocatories-personal 8
- **Torrent** (17197) · https://seu-e.cat/ca/web/torrent/govern-obert-i-transparencia
  6 documents, 6 amb text, 1 per OCR · actes-de-ple 135, pressupost 26, calendaris-padrons 22, ordenances-reguladores 15, convenis-col-laboracio 11
- **Toses** (17201) · https://seu-e.cat/ca/web/toses/govern-obert-i-transparencia
  4 documents, 4 amb text, 0 per OCR · actes-de-ple 129, convenis-col-laboracio 45, pressupost 26, calendaris-padrons 18, ordenances-reguladores 18
- **Ullastret** (17205) · https://seu-e.cat/ca/web/ullastret/govern-obert-i-transparencia
  1 documents, 1 amb text, 0 per OCR · actes-de-ple 33, pressupost 26, calendaris-padrons 24, ordenances-reguladores 13, convenis-col-laboracio 7
- **Ultramort** (17203) · https://seu-e.cat/ca/web/ultramort/govern-obert-i-transparencia
  238 documents, 231 amb text, 0 per OCR · pressupost 26, calendaris-padrons 20, actes-de-ple 14, ordenances-reguladores 7, convenis-col-laboracio 5
- **Urús** (17206) · https://seu-e.cat/ca/web/urus/govern-obert-i-transparencia
  31 documents, 29 amb text, 5 per OCR · actes-de-ple 122, pressupost 26, calendaris-padrons 24, ordenances-reguladores 14, convocatories-personal 6
- **Vallcebre** (08293) · https://seu-e.cat/ca/web/vallcebre/govern-obert-i-transparencia
  1 documents, 1 amb text, 1 per OCR · actes-de-ple 52, convenis-col-laboracio 39, pressupost 25, calendaris-padrons 22, ordenances-reguladores 22
- **Vallclara** (43158) · https://seu-e.cat/ca/web/vallclara/govern-obert-i-transparencia
  75 documents, 61 amb text, 14 per OCR · actes-de-ple 114, pressupost 11, calendaris-padrons 6, convenis-col-laboracio 4, ordenances-reguladores 4
- **Veciana** (08297) · https://seu-e.cat/ca/web/veciana/govern-obert-i-transparencia
  3 documents, 3 amb text, 0 per OCR · actes-de-ple 97, pressupost 25, calendaris-padrons 22, ordenances-reguladores 18, convenis-col-laboracio 11
- **Vidrà** (17212) · https://seu-e.cat/ca/web/vidra/govern-obert-i-transparencia
  3 documents, 2 amb text, 0 per OCR · actes-de-ple 189, calendaris-padrons 25, pressupost 25, convenis-col-laboracio 11, ordenances-reguladores 8
- **Viladasens** (17216) · https://seu-e.cat/ca/web/viladasens/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 121, pressupost 27, calendaris-padrons 23, ordenances-reguladores 13, convenis-col-laboracio 11
- **Vilamaniscle** (17227) · https://seu-e.cat/ca/web/vilamaniscle/govern-obert-i-transparencia
  1 documents, 1 amb text, 0 per OCR · actes-de-ple 56, pressupost 20, calendaris-padrons 18, ordenances-reguladores 11, convocatories-personal 4
- **Vilamòs** (25247) · https://seu-e.cat/ca/web/vilamos/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 85, pressupost 17, calendaris-padrons 15, ordenances-reguladores 11, convocatories-personal 3
- **Vilaür** (17222) · https://seu-e.cat/ca/web/vilaur/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 151, pressupost 26, calendaris-padrons 17, ordenances-reguladores 8, convenis-col-laboracio 3
- **Vilopriu** (17232) · https://seu-e.cat/ca/web/vilopriu/govern-obert-i-transparencia
  0 documents, 0 amb text, 0 per OCR · actes-de-ple 88, pressupost 26, calendaris-padrons 16, ordenances-reguladores 6, convenis-col-laboracio 4

