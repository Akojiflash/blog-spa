<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function submit() {
  error.value = ''
  loading.value = true
  try {
    await auth.login({ email: email.value, password: password.value })
    router.push(route.query.redirect || '/')
  } catch (e) {
    error.value = e.response?.data?.message || 'Login failed.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="form-page">
    <h1>Log in</h1>
    <form @submit.prevent="submit">
      <label>Email<input v-model="email" type="email" required /></label>
      <label>Password<input v-model="password" type="password" required /></label>
      <p v-if="error" class="error">{{ error }}</p>
      <button type="submit" :disabled="loading">{{ loading ? 'Logging in...' : 'Log in' }}</button>
    </form>
    <p>No account? <router-link to="/register">Register</router-link></p>
  </div>
</template>

<style scoped>
.form-page { max-width: 360px; margin: 0 auto; }
form { display: flex; flex-direction: column; gap: 0.75rem; }
label { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.9rem; }
input { padding: 0.5rem; border-radius: 6px; border: 1px solid #ddd; }
button { background: #1a1a1a; color: #fff; border: none; padding: 0.6rem; border-radius: 6px; cursor: pointer; }
.error { color: #c0392b; font-size: 0.9rem; }
</style>
