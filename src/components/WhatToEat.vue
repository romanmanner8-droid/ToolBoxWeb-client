<template>
  <div class="what-to-eat-container">
    <div class="calculator-header">
      <div class="header-info">
        <div class="title-icon food-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 8h1a4 4 0 010 8h-1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <line x1="6" y1="1" x2="6" y2="4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <line x1="10" y1="1" x2="10" y2="4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <line x1="14" y1="1" x2="14" y2="4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="header-text">
          <h2>今天吃什么</h2>
          <p class="header-desc">告别选择困难症，让选择变得有趣</p>
        </div>
      </div>
    </div>

    <a-row :gutter="[24, 24]">
      <a-col :xs="24" :lg="12">
        <a-card :bordered="false" class="selection-card">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                <path d="M2 7C2 5.89543 2.89543 5 4 5H10L12 7H20C21.1046 7 22 7.89543 22 9V17C22 18.1046 21.1046 19 20 19H4C2.89543 19 2 18.1046 2 17V7Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="8.5" cy="13" r="1.5" fill="currentColor"/>
                <circle cx="12" cy="13" r="1.5" fill="currentColor"/>
                <circle cx="15.5" cy="13" r="1.5" fill="currentColor"/>
              </svg>
              <span>随机选择</span>
            </div>
          </template>

          <div class="selection-area" :class="{ 'is-selecting': isSelecting }">
            <div class="selection-result">
              <div class="food-emoji" v-if="selectedFood">
                {{ selectedFood.emoji }}
              </div>
              <div class="food-emoji-placeholder" v-else>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="80" height="80">
                  <path d="M18 8h1a4 4 0 010 8h-1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <div class="food-name">
                {{ selectedFood ? selectedFood.name : '点击开始选择' }}
              </div>
              <div class="food-score" v-if="selectedFood">
                评分: <a-rate :model-value="selectedFood.score" disabled />
                <span class="score-text">({{ selectedFood.score }}分)</span>
              </div>
              <div class="selection-hint" v-if="!selectedFood">
                从您的菜品库中随机选择
              </div>
            </div>
          </div>

          <div class="selection-actions">
            <a-space size="large">
              <a-button 
                :type="isSelecting ? 'outline' : 'primary'"
                :status="isSelecting ? 'warning' : 'normal'"
                size="large"
                @click="handleSelection"
                :disabled="foods.length < 2 && !isSelecting"
                class="select-btn"
              >
                <template v-if="isSelecting">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                    <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>
                  </svg>
                  <span>停止</span>
                </template>
                <template v-else>
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                    <path d="M5 3L19 12L5 21V3Z" fill="currentColor"/>
                  </svg>
                  <span>开始选择</span>
                </template>
              </a-button>
              
              <a-button 
                size="large"
                @click="resetSelection"
                :disabled="!selectedFood || isSelecting"
              >
                重新选择
              </a-button>
            </a-space>
          </div>
        </a-card>

        <a-card :bordered="false" class="tip-card" style="margin-top: 24px">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" stroke-width="2"/>
                <path d="M12 16V12M12 8H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>使用说明</span>
            </div>
          </template>

          <div class="usage-tips">
            <a-timeline>
              <a-timeline-item dot-color="#f59e0b">
                <div class="tip-item">
                  <strong>添加菜品</strong>
                  <p>在右侧菜品管理中添加您喜欢的菜品，并为它们打分</p>
                </div>
              </a-timeline-item>
              <a-timeline-item dot-color="#10b981">
                <div class="tip-item">
                  <strong>评分影响概率</strong>
                  <p>评分越高的菜品，被选中的概率越大（5分概率是1分的5倍）</p>
                </div>
              </a-timeline-item>
              <a-timeline-item dot-color="#3b82f6">
                <div class="tip-item">
                  <strong>开始选择</strong>
                  <p>至少添加2道菜品后，点击"开始选择"让系统为您做决定</p>
                </div>
              </a-timeline-item>
            </a-timeline>
          </div>
        </a-card>
      </a-col>

      <a-col :xs="24" :lg="12">
        <a-card :bordered="false" class="food-card">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2M12 10v6M15 13H9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>菜品管理</span>
              <a-tag color="blue">{{ foods.length }} 道</a-tag>
            </div>
          </template>

          <div class="add-food-section">
            <a-form layout="vertical" :model="{}">
              <a-row :gutter="16">
                <a-col :span="16">
                  <a-form-item label="菜品名称">
                    <a-input 
                      v-model="newFood.name" 
                      placeholder="例如：红烧肉、酸菜鱼、宫保鸡丁"
                      @pressEnter="addFood"
                    />
                  </a-form-item>
                </a-col>
                <a-col :span="8">
                  <a-form-item label="评分 (1-5)">
                    <a-rate 
                      v-model="newFood.score" 
                      :max="5"
                    />
                    <span class="score-label">{{ newFood.score }}分</span>
                  </a-form-item>
                </a-col>
              </a-row>
              <a-form-item label="分类选择">
                <a-select 
                  v-model="newFood.category" 
                  placeholder="选择分类（可选）"
                  :style="{ width: '100%' }"
                  allow-clear
                >
                  <a-option v-for="cat in categoryList" :key="cat" :value="cat">
                    {{ cat }}
                  </a-option>
                </a-select>
              </a-form-item>
              <a-form-item>
                <a-button 
                  type="primary" 
                  long 
                  @click="addFood"
                  :disabled="!newFood.name.trim()"
                >
                  <template #icon>
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                      <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </template>
                  添加菜品
                </a-button>
              </a-form-item>
            </a-form>
          </div>

          <div class="food-list-section">
            <div v-if="foods.length === 0" class="empty-foods">
              <div class="empty-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 8h1a4 4 0 010 8h-1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <p>暂无菜品，快来添加您喜欢的美食吧！</p>
            </div>

            <a-list 
              v-else
              :data-source="foods"
              size="small"
              :pagination="{ pageSize: 5, showSizeChanger: false }"
            >
              <template #renderItem="{ item }">
                <a-list-item class="food-list-item">
                  <a-list-item-meta>
                    <template #avatar>
                      <div class="food-avatar">
                        {{ item.emoji }}
                      </div>
                    </template>
                    <template #title>
                      <div class="food-title">
                        <span>{{ item.name }}</span>
                        <a-tag v-if="item.category" size="small" color="arcoblue">
                          {{ item.category }}
                        </a-tag>
                      </div>
                    </template>
                    <template #description>
                      <div class="food-description">
                        <a-rate :model-value="item.score" disabled />
                        <span class="probability-info">
                          选中概率: <strong>{{ getProbabilityForItem(item) }}</strong>
                        </span>
                      </div>
                    </template>
                  </a-list-item-meta>
                  <template #actions>
                    <a-button 
                      type="text" 
                      size="small" 
                      status="danger"
                      @click="confirmDeleteFood(item)"
                    >
                      删除
                    </a-button>
                  </template>
                </a-list-item>
              </template>
            </a-list>
          </div>

          <div class="food-actions" style="margin-top: 16px">
            <a-space>
              <a-button 
                size="small" 
                @click="handleClearAll" 
                status="warning" 
                :disabled="foods.length === 0"
              >
                清空所有
              </a-button>
              <a-button 
                size="small" 
                @click="handleLoadDefault"
              >
                恢复默认菜品
              </a-button>
            </a-space>
          </div>
        </a-card>
      </a-col>
    </a-row>

    <a-modal 
      v-model:visible="deleteModalVisible" 
      title="确认删除"
      @ok="handleDeleteConfirm"
      @cancel="deleteModalVisible = false"
    >
      <p>确定要删除菜品「{{ foodToDelete?.name }}」吗？</p>
    </a-modal>

    <a-modal 
      v-model:visible="clearAllModalVisible" 
      title="确认清空"
      @ok="handleClearAllConfirm"
      @cancel="clearAllModalVisible = false"
    >
      <p>确定要清空所有菜品吗？此操作不可恢复。</p>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Message } from '@arco-design/web-vue'

