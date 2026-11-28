<script setup>
import AppNavbar from './components/layout/AppNavbar.vue'
import HeroCarousel from './components/home/HeroCarousel.vue'
import ContactLinks from './components/home/ContactLinks.vue'
import ServicesSection from './components/home/ServicesSection.vue'
import AboutSection from './components/home/AboutSection.vue'
import AppFooter from './components/layout/AppFooter.vue'

const sections = ['formulario']
</script>

<template>
  <AppNavbar />

  <main>
    <HeroCarousel id="inicio" />
    <ContactLinks />
    <ServicesSection id="servicios" />
    <AboutSection id="nosotros" />
    

    <section
      v-for="section in sections"
      :key="section"
      :id="section"
      class="temp-section"
    >
      <h2>{{ section }}</h2>
    </section>
  </main>
  <AppFooter />
</template>

<style scoped>
.temp-section {
  min-height: 100vh;
  padding: 2rem;
  text-transform: capitalize;
}

.temp-section:nth-child(even) {
  background-color: #f1f5f9;
}
</style>
