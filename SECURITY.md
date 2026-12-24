# Seguretat

MunicipIA publica documents que ja són públics. El que cal protegir no són les
dades —són públiques i ho han de seguir sent— sinó **la web, la infraestructura i
qui la visita**.

## Com informar d'un problema

Obre un avís privat a
<https://github.com/tparramon/municipia-cat/security/advisories/new> o escriu a
**municipia [arrova] parramon [punt] cat**. No obris una issue pública amb els
detalls: dona'm uns dies per arreglar-ho abans de fer-ho públic.

## Model de seguretat

- **No hi ha comptes ni sessió.** Ningú no s'hi registra i no es desa cap dada de
  qui visita la web: ni galetes de seguiment, ni analítica de tercers, ni cap
  petició a un domini que no sigui el nostre.
- **El que es publica és el que ja és públic**: documents dels portals de
  transparència, enllaçats sempre a la seva font oficial. Si un document és una
  dada personal que no hauria de ser pública, l'error és de l'ajuntament que
  l'ha publicat: aquí s'hi enllaça, no s'hi afegeix res.
- **Un sol projecte.** Aquesta web no comparteix base de dades, magatzem ni
  credencials amb cap altre projecte del mateix compte. Les claus de Cloudflare
  i de Supabase viuen als secrets del repositori i als del Worker, mai al codi.
- **Res de tercers al navegador.** Cap script, cap font i cap imatge de fora. El
  text dels documents es tracta com a contingut no fiable: `marked` té
  l'HTML cru desactivat i els enllaços amb esquemes perillosos (`javascript:`,
  `data:`) queden neutres. La CSP de `web/public/_headers` ho torna a barrar al
  navegador.
- **Els proxys no són oberts.** `/api/pdf` només serveix els dominis oficials
  que llisten a `lib/pdf-hosts.mjs` i `/api/pagina` només els portals de
  transparència, amb clau (`CLAU_PROXY`) perquè només l'ha de fer servir la
  ingesta. Tots dos comproven on acaba la redirecció abans de servir res.
- **Obert als cercadors i als models d'IA, a posta.** `robots.txt` permet tots
  els rastrejadors (també els d'IA, nomenats un a un) i `/llms.txt`,
  `/municipi/<ine>.md` i `/.well-known/municipia.json` donen el corpus en text
  pla. No hi ha res privat a protegir-hi: és el propòsit del lloc (decisió 75).

## Què fa la CI

- `npm test` a cada pull request.
- Secret scanning i push protection activats al repositori.
- Alertes de Dependabot per a les dependències.
- El token per defecte dels workflows és de **només lectura**: cada workflow
  demana explícitament el que necessita, i cap no pot aprovar pull requests.
- Abans de desplegar es comprova que el bundle no passi dels límits de Pages i
  que no hi hagi cap fitxer de més de 25 MiB.

## Fora d'abast

- Els portals dels ajuntaments (el seu programari és seu).
- L'Allotjament: Cloudflare. Si hi ha un incident a la plataforma, no el podem
  arreglar des d'aquí.
- L'exactitud del text transcrit: és un problema de qualitat, no de seguretat.
  Si una transcripció és dolenta, obre una issue normal.
