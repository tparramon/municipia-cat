// El text dels documents és markdown amb frontmatter. Es renderitza al
// navegador (no al build) perquè així el corpus viu en un sol lloc —els `.md`
// de `dades/`— i no s'ha de duplicar en un fitxer HTML per document.
//
// Les mateixes transformacions que fa servir el build: treure el frontmatter,
// reflueix el text extret del PDF i converteix les marques de pàgina en ancoratges
// per poder contrastar el text amb la pàgina del PDF oficial.

import { marked } from 'marked'
import { reflueix, taulesDeFulls } from './text.js'

marked.use({ gfm: true, renderer: { html: () => '' } })

// Els enllaços i les imatges surten del text dels documents, que ve de PDFs i
// portals de tercers. `marked` ja no deixa passar HTML cru, però un enllaç
// `javascript:` o `data:` sí que el generaria, i el document es pinta amb
// `v-html`: seria codi de tercers corrent al nostre domini. Si l'esquema és
// perillós, l'atribut queda neutre.
const ATRIBUT_URL = /\b(href|src)="([^"]*)"/g
const ESQUEMA_PERILLOS = /^(?:javascript|data|vbscript|file):/i

function netaEnllacos(html) {
  return html.replace(ATRIBUT_URL, (sencer, atribut, valor) => {
    // Els navegadors ignoren espais i caràcters de control dins de l'esquema:
    // `java\tscript:` també és javascript.
    const net = valor.replace(/[\u0000-\u0020\u007f]/g, '').toLowerCase()
    return ESQUEMA_PERILLOS.test(net) ? `${atribut}="#"` : sencer
  })
}

const MARCAPAGINA =
  /\*\*\[[A-Z0-9-]+ · p\. (\d+)\]\*\*|<!--\s*pàgina(?: de l'escaneig)?\s+(\d+)[^>]*-->/g

export function renderitza(text) {
  const cos = String(text ?? '').replace(/^---\n[\s\S]*?\n---\n/, '')
  // «1.- El fet imposable» arriba com a «1. - El fet»: sense treure el guionet,
  // markdown hi veu una llista dins d'una llista.
  const ambMarques = cos.replace(/^(\s*\d+[.)])[ \t]*[-–][ \t]+/gm, '$1 ').replace(MARCAPAGINA, (_, a, b) => `§§PAGINA:${a ?? b}§§`)
  const html = netaEnllacos(marked
    .parse(reflueix(taulesDeFulls(ambMarques)))
    .replace(
      /§§PAGINA:(\d+)§§/g,
      (_, p) => `<span class="marca-pagina" id="p${p}" data-pagina="${p}">pàg. ${p}</span>`
    ))
  // Una taula ampla es desplaça dins seu sense eixamplar la pàgina ni partir
  // les dates i les xifres cel·la a cel·la.
  return html
    .replace(
      /<table>/g,
      '<div class="taula-marc" tabindex="0" role="region" aria-label="Taula del document"><table>'
    )
    .replace(/<\/table>/g, '</table></div>')
}
