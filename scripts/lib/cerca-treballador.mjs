// Treballador de `indexa-cerca.mjs`: tokenitza i escriu l'índex d'un municipi.
//
// Tokenitzar és CPU síncrona. Amb un sol fil, `PARALLEL=4` només servia per
// intercalar lectures de disc amb CPU i cada tanda esperava el municipi més
// gran. Amb `worker_threads` cada fil fa una part de la feina de debò (issue
// #63). El treballador rep una tasca, escriu el seu `cerca.json` i torna les
// xifres per al resum; no comparteix cap estructura amb el fil principal.

import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { parentPort } from 'node:worker_threads'
import { parellesDe, termesDe, varints } from './termes.mjs'

async function indexa({ arrel, text, municipi, documents, clau }) {
  const postings = new Map()

  for (const [index, doc] of documents.entries()) {
    const cami = doc.ruta ? resolve(arrel, doc.ruta) : null
    if (!cami || !existsSync(cami)) continue
    const contingut = await readFile(cami, 'utf8')
    for (const terme of termesDe(contingut)) {
      const llista = postings.get(terme)
      if (llista) llista.push(index)
      else postings.set(terme, [index])
    }
    for (const parella of parellesDe(contingut)) {
      const llista = postings.get(parella)
      if (llista) llista.push(index)
      else postings.set(parella, [index])
    }
  }

  const termes = {}
  for (const paraula of [...postings.keys()].sort((a, b) => a.localeCompare(b))) {
    termes[paraula] = varints(postings.get(paraula))
  }

  const sortida = {
    ine: municipi.ine,
    nom: municipi.nom,
    clau,
    documents: documents.map((d) => ({
      id: d.id,
      titol: d.titol ?? d.id,
      data: d.data ?? null,
      fitxer: d.fitxer,
    })),
    termes,
  }
  const json = `${JSON.stringify(sortida)}\n`
  await mkdir(resolve(text, municipi.ine), { recursive: true })
  await writeFile(resolve(text, municipi.ine, 'cerca.json'), json, 'utf8')

  return {
    nom: municipi.nom,
    ine: municipi.ine,
    termes: Object.keys(termes).length,
    documents: documents.length,
    bytes: Buffer.byteLength(json),
  }
}

parentPort.on('message', async (tasca) => {
  try {
    const resultat = await indexa(tasca)
    parentPort.postMessage({ ok: true, resultat })
  } catch (error) {
    parentPort.postMessage({ ok: false, error: String(error?.stack ?? error) })
  }
})
