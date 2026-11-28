<script setup>
import LinkButton from '../ui/LinkButton.vue'
import SectionHeader from '../ui/SectionHeader.vue'
import { contactLinks } from '../../data/links.js'
</script>

<template>
  <section class="contact-links">
    <div class="contact-links__container">
      <SectionHeader title="Contáctanos"
        subtitle="Agenda tu valoración y permítenos acompañarte en el cuidado de tu salud bucal." />
      <div class="contact-links__list">
        <LinkButton
          v-for="link in contactLinks"
          :key="link.id"
          :label="link.label"
          :url="link.url"
          :icon="link.icon"
          :color="link.color"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-links {
  padding: 3rem 1.5rem;
  background-color: #f8fafc;
}

.contact-links__container {
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}

.contact-links__list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
  text-align: left;
}
</style>
