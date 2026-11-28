<script setup>
import { Icon } from '@iconify/vue'
import { navLinks } from '../../data/navigation.js'
import { contactLinks } from '../../data/links.js'
import { clinicInfo } from '../../data/clinic.js'

const socialLinks = contactLinks.filter((link) => link.id !== 'location')
const phoneHref = `tel:${clinicInfo.phone.replaceAll(' ', '')}`
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer__container">
      <div class="footer__brand">
        <a href="#inicio" class="footer__logo">{{ clinicInfo.name }}</a>
        <p class="footer__description">{{ clinicInfo.description }}</p>

        <ul class="footer__social">
          <li v-for="link in socialLinks" :key="link.id">
            <a
              :href="link.url"
              class="footer__social-link"
              :aria-label="link.label"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon :icon="link.icon" />
            </a>
          </li>
        </ul>
      </div>

      <nav class="footer__column" aria-label="Navegación del pie de página">
        <h3 class="footer__heading">Navegación</h3>
        <ul class="footer__list">
          <li v-for="link in navLinks" :key="link.href">
            <a :href="link.href" class="footer__link">{{ link.label }}</a>
          </li>
        </ul>
      </nav>

      <div class="footer__column">
        <h3 class="footer__heading">Contacto</h3>
        <address class="footer__address">
          <p>{{ clinicInfo.address }}</p>
          <a :href="phoneHref" class="footer__link">{{ clinicInfo.phone }}</a>
          <a :href="`mailto:${clinicInfo.email}`" class="footer__link">{{ clinicInfo.email }}</a>
        </address>
      </div>

      <div class="footer__column">
        <h3 class="footer__heading">Horario</h3>
        <ul class="footer__list">
          <li v-for="line in clinicInfo.schedule" :key="line">{{ line }}</li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/* móvil: 1 columna */
.footer {
  background-color: #0f172a;
  color: #cbd5e1;
}

.footer__container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 1.5rem;
  display: grid;
  gap: 2.5rem;
}

.footer__brand {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.footer__logo {
  font-size: 1.25rem;
  font-weight: 700;
  color: #fff;
  text-decoration: none;
}

.footer__description {
  max-width: 40ch;
  font-size: 0.95rem;
}

.footer__social {
  list-style: none;
  display: flex;
  gap: 0.75rem;
}

.footer__social-link {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background-color: rgb(255 255 255 / 0.08);
  color: #fff;
  font-size: 1.1rem;
  transition: background-color 0.2s, transform 0.2s;
}

.footer__social-link:hover {
  background-color: var(--color-primary);
  transform: translateY(-2px);
}

.footer__heading {
  margin-bottom: 1rem;
  font-size: 1rem;
  color: #fff;
}

.footer__list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.footer__address {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-style: normal;
}

.footer__link {
  color: inherit;
  text-decoration: none;
  transition: color 0.2s;
}

.footer__link:hover {
  color: #fff;
  text-decoration: underline;
}

.footer__bottom {
  padding: 1.5rem;
  border-top: 1px solid rgb(255 255 255 / 0.1);
  text-align: center;
  font-size: 0.875rem;
  color: #94a3b8;
}

/* tablet: 2 columnas */
@media (min-width: 640px) {
  .footer__container {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* escritorio: la primera columna más ancha */
@media (min-width: 1024px) {
  .footer__container {
    grid-template-columns: 2fr 1fr 1fr 1fr;
  }
}
</style>