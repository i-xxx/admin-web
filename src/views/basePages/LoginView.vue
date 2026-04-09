<template>
  <div class="login-page">
    <div class="login-card">
      <section class="panel panel-left">
        <div class="panel-title">
          <div class="title-main">Hello，欢迎登录后台</div>
          <div class="title-sub">WELCOME TO THE SYSTEM</div>
        </div>

        <el-form
          ref="formRef"
          :model="loginForm"
          :rules="rules"
          label-width="60px"
          class="login-form"
          @keyup.enter="handleLogin"
        >
          <el-form-item
            label="账号"
            prop="username"
            class="form-item-full"
            required="true"
          >
            <el-input
              v-model="loginForm.username"
              placeholder="请输入后台账号"
              clearable
              class="form-input"
            />
          </el-form-item>

          <el-form-item
            label="密码"
            prop="password"
            class="form-item-full"
            required="true"
          >
            <el-input
              v-model="loginForm.password"
              type="password"
              placeholder="请输入登录密码"
              clearable
              class="form-input"
            />
          </el-form-item>

          <div class="extra-row">
            <el-checkbox v-model="rememberPassword">记住密码</el-checkbox>
            <a href="#" class="forgot-link">忘记密码?</a>
          </div>

          <el-form-item>
            <el-button
              type="primary"
              @click="handleLogin"
              :loading="loading"
              class="login-button"
            >
              登 陆
            </el-button>
          </el-form-item>
        </el-form>
      </section>

      <section class="panel panel-right">
        <div class="panel-nav">
          <span>首页</span>
          <span>关于我们</span>
          <span>最新更新</span>
          <span>合作机会</span>
        </div>

        <div class="hero-area">
          <div class="hero-grid"></div>
          <div class="hero-building building-1"></div>
          <div class="hero-building building-2"></div>
          <div class="hero-building building-3"></div>
          <div class="hero-platform"></div>
          <div class="hero-node"></div>
          <div class="hero-person person-top"></div>
          <div class="hero-person person-bottom"></div>
          <div class="hero-cube cube-1"></div>
          <div class="hero-cube cube-2"></div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { ElMessage } from "element-plus";
import type { FormInstance } from "element-plus";

interface LoginForm {
  username: string;
  password: string;
}

const formRef = ref<FormInstance>();
const loginForm = ref<LoginForm>({
  username: "",
  password: "",
});
const rememberPassword = ref(false);
const loading = ref(false);

const rules = {
  username: [{ required: true, message: "请输入后台账号", trigger: "blur" }],
  password: [{ required: true, message: "请输入登录密码", trigger: "blur" }],
};

const handleLogin = async () => {
  if (!formRef.value) return;

  await formRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true;
      try {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        ElMessage.success("登录成功！");
        console.log("登录数据:", loginForm.value, "记住密码:", rememberPassword.value);
      } finally {
        loading.value = false;
      }
    }
  });
};
</script>

