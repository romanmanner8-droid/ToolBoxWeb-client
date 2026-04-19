<template>
  <div class="register-container">
    <a-card class="register-card" title="工具箱注册">
      <a-form :model="form" layout="vertical">
        <a-form-item field="username" label="用户名">
          <a-input v-model="form.username" placeholder="请输入用户名" />
        </a-form-item>
        <a-form-item field="password" label="密码">
          <a-input-password v-model="form.password" placeholder="请输入密码" />
        </a-form-item>
        <a-form-item field="confirmPassword" label="确认密码">
          <a-input-password v-model="form.confirmPassword" placeholder="请再次输入密码" />
        </a-form-item>
        <a-form-item>
          <a-button type="primary" long @click="handleRegister" :loading="loading">
            注册
          </a-button>
        </a-form-item>
        <a-form-item>
          <a-button type="text" long @click="goToLogin">
            已有账号？立即登录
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
  password: '',
  confirmPassword: ''
})

const loading = ref(false)

function handleRegister() {
  if (!form.username || !form.password || !form.confirmPassword) {
    Message.warning('请填写所有字段')
    return
  }

  if (form.password !== form.confirmPassword) {
    Message.error('两次输入的密码不一致')
    return
  }

  loading.value = true
  setTimeout(() => {
    const result = userStore.register(form.username, form.password)
    if (result.success) {
      Message.success(result.message)
      router.push('/login')
    } else {
      Message.error(result.message)
    }
    loading.value = false
  }, 500)
}

function goToLogin() {
  router.push('/login')
}
</script>

<style scoped>
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.register-card {
  width: 400px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}
</style>