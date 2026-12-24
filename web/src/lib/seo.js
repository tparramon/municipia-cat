// Metadades SEO pures (issue #70).
//
// Les fan servir tres llocs: el router (títol i descripció a cada navegació),
// les vistes (quan ja saben el nom del municipi o de la secció) i la Pages
// Function de `/municipi/:ine`, que injecta el títol, l'Open Graph i el JSON-LD
// a l'HTML abans que el JavaScript s'executi. Tot és text pla perquè els tests
// el puguin comprovar sense navegador.

export const ORIGEN = 'https://municipia.cat'
export const MARCA = 'MunicipIA'

export const DESCRIPCIO_BASE =
  'Els 947 municipis de Catalunya amb la documentació que publica cada ajuntament en text cercable: plens, pressupostos, ordenances i planejament urbanístic, amb l’enllaç a la font oficial.'

function formata(numero) {
  return new Intl.NumberFormat('ca-ES').format(Number(numero) || 0)
}

// Metadades d'una fitxa de municipi a partir de l'entrada de `dades/seo.json`.
export function metadadesMunicipi(entrada) {
  if (!entrada) return null
  const lloc = entrada.comarca ? `${entrada.nom} (${entrada.comarca})` : entrada.nom
  const title = `${lloc}: documents de l’ajuntament · ${MARCA}`
  const url = `${ORIGEN}/municipi/${entrada.ine}`
  const documents = Number(entrada.documents) || 0
  const description = documents
    ? `Documents publicats per l’Ajuntament de ${entrada.nom}${entrada.comarca ? ` (${entrada.comarca})` : ''} en text cercable: plens, pressupostos, ordenances i planejament. ${formata(documents)} documents a ${formata(entrada.seccions)} seccions del portal de transparència.`
    : `Fitxa de ${lloc}: el portal de transparència, les fonts de dades i què s’hi ha pogut llegir. Encara no hi ha cap document transcrit.`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'GovernmentOrganization',
    name: `Ajuntament de ${entrada.nom}`,
    alternateName: entrada.nom,
    url,
    address: {
      '@type': 'PostalAddress',
      addressLocality: entrada.nom,
      addressRegion: entrada.comarca ?? entrada.provincia ?? 'Catalunya',
      addressCountry: 'ES',
    },
    subjectOf: {
      '@type': 'Dataset',
      name: `Documentació pública de ${entrada.nom} a ${MARCA}`,
      description,
      url,
      isAccessibleForFree: true,
      license: 'https://creativecommons.org/licenses/by/4.0/',
      creator: { '@type': 'Organization', name: MARCA, url: ORIGEN },
    },
  }
  if (entrada.poblacio) jsonLd.populationTotal = entrada.poblacio

  return {
    title,
    description,
    url,
    canonical: url,
    og: {
      'og:title': title,
      'og:description': description,
      'og:url': url,
      'og:type': 'profile',
    },
    jsonLd,
  }
}

// Metadades genèriques per a la navegació de la SPA, sense dades carregades.
export function metadadesRuta(ruta) {
  const nom = ruta?.name ?? null
  switch (nom) {
    case 'llistat':
      return {
        title: `${MARCA} · Els 947 municipis de Catalunya`,
        description: DESCRIPCIO_BASE,
        noindex: false,
      }
    case 'cerca':
      return {
        title: `Cerca dins del text dels ajuntaments · ${MARCA}`,
        description:
          'Cerca paraules i noms dins del text dels documents dels ajuntaments de Catalunya: actes de ple, pressupostos, ordenances i planejament.',
        noindex: false,
      }
    case 'dades':
      return {
        title: `Com està el corpus dels ajuntaments · ${MARCA}`,
        description:
          'Xifres del corpus de MunicipIA: cobertura dels portals de transparència, frescor de les dades, lectura dels documents, fonts i planejament urbanístic.',
        noindex: false,
      }
    case 'agents':
      return {
        title: `MunicipIA per a agents d’IA`,
        description:
          'Text pla, sense autenticació, de la documentació dels ajuntaments de Catalunya: catàlegs, documents en markdown i llms.txt.',
        noindex: false,
      }
    case 'ordenances-fiscals':
      return {
        title: `Ordenances fiscals dels municipis de Catalunya · ${MARCA}`,
        description:
          'Qui té publicada cada ordenança fiscal (IBI, IAE, IVTM, ICIO, taxes i preus públics) als portals de transparència.',
        noindex: false,
      }
    case 'municipi':
    case 'seccio':
    case 'document':
      return {
        title: `Fitxa del municipi · ${MARCA}`,
        description: DESCRIPCIO_BASE,
        noindex: false,
      }
    case 'plens':
      return {
        title: `Plens i òrgans de govern · ${MARCA}`,
        description:
          'Cronologia de les sessions del Ple i dels òrgans de govern d’un municipi, amb el mínim legal de sessions.',
        noindex: false,
      }
    default:
      return { title: `${MARCA} · Els 947 municipis de Catalunya`, description: DESCRIPCIO_BASE, noindex: false }
  }
}

// Etiquetes que la Pages Function injecta a l'HTML de `/municipi/:ine`.
// Es retornen com a text perquè es puguin provar soltes.
export function etiquetesSeo(metadades) {
  if (!metadades) return ''
  const escapa = (valor) =>
    String(valor ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
  const jsonLd = JSON.stringify(metadades.jsonLd).replace(/</g, '\\u003c')
  return [
    `<link rel="canonical" href="${escapa(metadades.canonical)}"/>`,
    `<meta property="og:url" content="${escapa(metadades.og['og:url'])}"/>`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ')
}

// Actualitza el títol, la descripció i el canonical al DOM (navegació SPA).
export function actualitzaMetadades({ title, description, url = null } = {}) {
  if (typeof document === 'undefined') return
  if (title) document.title = title
  const meta = document.head.querySelector('meta[name="description"]')
  if (meta && description) meta.setAttribute('content', description)
  if (url) {
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
    const ogUrl = document.head.querySelector('meta[property="og:url"]')
    if (ogUrl) ogUrl.setAttribute('content', url)
  }
}
