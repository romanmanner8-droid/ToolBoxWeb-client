<template>
  <div class="online-clock-container">
    <div class="clock-header">
      <div class="header-info">
        <div class="title-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
            <path d="M12 6V12L16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="header-text">
          <h2>在线时钟</h2>
          <p class="header-desc">精准计时，简洁优雅</p>
        </div>
      </div>
      <div class="header-actions">
        <div class="theme-switcher">
          <span class="theme-label">主题：</span>
          <a-radio-group v-model="currentTheme" type="button" size="small">
            <a-radio value="classic">经典</a-radio>
            <a-radio value="dark">深色</a-radio>
            <a-radio value="gradient">渐变</a-radio>
          </a-radio-group>
        </div>
      </div>
    </div>

    <div class="clock-layout" :class="`theme-${currentTheme}`">
      <div class="analog-clock-section">
        <div class="analog-clock-wrapper">
          <div class="analog-clock">
            <div class="clock-face">
              <div v-for="num in 12" :key="num" class="hour-number" :style="getHourNumberStyle(num)">
                <span>{{ num }}</span>
              </div>
              
              <div v-for="i in 60" :key="i" class="tick-mark" :style="getTickMarkStyle(i)">
                <div :class="['tick', { 'hour-tick': i % 5 === 0 }]"></div>
              </div>
            </div>
            
            <div class="clock-hands">
              <div class="hour-hand" :style="getHandStyle(hourAngle)"></div>
              <div class="minute-hand" :style="getHandStyle(minuteAngle)"></div>
              <div class="second-hand" :style="getHandStyle(secondAngle)"></div>
              <div class="center-dot"></div>
            </div>
          </div>
        </div>
        <div class="analog-label">模拟时钟 - {{ selectedTimezone.name }}</div>
      </div>

      <div class="digital-clock-section">
        <div class="digital-clock-wrapper">
          <div class="digital-time">
            <div class="time-block">
              <div class="time-value">{{ displayHours }}</div>
              <div class="time-label">时</div>
            </div>
            <span class="time-separator" :class="{ 'blink': showSeparator }">:</span>
            <div class="time-block">
              <div class="time-value">{{ displayMinutes }}</div>
              <div class="time-label">分</div>
            </div>
            <template v-if="showSeconds">
              <span class="time-separator" :class="{ 'blink': showSeparator }">:</span>
              <div class="time-block">
                <div class="time-value">{{ displaySeconds }}</div>
                <div class="time-label">秒</div>
              </div>
            </template>
          </div>
          <div class="digital-ampm" v-if="!use24Hour">{{ ampm }}</div>
        </div>
        
        <div class="digital-label">数字时钟 - {{ selectedTimezone.name }}</div>
      </div>
    </div>

    <div class="date-info-section">
      <div class="date-card">
        <div class="date-icon" @click="showDatePicker = !showDatePicker">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/>
            <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="date-content" @click="showDatePicker = !showDatePicker">
          <div class="date-full">{{ fullDate }}</div>
          <div class="date-weekday">{{ weekday }}</div>
        </div>
        <div class="date-picker-container" v-if="showDatePicker" @click.stop>
          <a-date-picker
            v-model="selectedDate"
            @change="onDateChange"
            :placeholder="'选择日期'"
            style="width: 100%"
          />
        </div>
      </div>
      
      <div class="settings-card">
        <h4>时钟设置</h4>
        <div class="setting-row">
          <span class="setting-text">24小时制</span>
          <a-switch v-model="use24Hour" />
        </div>
        <div class="setting-row">
          <span class="setting-text">显示秒数</span>
          <a-switch v-model="showSeconds" />
        </div>
        <div class="setting-row">
          <span class="setting-text">秒钟闪烁</span>
          <a-switch v-model="enableBlink" />
        </div>
      </div>
    </div>

    <div class="countdown-section" v-if="countdownList.length > 0">
      <h3 class="section-title">倒计时提醒</h3>
      <div class="countdown-list">
        <div class="countdown-item" v-for="item in countdownList" :key="item.name">
          <div class="countdown-info">
            <div class="countdown-name">{{ item.name }}</div>
            <div class="countdown-date">{{ formatDate(item.date) }}</div>
          </div>
          <div class="countdown-days">
            <span class="days-number">{{ getDaysLeft(item.date) }}</span>
            <span class="days-text">天</span>
          </div>
        </div>
      </div>
      <div class="add-countdown">
        <a-button type="text" @click="showAddCountdown = true">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          添加倒计时
        </a-button>
      </div>
    </div>

    <div class="timezone-section">
      <div class="section-header">
        <h3 class="section-title">世界时钟</h3>
        <a-button type="text" size="small" @click="showTimezoneSelector = true">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          管理时区
        </a-button>
      </div>
      <div class="timezone-list">
        <div 
          class="timezone-item" 
          v-for="tz in activeTimezones" 
          :key="tz.name"
          :class="{ 'active': selectedTimezone.name === tz.name }"
          @click="selectTimezone(tz)"
        >
          <div class="timezone-info">
            <div class="timezone-name">{{ tz.name }}</div>
            <div class="timezone-city">{{ tz.city }}</div>
          </div>
          <div class="timezone-time">
            <span class="timezone-time-value">{{ getTimezoneTime(tz.offset) }}</span>
            <span class="timezone-date">{{ getTimezoneDate(tz.offset) }}</span>
          </div>
        </div>
      </div>
    </div>

    <a-modal
      v-model:visible="showTimezoneSelector"
      title="选择时区"
      :footer="null"
      width="500px"
    >
      <div class="timezone-selector">
        <div class="timezone-search">
          <a-input
            v-model="timezoneSearch"
            placeholder="搜索时区..."
            :prefix-icon="searchIcon"
          />
        </div>
        <div class="timezone-options">
          <a-checkbox-group v-model="selectedTimezones" :style="{ width: '100%' }">
            <div class="timezone-option" v-for="tz in filteredTimezones" :key="tz.name">
              <a-checkbox :value="tz.name">
                <span class="checkbox-label">
                  <span class="checkbox-name">{{ tz.name }}</span>
                  <span class="checkbox-city">{{ tz.city }} (UTC{{ tz.offset >= 0 ? '+' : '' }}{{ tz.offset }})</span>
                </span>
              </a-checkbox>
            </div>
          </a-checkbox-group>
        </div>
        <div class="modal-actions">
          <a-button @click="showTimezoneSelector = false">取消</a-button>
          <a-button type="primary" @click="saveTimezones">保存</a-button>
        </div>
      </div>
    </a-modal>

    <a-modal
      v-model:visible="showAddCountdown"
      title="添加倒计时"
      :footer="null"
      width="400px"
    >
      <div class="add-countdown-form">
        <a-form layout="vertical">
          <a-form-item field="name" label="倒计时名称">
            <a-input v-model="newCountdown.name" placeholder="例如：发薪日、节假日" />
          </a-form-item>
          <a-form-item field="date" label="目标日期">
            <a-date-picker 
              v-model="newCountdown.date" 
              :style="{ width: '100%' }"
              placeholder="选择日期"
            />
          </a-form-item>
          <a-form-item>
            <div class="preset-countdowns">
              <span class="preset-label">快速添加：</span>
              <a-tag 
                v-for="preset in countdownPresets" 
                :key="preset.name"
                class="preset-tag"
                @click="applyCountdownPreset(preset)"
              >
                {{ preset.name }}
              </a-tag>
            </div>
          </a-form-item>
        </a-form>
        <div class="modal-actions">
          <a-button @click="showAddCountdown = false">取消</a-button>
          <a-button type="primary" @click="addCountdown" :disabled="!newCountdown.name || !newCountdown.date">
            添加
          </a-button>
        </div>
      </div>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, h } from 'vue'
