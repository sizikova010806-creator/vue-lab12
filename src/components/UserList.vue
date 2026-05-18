<template>
  <div class="user-list">
    <div v-if="loading" class="loading">
      <div class="spinner"></div>
      <p>Загрузка пользователей...</p>
    </div>
    
    <div v-else-if="error" class="error">
      <p>⚠️ {{ error }}</p>
    </div>
    
    <div v-else class="users-grid">
      <div v-for="user in users" :key="user.id" class="user-card">
        <div class="user-icon">👤</div>
        <h3>{{ user.name }}</h3>
        <p class="username">@{{ user.username }}</p>
        <div class="user-info">
          <p>📧 {{ user.email }}</p>
          <p>📞 {{ user.phone }}</p>
          <p>🏢 {{ user.company?.name || 'Не указано' }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useMainStore } from '@/stores/mainStore'

const mainStore = useMainStore()
const { users, loading, error } = storeToRefs(mainStore)
</script>

<style scoped>
.user-list {
  padding: 1rem;
}

.users-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

.user-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.2s;
}

.user-card:hover {
  transform: translateY(-4px);
}

.user-icon {
  font-size: 3rem;
  text-align: center;
  margin-bottom: 0.5rem;
}

.user-card h3 {
  margin: 0 0 0.25rem 0;
  color: #2c3e50;
}

.username {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  border-bottom: 1px solid #eee;
  padding-bottom: 0.5rem;
}

.user-info p {
  margin: 0.5rem 0;
  font-size: 0.85rem;
  color: #555;
}

.loading, .error {
  text-align: center;
  padding: 2rem;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #42b883;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.error {
  color: #e74c3c;
  background: #fdecea;
  border-radius: 8px;
}
</style>