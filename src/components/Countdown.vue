<template>
  <div class="countdown-container">
    <a-card :bordered="false" class="countdown-card">
      <template #title>
        <div class="card-title">
          <div class="title-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
              <path d="M12 6V12L16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="title-text">
            <span>高考倒计时</span>

            
            <span class="title-subtitle">距离 {{ examDateString }} 年高考还有</span>
          </div>
        </div>
      </template>
      <template #extra>
        <a-date-picker
          v-model="examDate"
          placeholder="选择高考日期"
          :style="{ width: '180px' }"
          size="large"
          @change="handleDateChange"
        />
      </template>

      <a-row :gutter="[16, 16]">
        <a-col :xs="24" :sm="24" :md="16">
          <a-card :bordered="false" class="time-display-card">
            <a-space size="large" align="center" class="time-space">
              <div class="time-block days-block">
                <div class="time-value">{{ days }}</div>
                <div class="time-label">天</div>
              </div>
              <span class="time-separator">:</span>
              <div class="time-block">
                <div class="time-value">{{ hours }}</div>
                <div class="time-label">时</div>
              </div>
              <span class="time-separator">:</span>
              <div class="time-block">
                <div class="time-value">{{ minutes }}</div>
                <div class="time-label">分</div>
              </div>
              <span class="time-separator">:</span>
              <div class="time-block">
                <div class="time-value">{{ seconds }}</div>
                <div class="time-label">秒</div>
              </div>
            </a-space>
          </a-card>
        </a-col>

        <a-col :xs="24" :sm="24" :md="8">
          <a-card 
            :bordered="false" 
            class="quote-type-card"
            :class="{ 'active-type': currentQuoteType === 'motivation' }"
            @click="setQuoteType('motivation')"
          >
            <div class="quote-type-icon motivation-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="currentColor" opacity="0.8"/>
              </svg>
            </div>
            <div class="quote-type-info">
              <div class="quote-type-title">励志语句</div>
              <div class="quote-type-count">{{ motivationalQuotes.length }} 条</div>
            </div>
          </a-card>
          <a-card 
            :bordered="false" 
            class="quote-type-card"
            :class="{ 'active-type': currentQuoteType === 'reminder' }"
            style="margin-top: 12px"
            @click="setQuoteType('reminder')"
          >
            <div class="quote-type-icon reminder-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 22C13.1 22 14 21.1 14 20H10C10 21.1 10.9 22 12 22ZM18 16V10C18 7.79 16.21 6 14 6H10C7.79 6 6 7.79 6 10V16L4 18V19H20V18L18 16Z" fill="currentColor" opacity="0.8"/>
              </svg>
            </div>
            <div class="quote-type-info">
              <div class="quote-type-title">高考考生提醒语</div>
              <div class="quote-type-count">{{ reminderQuotes.length }} 条</div>
            </div>
          </a-card>
        </a-col>
      </a-row>

      <a-card :bordered="false" class="quote-card" style="margin-top: 16px">
        <template #title>
          <a-space>
            <span>{{ currentQuoteType === 'motivation' ? '励志语句' : '高考考生提醒语' }}</span>
            <a-tag :color="currentQuoteType === 'motivation' ? 'blue' : 'orange'">
              {{ currentQuoteType === 'motivation' ? 'Motivation' : 'Reminder' }}
            </a-tag>
          </a-space>
        </template>
        <template #extra>
          <a-button type="primary" size="small" @click="toggleQuotesPanel">
            <template #icon>
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11 5H6C4.89543 5 4 5.89543 4 7V17C4 18.1046 4.89543 19 6 19H18C19.1046 19 20 18.1046 20 17V12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M18.5 2.5C19.8807 1.11929 22.1193 1.11929 23.5 2.5C24.8807 3.88071 24.8807 6.11929 23.5 7.5L16 15L12 16L13 12L20.5 4.5L18.5 2.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </template>
            管理语录
          </a-button>
        </template>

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

        <a-space class="quote-controls" justify="center">
          <a-button size="small" @click="previousQuote">
            <template #icon>
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </template>
            上一条
          </a-button>
          <a-button size="small" @click="nextQuote">
            下一条
            <template #icon>
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </template>
          </a-button>
          <a-divider type="vertical" />
          <a-switch v-model="autoPlayQuotes" size="small" />
          <span class="auto-play-label">自动切换 (每5秒)</span>
        </a-space>
      </a-card>
    </a-card>

    <a-drawer
      v-model:visible="quotesPanelVisible"
      title="管理语录"
      width="500"
      :footer="null"
    >
      <a-tabs v-model:activeKey="activeTab">
        <a-tab-pane key="motivation" title="励志语句">
          <div class="add-quote-section">
            <a-textarea
              v-model="newQuote"
              placeholder="输入新的励志语句..."
              :rows="3"
              :max-length="100"
              show-word-limit
            />
            <a-button 
              type="primary" 
              long 
              style="margin-top: 12px"
              @click="addQuote('motivation')"
              :disabled="!newQuote.trim()"
            >
              添加励志语句
            </a-button>
          </div>

          <div class="quotes-list-section" style="margin-top: 20px">
            <h4>现有励志语句 ({{ motivationalQuotes.length }})</h4>
            <a-list
              :data-source="motivationalQuotes"
              :pagination="{ pageSize: 5 }"
              size="small"
            >
              <template #renderItem="{ item, index }">
                <a-list-item
                  :class="{ 'is-active': currentQuoteType === 'motivation' && currentQuoteIndex === index }"
                  class="quote-list-item"
                >
                  <a-list-item-meta
                    :description="item"
                  >
                    <template #title>
                      <a-tag color="blue">#{{ index + 1 }}</a-tag>
                      <span v-if="currentQuoteType === 'motivation' && currentQuoteIndex === index" class="playing-tag">
                        播放中
                      </span>
                    </template>
                  </a-list-item-meta>
                  <template #actions>
                    <a-button 
                      type="text" 
                      size="small"
                      @click="selectQuote('motivation', index)"
                    >
                      选择
                    </a-button>
                    <a-button 
                      type="text" 
                      size="small"
                      status="danger"
                      @click="removeQuote('motivation', index)"
                      v-if="motivationalQuotes.length > 1"
                    >
                      删除
                    </a-button>
                  </template>
                </a-list-item>
              </template>
            </a-list>
          </div>
        </a-tab-pane>

        <a-tab-pane key="reminder" title="高考考生提醒语">
          <div class="add-quote-section">
            <a-textarea
              v-model="newQuote"
              placeholder="输入新的高考考生提醒语..."
              :rows="3"
              :max-length="100"
              show-word-limit
            />
            <a-button 
              type="primary" 
              long 
              style="margin-top: 12px"
              @click="addQuote('reminder')"
              :disabled="!newQuote.trim()"
            >
              添加提醒语
            </a-button>
          </div>

          <div class="quotes-list-section" style="margin-top: 20px">
            <h4>现有提醒语 ({{ reminderQuotes.length }})</h4>
            <a-list
              :data-source="reminderQuotes"
              :pagination="{ pageSize: 5 }"
              size="small"
            >
              <template #renderItem="{ item, index }">
                <a-list-item
                  :class="{ 'is-active': currentQuoteType === 'reminder' && currentQuoteIndex === index }"
                  class="quote-list-item"
                >
                  <a-list-item-meta
                    :description="item"
                  >
                    <template #title>
                      <a-tag color="orange">#{{ index + 1 }}</a-tag>
                      <span v-if="currentQuoteType === 'reminder' && currentQuoteIndex === index" class="playing-tag">
                        播放中
                      </span>
                    </template>
                  </a-list-item-meta>
                  <template #actions>
                    <a-button 
                      type="text" 
                      size="small"
                      @click="selectQuote('reminder', index)"
                    >
                      选择
                    </a-button>
                    <a-button 
                      type="text" 
                      size="small"
                      status="danger"
                      @click="removeQuote('reminder', index)"
                      v-if="reminderQuotes.length > 1"
                    >
                      删除
                    </a-button>
                  </template>
                </a-list-item>
              </template>
            </a-list>
          </div>
        </a-tab-pane>
      </a-tabs>
    </a-drawer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { Dayjs } from 'dayjs'
