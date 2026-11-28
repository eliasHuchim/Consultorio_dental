<script setup>
import AppNavbar from './components/layout/AppNavbar.vue'
import AppFooter from './components/layout/AppFooter.vue'
</script>

<template>
  <AppNavbar />

  <main class="main">
    <RouterView />
  </main>

  <AppFooter />
</template>

<style scoped>
.main {
  flex: 1;
}
</style>