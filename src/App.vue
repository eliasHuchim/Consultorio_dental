<script setup>
import AppNavbar from './components/layout/AppNavbar.vue'
import HeroCarousel from './components/home/HeroCarousel.vue'
import LinksContact from './components/home/LinksContact.vue'

const secciones = ['servicios', 'nosotros', 'contacto']
</script>

<template>
  <AppNavbar />


  <main>
    <HeroCarousel id="inicio" />
  <LinksContact />
    <section
      v-for="seccion in secciones"
      :key="seccion"
      :id="seccion"
      class="seccion-temporal"
    >
      <h2>{{ seccion }}</h2>
    </section>
  </main>
</template>

<style scoped>
.seccion-temporal {
  min-height: 100vh;
  padding: 2rem;
  text-transform: capitalize;
}

.seccion-temporal:nth-child(even) {
  background-color: #f1f5f9;
}
</style>