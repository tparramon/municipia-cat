# El domini: municipia.cat

El domini es va comprar a **cdmon** (registrador) i el DNS viu a **Cloudflare**.
El lloc el serveix el projecte de Cloudflare Pages `municipia-cat`.

```
cdmon (registrador)  →  NS a Cloudflare  →  Pages `municipia-cat`  →  web/dist
```

| Peça | On | Valor |
|---|---|---|
| Registre del domini | cdmon | `municipia.cat`, expira el 2027-12-17 |
| Nameservers | cdmon → Cloudflare | els dos que assigna Cloudflare en afegir el lloc |
| Lloc web | Cloudflare Pages | projecte `municipia-cat`, branca de producció `main` |
| Domini personalitzat | Pages → Custom domains | `municipia.cat` i `www.municipia.cat`, cadascun amb el seu certificat |
| Subdomini del projecte | Pages | `municipia-cat.pages.dev`, que **redirigeix** al domini |

## Per què el DNS és a Cloudflare i no a cdmon

Perquè el domini i el lloc visquin al mateix lloc:

- **El vèrtex no pot ser un CNAME.** A cdmon, `municipia.cat` (sense `www`) només
  pot apuntar a una IP amb un `A`. Cloudflare Pages no dona cap IP estable, així
  que amb DNS extern el domini principal hauria de ser `www.municipia.cat` i el
  vèrtex un redirecte. Amb la zona a Cloudflare, el vèrtex es resol sol.
- **El certificat i el proxy, sense passar per ningú.** Cloudflare emet el
  certificat del domini personalitzat quan el DNS ja hi és; amb DNS extern cal
  esperar la validació i no hi ha proxy.
- **Els redirectes són regles del lloc**, no del registrador.

## Passos per fer-ho (una vegada)

1. **Afegir el lloc a Cloudflare.** Dashboard → *Add a site* → `municipia.cat`
   → pla Free. Cloudflare assigna dos nameservers (`xxx.ns.cloudflare.com`).
2. **Canviar els NS a cdmon.** cdmon → *Dominios* → `municipia.cat` →
   *Nameservers* → els dos de Cloudflare. Propaga en poques hores (el TTL de
   cdmon és de 3.600 s).
3. **Recrear els registres de correu** abans o just després del canvi de NS, si
   es vol mantenir el correu del domini (vegeu més avall).
4. **Afegir el domini al projecte de Pages.** Pages → `municipia-cat` →
   *Custom domains* → `municipia.cat`. Quan la zona és al mateix compte,
   Cloudflare normalment crea el `CNAME` sol; si no ho fa (passa quan hi havia
   un `A` al vèrtex), cal afegir-lo a mà:

   | Tipus | Nom | Contingut | Proxy |
   |---|---|---|---|
   | `CNAME` | `@` | `municipia-cat.pages.dev` | Proxied |
   | `CNAME` | `www` | `municipia-cat.pages.dev` | Proxied |

   El `CNAME` del vèrtex és vàlid perquè Cloudflare en fa *flattening*; Pages no
   dona cap IP estable i un `A` no serviria. El certificat (CA Google) s'emet
   tot seguit.
5. **`www` → vèrtex.** Afegir `www.municipia.cat` com a domini personalitzat
   (cal, perquè tingui certificat propi) i una *Redirect Rule* 301 cap a
   `municipia.cat`. Totes les rutes absolutes del lloc (canonical, `og:url`,
   sitemap, JSON-LD) apunten al vèrtex. Vegeu «Al codi» més avall: `_redirects`
   no serveix per a això.

Els registres que hi havia a cdmon i que cal conservar si el correu del domini
s'ha de mantenir (si no, es poden deixar fora):

| Tipus | Nom | Valor |
|---|---|---|
| MX | `@` | `10 mail.municipia.cat` |
| A | `mail` | `134.0.13.71` |
| A | `webmail` | `134.0.13.71` |
| A | `imap` | `134.0.13.71` |
| A | `autodiscover` | `134.0.13.71` |
| A | `smtp` | `46.16.61.250` |
| TXT | `@` | `v=spf1 include:_spf.srv.cat ~all` |
| TXT | `_dmarc` | `v=DMARC1; p=quarantine; aspf=s; adkim=r` |

El correu es queda a cdmon, i això té dues conseqüències a Cloudflare que no
són òbvies:

- **Els protocols que no són HTTP no poden anar pel proxy.** `mail` (és el destí
  de l'MX), `imap`, `pop3` i `smtp` han de ser **DNS only**. Proxied resolen a
  les IPs de Cloudflare i el client de correu no hi pot connectar, perquè el
  proxy només encamina 80 i 443. `webmail` i `autodiscover` són HTTP(S) i poden
  quedar proxied.
- **L'Email Routing ha d'estar desactivat i el seu DNS esborrat.** Si la zona
  queda `synced`, Cloudflare reescriu l'MX a `_dc-mx.<hash>.municipia.cat`: el
  dashboard ensenya `mail.municipia.cat` però el que es publica és un altre
  nom. Amb `DELETE /zones/{zone}/email/routing/dns` es treuen els registres
  interns i l'MX torna a ser el que hi ha al registre.

**No** s'ha de copiar el comodí `*.municipia.cat` de cdmon: és l'aparcament del
registrador i taparia qualsevol subdomini nou.

## Al codi

- `web/index.html` porta l'`og:image` i el JSON-LD del lloc amb URLs absolutes,
  però **no** porta `canonical` ni `og:url`: són per ruta i els posa
  `web/src/lib/seo.js` en navegar (`router.afterEach`) i, per a la fitxa del
  municipi, `functions/municipi/[ine].js` a l'HTML abans de servir-lo.
- `scripts/publica-text.mjs` genera `sitemap.xml`, `sitemap-index.xml` i els
  sitemaps, `robots.txt`, `llms.txt`, `/.well-known/municipia.json` i
  `/text/<ine>/llms.txt` amb `SITE` (`https://municipia.cat`); per generar-los
  amb un altre domini, `SITE_URL=https://... npm run publica`.
- `web/public/_redirects` **només** porta la caiguda de la SPA. No hi pot haver
  els redirectes de `www` ni del subdomini del projecte: Pages no accepta
  regles per domini (`Domain-level redirects: ❌` a la documentació de
  redirects). Una regla amb la URL sencera es desa, no dona error i no
  s'aplica mai — el visitant rep el contingut. Els redirectes de domini són a
  la zona:
  - **`www` → vèrtex**: *Rules → Redirect Rules*, filtre
    `http.host eq "www.municipia.cat"`, destí dinàmic
    `concat("https://municipia.cat", http.request.uri.path)` amb la cadena de
    consulta conservada, 301.
  - **`municipia-cat.pages.dev` → vèrtex**: *Bulk Redirects*, una llista amb
    l'origen `municipia-cat.pages.dev` (només l'amfitrió exacte, sense comodí:
    els previews `<hash>.municipia-cat.pages.dev` han de continuar responent).
    És el que recomana la guia *Redirect \*.pages.dev to a custom domain*.