import { Message } from '@arco-design/web-vue'

const searchIcon = () => h('svg', {
  viewBox: '0 0 24 24',
  fill: 'none',
  width: '16',
  height: '16'
}, [
  h('circle', { cx: '11', cy: '11', r: '7', stroke: 'currentColor', 'stroke-width': '2' }),
  h('path', { d: 'M21 21L16.65 16.65', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
])

const now = ref(new Date())
const currentTheme = ref('classic')
const use24Hour = ref(true)
const showSeconds = ref(true)
const enableBlink = ref(true)
const showSeparator = ref(true)
const showDatePicker = ref(false)
const selectedDate = ref<Date | undefined>(undefined)

const showTimezoneSelector = ref(false)
const timezoneSearch = ref('')
const selectedTimezones = ref<string[]>(['北京', '东京', '伦敦', '纽约'])

const showAddCountdown = ref(false)
const newCountdown = ref({
  name: '',
  date: undefined as Date | undefined
})

const allTimezones = [
  { name: 'UTC', city: '协调世界时', offset: 0 },
  { name: '北京', city: '中国', offset: 8 },
  { name: '上海', city: '中国', offset: 8 },
  { name: '东京', city: '日本', offset: 9 },
  { name: '首尔', city: '韩国', offset: 9 },
  { name: '新加坡', city: '新加坡', offset: 8 },
  { name: '香港', city: '中国', offset: 8 },
  { name: '伦敦', city: '英国', offset: 0 },
  { name: '巴黎', city: '法国', offset: 1 },
  { name: '柏林', city: '德国', offset: 1 },
  { name: '莫斯科', city: '俄罗斯', offset: 3 },
  { name: '迪拜', city: '阿联酋', offset: 4 },
  { name: '纽约', city: '美国', offset: -5 },
  { name: '洛杉矶', city: '美国', offset: -8 },
  { name: '芝加哥', city: '美国', offset: -6 },
  { name: '悉尼', city: '澳大利亚', offset: 11 },
  { name: '墨尔本', city: '澳大利亚', offset: 11 }
]

const selectedTimezoneName = ref('北京')

const selectedTimezone = computed(() => {
  return allTimezones.find(tz => tz.name === selectedTimezoneName.value) || allTimezones[1]
})

const activeTimezones = computed(() => {
  return allTimezones.filter(tz => selectedTimezones.value.includes(tz.name))
})

const filteredTimezones = computed(() => {
  if (!timezoneSearch.value) return allTimezones
  const search = timezoneSearch.value.toLowerCase()
  return allTimezones.filter(tz => 
    tz.name.toLowerCase().includes(search) || 
    tz.city.toLowerCase().includes(search)
  )
})

const countdownPresets = [
  { name: '元旦', getDate: () => new Date(new Date().getFullYear() + 1, 0, 1) },
  { name: '春节', getDate: () => {
    const year = new Date().getFullYear()
    return new Date(year, 1, 10)
  }},
  { name: '清明节', getDate: () => {
    const year = new Date().getFullYear()
    return new Date(year, 3, 5)
  }},
  { name: '劳动节', getDate: () => new Date(new Date().getFullYear(), 4, 1) },
  { name: '端午节', getDate: () => {
    const year = new Date().getFullYear()
    return new Date(year, 5, 10)
  }},
  { name: '中秋节', getDate: () => {
    const year = new Date().getFullYear()
    return new Date(year, 8, 15)
  }},
  { name: '国庆节', getDate: () => new Date(new Date().getFullYear(), 9, 1) },
  { name: '发薪日', getDate: () => {
    const today = new Date()
    let payday = new Date(today.getFullYear(), today.getMonth(), 15)
    if (payday < today) {
      payday = new Date(today.getFullYear(), today.getMonth() + 1, 15)
    }
    return payday
  }}
]

const countdownList = ref<Array<{ name: string; date: Date }>>([])

function getTimezoneDateByOffset(offset: number): Date {
  const localOffset = -now.value.getTimezoneOffset() / 60
  const diff = offset - localOffset
  return new Date(now.value.getTime() + diff * 60 * 60 * 1000)
}

const timezoneDate = computed(() => getTimezoneDateByOffset(selectedTimezone.value.offset))

const hours = computed(() => timezoneDate.value.getHours())
const minutes = computed(() => timezoneDate.value.getMinutes())
const seconds = computed(() => timezoneDate.value.getSeconds())

const displayHours = computed(() => {
  if (use24Hour.value) {
    return hours.value.toString().padStart(2, '0')
  }
  const h = hours.value % 12
  return (h === 0 ? 12 : h).toString().padStart(2, '0')
})

const displayMinutes = computed(() => minutes.value.toString().padStart(2, '0'))
const displaySeconds = computed(() => seconds.value.toString().padStart(2, '0'))

const ampm = computed(() => hours.value >= 12 ? 'PM' : 'AM')

const hourAngle = computed(() => {
  return (hours.value % 12) * 30 + minutes.value * 0.5 + seconds.value * 0.5 / 60
})

const minuteAngle = computed(() => {
  return minutes.value * 6 + seconds.value * 0.1
})

const secondAngle = computed(() => {
  return seconds.value * 6
})

const weekday = computed(() => {
  const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  return weekdays[timezoneDate.value.getDay()]
})

const fullDate = computed(() => {
  const year = timezoneDate.value.getFullYear()
  const month = (timezoneDate.value.getMonth() + 1).toString().padStart(2, '0')
  const day = timezoneDate.value.getDate().toString().padStart(2, '0')
  return `${year}年${month}月${day}日`
})

let timer: number | null = null
let blinkTimer: number | null = null

function getHourNumberStyle(num: number) {
  const angle = (num * 30 - 90) * (Math.PI / 180)
  const radius = 110
  const x = 50 + radius * Math.cos(angle) / 2
  const y = 50 + radius * Math.sin(angle) / 2
  return {
    left: `${x}%`,
    top: `${y}%`,
    transform: 'translate(-50%, -50%)'
  }
}

function getTickMarkStyle(index: number) {
  const angle = index * 6
  return {
    transform: `rotate(${angle}deg)`,
    transformOrigin: 'center center'
  }
}

function getHandStyle(angle: number) {
  return {
    transform: `rotate(${angle}deg)`,
    transformOrigin: 'center bottom'
  }
}

function getTimezoneTime(offset: number): string {
  const timezoneDate = getTimezoneDateByOffset(offset)
  const h = timezoneDate.getHours().toString().padStart(2, '0')
  const m = timezoneDate.getMinutes().toString().padStart(2, '0')
  return `${h}:${m}`
}

function getTimezoneDate(offset: number): string {
  const timezoneDate = getTimezoneDateByOffset(offset)
  const month = timezoneDate.getMonth() + 1
  const day = timezoneDate.getDate()
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  const wd = weekdays[timezoneDate.getDay()]
  return `${month}/${day} ${wd}`
}

function selectTimezone(tz: { name: string; city: string; offset: number }) {
  selectedTimezoneName.value = tz.name
  Message.info(`已切换到 ${tz.name} 时间`)
}

function saveTimezones() {
  if (selectedTimezones.value.length === 0) {
    Message.warning('至少选择一个时区')
    return
  }
  if (!selectedTimezones.value.includes(selectedTimezoneName.value)) {
    const firstTz = allTimezones.find(tz => selectedTimezones.value.includes(tz.name))
    if (firstTz) {
      selectedTimezoneName.value = firstTz.name
    }
  }
  showTimezoneSelector.value = false
  Message.success('时区已更新')
}

function formatDate(date: Date): string {
  const year = date.getFullYear()
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  return `${year}-${month}-${day}`
}

function getDaysLeft(targetDate: Date): number {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const target = new Date(targetDate)
  target.setHours(0, 0, 0, 0)
  const diff = target.getTime() - today.getTime()
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24))
  return days >= 0 ? days : 0
}

