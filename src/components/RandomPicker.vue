<template>
  <div class="random-picker-container">
    <div class="picker-header">
      <div class="header-info">
        <div class="title-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 7C2 5.89543 2.89543 5 4 5H10L12 7H20C21.1046 7 22 7.89543 22 9V17C22 18.1046 21.1046 19 20 19H4C2.89543 19 2 18.1046 2 17V7Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="8.5" cy="13" r="1.5" fill="currentColor"/>
            <circle cx="12" cy="13" r="1.5" fill="currentColor"/>
            <circle cx="15.5" cy="13" r="1.5" fill="currentColor"/>
          </svg>
        </div>
        <div class="header-text">
          <h2>随机点名工具</h2>
          <p class="header-desc">公平随机，轻松选择</p>
        </div>
      </div>
    </div>
    
    <div class="picker-layout">
      <div class="name-list-section">
        <div class="section-header">
          <h3>名单列表 <span class="count-badge">{{ names.length }} 人</span></h3>
          <div class="list-actions">
            <a-input
              v-model="newName"
              placeholder="输入姓名"
              :style="{ width: '140px' }"
              @pressEnter="addName"
              size="small"
            />
            <a-button type="primary" size="small" @click="addName">
              添加
            </a-button>
            <a-button size="small" @click="clearNames" status="danger">
              清空
            </a-button>
          </div>
        </div>
        
        <div class="name-list">
          <div 
            v-for="(name, index) in names" 
            :key="index"
            class="name-item"
            :class="{ 'highlighted': highlightedIndex === index }"
          >
            <div class="name-avatar">
              <span>{{ name.charAt(0) }}</span>
            </div>
            <span class="name-text">{{ name }}</span>
            <a-button 
              type="text" 
              size="small" 
              class="delete-btn"
              @click="removeName(index)"
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a-button>
          </div>
          <div v-if="names.length === 0" class="empty-list">
            <div class="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17 21H7C5.89543 21 5 20.1046 5 19V7C5 5.89543 5.89543 5 7 5H11L13 7H17C18.1046 7 19 7.89543 19 9V19C19 20.1046 18.1046 21 17 21Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M10 11L14 15M14 11L10 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <p>暂无名单，请添加</p>
          </div>
        </div>
      </div>
      
      <div class="result-section">
        <div class="picking-area" :class="{ 'is-picking': isPicking }">
          <div class="picking-result">
            <div class="result-label" v-if="!isPicking && displayName !== '点击开始'">
              点名结果
            </div>
            <div 
              class="picking-name"
            >
              {{ displayName }}
            </div>
            <div class="result-hint" v-if="!isPicking && displayName === '点击开始'">
              点击按钮开始点名
            </div>
          </div>
        </div>
        
        <div class="picking-actions">
          <a-space>
            <a-button 
              :type="isPicking ? 'outline' : 'primary'"
              :status="isPicking ? 'warning' : 'default'"
              size="large"
              @click="startPicking"
              :disabled="names.length < 2 && !isPicking"
              class="pick-btn"
            >
              <template v-if="isPicking">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>
                </svg>
                <span>停止点名</span>
              </template>
              <template v-else>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 3L19 12L5 21V3Z" fill="currentColor"/>
                </svg>
                <span>开始点名</span>
              </template>
            </a-button>
          </a-space>
        </div>
        
        <div class="history-section" v-if="history.length > 0">
          <div class="section-header">
            <h3>历史记录</h3>
            <a-button type="text" size="small" @click="clearHistory" class="clear-history-btn">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 6H21M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              清空
            </a-button>
          </div>
          <div class="history-list">
            <div 
              v-for="(item, index) in history" 
              :key="index"
              class="history-item"
            >
              <span class="history-number">{{ history.length - index }}.</span>
              <span class="history-name">{{ item }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onUnmounted, watch } from 'vue'

const names = ref<string[]>(['张三', '李四', '王五', '赵六', '钱七', '孙八', '周九', '吴十'])
const newName = ref('')
const isPicking = ref(false)
const displayName = ref('点击开始')
const highlightedIndex = ref(-1)
const history = ref<string[]>([])
const pickTimer = ref<number | null>(null)
const autoStopTimer = ref<number | null>(null)

function stopPicking() {
  isPicking.value = false
  if (pickTimer.value) {
    clearInterval(pickTimer.value)
    pickTimer.value = null
  }
  if (autoStopTimer.value) {
    clearTimeout(autoStopTimer.value)
    autoStopTimer.value = null
  }
  highlightedIndex.value = -1
  if (displayName.value && displayName.value !== '点击开始') {
    history.value.unshift(displayName.value)
  }
}

function startPicking() {
  if (names.value.length < 2) {
    return
  }
  
  if (isPicking.value) {
    stopPicking()
  } else {
    isPicking.value = true
    pickTimer.value = window.setInterval(() => {
      const randomIndex = Math.floor(Math.random() * names.value.length)
      highlightedIndex.value = randomIndex
      displayName.value = names.value[randomIndex]
    }, 150)
    
    autoStopTimer.value = window.setTimeout(() => {
      stopPicking()
    }, 3000)
  }
}

function addName() {
  const name = newName.value.trim()
  if (name && !names.value.includes(name)) {
    names.value.push(name)
    newName.value = ''
  }
}

function removeName(index: number) {
  names.value.splice(index, 1)
  if (highlightedIndex.value === index) {
    highlightedIndex.value = -1
  } else if (highlightedIndex.value > index) {
    highlightedIndex.value--
  }
}

