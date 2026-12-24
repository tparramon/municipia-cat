# El graf de fonts

## Què resol

MunicipIA té un catàleg estable de 6 famílies i 135 seccions. El que canvia
entre municipis no és el catàleg: és **on** publica cada ajuntament cada
document. Centelles penja les ordenances fiscals al seu web; Balenyà les penja
al portal de l'AOC; Arres no en publica cap (d'ordenances fiscals) i les seves
pàgines només són navegació. El graf de fonts és la peça que diu, per a cada municipi i cada
secció, on s'ha de mirar i amb quina confiança.

No substitueix `dades/`: diu on buscar, no què s'hi ha trobat. Tampoc no
substitueix el catàleg: el catàleg diu quines seccions hi ha i quin dataset els
correspon; el graf diu com es resol aquell dataset en aquest municipi.

## El model

Dos nivells: nodes i arengades.

```
secció del catàleg ──arengada──> node
   (135 seccions)                portal AOC (seu-e)
                                 web municipal
                                 Gestiona / Sical
                                 eTauler / eBando
                                 sede electrònica pròpia
                                 datasets oberts de l'AOC (CKAN)
                                 Wayback Machine (recuperació)
```

Un **node** és un lloc que publica documents. Una **arengada** uneix una secció
amb un node i diu com s'hi arriba (`dataset`, `enllac-manual`, `crawl-web`,
`wayback`) i fins a quin punt ho sabem (`verificat`, `deduit`).

El fitxer és `dades/portals/<slug>.yaml`, un per municipi. El contracte complet
—camps, valors permesos i versionat— és a `dades/portals/README.md`.

### Nodes

| Tipus | Què és | Senyal |
|---|---|---|
| `portal-aoc` | Portal de transparència a `seu-e.cat/ca/web/<slug>`. | El municipi hi té pàgines i/o enllaços. |
| `web-municipal` | Web de l'ajuntament. | Domini propi o cedit per la diputació. |
| `gestiona` | Gestiona, Sical o un altre gestor d'expedients. | Rutes del gestor, perfils de contractant, seu pròpia. |
| `etauler` | eTauler, eBando o el tauler d'edictes. | Rutes amb `tauler`, `ebando`, `anuncis`. |
| `sede` | Seu electrònica pròpia. | Tràmits i registre fora del portal. |
| `dataset-aoc` | Catàleg CKAN `dadesobertes.seu-e.cat`. | `CODI_ENS` i dataset del catàleg. |
| `wayback` | `web.archive.org`. | Instantània d'una URL que ja no respon. |

Els tipus de plataforma (`gestiona`, `etauler`, `sede`) no surten
mai a les dades transcrites: si hi són, és perquè algú ho ha comprovat al web.
Les arengades que hi apunten han de portar `confianca: deduit` fins que hi hagi
una prova.

### Arengades

| Mètode | Quan es fa servir | Què hi ha a `url` |
|---|---|---|
| `dataset` | El document surt d'un dataset de l'AOC, filtrat pel `codi_ens`. | Opcional: la fitxa del dataset. |
| `enllac-manual` | Una pàgina enllaça els documents a mà; no hi ha dataset. | La pàgina que els enllaça. |
| `crawl-web` | Cap pàgina del portal no els enllaça; cal recórrer el web municipal. | La pàgina per on començar. |
| `wayback` | Només recuperació. | La instantània. |

`verificat` vol dir que hi ha una prova: un document descarregat, una URL que
respon 200 o un recompte a `_index.json`. `deduit` vol dir que ho sembla però no
s'ha comprovat, i la `nota` ha de dir com es confirmaria. La diferència no és
cosmètica: una arengada `deduit` és una tasca pendent, no una font.

Una secció pot tenir més d'una arengada. El cas típic és una secció amb
documents i amb resum anual: dues arengades al mateix dataset o una al dataset i
una altra al web. Si n'hi ha una de `wayback`, les altres són les principals;
Wayback no substitueix mai la font viva.

### La base: el catàleg no es copia

`base: cataleg` fa que qualsevol secció que no surti al fitxer es resolgui amb
`cataleg/transparencia.json`: si el catàleg li assigna un dataset, la font és
aquell dataset; si no, no té font coneguda. Així el graf no duplica 135 arengades a
cada municipi ni es queda desfasat quan canvia el catàleg.