function applyCountdownPreset(preset: { name: string; getDate: () => Date }) {
  newCountdown.value.name = preset.name
  newCountdown.value.date = preset.getDate()
}

function addCountdown() {
  if (!newCountdown.value.name || !newCountdown.value.date) {
    Message.warning('请填写倒计时名称和日期')
    return
  }
  
  if (countdownList.value.some(item => item.name === newCountdown.value.name)) {
    Message.warning('该倒计时名称已存在')
    return
  }
  
  countdownList.value.push({
    name: newCountdown.value.name,
    date: new Date(newCountdown.value.date)
  })
  
  countdownList.value.sort((a, b) => a.date.getTime() - b.date.getTime())
  
  newCountdown.value = { name: '', date: undefined }
  showAddCountdown.value = false
  Message.success('倒计时已添加')
}

function onDateChange(date: Date | undefined) {
  if (date) {
    selectedDate.value = date
    showDatePicker.value = false
    Message.info(`已选择日期: ${formatDate(date)}`)
  }
}

function updateTime() {
  now.value = new Date()
}

function toggleSeparator() {
  if (enableBlink.value) {
    showSeparator.value = !showSeparator.value
  }
}

onMounted(() => {
  timer = window.setInterval(updateTime, 1000)
  blinkTimer = window.setInterval(toggleSeparator, 1000)
  
  const today = new Date()
  const year = today.getFullYear()
  countdownList.value = [
    { name: '元旦', date: new Date(year + 1, 0, 1) },
    { name: '春节', date: new Date(year + 1, 1, 10) },
    { name: '劳动节', date: new Date(year, 4, 1) },
    { name: '国庆节', date: new Date(year, 9, 1) }
  ]
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
  if (blinkTimer) {
    clearInterval(blinkTimer)
  }
})
</script>

