<script setup>
import ServiceCard from '../ui/ServiceCard.vue'
import SectionHeader from '../ui/SectionHeader.vue'
import { services } from '../../data/services.js'
</script>

<template>
  <section class="services">
    <div class="services__container">
        <SectionHeader title="Nuestros servicios"
            subtitle="Contamos con atención especializada mediante profesionales de distintas áreas de la odontología." />

      <div class="services__grid">
        <ServiceCard
          v-for="service in services"
          :key="service.id"
          :icon="service.icon"
          :title="service.title"
          :description="service.description"
          :featured="service.featured"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
/* móvil: 1 columna */
.services {
  padding: 4rem 1.5rem;
}

.services__container {
  max-width: 1200px;
  margin: 0 auto;
}

.services__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

/* tablet: 2 columnas */
@media (min-width: 640px) {
  .services__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* escritorio: 3 columnas */
@media (min-width: 1024px) {
  .services__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>