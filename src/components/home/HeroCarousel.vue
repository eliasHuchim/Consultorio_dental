<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { banners } from '../../data/banners.js'

const AUTOPLAY_DELAY = 5000 // 5 segundos
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const currentIndex = ref(0)

let timerId = null
let isPaused = false

function next() {
  currentIndex.value = (currentIndex.value + 1) % banners.length
}

function prev() {
  currentIndex.value = (currentIndex.value - 1 + banners.length) % banners.length
}

function goTo(index) {
  currentIndex.value = index
}

// se encarga de programar el cambio de imafen automáticamente
function scheduleNext() {
  clearTimeout(timerId)
  if (isPaused || prefersReducedMotion) return
  timerId = setTimeout(next, AUTOPLAY_DELAY)
}

function pause() {
  isPaused = true
  clearTimeout(timerId)
}

function resume() {
  isPaused = false
  scheduleNext()
}

// Cada vez que cambia la imagen la cuenta empieza de nuevo
watch(currentIndex, scheduleNext)

onMounted(scheduleNext)
onUnmounted(() => clearTimeout(timerId))
</script>

<template>
  <section class="carousel" aria-roledescription="carrusel" aria-label="Presentación del consultorio" @mouseenter="pause"
    @mouseleave="resume">
    <div class="carousel__track">
      <article v-for="(banner, index) in banners" :key="banner.id" class="carousel__slide"
        :class="{ 'carousel__slide--active': index === currentIndex }" :aria-hidden="index !== currentIndex">
        <img
          :src="banner.image"
          :alt="banner.alt"
          class="carousel__image"
          :style="{ objectPosition: banner.position }"
        />

        <div class="carousel__content">
          <h2 class="carousel__title">{{ banner.title }}</h2>
          <p class="carousel__text">{{ banner.text }}</p>
        </div>
      </article>
    </div>

    <button type="button" class="carousel__arrow carousel__arrow--prev" aria-label="Imagen anterior"
      @click="prev">‹</button>

    <button type="button" class="carousel__arrow carousel__arrow--next" aria-label="Imagen siguiente"
      @click="next">›</button>

    <div class="carousel__indicators">
      <button v-for="(banner, index) in banners" :key="banner.id" type="button" class="carousel__dot"
        :class="{ 'carousel__dot--active': index === currentIndex }" :aria-label="`Ir a la imagen ${index + 1}`"
        :aria-current="index === currentIndex" @click="goTo(index)"></button>
    </div>
  </section>
</template>

<style scoped>
/* movil */
.carousel {
  position: relative;
  overflow: hidden;
  background-color: #0f172a;
}

.carousel__track {
  position: relative;
  aspect-ratio: 4 / 3;
  width: 100%;
  max-height: 80vh;
}

.carousel__slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.8s ease;
}

.carousel__slide--active {
  opacity: 1;
}

.carousel__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.carousel__content {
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

.carousel__title {
  max-width: 16ch;
  font-size: clamp(1.5rem, 5vw, 3rem);
  line-height: 1.2;
  text-shadow: 0 2px 12px rgb(0 0 0 / 0.5);
}

.carousel__text {
  font-size: clamp(1rem, 2.5vw, 1.25rem);
  max-width: 36ch;
  text-shadow: 0 1px 8px rgb(0 0 0 / 0.5);
}

/* Flechas del carrusel */
.carousel__arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 2.5rem;
  height: 2.5rem;
  border: none;
  border-radius: 50%;
  background-color: rgb(255 255 255 / 0.8);
  color: var(--color-text);
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.2s;
}

.carousel__arrow:hover {
  background-color: #fff;
}

.carousel__arrow--prev {
  left: 1rem;
}

.carousel__arrow--next {
  right: 1rem;
}

/* Indicadores */
.carousel__indicators {
  position: absolute;
  bottom: 1.25rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
}

.carousel__dot {
  width: 0.75rem;
  height: 0.75rem;
  border: 2px solid #fff;
  border-radius: 50%;
  background-color: transparent;
  cursor: pointer;
  transition: background-color 0.3s, transform 0.3s;
}

.carousel__dot--active {
  background-color: #fff;
  transform: scale(1.2);
}

/* como se ve en tablets y en pc con pantallas medianas */
@media (min-width: 768px) {
  .carousel__track {
    aspect-ratio: 16 / 9;
  }

  .carousel__content {
    justify-content: center;
    padding: 3rem 5rem;
    background: linear-gradient(
      to right,
      rgb(0 0 0 / 0.7) 0%,
      rgb(0 0 0 / 0.45) 35%,
      transparent 70%
    );
  }
}

/*
  pc lo que cambio es que las fotos no se ven bien en pc pero si en celular asi que se puso donde esta el texto un fondo
*/
@media (min-width: 1024px) {
  .carousel__track {
    aspect-ratio: auto;
    height: clamp(420px, 70vh, 680px);
    max-height: none;
  }

  .carousel__image {
    position: absolute;
    top: 0;
    right: 0;
    width: 60%;
  }

  .carousel__content {
    right: auto;
    width: 40%;
    padding: 3rem 3rem 3rem 5rem;
    background: var(--color-primary-dark);
  }
  .carousel__title,
  .carousel__text {
    text-shadow: none;
  }
}
</style>
