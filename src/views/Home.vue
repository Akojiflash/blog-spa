<script setup>
import { ref, onMounted } from 'vue'
import api from '../api/axios'

const posts = ref([])
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    const { data } = await api.get('/posts')
    posts.value = data.data
  } catch (e) {
    error.value = 'Could not load posts.'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <h1>Latest Posts</h1>
    <p v-if="loading">Loading...</p>
    <p v-else-if="error">{{ error }}</p>
    <p v-else-if="!posts.length">No posts yet.</p>
    <div v-else class="posts">
      <article v-for="post in posts" :key="post.id" class="post-card">
        <router-link :to="`/posts/${post.slug}`" class="title">{{ post.title }}</router-link>
        <p class="meta">by {{ post.user?.name }} · {{ post.category?.name || 'Uncategorized' }}</p>
        <p class="excerpt">{{ post.excerpt }}</p>
      </article>
    </div>
  </div>
</template>

<style scoped>
.posts { display: flex; flex-direction: column; gap: 1.5rem; }
.post-card { background: #fff; padding: 1.25rem; border-radius: 8px; border: 1px solid #eee; }
.title { font-size: 1.3rem; font-weight: 600; text-decoration: none; color: #1a1a1a; }
.meta { font-size: 0.85rem; color: #888; margin: 0.25rem 0; }
.excerpt { color: #444; }
</style>
