<script setup>
import { Icon } from '@iconify/vue'

defineProps({
  icon: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  featured: { type: Boolean, default: false },
})
</script>

<template>
  <article class="service-card" :class="{ 'service-card--featured': featured }">
    <span v-if="featured" class="service-card__badge">Más solicitado</span>

    <div class="service-card__icon">
      <Icon :icon="icon" />
    </div>

    <h3 class="service-card__title">{{ title }}</h3>
    <p class="service-card__description">{{ description }}</p>
  </article>
</template>

<style scoped>
.service-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 2rem 1.5rem;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  box-shadow: 0 2px 6px rgb(0 0 0 / 0.05);
  transition: transform 0.2s, box-shadow 0.2s;
}

.service-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgb(0 0 0 / 0.08);
}

.service-card--featured {
  border: 2px solid var(--color-primary);
}

.service-card__badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  padding: 0.25rem 0.75rem;
  background-color: var(--color-primary);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 999px;
}

.service-card__icon {
  display: grid;
  place-items: center;
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 0.75rem;
  background-color: var(--color-primary-light);
  color: var(--color-primary);
  font-size: 1.75rem;
}

.service-card__title {
  font-size: 1.25rem;
}

.service-card__description {
  color: #64748b;
}
</style>