interface FoodItem {
  name: string
  score: number
  category: string
  emoji: string
}

const STORAGE_KEY = 'toolbox_foods'

const categoryList = ['川菜', '粤菜', '湘菜', '日料', '西餐', '快餐', '甜点', '其他']

const foodEmojis = ['🍜', '🍲', '🍛', '🍣', '🍔', '🍕', '🥗', '🍝', '🍗', '🥘', '🍱', '🥙']

const defaultFoods: FoodItem[] = [
  { name: '红烧肉', score: 5, category: '川菜', emoji: '🍲' },
  { name: '酸菜鱼', score: 4, category: '川菜', emoji: '🐟' },
  { name: '宫保鸡丁', score: 4, category: '川菜', emoji: '🍗' },
  { name: '白切鸡', score: 4, category: '粤菜', emoji: '🍗' },
  { name: '叉烧饭', score: 3, category: '粤菜', emoji: '🍚' },
  { name: '麻辣香锅', score: 5, category: '湘菜', emoji: '🍲' },
  { name: '寿司', score: 4, category: '日料', emoji: '🍣' },
  { name: '拉面', score: 3, category: '日料', emoji: '🍜' },
  { name: '汉堡', score: 3, category: '快餐', emoji: '🍔' },
  { name: '披萨', score: 4, category: '西餐', emoji: '🍕' },
  { name: '意大利面', score: 4, category: '西餐', emoji: '🍝' },
  { name: '奶茶', score: 5, category: '甜点', emoji: '🧋' },
]

