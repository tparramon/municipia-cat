import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'

const serverPath = fileURLToPath(new URL('./server.js', import.meta.url))
const transport = new StdioClientTransport({
  command: process.execPath,
  args: [serverPath],
  stderr: 'inherit',
})
const client = new Client({ name: 'municipia-mcp-test', version: '0.1.0' }, { capabilities: {} })

function firstText(result) {
  return result?.content?.find((item) => item.type === 'text')?.text ?? ''
}

try {
  await client.connect(transport)

  const eines = await client.listTools()
  const noms = eines.tools.map((eina) => eina.name).sort()
  assert.deepEqual(noms, [
    'municipia_cerca_documents',
    'municipia_cercar',
    'municipia_comarques',
    'municipia_document',
    'municipia_documents',
    'municipia_font',
    'municipia_municipi',
    'municipia_portal',
    'municipia_taula',
  ])
  console.log('tools', noms.join(', '))

  const cerca = JSON.parse(
    firstText(
      await client.callTool({
        name: 'municipia_cercar',
        arguments: { consulta: 'tiana', response_format: 'json' },
      })
    )
  )
  assert.equal(cerca.total, 1)
  assert.equal(cerca.municipis[0].nom, 'Tiana')
  assert.equal(cerca.municipis[0].ine, '08282')
  console.log('cerca', { total: cerca.total, nom: cerca.municipis[0].nom })

  const fitxa = JSON.parse(
    firstText(
      await client.callTool({
        name: 'municipia_municipi',
        arguments: { codi: '08282', response_format: 'json' },
      })
    )
  )
  assert.equal(fitxa.municipi.comarca, 'Maresme')
  assert.match(fitxa.municipi.web, /^https?:\/\//)
  console.log('municipi', { nom: fitxa.municipi.nom, comarca: fitxa.municipi.comarca })

  const comarques = JSON.parse(
    firstText(
      await client.callTool({
        name: 'municipia_comarques',
        arguments: { response_format: 'json' },
      })
    )
  )
  assert.equal(comarques.total, 43)
  console.log('comarques', comarques.total)

  const font = JSON.parse(
    firstText(
      await client.callTool({
        name: 'municipia_font',
        arguments: { response_format: 'json' },
      })
    )
  )
  assert.equal(font.font.id, '6nei-4b44')
  assert.equal(font.font.total_municipis, 947)
  console.log('font', font.font.id, font.font.total_municipis)

  const buit = JSON.parse(
    firstText(
      await client.callTool({
        name: 'municipia_cercar',
        arguments: { consulta: 'zzzznoexisteix', response_format: 'json' },
      })
    )
  )
  assert.equal(buit.total, 0)
  console.log('cerca buida', buit.total)

  const docs = JSON.parse(
    firstText(
      await client.callTool({
        name: 'municipia_documents',
        arguments: { ine: '08017', response_format: 'json' },
      })
    )
  )
  assert.ok(docs.tipus.length >= 2, `tipus: ${docs.tipus.map((t) => t.id).join(',')}`)
  const ooff = docs.tipus.find((t) => t.id === 'ordenances-fiscals')
  assert.equal(ooff.resum.slots, 37)
  assert.equal(ooff.resum.publicades, 30)
  assert.equal(ooff.resum.modificades, 1)
  assert.equal(ooff.resum.no_publicades, 5)
  assert.equal(ooff.exercicis.length, 3)
  const urbanisme = docs.tipus.find((t) => t.id === 'planejament-urbanistic')
  assert.equal(urbanisme.documents.length, 2)
  console.log('documents', ooff.resum, 'urbanisme', urbanisme.resum)

  const of01 = firstText(
    await client.callTool({
      name: 'municipia_document',
      arguments: { ine: '08017', id: 'OF-01' },
    })
  )
  assert.match(of01, /Article 1/)
  assert.match(of01, /\[OF-01 · p\. 1\]/)

  const portal = JSON.parse(
    firstText(
      await client.callTool({
        name: 'municipia_portal',
        arguments: { ine: '08017', response_format: 'json' },
      })
    )
  )
  assert.ok(portal.families.length >= 6, `families: ${portal.families.length}`)
  assert.ok(portal.resum.seccions > 100, `seccions: ${portal.resum.seccions}`)
  assert.ok(portal.resum.amb_dades > 0)
  const seccions = portal.families.flatMap((f) => f.blocs.flatMap((b) => b.seccions))
  const actes = seccions.find((s) => s.tipus.includes('actes-de-ple'))
  assert.ok(actes, 'la seccio d actes de ple hauria de tenir dades')
  assert.match(actes.url, /^https:\/\/seu-e\.cat\//)
  console.log('portal', portal.resum, 'seccions', seccions.length)

  const manca = firstText(
    await client.callTool({
      name: 'municipia_document',
      arguments: { ine: '08017', id: 'OF-09' },
    })
  )
  assert.match(manca, /no publicada/)
  console.log('document OF-01 i OF-09 ok')

  // Un document sense text ha de respondre amb un avis, no amb un ENOENT.
  // L'estat canvia (un PDF recuperat deixa de ser sense-text), així que el
  // test busca el cas al moment en lloc de fixar un identificador.
  const tots = await client.callTool({
    name: 'municipia_documents',
    arguments: { ine: '08017', response_format: 'json' },
  })
  const llistat = JSON.parse(firstText(tots))
  const totsDocs = (llistat.tipus ?? []).flatMap((t) => t.documents ?? [])
  // Serveix tant `sense-text` com `sense-document`: totes dues són entrades de
  // l'índex sense fitxer, que és el cas que abans petava amb ENOENT.
  const senseTextMeta = totsDocs.find(
    (d) => d.estat === 'sense-text' || d.estat === 'sense-document'
  )
  if (senseTextMeta) {
    const senseText = JSON.parse(
      firstText(
        await client.callTool({
          name: 'municipia_document',
          arguments: { ine: '08017', id: senseTextMeta.id, response_format: 'json' },
        })
      )
    )
    assert.equal(senseText.document.estat, senseTextMeta.estat)
    assert.ok(senseText.document.avis, 'el document sense text ha d explicar el motiu')
    assert.equal(senseText.markdown, '')
    console.log('document sense text ok', senseTextMeta.id, senseTextMeta.estat)
  } else {
    console.log('cap document sense text: no s ha pogut provar el cas')
  }

  const cercaDocs = JSON.parse(
    firstText(
      await client.callTool({
        name: 'municipia_cerca_documents',
        arguments: { consulta: 'fotovoltaica', ine: '08017', response_format: 'json' },
      })
    )
  )
  assert.ok(cercaDocs.total > 0, 'la cerca hauria de trobar fragments')
  console.log('cerca documents', cercaDocs.total, 'fragments')

  console.log('MCP OK')
} finally {
  await client.close().catch(() => {})
}
