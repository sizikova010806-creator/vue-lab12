<template>
  <div class="users-page">
    <div class="page-header">
      <h1>Список пользователей</h1>
      <p>Данные получены с JSONPlaceholder API (GET запрос)</p>
      <button @click="refreshUsers" class="refresh-btn" :disabled="loading">
        {{ loading ? 'Загрузка...' : 'Обновить' }}
      </button>
    </div>
    
    <UserList />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useMainStore } from '@/stores/mainStore'
import UserList from '@/components/UserList.vue'

const mainStore = useMainStore()
const { loading } = mainStore

const refreshUsers = () => {
  mainStore.fetchUsers()
}

// При загрузке страницы получаем данные с API
onMounted(() => {
  if (mainStore.users.length === 0) {
    mainStore.fetchUsers()
  }
})
</script>

<style scoped>
.users-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
}

.page-header {
  text-align: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #eee;
}

.page-header h1 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.page-header p {
  color: #666;
  margin-bottom: 1rem;
}

.refresh-btn {
  background: rgb(239, 154, 64);
  color: white;
  border: none;
  padding: 0.5rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
}

.refresh-btn:hover:not(:disabled) {
  background: rgb(237, 140, 37);
}

.refresh-btn:disabled {
  background: #95a5a6;
  cursor: not-allowed;
}
</style>