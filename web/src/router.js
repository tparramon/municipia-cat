import { createRouter, createWebHistory } from 'vue-router'
import { actualitzaMetadades, metadadesRuta, ORIGEN } from './lib/seo.js'

// Les dues rutes grans són mandroses com la resta (issue #69): abans importar
// `Llistat` arrossegava `estadistiques.json` (8,5 MB) i `resum.json` a totes
// les rutes, inclosa la fitxa.
const Llistat = () => import('./views/Llistat.vue')
const Municipi = () => import('./views/Municipi.vue')

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'llistat', component: Llistat },
    {
      path: '/dades',
      name: 'dades',
      component: () => import('./views/Dades.vue'),
    },
    {
      path: '/municipi/:ine/seccio/:slug',
      name: 'seccio',
      component: () => import('./views/Seccio.vue'),
      props: true,
    },
    {
      path: '/municipi/:ine/document/:id',
      name: 'document',
      component: () => import('./views/Document.vue'),
      props: true,
    },
    {
      path: '/municipi/:ine/plens',
      name: 'plens',
      component: () => import('./views/Plens.vue'),
      props: true,
    },
    { path: '/municipi/:ine', name: 'municipi', component: Municipi, props: true },
    {
      path: '/cerca',
      name: 'cerca',
      component: () => import('./views/Cerca.vue'),
    },
    {
      path: '/ordenances-fiscals',
      name: 'ordenances-fiscals',
      component: () => import('./views/Matriu.vue'),
    },
    {
      path: '/agents',
      name: 'agents',
      component: () => import('./views/Agents.vue'),
    },
    // L'antiga pàgina del servidor MCP (decisió 74: el MCP va fora). Es manté
    // l'adreça perquè hi ha enllaços fora (i al llms.txt dels desplegaments
    // vells) que hi apunten.
    { path: '/mcp', redirect: '/agents' },
    // La pàgina d'accés i plans es va retirar mentre els comptes no existeixin;
    // el contingut es conserva a `docs/roadmap.md`. Qui tingui l'adreça antiga
    // torna a la portada.
    { path: '/plans', redirect: '/' },
    {
      path: '/contacte',
      name: 'contacte',
      component: () => import('./views/Contacte.vue'),
    },
    {
      path: '/avis-legal',
      name: 'avis-legal',
      component: () => import('./views/AvisLegal.vue'),
    },
    {
      path: '/privacitat',
      name: 'privacitat',
      component: () => import('./views/Privacitat.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'no-trobada',
      component: () => import('./views/NoTrobada.vue'),
    },
  ],
  scrollBehavior(to, from, saved) {
    // Tornar enrere ha de deixar la pàgina on era.
    if (saved) return saved
    // Els enllaços dins del document (`#seccio`) han d'anar al seu lloc: si es
    // respon sempre `{ top: 0 }`, el clic sembla que no faci res perquè porta
    // al capdamunt.
    if (to.hash) {
      // `to.hash` pot ser qualsevol id; els ids amb números al davant no són
      // selectors CSS vàlids, així que es busca per atribut.
      const id = decodeURIComponent(to.hash.slice(1))
      return { el: `[id=${JSON.stringify(id)}]`, top: 84, behavior: 'smooth' }
    }
    // Un filtre o un ordre que només canvia la consulta no mou la pàgina.
    if (to.path === from.path) return false
    return { top: 0 }
  },
})

// Cada ruta té el seu títol, la seva descripció i la seva URL canònica. L'HTML
// és el mateix per a totes les rutes; la Pages Function de `/municipi/*`
// injecta les metadades bones abans que el JavaScript s'executi i les vistes
// les refinen quan ja tenen el nom del municipi o del document (issue #70).
router.afterEach((to) => {
  const metadades = metadadesRuta(to)
  actualitzaMetadades({
    ...metadades,
    url: `${ORIGEN}${to.path}`,
  })
})
