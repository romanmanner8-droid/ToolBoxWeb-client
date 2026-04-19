<template>
  <div class="countdown-container">
    <div class="countdown-header">
      <h2>高考倒计时</h2>
      <a-date-picker
        v-model="examDate"
        placeholder="选择高考日期"
        :style="{ width: '200px' }"
        @change="handleDateChange"
      />
    </div>
    
    <div class="countdown-display">
      <div class="time-block">
        <div class="time-value">{{ days }}</div>
        <div class="time-label">天</div>
      </div>
      <div class="time-separator">:</div>
      <div class="time-block">
        <div class="time-value">{{ hours }}</div>
        <div class="time-label">时</div>
      </div>
      <div class="time-separator">:</div>
      <div class="time-block">
        <div class="time-value">{{ minutes }}</div>
        <div class="time-label">分</div>
      </div>
      <div class="time-separator">:</div>
      <div class="time-block">
        <div class="time-value">{{ seconds }}</div>
        <div class="time-label">秒</div>
      </div>
    </div>
    
    <div class="countdown-info">
      <p>距离 {{ examDateString }} 年高考还有</p>
    </div>
    
    <div class="motivational-quotes" v-if="quotes.length > 0">
      <p class="quote-text">"{{ currentQuote }}"</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { Dayjs } from 'dayjs'

const examDate = ref<Dayjs | null>(null)
const now = ref(new Date())
const timer = ref<number | null>(null)

const examDateString = computed(() => {
  if (examDate.value) {
    return examDate.value.year().toString()
  }
  const nowYear = new Date().getFullYear()
  const examMonth = 5 // 6月是5 (0-based)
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
  const examMonth = 5 // 6月是5 (0-based)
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

const days = computed(() => timeLeft.value.days.toString().padStart(2, '0'))
const hours = computed(() => timeLeft.value.hours.toString().padStart(2, '0'))
const minutes = computed(() => timeLeft.value.minutes.toString().padStart(2, '0'))
const seconds = computed(() => timeLeft.value.seconds.toString().padStart(2, '0'))

const quotes = [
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

const currentQuote = ref(quotes[Math.floor(Math.random() * quotes.length)])

function updateTime() {
  now.value = new Date()
}

function handleDateChange() {
  now.value = new Date()
  currentQuote.value = quotes[Math.floor(Math.random() * quotes.length)]
}

onMounted(() => {
  timer.value = window.setInterval(updateTime, 1000)
})

onUnmounted(() => {
  if (timer.value) {
    clearInterval(timer.value)
  }
})
</script>

<style scoped>
.countdown-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
}

.countdown-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 800px;
  margin-bottom: 40px;
}

.countdown-header h2 {
  margin: 0;
  font-size: 28px;
  color: #333;
}

.countdown-display {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-bottom: 30px;
}

.time-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px 30px;
  border-radius: 12px;
  min-width: 100px;
}

.time-value {
  font-size: 48px;
  font-weight: bold;
  color: white;
}

.time-label {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 8px;
}

.time-separator {
  font-size: 48px;
  font-weight: bold;
  color: #667eea;
  margin: 0 10px;
}

.countdown-info {
  margin-bottom: 30px;
}

.countdown-info p {
  font-size: 18px;
  color: #666;
  text-align: center;
}

.motivational-quotes {
  background: #f5f7fa;
  padding: 20px 30px;
  border-radius: 8px;
  border-left: 4px solid #667eea;
  max-width: 600px;
}

.quote-text {
  font-size: 18px;
  color: #333;
  font-style: italic;
  margin: 0;
}

@media (max-width: 768px) {
  .countdown-display {
    flex-wrap: wrap;
    gap: 10px;
  }
  
  .time-block {
    padding: 15px 20px;
    min-width: 70px;
  }
  
  .time-value {
    font-size: 32px;
  }
  
  .time-label {
    font-size: 14px;
  }
  
  .time-separator {
    font-size: 32px;
  }
}
</style>