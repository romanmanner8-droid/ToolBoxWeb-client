<template>
  <div class="login-container">
    <div class="background-decoration">
      <div class="deco-circle deco-circle-1"></div>
      <div class="deco-circle deco-circle-2"></div>
      <div class="deco-circle deco-circle-3"></div>
      <div class="deco-blob deco-blob-1"></div>
      <div class="deco-blob deco-blob-2"></div>
    </div>
    
    <div class="login-wrapper">
      <div class="login-card">
        <div class="card-header">
          <div class="logo-section">
            <div class="logo-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="logo-text">工具箱</div>
          </div>
          <p class="welcome-text">欢迎回来，请登录您的账号</p>
        </div>
        
        <div class="card-body">
          <a-form :model="form" layout="vertical">
            <a-form-item field="username" label="用户名">
              <a-input 
                v-model="form.username" 
                placeholder="请输入用户名"
                size="large"
              >
                <template #prefix>
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </template>
              </a-input>
            </a-form-item>
            
            <a-form-item field="password" label="密码">
              <a-input-password 
                v-model="form.password" 
                placeholder="请输入密码"
                size="large"
              >
                <template #prefix>
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 11H5C3.89543 11 3 11.8954 3 13V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V13C21 11.8954 20.1046 11 19 11Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V11" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </template>
              </a-input-password>
            </a-form-item>
            
            <a-form-item>
              <a-button 
                type="primary" 
                long 
                size="large"
                @click="handleLogin" 
                :loading="loading"
                class="login-btn"
              >
                登录
              </a-button>
            </a-form-item>
          </a-form>
          
          <div class="divider">
            <span>还没有账号？</span>
          </div>
          
          <a-button 
            type="text" 
            long 
            @click="goToRegister"
            class="register-link-btn"
          >
            <span class="link-text">立即注册</span>
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a-button>
        </div>
      </div>
      
      <div class="login-info">
        <div class="info-content">
          <h2>智能工具箱</h2>
          <p>为您提供各种实用的工具和服务</p>
          <div class="feature-list">
            <div class="feature-item">
              <div class="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                  <path d="M12 6V12L16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span>高考倒计时</span>
            </div>
            <div class="feature-item">
              <div class="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 7C2 5.89543 2.89543 5 4 5H10L12 7H20C21.1046 7 22 7.89543 22 9V17C22 18.1046 21.1046 19 20 19H4C2.89543 19 2 18.1046 2 17V7Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="8.5" cy="13" r="1.5" fill="currentColor"/>
                  <circle cx="12" cy="13" r="1.5" fill="currentColor"/>
                  <circle cx="15.5" cy="13" r="1.5" fill="currentColor"/>
                </svg>
              </div>
              <span>随机点名</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Message } from '@arco-design/web-vue'
import { useUserStore } from '../stores/user'

const router = useRouter()
const userStore = useUserStore()

const form = reactive({
  username: '',
  password: ''
})

const loading = ref(false)

function handleLogin() {
  if (!form.username || !form.password) {
    Message.warning('请输入用户名和密码')
    return
  }

  loading.value = true
  setTimeout(() => {
    const result = userStore.login(form.username, form.password)
    if (result.success) {
      Message.success(result.message)
      router.push('/home')
    } else {
      Message.error(result.message)
    }
    loading.value = false
  }, 500)
}

function goToRegister() {
  router.push('/register')
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%);
}

.background-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
  pointer-events: none;
}

.deco-circle {
  position: absolute;
  border-radius: 50%;
  opacity: 0.3;
}

.deco-circle-1 {
  width: 400px;
  height: 400px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  top: -100px;
  right: -100px;
}

.deco-circle-2 {
  width: 300px;
  height: 300px;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  bottom: -50px;
  left: -50px;
}

.deco-circle-3 {
  width: 200px;
  height: 200px;
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
  top: 50%;
  left: 30%;
}

.deco-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.4;
}

.deco-blob-1 {
  width: 600px;
  height: 600px;
  background: #4facfe;
  top: -200px;
  right: -200px;
}

.deco-blob-2 {
  width: 500px;
  height: 500px;
  background: #f093fb;
  bottom: -150px;
  left: -150px;
}

.login-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  position: relative;
  z-index: 1;
}

.login-card {
  background: white;
  border-radius: 24px;
  box-shadow: 0 25px 80px rgba(0, 0, 0, 0.12);
  padding: 40px;
  width: 100%;
  max-width: 420px;
  position: relative;
}

.card-header {
  text-align: center;
  margin-bottom: 32px;
}

.logo-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 16px;
}

.logo-icon {
  width: 64px;
  height: 64px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  padding: 16px;
  box-sizing: border-box;
  margin-bottom: 16px;
  box-shadow: 0 10px 30px rgba(79, 172, 254, 0.3);
}

.logo-text {
  font-size: 24px;
  font-weight: 700;
  color: #1e293b;
  letter-spacing: 1px;
}

.welcome-text {
  font-size: 15px;
  color: #64748b;
  margin: 0;
}

.card-body {
  flex: 1;
}

:deep(.arco-form-item-label) {
  color: #334155;
  font-weight: 500;
  font-size: 14px;
  margin-bottom: 8px;
}

:deep(.arco-input-group-wrapper) {
  border-radius: 12px;
}

:deep(.arco-input-group-wrapper .arco-input) {
  padding: 12px 16px;
  font-size: 15px;
}

:deep(.arco-input-group-wrapper .arco-input-group-prefix) {
  padding-left: 16px;
  color: #94a3b8;
}

:deep(.arco-input-group-wrapper .arco-input-group-prefix svg) {
  width: 20px;
  height: 20px;
}

:deep(.arco-input-password .arco-input-password-btn) {
  color: #94a3b8;
}

.login-btn {
  height: 48px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 12px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border: none;
  box-shadow: 0 4px 15px rgba(79, 172, 254, 0.3);
  transition: all 0.3s ease;
}

.login-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(79, 172, 254, 0.4);
}

.divider {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 24px 0;
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: #e2e8f0;
}

.divider span {
  padding: 0 16px;
  color: #94a3b8;
  font-size: 13px;
}

.register-link-btn {
  height: 44px;
  font-size: 15px;
  border-radius: 12px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s ease;
}

.register-link-btn:hover {
  background: #eff6ff;
  border-color: #dbeafe;
}

.link-text {
  color: #0284c7;
  font-weight: 500;
}

.register-link-btn svg {
  width: 18px;
  height: 18px;
  color: #0284c7;
}

.login-info {
  display: none;
}

@media (min-width: 1024px) {
  .login-wrapper {
    gap: 80px;
  }
  
  .login-info {
    display: block;
    max-width: 400px;
  }
  
  .info-content h2 {
    font-size: 36px;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 16px;
  }
  
  .info-content p {
    font-size: 16px;
    color: #64748b;
    margin-bottom: 32px;
  }
  
  .feature-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  
  .feature-item {
    display: flex;
    align-items: center;
    gap: 12px;
    color: #334155;
    font-weight: 500;
  }
  
  .feature-icon {
    width: 40px;
    height: 40px;
    background: rgba(79, 172, 254, 0.1);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #4facfe;
    padding: 10px;
    box-sizing: border-box;
  }
  
  .feature-icon svg {
    width: 100%;
    height: 100%;
  }
}
</style>