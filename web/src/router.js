import { createRouter, createWebHistory } from 'vue-router'
import Llistat from './views/Llistat.vue'
import Municipi from './views/Municipi.vue'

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
    // L'antiga pàgina del servidor MCP. Es manté l'adreça perquè hi ha enllaços
    // fora (i al llms.txt dels desplegaments vells) que hi apunten.
    { path: '/mcp', redirect: '/agents' },
    { path: '/:pathMatch(.*)*', redirect: '/' },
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
      return { el: `[id=${JSON.stringify(id)}]`, top: 16, behavior: 'smooth' }
    }
    return { top: 0 }
  },
})

// Cada ruta és la seva pròpia URL canònica. L'HTML no en porta cap (és el
// mateix per a totes les rutes); aquí es crea i s'actualitza a cada navegació.
const ORIGEN = 'https://municipia.cat'

function etiqueta(selector, crea) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = crea()
    document.head.appendChild(el)
  }
  return el
}

router.afterEach((to) => {
  const url = `${ORIGEN}${to.path}`
  etiqueta('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' })).href = url
  etiqueta('meta[property="og:url"]', () => {
    const meta = document.createElement('meta')
    meta.setAttribute('property', 'og:url')
    return meta
  }).setAttribute('content', url)
})
