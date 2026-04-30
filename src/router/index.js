import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import PokemonView from '@/views/PokemonView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/pokemon/:name', component: PokemonView }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