Les arengades explícites són les desviacions: un web, un enllaç manual, una
plataforma, un wayback. Una arengada de `dataset` sobre una secció que el
catàleg ja mapeja no és una excepció: és una confirmació datada amb el recompte
del dia. Si un municipi deixa d'usar l'AOC, `base: cap` i totes les fonts han de
ser explícites.

## El planejament no és al graf, i és a posta

La secció `accio-de-govern-i-normativa/urbanisme/planejament-urbanistic` no té
arengada. No és un oblit: el planejament no el publica l'ajuntament, el registra
la Generalitat. Surt sencer del **RPUC** (`dades/planejament-rpuc/`, crawler
`rpuc.mjs` al repositori d'operació) i és igual als 947 municipis, tinguin o no
portal ingerit.

Si algun dia un ajuntament publica al seu portal un document de planejament que
el RPUC no té, això sí que seria una arengada `enllac-manual` sobre aquesta
secció. Mentre no sigui el cas, no se n'hi posa cap: una arengada aquí faria
creure que la secció depèn del portal.

## Per què és per municipi i no global

Perquè la resolució és local, encara que el catàleg sigui global.

1. **La mateixa secció viu en llocs diferents.** Centelles publica les
   ordenances fiscals al web municipal (32 PDFs) perquè la pàgina del portal és
   sense-text i el dataset només porta el resum anual. Balenyà les publica al portal,
   amb 30 enllaços a `/documents/1953261/…`. Una llista global d'URLs no pot dir
   quina de les dues coses val per a quina secció.
2. **El mateix node es llegeix de maneres diferents.** A Balenyà, les actes de
   ple surten del dataset `agn-ag-actes-de-ple` i els PDFs són a l'Acteca
   (`media.seu-e.cat/acteca/801740003/…`); les convocatòries, en canvi, són
   enllaços manuals a `/documents/1953261/…`. El mètode és local.
3. **La confiança i la data també ho són.** Un enllaç pot morir en un municipi i
   no en un altre. El graf guarda quan s'ha comprovat cada arengada, i això no
   es pot fer en una llista compartida sense barrejar municipis.

L'alternativa —una llista global d'URLs, una versió ampliada d'`urls-municipis.json`
amb tots els webs i totes les seus— diu on és el municipi, no on és cada secció.
No pot guardar el mètode, ni la confiança, ni la data; i convida a tornar a
crawlejar tot el que ja sabíem. Per això es va descartar (vegeu
`docs/decisions.md`, entrada 18).

## Com s'omple

La meitat es pot treure de les dades que ja tenim; l'altra meitat és treball de
camp. Avui no hi ha cap generador versionat en aquest repositori: el motor
d'adquisició viu a `municipia-cat-ops` i el fitxer és editorial. Es pot omplir a
mà amb els recomptes dels `_index.json` i, quan ops incorpori el generador, ha
de respectar aquest contracte i no inventar arengades.

| Què | D'on surt | Com |
|---|---|---|
| Portal i slug | `dades/urls-municipis.json` (`portal`) i `dades/pagina-portal/<slug>/_municipi.yaml` (`plataforma`) | Automàtic. |
| Web municipal | `dades/urls-municipis.json` (`web`) | Automàtic, però **`deduit`**: els 947 registres tenen `portal_verificat: false` i `revisat: null`. Cal comprovar-lo. |
| `codi_ens` | `dades/codis-ens.json` | Automàtic. |
| Datasets | `dades/<tipus>/<slug>/_index.json` (`font.datasets`, `font.seccio`) | Automàtic. És `verificat` si hi ha documents; si la carpeta no existeix, el dataset no ha donat cap fila. |
| Enllaços manuals | `dades/pagina-portal/<slug>/_index.json` (`classe: document`, `url`, `seccio`) | Automàtic. Agrupar pel prefix de la URL; si el host no és `seu-e.cat`, és una desviació cap al web o un tercer. |
| Plataformes | No surten a les dades | Manual. `deduit` fins que es comprova al web. |
| Wayback | No surt a les dades | Manual. Comprovar que la instantània conté els documents. |

El que és automàtic no vol dir que sigui cert: `urls-municipis.json` és una
llavor, no una font de veritat. Arres n'és el cas: el fitxer diu
`http://arres.ddl.net`, que no respon; el web viu és `http://www.arres.cat`. Per
això el node `web` d'Arres porta la URL comprovada i la nota del desfasament.

## Com es fa servir en una iteració nova

1. **Llegeix el graf abans de crawlejar.** `dades/portals/<slug>.yaml`. Si no
   existeix, el municipi encara no té graf: comença'l amb `base: cataleg` i les
   desviacions que coneguis.
2. **Resol cada secció** en aquest ordre: arengada explícita → `sense_font` →
   base del catàleg. No barregis una arengada `deduit` amb una de `verificat`
   com si fossin el mateix.
3. **Segueix el mètode.** `dataset`: mira el dataset; `enllac-manual`: obre la
   pàgina i baixa els enllaços; `crawl-web`: comença per la URL i busca els
   documents; `wayback`: només si la font principal falla.
4. **No tornis a crawlejar una secció `verificat`** si no estàs revalidant. Si ho
   fas, actualitza `comprovat` i digues què ha canviat.
5. **Si trobes una font nova, afegeix-hi l'arengada amb la prova.** No deixis la
   descoberta només al crawler: la propera iteració no la sabrà.
6. **Si una font ha mort, no l'esborris sense rastre.** Marca-la `deduit`, afegeix
   wayback si hi és i explica-ho a `notes`.

## Tres casos reals

| Municipi | Què hi ha | Què ensenya |
|---|---|---|
| **Centelles** (`08067`) | Ordenances fiscals al web (32 PDFs), resum anual al dataset; ordenances reguladores al dataset (46 fitxes); 4 seccions amb documents enllaçats a mà. Wayback del 2026-06-08. | Una mateixa secció pot tenir el document en un node i el resum en un altre. El portal pot ser sense-text i el dataset no ser la font dels PDFs. |
| **Balenyà** (`08017`) | Tot al portal: 258 enllaços manuals a `/documents/1953261/…`, 42 ordenances reguladores, 178 actes de l'Acteca. | El mètode mana: manual i dataset conviuen; les actes no pengen del prefix dels documents manuals. |
| **Arres** (`25031`) | 135 pàgines i 0 documents; 129 són navegació de 21 paraules. 8 seccions amb arengada de dataset i cap ordenança fiscal. | La capa de pàgines no és una font. El que no hi és s'ha de veure com a pendent (`sense_font: deduit`), no com a buit. |

Els fitxers són a `dades/portals/centelles.yaml`, `balenya.yaml` i `arres.yaml`.
Serveixen de plantilla per als altres.

## Cobertura i límits

- **Cobertura actual.** 947 municipis al directori; **944** tenen
  `dades/<tipus>/<municipi>/_municipi.yaml` i **813** tenen carpeta
  `dades/pagina-portal/<municipi>/` (2026-12-24), a més del planejament del
  RPUC, que és a tots. El graf té **75** fitxers de municipi a
  `dades/portals/` i creix amb la ingesta. No cal esperar a tenir el portal
  ingerit per escriure'l: el graf pot dir «base: catàleg» i encara no tenir
  documents.
- **El directori no és el graf.** `urls-municipis.json` té 947 files amb `portal`,
  `web`, `dogc`, `bop` i `extra`, però cap `portal_verificat` a `true` i cap
  `revisat`. És la llavor per omplir nodes, no la resposta.
- **Tercers.** Un document pot viure en un web aliè (a Centelles, un pla és a
  `osonaacciosocial.cat`). Es deixa a `nota` de l'arengada; si els tercers es
  fan habituals, es valorarà un tipus de node propi.
- **Wayback.** És recuperació, no una font principal. No s'ha comprovat cap
  instantània per a Balenyà ni Arres; això vol dir "no consta", no "no n'hi ha".
- **Sense validador.** No hi ha cap script que comprovi el graf. Les
  comprovacions són les del README: YAML, URL 200, recompte a `_index.json` i
  secció al catàleg.

## Relació amb les decisions

- **1** — La ingesta llegeix l'API CKAN, no l'HTML. El graf hi afegeix les
  excepcions que l'API no cobreix.
- **11** — Les pàgines del portal també es transcriuen. El graf diu quan una
  pàgina és font i quan només és navegació.
- **12** — Els documents enllaçats es transcriven i es dedupliquen. El graf
  agrupa aquests enllaços per node i secció.
- **18** — El graf de fonts per municipi: la decisió que aquest document descriu.
