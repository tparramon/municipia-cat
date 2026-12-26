// Baixada del text transcrit d'un document.
//
// El text el serveix sempre el nostre origen: en producció la Pages Function
// `/text/<ine>/<id>.md` i en desenvolupament el middleware de `vite.config.js`,
// que fa la mateixa feina llegint el corpus local. Si la resposta és la
// `index.html` (200) —una ruta desconeguda que el servidor no ha resolt— es
// mira el `content-type` i es tracta com a text no trobat, perquè el visor no
// quedi buit sense dir-ho.

function esHtml(resposta) {
  return /text\/html/i.test(resposta.headers.get('content-type') ?? '')
}

export async function descarregaText({ ine, id, fitxer }) {
  const url = fitxer ?? (ine && id ? `/text/${ine}/${encodeURIComponent(id)}.md` : null)
  if (!url) return null
  try {
    const resposta = await fetch(url)
    if (resposta.ok && !esHtml(resposta)) return await resposta.text()
  } catch {
    /* el document queda sense text */
  }
  return null
}
