<template>
  <div class="login-container">
    <a-card class="login-card" title="工具箱登录">
      <a-form :model="form" layout="vertical">
        <a-form-item field="username" label="用户名">
          <a-input v-model="form.username" placeholder="请输入用户名" />
        </a-form-item>
        <a-form-item field="password" label="密码">
          <a-input-password v-model="form.password" placeholder="请输入密码" />
        </a-form-item>
        <a-form-item>
          <a-button type="primary" long @click="handleLogin" :loading="loading">
            登录
          </a-button>
        </a-form-item>
        <a-form-item>
          <a-button type="text" long @click="goToRegister">
            还没有账号？立即注册
          </a-button>
        </a-form-item>
      </a-form>
    </a-card>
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
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-card {
  width: 400px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}
</style>