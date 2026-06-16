import { createRouter, createWebHashHistory } from 'vue-router'
import DatasetPage from '../views/DatasetPage.vue'
import GrafikonaPage from '../views/GrafikonaPage.vue'
import PredikcijaPage from '../views/PredikcijaPage.vue'

const routes = [
  { path: '/', component: DatasetPage },
  { path: '/grafovi', component: GrafikonaPage },
  { path: '/predikcije', component: PredikcijaPage }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
