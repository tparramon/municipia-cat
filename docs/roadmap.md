# Roadmap: accés i plans (no publicat)

Aquest document guarda la idea del model d'accés de MunicipIA (antics
`/plans` i `web/src/views/Plans.vue`) mentre no es publica. La pàgina pública
es va retirar de la web el desembre de 2026: els comptes encara no existeixen i
no té sentit anunciar-los. Quan el model s'activi, aquest text és la base per
tornar a publicar-la. Els paràmetres tècnics són a `docs/acces.md`.

## Per què hi haurà comptes

El projecte es sosté amb la feina de recollir, transcriure i mantenir el corpus.
L'objectiu és que la part que serveix per decidir (saber com està un ajuntament,
què publica i què li falta) sigui de consulta lliure, i que l'accés ampli a
l'arxiu històric i a les eines de treball sostingui el projecte.

## Tipus d'accés

| Nivell | Per a qui | Què inclou |
|---|---|---|
| Públic | Qualsevol persona | Directori dels 947 municipis de Catalunya; xifres i estat de les dades; cercador dins del text dels documents; documentació recent i ordenances vigents; text pla per a agents (llms.txt, catàlegs i canals Atom) |
| Compte | Qui vol seguir el seu municipi | Tot el que inclou l'accés públic; període més ampli de documents; municipis i seccions desades; alertes quan un ajuntament publica alguna cosa nova; historial de cerques |
| Professional | Empreses i professionals | Històric complet de documents; exportacions en CSV, JSON i markdown; comparatives entre municipis i sectors; cerca avançada i API amb clau; suport prioritari |
| Entitats | Ajuntaments, mitjans i recerca | Accés complet per a tot l'equip; exportacions de dades en bloc; integracions i actualitzacions a mida; condicions i acord de servei |

## Com funciona

La consulta bàsica ha de ser senzilla: qui vol saber com està el seu ajuntament
hi ha de poder arribar directament. El seguiment i les eines de treball
justifiquen tenir un compte.

- **Les xifres són públiques.** Cobertura, actualització, lectura, plens i
  planejament mostren l'estat real de les dades sense demanar res a canvi.
- **Els documents recents, a mà.** La documentació recent es pot llegir i
  cercar des de l'accés públic. El compte amplia el període i dona accés a
  l'històric complet.
- **La font oficial preval.** Cada document enllaça amb el PDF original de
  l'ajuntament o de la Generalitat, que continua sent públic al seu portal.
- **El text pla, per als agents.** Els catàlegs, el markdown i els canals Atom
  mantenen el mateix format i la llicència CC BY 4.0.

## Quan es publiqui

- Recuperar la pàgina `/plans` (es pot reconstruir a partir d'aquest document)
  i afegir-la a la navegació quan els comptes estiguin disponibles.
- Tornar a posar `/plans` al sitemap (`scripts/publica-text.mjs`) i a les rutes
  amb metadades (`web/src/lib/seo.js`).
- Seguir les fases d'implementació de `docs/acces.md`.
