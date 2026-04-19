<template>
  <div class="home-container">
    <a-layout class="layout">
      <a-layout-header class="header">
        <div class="header-content">
          <div class="logo">工具箱</div>
          <div class="user-info">
            <span>欢迎，{{ currentUsername }}</span>
            <a-button type="text" @click="handleLogout">退出登录</a-button>
          </div>
        </div>
      </a-layout-header>
      <a-layout>
        <a-layout-sider class="sider" width="300">
          <div class="function-list">
            <div class="list-title">功能列表</div>
            <a-menu
              v-model:selected-keys="selectedKeys"
              :default-open-keys="['tools']"
              class="menu"
            >
              <a-sub-menu key="tools">
                <template #icon>
                  <icon-function />
                </template>
                <template #title>实用工具</template>
                <a-menu-item key="countdown" @click="selectFunction('countdown')">
                  <template #icon>
                    <icon-clock-circle />
                  </template>
                  高考倒计时
                </a-menu-item>
                <a-menu-item key="randomPicker" @click="selectFunction('randomPicker')">
                  <template #icon>
                    <icon-random />
                  </template>
                  随机点名工具
                </a-menu-item>
              </a-sub-menu>
            </a-menu>
          </div>
        </a-layout-sider>
        <a-layout-content class="content">
          <div class="function-area">
            <Countdown v-if="currentFunction === 'countdown'" />
            <RandomPicker v-else-if="currentFunction === 'randomPicker'" />
            <div v-else class="welcome">
              <h1>欢迎使用工具箱</h1>
              <p>请从右侧功能列表选择需要使用的工具</p>
            </div>
          </div>
        </a-layout-content>
      </a-layout>
    </a-layout>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Message } from '@arco-design/web-vue'
import { useUserStore } from '../stores/user'
import Countdown from '../components/Countdown.vue'
import RandomPicker from '../components/RandomPicker.vue'

const router = useRouter()
const userStore = useUserStore()

const currentUsername = computed(() => userStore.currentUsername.value || '用户')
const selectedKeys = ref<string[]>([])
const currentFunction = ref<string>('')

function selectFunction(key: string) {
  currentFunction.value = key
  selectedKeys.value = [key]
}

function handleLogout() {
  userStore.logout()
  Message.success('已退出登录')
  router.push('/login')
}
</script>

<style scoped>
.home-container {
  min-height: 100vh;
}

.layout {
  min-height: 100vh;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 0;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  padding: 0 24px;
}

.logo {
  font-size: 24px;
  font-weight: bold;
  color: white;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 16px;
  color: white;
}

.sider {
  background: #f5f7fa;
  border-right: 1px solid #e8e8e8;
}

.function-list {
  padding: 16px;
}

.list-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 16px;
  color: #333;
}

.menu {
  border: none;
  background: transparent;
}

.content {
  background: #f0f2f5;
  padding: 24px;
}

.function-area {
  background: white;
  border-radius: 8px;
  padding: 24px;
  min-height: calc(100vh - 120px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.welcome {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  color: #666;
}

.welcome h1 {
  margin-bottom: 16px;
  color: #333;
}
</style>