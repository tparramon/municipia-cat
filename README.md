<picture>
  <source media="(prefers-color-scheme: dark)" srcset="identitat/logotip/logotip-horitzontal-monocrom-blanc.svg">
  <img src="identitat/logotip/logotip-horitzontal.svg" alt="MunicipIA" width="360">
</picture>

Els 947 municipis de Catalunya i, quan estigui ingerida, la documentació dels
seus portals de transparència, en un format que una persona pot llegir i un
agent pot consultar per MCP.

## Estat

Directori dels 947 municipis amb les dades oficials (comarca, província,
població, web, correu, partit judicial) i, per als municipis ingerits, la
documentació del seu portal de transparència en text.

**Tres municipis ingerits amb la mateixa canonada:** Balenyà (08017),
Centelles (08067) i Torà (25223). La fitxa de cada municipi reprodueix l'arbre
del seu portal de transparència oficial — sis famílies, 135 seccions — i cada
secció diu què hi ha i enllaça la font. Els documents transcrits es poden
llegir en text, cercar i contrastar amb el PDF oficial al costat, pàgina a
pàgina.

| Municipi | Documents | Pàgines | Seccions amb documents | Només text de la pàgina |
|---|---|---|---|---|
| Balenyà | 698 | 12.110 | 38 | 89 |
| Centelles | 549 | 5.875 | 35 | 93 |
| Torà | 282 | 3.335 | 27 | 95 |
| **Total** | **1.929** | **21.320** | | |

La cerca de la web funciona sobre el corpus sencer (1910 documents publicats
també en text pla a `/text/`), municipi a municipi.

Les seccions sense documents no són un forat: diuen què hi ha al portal i
l'enllacen. Les de contractació hi enllacen el perfil del contractant, que no es
publica com a dada oberta.

La resta de municipis tenen fitxa i enllaç al seu portal; la ingesta s'hi anirà
estenent amb la mateixa canonada, perquè el catàleg és genèric.

## Estructura

```
web/        Aplicació Vue 3 + Vite (directori públic, sense autenticació)
mcp/        Servidor MCP en stdio (@municipia/mcp)
ingest/     Canonada d'ingesta en Python (dades obertes de l'AOC + PDF a markdown)
dades/      Directori de municipis i documents transcrits, versionats
functions/  Cloudflare Pages Functions (proxy de PDF oficials)
identitat/  Logotips, icones, imatge social i normes de marca
supabase/   Esquema de la base de dades (pla, encara no és dependència)
scripts/    Generadors de dades, d'identitat i de l'índex web
docs/       Arquitectura, decisions i cens de plataformes
```

## Comandes

```bash
npm install                 # instal·la web i mcp
npm run dev                 # http://localhost:5173
npm run build               # build estàtic a web/dist
npm test                    # tests de dades, de text i del MCP
npm run indexa              # regenera l'arbre de la web des de dades/
npm run dades               # regenera dades/municipis.json des de la Generalitat
npm run identitat           # regenera logotips, icones i imatge social
```

Ingesta d'un municipi (Python 3.13 amb `uv`):

```bash
cd ingest
uv run python -m municipia.cli cataleg        # que sap llegir, i d'on
uv run python -m municipia.cli estat 08017    # que hi ha, ara mateix
uv run python -m municipia.cli sincronitza 08017 --reintenta
```

## Recopilació en local (els runners de casa)

Per fer l'escombrat gran (els ~815 municipis de menys de 10.000 habitants) es
fa servir la màquina de casa, que el portal deixa llegir sense proxies. **No
s'instal·la res al sistema**: ni dimonis ni `launchd` ni cap servei. Tot viu
dins del repositori i l'arrenques tu:

```bash
npm run recull            # engega la recopilació (3 workers, Ctrl-C per parar)
npm run recull:estat      # quants municipis falten i quins són els següents
npm run recull:atura      # atura-ho net (si el vas deixar en segon pla)
```

Què fa mentre corre:

- Agafa municipis de la cua (`scripts/cua.mjs`, de més petit a més gran),
  reservant-los amb un `mkdir` atòmic perquè els workers no es trepitgin.
- Per a cada municipi: `sincronitza` (datasets de l'AOC) i `pagines` (text de
  les 135 pàgines del portal i documents enllaçats a mà).
