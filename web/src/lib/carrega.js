// Baixada caujada dels JSON generats.
//
// Tots els mòduls de dades passen per aquí perquè hi ha dos errors que es
// repetien a cada fitxer:
//
//   · la resposta de la SPA (`index.html` amb 200) a un JSON que falta es
//     prenia per dades vàlides (issue #69): es comprova el `content-type`;
//   · un `fetch` fallit deixava la vista sense res i es tornava a demanar a
//     cada component: es desa la promesa, no el resultat.
const desa = new Map()

export function carregaJson(cami) {
  if (!desa.has(cami)) {
    const promesa = fetch(cami)
      .then(async (resposta) => {
        if (!resposta.ok) return null
        const tipus = resposta.headers.get('content-type') ?? ''
        if (!tipus.toLowerCase().includes('json')) return null
        try {
          return await resposta.json()
        } catch {
          return null
        }
      })
      .catch(() => null)
    desa.set(cami, promesa)
  }
  return desa.get(cami)
}

export function buidaCau() {
  desa.clear()
}
