<template>
  <a-layout-header class="header">
    <div class="header-content">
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
      <div class="user-info">
        <div class="user-avatar">
          <span>{{ usernameInitial }}</span>
        </div>
        <div class="user-detail">
          <span class="welcome-text">欢迎，{{ username }}</span>
          <a-button type="text" class="logout-btn" @click="handleLogout">
            <span>退出登录</span>
          </a-button>
        </div>
      </div>
    </div>
  </a-layout-header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { Message } from '@arco-design/web-vue'
import { useUserStore } from '../stores/user'

const props = defineProps<{
  username: string
}>()

const router = useRouter()
const userStore = useUserStore()

const usernameInitial = computed(() => {
  return props.username ? props.username.charAt(0).toUpperCase() : 'U'
})

async function handleLogout() {
  userStore.logout()
  Message.success('已退出登录')
  try {
    await router.replace('/login')
  } catch (e) {
    console.log('路由跳转异常，强制刷新:', e)
    window.location.href = '/login'
  }
}
</script>

<style scoped>
.header {
  background: linear-gradient(135deg, #1e3a5f 0%, #2d5a87 50%, #1e3a5f 100%);
  padding: 0;
  height: 64px;
  line-height: 64px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  padding: 0 24px;
  max-width: 1920px;
  margin: 0 auto;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  width: 36px;
  height: 36px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  padding: 8px;
  box-sizing: border-box;
}

.logo-text {
  font-size: 20px;
  font-weight: 600;
  color: white;
  letter-spacing: 1px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(255, 255, 255, 0.08);
  padding: 6px 16px;
  border-radius: 8px;
}

.user-avatar {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 16px;
}

.user-detail {
  display: flex;
  flex-direction: column;
  line-height: 1.4;
}

.welcome-text {
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
}

.logout-btn {
  color: rgba(255, 255, 255, 0.7);
  padding: 0;
  height: auto;
  font-size: 12px;
}

.logout-btn:hover {
  color: #4facfe;
}
</style>