<style scoped>
.online-clock-container {
  padding: 0;
}

.clock-header {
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

.header-actions {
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

.theme-switcher {
  display: flex;
  align-items: center;
  gap: 12px;
}

.theme-label {
  font-size: 14px;
  color: #64748b;
}

.clock-layout {
  display: flex;
  gap: 32px;
  margin-bottom: 32px;
}

.analog-clock-section,
.digital-clock-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.analog-label,
.digital-label {
  margin-top: 16px;
  font-size: 14px;
  color: #64748b;
  font-weight: 500;
}

.analog-clock-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
}

.analog-clock {
  width: 300px;
  height: 300px;
  border-radius: 50%;
  position: relative;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1), inset 0 2px 8px rgba(255, 255, 255, 0.5);
}

.clock-face {
  width: 100%;
  height: 100%;
  position: relative;
}

.hour-number {
  position: absolute;
  font-size: 18px;
  font-weight: 600;
  color: #1e293b;
  z-index: 10;
  pointer-events: none;
}

.tick-mark {
  position: absolute;
  width: 2px;
  height: 100%;
  left: 50%;
  top: 0;
  transform: translateX(-50%);
}

.tick {
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 2px;
  height: 6px;
  background: #cbd5e1;
  border-radius: 1px;
}

.tick.hour-tick {
  width: 4px;
  height: 12px;
  background: #4facfe;
  border-radius: 2px;
}

