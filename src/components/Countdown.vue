<template>
  <div class="countdown-container">
    <div class="countdown-header">
      <div class="header-info">
        <div class="title-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
            <path d="M12 6V12L16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="header-text">
          <h2>高考倒计时</h2>
          <p class="header-desc">距离 {{ examDateString }} 年高考还有</p>
        </div>
      </div>
      <div class="header-actions">
        <a-date-picker
          v-model="examDate"
          placeholder="选择高考日期"
          :style="{ width: '180px' }"
          size="large"
          @change="handleDateChange"
        />
      </div>
    </div>
    
    <div class="countdown-display-section">
      <div class="countdown-display">
        <div class="time-block days-block">
          <div class="time-value">{{ days }}</div>
          <div class="time-label">天</div>
        </div>
        <div class="time-separator">
          <span>:</span>
        </div>
        <div class="time-block">
          <div class="time-value">{{ hours }}</div>
          <div class="time-label">时</div>
        </div>
        <div class="time-separator">
          <span>:</span>
        </div>
        <div class="time-block">
          <div class="time-value">{{ minutes }}</div>
          <div class="time-label">分</div>
        </div>
        <div class="time-separator">
          <span>:</span>
        </div>
        <div class="time-block">
          <div class="time-value">{{ seconds }}</div>
          <div class="time-label">秒</div>
        </div>
      </div>
    </div>
    
    <div class="quotes-section">
      <div class="quotes-header">
        <h3>励志语录</h3>
        <a-button type="text" size="small" @click="toggleQuotesPanel">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11 5H6C4.89543 5 4 5.89543 4 7V17C4 18.1046 4.89543 19 6 19H18C19.1046 19 20 18.1046 20 17V12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M18.5 2.5C19.8807 1.11929 22.1193 1.11929 23.5 2.5C24.8807 3.88071 24.8807 6.11929 23.5 7.5L16 15L12 16L13 12L20.5 4.5L18.5 2.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          添加语录
        </a-button>
      </div>
      
      <div class="current-quote">
        <svg class="quote-icon quote-left" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14.017 21V14.02H17.017L19 8.01997H11.017V12.01H14.017V21Z" fill="currentColor" opacity="0.3"/>
          <path d="M5.01999 21V14.02H8.01999L9.99999 8.01997H2.01999V12.01H5.01999V21Z" fill="currentColor" opacity="0.3"/>
        </svg>
        <p class="quote-text">"{{ currentQuote }}"</p>
        <svg class="quote-icon quote-right" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9.98302 3V9.97997H6.98302L5.00302 15.98H12.983V11.99H9.98302V3Z" fill="currentColor" opacity="0.3"/>
          <path d="M18.98 3V9.97997H15.98L14 15.98H21.98V11.99H18.98V3Z" fill="currentColor" opacity="0.3"/>
        </svg>
      </div>
      
      <div class="quote-controls">
        <a-button size="small" @click="previousQuote">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a-button>
        <a-button size="small" @click="nextQuote">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a-button>
        <a-switch v-model="autoPlayQuotes" size="small" />
        <span class="auto-play-label">自动切换</span>
      </div>
    </div>
    
    <a-drawer
      v-model:visible="quotesPanelVisible"
      title="管理励志语录"
      width="400"
      :footer="null"
    >
      <div class="quotes-panel">
        <div class="add-quote-section">
          <a-textarea
            v-model="newQuote"
            placeholder="输入新的励志语录..."
            :rows="3"
            :max-length="100"
            show-word-limit
          />
          <a-button 
            type="primary" 
            long 
            style="margin-top: 12px"
            @click="addQuote"
            :disabled="!newQuote.trim()"
          >
            添加语录
          </a-button>
        </div>
        
        <div class="quotes-list-section">
          <h4>现有语录 ({{ quotes.length }})</h4>
          <div class="quotes-list">
            <div 
              v-for="(quote, index) in quotes" 
              :key="index"
              class="quote-item"
              :class="{ 'is-active': currentQuoteIndex === index }"
            >
              <p class="quote-content">"{{ quote }}"</p>
              <div class="quote-item-actions">
                <a-button 
                  type="text" 
                  size="small"
                  @click="selectQuote(index)"
                >
                  选择
                </a-button>
                <a-button 
                  type="text" 
                  size="small"
                  status="danger"
                  @click="removeQuote(index)"
                  v-if="quotes.length > 1"
                >
                  删除
                </a-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </a-drawer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { Dayjs } from 'dayjs'
