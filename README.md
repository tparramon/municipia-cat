<picture>
  <source media="(prefers-color-scheme: dark)" srcset="identitat/logotip/logotip-horitzontal-monocrom-blanc.svg">
  <img src="identitat/logotip/logotip-horitzontal.svg" alt="MunicipIA" width="360">
</picture>

Els 947 municipis de Catalunya amb la documentació que publiquen els seus
ajuntaments, en text: llegible per una persona, citables per un agent i sempre
amb l'enllaç a la font oficial al costat.

## Per què existeix

Les administracions publiquen en PDF. Els PDF no es poden cercar, no es poden
copiar sense perdre la maquetació i sovint no es poden ni obrir sense navegador.
MunicipIA en fa el que cal perquè siguin útils:

1. **Tot el que es publica en PDF, en text.** Es transcriu el document, no se'n
   fa un resum ni una fitxa: el text és el del PDF, amb les marques de pàgina per
   poder-lo contrastar full a full amb l'original.
2. **Cada text, lligat a la seva font.** El document transcrit no substitueix
   l'oficial: hi porta l'enllaç i, quan es pot, el visor el mostra al costat. Aquí
   no s'allotja cap PDF: els originals són dels ajuntaments i de la Generalitat.
3. **La mateixa estructura a tots els municipis.** No és una col·lecció de
   webs: és un directori transversal. Les 6 famílies i les 135 seccions del
   portal de transparència són iguals a tots els 947, i cada municipi hi té a
   més el **mateix bloc de planejament urbanístic** (NNSS o POUM, segons el
   cas), tret del Registre de Planejament Urbanístic de la Generalitat.
4. **Llegible per la IA.** Sense autenticació: text pla a `/text/` i
   `llms.txt`, perquè qualsevol agent o model de llenguatge el pugui llegir i
   citar. El corpus es pot reconstruir sencer des de `dades/`.

## Estat

Directori complet dels 947 municipis (comarca, província, població, web, correu,
partit judicial) i, a més, el corpus transcrit:

| Què | Abast | Xifra |
|---|---|---|
| Municipis amb documents del portal de transparència | **944 de 947** | 398.989 documents · 5.833.792 pàgines |
| Municipis amb planejament del RPUC | **947 de 947** | 14.931 expedients · 210.832 documents · 76.144 amb text |
| Municipis amb pla propi vigent (NNSS o POUM) | 942 de 947 | els 5 restants els cobreix un pla plurimunicipal |
| Municipis de menys de 10.000 habitants | 815 | tots ingerits (cap pendent) |

El recompte viu és a `web/public/dades/estadistiques.json`, que genera
`npm run estadistiques` i alimenta la portada i la pàgina `/agents`. Les xifres
d'aquesta taula són del 24 de desembre de 2026 i es mouen cada vegada que el
bucle d'ingesta acaba un municipi.

La fitxa de cada municipi reprodueix l'arbre del seu portal oficial — sis
famílies, 135 seccions — i cada secció diu què hi ha i enllaça la font. Les
seccions sense documents no són un forat: diuen què hi ha al portal i
l'enllacen (les de contractació, per exemple, porten al perfil del contractant,
que no es publica com a dada oberta).

### El planejament és a tots els municipis

La secció «Planejament urbanístic» no depèn de què pengi cada ajuntament: surt
del **Registre de Planejament Urbanístic de Catalunya** (RPUC) de la
Generalitat, que és la font oficial. Per això els 947 municipis tenen el mateix
bloc, amb els mateixos tres grups i en el mateix ordre:

1. **Planejament vigent** — el POUM o les NNSS que manen avui, amb la normativa
   primer i la memòria després.
2. **Planejament propi anterior** — el que el municipi va aprovar abans.
3. **Planejament supramunicipal** — plans de la Generalitat o d'una altra
   administració que afecten el municipi.

Els documents es classifiquen pel títol (`normativa`, `memòria`, `plànol`,
`altre`): és el que fa que el text refós surti abans que els annexos i que els
plànols, que són imatge, no enterrin el que sí que es pot llegir. Un pla
plurimunicipal compta com a vigent a tots els municipis que cobreix.

Si un ajuntament publica al seu portal un pla que el registre encara no té,
apareix al final un quart grup, «Planejament que només és al portal», perquè
no es confongui amb el que diu la Generalitat.

## Estructura

```
web/        Aplicació Vue 3 + Vite (directori públic, sense autenticació)
            web/public/robots.txt, llms.txt, .well-known/ (generat, AI SEO)
dades/      Directori de municipis i documents transcrits, versionats
functions/  Cloudflare Pages Functions: proxy de PDF, /text/, /municipi/:ine
            (HTML amb SEO i JSON-LD, i fitxa en markdown a /municipi/:ine.md)
identitat/  Logotips, icones, imatge social i normes de marca
scripts/    Derivadors: índex web, text pla, cerca, estadístiques, identitat
cataleg/    Catàleg de les 135 seccions del portal de transparència
supabase/   Esquema de la base de dades (pla, encara no és dependència)
docs/       Arquitectura, decisions, domini, graf de portals i cua d'OCR
tests/      Tests de dades, text, cerca, SEO i esquemes
```

