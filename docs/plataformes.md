# Plataformes

Abans d'escriure cap scraper cal saber quantes plantilles diferents hi ha de
veritat. Aquest document és el pla del cens i s'anirà omplint amb resultats.

## Hipòtesi

Els 947 municipis no fan servir 947 portals. La majoria pengen de poques
solucions compartides, i un grapat de grans tenen portal propi.

## Candidats a comprovar

| Plataforma | Senyal per detectar-lo | Cobertura esperada |
|---|---|---|
| Portal de transparència de l'AOC | domini `seu-e.cat` o plantilla `transparencia` | molt alta en municipis petits |
| Tauler d'edictes o eBando | rutes amb `ebando`, `tauler`, `anuncis` | alta |
| Gestiona / Sical | domini del gestor d'expedients | mitjana |
| Portals propis | domini municipal amb secció de transparència | baixa, però són els grans |

Les xifres de cobertura són una hipòtesi de partida, no un resultat.

## Mètode

1. Triar 20 municipis: 5 grans, 5 mitjans, 5 petits i 5 de comarques diferents.
2. Per a cadascun, obrir la web oficial i localitzar el portal de transparència.
3. Anotar: plataforma, URL base, si la llista de documents és HTML o té API, i
   si els PDFs tenen capa de text.
4. Repetir fins que les noves mostres no aportin cap plataforma nova.

## Què cal anotar de cada plataforma

- Com s'obté la llista de documents (HTML, JSON, sitemap, API).
- Si hi ha paginació i com es recorre.
- Si el hash del PDF és estable entre descàrregues.
- Si els documents tenen data de publicació i títol llegibles.
- Si hi ha `robots.txt` i quins límits demana.

## Criteri per dir que el cens s'ha acabat

Quan 10 municipis seguits no aportin cap plataforma nova. Aleshores, el nombre
de scrapers a escriure és el nombre de files de la taula, no 947.

## Resultats (parcials, desembre de 2026)

El cens no s'ha tancat, però la pràctica ja ha respost la pregunta principal:

- **La plataforma de l'AOC (seu-e) cobreix la major part del país.** 944
  municipis dels 947 s'han ingerit amb la mateixa canonada —l'API CKAN de dades
  obertes i les 135 pàgines del portal—, sense cap scraper per municipi. El
  `CODI_ENS` és l'única cosa que canvia.
- **El que no és al portal és a la web municipal.** Hi ha 75 fitxers de graf de
  fonts a `dades/portals/` amb arengades `dataset`, `enllac-manual`, `crawl-web`
  i `wayback` (71 fan servir `crawl-web`). Les arengades `crawl-web` són el que
  cobreix els ajuntaments que pengen els PDFs a la seva web de sempre.
- **Portals propis coneguts i pendents**: Barcelona (08019), Terrassa (08279) i
  Puigcerdà (17141). No són seu-e i cal una arengada a mà per a cadascun; són
  els 3 municipis que falten per ingerir.
- **El planejament no depèn del cens**: surt del RPUC de la Generalitat i ja és
  als 947 municipis (vegeu `docs/arquitectura.md`).

El detall de les arengades és a `docs/graf-portals.md`, i el contracte dels
fitxers a `dades/portals/README.md`. El que falta és ampliar el graf municipi a
municipi, no escriure 947 scrapers.
