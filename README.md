<picture>
  <source media="(prefers-color-scheme: dark)" srcset="identitat/logotip/logotip-horitzontal-monocrom-blanc.svg">
  <img src="identitat/logotip/logotip-horitzontal.svg" alt="MunicipIA" width="360">
</picture>

Els 947 municipis de Catalunya amb la documentació que publiquen els seus ajuntaments, en text: llegible per una persona, citable per un agent i sempre amb l'enllaç a la font oficial al costat.

Aquest repositori és **la web i el corpus**: la informació, la seva estructura i la manera com es presenta. El programa que l'extreu, el fa créixer i el manté (ingesta, OCR, cua de municipis, crawler del RPUC, recull diari) viu a [`tparramon/municipia-cat-ops`](https://github.com/tparramon/municipia-cat-ops).

## Què és

Les administracions publiquen en PDF, i els PDF no es poden cercar ni copiar bé. MunicipIA en transcriu el text, el lliga a la seva font oficial i el deixa en una estructura igual per a tots els municipis: sis famílies i 135 seccions del portal de transparència, més el planejament urbanístic del RPUC, que hi és a tots els 947.

- **Text, no resum.** La transcripció és literal, amb marques de pàgina per contrastar-la amb l'original.
- **Font oficial a cada document.** Aquí no s'allotja cap PDF: els originals són dels ajuntaments i de la Generalitat i cada entrada hi enllaça.
- **Llegible per la IA.** Text pla a `/text/`, `llms.txt`, catàlegs JSON i canals Atom, amb la font oficial a cada entrada.

## Estat

| Què | Abast | Xifra |
|---|---|---|
| Municipis amb documents del portal de transparència | 944 de 947 | 398.989 documents · 5.833.792 pàgines |
| Municipis amb planejament del RPUC | 947 de 947 | 14.931 expedients · 210.832 documents · 76.144 amb text |
| Municipis amb pla propi vigent (NNSS o POUM) | 942 de 947 | els 5 restants els cobreix un pla plurimunicipal |

Xifres del 24 de desembre de 2026. El recompte viu és a `web/public/dades/estadistiques.json`, que genera `npm run estadistiques` i alimenta la portada i `/dades`.

## Estructura

```
web/        Vue 3 + Vite: directori públic, fitxes i cercador
dades/      municipis.json i documents transcrits, versionats
functions/  Pages Functions: proxy de PDF, /text/ i SEO de /municipi/:ine
identitat/  Logotips, icones, imatge social i normes de marca
scripts/    Derivadors: índex web, text pla, cerca, estadístiques, identitat
cataleg/    Catàleg de les 135 seccions del portal i de les ordenances fiscals
supabase/   Esquema de la base de dades (pla, encara no és dependència)
docs/       Arquitectura, decisions, domini, accés i plans, cua d'OCR
tests/      Tests de dades, text, cerca, SEO i esquemes
```

El motor d'adquisició i manteniment viu al repositori d'operació **`tparramon/municipia-cat-ops`**. Aquí només hi ha el que cal per servir i construir el producte.

## Comandes

```bash
npm install                 # instal·la la web i les eines de build i de test
npm run dev                 # http://localhost:5173
npm test                    # tests de dades, text, cerca, portal, SEO i esquemes
npm run build               # build estàtic a web/dist (dades i text són actius, no bundle)
npm run deploy              # derivats, build i publicació a Cloudflare Pages
```

Derivadors (tots parteixen de `dades/` i es poden tornar a executar sempre):

```bash
npm run indexa              # arbre i catàleg de la web (web/public/dades/)
npm run publica             # text pla per a agents: /text/, llms.txt, sitemap
npm run cerca               # índex de cerca de cada municipi (incremental)
npm run cerca:global        # índex de cerca de tot el corpus
npm run estadistiques       # xifres de la portada, /dades i /agents
npm run identitat           # logotips, icones i imatge social
```

A la CI els derivats van partits: `npm run deriva:rapid` (`indexa`, `publica` i `estadistiques`, 2-3 min en local) i `npm run deriva:metriques` (`cerca` i `cerca:global`, en paral·lel dins el mateix runner).

