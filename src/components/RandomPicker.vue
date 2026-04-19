<template>
  <div class="random-picker-container">
    <div class="picker-header">
      <h2>随机点名工具</h2>
    </div>
    
    <div class="picker-layout">
      <div class="name-list-section">
        <div class="section-header">
          <h3>名单列表</h3>
          <div class="list-actions">
            <a-input
              v-model="newName"
              placeholder="输入姓名"
              :style="{ width: '150px' }"
              @pressEnter="addName"
            />
            <a-button type="primary" @click="addName">添加</a-button>
            <a-button @click="clearNames">清空</a-button>
          </div>
        </div>
        
        <div class="name-list">
          <div 
            v-for="(name, index) in names" 
            :key="index"
            class="name-item"
            :class="{ 'highlighted': highlightedIndex === index }"
          >
            <span>{{ name }}</span>
            <a-button type="text" size="small" @click="removeName(index)">
              <icon-close />
            </a-button>
          </div>
          <div v-if="names.length === 0" class="empty-list">
            请添加名单
          </div>
        </div>
      </div>
      
      <div class="result-section">
        <div class="picking-area">
          <div 
            class="picking-name"
            :class="{ 'is-picking': isPicking }"
          >
            {{ displayName }}
          </div>
        </div>
        
        <div class="picking-actions">
          <a-button 
            type="primary" 
            size="large"
            @click="startPicking"
            :loading="isPicking"
            :disabled="names.length < 2"
          >
            {{ isPicking ? '停止' : '开始点名' }}
          </a-button>
        </div>
        
        <div class="history-section" v-if="history.length > 0">
          <div class="section-header">
            <h3>历史记录</h3>
            <a-button type="text" size="small" @click="clearHistory">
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
import { ref, onUnmounted } from 'vue'

const names = ref<string[]>(['张三', '李四', '王五', '赵六', '钱七', '孙八', '周九', '吴十'])
const newName = ref('')
const isPicking = ref(false)
const displayName = ref('点击开始')
const highlightedIndex = ref(-1)
const history = ref<string[]>([])
const pickTimer = ref<number | null>(null)

function addName() {
  const name = newName.value.trim()
  if (name && !names.value.includes(name)) {
    names.value.push(name)
    newName.value = ''
  }
}

function removeName(index: number) {
  names.value.splice(index, 1)
}

function clearNames() {
  names.value = []
  displayName.value = '点击开始'
  highlightedIndex.value = -1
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
    }, 50)
  }
}

function stopPicking() {
  isPicking.value = false
  if (pickTimer.value) {
    clearInterval(pickTimer.value)
    pickTimer.value = null
  }
  if (displayName.value && displayName.value !== '点击开始') {
    history.value.unshift(displayName.value)
  }
}

function clearHistory() {
  history.value = []
}

onUnmounted(() => {
  if (pickTimer.value) {
    clearInterval(pickTimer.value)
  }
})
</script>

<style scoped>
.random-picker-container {
  padding: 10px;
}

.picker-header {
  margin-bottom: 30px;
}

.picker-header h2 {
  margin: 0;
  font-size: 28px;
  color: #333;
}

.picker-layout {
  display: flex;
  gap: 30px;
}

.name-list-section {
  flex: 1;
  background: #f5f7fa;
  border-radius: 8px;
  padding: 20px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.section-header h3 {
  margin: 0;
  font-size: 18px;
  color: #333;
}

.list-actions {
  display: flex;
  gap: 8px;
}

.name-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  max-height: 400px;
  overflow-y: auto;
  padding: 10px 0;
}

.name-item {
  display: flex;
  align-items: center;
  gap: 8px;
  background: white;
  padding: 8px 16px;
  border-radius: 20px;
  border: 2px solid transparent;
  transition: all 0.2s;
}

.name-item:hover {
  background: #f0f2f5;
}

.name-item.highlighted {
  border-color: #667eea;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
}

.name-item span {
  color: #333;
  font-weight: 500;
}

.empty-list {
  width: 100%;
  text-align: center;
  color: #999;
  padding: 40px 0;
}

.result-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.picking-area {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  padding: 60px 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
}

.picking-name {
  font-size: 64px;
  font-weight: bold;
  color: white;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.picking-name.is-picking {
  animation: pulse 0.1s infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.picking-actions {
  display: flex;
  justify-content: center;
}

.history-section {
  background: #f5f7fa;
  border-radius: 8px;
  padding: 20px;
}

.history-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  max-height: 150px;
  overflow-y: auto;
}

.history-item {
  display: flex;
  align-items: center;
  gap: 4px;
  background: white;
  padding: 6px 12px;
  border-radius: 16px;
}

.history-number {
  color: #999;
  font-size: 12px;
}

.history-name {
  color: #333;
  font-weight: 500;
}

@media (max-width: 900px) {
  .picker-layout {
    flex-direction: column;
  }
  
  .picking-name {
    font-size: 48px;
  }
}
</style>