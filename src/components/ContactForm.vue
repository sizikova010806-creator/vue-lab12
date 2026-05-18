<template>
  <div class="contact-form">
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="name">Имя *</label>
        <input 
          type="text" 
          id="name"
          v-model="localForm.name"
          required
          placeholder="Введите ваше имя"
        />
      </div>

      <div class="form-group">
        <label for="email">Email *</label>
        <input 
          type="email" 
          id="email"
          v-model="localForm.email"
          required
          placeholder="your@email.com"
        />
      </div>

      <div class="form-group">
        <label for="message">Сообщение *</label>
        <textarea 
          id="message"
          v-model="localForm.message"
          required
          rows="5"
          placeholder="Введите ваше сообщение..."
        ></textarea>
      </div>

      <button type="submit" :disabled="isSubmitting">
        {{ isSubmitting ? 'Отправка...' : 'Отправить сообщение' }}
      </button>
    </form>

    <div v-if="submitStatus === 'success'" class="alert success">
      ✅ Сообщение успешно отправлено! ID: {{ submitResponse?.id }}
    </div>

    <div v-if="submitStatus === 'error'" class="alert error">
      ❌ Ошибка отправки. Попробуйте позже.
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'  // ← убрали watch
import { storeToRefs } from 'pinia'
import { useMainStore } from '@/stores/mainStore'

const mainStore = useMainStore()
const { submitStatus, submitResponse } = storeToRefs(mainStore)

const localForm = reactive({
  name: '',
  email: '',
  message: ''
})

const isSubmitting = ref(false)

const handleSubmit = async () => {
  isSubmitting.value = true
  await mainStore.submitContactForm({ ...localForm })
  isSubmitting.value = false
  
  if (submitStatus.value === 'success') {
    localForm.name = ''
    localForm.email = ''
    localForm.message = ''
  }
}
</script>

<style scoped>
.contact-form {
  max-width: 600px;
  margin: 0 auto;
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #2c3e50;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #42b883;
}

button {
  background: rgb(239, 154, 64);
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s;
}

button:hover:not(:disabled) {
  background: rgb(237, 140, 37);
}

button:disabled {
  background: #95a5a6;
  cursor: not-allowed;
}

.alert {
  margin-top: 1rem;
  padding: 1rem;
  border-radius: 8px;
  text-align: center;
}

.alert.success {
  background: #d4edda;
  color: #155724;
}

.alert.error {
  background: #f8d7da;
  color: #721c24;
}
</style>