- Cada 20 minuts regenera els derivats (`indexa`, `publica`, `cerca`,
  `estadistiques`), fa **commit** de `dades/` i, com a molt cada 30 minuts,
  **push** a `main`. El workflow `Desplega` publica el que arriba.
- Si un municipi no publica res a seu-e, s'anota a `dades/ingesta-errors.json` i
  no es reintenta sol.
- Es pot aturar i reprendre quan vulguis: l'estat és a `dades/`. Un municipi que
  quedés a mitges es refà sencer la propera vegada.

Es pot ajustar per variables d'entorn:

```bash
WORKERS=4 npm run recull                       # més paral·lel
PUBLICA_MINUTOS=10 npm run recull              # commits més sovints
PUSH_MINUTOS=0 npm run recull                  # push a cada commit
```

Tot el que genera (log, pid, marques de push) va a `.ingesta/`, que no es
versiona. Log: `.ingesta/ingesta.log`; un fitxer per municipi a
`.ingesta/<ine>.log`.

### I des del núvol, quan convingui

- `Ingesta al núvol` (`.github/workflows/ingesta-nuvol.yml`): tanda puntual en
  paral·lel amb una matriu de runners. Es llança a mà i admet lots; llegeix els
  portals pel proxy `/api/pagina` perquè els runners no hi poden anar directes.
- `Ingesta` (`.github/workflows/ingesta.yml`): un o uns quants municipis per codi
  INE.
- `Desplega` (`.github/workflows/desplega.yml`): cada push a `main` i cada 12
  hores, reconstrueix els derivats, passa els tests i publica a Cloudflare Pages.

## Desplegar la web

```bash
npx wrangler login          # només el primer cop
npm run deploy
```

Projecte de Cloudflare Pages: `municipia`, publicat a
https://municipia-14b.pages.dev

## MCP

```bash
npm run mcp
```

Configuració per a un client MCP:

```json
{
  "mcpServers": {
    "municipia": {
      "command": "node",
      "args": ["/ruta/a/municipia-cat/mcp/server.js"]
    }
  }
}
```

Eines: `municipia_cercar`, `municipia_municipi`, `municipia_comarques`,
`municipia_font`, `municipia_portal`, `municipia_documents`, `municipia_document`,
`municipia_taula` i `municipia_cerca_documents`.

## Text pla per a agents

El mateix corpus que serveix la web es publica com a fitxers de text, sense
autenticació i sense JavaScript. Surt de `dades/` amb `npm run publica` (el
desplegament i la ingesta ja el generen sols). Les URLs surten del domini de
producció; si un dia hi ha domini propi, es canvia amb `SITE_URL=https://...`.

- `https://municipia-14b.pages.dev/llms.txt` — mapa del corpus per a un agent.
- `https://municipia-14b.pages.dev/text/index.json` — municipis disponibles.
- `https://municipia-14b.pages.dev/text/<ine>/index.json` — catàleg del municipi: una
  entrada per document amb títol, data, secció del portal, URL oficial i camí
  del text.
- `https://municipia-14b.pages.dev/text/<ine>/<id>.md` — el text, en markdown amb
  frontmatter de procedència. El serveix una Pages Function a partir dels `.md`
  versionats a `dades/`, amb la cache d'edge al davant.

Cada fitxer enllaça el document oficial; aquí no s'allotja cap PDF. El text no
es copia dins del desplegament: Cloudflare Pages admet 20.000 fitxers per
desplegament i el corpus en tindria molts més.

La web té una **cerca** (`/cerca`) que baixa un índex invertit per municipi
(generat amb `npm run cerca`) i resol les consultes al navegador, sense cap
servei ni autenticació.

## Dades i privacitat

El repositori conté codi, les dades oficials dels municipis i el **text**
transcrit dels documents. No hi ha cap PDF ni cap document binari: els originals
viuen als portals d'origen i s'enllacen. De cada document es desa el hash, les
metadades i el text, per poder cercar i llegir sense redistribuir res.

El visor no desa res: el proxy `/api/pdf` fa streaming dels PDFs oficials amb una
llista blanca d'hosts.

Els documents poden contenir noms de persones (actes de ple, càrrecs electes).
Són documents públics; no s'hi afegeix cap dada que no hi sigui.

## Llicències

Codi sota MIT (`LICENSE`). Metadades sota CC-BY 4.0 (`LICENSE-DATA`). Els
documents originals no són nostres i conserven la llicència del portal d'origen.
