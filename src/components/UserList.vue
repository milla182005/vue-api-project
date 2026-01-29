<script setup>
import { onMounted, ref, computed } from 'vue'
import { useUsersStore } from '../stores/usersStore'

const store = useUsersStore()
const selectedCity = ref('')

onMounted(() => {
  store.fetchUsers()
})

const cities = computed(() => {
  return [...new Set(store.users.map(user => user.address.city))]
})

const filteredUsers = computed(() => {
  if (!selectedCity.value) return store.users
  return store.users.filter(
    user => user.address.city === selectedCity.value
  )
})
</script>

<template>
  <section>
    <h2>Utilisateurs ({{ store.totalUsers }})</h2>

    <!-- Actions -->
    <div class="actions">
      <button @click="store.fetchUsers">
        Rafraîchir
      </button>

      <select v-model="selectedCity">
        <option value="">Toutes les villes</option>
        <option
          v-for="city in cities"
          :key="city"
          :value="city"
        >
          {{ city }}
        </option>
      </select>
    </div>

    <!-- Loader -->
    <p v-if="store.loading" class="loader">
      Chargement des utilisateurs...
    </p>

    <!-- Erreur -->
    <p v-if="store.error" class="error">
      {{ store.error }}
    </p>

    <!-- Liste utilisateurs -->
    <ul v-if="!store.loading && !store.error">
      <li v-for="user in filteredUsers" :key="user.id">
        <strong>{{ user.name }}</strong>
        <span>{{ user.email }}</span>
        <span class="city">{{ user.address.city }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
section {
  max-width: 900px;
  margin: 40px auto;
  background: #ffffff;
  padding: 30px;
  border-radius: 18px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.08);
}

h2 {
  margin-bottom: 20px;
  font-size: 26px;
  color: #1f2937;
}

/* Actions */
.actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

button {
  background: #6366f1;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 999px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.2s ease;
}

button:hover {
  background: #4f46e5;
}

select {
  padding: 10px 16px;
  border-radius: 999px;
  border: 1px solid #ddd;
  outline: none;
  font-size: 14px;
}

/* Loader */
.loader {
  margin-top: 20px;
  font-style: italic;
  color: #6b7280;
}

/* Erreur */
.error {
  margin-top: 20px;
  color: #dc2626;
  background: #fee2e2;
  padding: 14px;
  border-radius: 12px;
}

/* Liste */
ul {
  list-style: none;
  padding: 0;
  margin-top: 25px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
}

li {
  background: #f9fafb;
  padding: 18px;
  border-radius: 16px;
  box-shadow: 0 4px 14px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition: transform 0.2s ease;
}

li:hover {
  transform: translateY(-4px);
}

li strong {
  font-size: 16px;
  color: #111827;
}

li span {
  font-size: 14px;
  color: #6b7280;
}

.city {
  font-weight: 500;
  color: #4f46e5;
}
</style>
