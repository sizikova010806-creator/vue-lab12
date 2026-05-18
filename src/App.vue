<template>
  <div id="app">
    <nav class="navbar">
      <div class="nav-container">
        <div class="logo">
          <span></span> Vue SPA
        </div>
        <div class="nav-links">
          <router-link to="/" class="nav-link"> Главная</router-link>
          <router-link to="/users" class="nav-link"> Пользователи</router-link>
          <router-link to="/contact" class="nav-link"> Контакты</router-link>
        </div>
      </div>
    </nav>
    
    <main class="main-content">
      <router-view />
    </main>
    
    <footer class="footer">
      <p>Лабораторная работа №12 - Vue SPA с Pinia и Vue Router</p>
    </footer>
  </div>
</template>

<script setup>
// Главный компонент приложения
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: #f5f5f5;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.navbar {
  background: #2c502f;
  color: white;
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: background 0.2s;
}

.nav-link:hover {
  background: #3d6e41;
}

.router-link-active {
  background: #3d6e41;
}

.main-content {
  flex: 1;
  padding: 2rem 0;
}

.footer {
  background: #2c502f;
  color: white;
  text-align: center;
  padding: 1.5rem;
  margin-top: auto;
}

.footer p {
  margin: 0.25rem 0;
  font-size: 0.85rem;
  opacity: 0.8;
}

@media (max-width: 768px) {
  .nav-container {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .nav-links {
    gap: 0.5rem;
  }
  
  .nav-link {
    padding: 0.25rem 0.75rem;
    font-size: 0.9rem;
  }
}
</style>