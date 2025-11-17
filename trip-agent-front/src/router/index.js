import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import TripMaster from '../views/TripMaster.vue'
import ManuChat from '../views/ManuChat.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/trip-master',
    name: 'TripMaster',
    component: TripMaster
  },
  {
    path: '/manu-chat',
    name: 'ManuChat',
    component: ManuChat
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router