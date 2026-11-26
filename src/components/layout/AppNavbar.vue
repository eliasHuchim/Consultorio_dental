<script setup>
import { ref } from 'vue'

const menuAbierto = ref(false)

const enlaces = [
  { texto: 'Inicio', href: '#inicio' },
  { texto: 'Servicios', href: '#servicios' },
  { texto: 'Nosotros', href: '#nosotros' },
  { texto: 'Contacto', href: '#contacto' },
]

function alternarMenu() {
  menuAbierto.value = !menuAbierto.value
}

function cerrarMenu() {
  menuAbierto.value = false
}
</script>

<template>
  <header class="navbar">
    <div class="navbar__contenedor">
      <a href="#inicio" class="navbar__marca">Consultorio Dental</a>

      <button
        type="button"
        class="navbar__toggle"
        :aria-expanded="menuAbierto"
        aria-controls="menu-principal"
        :aria-label="menuAbierto ? 'Cerrar menú' : 'Abrir menú'"
        @click="alternarMenu"
      >
        <span class="navbar__barra"></span>
        <span class="navbar__barra"></span>
        <span class="navbar__barra"></span>
      </button>

      <nav
        id="menu-principal"
        class="navbar__menu"
        :class="{ 'navbar__menu--abierto': menuAbierto }"
      >
        <ul class="navbar__lista">
          <li v-for="enlace in enlaces" :key="enlace.href">
            <a :href="enlace.href" class="navbar__enlace" @click="cerrarMenu">
              {{ enlace.texto }}
            </a>
          </li>
        </ul>

        <a href="#contacto" class="navbar__cta" @click="cerrarMenu">
          Agenda tu cita
        </a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
/* ===== estilo movil ===== */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--color-fondo);
  box-shadow: 0 2px 8px rgb(0 0 0 / 0.08);
}

.navbar__contenedor {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 1.5rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
}

.navbar__marca {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-primario);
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

.navbar__barra {
  width: 24px;
  height: 3px;
  background-color: var(--color-texto);
  border-radius: 2px;
}

.navbar__menu {
  display: none;
  width: 100%;
  flex-direction: column;
  gap: 1rem;
  padding-top: 1rem;
}

.navbar__menu--abierto {
  display: flex;
}

.navbar__lista {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.navbar__enlace {
  display: block;
  padding: 0.5rem 0;
  color: var(--color-texto);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.navbar__enlace:hover {
  color: var(--color-primario);
}

.navbar__cta {
  padding: 0.75rem 1.25rem;
  background-color: var(--color-primario);
  color: #fff;
  text-align: center;
  text-decoration: none;
  font-weight: 600;
  border-radius: 999px;
  transition: background-color 0.2s;
}

.navbar__cta:hover {
  background-color: var(--color-primario-oscuro);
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

  .navbar__lista {
    flex-direction: row;
    gap: 1.5rem;
  }
}
</style>