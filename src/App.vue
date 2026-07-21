<script setup>
import { useAuthStore } from './stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

async function handleLogout() {
  await auth.logout()
  router.push({ name: 'home' })
}
</script>

<template>
  <div class="site">
    <header class="nav">
      <router-link to="/" class="brand">My Blog</router-link>
      <nav>
        <router-link to="/">Home</router-link>
        <template v-if="auth.isLoggedIn">
          <router-link to="/write">Write</router-link>
          <span class="user">Hi, {{ auth.user?.name }}</span>
          <button @click="handleLogout">Logout</button>
        </template>
        <template v-else>
          <router-link to="/login">Login</router-link>
          <router-link to="/register">Register</router-link>
        </template>
      </nav>
    </header>

    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: system-ui, -apple-system, sans-serif;
  background: #f8f8f7;
  color: #1a1a1a;
}
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: #fff;
  border-bottom: 1px solid #e5e5e5;
}
.brand {
  font-weight: 700;
  font-size: 1.2rem;
  text-decoration: none;
  color: #1a1a1a;
}
.nav nav {
  display: flex;
  gap: 1rem;
  align-items: center;
}
.nav a {
  text-decoration: none;
  color: #444;
}
.nav button {
  cursor: pointer;
  border: none;
  background: #1a1a1a;
  color: #fff;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
}
.content {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1rem;
}
</style>