import { Message } from '@arco-design/web-vue'

const examDate = ref<Dayjs | null>(null)
const now = ref(new Date())
const timer = ref<number | null>(null)
const quotesPanelVisible = ref(false)
const newQuote = ref('')
const currentQuoteIndex = ref(0)
const autoPlayQuotes = ref(true)
const autoPlayTimer = ref<number | null>(null)

const defaultQuotes = [
  '不积跬步，无以至千里；不积小流，无以成江海。',
  '宝剑锋从磨砺出，梅花香自苦寒来。',
  '天行健，君子以自强不息。',
  '业精于勤，荒于嬉；行成于思，毁于随。',
  '有志者事竟成，破釜沉舟，百二秦关终属楚。',
  '苦心人天不负，卧薪尝胆，三千越甲可吞吴。',
  '路漫漫其修远兮，吾将上下而求索。',
  '读书破万卷，下笔如有神。',
  '黑发不知勤学早，白首方悔读书迟。',
  '少壮不努力，老大徒伤悲。'
]

const quotesStorageKey = 'toolbox_quotes'

function loadQuotes() {
  const stored = localStorage.getItem(quotesStorageKey)
  if (stored) {
    return JSON.parse(stored)
  }
  return [...defaultQuotes]
}

const quotes = ref<string[]>(loadQuotes())

function saveQuotes() {
  localStorage.setItem(quotesStorageKey, JSON.stringify(quotes.value))
}

const currentQuote = computed(() => {
  if (quotes.value.length === 0) {
    return '加油！'
  }
  return quotes.value[currentQuoteIndex.value % quotes.value.length]
})

const examDateString = computed(() => {
  if (examDate.value) {
    return examDate.value.year().toString()
  }
  const nowYear = new Date().getFullYear()
  const examMonth = 5
  const examDay = 7
  const examDateThisYear = new Date(nowYear, examMonth, examDay)
  if (new Date() > examDateThisYear) {
    return (nowYear + 1).toString()
  }
  return nowYear.toString()
})

const targetDate = computed(() => {
  if (examDate.value) {
    return examDate.value.toDate()
  }
  const nowYear = new Date().getFullYear()
  const examMonth = 5
  const examDay = 7
  let targetYear = nowYear
  const examDateThisYear = new Date(nowYear, examMonth, examDay)
  if (new Date() > examDateThisYear) {
    targetYear = nowYear + 1
  }
  return new Date(targetYear, examMonth, examDay, 0, 0, 0)
})

const timeLeft = computed(() => {
  const diff = targetDate.value.getTime() - now.value.getTime()
  
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)
  
  return { days, hours, minutes, seconds }
})

const days = computed(() => timeLeft.value.days.toString())
const hours = computed(() => timeLeft.value.hours.toString().padStart(2, '0'))
const minutes = computed(() => timeLeft.value.minutes.toString().padStart(2, '0'))
const seconds = computed(() => timeLeft.value.seconds.toString().padStart(2, '0'))

function updateTime() {
  now.value = new Date()
}

function handleDateChange() {
  now.value = new Date()
}

function toggleQuotesPanel() {
  quotesPanelVisible.value = !quotesPanelVisible.value
}

function addQuote() {
  const quote = newQuote.value.trim()
  if (quote && !quotes.value.includes(quote)) {
    quotes.value.push(quote)
    saveQuotes()
    newQuote.value = ''
    Message.success('添加成功')
  }
}

function removeQuote(index: number) {
  if (quotes.value.length > 1) {
    quotes.value.splice(index, 1)
    saveQuotes()
    if (currentQuoteIndex.value >= quotes.value.length) {
      currentQuoteIndex.value = quotes.value.length - 1
    }
    Message.success('删除成功')
  }
}

function selectQuote(index: number) {
  currentQuoteIndex.value = index
  quotesPanelVisible.value = false
}

function previousQuote() {
  if (currentQuoteIndex.value > 0) {
    currentQuoteIndex.value--
  } else {
    currentQuoteIndex.value = quotes.value.length - 1
  }
}

function nextQuote() {
  if (currentQuoteIndex.value < quotes.value.length - 1) {
    currentQuoteIndex.value++
  } else {
    currentQuoteIndex.value = 0
  }
}

