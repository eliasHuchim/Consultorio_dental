<template>
  <section class="not-found">
    <p class="not-found__code">404</p>
    <h1 class="not-found__title">Página no encontrada</h1>
    <p class="not-found__text">La página que buscas no existe o fue movida.</p>
    <RouterLink to="/" class="not-found__link">Volver al inicio</RouterLink>
  </section>
</template>

<style scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 6rem 1.5rem;
  text-align: center;
}

.not-found__code {
  font-size: clamp(4rem, 15vw, 8rem);
  font-weight: 800;
  line-height: 1;
  color: var(--color-primary);
}

.not-found__title {
  font-size: clamp(1.5rem, 4vw, 2rem);
}

.not-found__text {
  color: #64748b;
}

.not-found__link {
  margin-top: 1rem;
  padding: 0.75rem 1.5rem;
  background-color: var(--color-primary);
  color: #fff;
  text-decoration: none;
  font-weight: 600;
  border-radius: 999px;
}
</style>