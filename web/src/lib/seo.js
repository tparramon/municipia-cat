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

// «de Vidrà» però «d'Agullana»: els noms que comencen per vocal demanen
// apostrofació. No és una regla completa de català (la «h» i les semivocals
// hi tornen), però encaixa amb la majoria de noms de municipi.
function deNom(nom) {
  const net = String(nom ?? '').trim()
  return /^[aeiouàèéíòóú]/i.test(net) ? `d'${net}` : `de ${net}`
}

// Metadades d'una fitxa de municipi a partir de l'entrada de `dades/seo.json`.
export function metadadesMunicipi(entrada) {
  if (!entrada) return null
  const lloc = entrada.comarca ? `${entrada.nom} (${entrada.comarca})` : entrada.nom
  const title = `${lloc}: documents de l’ajuntament · ${MARCA}`
  const url = `${ORIGEN}/municipi/${entrada.ine}`
  const documents = Number(entrada.documents) || 0
  const description = documents
    ? `Documents publicats per l’Ajuntament ${deNom(entrada.nom)}${entrada.comarca ? ` (${entrada.comarca})` : ''} en text cercable: plens, pressupostos, ordenances i planejament. ${formata(documents)} documents a ${formata(entrada.seccions)} seccions del portal de transparència.`
    : `Fitxa de ${lloc}: el portal de transparència, les fonts de dades i què s’hi ha pogut llegir. Encara no hi ha cap document transcrit.`

  const base = `${ORIGEN}/text/${entrada.ine}`
  const sameAs = [...new Set([entrada.portal, entrada.web].filter(Boolean))]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'GovernmentOrganization',
    '@id': `${url}#organitzacio`,
    name: `Ajuntament de ${entrada.nom}`,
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
      name: `Documentació pública de ${entrada.nom} a ${MARCA}`,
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
          name: `Catàleg de documents de ${entrada.nom} en JSON`,
          encodingFormat: 'application/json',
          contentUrl: `${base}/index.json`,
        },
        {
          '@type': 'DataDownload',
          name: `Resum de ${entrada.nom} per a models de llenguatge`,
          encodingFormat: 'text/plain',
          contentUrl: `${base}/llms.txt`,
        },
        {
          '@type': 'DataDownload',
          name: `Fitxa de ${entrada.nom} en markdown`,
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
  const lloc = entrada.comarca ? `${entrada.nom} (${entrada.comarca})` : entrada.nom
  const docs = Number(entrada.documents) || 0
  const linies = [
    `# ${lloc}`,
    '',
    `> Documentació pública de l'Ajuntament ${deNom(entrada.nom)} en text pla i cercable, publicada per ${MARCA}.`,
    '',
    `- Municipi: ${entrada.nom} · INE ${entrada.ine}`,
    ...(entrada.comarca
      ? [
          `- Comarca: ${entrada.comarca}` +
            (entrada.provincia ? ` · Província: ${entrada.provincia}` : ''),
        ]
      : []),
    ...(entrada.poblacio ? [`- Població: ${formata(entrada.poblacio)}`] : []),
    ...(entrada.portal ? [`- Portal de transparència: ${entrada.portal}`] : []),
    ...(entrada.web ? [`- Web municipal: ${entrada.web}`] : []),
    `- Documents amb text: ${formata(docs)}` +
      (entrada.seccions ? ` · seccions del portal: ${formata(entrada.seccions)}` : '') +
      (entrada.amb_dades ? ` · amb documents: ${formata(entrada.amb_dades)}` : ''),
    ...(entrada.actualitzat ? [`- Darrer document: ${entrada.actualitzat}`] : []),
    ...(entrada.revisat ? [`- Revisat: ${entrada.revisat}`] : []),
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
    `- Mapa de tot el corpus: ${ORIGEN}/llms.txt`,
    `- Descobriment i llicència: ${ORIGEN}/.well-known/municipia.json`,
    '',
    '## Com citar',
    '',
    `${MARCA}, «${entrada.nom}», ${url} · dades CC-BY 4.0 · la font oficial és el document enllaçat a cada entrada.`,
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
        title: `Com està el corpus dels ajuntaments · ${MARCA}`,
        description:
          'Xifres del corpus de MunicipIA: cobertura dels portals de transparència, frescor de les dades, lectura dels documents, fonts i planejament urbanístic.',
        noindex: false,
      }
    case 'agents':
      return {
        title: `MunicipIA per a agents d’IA`,
        description:
          'Text pla, sense autenticació, de la documentació dels ajuntaments de Catalunya: catàlegs, documents en markdown, llms.txt per municipi, feeds Atom i manifest .well-known.',
        noindex: false,
      }
    case 'ordenances-fiscals':
      return {
        title: `Ordenances fiscals dels municipis de Catalunya · ${MARCA}`,
        description:
          'Qui té publicada cada ordenança fiscal (IBI, IAE, IVTM, ICIO, taxes i preus públics) als portals de transparència.',
        noindex: false,
      }
    case 'plans':
      return {
        title: `Plans i accés · ${MARCA}`,
        description:
          'El model d’accés de MunicipIA: avui tot és obert; properament, un compte gratuït per a l’últim any de documents i plans de pagament per a l’històric complet i les eines de treball.',
        noindex: false,
      }
    case 'contacte':
      return {
        title: `Contacte · ${MARCA}`,
        description:
          'Com escriure a MunicipIA: errors de transcripció, documents que cal retirar, col·laboració i dubtes sobre la reutilització de les dades obertes.',
        noindex: false,
      }
    case 'avis-legal':
      return {
        title: `Avís legal · ${MARCA}`,
        description:
          'MunicipIA és un agregador de la informació que publiquen els ajuntaments: la responsabilitat del tractament de les dades és de cada ajuntament, i cada document enllaça la seva font oficial.',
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
  const alternates = metadades.ine
    ? [
        `<link rel="alternate" type="text/markdown" href="${escapa(`${ORIGEN}/municipi/${metadades.ine}.md`)}" title="Fitxa en markdown"/>`,
        `<link rel="alternate" type="application/json" href="${escapa(`${ORIGEN}/text/${metadades.ine}/index.json`)}" title="Catàleg del municipi en JSON"/>`,
        `<link rel="alternate" type="text/plain" href="${escapa(`${ORIGEN}/text/${metadades.ine}/llms.txt`)}" title="Resum per a models"/>`,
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
