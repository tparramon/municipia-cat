// Agregacions per comarca.
//
// La comarca és la unitat que entén tothom quan parla de «el meu territori» i
// és l'única agrupació que es pot fer amb el que tenim: el directori porta la
// comarca de cada municipi i el resum porta la cobertura de cada portal. No hi
// ha cap dada nova aquí: són les mateixes xifres de sempre, sumades.
//
// Dues precaucions que fan que les xifres no menteixin:
//
// 1. La cobertura d'una comarca no és la mitjana de les cobertures: és la suma
//    de seccions amb documents sobre la suma de seccions revisades. Així un
//    municipi amb 135 seccions pesa el mateix que qualsevol altre (tots en
//    tenen 135), però un municipi que encara no s'ha mirat no arrossega la
//    mitjana cap avall com si el seu portal estigués buit.
// 2. La mitjana de documents només compta els municipis que en tenen. Un
//    poble on encara no hem entrat no és un poble sense documents.
// 3. Els punts d'una comarca són la mitjana dels punts dels seus municipis amb
//    documents. És l'única manera de comparar comarques de mides molt
//    diferents: sumar documents afavoriria sempre la comarca més poblada.

export function resumPerComarca(municipis, resums) {
  const mapa = new Map()
  for (const municipi of municipis ?? []) {
    if (!municipi.comarca) continue
    const entrada = mapa.get(municipi.comarca) ?? {
      comarca: municipi.comarca,
      provincia: municipi.provincia ?? null,
      municipis: 0,
      revisats: 0,
      ambDocuments: 0,
      documents: 0,
      pagines: 0,
      seccions: 0,
      seccionsAmbDocuments: 0,
      punts: 0,
      ambPunts: 0,
      poblacio: 0,
    }
    entrada.municipis += 1
    entrada.poblacio += municipi.poblacio ?? 0

    const resum = (resums ?? {})[String(municipi.ine)]
    if (resum) {
      const ambDocuments = resum.amb_dades ?? 0
      entrada.seccions += resum.seccions ?? 0
      entrada.seccionsAmbDocuments += ambDocuments
      entrada.documents += resum.documents ?? 0
      entrada.pagines += resum.pagines ?? 0
      if (ambDocuments > 0) entrada.revisats += 1
      if ((resum.documents ?? 0) > 0) {
        entrada.ambDocuments += 1
        entrada.punts += resum.puntuacio?.punts ?? 0
        entrada.ambPunts += 1
      }
    }
    mapa.set(municipi.comarca, entrada)
  }

  return [...mapa.values()]
    .map((entrada) => ({
      ...entrada,
      punts: entrada.ambPunts ? Math.round(entrada.punts / entrada.ambPunts) : 0,
      cobertura: entrada.seccions
        ? Math.round((entrada.seccionsAmbDocuments / entrada.seccions) * 100)
        : 0,
    }))
    .sort((a, b) => a.comarca.localeCompare(b.comarca, 'ca'))
}

// Context d'un municipi dins de la seva comarca: on és, quina és la mitjana i
// quins veïns tenen documents per continuar llegint. És el que fa que una fitxa
// deixi de ser un número solt.
export function contextComarca({ ine, comarca, municipis, resums, veins = 5 }) {
  if (!comarca) return null
  const germans = (municipis ?? []).filter((m) => m.comarca === comarca)
  if (germans.length < 2) return null

  const ambXifres = germans.map((municipi) => {
    const resum = (resums ?? {})[String(municipi.ine)] ?? null
    const seccions = resum?.seccions ?? 0
    const ambDocuments = resum?.amb_dades ?? 0
    return {
      ine: municipi.ine,
      nom: municipi.nom,
      documents: resum?.documents ?? 0,
      punts: resum?.puntuacio?.punts ?? 0,
      cobertura: seccions ? Math.round((ambDocuments / seccions) * 100) : 0,
    }
  })

  const propi = ambXifres.find((m) => String(m.ine) === String(ine)) ?? null
  const ambDocuments = ambXifres.filter((m) => m.documents > 0)
  const revisats = ambXifres.filter((m) => m.cobertura > 0)

  // Sense almenys dos termes de comparació no hi ha res a comparar: una
  // «mitjana» d'un sol municipi és el mateix número que ja surt més amunt.
  if (ambDocuments.length < 2 && revisats.length < 2) return null

  const mitjana = (llista, camp) =>
    llista.length ? Math.round(llista.reduce((n, m) => n + m[camp], 0) / llista.length) : 0

  // Del més publicat al menys; els empats, per nom, perquè l'ordre no balli
  // entre dues visites.
  const ordenats = [...ambDocuments].sort(
    (a, b) => b.documents - a.documents || a.nom.localeCompare(b.nom, 'ca')
  )
  const posicio = propi && propi.documents > 0
    ? ordenats.findIndex((m) => String(m.ine) === String(ine)) + 1
    : null

  return {
    comarca,
    municipis: germans.length,
    ambDocuments: ambDocuments.length,
    revisats: revisats.length,
    mitjanaDocuments: mitjana(ambDocuments, 'documents'),
    mitjanaPunts: mitjana(ambDocuments, 'punts'),
    mitjanaCobertura: mitjana(revisats, 'cobertura'),
    posicio,
    veins: ordenats.filter((m) => String(m.ine) !== String(ine)).slice(0, veins),
  }
}
