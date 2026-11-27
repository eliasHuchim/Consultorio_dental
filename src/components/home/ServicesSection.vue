<script setup>
import ServiceCard from '../ui/ServiceCard.vue'
import { services } from '../../data/services.js'
</script>

<template>
  <section class="services">
    <div class="services__container">
      <header class="services__header">
        <h2 class="services__title">Nuestros servicios</h2>
        <p class="services__subtitle">
          Tratamientos completos para cuidar tu salud bucal en cada etapa de tu vida.
        </p>
      </header>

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

.services__header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.services__title {
  font-size: clamp(1.5rem, 4vw, 2.25rem);
  color: var(--color-primary);
}

.services__subtitle {
  max-width: 50ch;
  margin: 0.5rem auto 0;
  color: #64748b;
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