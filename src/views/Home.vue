<template>
  <div class="home-container">
    <a-layout class="layout">
      <HeaderComponent :username="currentUsername" />
      <a-layout>
        <SidebarComponent @select-function="handleSelectFunction" />
        <ContentComponent 
          :selectedFunction="currentFunction" 
          @select-function="handleSelectFunction"
        />
      </a-layout>
    </a-layout>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useUserStore } from '../stores/user'
import HeaderComponent from '../components/HeaderComponent.vue'
import SidebarComponent from '../components/SidebarComponent.vue'
import ContentComponent from '../components/ContentComponent.vue'

const userStore = useUserStore()

const currentUsername = computed(() => userStore.currentUsername.value || '用户')
const currentFunction = ref<string | null>(null)

function handleSelectFunction(key: string) {
  currentFunction.value = key
}
</script>

<style scoped>
.home-container {
  min-height: 100vh;
}

.layout {
  min-height: 100vh;
}

:deep(.arco-layout-sider) {
  position: fixed;
  top: 64px;
  left: 0;
  z-index: 999;
}

:deep(.arco-layout-content) {
  margin-left: 280px;
  margin-top: 64px;
  min-height: calc(100vh - 64px);
}
</style>