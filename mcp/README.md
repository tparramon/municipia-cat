# @municipia/mcp

Servidor MCP en stdio que exposa el directori dels 947 municipis de Catalunya.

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

Totes són de només lectura i retornen `markdown` o `json` segons
`response_format`.

## Test

```bash
npm test -w mcp
```

Arrenca el servidor, enllaça el client, crida les eines i comprova els
invariants bàsics.

## Quan hi hagi documents

S'afegiran eines de cerca sobre `document_chunk` a través d'una funció de la
base de dades, no consultant la taula directament.
