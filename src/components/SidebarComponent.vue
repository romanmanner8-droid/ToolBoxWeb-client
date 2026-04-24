<template>
  <a-layout-sider class="sider" :width="280">
    <div class="sidebar-content">
      <div class="category-list">
        <div 
          v-for="category in categories" 
          :key="category.key"
          class="category-item"
          :class="{ active: selectedCategory === category.key }"
          @click="selectCategory(category.key)"
        >
          <div class="category-icon" :style="{ background: category.color }">
            <svg v-if="category.icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path v-if="category.key === 'daily'" d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path v-if="category.key === 'daily'" d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path v-if="category.key === 'daily'" d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="category-info">
            <div class="category-name">{{ category.name }}</div>
            <div class="category-desc">{{ category.description }}</div>
          </div>
          <div class="category-arrow" :class="{ expanded: selectedCategory === category.key }">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
      
      <div v-if="selectedCategory" class="function-list-section">
        <div class="section-title">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 6H20M4 12H20M4 18H11" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>功能列表</span>
        </div>
        <div class="function-list">
          <div 
            v-for="func in currentFunctions" 
            :key="func.key"
            class="function-item"
            :class="{ active: selectedFunction === func.key }"
            @click="selectFunction(func.key)"
          >
            <div class="function-icon">
              <svg v-if="func.key === 'countdown'" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                <path d="M12 6V12L16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg v-else-if="func.key === 'randomPicker'" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 7C2 5.89543 2.89543 5 4 5H10L12 7H20C21.1046 7 22 7.89543 22 9V17C22 18.1046 21.1046 19 20 19H4C2.89543 19 2 18.1046 2 17V7Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="8.5" cy="13" r="1.5" fill="currentColor"/>
                <circle cx="12" cy="13" r="1.5" fill="currentColor"/>
                <circle cx="15.5" cy="13" r="1.5" fill="currentColor"/>
              </svg>
              <svg v-else-if="func.key === 'imageCompressor'" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/>
                <circle cx="8.5" cy="8.5" r="2.5" fill="currentColor"/>
                <path d="M21 15L17 11L6 21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg v-else-if="func.key === 'onlineClock'" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/>
                <path d="M12 6V12L16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg v-else-if="func.key === 'bmiCalculator'" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 7V4C4 3.44772 4.44772 3 5 3H19C19.5523 3 20 3.44772 20 4V7M4 7V20C4 20.5523 4.44772 21 5 21H19C19.5523 21 20 20.5523 20 20V7M4 7H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 11V17M9 14H15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg v-else-if="func.key === 'whatToEat'" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 8h1a4 4 0 010 8h-1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>

              
              <svg v-else-if="func.key === 'game2048'" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" stroke-width="2"/>
                <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" stroke-width="2"/>
                <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" stroke-width="2"/>
                <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" stroke-width="2"/>
              </svg>
              <svg v-else-if="func.key === 'ovulationCalculator'" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/>
                <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" stroke-width="2"/>
                <path d="M8 2V4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <path d="M16 2V4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <svg v-else-if="func.key === 'sm2Encryptor'" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg v-else-if="func.key === 'sm4Encryptor'" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M7 11V7a5 5 0 0110 0v4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="function-info">
              <div class="function-name">{{ func.name }}</div>
              <div class="function-desc">{{ func.description }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </a-layout-sider>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Category {
  key: string
  name: string
  description: string
  color: string
  icon?: boolean
}

interface FunctionItem {
  key: string
  name: string
  description: string
  category: string
}

const emit = defineEmits<{
  (e: 'select-function', key: string): void
}>()

const selectedCategory = ref<string | null>('daily')
const selectedFunction = ref<string | null>(null)

const categories: Category[] = [
  {
    key: 'daily',
    name: '日常小工具',
    description: '实用的日常辅助工具',
    color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    icon: true
  }
]

const functions: FunctionItem[] = [
  {
    key: 'countdown',
    name: '高考倒计时',
    description: '实时倒计时，激励学习',
    category: 'daily'
  },
  {
    key: 'randomPicker',
    name: '随机点名工具',
    description: '随机选择，公平公正',
    category: 'daily'
  },
  {
    key: 'imageCompressor',
    name: '图片压缩工具',
    description: '智能压缩，无损体验',
    category: 'daily'
  },
  {
    key: 'onlineClock',
    name: '在线时钟',
    description: '精准计时，简洁优雅',
    category: 'daily'
  },
  {
    key: 'bmiCalculator',
    name: 'BMI标准身高体重计算',
    description: '科学计算，健康管理',
    category: 'daily'
  },
  {
    key: 'whatToEat',
    name: '今天吃什么',
    description: '告别选择困难，随机选菜',
    category: 'daily'
  },
  {
    key: 'game2048',
    name: '2048 小游戏',
    description: '经典数字益智游戏',
    category: 'daily'
  },
  {
    key: 'ovulationCalculator',
    name: '女性安全期计算',
    description: '科学计算，健康管理',
    category: 'daily'
  },
  {
    key: 'sm2Encryptor',
    name: '国密SM2加密解密',
    description: '非对称加密，签名验签',
    category: 'daily'
  },
  {
    key: 'sm4Encryptor',
    name: '国密SM4加密解密',
    description: '对称加密，多模式支持',
    category: 'daily'
  }
]

const currentFunctions = computed(() => {
  return functions.filter(f => f.category === selectedCategory.value)
})

function selectCategory(key: string) {
  if (selectedCategory.value === key) {
    selectedCategory.value = null
  } else {
    selectedCategory.value = key
  }
}

function selectFunction(key: string) {
  selectedFunction.value = key
  emit('select-function', key)
}
</script>

<style scoped>
.sider {
  background: #ffffff;
  border-right: 1px solid #e5e7eb;
  height: calc(100vh - 64px);
  overflow-y: auto;
  position: fixed;
  top: 64px;
  left: 0;
  z-index: 999;
}

.sider::-webkit-scrollbar {
  width: 6px;
}

.sider::-webkit-scrollbar-track {
  background: transparent;
}

.sider::-webkit-scrollbar-thumb {
  background: #e2e8f0;
  border-radius: 3px;
}

.sider::-webkit-scrollbar-thumb:hover {
  background: #cbd5e1;
}

.sidebar-content {
  padding: 16px;
}

.category-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 24px;
}