const foods = ref<FoodItem[]>([])
const newFood = ref<Omit<FoodItem, 'emoji'>>({
  name: '',
  score: 3,
  category: ''
})
const isSelecting = ref(false)
const selectedFood = ref<FoodItem | null>(null)
const selectTimer = ref<number | null>(null)
const autoStopTimer = ref<number | null>(null)

const deleteModalVisible = ref(false)
const clearAllModalVisible = ref(false)
const foodToDelete = ref<FoodItem | null>(null)

const totalScoreValue = computed(() => {
  return foods.value.reduce((sum, food) => sum + food.score, 0)
})

function getRandomEmoji() {
  return foodEmojis[Math.floor(Math.random() * foodEmojis.length)]
}

function saveFoods() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(foods.value))
}

function loadFoods() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) {
    foods.value = JSON.parse(saved)
  } else {
    foods.value = [...defaultFoods]
    saveFoods()
  }
}

function addFood() {
  const name = newFood.value.name.trim()
  if (!name) {
    Message.warning('请输入菜品名称')
    return
  }
  
  const exists = foods.value.some(f => f.name === name)
  if (exists) {
    Message.warning('该菜品已存在')
    return
  }

  foods.value.push({
    name,
    score: newFood.value.score,
    category: newFood.value.category,
    emoji: getRandomEmoji()
  })

  saveFoods()
  newFood.value.name = ''
  newFood.value.score = 3
  newFood.value.category = ''
  Message.success('添加成功')
}

function confirmDeleteFood(item: FoodItem) {
  foodToDelete.value = item
  deleteModalVisible.value = true
}

function handleDeleteConfirm() {
  if (foodToDelete.value) {
    const actualIndex = foods.value.findIndex(f => f.name === foodToDelete.value!.name)
    if (actualIndex > -1) {
      foods.value.splice(actualIndex, 1)
      saveFoods()
      Message.success('删除成功')
    }
  }
  deleteModalVisible.value = false
  foodToDelete.value = null
}

function handleClearAll() {
  clearAllModalVisible.value = true
}

function handleClearAllConfirm() {
  foods.value = []
  saveFoods()
  selectedFood.value = null
  Message.success('已清空所有菜品')
  clearAllModalVisible.value = false
}

function handleLoadDefault() {
  foods.value = [...defaultFoods]
  saveFoods()
  Message.success('已恢复默认菜品')
}

function getProbabilityForItem(food: FoodItem) {
  if (totalScoreValue.value === 0) return '0%'
  const prob = (food.score / totalScoreValue.value * 100).toFixed(1)
  return `${prob}%`
}