El motor d'adquisició (ingesta, OCR, cua de municipis, crawler del RPUC) no és
aquí: viu al repositori d'operació **`tparramon/municipia-cat-ops`**. En aquest
repositori només hi ha el que cal per servir i construir el producte. Si una
tasca és «aconseguir o processar dades», el codi va allà; les dades que en surten
es comitegen aquí.

## Comandes

```bash
npm install                 # instal·la la web i les eines de build i de test
npm run dev                 # http://localhost:5173
npm test                    # tests de dades, text, cerca, portal, SEO i esquemes
npm run build               # build estàtic a web/dist (dades i text són actius, no bundle)
```

Derivadors (tots parteixen de `dades/` i es poden tornar a executar sempre):

```bash
npm run indexa              # arbre i catàleg de la web (web/public/dades/)
npm run publica             # text pla per a agents: /text/, llms.txt, sitemap
npm run cerca               # índex de cerca de cada municipi
npm run cerca:global        # índex de cerca de tot el corpus
npm run estadistiques       # xifres de la portada i de /agents
npm run identitat           # logotips, icones i imatge social
```

`npm run deploy` encadena tots els derivadors, el build i la publicació a
Cloudflare Pages, per a un ordinador de casa.

A la CI van separats (decisió 56 de `docs/decisions.md`):

```bash
npm run deriva:rapid        # indexa | publica + estadistiques (2-3 min en local, ~5 a la CI)
npm run deriva:metriques    # cerca + cerca:global (45 min en local, ~90 a la CI)
```

`desplega.yml` fa només el primer a cada push i reaprofita els índexs de cerca
d'una cau; `metriques.yml` fa els cinc passos sencers cada 6 hores i deixa la
cau plena.

## Per a agents d'IA

MunicipIA no és un servidor MCP ni un xat: és un corpus obert pensat perquè el
llegeixi una persona o un model de llenguatge (decisions 58 i 74). La porta per
a agents és el text pla de més avall. No hi ha cap connector ni eina local: el
que cal és un `fetch` a les URLs públiques.

Si ets un agent i has de treballar amb aquest corpus, comença per `AGENTS.md` o
per `https://municipia.cat/llms.txt`: hi ha l'ordre de lectura, què vol dir cada
estat d'un document, com es cita la font i què és del portal i què és del
registre de planejament.

## Text pla per a agents i cercadors

El mateix corpus que serveix la web es publica com a fitxers de text, sense
autenticació i sense JavaScript. Surt de `dades/` amb `npm run publica` (el
desplegament i el bucle d'ingesta ja el generen sols). Les URLs surten del domini
de producció (`https://municipia.cat`); per generar-los amb un altre domini,
`SITE_URL=https://...`.

- `https://municipia.cat/llms.txt` — mapa del corpus per a un agent.
- `https://municipia.cat/.well-known/municipia.json` — manifest de descobriment:
  endpoints, formats, llicència i com citar.
- `https://municipia.cat/text/index.json` — municipis disponibles.
- `https://municipia.cat/text/<ine>/llms.txt` — resum curt del municipi per a
  un model: portal, compte de documents i els més recents.
- `https://municipia.cat/text/<ine>/index.json` — catàleg del municipi:
  una entrada per document amb títol, data, tipus, URL oficial i camí del text.
- `https://municipia.cat/text/<ine>/<id>.md` — el text, en markdown amb
  frontmatter de procedència. El serveix una Pages Function a partir dels `.md`
  versionats a `dades/`, amb la cache d'edge al davant.
- `https://municipia.cat/municipi/<ine>.md` — la fitxa del municipi en markdown,
  generada per la mateixa Function que l'HTML.
- `https://municipia.cat/dades/<slug>/novetats.xml` — feed Atom de novetats del
  municipi (i `/dades/comarques/<slug>.xml` per comarca).

`robots.txt` obre el lloc a tots els cercadors i nomena un a un els rastrejadors
i cercadors d'IA (GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot,
PerplexityBot, Google-Extended, CCBot...). Les capçaleres `Link` de les pàgines
i les etiquetes `rel="alternate"` de la fitxa apunten a les versions per a
agents; el JSON-LD de cada municipi descriu el `GovernmentOrganization` i el seu
`Dataset` amb `distribution`, llicència i cobertura.

Cada fitxer enllaça el document oficial; aquí no s'allotja cap PDF. El text no
es copia dins del desplegament: Cloudflare Pages admet 20.000 fitxers per
desplegament i el corpus en tindria molts més.

