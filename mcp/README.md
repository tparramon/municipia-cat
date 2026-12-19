# @municipia/mcp

Eina de desenvolupament: un servidor local en stdio que exposa, amb el protocol
MCP, el directori dels 947 municipis de Catalunya, els documents transcrits dels
seus portals de transparència i el planejament urbanístic del RPUC de la
Generalitat. Llegeix `dades/` d'un clon local.

No és el producte ni la porta per a agents: la porta és el text pla
(`/llms.txt`, `/text/`). Vegeu la decisió 58 de `docs/decisions.md`.

## Executar

```bash
npm install
npm run mcp
```

## Configuració del client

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

## Eines

| Eina | Què fa |
|---|---|
| `municipia_cercar` | Cerca per nom, comarca, província o codi INE, amb paginació |
| `municipia_municipi` | Fitxa completa d'un municipi |
| `municipia_comarques` | Comarques amb nombre de municipis i població |
| `municipia_font` | Font oficial i llicència, per citar |
| `municipia_portal` | Arbre del portal de transparència: famílies, blocs, seccions i quines tenim |
| `municipia_documents` | Documents transcrits (portal i planejament), per tipus, amb estat, pàgines i format |
| `municipia_document` | Text complet d'un document, amb marques de pàgina i finestra opcional. També dona l'URL oficial i el PDF, reconstruïts si és del RPUC |
| `municipia_taula` | Taules obertes: pressupost, plantilla, càrrecs, endeutament, PMP |
| `municipia_cerca_documents` | Cerca text dins dels documents i retorna fragments. Sense `ine` recorre el portal (el planejament, que és molt gros, només amb `ine`) |

Totes són de només lectura i retornen `markdown` o `json` segons
`response_format`.

## Com llegeixen les dades

Llegeixen directament `dades/`: `municipis.json` per al directori i
`dades/<tipus>/<municipi>/` per als documents. No cal cap base de dades ni cap
servidor.

El text d'un document pot ser llarg: `MAX_TEXT` el trunca a 40.000 caràcters. Per
llegir un document gran, `municipia_document` accepta `pagina_inici` i
`pagina_fi`, i les marques `<!-- pàgina N -->` conserven la numeració del PDF
original, així que el fragment es pot contrastar amb la font.

## Test

```bash
npm test -w mcp
```

Arrenca el servidor, enllaça el client, crida les eines i comprova els
invariants bàsics.
