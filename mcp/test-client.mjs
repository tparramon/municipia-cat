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
    'municipia_cercar',
    'municipia_comarques',
    'municipia_font',
    'municipia_municipi',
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

  console.log('MCP OK')
} finally {
  await client.close().catch(() => {})
}
