// Metadades SEO pures (issue #70).
//
// Les fan servir tres llocs: el router (títol i descripció a cada navegació),
// les vistes (quan ja saben el nom del municipi o de la secció) i la Pages
// Function de `/municipi/:ine`, que injecta el títol, l'Open Graph i el JSON-LD
// a l'HTML abans que el JavaScript s'executi. Tot és text pla perquè els tests
// el puguin comprovar sense navegador.

import { deNom, nomMunicipi, tipografia } from './noms.js'

export const ORIGEN = 'https://municipia.cat'
export const MARCA = 'MunicipIA'

export const DESCRIPCIO_BASE =
  'Els 947 municipis de Catalunya amb la documentació que publica cada ajuntament, en text que es pot cercar: plens, pressupostos, ordenances i planejament urbanístic, amb l’enllaç a la font oficial.'

function formata(numero) {
  return new Intl.NumberFormat('ca-ES').format(Number(numero) || 0)
}

// El nom amb l'article i, entre parèntesis, la comarca: «L’Escala (Alt Empordà)».
function llocDe(entrada) {
  const nom = nomMunicipi(entrada.nom, entrada.ine, { inici: true })
  return entrada.comarca ? `${nom} (${tipografia(entrada.comarca)})` : nom
}

// Metadades d'una fitxa de municipi a partir de l'entrada de `dades/seo.json`.
export function metadadesMunicipi(entrada) {
  if (!entrada) return null
  const lloc = llocDe(entrada)
  const ajuntament = `Ajuntament ${deNom(entrada.nom, entrada.ine)}`
  const title = `${lloc}: documents de l’ajuntament · ${MARCA}`
  const url = `${ORIGEN}/municipi/${entrada.ine}`
  const documents = Number(entrada.documents) || 0
  const description = documents
    ? `Documents que publica l’${ajuntament}${entrada.comarca ? ` (${tipografia(entrada.comarca)})` : ''}, en text que es pot cercar: plens, pressupostos, ordenances i planejament. ${documents === 1 ? '1 document' : `${formata(documents)} documents`} amb l’enllaç a la font oficial.`
    : `Fitxa de ${lloc}: el portal de transparència, les fonts de dades i què s’hi ha pogut llegir. Encara no hi ha cap document amb text.`

  const base = `${ORIGEN}/text/${entrada.ine}`
  const sameAs = [...new Set([entrada.portal, entrada.web].filter(Boolean))]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'GovernmentOrganization',
    '@id': `${url}#organitzacio`,
    name: ajuntament,
    alternateName: entrada.nom,
    identifier: { '@type': 'PropertyValue', propertyID: 'INE', value: String(entrada.ine) },
    url,
    ...(sameAs.length ? { sameAs } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: entrada.nom,
      addressRegion: entrada.comarca ?? entrada.provincia ?? 'Catalunya',
      addressCountry: 'ES',
    },
    subjectOf: {
      '@type': 'Dataset',
      '@id': `${url}#dades`,
      name: `Documentació pública ${deNom(entrada.nom, entrada.ine)} a ${MARCA}`,
      description,
      url: `${base}/index.json`,
      isAccessibleForFree: true,
      license: 'https://creativecommons.org/licenses/by/4.0/',
      inLanguage: 'ca',
      creator: { '@type': 'Organization', name: MARCA, url: ORIGEN },
      publisher: { '@type': 'Organization', name: MARCA, url: ORIGEN },
      spatialCoverage: {
        '@type': 'Place',
        name: entrada.nom,
        ...(entrada.comarca
          ? { containedInPlace: { '@type': 'AdministrativeArea', name: entrada.comarca } }
          : {}),
      },
      keywords: ['transparència', 'ajuntament', 'documents públics', 'plens', 'pressupostos', 'ordenances', 'planejament urbanístic', entrada.nom, entrada.comarca].filter(Boolean),
      ...(entrada.actualitzat ? { dateModified: entrada.actualitzat } : {}),
      distribution: [
        {
          '@type': 'DataDownload',
          name: `Catàleg de documents ${deNom(entrada.nom, entrada.ine)} en JSON`,
          encodingFormat: 'application/json',
          contentUrl: `${base}/index.json`,
        },
        {
          '@type': 'DataDownload',
          name: `Resum ${deNom(entrada.nom, entrada.ine)} per a models de llenguatge`,
          encodingFormat: 'text/plain',
          contentUrl: `${base}/llms.txt`,
        },
        {
          '@type': 'DataDownload',
          name: `Fitxa ${deNom(entrada.nom, entrada.ine)} en markdown`,
          encodingFormat: 'text/markdown',
          contentUrl: `${ORIGEN}/municipi/${entrada.ine}.md`,
        },
      ],
    },
  }
  if (entrada.poblacio) jsonLd.populationTotal = entrada.poblacio

  return {
    title,
    description,
    url,
    canonical: url,
    ine: String(entrada.ine),
    og: {
      'og:title': title,
      'og:description': description,
      'og:url': url,
      'og:type': 'profile',
    },
    jsonLd,
  }
}

