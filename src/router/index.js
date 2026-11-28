import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { clinicInfo } from '../data/clinic.js'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'Inicio' },
  },
  {
    path: '/servicios',
    name: 'services',
    component: () => import('../views/ServicesView.vue'),
    meta: { title: 'Servicios' },
  },
  {
    path: '/nosotros',
    name: 'about',
    component: () => import('../views/AboutView.vue'),
    meta: { title: 'Nosotros' },
  },
  {
    path: '/citas',
    name: 'appointment',
    component: () => import('../views/AppointmentView.vue'),
    meta: { title: 'Agenda tu cita' },
  },
  {
    // Cualquier URL que no coincida con las anteriores dira que no existe
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
    meta: { title: 'Página no encontrada' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  // Al cambiar de página empezara arriba del todo
  scrollBehavior() {
    return { top: 0 }
  },
})

// Después de cada navegación cambiar el título de la pestaña donde esta
router.afterEach((to) => {
  document.title = `${to.meta.title} | ${clinicInfo.name}`
})

export default router