import { Message } from '@arco-design/web-vue'

type QuoteType = 'motivation' | 'reminder'

const examDate = ref<Dayjs | null>(null)
const now = ref(new Date())
const timer = ref<number | null>(null)
const quotesPanelVisible = ref(false)
const newQuote = ref('')
const currentQuoteIndex = ref(0)
const currentQuoteType = ref<QuoteType>('motivation')
const activeTab = ref<QuoteType>('motivation')
const autoPlayQuotes = ref(true)
const autoPlayTimer = ref<number | null>(null)

const defaultMotivationalQuotes = [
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

const defaultReminderQuotes = [
  '距离高考越来越近了，请保持良好的作息习惯。',
  '考前复习要注重基础知识的巩固，不要盲目刷题。',
  '保持积极的心态，相信自己的努力一定会有回报。',
  '注意饮食健康，考前不要尝试新的食物。',
  '准备好考试用品：身份证、准考证、文具等。',
  '提前熟悉考场位置，避免考试当天迟到。',
  '答题时注意审题，先易后难，合理分配时间。',
  '保持卷面整洁，字迹工整，给阅卷老师好印象。',
  '考完一科丢一科，不要和同学讨论答案影响心态。',
  '相信自己，你已经准备充分了，加油！'
]

const motivationalStorageKey = 'toolbox_motivational_quotes'
const reminderStorageKey = 'toolbox_reminder_quotes'

function loadQuotes(type: QuoteType): string[] {
  const key = type === 'motivation' ? motivationalStorageKey : reminderStorageKey
  const stored = localStorage.getItem(key)
  if (stored) {
    return JSON.parse(stored)
  }
  return type === 'motivation' 
    ? [...defaultMotivationalQuotes] 
    : [...defaultReminderQuotes]
}

const motivationalQuotes = ref<string[]>(loadQuotes('motivation'))
const reminderQuotes = ref<string[]>(loadQuotes('reminder'))

function saveQuotes(type: QuoteType) {
  const key = type === 'motivation' ? motivationalStorageKey : reminderStorageKey
  const quotes = type === 'motivation' ? motivationalQuotes.value : reminderQuotes.value
  localStorage.setItem(key, JSON.stringify(quotes))
}

const currentQuotes = computed(() => {
  return currentQuoteType.value === 'motivation' 
    ? motivationalQuotes.value 
    : reminderQuotes.value
})

const currentQuote = computed(() => {
  if (currentQuotes.value.length === 0) {
    return '加油！'
  }
  return currentQuotes.value[currentQuoteIndex.value % currentQuotes.value.length]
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
  activeTab.value = currentQuoteType.value
  quotesPanelVisible.value = !quotesPanelVisible.value
}

function setQuoteType(type: QuoteType) {
  if (currentQuoteType.value !== type) {
    currentQuoteType.value = type
    currentQuoteIndex.value = 0
  }
}

function addQuote(type: QuoteType) {
  const quote = newQuote.value.trim()
  const quotes = type === 'motivation' ? motivationalQuotes : reminderQuotes
  
  if (quote && !quotes.value.includes(quote)) {
    quotes.value.push(quote)
    saveQuotes(type)
    newQuote.value = ''
    Message.success('添加成功')
  }
}

function removeQuote(type: QuoteType, index: number) {
  const quotes = type === 'motivation' ? motivationalQuotes : reminderQuotes
  
  if (quotes.value.length > 1) {
    quotes.value.splice(index, 1)
    saveQuotes(type)
    if (currentQuoteType.value === type && currentQuoteIndex.value >= quotes.value.length) {
      currentQuoteIndex.value = quotes.value.length - 1
    }
    Message.success('删除成功')
  }
}

function selectQuote(type: QuoteType, index: number) {
  currentQuoteType.value = type
  currentQuoteIndex.value = index
}

function previousQuote() {
  if (currentQuoteIndex.value > 0) {
    currentQuoteIndex.value--
  } else {
    currentQuoteIndex.value = currentQuotes.value.length - 1
  }
}

function nextQuote() {
  if (currentQuoteIndex.value < currentQuotes.value.length - 1) {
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

.countdown-card {
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.card-title {
  display: flex;
  align-items: center;
  gap: 12px;
}

.title-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  padding: 10px;
  box-sizing: border-box;
}

.title-icon svg {
  width: 100%;
  height: 100%;
}

.title-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.title-subtitle {
  font-size: 13px;
  color: #4facfe;
  font-weight: 500;
}

.time-display-card {
  background: linear-gradient(135deg, rgba(79, 172, 254, 0.05) 0%, rgba(0, 242, 254, 0.05) 100%);
  border-radius: 12px;
}

.time-space {
  width: 100%;
  justify-content: center;
  flex-wrap: wrap;
}

.time-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: white;
  padding: 16px 24px;
  border-radius: 12px;
  min-width: 70px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.time-block.days-block {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border: none;
  min-width: 100px;
  padding: 24px 32px;
  box-shadow: 0 4px 15px rgba(79, 172, 254, 0.3);
}

.time-block.days-block .time-value {
  color: white;
  font-size: 56px;
}

.time-block.days-block .time-label {
  color: rgba(255, 255, 255, 0.9);
}

.time-value {
  font-size: 36px;
  font-weight: 700;
  color: #1e293b;
  line-height: 1;
}

.time-label {
  font-size: 13px;
  color: #64748b;
  margin-top: 6px;
  font-weight: 500;
}

.time-separator {
  font-size: 32px;
  font-weight: 700;
  color: #cbd5e1;
}

.quote-type-card {
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 12px;
}

.quote-type-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.quote-type-card.active-type {
  background: linear-gradient(135deg, rgba(79, 172, 254, 0.1) 0%, rgba(0, 242, 254, 0.1) 100%);
  border: 1px solid rgba(79, 172, 254, 0.3);
}

.quote-type-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  box-sizing: border-box;
  float: left;
  margin-right: 12px;
}

.motivation-icon {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
}

.reminder-icon {
  background: linear-gradient(135deg, #f97316 0%, #fb923c 100%);
  color: white;
}

.quote-type-icon svg {
  width: 100%;
  height: 100%;
}

.quote-type-info {
  overflow: hidden;
}

.quote-type-title {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 2px;
}

.quote-type-count {
  font-size: 12px;
  color: #64748b;
}

.quote-card {
  border-radius: 12px;
}

.current-quote {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 16px;
  padding: 24px;
  background: linear-gradient(135deg, rgba(79, 172, 254, 0.03) 0%, rgba(0, 242, 254, 0.03) 100%);
  border-radius: 12px;
  margin-bottom: 20px;
  min-height: 80px;
}

.quote-icon {
  width: 28px;
  height: 28px;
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
  width: 100%;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
}

.auto-play-label {
  font-size: 13px;
  color: #64748b;
}

.add-quote-section {
  margin-bottom: 16px;
}

.quotes-list-section h4 {
  margin: 0 0 12px 0;
  font-size: 14px;
  font-weight: 600;
  color: #334155;
}

.quote-list-item {
  transition: all 0.2s;
  border-radius: 8px;
}

.quote-list-item:hover {
  background: #f8fafc;
}

.quote-list-item.is-active {
  background: rgba(79, 172, 254, 0.05);
  border-left: 3px solid #4facfe;
}

.playing-tag {
  font-size: 11px;
  color: #4facfe;
  background: rgba(79, 172, 254, 0.1);
  padding: 2px 8px;
  border-radius: 10px;
  margin-left: 8px;
}

@media (max-width: 768px) {
  .time-space {
    gap: 8px;
  }
  
  .time-block {
    padding: 12px 16px;
    min-width: 55px;
  }
  
  .time-block.days-block {
    min-width: 80px;
    padding: 18px 24px;
  }
  
  .time-value {
    font-size: 28px;
  }
  
  .time-block.days-block .time-value {
    font-size: 42px;
  }
  
  .time-label {
    font-size: 11px;
  }
  
  .time-separator {
    font-size: 20px;
  }
  
  .current-quote {
    padding: 16px 12px;
  }
  
  .quote-text {
    font-size: 15px;
  }
  
  .quote-icon {
    width: 20px;
    height: 20px;
  }
}
</style>
