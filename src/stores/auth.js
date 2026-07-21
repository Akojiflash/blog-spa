import { defineStore } from 'pinia'
import api from '../api/axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    token: localStorage.getItem('token') || null,
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
  },

  actions: {
    async register(payload) {
      const { data } = await api.post('/register', payload)
      this.setSession(data)
    },

    async login(payload) {
      const { data } = await api.post('/login', payload)
      this.setSession(data)
    },

    async logout() {
      try {
        await api.post('/logout')
      } finally {
        this.clearSession()
      }
    },

    setSession(data) {
      this.user = data.user
      this.token = data.token
      localStorage.setItem('user', JSON.stringify(data.user))
      localStorage.setItem('token', data.token)
    },

    clearSession() {
      this.user = null
      this.token = null
      localStorage.removeItem('user')
      localStorage.removeItem('token')
    },
  },
})
