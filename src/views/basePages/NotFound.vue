<template>
  <div class="not-found-page">
    <div class="not-found-card">
      <div class="not-found-title">404</div>
      <p class="not-found-text">抱歉，您访问的页面不存在。</p>
      <router-link to="/login" class="not-found-link">返回登录页</router-link>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.not-found-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24px;
  background: linear-gradient(135deg, #eef6ff 0%, #d6eaff 100%);
}

.not-found-card {
  width: min(420px, 100%);
  padding: 40px 32px;
  border-radius: 24px;
  text-align: center;
  box-shadow: 0 24px 60px rgba(28, 60, 188, 0.14);
  background: #ffffff;
}

.not-found-title {
  font-size: clamp(72px, 10vw, 120px);
  font-weight: 800;
  color: #409eff;
  margin-bottom: 16px;
}

.not-found-text {
  font-size: 16px;
  color: #546a90;
  margin-bottom: 28px;
}

.not-found-link {
  display: inline-block;
  padding: 12px 28px;
  border-radius: 999px;
  background: linear-gradient(90deg, #409eff 0%, #5aabff 100%);
  color: #ffffff;
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.not-found-link:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 24px rgba(64, 158, 255, 0.24);
}
</style>
