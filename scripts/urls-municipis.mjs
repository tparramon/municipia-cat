// Índex d'URLs per municipi: què ha de crawlejar la ingesta.
//
// Genera `dades/urls-municipis.json`, versionat, amb una entrada per municipi i
// les fonts que coneixem sense haver de descobrir-les:
//
//   portal   portal de transparència (seu-e; si no n'hi ha, null)
//   web      web municipal
//   dogc     cerca al DOGC pel nom del municipi
//   bop      butlletí oficial de la província
//   extra    llista buida, per anar-hi afegint URLs a mà o descobertes
//
// La ingesta fa servir les dues primeres; la resta són punts de partida per a
// la feina d'ampliar el rastreig (DOGC, BOP, web pròpia) sense perdre l'ordre.

import { readFile, writeFile } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ARREL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DADES = resolve(ARREL, 'dades')

const BOP = {
  Barcelona: {
    nom: 'BOP de Barcelona',
    url: 'https://bop.diba.cat/cerca?text={q}',
  },
  Girona: { nom: 'BOP de Girona', url: 'https://www.ddgi.cat/bop/' },
  Lleida: { nom: 'BOP de Lleida', url: 'https://www.diputaciolleida.cat/bop/' },
  Tarragona: { nom: 'BOP de Tarragona', url: 'https://www.dipta.cat/bop' },
}

const slug = (text) =>
  String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const directori = JSON.parse(await readFile(resolve(DADES, 'municipis.json'), 'utf8'))
let porta = {}
try {
  porta = JSON.parse(await readFile(resolve(DADES, 'urls-municipis.json'), 'utf8'))
} catch {
  /* primera passada */
}

const municipis = directori.municipis.map((m) => {
  const previ = porta[m.ine] ?? {}
  const s = slug(m.nom)
  const bop = BOP[m.provincia] ?? null
  return {
    ine: m.ine,
    nom: m.nom,
    poblacio: m.poblacio,
    comarca: m.comarca,
    provincia: m.provincia,
    portal: `https://seu-e.cat/ca/web/${s}/govern-obert-i-transparencia`,
    // Supsot fins que la ingesta o `npm run portals` el comprovi.
    portal_verificat: previ.portal_verificat ?? false,
    web: m.web ?? null,
    dogc: `https://dogc.gencat.cat/ca/pdogc_canals_interns/pdogc_resultats/?text=${encodeURIComponent(m.nom)}`,
    bop: bop ? { nom: bop.nom, url: bop.url.replace('{q}', encodeURIComponent(m.nom)) } : null,
    // El que s'hi afegeixi a mà es conserva entre execucions.
    extra: previ.extra ?? [],
    revisat: previ.revisat ?? null,
  }
})

await writeFile(
  resolve(DADES, 'urls-municipis.json'),
  `${JSON.stringify({ generat: new Date().toISOString().slice(0, 10), municipis }, null, 2)}\n`,
  'utf8'
)

console.log(
  `URLs: ${municipis.length} municipis, ${municipis.filter((m) => m.portal).length} amb portal ` +
    `seu-e, ${municipis.reduce((n, m) => n + m.extra.length, 0)} URLs afegides a mà.`
)
