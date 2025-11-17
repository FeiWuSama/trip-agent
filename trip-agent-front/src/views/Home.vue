<template>
  <div class="home-container">
    <header class="header">
      <h1 class="title">AI旅行助手</h1>
      <p class="subtitle">选择您需要的AI服务</p>
    </header>
    
    <main class="main-content">
      <div class="app-cards">
        <div class="app-card" @click="navigateTo('/trip-master')">
          <div class="card-icon">✈️</div>
          <h2 class="card-title">AI旅游规划大师</h2>
          <p class="card-description">智能规划您的旅行路线，提供专业的旅游建议</p>
          <div class="card-action">进入应用 →</div>
        </div>
        
        <div class="app-card" @click="navigateTo('/manu-chat')">
          <div class="card-icon">🤖</div>
          <h2 class="card-title">AI超级智能体</h2>
          <p class="card-description">全能AI助手，解答您的各种问题</p>
          <div class="card-action">进入应用 →</div>
        </div>
      </div>
    </main>
    
    <footer class="footer">
      <p>© 2023 AI旅行助手 - 让旅行更智能</p>
    </footer>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'

export default {
  name: 'Home',
  setup() {
    const router = useRouter()
    
    const navigateTo = (path) => {
      router.push(path)
    }
    
    return {
      navigateTo
    }
  }
}
</script>

<style scoped>
.home-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
  color: white;
}

.header {
  text-align: center;
  padding: 3rem 1rem 2rem;
}

.title {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  font-weight: 700;
}

.subtitle {
  font-size: 1.2rem;
  opacity: 0.9;
}

.main-content {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
}

.app-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 800px;
  width: 100%;
}

.app-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  flex-direction: column;
  height: 100%;
}

.app-card:hover {
  transform: translateY(-10px);
  background: rgba(255, 255, 255, 0.2);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
}

.card-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  text-align: center;
}

.card-title {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  text-align: center;
}

.card-description {
  font-size: 1rem;
  margin-bottom: 1.5rem;
  opacity: 0.9;
  flex: 1;
}

.card-action {
  text-align: center;
  font-weight: bold;
  margin-top: auto;
}

.footer {
  text-align: center;
  padding: 1.5rem;
  opacity: 0.8;
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .title {
    font-size: 2rem;
  }
  
  .app-cards {
    grid-template-columns: 1fr;
  }
}
</style>