// La fitxa del municipi en markdown, per a `/municipi/<ine>.md` (decisió 75).
// És el mateix contingut que la pàgina, però llegible per un agent que no
// executa JavaScript i sense haver de demanar cap JSON.
export function municipiMarkdown(entrada) {
  if (!entrada) return null
  const url = `${ORIGEN}/municipi/${entrada.ine}`
  const lloc = llocDe(entrada)
  const docs = Number(entrada.documents) || 0
  const linies = [
    `# ${lloc}`,
    '',
    `> Documentació pública de l’Ajuntament ${deNom(entrada.nom, entrada.ine)} en text pla, publicada per ${MARCA}.`,
    '',
    `- Municipi: ${nomMunicipi(entrada.nom, entrada.ine, { inici: true })}`,
    `- Codi INE: ${entrada.ine}`,
    ...(entrada.comarca ? [`- Comarca: ${tipografia(entrada.comarca)}`] : []),
    ...(entrada.provincia ? [`- Província: ${entrada.provincia}`] : []),
    ...(entrada.poblacio ? [`- Població: ${formata(entrada.poblacio)}`] : []),
    ...(entrada.portal ? [`- Portal de transparència: ${entrada.portal}`] : []),
    ...(entrada.web ? [`- Web municipal: ${entrada.web}`] : []),
    `- Documents amb text: ${formata(docs)}`,
    ...(entrada.seccions ? [`- Seccions del portal: ${formata(entrada.seccions)}`] : []),
    ...(entrada.amb_dades ? [`- Seccions amb contingut: ${formata(entrada.amb_dades)}`] : []),
    ...(entrada.actualitzat ? [`- Últim document: ${entrada.actualitzat}`] : []),
    ...(entrada.revisat ? [`- Última revisió: ${entrada.revisat}`] : []),
    '',
    '## Com llegir-ho',
    '',
    `- Catàleg complet en JSON: ${ORIGEN}/text/${entrada.ine}/index.json`,
    `- Resum del municipi en text pla: ${ORIGEN}/text/${entrada.ine}/llms.txt`,
    `- Cada document, en markdown: ${ORIGEN}/text/${entrada.ine}/<id>.md`,
    `- Fitxa web: ${url}`,
    `- Aquesta fitxa, en markdown: ${url}.md`,
    ...(entrada.slug
      ? [
          `- Novetats (Atom): ${ORIGEN}/dades/${encodeURIComponent(entrada.slug)}/novetats.xml`,
          `- Estat de les dades: ${ORIGEN}/dades/${encodeURIComponent(entrada.slug)}/estat.json`,
        ]
      : []),
    `- Guia general: ${ORIGEN}/llms.txt`,
    `- Adreces d’accés i llicència: ${ORIGEN}/.well-known/municipia.json`,
    '',
    '## Com citar',
    '',
    `${MARCA}, «${lloc}», ${url}, CC BY 4.0. La font oficial és el document enllaçat a cada entrada.`,
    '',
  ]
  return linies.join('\n')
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
        title: `Estat de les dades · ${MARCA}`,
        description:
          'Xifres de MunicipIA: cobertura dels portals de transparència, actualització de les dades, lectura dels documents, fonts i planejament urbanístic.',
        noindex: false,
      }
    case 'agents':
      return {
        title: `MunicipIA per a agents d’IA`,
        description:
          'Text pla de la documentació dels ajuntaments de Catalunya: catàlegs, documents en markdown, llms.txt per municipi, canals Atom i adreces d’accés.',
        noindex: false,
      }
    case 'ordenances-fiscals':
      return {
        title: `Ordenances fiscals dels municipis de Catalunya · ${MARCA}`,
        description:
          'Quines ordenances fiscals té publicades cada municipi (IBI, IAE, IVTM, ICIO, taxes i preus públics) als portals de transparència.',
        noindex: false,
      }
    case 'plans':
      return {
        title: `Accés · ${MARCA}`,
        description:
          'El model d’accés de MunicipIA: la consulta pública, els comptes per seguir municipis i l’accés professional per a exportacions i API.',
        noindex: false,
      }
    case 'contacte':
      return {
        title: `Contacte · ${MARCA}`,
        description:
          'Com escriure a MunicipIA: errors en els textos, documents que cal retirar, col·laboració i dubtes sobre la reutilització de les dades obertes.',
        noindex: false,
      }
    case 'avis-legal':
      return {
        title: `Avís legal · ${MARCA}`,
        description:
          'MunicipIA aplega la informació que publiquen els ajuntaments: la responsabilitat del tractament de les dades és de cada ajuntament, i cada document enllaça amb la font oficial.',
        noindex: false,
      }
    case 'privacitat':
      return {
        title: `Privacitat · ${MARCA}`,
        description:
          'Quines dades tracta MunicipIA, què fem amb els correus que rebem i com demanar que s’esborri una dada d’un document publicat.',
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
          'Cronologia dels plens i de les sessions dels òrgans de govern d’un municipi, amb el mínim legal de plens.',
        noindex: false,
      }
    case 'no-trobada':
      return {
        title: `Pàgina no trobada · ${MARCA}`,
        description: DESCRIPCIO_BASE,
        noindex: true,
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
  const alternates = metadades.ine
    ? [
        `<link rel="alternate" type="text/markdown" href="${escapa(`${ORIGEN}/municipi/${metadades.ine}.md`)}" title="Fitxa en markdown"/>`,
        `<link rel="alternate" type="application/json" href="${escapa(`${ORIGEN}/text/${metadades.ine}/index.json`)}" title="Catàleg del municipi en JSON"/>`,
        `<link rel="alternate" type="text/plain" href="${escapa(`${ORIGEN}/text/${metadades.ine}/llms.txt`)}" title="Resum per a models de llenguatge"/>`,
      ]
    : []
  return [
    `<link rel="canonical" href="${escapa(metadades.canonical)}"/>`,
    `<meta property="og:url" content="${escapa(metadades.og['og:url'])}"/>`,
    ...alternates,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ')
}

// Actualitza el títol, la descripció i el canonical al DOM (navegació SPA).
export function actualitzaMetadades({ title, description, url = null, noindex = false } = {}) {
  if (typeof document === 'undefined') return
  let robots = document.head.querySelector('meta[name="robots"][data-spa]')
  if (noindex && !robots) {
    robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex'
    robots.dataset.spa = ''
    document.head.appendChild(robots)
  } else if (!noindex) {
    robots?.remove()
  }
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
