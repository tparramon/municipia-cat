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

// Cloudflare no deixa passar de 60 peticions cada 10 segons per adreça a /text i
// /dades. Si s'hi topa, s'espera que s'obri i es torna a demanar una vegada: un
// 429 no vol dir que el fitxer no hi sigui.
export async function demana(url, opcions) {
  const resposta = await fetch(url, opcions)
  if (resposta.status !== 429) return resposta
  const segons = Number(resposta.headers?.get('retry-after')) || 10
  await new Promise((fet) => setTimeout(fet, Math.min(segons, 15) * 1000))
  return fetch(url, opcions)
}

// Retorna el text, o `null` si no en tenim. Si el que falla és la xarxa o el
// servidor, llança un error: «no tenim el text» seria fals.
export async function descarregaText({ ine, id, fitxer }) {
  const url = fitxer ?? (ine && id ? `/text/${ine}/${encodeURIComponent(id)}.md` : null)
  if (!url) return null
  const resposta = await demana(url)
  if (resposta.ok) return esHtml(resposta) ? null : resposta.text()
  if (resposta.status === 404) return null
  throw new Error(`${url}: ${resposta.status}`)
}
