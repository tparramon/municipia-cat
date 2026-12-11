<picture>
  <source media="(prefers-color-scheme: dark)" srcset="identitat/logotip/logotip-horitzontal-monocrom-blanc.svg">
  <img src="identitat/logotip/logotip-horitzontal.svg" alt="MunicipIA" width="360">
</picture>

Els 947 municipis de Catalunya i, quan estigui ingerida, la documentació dels
seus portals de transparència, en un format que una persona pot llegir i un
agent pot consultar per MCP.

## Estat

Ara mateix aquest repositori és el **directori**: els 947 municipis amb les
dades oficials (comarca, província, població, superfície, web, correu, partit
judicial) i un servidor MCP que els exposa.

La ingesta de documents està a `ingest/` amb l'esquema a `supabase/schema.sql`,
encara sense executar. Res del que hi ha aquí toca altres projectes.

## Estructura

```
web/        Aplicació Vue 3 + Vite (directori públic, sense autenticació)
mcp/        Servidor MCP en stdio (@municipia/mcp)
ingest/     Canonada d'ingesta en Python (scraping + PDF a markdown)
dades/      Directori de municipis i documents transcrits, versionats
identitat/  Logotips, icones, imatge social i normes de marca
supabase/   Esquema de la base de dades
scripts/    Generadors de dades, d'identitat i de l'índex web
docs/       Arquitectura i notes
```

## Comandes

```bash
npm install                 # instal·la web i mcp
npm run dev                 # http://localhost:5173
npm run build               # build estàtic a web/dist
npm test                    # tests de dades i del MCP
npm run dades               # regenera dades/municipis.json des de la Generalitat
npm run identitat           # regenera logotips, icones i imatge social
```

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
`municipia_font`.

## Dades i privacitat

El repositori només conté codi i les dades oficials dels municipis. No hi ha
documents, ni PDFs, ni text extret. Els documents viuen als portals d'origen i
els enllacem; a la base de dades només hi va el hash, les metadades i el text
necessari per cercar.

## Llicències

Codi sota MIT (`LICENSE`). Metadades sota CC-BY 4.0 (`LICENSE-DATA`). Els
documents originals no són nostres i conserven la llicència del portal d'origen.
