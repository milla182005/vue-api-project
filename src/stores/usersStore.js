import { defineStore } from 'pinia'

export const useUsersStore = defineStore('users', {
  state: () => ({
    users: [],
    loading: false,
    error: null
  }),

  getters: {
    totalUsers: (state) => state.users.length
  },

  actions: {
    async fetchUsers() {
      this.loading = true
      this.error = null

      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users'
        )

        // 🔴 OBLIGATOIRE avec fetch
        if (!response.ok) {
          throw new Error(`Erreur ${response.status}`)
        }

        const data = await response.json()
        this.users = data

      } catch (err) {
        this.error = 'Erreur lors du chargement des utilisateurs'
        console.error(err)
      } finally {
        this.loading = false
      }
    }
  }
})