## Workflows

| Workflow | Quan | Què fa |
|---|---|---|
| `ci.yml` | pull request i push a `main` (fora de `dades/` i `docs/`) | checkout parcial, `npm ci`, tests i build |
| `valida-dades.yml` | canvis a `dades/` | checkout parcial i valida els esquemes dels fitxers que canvien |
| `desplega.yml` | push a `main` i a mà | `deriva:rapid`, build i desplegament; reaprofita la cau `cerca-complet-v3-` i, si no hi és, refà els índexs de cerca i la desa |
| `cerca-municipis.yml` | cada 6 h (minut 15) | cerca incremental per municipi; desa la cau `cerca-municipis-` |
| `cerca-global.yml` | cada 6 h (minut 45) | cerca global i cau `cerca-complet-v3-`; en acabar demana un desplegament |
| `recull.yml` | cada 20 min i push a `dades` | posa `dades` al dia amb `main` i obre o actualitza la pull request |

L'adquisició (`ingesta.yml`, `ingesta-nuvol.yml`) viu al repositori d'operació. El detall de per què cada workflow fa una sola cosa és a la decisió 85 de `docs/decisions.md`.

## Per a agents d'IA

MunicipIA no és un servidor MCP ni un xat: és un corpus en text pla pensat perquè el pugui llegir qualsevol model de llenguatge. Agent o persona, comença per `AGENTS.md` o per `https://municipia.cat/llms.txt`.

- `https://municipia.cat/llms.txt` — mapa del corpus.
- `https://municipia.cat/.well-known/municipia.json` — adreces d’accés, formats, llicència i com citar.
- `https://municipia.cat/text/index.json` — municipis disponibles.
- `https://municipia.cat/text/<ine>/llms.txt` — resum del municipi per a un model.
- `https://municipia.cat/text/<ine>/index.json` — catàleg del municipi amb la URL oficial de cada document.
- `https://municipia.cat/text/<ine>/<id>.md` — el text, en markdown amb frontmatter de procedència.
- `https://municipia.cat/municipi/<ine>.md` — la fitxa del municipi en markdown.
- `https://municipia.cat/dades/<slug>/novetats.xml` — canal Atom de novetats (i un per comarca).

`robots.txt` obre el lloc a tots els cercadors i nomena els rastrejadors d'IA. Si una petició automàtica rep un 403 amb `error code: 1010`, és la protecció de `pages.dev` i no el corpus: demana-ho al domini `municipia.cat` amb un `User-Agent` identificatiu.

## Accés

MunicipIA separa una capa pública de consulta (directori, xifres, cerca i documentació recent) dels nivells amb compte, pensats per seguir municipis, recuperar historial i exportar dades. El model és a `/plans` i a `docs/acces.md`.

## Desplegar

Projecte de Cloudflare Pages `municipia-cat`, publicat a https://municipia.cat (i `municipia-cat.pages.dev`, que redirigeix al domini). En local, `npx wrangler login` el primer cop i `npm run deploy`.

## Dades i privacitat

El repositori conté codi, les dades oficials dels municipis i el text transcrit dels documents. No hi ha cap PDF ni cap document binari. El visor no desa res: el proxy `/api/pdf` fa streaming amb una llista blanca d'hosts. Els documents poden contenir noms de persones; són documents públics i no s'hi afegeix cap dada que no hi sigui.

## Identitat i llicències

L'arc de mig punt és el portal; a dins, la senyera amb el camp groc i les quatre barres. Paleta tancada —negre `#14120F`, groc `#FFCD00`, vermell `#DA121A`, crema `#F7F3EA` i blanc—, Archivo a tot, `MUNICIPIA` al logotip i `MunicipIA` en prosa. Els SVG i els PNG es generen amb `npm run identitat` i no s'editen a mà; les normes d'ús són a `identitat/README.md`.

Codi sota MIT (`LICENSE`). Metadades sota CC-BY 4.0 (`LICENSE-DATA`). Els documents originals no són nostres i conserven la llicència del portal d'origen.
