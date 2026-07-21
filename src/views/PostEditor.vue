<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api/axios'

const router = useRouter()

const title = ref('')
const excerpt = ref('')
const body = ref('')
const isPublished = ref(true)
const error = ref('')
const saving = ref(false)

async function submit() {
  error.value = ''
  saving.value = true
  try {
    const { data } = await api.post('/posts', {
      title: title.value,
      excerpt: excerpt.value,
      body: body.value,
      is_published: isPublished.value,
    })
    router.push(`/posts/${data.slug}`)
  } catch (e) {
    error.value = e.response?.data?.message || 'Could not save post.'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="editor">
    <h1>Write a post</h1>
    <form @submit.prevent="submit">
      <label>Title<input v-model="title" type="text" required /></label>
      <label>Excerpt<input v-model="excerpt" type="text" placeholder="Short summary" /></label>
      <label>Body<textarea v-model="body" rows="10" required></textarea></label>
      <label class="checkbox"><input v-model="isPublished" type="checkbox" /> Publish immediately</label>
      <p v-if="error" class="error">{{ error }}</p>
      <button type="submit" :disabled="saving">{{ saving ? 'Saving...' : 'Save post' }}</button>
    </form>
  </div>
</template>

<style scoped>
.editor { max-width: 700px; margin: 0 auto; }
form { display: flex; flex-direction: column; gap: 0.85rem; }
label { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.9rem; }
.checkbox { flex-direction: row; align-items: center; gap: 0.5rem; }
input, textarea { padding: 0.5rem; border-radius: 6px; border: 1px solid #ddd; font-family: inherit; }
button { background: #1a1a1a; color: #fff; border: none; padding: 0.6rem; border-radius: 6px; cursor: pointer; align-self: flex-start; }
.error { color: #c0392b; font-size: 0.9rem; }
</style>
