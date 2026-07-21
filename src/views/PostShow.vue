<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import api from '../api/axios'
import { useAuthStore } from '../stores/auth'

const route = useRoute()
const auth = useAuthStore()

const post = ref(null)
const loading = ref(true)
const newComment = ref('')
const submitting = ref(false)

async function loadPost() {
  loading.value = true
  const { data } = await api.get(`/posts/${route.params.slug}`)
  post.value = data
  loading.value = false
}

async function submitComment() {
  if (!newComment.value.trim()) return
  submitting.value = true
  try {
    await api.post(`/posts/${post.value.id}/comments`, { body: newComment.value })
    newComment.value = ''
    await loadPost()
  } finally {
    submitting.value = false
  }
}

onMounted(loadPost)
</script>

<template>
  <div v-if="loading">Loading...</div>
  <article v-else-if="post">
    <h1>{{ post.title }}</h1>
    <p class="meta">by {{ post.user?.name }} · {{ post.category?.name || 'Uncategorized' }}</p>
    <div class="body" v-html="post.body"></div>

    <section class="comments">
      <h2>Comments ({{ post.comments?.length || 0 }})</h2>

      <div v-if="auth.isLoggedIn" class="comment-form">
        <textarea v-model="newComment" rows="3" placeholder="Write a comment..."></textarea>
        <button @click="submitComment" :disabled="submitting">Post comment</button>
      </div>
      <p v-else><router-link to="/login">Log in</router-link> to leave a comment.</p>

      <ul class="comment-list">
        <li v-for="comment in post.comments" :key="comment.id">
          <strong>{{ comment.user?.name }}</strong>
          <p>{{ comment.body }}</p>
        </li>
      </ul>
    </section>
  </article>
</template>

<style scoped>
.meta { color: #888; font-size: 0.9rem; }
.body { line-height: 1.7; margin: 1.5rem 0; }
.comments { border-top: 1px solid #eee; padding-top: 1.5rem; }
.comment-form { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1.5rem; }
.comment-form textarea { padding: 0.6rem; border-radius: 6px; border: 1px solid #ddd; font-family: inherit; }
.comment-form button { align-self: flex-start; background: #1a1a1a; color: #fff; border: none; padding: 0.5rem 1rem; border-radius: 6px; cursor: pointer; }
.comment-list { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 1rem; }
.comment-list li { background: #fff; padding: 0.75rem 1rem; border-radius: 6px; border: 1px solid #eee; }
</style>
