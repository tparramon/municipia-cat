# Graf de fonts per municipi

`dades/portals/<slug>.yaml` diu, per a un municipi, on publica cada secció del
catàleg. No és un directori de webs: és el mapa de fonts que la ingesta ha de
llegir abans de tornar a buscar res.

El slug és el mateix que el de `dades/pagina-portal/<slug>/` i el de la URL
`https://seu-e.cat/ca/web/<slug>`. Un municipi, un fitxer.

El model i el perquè són a `docs/graf-portals.md`. Aquest fitxer és el contracte:
què és obligatori, què vol dir cada valor i com es versiona un canvi. La
plantilla comentada és `dades/portals/_esquema.yaml`; els exemples reals són
`centelles.yaml`, `balenya.yaml` i `arres.yaml`.

## Capçalera

| Camp | Obligatori | Tipus | Valor |
|---|---|---|---|
| `esquema` | sí | enter | Versió del contracte. Ara: `1`. |
| `ine` | sí | text | Codi INE de 5 dígits, amb zero a l'esquerra. Ha de coincidir amb `dades/municipis.json`. |
| `nom` | sí | text | Nom oficial. Ha de coincidir amb `dades/municipis.json`. |
| `comarca` | no | text | Surt de `dades/municipis.json`. |
| `codi_ens` | no | text | Codi de l'ens a l'AOC. Surt de `dades/codis-ens.json`. |
| `revisat` | sí | data | Última revisió del fitxer, `AAAA-MM-DD`. |
| `base` | sí | enum | `cataleg` o `cap`. Vegeu més avall. |
| `nodes` | sí | llista | Un o més nodes. |
| `arengades` | sí | llista | Pot ser buida. |
| `sense_font` | no | llista | Seccions comprovades sense cap font. |
| `notes` | no | text | Context que no cap en un camp. Pot ser un bloc `>`. |

`base: cataleg` vol dir que qualsevol secció que no surti a `arengades` ni a
`sense_font` es llegeix del catàleg: si `cataleg/transparencia.json` li assigna
un dataset, la font és aquest dataset; si no, no té font coneguda. `base: cap`
vol dir que el catàleg no s'aplica —el municipi ha sortit de l'AOC o el mapeig
no val— i que només valen les arengades.

Ordre de resolució d'una secció: arengada explícita → `sense_font` → base.

No es copia el catàleg al fitxer. Si una secció només té el dataset que li
assigna el catàleg, no cal arengada: `base: cataleg` ja ho diu. Una arengada de
`dataset` sobre una secció heretada és una confirmació datada, no una excepció.

## Nodes

| Camp | Obligatori | Valor |
|---|---|---|
| `id` | sí | Identificador curt i únic al fitxer: `aoc`, `web`, `aoc-dades`, `wayback`... |
| `tipus` | sí | `portal-aoc`, `web-municipal`, `gestiona`, `etauler`, `sede`, `dataset-aoc` o `wayback`. |
| `url` | sí | URL absoluta del node. |
| `nota` | no | Què hi ha o què hi falta. |

| Tipus | Què és |
|---|---|
| `portal-aoc` | Portal de transparència a `seu-e.cat/ca/web/<slug>`. |
| `web-municipal` | Web de l'ajuntament, amb domini propi o cedit per la diputació. |
| `gestiona` | Gestiona, Sical o un altre gestor d'expedients. |
| `etauler` | eTauler, eBando o el tauler d'edictes que faci servir. |
| `sede` | Seu electrònica pròpia, si no és la del portal. |
| `dataset-aoc` | Catàleg CKAN `dadesobertes.seu-e.cat`. Un sol node per municipi; el dataset concret va a l'arengada. |
| `wayback` | `web.archive.org`. Node de recuperació. |

## Arengades

Una arengada uneix una secció del catàleg amb el node on es publica o s'enllaça
el document.

| Camp | Obligatori | Valor |
|---|---|---|
| `seccio` | sí | Id complet d'una secció de `cataleg/transparencia.json`. |
| `node` | sí | `id` d'un node declarat. |
| `metode` | sí | `dataset`, `enllac-manual`, `crawl-web` o `wayback`. |
| `confianca` | sí | `verificat` o `deduit`. |
| `dataset` | si `metode: dataset` | Id del dataset CKAN, per exemple `agn-ag-actes-de-ple`. |
| `url` | si `enllac-manual`, `crawl-web` o `wayback` | Punt d'entrada: pàgina amb els enllaços, pàgina per on començar o instantània. En `dataset` és opcional (fitxa del dataset). |
| `comprovat` | sí | Data de la comprovació, `AAAA-MM-DD`. |
| `nota` | si `deduit`; recomanat sempre | Què s'ha vist i com es confirma. |
| `profunditat` | no | Nivells de click que es poden recórrer des de `url` (0-3, per defecte 1). Només `crawl-web`. |
| `diposits` | no | Prefixos de URL, dins d'una arengada o a l'arrel del fitxer, on el gestor desa tots els documents del web en un altre domini. Només `crawl-web`. |

