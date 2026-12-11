# Arquitectura

## Principi

Els ajuntaments publiquen en portals de transparència que són difícils de
cercar. MunicipIA no els substitueix: en llegeix el contingut, el converteix en
text net i el deixa consultable per persones i per agents.

## Peces

```
portals dels ajuntaments
        |
        v
   ingest (Python)          descarrega, calcula hash, extreu text
        |
        v
   Supabase (Postgres)      municipi, font, document, document_text, document_chunk
        |
        +--> web (Vue)      directori i visor
        +--> mcp (Node)     eines per a agents
```

No hi ha cap API pròpia entremig. El web llegeix Supabase amb la clau anon i
RLS de només lectura; el MCP fa el mateix. La ingesta escriu amb service_role.
Menys peces, menys coses per vigilar.

## Decisions

**No s'allotgen documents.** No hi ha cap columna binària ni cap bucket. D'un
document es guarda el hash, les metadades i el text extret. L'original sempre
s'enllaça al portal d'origen. Això estalvia emmagatzematge, evita problemes de
redistribució i fa que la font sigui sempre verificable.

**El hash mana.** Si el SHA-256 no ha canviat, el document no es torna a
descarregar ni a processar. Amb 947 municipis i una passada diària, és la
diferència entre un cost raonable i un despropòsit.

**Un scraper per plataforma.** Els ajuntaments petits comparteixen poques
plantilles de portal. Escriure un scraper per municipi no escala. Vegeu
`plataformes.md`.

**Text natiu abans que OCR.** Molts PDFs ja porten capa de text. L'OCR només
s'activa quan el text és buit o no conté paraules catalanes habituals.

**Markdown com a format de sortida.** Conserva títols i taules, gasta molt menys
que l'HTML i un agent el pot llegir sencer. El PDF es queda al portal d'origen
com a prova documental.

## Fases

1. Directori dels 947 municipis (fet).
2. Cens de plataformes sobre una mostra de 20 ajuntaments.
3. Ingesta d'una comarca sencera, de punta a punta.
4. Cerca híbrida (text complet i embeddings) i eines MCP de documents.
5. Escala a tots els municipis.

## Incompatibilitats conegudes de la font

El camp `superficie` de la font oficial té valors inconsistents (per exemple,
Barcelona apareix amb 914 hectàrees quan en té unes 10.135). Es manté al JSON
per fidelitat a la font, però no es mostra a la interfície.

## Privacitat

Els documents municipals de vegades contenen dades personals. Per això:

- Al repositori no hi va cap document ni cap text extret.
- Els fitxers de mostra per als tests han d'estar revisats i sense dades
  personals.
- Les taules `document_chunk` i `ingest_run` no són llegibles amb la clau anon.
