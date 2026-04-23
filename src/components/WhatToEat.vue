<template>
  <div class="what-to-eat-container">
    <div class="page-header">
      <div class="header-left">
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

    <a-row :gutter="16">
      <a-col :xs="24" :md="10" :lg="8">
        <a-card :bordered="false" class="selection-card">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                <path d="M2 7C2 5.89543 2.89543 5 4 5H10L12 7H20C21.1046 7 22 7.89543 22 9V17C22 18.1046 21.1046 19 20 19H4C2.89543 19 2 18.1046 2 17V7Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="8.5" cy="13" r="1.5" fill="currentColor"/>
                <circle cx="12" cy="13" r="1.5" fill="currentColor"/>
                <circle cx="15.5" cy="13" r="1.5" fill="currentColor"/>
              </svg>
              <span>随机选择</span>
            </div>
          </template>

          <div class="selection-area" :class="{ 'is-selecting': isSelecting }" style="min-height: 180px">
            <div class="selection-result">
              <div class="food-emoji" :class="{ 'food-emoji-placeholder': !selectedFood }">
                {{ selectedFood ? selectedFood.emoji : '🍽️' }}
              </div>
              <div class="food-name">
                {{ selectedFood ? selectedFood.name : '点击开始选择' }}
              </div>
              <div class="food-score" v-if="selectedFood">
                评分: <a-rate :model-value="selectedFood.score" disabled />
                <span class="score-text">({{ selectedFood.score }}分)</span>
              </div>
              <div class="selection-hint" v-else>
                从您的菜品库中随机选择
              </div>
            </div>
          </div>

          <div class="selection-actions">
            <a-space size="small" style="width: 100%; justify-content: center">
              <a-button 
                :type="isSelecting ? 'outline' : 'primary'"
                :status="isSelecting ? 'warning' : 'normal'"
                size="medium"
                @click="handleSelection"
                :disabled="foods.length === 0 && !isSelecting"
                class="select-btn"
                :style="{ width: '140px' }"
              >
                <template v-if="isSelecting">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                    <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>
                  </svg>
                  <span>停止</span>
                </template>
                <template v-else>
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                    <path d="M5 3L19 12L5 21V3Z" fill="currentColor"/>
                  </svg>
                  <span>开始选择</span>
                </template>
              </a-button>
              
              <a-button 
                size="medium"
                @click="resetSelection"
                :disabled="!selectedFood || isSelecting"
              >
                重新选择
              </a-button>
            </a-space>
          </div>

          <div class="food-count-badge" v-if="foods.length > 0">
            <a-tag color="arcoblue" size="small">
              当前共 {{ foods.length }} 道菜品
            </a-tag>
          </div>
        </a-card>

        <a-card :bordered="false" class="tip-card" style="margin-top: 16px">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" stroke-width="2"/>
                <path d="M12 16V12M12 8H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>使用说明</span>
            </div>
          </template>

          <div class="usage-tips">
            <a-timeline :mode="simple" size="small">
              <a-timeline-item label="Step 1" dot-color="#3b82f6">
                <div class="tip-item">
                  <strong>添加菜品</strong>
                  <p>在右侧添加菜品并打分（1-5分）</p>
                </div>
              </a-timeline-item>
              <a-timeline-item label="Step 2" dot-color="#10b981">
                <div class="tip-item">
                  <strong>评分影响概率</strong>
                  <p>5分菜品概率是1分的5倍</p>
                </div>
              </a-timeline-item>
              <a-timeline-item label="Step 3" dot-color="#f59e0b">
                <div class="tip-item">
                  <strong>开始选择</strong>
                  <p>点击开始，让系统为您做决定</p>
                </div>
              </a-timeline-item>
            </a-timeline>
          </div>
        </a-card>
      </a-col>

      <a-col :xs="24" :md="14" :lg="16">
        <a-card :bordered="false" class="food-card">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2M12 10v6M15 13H9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>菜品管理</span>
              <a-tag v-if="foods.length > 0" color="arcoblue" size="small">
                {{ foods.length }} 道
              </a-tag>
            </div>
          </template>

          <div class="add-food-section">
            <a-form layout="vertical" :model="{}" style="margin-bottom: 0">
              <a-row :gutter="12">
                <a-col :xs="24" :sm="12">
                  <a-form-item label="菜品名称" style="margin-bottom: 8px">
                    <a-input 
                      v-model="newFoodName" 
                      placeholder="例如：红烧肉、酸菜鱼"
                      @pressEnter="doAddFood"
                      size="small"
                      allow-clear
                    />
                  </a-form-item>
                </a-col>
                <a-col :xs="16" :sm="8">
                  <a-form-item label="评分 (1-5)" style="margin-bottom: 8px">
                    <div class="score-row">
                      <a-rate 
                        v-model="newFoodScore" 
                        :max="5"
                        size="small"
                      />
                      <span class="score-label">{{ newFoodScore }}分</span>
                    </div>
                  </a-form-item>
                </a-col>
                <a-col :xs="8" :sm="4">
                  <a-form-item label="操作" style="margin-bottom: 8px">
                    <a-button 
                      type="primary" 
                      long 
                      size="small"
                      @click="doAddFood"
                      :disabled="!newFoodName.trim()"
                    >
                      添加
                    </a-button>
                  </a-form-item>
                </a-col>
              </a-row>
            </a-form>
          </div>

          <div class="food-list-section">
            <div v-if="foods.length === 0" class="empty-foods">
              <div class="empty-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="48" height="48">
                  <path d="M18 8h1a4 4 0 010 8h-1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <p>暂无菜品，快来添加您喜欢的美食吧！</p>
              <a-button 
                type="primary" 
                size="small" 
                @click="doLoadDefault"
                style="margin-top: 12px"
              >
                快速添加默认菜品
              </a-button>
            </div>

            <a-table 
              v-else
              :columns="foodColumns" 
              :data="foods"
              :pagination="{ pageSize: 6, showSizeChanger: false }"
              size="small"
              :scroll="{ y: 280 }"
            >
              <template #emoji="{ record }">
                <span class="table-emoji">{{ record.emoji }}</span>
              </template>
              <template #score="{ record }">
                <div class="score-cell">
                  <a-rate :model-value="record.score" disabled size="small" />
                  <span class="score-value">{{ record.score }}分</span>
                </div>
              </template>
              <template #probability="{ record }">
                <a-tag :color="getProbabilityColor(getProbabilityForItem(record))">
                  {{ getProbabilityForItem(record) }}
                </a-tag>
              </template>
              <template #action="{ record }">
                <a-button 
                  type="text" 
                  size="small" 
                  status="danger"
                  @click="confirmDeleteFood(record)"
                >
                  删除
                </a-button>
              </template>
            </a-table>
          </div>

          <div class="food-actions" v-if="foods.length > 0">
            <a-space size="small">
              <a-button 
                size="small" 
                @click="doClearAll"
              >
                清空所有
              </a-button>
              <a-button 
                size="small" 
                @click="doLoadDefault"
              >
                恢复默认
              </a-button>
            </a-space>
          </div>
        </a-card>
      </a-col>
    </a-row>

    <a-modal 
      v-model:visible="deleteModalVisible" 
      title="确认删除"
      :footer="false"
      width="400px"
    >
      <div class="modal-content">
        <p>确定要删除菜品「{{ foodToDelete?.name }}」吗？</p>
        <div class="modal-actions" style="margin-top: 20px; justify-content: flex-end; display: flex; gap: 12px">
          <a-button size="small" @click="deleteModalVisible = false">取消</a-button>
          <a-button size="small" status="danger" @click="doDeleteConfirm">删除</a-button>
        </div>
      </div>
    </a-modal>

    <a-modal 
      v-model:visible="clearAllModalVisible" 
      title="确认清空"
      :footer="false"
      width="400px"
    >
      <div class="modal-content">
        <p>确定要清空所有菜品吗？此操作不可恢复。</p>
        <div class="modal-actions" style="margin-top: 20px; justify-content: flex-end; display: flex; gap: 12px">
          <a-button size="small" @click="clearAllModalVisible = false">取消</a-button>
          <a-button size="small" status="danger" @click="doClearAllConfirm">清空</a-button>
        </div>
      </div>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Message, type TableColumnData } from '@arco-design/web-vue'