| Mètode | Quan |
|---|---|
| `dataset` | El document surt d'un dataset de l'AOC, filtrat pel `codi_ens`. |
| `enllac-manual` | Una pàgina enllaça els documents a mà; no hi ha dataset. `url` és la pàgina. Si els fitxers són en un altre host, es diu a `nota`. |
| `crawl-web` | Cap pàgina del portal no els enllaça; cal recórrer el web municipal. `url` és la pàgina per on començar. |
| `wayback` | Només recuperació. `url` és la instantània. No substitueix l'arengada principal. |

Una secció pot tenir més d'una arengada: una per als documents i una altra per
al resum anual, per exemple. Si n'hi ha una de `wayback`, les altres són les
principals. Si una secció barreja hosts, es parteix en arengades o es deixa el
detall a `nota`.

### Dipòsits en un altre domini

Molts gestors municipals (Hooba, la plataforma de la Diputació de Barcelona…)
no serveixen els PDFs des del domini del web sinó des d'un altre:
`https://docs.hoobaweb.com/<id-del-web>/…` o
`https://<municipi>.webmunicipal.diba.cat/media/repository/…`. Com que són fora
de la carpeta de la pàgina, el rastrejador no els pot donar per bons si no li ho
diu el graf. Es declara amb `diposits`:

```yaml
diposits:                                  # val per a totes les arengades
  - "https://docs.hoobaweb.com/2063/"

arengades:
  - seccio: "accio-de-govern-i-normativa/normativa-plans-i-programes/ordenances-reguladores-i-reglaments"
    node: "web"
    metode: "crawl-web"
    url: "https://www.vilajuiga.cat/ca/informacio-municipal/ordenances-i-reglaments/"
    diposits:                              # o només per a aquesta arengada
      - "https://docs.hoobaweb.com/2063/ordenances/"
```

El prefix ha de ser prou llarg perquè no es barregin municipis: els gestors que
comparteixen domini hi posen un identificador de web (`/2063/`, `/2487/`).

## Seccions sense font

`sense_font` és per a les seccions que s'han mirat i no tenen cap document. No
és el mateix que una secció que no surt al fitxer: si no surt i `base: cataleg`,
manen el catàleg i les arengades; si no surt i `base: cap`, no se sap res.

| Camp | Obligatori | Valor |
|---|---|---|
| `seccio` | sí | Id de la secció. |
| `confianca` | sí | `verificat` (s'han mirat tots els nodes) o `deduit` (només els coneguts). |
| `comprovat` | sí | Data. |
| `nota` | sí | Què s'ha mirat i què falta. |

## Regles

1. Un fitxer per municipi. El nom és el slug, no l'INE.
2. `ine`, `nom` i `codi_ens` s'han de poder contrastar amb `dades/municipis.json`
   i `dades/codis-ens.json`.
3. Cada `seccio` ha d'existir a `cataleg/transparencia.json`. No s'inventen
   seccions ni s'hi posen famílies.
4. Cada `node` referenciat ha d'estar declarat. No es fa servir cap node
   implícit.
5. `verificat` vol dir que hi ha una prova: un document descarregat, una URL que
   respon 200 o un recompte a `_index.json`. La prova va a `nota`.
6. `deduit` vol dir que ho sembla però no s'ha comprovat. La `nota` diu com es
   confirmaria.
7. No es copia el catàleg. `base: cataleg` ja resol les seccions que no tenen
   res d'especial.
8. Wayback no és una font principal. Si hi ha una arengada de wayback, n'hi ha
   d'haver una altra de principal o una `nota` que expliqui per què no.
9. Cap PDF, cap text, cap dada personal. Només URLs, ids i metadades.
10. Si una font desapareix, no s'esborra l'arengada sense rastre: es marca
    `deduit`, s'afegeix wayback si hi és i s'explica a `notes`.

## Com es versiona

- Cada canvi del graf és un commit: `portals(<slug>): <què i per què>`.
- S'actualitza `revisat` i el `comprovat` de les arengades tocades. Els altres
  no es toquen.
- Si el canvi és una descoberta, la `nota` ha de portar la prova: URL, estat
  HTTP, recompte o fitxer `_index.json`.
- Si canvia el catàleg (un id de dataset o una secció), `base: cataleg` segueix
  sol; les arengades de `dataset` escrites a mà s'actualitzen al mateix commit o
  s'esborren.
- `esquema` només puja si canvia el contracte. Aleshores es canvia aquest
  README i tots els fitxers alhora.

## Com es comprova

- Que el YAML parseja:

  ```bash
  ruby -ryaml -e 'YAML.load_file(ARGV[0])' dades/portals/<slug>.yaml
  ```

- Que les URLs responen:

  ```bash
  curl -s -o /dev/null -w '%{http_code}\n' -L <url>
  ```

- Que els comptes quadren:

  ```bash
  python3 -c "import json; d=json.load(open('dades/pagina-portal/<slug>/_index.json')); print(d['resum'])"
  ```

- Que la secció existeix: buscar l'id a `cataleg/transparencia.json`.
