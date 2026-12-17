# El domini: municipia.cat

El domini es va comprar a **cdmon** (registrador) i el DNS viu a **Cloudflare**.
El lloc el serveix el projecte de Cloudflare Pages `municipia`.

```
cdmon (registrador)  →  NS a Cloudflare  →  Pages `municipia`  →  web/dist
```

| Peça | On | Valor |
|---|---|---|
| Registre del domini | cdmon | `municipia.cat`, expira el 2027-12-17 |
| Nameservers | cdmon → Cloudflare | els dos que assigna Cloudflare en afegir el lloc |
| Lloc web | Cloudflare Pages | projecte `municipia-cat`, branca de producció `main` |
| Domini personalitzat | Pages → Custom domains | `municipia.cat` (i `www` com a redirecte) |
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
5. **`www` → vèrtex.** Afegir `www.municipia.cat` com a domini personalitzat i
   una regla de redirecte 301 cap a `municipia.cat`, o un *Bulk Redirect*.
   El `canonical` de `web/index.html` apunta al vèrtex.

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

**No** s'ha de copiar el comodí `*.municipia.cat` de cdmon: és l'aparcament del
registrador i taparia qualsevol subdomini nou.

## Al codi

- `web/index.html` porta el `canonical`, l'`og:url` i l'`og:image` absoluts.
- `scripts/publica-text.mjs` genera `sitemap.xml`, `robots.txt` i `llms.txt` amb
  `SITE` (`https://municipia.cat`); per generar-los amb un altre domini,
  `SITE_URL=https://... npm run publica`.
- `web/public/_redirects` fa que `municipia-cat.pages.dev` respongui 301 cap al
  domini: dues adreces per al mateix contingut divideixen els enllaços i el
  `canonical` només pot apuntar a una.
