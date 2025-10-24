<template>
  <header v-if="authStore.isAuthenticated">
    <nav>
      <span>Welcome!</span>
      <button @click="handleLogout">Logout</button>
    </nav>
  </header>
  <RouterView />
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router';
import { useAuthStore } from './stores/auth';

const authStore = useAuthStore();
const handleLogout = () => {
  authStore.logout();
};
</script>

<style scoped>
header {
  background: #f4f4f4;
  padding: 1rem;
  margin-bottom: 2rem;
}
nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>