.clock-hands {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
}

.hour-hand,
.minute-hand,
.second-hand {
  position: absolute;
  bottom: 50%;
  left: 50%;
  transform-origin: center bottom;
}

.hour-hand {
  width: 6px;
  height: 70px;
  background: linear-gradient(to top, #1e293b, #475569);
  margin-left: -3px;
  border-radius: 3px 3px 0 0;
  z-index: 3;
}

.minute-hand {
  width: 4px;
  height: 100px;
  background: linear-gradient(to top, #334155, #64748b);
  margin-left: -2px;
  border-radius: 2px 2px 0 0;
  z-index: 4;
}

.second-hand {
  width: 2px;
  height: 120px;
  background: #ef4444;
  margin-left: -1px;
  border-radius: 1px 1px 0 0;
  z-index: 5;
}

.second-hand::after {
  content: '';
  position: absolute;
  bottom: -30px;
  left: 50%;
  transform: translateX(-50%);
  width: 2px;
  height: 30px;
  background: #ef4444;
}

.center-dot {
  position: absolute;
  width: 16px;
  height: 16px;
  background: linear-gradient(135deg, #ef4444, #f97316);
  border-radius: 50%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 6;
  box-shadow: 0 2px 8px rgba(239, 68, 68, 0.4);
}

.digital-clock-wrapper {
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  border-radius: 24px;
  padding: 40px 32px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  text-align: center;
  position: relative;
  overflow: hidden;
}

.digital-clock-wrapper::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(79, 172, 254, 0.1) 0%, transparent 70%);
  animation: pulse 3s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.5;
  }
  50% {
    opacity: 1;
  }
}