function startAutoPlay() {
  if (autoPlayTimer.value) {
    clearInterval(autoPlayTimer.value)
  }
  autoPlayTimer.value = window.setInterval(() => {
    if (autoPlayQuotes.value) {
      nextQuote()
    }
  }, 5000)
}

watch(autoPlayQuotes, (newVal) => {
  if (newVal) {
    startAutoPlay()
  } else {
    if (autoPlayTimer.value) {
      clearInterval(autoPlayTimer.value)
      autoPlayTimer.value = null
    }
  }
})

onMounted(() => {
  timer.value = window.setInterval(updateTime, 1000)
  if (autoPlayQuotes.value) {
    startAutoPlay()
  }
})

onUnmounted(() => {
  if (timer.value) {
    clearInterval(timer.value)
  }
  if (autoPlayTimer.value) {
    clearInterval(autoPlayTimer.value)
  }
})
</script>

<style scoped>
.countdown-container {
  padding: 0;
}

.countdown-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
  flex-wrap: wrap;
  gap: 16px;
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
  color: #4facfe;
  font-weight: 500;
}

.countdown-display-section {
  margin-bottom: 32px;
}

.countdown-display {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.time-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
  padding: 20px 28px;
  border-radius: 16px;
  min-width: 80px;
  border: 1px solid #e2e8f0;
  position: relative;
}

.time-block.days-block {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border: none;
  min-width: 120px;
  padding: 28px 36px;
}

.time-block.days-block .time-value {
  color: white;
  font-size: 64px;
}

.time-block.days-block .time-label {
  color: rgba(255, 255, 255, 0.9);
}

.time-value {
  font-size: 48px;
  font-weight: 700;
  color: #1e293b;
  line-height: 1;
}

.time-label {
  font-size: 14px;
  color: #64748b;
  margin-top: 8px;
  font-weight: 500;
}

.time-separator {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 80px;
}

.time-separator span {
  font-size: 36px;
  font-weight: 700;
  color: #cbd5e1;
}

.quotes-section {
  background: linear-gradient(135deg, rgba(79, 172, 254, 0.05) 0%, rgba(0, 242, 254, 0.05) 100%);
  border-radius: 16px;
  padding: 24px;
  border: 1px solid rgba(79, 172, 254, 0.1);
}

.quotes-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.quotes-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #334155;
}

.current-quote {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 16px;
  padding: 20px;
  background: white;
  border-radius: 12px;
  margin-bottom: 20px;
  min-height: 80px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.quote-icon {
  width: 32px;
  height: 32px;
  color: #4facfe;
  flex-shrink: 0;
}

.quote-icon.quote-right {
  align-self: flex-end;
}

.quote-text {
  font-size: 18px;
  color: #334155;
  line-height: 1.8;
  text-align: center;
  margin: 0;
  flex: 1;
  font-style: italic;
}

.quote-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
}

.auto-play-label {
  font-size: 13px;
  color: #64748b;
}

.quotes-panel {
  padding: 8px 0;
}

.add-quote-section {
  margin-bottom: 24px;
}

.quotes-list-section h4 {
  margin: 0 0 12px 0;
  font-size: 14px;
  font-weight: 600;
  color: #334155;
}

.quotes-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 400px;
  overflow-y: auto;
}

.quote-item {
  background: #f8fafc;
  border-radius: 12px;
  padding: 16px;
  border: 2px solid transparent;
  transition: all 0.2s;
}

.quote-item.is-active {
  border-color: #4facfe;
  background: rgba(79, 172, 254, 0.05);
}

.quote-content {
  margin: 0 0 12px 0;
  font-size: 14px;
  color: #334155;
  line-height: 1.6;
}

.quote-item-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

@media (max-width: 768px) {
  .countdown-display {
    gap: 8px;
  }
  
  .time-block {
    padding: 12px 16px;
    min-width: 60px;
  }
  
  .time-block.days-block {
    min-width: 90px;
    padding: 20px 24px;
  }
  
  .time-value {
    font-size: 32px;
  }
  
  .time-block.days-block .time-value {
    font-size: 48px;
  }
  
  .time-label {
    font-size: 12px;
  }
  
  .time-separator span {
    font-size: 24px;
  }
  
  .current-quote {
    padding: 16px 12px;
  }
  
  .quote-text {
    font-size: 16px;
  }
  
  .quote-icon {
    width: 24px;
    height: 24px;
  }
}
</style>