function clearNames() {
  if (isPicking.value) {
    stopPicking()
  }
  names.value = []
  displayName.value = '点击开始'
  highlightedIndex.value = -1
}

function clearHistory() {
  history.value = []
}

watch(names, (newNames) => {
  if (isPicking.value && newNames.length < 2) {
    stopPicking()
  }
})

onUnmounted(() => {
  if (pickTimer.value) {
    clearInterval(pickTimer.value)
  }
  if (autoStopTimer.value) {
    clearTimeout(autoStopTimer.value)
  }
})
</script>

<style scoped>
.random-picker-container {
  padding: 0;
}

.picker-header {
  margin-bottom: 24px;
}

.header-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.title-icon {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  padding: 12px;
  box-sizing: border-box;
}

.title-icon svg {
  width: 100%;
  height: 100%;
}

.header-text h2 {
  margin: 0;
  font-size: 22px;
  font-weight: 600;
  color: #1e293b;
}

.header-desc {
  margin: 4px 0 0 0;
  font-size: 14px;
  color: #64748b;
}

.picker-layout {
  display: flex;
  gap: 24px;
}

.name-list-section {
  flex: 1;
  background: #f8fafc;
  border-radius: 16px;
  padding: 20px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  flex-wrap: wrap;
  gap: 12px;
}

.section-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #334155;
  display: flex;
  align-items: center;
  gap: 8px;
}

.count-badge {
  font-size: 13px;
  font-weight: 500;
  color: #4facfe;
  background: rgba(79, 172, 254, 0.1);
  padding: 2px 8px;
  border-radius: 10px;
}

.list-actions {
  display: flex;
  gap: 8px;
}

.name-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  max-height: 420px;
  overflow-y: auto;
  padding: 4px 0;
}

.name-item {
  display: flex;
  align-items: center;
  gap: 10px;
  background: white;
  padding: 10px 14px;
  border-radius: 12px;
  border: 2px solid transparent;
  transition: all 0.2s;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.name-item:hover {
  background: #f0f9ff;
  box-shadow: 0 2px 8px rgba(79, 172, 254, 0.1);
}

.name-item.highlighted {
  border-color: #4facfe;
  background: linear-gradient(135deg, rgba(79, 172, 254, 0.08) 0%, rgba(0, 242, 254, 0.08) 100%);
  box-shadow: 0 4px 12px rgba(79, 172, 254, 0.15);
}

.name-avatar {
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 14px;
}

.name-text {
  color: #334155;
  font-weight: 500;
  min-width: 40px;
}

.delete-btn {
  opacity: 0;
  transition: opacity 0.2s;
  color: #94a3b8;
  padding: 4px;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.name-item:hover .delete-btn {
  opacity: 1;
}

.delete-btn:hover {
  color: #ef4444;
}

.delete-btn svg {
  width: 16px;
  height: 16px;
}

.empty-list {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 0;
  color: #94a3b8;
}

.empty-icon {
  width: 64px;
  height: 64px;
  color: #cbd5e1;
  margin-bottom: 16px;
}

.empty-icon svg {
  width: 100%;
  height: 100%;
}

.empty-list p {
  margin: 0;
  font-size: 14px;
}

.result-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.picking-area {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 20px;
  padding: 40px 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 220px;
  position: relative;
  overflow: hidden;
}

.picking-area::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
  opacity: 0;
  transition: opacity 0.3s;
}

.picking-area.is-picking::before {
  opacity: 1;
  animation: ripple 1s infinite;
}

@keyframes ripple {
  0% {
    transform: scale(0.8);
    opacity: 0.8;
  }
  100% {
    transform: scale(1.2);
    opacity: 0;
  }
}

.picking-result {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  position: relative;
  z-index: 1;
}

.result-label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  background: rgba(255, 255, 255, 0.15);
  padding: 4px 12px;
  border-radius: 12px;
}

.picking-name {
  font-size: 56px;
  font-weight: 700;
  color: white;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  transition: all 0.1s;
}

.picking-area.is-picking .picking-name {
  animation: namePulse 0.1s infinite alternate;
}

@keyframes namePulse {
  0% {
    transform: scale(1);
  }
  100% {
    transform: scale(1.02);
  }
}

.result-hint {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}

.picking-actions {
  display: flex;
  justify-content: center;
}

.pick-btn {
  height: 52px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 14px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border: none;
  box-shadow: 0 4px 15px rgba(79, 172, 254, 0.3);
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 32px;
  transition: all 0.3s ease;
}

.pick-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(79, 172, 254, 0.4);
}

.pick-btn svg {
  width: 20px;
  height: 20px;
}

.history-section {
  background: #f8fafc;
  border-radius: 16px;
  padding: 16px 20px;
}

.history-section .section-header {
  margin-bottom: 12px;
}

.history-section h3 {
  font-size: 15px;
  margin: 0;
}

.clear-history-btn {
  color: #94a3b8;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.clear-history-btn svg {
  width: 16px;
  height: 16px;
}

.clear-history-btn:hover {
  color: #ef4444;
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 200px;
  overflow-y: auto;
}

.history-item {
  display: flex;
  align-items: center;
  gap: 8px;
  background: white;
  padding: 10px 14px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.history-number {
  color: #94a3b8;
  font-size: 12px;
}

.history-name {
  color: #334155;
  font-weight: 500;
  font-size: 14px;
}

@media (max-width: 900px) {
  .picker-layout {
    flex-direction: column;
  }
  
  .picking-name {
    font-size: 40px;
  }
  
  .section-header {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .list-actions {
    width: 100%;
  }
  
  .list-actions .arco-input {
    flex: 1;
  }
}
</style>