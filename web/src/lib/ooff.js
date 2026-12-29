// Accés a les dades d'un municipi.
//
// Els fitxers generats viuen a `web/public/dades/<slug>/` i es demanen amb
// `fetch`: són dades, no codi. Carregar-los com a mòduls obligava a recompilar
// el bundle sencer a cada actualització.
//
// Des de la issue #69 cada vista baixa només el que necessita:
//   arbre.json            l'arbre de 135 seccions sense documents (fitxa)
//   families/<id>.json    els documents d'una família (secció i document)
//   estat.json            les quatre dimensions i la lectura (fitxa)
//   fonts.json            d'on surten les dades (fitxa)
//   novetats.json         els documents més recents (fitxa)
// Tots passen per `carregaJson`, que comprova el `content-type`: una resposta
// de la SPA (`index.html` amb 200) a un JSON que falta es tracta com un 404.

import { carregaJson } from './carrega.js'
import { carregaMapa } from './directori.js'
import { descarregaText } from './text-fetch.js'

export async function slugDe(ine) {
  // En entrar directament a `/municipi/<ine>`, la Pages Function de SEO ja
  // posa el slug a l'HTML (`meta[name=municipia-slug]`, amb l'INE al costat):
  // així no cal demanar `dades/index.json` abans de baixar `arbre.json` i
  // l'estat (issue #69). Si l'INE no coincideix (navegació SPA a un altre
  // municipi) es cau al mapa.
  if (typeof document !== 'undefined') {
    const metaSlug = document.head?.querySelector('meta[name="municipia-slug"]')
    const metaIne = document.head?.querySelector('meta[name="municipia-ine"]')
    const slug = metaSlug?.getAttribute('content')
    if (slug && metaIne?.getAttribute('content') === String(ine)) return slug
  }
  const mapa = await carregaMapa()
  return mapa?.[String(ine)] ?? null
}

export async function teDocuments(ine) {
  return Boolean(await slugDe(ine))
}

async function dadesDe(ine, fitxer) {
  const slug = await slugDe(ine)
  if (!slug) return null
  return carregaJson(`/dades/${slug}/${fitxer}`)
}

export function arbreDe(ine) {
  return dadesDe(ine, 'arbre.json')
}

export function estatDe(ine) {
  return dadesDe(ine, 'estat.json')
}

export function fontsDe(ine) {
  return dadesDe(ine, 'fonts.json')
}

export function novetatsDe(ine) {
  return dadesDe(ine, 'novetats.json')
}

export function enllacosDe(ine) {
  return dadesDe(ine, 'enllacos.json')
}

export async function familiaDe(ine, familiaId) {
  const dades = await dadesDe(ine, `families/${encodeURIComponent(familiaId)}.json`)
  return dades?.familia ?? null
}

export async function metriquesDe(ine) {
  const arbre = await arbreDe(ine)
  return arbre?.metriques ?? null
}

// Les seccions de l'arbre, aplanades i amb la família i el bloc al costat.
export function seccionsDelArbre(arbre) {
  if (!arbre) return []
  return (arbre.families ?? []).flatMap((familia) =>
    (familia.blocs ?? []).flatMap((bloc) =>
      (bloc.seccions ?? []).map((seccio) => ({
        ...seccio,
        familiaId: familia.id,
        familiaNom: familia.nom,
        blocId: bloc.id,
        blocNom: bloc.nom,
      }))
    )
  )
}

export function seccioDeArbre(arbre, slug) {
  return seccionsDelArbre(arbre).find((s) => s.slug === slug) ?? null
}

// Busca una secció dins del fitxer d'una família i li afegeix la família i el
// bloc, que és el que pinta l'engruna de la vista.
export function seccioDeFamilia(familia, slug) {
  for (const bloc of familia?.blocs ?? []) {
    const trobada = (bloc.seccions ?? []).find((s) => s.slug === slug)
    if (trobada) {
      return {
        ...trobada,
        familia: { id: familia.id, nom: familia.nom, url: familia.url },
        bloc: { id: bloc.id, nom: bloc.nom, url: bloc.url },
      }
    }
  }
  return null
}

export function documentsDeSeccio(seccio) {
  if (!seccio) return []
  return (seccio.grups ?? []).flatMap((g) =>
    (g.documents ?? []).map((d) => ({ ...d, grup: g.nom }))
  )
}

// El catàleg en text pla del municipi (`/text/<ine>/index.json`) té les
// metadades de cada document sense l'arbre. És el que fa servir la vista de
// document per no baixar cap família sencera.
export async function catalegTextDe(ine) {
  return carregaJson(`/text/${ine}/index.json`)
}

export async function documentDe(ine, id) {
  const [cataleg, arbre] = await Promise.all([catalegTextDe(ine), arbreDe(ine)])
  const trobat = (cataleg?.documents ?? []).find((d) => d.id === id) ?? null
  if (!trobat) return null
  const seccio =
    seccionsDelArbre(arbre).find((s) => s.id === trobat.seccio || s.slug === trobat.seccio) ??
    null
  return {
    ...trobat,
    tipus: trobat.tipus ?? seccio?.tipus?.[0] ?? null,
    seccio,
  }
}

// El text d'un document es demana a `/text/<ine>/<id>.md` (markdown amb
// frontmatter). El serveix una Pages Function a partir de `dades/`, aixi que el
// bundle no ha de portar un fitxer per document.
export async function textDe(ine, id, fitxer = null) {
  return descarregaText({
    ine,
    id,
    fitxer: fitxer ?? `/text/${ine}/${encodeURIComponent(id)}.md`,
  })
}

// Totes les taules grans del municipi viuen en un sol `taules.json` (un fitxer
// per municipi i no un per tipus: Cloudflare Pages limita el desplegament a
// 20.000 fitxers). `carrega` desa la promesa, o sigui que demanar una segona
// taula del mateix municipi no torna a baixar res.
export async function taulaDe(slug, tipus) {
  const taules = await carregaJson(`/dades/${slug}/taules.json`)
  return taules?.[tipus] ?? null
}

export const ESTATS = {
  publicada: 'Publicada',
  extret: 'Text complet',
  'dins-anunci': 'Dins d’un anunci',
  modificada: 'Només la modificació',
  'no-publicada': 'No publicada',
  'sense-document': 'Sense document',
  'sense-text': 'Sense text llegible',
  'pendent-ocr': 'Escanejat, pendent de llegir',
  error: 'No s’ha pogut llegir',
  duplicat: 'Repetit en una altra secció',
}
