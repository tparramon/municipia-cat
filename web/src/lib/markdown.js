// El text dels documents és markdown amb frontmatter. Es renderitza al
// navegador (no al build) perquè així el corpus viu en un sol lloc —els `.md`
// de `dades/`— i no s'ha de duplicar en un fitxer HTML per document.
//
// Les mateixes transformacions que fa servir el build: treure el frontmatter,
// reflueix el text extret del PDF i converteix les marques de pàgina en ancoratges
// per poder contrastar el text amb la pàgina del PDF oficial.

import { marked } from 'marked'
import { reflueix } from './text.js'

marked.use({ gfm: true, renderer: { html: () => '' } })

const MARCAPAGINA =
  /\*\*\[[A-Z0-9-]+ · p\. (\d+)\]\*\*|<!--\s*pàgina(?: de l'escaneig)?\s+(\d+)[^>]*-->/g

export function renderitza(text) {
  const cos = String(text ?? '').replace(/^---\n[\s\S]*?\n---\n/, '')
  const ambMarques = cos.replace(MARCAPAGINA, (_, a, b) => `§§PAGINA:${a ?? b}§§`)
  return marked
    .parse(reflueix(ambMarques))
    .replace(
      /§§PAGINA:(\d+)§§/g,
      (_, p) => `<span class="marca-pagina" id="p${p}" data-pagina="${p}">pàg. ${p}</span>`
    )
}