function selectRandomFood(): FoodItem | null {
  if (foods.value.length === 0) return null
  if (foods.value.length === 1) return foods.value[0]

  const total = totalScoreValue.value
  let random = Math.random() * total
  
  for (const food of foods.value) {
    random -= food.score
    if (random <= 0) {
      return food
    }
  }
  
  return foods.value[foods.value.length - 1]
}

function stopSelection() {
  isSelecting.value = false
  if (selectTimer.value) {
    clearInterval(selectTimer.value)
    selectTimer.value = null
  }
  if (autoStopTimer.value) {
    clearTimeout(autoStopTimer.value)
    autoStopTimer.value = null
  }
}

function handleSelection() {
  if (foods.value.length < 2) {
    Message.warning('请至少添加2道菜品')
    return
  }

  if (isSelecting.value) {
    stopSelection()
  } else {
    isSelecting.value = true
    selectedFood.value = null
    
    selectTimer.value = window.setInterval(() => {
      const food = selectRandomFood()
      if (food) {
        selectedFood.value = { ...food }
      }
    }, 100)
    
    autoStopTimer.value = window.setTimeout(() => {
      stopSelection()
    }, 3000)
  }
}

function resetSelection() {
  selectedFood.value = null
}

onMounted(() => {
  loadFoods()
})
</script>

<style scoped>
.what-to-eat-container {
  padding: 0;
}

.calculator-header {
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
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  padding: 12px;
  box-sizing: border-box;
}

.food-icon {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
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

.selection-card,
.food-card,
.tip-card {
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.card-title {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #334155;
  font-weight: 600;
  flex-wrap: wrap;
}

.selection-area {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  border-radius: 20px;
  padding: 40px 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 220px;
  position: relative;
  overflow: hidden;
}

.selection-area::before {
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

.selection-area.is-selecting::before {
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

.selection-result {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  position: relative;
  z-index: 1;
}

.food-emoji {
  font-size: 72px;
  margin-bottom: 8px;
}

.food-emoji-placeholder {
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 8px;
}

.food-name {
  font-size: 36px;
  font-weight: 700;
  color: white;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  text-align: center;
}

.selection-area.is-selecting .food-name {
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

.food-score {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.15);
  padding: 8px 16px;
  border-radius: 20px;
  margin-top: 8px;
}

.score-text {
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
}

.selection-hint {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}

.selection-actions {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}

.select-btn {
  height: 52px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 14px;
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  border: none;
  box-shadow: 0 4px 15px rgba(245, 158, 11, 0.3);
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 32px;
  transition: all 0.3s ease;
}

.select-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(245, 158, 11, 0.4);
}

.usage-tips {
  padding: 8px 0;
}

.tip-item {
  line-height: 1.6;
}

.tip-item strong {
  color: #334155;
  font-size: 14px;
}

.tip-item p {
  margin: 4px 0 0 0;
  color: #64748b;
  font-size: 13px;
}

.add-food-section {
  margin-bottom: 20px;
  padding: 16px;
  background: #f8fafc;
  border-radius: 12px;
}

.score-label {
  margin-left: 8px;
  font-size: 14px;
  color: #64748b;
}

.empty-foods {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 0;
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

.empty-foods p {
  margin: 0;
  font-size: 14px;
}

.food-list-item {
  border-radius: 8px;
  transition: all 0.2s;
}

.food-list-item:hover {
  background: #f8fafc;
}

.food-avatar {
  width: 40px;
  height: 40px;
  background: #fff7ed;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.food-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.food-description {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 4px;
}

.probability-info {
  font-size: 13px;
  color: #64748b;
}

.probability-info strong {
  color: #f59e0b;
  font-weight: 600;
}

.food-actions {
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}

@media (max-width: 768px) {
  .food-name {
    font-size: 28px;
  }
  
  .food-emoji {
    font-size: 56px;
  }
  
  .selection-actions {
    flex-direction: column;
  }
  
  .select-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>