La web té una **cerca** (`/cerca`) que baixa un índex invertit i resol les
consultes al navegador, sense cap servei ni autenticació. El planejament
compartit (els plans de la Generalitat) no es duplica a l'índex de cada
municipi: es troba per la cerca global i el text s'obre des de la fitxa.

## Recopilació

El motor d'adquisició (ingesta de portals, OCR, cua de municipis, índex d'URLs de
cada municipi, crawler del RPUC, runners i workflows d'ingesta) viu al repositori
d'operació: **`tparramon/municipia-cat-ops`**.

```bash
cd ../municipia-cat-ops
npm run recull           # escombrat dels portals en local, a mà
npm run recull:estat
npm run recull:atura
```

Runbook del planejament: `municipia-cat-ops/README.md` (secció «Runbook:
planejament urbanístic»). La cua d'OCR, amb una fitxa per municipi, és a
`docs/ocr-pendents.md` i es regenera amb `npm run informa:ocr` (a `ops`).

### Què fa mentre corre

- Agafa municipis de la cua (`scripts/cua.mjs`, del més petit al més gran)
  reservant-los amb un `mkdir` atòmic perquè els workers no es trepitgin.
- Per a cada municipi: `sincronitza` (datasets de l'AOC) i `pagines` (text de
  les 135 pàgines del portal i documents enllaçats a mà).
- Cada 20 minuts regenera els derivats (`indexa`, `publica`, `cerca`,
  `estadistiques`), fa **commit** de `dades/` i, com a molt cada 30 minuts,
  **push** a la branca `dades` (no a `main`, que està protegit). El workflow
  `Recull de dades` posa `dades` al dia amb `main` i obre o actualitza la
  pull request; quan es fusiona, `Desplega` publica el que arriba.
- Si un municipi no publica res a seu-e, s'anota a `dades/ingesta-errors.json` i
  no es reintenta sol. Un municipi que quedi a mitges es refà sencer la propera
  vegada.

Ajustable: `WORKERS=4 npm run recull`, `PUBLICA_MINUTOS=10`, `PUSH_MINUTOS=0`.
Logs a `.ingesta/` (no versionat): `ingesta.log` i un fitxer per municipi.

### Workflows

| Workflow | On viu | Què fa |
|---|---|---|
| `ci.yml` | aquí | a cada pull request i push a `main`: valida esquemes, tests i build |
| `desplega.yml` | aquí | push a `main` i llançament a mà: derivats ràpids, build i Cloudflare Pages |
| `metriques.yml` | aquí | cada 6 h i llançament a mà: `deriva` sencer (cerca inclosa), build i desplegament |
| `recull.yml` | aquí | cada 20 min i push a `dades`: posa `dades` al dia amb `main` i obre o actualitza la pull request |
| `ingesta.yml` | ops | un o uns quants municipis per INE (cal `MUNICIPIA_TOKEN`) |
| `ingesta-nuvol.yml` | ops | tanda en paral·lel amb una matriu de runners |

Al repositori públic només hi ha d'haver workflows de producte (`ci.yml`,
`desplega.yml`, `metriques.yml` i `recull.yml`). L'adquisició s'engega des de
`ops`.

## Desplegar la web

```bash
npx wrangler login          # només el primer cop
npm run deploy
```

Projecte de Cloudflare Pages: `municipia-cat`, publicat a https://municipia.cat
(el desplegament també respon a `municipia-cat.pages.dev`, que redirigeix al
domini; vegeu `docs/domini.md`).

## Dades i privacitat

El repositori conté codi, les dades oficials dels municipis i el **text**
transcrit dels documents. No hi ha cap PDF ni cap document binari: els originals
viuen als portals d'origen i s'enllacen. De cada document es desa el hash, les
metadades i el text, per poder cercar i llegir sense redistribuir res.

El visor no desa res: el proxy `/api/pdf` fa streaming dels PDFs oficials amb una
llista blanca d'hosts.

Els documents poden contenir noms de persones (actes de ple, càrrecs electes).
Són documents públics; no s'hi afegeix cap dada que no hi sigui.

## Identitat

L'arc de mig punt és el portal; a dins, la senyera amb el camp groc i les quatre
barres. Paleta tancada —negre `#14120F`, groc `#FFCD00`, vermell `#DA121A`,
crema `#F7F3EA` i blanc—, Archivo a tot, `MUNICIPIA` al logotip i `MunicipIA`
en prosa. Els SVG i els PNG es generen amb `npm run identitat` i no s'editen a
mà; les normes d'ús (marge, mides mínimes, fons) són a `identitat/README.md`.

## Llicències

Codi sota MIT (`LICENSE`). Metadades sota CC-BY 4.0 (`LICENSE-DATA`). Els
documents originals no són nostres i conserven la llicència del portal d'origen.
