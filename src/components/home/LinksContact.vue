<script setup>
import BotonEnlace from '../ui/linksButton.vue'
import { enlacesContacto } from '../../data/links.js'
</script>

<template>
  <section class="enlaces">
    <div class="enlaces__contenedor">
      <h2 class="enlaces__titulo">Contáctanos</h2>
      <p class="enlaces__subtitulo">Agenda tu cita o síguenos en nuestras redes.</p>

      <div class="enlaces__lista">
        <BotonEnlace
          v-for="enlace in enlacesContacto"
          :key="enlace.id"
          :texto="enlace.texto"
          :url="enlace.url"
          :icono="enlace.icono"
          :color="enlace.color"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.enlaces {
  padding: 3rem 1.5rem;
  background-color: #f8fafc;
}

.enlaces__contenedor {
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}

.enlaces__titulo {
  font-size: clamp(1.5rem, 4vw, 2.25rem);
  color: var(--color-primario);
}

.enlaces__subtitulo {
  margin: 0.5rem 0 2rem;
  color: #64748b;
}

.enlaces__lista {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
  text-align: left;
}
</style>