.digital-time {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  position: relative;
  z-index: 1;
}

.time-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.time-value {
  font-family: 'Segoe UI', 'Roboto Mono', monospace;
  font-size: 64px;
  font-weight: 700;
  color: #f8fafc;
  text-shadow: 0 0 20px rgba(79, 172, 254, 0.5);
  line-height: 1;
  min-width: 80px;
}

.time-label {
  font-size: 12px;
  color: #94a3b8;
  font-weight: 500;
}

.time-separator {
  font-family: 'Segoe UI', 'Roboto Mono', monospace;
  font-size: 56px;
  font-weight: 700;
  color: #4facfe;
  text-shadow: 0 0 20px rgba(79, 172, 254, 0.5);
  line-height: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 20px;
}

.time-separator.blink {
  animation: blinkEffect 0.5s ease-in-out infinite;
}

@keyframes blinkEffect {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
}

.digital-ampm {
  position: absolute;
  right: 16px;
  top: 16px;
  font-size: 18px;
  font-weight: 600;
  color: #4facfe;
  z-index: 1;
}

.date-info-section {
  display: flex;
  gap: 24px;
  margin-bottom: 32px;
}

.date-card {
  flex: 1;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-radius: 16px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 20px;
  position: relative;
  cursor: pointer;
  transition: all 0.2s;
}

.date-card:hover {
  background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
}

.date-icon {
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  padding: 14px;
  box-sizing: border-box;
}

.date-icon svg {
  width: 100%;
  height: 100%;
}

.date-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.date-full {
  font-size: 18px;
  font-weight: 600;
  color: #1e293b;
}

.date-weekday {
  font-size: 14px;
  color: #4facfe;
  font-weight: 500;
}

.date-picker-container {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-top: 8px;
  z-index: 100;
  background: white;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.settings-card {
  width: 240px;
  flex-shrink: 0;
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.settings-card h4 {
  margin: 0 0 16px 0;
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
  padding-bottom: 12px;
  border-bottom: 1px solid #f1f5f9;
}

.setting-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
}

.setting-text {
  font-size: 14px;
  color: #334155;
}

.countdown-section {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  margin-bottom: 24px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.section-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
}

.countdown-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 12px;
  margin-bottom: 16px;
}

.countdown-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: linear-gradient(135deg, rgba(79, 172, 254, 0.05) 0%, rgba(0, 242, 254, 0.05) 100%);
  border-radius: 12px;
  border: 1px solid rgba(79, 172, 254, 0.2);
}

.countdown-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.countdown-name {
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
}

.countdown-date {
  font-size: 12px;
  color: #64748b;
}

.countdown-days {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.days-number {
  font-size: 28px;
  font-weight: 700;
  color: #4facfe;
  line-height: 1;
}

.days-text {
  font-size: 12px;
  color: #94a3b8;
}

.add-countdown {
  text-align: center;
}

.add-countdown button {
  color: #4facfe;
  font-weight: 500;
}

.timezone-section {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.timezone-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 12px;
}

.timezone-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: #f8fafc;
  border-radius: 12px;
  transition: all 0.2s ease;
  cursor: pointer;
  border: 2px solid transparent;
}

.timezone-item:hover {
  background: #f0f9ff;
  transform: translateX(4px);
}

.timezone-item.active {
  background: linear-gradient(135deg, rgba(79, 172, 254, 0.1) 0%, rgba(0, 242, 254, 0.1) 100%);
  border-color: #4facfe;
}

.timezone-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.timezone-name {
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
}

.timezone-city {
  font-size: 12px;
  color: #64748b;
}

.timezone-time {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}

.timezone-time-value {
  font-family: 'Segoe UI', 'Roboto Mono', monospace;
  font-size: 24px;
  font-weight: 600;
  color: #4facfe;
}

.timezone-date {
  font-size: 12px;
  color: #94a3b8;
}