<style scoped>
.login-page {
  height: 100vh;
  width: 100vw;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: radial-gradient(
      circle at top left,
      rgba(255, 255, 255, 0.12),
      transparent 15%
    ),
    radial-gradient(circle at bottom right, rgba(255, 255, 255, 0.08), transparent 18%),
    linear-gradient(135deg, #409eff 0%, #66b3ff 45%, #1e90ff 100%);
  margin: 0;
  overflow: hidden;
}

.login-card {
  width: min(1200px, calc(100vw - 40px));
  height: calc(100vh - 40px);
  max-height: calc(100vh - 40px);
  border-radius: 24px;
  display: flex;
  justify-content: space-between;
  overflow: hidden;
  box-shadow: 0 24px 70px rgba(28, 60, 188, 0.26);
  background: linear-gradient(160deg, #409eff 0%, #5aabff 52%, #1e90ff 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  animation: cardFadeIn 0.8s ease-out;
}

@keyframes cardFadeIn {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.panel {
  padding: 48px 56px;
  display: flex;
  flex-direction: column;
}

.panel-left {
  width: 42%;
  background: #ffffff;
  position: relative;
  z-index: 2;
  border-radius: 0 200px 200px 0 / 0 56% 44% 0;
  animation: slideInLeft 1s ease-out;
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.panel-right {
  width: 58%;
  position: relative;
  margin-left: -78px;
  padding-left: 120px;
  /* background: linear-gradient(160deg, #409eff 0%, #5aabff 52%, #1e90ff 100%); */
  color: #ffffff;
  animation: slideInRight 1.2s ease-out;
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.panel-nav {
  display: flex;
  justify-content: flex-end;
  gap: 28px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.86);
  margin-bottom: 24px;
  animation: fadeInDown 0.6s ease-out 0.3s both;
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.panel-nav span:hover {
  cursor: pointer;
  color: #ffffff;
  transition: color 0.3s ease;
}

.panel-title {
  margin: 12px 0 34px;
  animation: titleSlideUp 0.8s ease-out 0.5s both;
  overflow: hidden;
  max-width: 100%;
  box-sizing: border-box;
}

@keyframes titleSlideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.title-main {
  font-size: clamp(24px, 3vw, 36px);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: 0;
  color: #409eff;
  margin-bottom: 8px;
  word-wrap: break-word;
  overflow-wrap: break-word;
  hyphens: auto;
  max-width: 100%;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.title-sub {
  margin-top: 10px;
  font-size: 14px;
  letter-spacing: 0.2em;
  color: #bcc2dd;
  opacity: 0;
  animation: fadeIn 1s ease-out 1s forwards;
  word-wrap: break-word;
  overflow-wrap: break-word;
  max-width: 100%;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
}

@keyframes fadeIn {
  to {
    opacity: 1;
  }
}

.login-form {
  max-width: 360px;
  flex: 1;
  animation: formSlideUp 0.8s ease-out 0.7s both;
}

@keyframes formSlideUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.form-item-full {
  margin-bottom: 18px;
  animation: inputFadeIn 0.6s ease-out calc(0.9s + var(--delay, 0)) both;
}

.form-item-full:nth-child(1) {
  --delay: 0s;
}
.form-item-full:nth-child(2) {
  --delay: 0.1s;
}

@keyframes inputFadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.extra-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 26px;
  color: #a5abc7;
  font-size: 12px;
  animation: fadeIn 0.6s ease-out 1.3s both;
}

.forgot-link {
  color: #409eff;
  text-decoration: none;
  transition: color 0.3s ease;
}

.forgot-link:hover {
  color: #66b3ff;
}

.login-button {
  width: 100%;
  height: 48px;
  border-radius: 24px;
  background: linear-gradient(90deg, #409eff 0%, #5aabff 100%);
  border: none;
  letter-spacing: 0.35em;
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  transition: all 0.3s ease;
  animation: buttonBounce 0.6s ease-out 1.5s both;
}

@keyframes buttonBounce {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  50% {
    opacity: 1;
    transform: scale(1.05);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.login-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(64, 158, 255, 0.4);
}

.hero-area {
  position: relative;
  width: 100%;
  height: calc(100% - 64px);
  overflow: hidden;
  animation: heroFadeIn 1.4s ease-out 0.8s both;
}

@keyframes heroFadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.hero-grid {
  position: absolute;
  inset: 0;
  background: linear-gradient(transparent 95%, rgba(255, 255, 255, 0.08) 100%),
    linear-gradient(90deg, transparent 95%, rgba(255, 255, 255, 0.08) 100%);
  background-size: 56px 56px, 56px 56px;
  opacity: 0.18;
  animation: gridPulse 4s ease-in-out infinite;
}

@keyframes gridPulse {
  0%,
  100% {
    opacity: 0.18;
  }
  50% {
    opacity: 0.25;
  }
}

.hero-building {
  position: absolute;
  border-radius: 8px;
  background: linear-gradient(180deg, #87ceeb 0%, #409eff 100%);
  box-shadow: 0 16px 40px rgba(11, 40, 158, 0.3);
  animation: buildingFloat 6s ease-in-out infinite;
}

@keyframes buildingFloat {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

.building-1 {
  width: 58px;
  height: 150px;
  left: 120px;
  top: 180px;
  animation-delay: 0s;
}

.building-2 {
  width: 78px;
  height: 200px;
  left: 190px;
  top: 130px;
  animation-delay: 1s;
}

.building-3 {
  width: 52px;
  height: 116px;
  right: 124px;
  top: 170px;
  animation-delay: 2s;
}

.hero-platform {
  position: absolute;
  width: 180px;
  height: 120px;
  left: 206px;
  top: 250px;
  border-radius: 16px;
  transform: skew(-14deg);
  background: linear-gradient(180deg, #b0e0e6 0%, #5aabff 100%);
  box-shadow: 0 20px 44px rgba(14, 35, 128, 0.35);
  animation: platformRotate 8s ease-in-out infinite;
}

@keyframes platformRotate {
  0%,
  100% {
    transform: skew(-14deg) rotate(0deg);
  }
  50% {
    transform: skew(-14deg) rotate(2deg);
  }
}

.hero-node {
  position: absolute;
  width: 72px;
  height: 72px;
  left: 262px;
  top: 208px;
  border-radius: 14px;
  background: linear-gradient(180deg, #9cf3ff 0%, #5e87ff 100%);
  box-shadow: 0 14px 28px rgba(15, 35, 125, 0.34);
  animation: nodePulse 3s ease-in-out infinite;
}

@keyframes nodePulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}

.hero-person {
  position: absolute;
  width: 14px;
  height: 36px;
  border-radius: 10px;
  background: #ffe0ea;
  box-shadow: 0 8px 14px rgba(22, 22, 70, 0.28);
  animation: personWalk 4s ease-in-out infinite;
}

@keyframes personWalk {
  0%,
  100% {
    transform: translateX(0px);
  }
  25% {
    transform: translateX(5px) translateY(-2px);
  }
  75% {
    transform: translateX(-5px) translateY(2px);
  }
}

.person-top {
  right: 108px;
  top: 124px;
  animation-delay: 0.5s;
}

.person-bottom {
  right: 192px;
  bottom: 86px;
  animation-delay: 1.5s;
}

.hero-cube {
  position: absolute;
  border-radius: 8px;
  background: linear-gradient(
    160deg,
    rgba(129, 229, 255, 0.95),
    rgba(66, 140, 255, 0.95)
  );
  animation: cubeSpin 5s linear infinite;
}

@keyframes cubeSpin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.cube-1 {
  width: 42px;
  height: 42px;
  right: 150px;
  bottom: 54px;
  animation-delay: 0s;
}

.cube-2 {
  width: 30px;
  height: 30px;
  left: 156px;
  bottom: 74px;
  animation-delay: 1s;
}

@media (max-width: 1200px) {
  .panel-left {
    width: 45%;
    border-radius: 0 150px 150px 0 / 0 56% 44% 0;
  }

  .panel-right {
    width: 55%;
    margin-left: -60px;
    padding-left: 100px;
  }

  .title-main {
    font-size: 32px;
  }
}

@media (max-width: 1024px) {
  .panel-left {
    width: 48%;
    border-radius: 0 120px 120px 0 / 0 56% 44% 0;
  }

  .panel-right {
    width: 52%;
    margin-left: -40px;
    padding-left: 80px;
  }

  .panel {
    padding: 40px 48px;
  }

  .title-main {
    font-size: 28px;
  }

  .hero-area {
    height: calc(100% - 56px);
  }
}

@media (max-width: 768px) {
  .login-page {
    padding: 10px;
    height: 100vh;
    width: 100vw;
  }

  .login-card {
    height: calc(100vh - 20px);
    flex-direction: column;
    border-radius: 16px;
  }

  .panel-left,
  .panel-right {
    width: 100%;
    margin-left: 0;
    padding: 32px 24px;
    border-radius: 0;
  }

  .panel-left {
    border-radius: 0;
  }

  .panel-right {
    padding-top: 20px;
  }

  .panel {
    padding: 32px 24px;
  }

  .title-main {
    font-size: 28px;
  }

  .hero-area {
    height: 300px;
    margin-top: 20px;
  }

  .panel-nav {
    justify-content: center;
    gap: 20px;
    margin-bottom: 16px;
  }
}

@media (max-width: 480px) {
  .login-page {
    padding: 5px;
    height: 100vh;
    width: 100vw;
  }

  .login-card {
    border-radius: 12px;
  }

  .panel {
    padding: 24px 16px;
  }

  .title-main {
    font-size: 24px;
  }

  .login-form {
    max-width: 100%;
  }

  .hero-area {
    height: 250px;
  }

  .panel-nav {
    flex-wrap: wrap;
    gap: 16px;
    font-size: 12px;
  }
}
</style>
