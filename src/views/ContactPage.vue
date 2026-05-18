<template>
  <div class="contact-page">
    <div class="page-header">
      <h1>Контактная форма</h1>
      <p>Отправка данных POST запросом на JSONPlaceholder API</p>
    </div>
    
    <ContactForm />
    
  </div>
</template>

<script setup>
import ContactForm from '@/components/ContactForm.vue'
</script>

<style scoped>
.contact-page {
  max-width: 800px;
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
}

</style>