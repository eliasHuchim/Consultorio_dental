<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
})
</script>

<template>
  <header class="section-header">
    <h2 class="section-header__title">{{ title }}</h2>
    <p v-if="subtitle" class="section-header__subtitle">{{ subtitle }}</p>
  </header>
</template>

<style scoped>
.section-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.section-header__title {
  font-size: clamp(1.5rem, 4vw, 2.25rem);
  color: var(--color-primary);
}

.section-header__subtitle {
  max-width: 50ch;
  margin: 0.5rem auto 0;
  color: #64748b;
}
</style>