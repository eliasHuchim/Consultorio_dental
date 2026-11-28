<script setup>
import SectionHeader from '../ui/SectionHeader.vue'
import clinicImage from '../../assets/about/staff.jpg'

const FOUNDED_YEAR = 2027
const yearsOfExperience = new Date().getFullYear() - FOUNDED_YEAR

const stats = [
  { id: 'years', value: `+${yearsOfExperience}`, label: 'Años de experiencia' },
  { id: 'patients', value: '+1', label: 'Pacientes atendidos' },
  { id: 'specialists', value: '0', label: 'Especialistas' },
]
</script>

<template>
  <section class="about">
    <div class="about__container">
      <SectionHeader
        title="Sobre nosotros"
        subtitle="informacion "
      />

      <div class="about__content">
        <img :src="clinicImage" alt="foto1" class="about__image" />

        <div class="about__text">
          <h3 class="about__heading">aqui va los años que opera {{ FOUNDED_YEAR }}</h3>
          <p class="about__paragraph">
            informacion de la clinica
          </p>
          <p class="about__paragraph">
            informacion de la clinica
          </p>

          <ul class="about__stats">
            <li v-for="stat in stats" :key="stat.id" class="about__stat">
              <span class="about__stat-value">{{ stat.value }}</span>
              <span class="about__stat-label">{{ stat.label }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* móvil osea en una sola columna */
.about {
  padding: 4rem 1.5rem;
  background-color: #f8fafc;
}

.about__container {
  max-width: 1200px;
  margin: 0 auto;
}

.about__content {
  display: grid;
  gap: 2.5rem;
  align-items: center;
}

.about__image {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 1rem;
  box-shadow: 0 12px 24px rgb(0 0 0 / 0.08);
}

.about__text {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.about__heading {
  font-size: 1.5rem;
}

.about__paragraph {
  color: #475569;
}

.about__stats {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 1rem;
}

.about__stat {
  display: flex;
  flex-direction: column;
  padding: 1rem 0.5rem;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
  text-align: center;
}

.about__stat-value {
  font-size: clamp(1.5rem, 4vw, 2rem);
  font-weight: 700;
  color: var(--color-primary);
}

.about__stat-label {
  font-size: 0.875rem;
  color: #64748b;
}

/* modo escritorio foto y texto lado a lado */
@media (min-width: 900px) {
  .about__content {
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
  }
}
</style>