interface FoodItem {
  name: string
  score: number
  category: string
  emoji: string
}

const STORAGE_KEY = 'toolbox_foods'

const foodEmojis = ['🍜', '🍲', '🍛', '🍣', '🍔', '🍕', '🥗', '🍝', '🍗', '🥘', '🍱', '🥙', '🧋', '🍰', '🍦', '🍿']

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
const newFoodName = ref('')
const newFoodScore = ref(3)
const isSelecting = ref(false)
const selectedFood = ref<FoodItem | null>(null)
const selectTimer = ref<number | null>(null)
const autoStopTimer = ref<number | null>(null)

const deleteModalVisible = ref(false)
const clearAllModalVisible = ref(false)
const foodToDelete = ref<FoodItem | null>(null)

const foodColumns: TableColumnData[] = [
  {
    title: '图标',
    slotName: 'emoji',
    width: 60,
    align: 'center',
  },
  {
    title: '菜品名称',
    dataIndex: 'name',
    width: 120,
  },
  {
    title: '评分',
    slotName: 'score',
    width: 120,
  },
  {
    title: '选中概率',
    slotName: 'probability',
    width: 100,
    align: 'center',
  },
  {
    title: '操作',
    slotName: 'action',
    width: 70,
    align: 'center',
  }
]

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
    try {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed) && parsed.length > 0) {
        foods.value = parsed
        return
      }
    } catch {
      // ignore
    }
  }
  foods.value = [...defaultFoods]
  saveFoods()
}

