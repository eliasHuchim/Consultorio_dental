<script setup>
import { Icon } from '@iconify/vue'

defineProps({
  label: { type: String, required: true },
  url: { type: String, required: true },
  icon: { type: String, required: true },
  color: { type: String, default: 'var(--color-primary)' },
})
</script>

<template>
  <a
    :href="url"
    class="link-button"
    :style="{ '--button-color': color }"
    target="_blank"
    rel="noopener noreferrer"
  >
    <span class="link-button__icon">
      <Icon :icon="icon" />
    </span>
    <span class="link-button__label">{{ label }}</span>
    <Icon icon="fa6-solid:chevron-right" class="link-button__arrow" />
  </a>
</template>

<style scoped>
.link-button {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.5rem 1.25rem 0.5rem 0.5rem;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 999px;
  box-shadow: 0 2px 6px rgb(0 0 0 / 0.06);
  color: var(--color-text);
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
}

.link-button:hover {
  transform: translateY(-3px);
  border-color: var(--button-color);
  box-shadow: 0 8px 20px rgb(0 0 0 / 0.1);
}

.link-button:focus-visible {
  outline: 3px solid var(--button-color);
  outline-offset: 3px;
}

.link-button__icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background-color: var(--button-color);
  color: #fff;
  font-size: 1.4rem;
}

.link-button__label {
  flex: 1;
}

.link-button__arrow {
  color: #94a3b8;
  transition: transform 0.2s, color 0.2s;
}

.link-button:hover .link-button__arrow {
  color: var(--button-color);
  transform: translateX(4px);
}
</style>
