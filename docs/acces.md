# Accés i plans

Aquest document defineix el model d'accés de MunicipIA i els paràmetres tècnics
que caldrà aplicar quan s'activin els comptes. La web, el text pla i les API es
preparen perquè la capa pública i els nivells amb compte convisquin sense
canvis d'arquitectura.

La pàgina pública que resumia el model (`/plans`) es va retirar de la web
mentre els comptes no existeixin. El text es conserva a `docs/roadmap.md` per
tornar-lo a publicar quan s'activi el model.

## Per què hi haurà comptes

El projecte es sosté amb la feina de recollir, transcriure i mantenir el corpus.
L'objectiu és que la part que serveix per decidir (saber com està un ajuntament,
què publica i què li falta) sigui de consulta lliure, i que l'accés ampli a
l'arxiu històric i a les eines de treball sostingui el projecte.

Tres regles que no es volen trencar:

1. **Les mètriques sempre són públiques.** Cobertura, frescor, lectura, fonts,
   plens, planejament i estadístiques del corpus no es tanquen mai darrere d'un
   compte: són la porta d'entrada i la manera de dir la veritat sobre les dades.
2. **La finestra recent és de consulta lliure.** Els documents dels últims 6
   mesos es poden llegir i cercar sense compte. L'històric complet s'amplia amb
   compte.
3. **La font oficial mana.** Cada document enllaça el PDF original de
   l'ajuntament o de la Generalitat, que continua sent públic al seu portal.
   MunicipIA no és la font d'un document que no és seu.

## Nivells d'accés

| Nivell | Què inclou |
|---|---|
| Públic (sense compte) | Directori dels 947 municipis, mètriques i estadístiques, cercador, documents dels últims 6 mesos, ordenances fiscals i planejament vigent, text pla per a agents |
| Compte | Tot l'anterior, finestra de 12 mesos, municipis i seccions desades, alertes de novetats i historial de cerques |
| Professional | Històric complet des del 2019, exportacions (CSV, JSON, markdown), comparatives, cerca avançada i API amb clau |
| Entitats i mitjans | Accés complet per a tot l'equip, exportacions en bloc, integracions i acord de servei |

El llindar de 6 mesos per a la capa pública i el de 12 mesos per al compte són
paràmetres de producte, no dades fixes: es defineixen en un sol lloc quan
s'implementi. Les condicions comercials dels nivells professional i d'entitats
no formen part d'aquest document.

## Què significa «finestra temporal»

- La finestra es calcula sobre la **data del document** (la mateixa que fa
  servir `resum.json` i les fitxes), no sobre la data de publicació al corpus
  ni sobre la data de la revisió.
- Un document més antic que la finestra continua apareixent al catàleg i a les
  xifres del municipi (les mètriques no amaguen res), però el seu text i el
  seu PDF no es serveixen sense compte.
- El planejament urbanístic vigent i les ordenances fiscals vigents són
  informació d'utilitat immediata i es mantenen dins de la capa pública encara
  que el document tingui més de 6 mesos.

## Què queda obert per als agents d'IA

La porta de text pla (`/llms.txt`, `/text/<ine>/llms.txt`, `/text/index.json`,
`/text/<ine>/index.json`, `/municipi/<ine>.md`, feeds Atom i
`/.well-known/municipia.json`) es manté accessible per a la mateixa finestra que
la web. L'històric complet per API necessita clau, però:

- els catàlegs i les mètriques segueixen sent JSON obert;
- no es tanca `/robots.txt` ni es tallen els rastrejadors d'IA;
- el límit és del servei web, no de la llicència de les metadades i del text
  extret.

## Com s'implementaria

### Fase 1: autenticació i finestra

- El registre i la sessió viuen a Supabase Auth (el projecte propi de
  MunicipIA, vegeu `supabase/schema.sql`). No es comparteix amb cap altre
  projecte.
- El catàleg i les metadades continuen sent actius estàtics a `web/public/`. El
  **text** dels documents es serveix per una Pages Function (`/text/<ine>/<id>.md`)
  que comprova la sessió i la data del document abans de retornar-lo.
- Si el document és dins de la finestra o l'usuari no cal, es respon amb el
  mateix markdown i les mateixes capçaleres de cache que ara. Si queda fora, es
  respon `401` o una pàgina de «aquest document necessita compte» sense filtrar
  el text.
- El client (`Document.vue`, `Cerca.vue`) ja coneix la data de cada document
  pel catàleg: pot pintar el pany abans de demanar el text, sense una petició
  fallida.
- La cerca global (`/text/tothom/`) necessita una decisió: o bé s'indexa només
  la finestra pública i s'afegeix un resultat «històric amb compte», o bé es
  manté l'índex sencer i el client amaga els fragments fora de finestra.

### Fase 2: plans i permisos

- Els plans es guarden al perfil de Supabase (`plans`, `subscriptions`) i es
  comproven a la mateixa Function de text amb una taula de permisos.
- L'API amb clau del nivell professional és una Function separada
  (`/api/v1/...`) amb clau per compte i límit de peticions, no una contrasenya
  comuna.
- Les exportacions es generen al vol des de `dades/` o es precalculen per lots.

### Fase 3: entitats

- Contractes per entitat amb accés per domini de correu o per llista
  d'usuaris, i facturació anual.

## El que no es fa

- No es posa cap mur a les xifres ni al directori.
- No s'imposa cap límit de temps de lectura ni es talla el text a mitges.
- No es guarda cap dada de navegació per vendre-la ni per perfils comercials.
- No es relicencia el text: el corpus propi continua sent CC-BY 4.0.