.category-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s ease;
  background: #f8fafc;
  border: 1px solid transparent;
}

.category-item:hover {
  background: #eff6ff;
  border-color: #dbeafe;
}

.category-item.active {
  background: linear-gradient(135deg, rgba(79, 172, 254, 0.1) 0%, rgba(0, 242, 254, 0.1) 100%);
  border-color: rgba(79, 172, 254, 0.3);
}

.category-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  padding: 10px;
  box-sizing: border-box;
  margin-right: 12px;
}

.category-icon svg {
  width: 100%;
  height: 100%;
}

.category-info {
  flex: 1;
  min-width: 0;
}

.category-name {
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 2px;
}

.category-desc {
  font-size: 12px;
  color: #64748b;
}

.category-arrow {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  transition: transform 0.3s ease;
}

.category-arrow.expanded {
  transform: rotate(90deg);
  color: #4facfe;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
  color: #475569;
  margin-bottom: 12px;
  padding-left: 4px;
}

.section-title svg {
  width: 16px;
  height: 16px;
  color: #94a3b8;
}

.function-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.function-item {
  display: flex;
  align-items: center;
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.function-item:hover {
  background: #f1f5f9;
}

.function-item.active {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  box-shadow: 0 4px 12px rgba(79, 172, 254, 0.3);
}

.function-item.active .function-name {
  color: white;
}

.function-item.active .function-desc {
  color: rgba(255, 255, 255, 0.8);
}

.function-item.active .function-icon {
  background: rgba(255, 255, 255, 0.2);
  color: white;
}

.function-icon {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: #e0f2fe;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #0284c7;
  margin-right: 12px;
  padding: 8px;
  box-sizing: border-box;
}

.function-icon svg {
  width: 100%;
  height: 100%;
}

.function-info {
  flex: 1;
  min-width: 0;
}

.function-name {
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
  margin-bottom: 2px;
}

.function-desc {
  font-size: 12px;
  color: #64748b;
}
</style>