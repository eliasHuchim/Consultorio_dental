<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Contacto', href: '#contacto' },
]

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}
</script>

<template>
  <header class="navbar">
    <div class="navbar__container">
      <a href="#inicio" class="navbar__brand">Consultorio Dental</a>

      <button
        type="button"
        class="navbar__toggle"
        :aria-expanded="isMenuOpen"
        aria-controls="main-menu"
        :aria-label="isMenuOpen ? 'Cerrar menú' : 'Abrir menú'"
        @click="toggleMenu"
      >
        <span class="navbar__bar"></span>
        <span class="navbar__bar"></span>
        <span class="navbar__bar"></span>
      </button>

      <nav
        id="main-menu"
        class="navbar__menu"
        :class="{ 'navbar__menu--open': isMenuOpen }"
      >
        <ul class="navbar__list">
          <li v-for="link in links" :key="link.href">
            <a :href="link.href" class="navbar__link" @click="closeMenu">
              {{ link.label }}
            </a>
          </li>
        </ul>

        <a href="#contacto" class="navbar__cta" @click="closeMenu">
          Agenda tu cita
        </a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
/* estilo movil */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--color-background);
  box-shadow: 0 2px 8px rgb(0 0 0 / 0.08);
}

.navbar__container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 1.5rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
}

.navbar__brand {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-primary);
  text-decoration: none;
}

.navbar__toggle {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 0.5rem;
  background: none;
  border: none;
  cursor: pointer;
}

.navbar__bar {
  width: 24px;
  height: 3px;
  background-color: var(--color-text);
  border-radius: 2px;
}

.navbar__menu {
  display: none;
  width: 100%;
  flex-direction: column;
  gap: 1rem;
  padding-top: 1rem;
}

.navbar__menu--open {
  display: flex;
}

.navbar__list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.navbar__link {
  display: block;
  padding: 0.5rem 0;
  color: var(--color-text);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.navbar__link:hover {
  color: var(--color-primary);
}

.navbar__cta {
  padding: 0.75rem 1.25rem;
  background-color: var(--color-primary);
  color: #fff;
  text-align: center;
  text-decoration: none;
  font-weight: 600;
  border-radius: 999px;
  transition: background-color 0.2s;
}

.navbar__cta:hover {
  background-color: var(--color-primary-dark);
}

/* ===== TABLET Y ESCRITORIO ===== */
@media (min-width: 768px) {
  .navbar__toggle {
    display: none;
  }

  .navbar__menu {
    display: flex;
    flex-direction: row;
    align-items: center;
    width: auto;
    padding-top: 0;
    gap: 2rem;
  }

  .navbar__list {
    flex-direction: row;
    gap: 1.5rem;
  }
}
</style>
