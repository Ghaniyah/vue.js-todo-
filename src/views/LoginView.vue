<template>
  <div class="login-container">
    <div class="form-wrapper">
      <h2>{{ isRegistering ? 'Register' : 'Login' }}</h2>
      <form @submit.prevent="handleSubmit">
        <div>
          <label for="username">Username:</label>
          <input type="text" v-model="username" id="username" required>
        </div>
        <div>
          <label for="password">Password:</label>
          <input type="password" v-model="password" id="password" required>
        </div>
        <button type="submit">{{ isRegistering ? 'Register' : 'Login' }}</button>
      </form>
      <p @click="isRegistering = !isRegistering">
        {{ isRegistering ? 'Already have an account? Login.' : 'Don’t have an account? Register.' }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';

const authStore = useAuthStore();
const username = ref<string>('');
const password = ref<string>('');
const isRegistering = ref<boolean>(false);

const handleSubmit = (): void => {
  if (isRegistering.value) {
    authStore.register(username.value, password.value);
  } else {
    authStore.login(username.value, password.value);
  }
};
</script>

<style scoped>
/* Add some basic styling for the form */
.login-container { display: flex; justify-content: center; align-items: center; height: 100vh; }
.form-wrapper { padding: 2rem; border: 1px solid #ccc; border-radius: 8px; }
form div { margin-bottom: 1rem; }
p { margin-top: 1rem; cursor: pointer; color: blue; }
</style>