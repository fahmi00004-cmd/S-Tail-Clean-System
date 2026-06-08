<template>
  <div class="app-shell">
    <header>
      <h1>Tailor System 2.0</h1>
      <p>Clean Architecture · DDD · Pinia · Dexie</p>
    </header>

    <OrderDashboard />
  </div>
</template>

<script setup lang="ts">
import OrderDashboard from './ui/components/OrderDashboard.vue';
</script>

<style scoped>
.app-shell {
  font-family: system-ui, sans-serif;
  padding: 2rem;
  max-width: 980px;
  margin: 0 auto;
}
header {
  margin-bottom: 2rem;
}
</style>
