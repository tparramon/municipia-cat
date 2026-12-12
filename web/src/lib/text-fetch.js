// Baixada del text transcrit d'un document.
//
// En producció el serveix la Pages Function `/text/<ine>/<id>.md`. En
// desenvolupament Vite no té aquesta funció i respon la `index.html` (200) per
// a qualsevol ruta desconeguda: si no es mira el `content-type`, el document
// s'obre buit i sembla que l'enllaç no hagi funcionat. En aquest cas es llegeix
// el `.md` del repositori, amb la ruta que declara el catàleg del municipi.

const cacheCatalegs = new Map()

async function rutaDe(ine, id) {
  if (!ine || !id) return null
  if (!cacheCatalegs.has(ine)) {
    const promesa = fetch(`/text/${ine}/index.json`)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null)
    cacheCatalegs.set(ine, promesa)
  }
  const cataleg = await cacheCatalegs.get(ine)
  return cataleg?.documents?.find((d) => d.id === id)?.ruta ?? null
}

function esHtml(resposta) {
  return /text\/html/i.test(resposta.headers.get('content-type') ?? '')
}

export async function descarregaText({ ine, id, fitxer }) {
  const url = fitxer ?? (ine && id ? `/text/${ine}/${encodeURIComponent(id)}.md` : null)
  if (url) {
    try {
      const resposta = await fetch(url)
      if (resposta.ok && !esHtml(resposta)) return await resposta.text()
    } catch {
      /* es prova el pla B */
    }
  }

  const esDev = typeof import.meta !== 'undefined' && import.meta.env?.DEV
  if (!esDev) return null

  const ruta = await rutaDe(ine, id)
  if (!ruta) return null
  try {
    const cru = await fetch(
      `https://raw.githubusercontent.com/tparramon/municipia-cat/main/${ruta}`
    )
    if (!cru.ok || esHtml(cru)) return null
    return await cru.text()
  } catch {
    return null
  }
}