function doAddFood() {
  const name = newFoodName.value.trim()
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
    score: newFoodScore.value,
    category: '',
    emoji: getRandomEmoji()
  })

  saveFoods()
  newFoodName.value = ''
  Message.success('添加成功')
}

function confirmDeleteFood(item: FoodItem) {
  foodToDelete.value = item
  deleteModalVisible.value = true
}

function doDeleteConfirm() {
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

function doClearAll() {
  if (foods.value.length === 0) {
    Message.warning('没有可清空的菜品')
    return
  }
  clearAllModalVisible.value = true
}

function doClearAllConfirm() {
  foods.value = []
  saveFoods()
  selectedFood.value = null
  Message.success('已清空所有菜品')
  clearAllModalVisible.value = false
}

function doLoadDefault() {
  foods.value = [...defaultFoods]
  saveFoods()
  Message.success('已恢复默认菜品')
}

function getProbabilityForItem(food: FoodItem) {
  if (totalScoreValue.value === 0) return '0%'
  const prob = (food.score / totalScoreValue.value * 100).toFixed(1)
  return `${prob}%`
}

function getProbabilityColor(probStr: string) {
  const prob = parseFloat(probStr)
  if (prob >= 20) return 'red'
  if (prob >= 10) return 'orange'
  if (prob >= 5) return 'arcoblue'
  return 'lime'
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
  if (foods.value.length === 0) {
    Message.warning('请先添加至少1道菜品')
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
    }, 2500)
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

.page-header {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.title-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  padding: 10px;
  box-sizing: border-box;
}

.food-icon {
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
}

.title-icon svg {
  width: 100%;
  height: 100%;
}

.header-text h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #1e293b;
}

.header-desc {
  margin: 2px 0 0 0;
  font-size: 13px;
  color: #64748b;
}

.selection-card,
.food-card,
.tip-card {
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.card-title {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #334155;
  font-weight: 600;
  font-size: 14px;
}

.selection-area {
  background: linear-gradient(135deg, #3b82f6 0%, #6366f1 100%);
  border-radius: 16px;
  padding: 24px 16px;
  display: flex;
  justify-content: center;
  align-items: center;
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
  background: radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%);
  opacity: 0;
  transition: opacity 0.3s;
}

.selection-area.is-selecting::before {
  opacity: 1;
  animation: ripple 0.8s infinite;
}

@keyframes ripple {
  0% {
    transform: scale(0.8);
    opacity: 0.6;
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
  gap: 8px;
  position: relative;
  z-index: 1;
}

.food-emoji {
  font-size: 56px;
  line-height: 1;
}

.food-emoji-placeholder {
  opacity: 0.6;
}

.food-name {
  font-size: 24px;
  font-weight: 700;
  color: white;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
  text-align: center;
}

.food-score {
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.15);
  padding: 6px 12px;
  border-radius: 16px;
  margin-top: 4px;
}

.score-text {
  color: rgba(255, 255, 255, 0.9);
  font-size: 13px;
}

.selection-hint {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
}

.selection-actions {
  display: flex;
  justify-content: center;
  margin-top: 16px;
}

.select-btn {
  height: 40px;
  font-size: 14px;
  font-weight: 600;
  border-radius: 10px;
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  border: none;
  box-shadow: 0 2px 8px rgba(59, 130, 246, 0.25);
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
}

.select-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.35);
}

.food-count-badge {
  display: flex;
  justify-content: center;
  margin-top: 12px;
}

.usage-tips {
  padding: 4px 0;
}

.tip-item {
  line-height: 1.5;
}

.tip-item strong {
  color: #334155;
  font-size: 13px;
}

.tip-item p {
  margin: 2px 0 0 0;
  color: #64748b;
  font-size: 12px;
}

.add-food-section {
  margin-bottom: 12px;
  padding: 12px;
  background: #f8fafc;
  border-radius: 10px;
}

.score-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.score-label {
  font-size: 13px;
  color: #64748b;
}

.empty-foods {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px 0;
  color: #94a3b8;
}

.empty-icon {
  color: #cbd5e1;
  margin-bottom: 12px;
}

.empty-foods p {
  margin: 0;
  font-size: 13px;
}

.table-emoji {
  font-size: 24px;
}

.score-cell {
  display: flex;
  align-items: center;
  gap: 6px;
}

.score-value {
  font-size: 12px;
  color: #64748b;
}

.food-list-section {
  min-height: 200px;
}

.food-actions {
  padding-top: 12px;
  margin-top: 12px;
  border-top: 1px solid #f1f5f9;
}

@media (max-width: 768px) {
  .food-name {
    font-size: 20px;
  }
  
  .food-emoji {
    font-size: 48px;
  }
}
</style>