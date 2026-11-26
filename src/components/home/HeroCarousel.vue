<script setup>
import { ref } from 'vue'
import { banners } from '../../data/banners.js'

const indiceActual = ref(0)

function siguiente() {
  indiceActual.value = (indiceActual.value + 1) % banners.length
}

function anterior() {
  indiceActual.value = (indiceActual.value - 1 + banners.length) % banners.length
}

function irA(indice) {
  indiceActual.value = indice
}
</script>

<template>
  <section class="carrusel" aria-roledescription="carrusel" aria-label="Presentación del consultorio">
    <div class="carrusel__pista">
      <article
        v-for="(banner, indice) in banners"
        :key="banner.id"
        class="carrusel__slide"
        :class="{ 'carrusel__slide--activo': indice === indiceActual }"
        :aria-hidden="indice !== indiceActual"
      >
        <img :src="banner.imagen" :alt="banner.alt" class="carrusel__imagen" />

        <div class="carrusel__contenido">
          <h2 class="carrusel__titulo">{{ banner.titulo }}</h2>
          <p class="carrusel__texto">{{ banner.texto }}</p>
        </div>
      </article>
    </div>

    <button
      type="button"
      class="carrusel__flecha carrusel__flecha--anterior"
      aria-label="Imagen anterior"
      @click="anterior"
    >‹</button>

    <button
      type="button"
      class="carrusel__flecha carrusel__flecha--siguiente"
      aria-label="Imagen siguiente"
      @click="siguiente"
    >›</button>

    <div class="carrusel__indicadores">
      <button
        v-for="(banner, indice) in banners"
        :key="banner.id"
        type="button"
        class="carrusel__punto"
        :class="{ 'carrusel__punto--activo': indice === indiceActual }"
        :aria-label="`Ir a la imagen ${indice + 1}`"
        :aria-current="indice === indiceActual"
        @click="irA(indice)"
      ></button>
    </div>
  </section>
</template>

<style scoped>
    /*movil*/
.carrusel {
  position: relative;
  overflow: hidden;
  background-color: #0f172a;
}

.carrusel__pista {
  position: relative;
  aspect-ratio: 4 / 3;
  max-height: 80vh;
}

.carrusel__slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.8s ease;
}

.carrusel__slide--activo {
  opacity: 1;
}

.carrusel__imagen {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.carrusel__contenido {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 0.5rem;
  padding: 1.5rem 1.5rem 3.5rem;
  color: #fff;
  background: linear-gradient(to top, rgb(0 0 0 / 0.7), transparent 60%);
}

.carrusel__titulo {
  font-size: clamp(1.5rem, 5vw, 3rem);
  line-height: 1.2;
}

.carrusel__texto {
  font-size: clamp(1rem, 2.5vw, 1.25rem);
  max-width: 40ch;
}

/* Flechas del carusel*/
.carrusel__flecha {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 2.5rem;
  height: 2.5rem;
  border: none;
  border-radius: 50%;
  background-color: rgb(255 255 255 / 0.8);
  color: var(--color-texto);
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.2s;
}

.carrusel__flecha:hover {
  background-color: #fff;
}

.carrusel__flecha--anterior {
  left: 1rem;
}

.carrusel__flecha--siguiente {
  right: 1rem;
}

/* Indicadores */
.carrusel__indicadores {
  position: absolute;
  bottom: 1.25rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
}

.carrusel__punto {
  width: 0.75rem;
  height: 0.75rem;
  border: 2px solid #fff;
  border-radius: 50%;
  background-color: transparent;
  cursor: pointer;
  transition: background-color 0.3s, transform 0.3s;
}

.carrusel__punto--activo {
  background-color: #fff;
  transform: scale(1.2);
}

/* como se ve en tablets y en pc con pantallas medianas*/
@media (min-width: 768px) {
  .carrusel__pista {
    aspect-ratio: 16 / 9;
  }

  .carrusel__contenido {
    justify-content: center;
    padding: 3rem 5rem;
    background: linear-gradient(to right, rgb(0 0 0 / 0.65), transparent 70%);
  }
}

/*para escritorios grandes(osea pantallas grandes pues)*/
@media (min-width: 1200px) {
  .carrusel__pista {
    aspect-ratio: 21 / 9;
  }
}
</style>