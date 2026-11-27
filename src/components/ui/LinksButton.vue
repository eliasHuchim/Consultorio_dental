<script setup>
import { Icon } from '@iconify/vue'

defineProps({
  texto: { type: String, required: true },
  url: { type: String, required: true },
  icono: { type: String, required: true },
  color: { type: String, default: 'var(--color-primario)' },
})
</script>

<template>
  <a
    :href="url"
    class="boton-enlace"
    :style="{ '--color-boton': color }"
    target="_blank"
    rel="noopener noreferrer"
  >
    <span class="boton-enlace__icono">
      <Icon :icon="icono" />
    </span>
    <span class="boton-enlace__texto">{{ texto }}</span>
    <Icon icon="fa6-solid:chevron-right" class="boton-enlace__flecha" />
  </a>
</template>

<style scoped>
.boton-enlace {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.5rem 1.25rem 0.5rem 0.5rem;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 999px;
  box-shadow: 0 2px 6px rgb(0 0 0 / 0.06);
  color: var(--color-texto);
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
}

.boton-enlace:hover {
  transform: translateY(-3px);
  border-color: var(--color-boton);
  box-shadow: 0 8px 20px rgb(0 0 0 / 0.1);
}

.boton-enlace:focus-visible {
  outline: 3px solid var(--color-boton);
  outline-offset: 3px;
}

.boton-enlace__icono {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background-color: var(--color-boton);
  color: #fff;
  font-size: 1.4rem;
}

.boton-enlace__texto {
  flex: 1;
}

.boton-enlace__flecha {
  color: #94a3b8;
  transition: transform 0.2s, color 0.2s;
}

.boton-enlace:hover .boton-enlace__flecha {
  color: var(--color-boton);
  transform: translateX(4px);
}
</style>