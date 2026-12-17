// Neteja els desplegaments vells del projecte de Cloudflare Pages.
//
// Cada push a main en crea un i Cloudflare no n'esborra mai cap: al cap d'unes
// setmanes el compte té centenars de còpies del mateix web (cada una amb el seu
// bundle de ~450 MB i els seus fitxers) i la llista del panell es fa
// il·legible. Aquí es deixa el desplegament de producció més nou i s'esborra
// la resta.
//
//   CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=... \
//     node scripts/neta-desplegaments.mjs --projecte municipia-cat [--conserva 1] [--aplica]
//
// Sense `--aplica` només diu què faria: és el mode per defecte, perquè esborrar
// desplegaments no s'ha de poder fer per accident.
//
// Tres desplegaments no s'esborren mai:
//
//   1. Els `--conserva` més nous de producció (per defecte, un).
//   2. El que el projecte marca com a canònic: és el que serveix el domini.
//   3. Els que tenen un domini propi associat: el mateix Cloudflare no els deixa
//      tocar. Els *preview* (`<hash>.municipia-cat.pages.dev`) també surten amb
//      un alias, però és el seu subdomini de sempre, no un domini: aquests
//      s'esborren amb `force`, que és el que Cloudflare demana per un
//      desplegament amb àlies (error 8000035 si no s'hi passa).

const API = 'https://api.cloudflare.com/client/v4'

const arg = (nom) => {
  const i = process.argv.indexOf(`--${nom}`)
  return i === -1 ? null : (process.argv[i + 1] ?? true)
}

const projecte = arg('projecte') ?? process.env.CLOUDFLARE_PAGES_PROJECT ?? 'municipia-cat'
const conserva = Math.max(0, Number(arg('conserva') ?? 1))
const aplica = process.argv.includes('--aplica')

const token = process.env.CLOUDFLARE_API_TOKEN
const compte = process.env.CLOUDFLARE_ACCOUNT_ID

if (!token || !compte) {
  console.error('Falten CLOUDFLARE_API_TOKEN i CLOUDFLARE_ACCOUNT_ID.')
  process.exit(2)
}

async function crida(cami, metode = 'GET') {
  const resposta = await fetch(`${API}${cami}`, {
    method: metode,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
  })
  let cos = null
  try {
    cos = await resposta.json()
  } catch {
    // Una resposta sense JSON en un DELETE vol dir que ha anat bé igualment.
  }
  if (!resposta.ok || cos?.success === false) {
    const error = cos?.errors?.[0]
    const motiu = error ? `${error.code}: ${error.message}` : `HTTP ${resposta.status}`
    throw new Error(motiu)
  }
  return cos
}

async function desplegaments() {
  const tots = []
  for (let pagina = 1; ; pagina++) {
    const cos = await crida(
      `/accounts/${compte}/pages/projects/${projecte}/deployments?page=${pagina}&per_page=25`
    )
    tots.push(...(cos.result ?? []))
    const total = cos.result_info?.total_pages ?? 1
    if (pagina >= total) break
  }
  return tots
}

const projecteInfo = await crida(`/accounts/${compte}/pages/projects/${projecte}`)
const canonic = projecteInfo.result?.canonical_deployment?.id ?? null

const tots = await desplegaments()
const deProduccio = tots
  .filter((d) => d.environment === 'production')
  .sort((a, b) => String(b.created_on).localeCompare(String(a.created_on)))

const protegits = new Set(deProduccio.slice(0, conserva).map((d) => d.id))
if (canonic) protegits.add(canonic)

const esborrar = tots.filter((d) => !protegits.has(d.id))
// Un alias acaba en `.pages.dev` quan és el subdomini del desplegament. Si no
// hi acaba, és un domini de debò i el desplegament no es toca.
const ambDominiPropi = (d) => (d.aliases ?? []).some((alias) => !/\.pages\.dev$/i.test(alias))

console.log(
  `${projecte}: ${tots.length} desplegaments, ${deProduccio.length} de producció. ` +
    `Es conserven ${protegits.size} (${conserva} més nou/s i el canònic).`
)
for (const d of deProduccio.slice(0, conserva)) {
  console.log(`  conserva ${d.id.slice(0, 8)} ${d.created_on} ${d.url ?? ''}`)
}
console.log(`  a esborrar: ${esborrar.length}`)

if (!esborrar.length) process.exit(0)

if (!aplica) {
  for (const d of esborrar) {
    console.log(`  (simulació) ${d.id.slice(0, 8)} ${d.environment} ${d.created_on}`)
  }
  console.log('Res esborrat: passa --aplica per fer-ho de veritat.')
  process.exit(0)
}

let fets = 0
const fallats = []
for (const d of esborrar) {
  if (ambDominiPropi(d)) {
    fallats.push(`${d.id.slice(0, 8)} (té domini associat)`)
    continue
  }
  try {
    await crida(
      `/accounts/${compte}/pages/projects/${projecte}/deployments/${d.id}?force=true`,
      'DELETE'
    )
    fets += 1
  } catch (error) {
    // Un desplegament que Cloudflare no deixa esborrar no ha de tombar la
    // neteja de la resta: s'anota i es continua.
    fallats.push(`${d.id.slice(0, 8)}: ${error.message}`)
  }
}

console.log(`Esborrats ${fets} de ${esborrar.length}.`)
if (fallats.length) {
  console.log(`No s'han pogut esborrar ${fallats.length}:`)
  for (const f of fallats.slice(0, 20)) console.log(`  ${f}`)
}
// Els que no es poden esborrar no són cap error del workflow: el que compta és
// que el nombre de desplegaments baixi.
process.exit(0)
