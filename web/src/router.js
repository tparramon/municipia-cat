import { createRouter, createWebHistory } from 'vue-router'
import Llistat from './views/Llistat.vue'
import Municipi from './views/Municipi.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'llistat', component: Llistat },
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
    { path: '/municipi/:ine', name: 'municipi', component: Municipi, props: true },
    {
      path: '/cerca',
      name: 'cerca',
      component: () => import('./views/Cerca.vue'),
    },
    {
      path: '/mcp',
      name: 'mcp',
      component: () => import('./views/Mcp.vue'),
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, saved) {
    return saved ?? { top: 0 }
  },
})
