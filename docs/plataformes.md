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

## Resultats

Pendent. S'aniran afegint aquí a mesura que es faci el cens.