.timezone-selector {
  max-height: 400px;
  overflow-y: auto;
}

.timezone-search {
  margin-bottom: 16px;
}

.timezone-options {
  max-height: 280px;
  overflow-y: auto;
}

.timezone-option {
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 4px;
  transition: background 0.2s;
}

.timezone-option:hover {
  background: #f8fafc;
}

.checkbox-label {
  display: flex;
  flex-direction: column;
}

.checkbox-name {
  font-weight: 500;
  color: #1e293b;
}

.checkbox-city {
  font-size: 12px;
  color: #64748b;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #f1f5f9;
}

.add-countdown-form {
  padding: 8px 0;
}

.preset-countdowns {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.preset-label {
  font-size: 13px;
  color: #64748b;
}

.preset-tag {
  cursor: pointer;
  transition: all 0.2s;
}

.preset-tag:hover {
  border-color: #4facfe;
  color: #4facfe;
}

.theme-classic .analog-clock {
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
}

.theme-classic .hour-number {
  color: #1e293b;
}

.theme-classic .digital-clock-wrapper {
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
}

.theme-classic .digital-clock-wrapper .time-value {
  color: #1e293b;
}

.theme-classic .digital-clock-wrapper .time-separator {
  color: #4facfe;
}

.theme-dark .analog-clock {
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
}

.theme-dark .hour-number {
  color: #f8fafc;
}

.theme-dark .tick {
  background: #475569;
}

.theme-dark .tick.hour-tick {
  background: #4facfe;
}

.theme-dark .hour-hand {
  background: linear-gradient(to top, #f8fafc, #cbd5e1);
}

.theme-dark .minute-hand {
  background: linear-gradient(to top, #e2e8f0, #94a3b8);
}

.theme-dark .digital-clock-wrapper {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
}

.theme-dark .digital-clock-wrapper .time-value {
  color: #f8fafc;
}

.theme-gradient .analog-clock {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.theme-gradient .hour-number {
  color: #ffffff;
}

.theme-gradient .tick {
  background: rgba(255, 255, 255, 0.4);
}

.theme-gradient .tick.hour-tick {
  background: rgba(255, 255, 255, 0.8);
}

.theme-gradient .hour-hand {
  background: linear-gradient(to top, #ffffff, #e0e7ff);
}

.theme-gradient .minute-hand {
  background: linear-gradient(to top, #f0f4ff, #c7d2fe);
}

.theme-gradient .digital-clock-wrapper {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.theme-gradient .digital-clock-wrapper .time-value {
  color: #ffffff;
}

.theme-gradient .digital-clock-wrapper .time-separator {
  color: #e0e7ff;
}

.theme-gradient .digital-clock-wrapper .time-label {
  color: rgba(255, 255, 255, 0.7);
}

.theme-gradient .digital-clock-wrapper .digital-ampm {
  color: #e0e7ff;
}

@media (max-width: 900px) {
  .clock-layout {
    flex-direction: column;
  }

  .analog-clock {
    width: 250px;
    height: 250px;
  }

  .hour-hand {
    height: 55px;
  }

  .minute-hand {
    height: 80px;
  }

  .second-hand {
    height: 95px;
  }

  .time-value {
    font-size: 48px;
    min-width: 60px;
  }

  .time-separator {
    font-size: 40px;
  }

  .date-info-section {
    flex-direction: column;
  }

  .settings-card {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .clock-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .analog-clock {
    width: 200px;
    height: 200px;
  }

  .hour-number {
    font-size: 14px;
  }

  .hour-hand {
    height: 40px;
    width: 5px;
  }

  .minute-hand {
    height: 60px;
    width: 3px;
  }

  .second-hand {
    height: 75px;
  }

  .time-value {
    font-size: 36px;
    min-width: 45px;
  }

  .time-separator {
    font-size: 32px;
  }

  .digital-clock-wrapper {
    padding: 24px 20px;
  }

  .timezone-list {
    grid-template-columns: 1fr;
  }

  .countdown-list {
    grid-template-columns: 1fr;
  }
}
</style>
