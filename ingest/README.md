# Ingesta

Canonada que converteix el que publiquen els ajuntaments en text que es pot
cercar i que un agent pot llegir.

## Estat

Esquelet. Ara mateix només llegeix el directori i en fa un resum. L'extracció de
PDFs encara no està implementada.

```bash
cd ingest
uv run python -m municipia.cli resum
```

## Ordre previst

1. **Cens de plataformes.** Classificar els portals per plantilla, no per poble.
   Vegeu `docs/plataformes.md`.
2. **Descarrega.** Per a cada portal, obtenir la llista de documents i el seu
   hash SHA-256. Si el hash no ha canviat, el document no es torna a tocar.
3. **Extracció.** Primer text natiu amb PyMuPDF. Només si el text és buit o no
   conté paraules catalanes habituals, passar a OCR.
4. **Normalització.** Markdown amb capçalera de metadades i talls de mida
   raonable per a la cerca.
5. **Càrrega.** Metadades a `document`, text a `document_text`, talls i
   embeddings a `document_chunk`.

## Regla que no es trenca

Aquí no es guarden PDFs. El hash serveix per deduplicar i per verificar; el text
extret serveix per cercar; l'original sempre s'enllaça al portal d'origen.

## Extracció

Les dependències d'extracció són opcionals perquè arrosseguen models grans:

```bash
uv sync --extra extract
```

## Variables d'entorn

Vegeu `.env.example` a l'arrel. La clau de servei no surt mai del procés
d'ingesta i no s'envia mai al navegador.
