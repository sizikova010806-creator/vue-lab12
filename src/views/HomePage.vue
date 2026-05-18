<template>
  <div class="home-page">
    <section class="hero">
      <h1>Добро пожаловать в Vue SPA</h1>
      <p>Одностраничное приложение на Vue 3</p>
    </section>

    <section class="features">
      <h2>Технологии проекта</h2>
      <div class="features-grid">
        <div class="feature-card">
          <h3>Vue 3</h3>
          <p>Прогрессивный JavaScript-фреймворк для создания пользовательских интерфейсов</p>
        </div>
        
        <div class="feature-card">
          <h3>Pinia</h3>
          <p>Интуитивное хранилище состояний для Vue приложений</p>
        </div>
        
        <div class="feature-card">
          <h3>Vue Router</h3>
          <p>Официальный маршрутизатор для одностраничных приложений</p>
        </div>
        
        <div class="feature-card">
          <h3>Composition API</h3>
          <p>Современный подход к написанию компонентов Vue</p>
        </div>
      </div>
    </section>

    <section class="info">
      <h2>О приложении</h2>
      <p>
        Данное SPA приложение демонстрирует:<br>
        • Маршрутизацию между страницами<br>
        • Работу с API (получение данных - GET запрос)<br>
        • Отправку данных на сервер (POST запрос)<br>
        • Управление глобальным состоянием через Pinia<br>

      </p>
    </section>
  </div>
</template>

<script setup>
// При монтировании компонента можно добавить логику
</script>

<style scoped>
.home-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
}

.hero {
  text-align: center;
  padding: 3rem 1rem;
  background: rgb(239, 154, 64);
  border-radius: 16px;
  color: white;
  margin-bottom: 2rem;
}

.hero h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.hero p {
  font-size: 1.2rem;
  opacity: 0.9;
}

.features h2, .info h2 {
  text-align: center;
  margin-bottom: 2rem;
  color: #2c3e50;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.feature-card {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.2s;
}

.feature-card:hover {
  transform: translateY(-5px);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-card h3 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.feature-card p {
  color: #666;
  line-height: 1.5;
}

.info {
  background: #f8f9fa;
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
}

.info p {
  line-height: 1.8;
  color: #555;
}
</style>