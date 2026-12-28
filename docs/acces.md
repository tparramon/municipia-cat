# Accés i plans

MunicipIA avui és completament obert: no hi ha registre, no hi ha límits i cap
fitxer de la web ni del text pla demana autenticació. Aquest document descriu el
model d'accés que es vol posar en marxa quan hi hagi comptes, perquè les
decisions de producte, de dades i d'API hi siguin coherents des del principi.

La pàgina pública que ho explica és `/plans` (`web/src/views/Plans.vue`).

## Per què hi haurà comptes

El projecte es sosté amb la feina de recollir, transcriure i mantenir el corpus.
L'objectiu és que la part que serveix per decidir (saber com està un ajuntament,
què publica i què li falta) sigui gratuïta i oberta, i que l'accés ampli a
l'arxiu històric i a les eines de treball sostingui el projecte.

Tres regles que no es volen trencar:

1. **Les mètriques sempre són obertes.** Cobertura, frescor, lectura, fonts,
   plens, planejament i estadístiques del corpus no es tanquen mai darrere d'un
   compte: són el ganxo del producte i la manera de dir la veritat sobre les
   dades.
2. **La finestra recent és gratuïta.** Els documents dels últims 6 mesos es
   poden llegir i cercar sense compte. L'històric complet és el que es paga.
3. **La font oficial mana.** Cada document enllaça el PDF original de
   l'ajuntament o de la Generalitat, que continua sent públic i gratuït al seu
   portal. MunicipIA no ven accés a un document que no és seu.

## Plans

| Pla | Preu | Què inclou |
|---|---|---|
| Obert (sense compte) | 0 € | Directori dels 947 municipis, mètriques i estadístiques, cercador, documents dels últims 6 mesos, ordenances fiscals i planejament vigent, text pla per a agents |
| Compte gratuït | 0 € | Tot l'anterior, finestra de 12 mesos, municipis i seccions desades, alertes de novetats i historial de cerques |
| Pro | De pagament | Històric complet des del 2019, exportacions (CSV, JSON, markdown), comparatives, cerca avançada i API amb clau |
| Entitats i mitjans | A mida | Accés complet per a tot l'equip, descàrrega en bloc, integracions i acord de servei |

El llindar de 6 mesos per a l'accés obert i el de 12 mesos per al compte gratuït
són paràmetres de producte, no dades fixes: es defineixen en un sol lloc quan
s'implementi.

## Què significa «finestra temporal»

- La finestra es calcula sobre la **data del document** (la mateixa que fa
  servir `resum.json` i les fitxes), no sobre la data de publicació al corpus
  ni sobre la data de la revisió.
- Un document més antic que la finestra continua apareixent al catàleg i a les
  xifres del municipi (les mètriques no amaguen res), però el seu text i el
  seu PDF no es serveixen sense compte.
- El planejament urbanístic vigent i les ordenances fiscals vigents són
  informació d'utilitat immediata i es mantenen dins de l'accés obert encara
  que el document tingui més de 6 mesos.

## Què queda obert per als agents d'IA

La porta de text pla (`/llms.txt`, `/text/<ine>/llms.txt`, `/text/index.json`,
`/text/<ine>/index.json`, `/municipi/<ine>.md`, feeds Atom i
`/.well-known/municipia.json`) es manté sense autenticació per a la mateixa
finestra que la web. L'històric complet per API necessita clau, però:

- els catàlegs i les mètriques segueixen sent JSON obert;
- no es tanca `/robots.txt` ni es tallen els rastrejadors d'IA;
- l'històric complet ja és al repositori públic de GitHub (`dades/`), que és
  CC-BY 4.0 i no es limita: el límit és de servei web, no de llicència.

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
  la finestra oberta i s'afegeix un resultat «històric amb compte», o bé es
  manté l'índex sencer i el client amaga els fragments fora de finestra.

### Fase 2: plans de pagament

- Els plans es guarden al perfil de Supabase (`plans`, `subscriptions`) i es
  comproven a la mateixa Function de text amb una taula de permisos.
- L'API amb clau per al pla Pro és una Function separada (`/api/v1/...`) amb
  clau per compte i límit de peticions, no una contrasenya comuna.
- Les exportacions es generen al vol des de `dades/` o es precalculen per lots.

### Fase 3: entitats

- Contractes per entitat amb accés per domini de correu o per llista
  d'usuaris, i facturació anual.

## El que no es fa

- No es posa cap mur a les xifres ni al directori.
- No s'imposa cap límit de temps de lectura ni es talla el text a mitges.
- No es guarda cap dada de navegació per vendre-la ni per perfils comercials.
- No es relicencia el text: el corpus propi continua sent CC-BY 4.0.
