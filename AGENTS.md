# MunicipIA — Agent Reference

## Què és

Directori dels 947 municipis de Catalunya i, quan estigui ingerida, la
documentació dels seus portals de transparència en text consultable per persones
i per agents. En català. Sense autenticació.

## Invariants

Tres regles que no es trenquen mai:

1. **Cap document al repositori.** Ni PDFs, ni text extret, ni dumps. Només codi,
   metadades oficials dels municipis i mostres petites revisades sense dades
   personals.
2. **Cap barreja amb altres projectes.** Aquest repositori té el seu propi
   projecte de Supabase. No comparteix taules, claus ni esquemes amb res.
3. **Els documents originals no són nostres.** No es relicencien. S'enllacen.

## Estructura

```
web/        Vue 3 + Vite, directori public
mcp/        servidor MCP stdio (@municipia/mcp)
ingest/     Python, canonada d'ingesta
dades/      municipis.json generat i versionat
supabase/   schema.sql
docs/       arquitectura i cens de plataformes
scripts/    generadors
tests/      tests de node
```

## Comandes

```bash
npm install                 # instal·la web i mcp
npm run dev                 # Vite a http://localhost:5173
npm run build               # build estatic a web/dist
npm test                    # tests de dades i del MCP
npm run dades               # regenera dades/municipis.json
cd ingest && uv run python -m municipia.cli resum
```

## Convencions

- JavaScript pla, sense TypeScript. Vue 3 amb SFC i CSS amb custom properties.
- Tests amb `node --test`. El MCP es testa arrencant-lo de veritat.
- Noms de codi i de dades en català, sense accents als identificadors.
- Els textos de la interfície es tracten com a contingut de disseny: descriptius,
  en veu activa, sense farciment.

## Dades

`dades/municipis.json` es genera amb `npm run dades` a partir del dataset
`6nei-4b44` de dades obertes de la Generalitat. No s'edita a mà.

El camp `superficie` té valors inconsistents a la font i no es mostra a la
interfície. Vegeu `docs/arquitectura.md`.

## On va cada cosa

- **Feina oberta** → issues del repositori.
- **Què s'ha fet** → `git log`.
- **Per què es va decidir** → `docs/` o un ADR curt si és una decisió gran.
- **Com funciona** → aquest fitxer i `docs/arquitectura.md`.

## Propietat

Repositori públic `tparramon/municipia-cat`. L'operació i el desplegament viuen
al repositori privat `tparramon/municipia-cat-ops`.
