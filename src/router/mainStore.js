import { defineStore } from 'pinia'

export const useMainStore = defineStore('main', {
  state: () => ({
    // Данные с API (страница пользователей)
    users: [],
    loading: false,
    error: null,
    
    // Данные формы (страница контактов)
    formData: {
      name: '',
      email: '',
      message: ''
    },
    submitStatus: null,
    submitResponse: null
  }),

  actions: {
    // Получение пользователей с API
    async fetchUsers() {
      this.loading = true
      this.error = null
      
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        if (!response.ok) throw new Error('Ошибка загрузки данных')
        this.users = await response.json()
      } catch (err) {
        this.error = err.message
        console.error('Ошибка:', err)
      } finally {
        this.loading = false
      }
    },

    // Отправка данных формы POST запросом
    async submitContactForm(form) {
      this.submitStatus = 'loading'
      this.submitResponse = null
      
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json; charset=UTF-8'
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            message: form.message,
            userId: 1,
            timestamp: new Date().toISOString()
          })
        })
        
        if (!response.ok) throw new Error('Ошибка отправки')
        
        this.submitResponse = await response.json()
        this.submitStatus = 'success'
        
        // Очищаем статус через 3 секунды
        setTimeout(() => {
          this.submitStatus = null
        }, 3000)
        
      } catch (err) {
        this.submitStatus = 'error'
        this.error = err.message
        console.error('Ошибка отправки:', err)
        
        setTimeout(() => {
          this.submitStatus = null
        }, 3000)
      }
    }
  },

  getters: {
    getUsersCount: (state) => state.users.length,
    isLoading: (state) => state.loading,
    hasError: (state) => state.error
  }
})