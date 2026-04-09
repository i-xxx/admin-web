import { createRouter, createWebHistory } from 'vue-router'
import type { Component } from 'vue'
import LoginView from '../views/basePages/LoginView.vue'
import NotFound from '../views/basePages/NotFound.vue'

const pageModules = import.meta.glob('../views/**/*.vue', { eager: true }) as Record<string, { default: Component }>

const toRoutePath = (filePath: string) => {
  const path = filePath
    .replace(/^\.\.\/views/, '')
    .replace(/\.vue$/, '')
    .replace(/\/index$/, '')
    .replace(/\/+/g, '/')

  return path || '/'
}

const pageRoutes = Object.keys(pageModules)
  .filter((filePath) => !filePath.includes('/basePages/'))
  .map((filePath) => {
    const routePath = toRoutePath(filePath)
    const routeName = `page-${routePath === '/' ? 'index' : routePath.slice(1).replace(/\//g, '-')}`

    return {
      path: routePath,
      name: routeName,
      component: pageModules[filePath]!.default,
    }
  })

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    ...pageRoutes,
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFound
    }
  ]
})

export default router
