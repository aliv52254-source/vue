import { createMemoryHistory, createRouter } from 'vue-router'

import index from '../publicc/index.vue'
import About from '../publicc/about.vue'

const routes = [
  { path: '/', component: index  },
  { path: '/about', component: About },
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

export default router