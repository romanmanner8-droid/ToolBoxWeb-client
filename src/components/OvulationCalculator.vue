<template>
  <div class="ovulation-container">
    <div class="page-header">
      <div class="header-left">
        <div class="title-icon ovulation-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/>
            <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" stroke-width="2"/>
            <path d="M8 2V4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <path d="M16 2V4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="header-text">
          <h2>女性安全期计算</h2>
          <p class="header-desc">科学计算生理周期，健康管理更安心</p>
        </div>
      </div>
      <div class="header-right">
        <a-space>
          <a-button @click="showSubscriptionModal" size="small">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="14" height="14">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M13.73 21a2 2 0 01-3.46 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>订阅提醒</span>
          </a-button>
        </a-space>
      </div>
    </div>

    <a-row :gutter="16">
      <a-col :xs="24" :md="10" :lg="8">
        <a-card :bordered="false" class="form-card">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                <path d="M11 5H6A2 2 0 004 7V18A2 2 0 006 20H18A2 2 0 0020 18V13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M18.4 5.6L21 3L21 8L16 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>基本信息</span>
            </div>
          </template>

          <a-form layout="vertical" :model="formData" style="margin-bottom: 0">
            <a-form-item label="上次月经开始日期" field="lastPeriodStart">
              <a-date-picker
                v-model="formData.lastPeriodStart"
                :style="{ width: '100%' }"
                format="YYYY-MM-DD"
                placeholder="请选择日期"
              />
            </a-form-item>

            <a-form-item label="月经周期天数" field="cycleDays">
              <a-input-number
                v-model="formData.cycleDays"
                :min="21"
                :max="45"
                :style="{ width: '100%' }"
                :prefix="() => '约'"
                :suffix="() => '天'"
              />
            </a-form-item>

            <a-form-item label="经期持续天数" field="periodDays">
              <a-input-number
                v-model="formData.periodDays"
                :min="2"
                :max="10"
                :style="{ width: '100%' }"
                :prefix="() => '约'"
                :suffix="() => '天'"
              />
            </a-form-item>

            <a-form-item label="预测月份数" field="predictMonths">
              <a-slider
                v-model="formData.predictMonths"
                :min="1"
                :max="6"
                :marks="sliderMarks"
              />
            </a-form-item>

            <a-form-item>
              <a-button type="primary" long @click="calculateCycles" size="medium">
                开始计算
              </a-button>
            </a-form-item>
          </a-form>
        </a-card>

        <a-card :bordered="false" class="legend-card" style="margin-top: 16px">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" stroke-width="2"/>
                <path d="M12 16V12M12 8H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>图例说明</span>
            </div>
          </template>

          <div class="legend-list">
            <div class="legend-item">
              <div class="legend-color period-color"></div>
              <div class="legend-info">
                <div class="legend-name">月经期</div>
                <div class="legend-desc">请注意休息，避免剧烈运动</div>
              </div>
            </div>
            <div class="legend-item">
              <div class="legend-color safe-color"></div>
              <div class="legend-info">
                <div class="legend-name">安全期</div>
                <div class="legend-desc">相对安全，但非绝对安全</div>
              </div>
            </div>
            <div class="legend-item">
              <div class="legend-color ovulation-color"></div>
              <div class="legend-info">
                <div class="legend-name">排卵期</div>
                <div class="legend-desc">受孕几率较高时期</div>
              </div>
            </div>
            <div class="legend-item">
              <div class="legend-color fertile-color"></div>
              <div class="legend-info">
                <div class="legend-name">易孕期</div>
                <div class="legend-desc">受孕几率最高时期</div>
              </div>
            </div>
          </div>
        </a-card>
      </a-col>

      <a-col :xs="24" :md="14" :lg="16">
        <a-card :bordered="false" class="result-card" v-if="calculated">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                <path d="M9 12L11 14L15 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" stroke-width="2"/>
              </svg>
              <span>计算结果</span>
              <a-tag color="arcoblue" size="small">{{ currentCycleInfo }}</a-tag>
            </div>
          </template>

          <a-tabs v-model:active-key="activeTab">
            <a-tab-pane v-for="cycle in cycles" :key="cycle.id" :title="cycle.title">
              <div class="calendar-container">
                <div class="calendar-weekdays">
                  <div v-for="day in weekDays" :key="day" class="weekday">
                    {{ day }}
                  </div>
                </div>
                <div class="calendar-days">
                  <div
                    v-for="dateItem in cycle.dates"
                    :key="dateItem.date"
                    class="calendar-day"
                    :class="[
                      dateItem.phase,
                      { today: dateItem.isToday },
                      { 'current-month': dateItem.isCurrentMonth }
                    ]"
                  >
                    <span class="day-number">{{ dateItem.day }}</span>
                    <div v-if="dateItem.phase === 'fertile' || dateItem.phase === 'ovulation'" class="phase-indicator">
                      {{ getPhaseLabel(dateItem.phase) }}
                    </div>
                  </div>
                </div>
              </div>

              <div class="cycle-summary" style="margin-top: 16px">
                <a-alert :message="cycle.summaryAlert" type="info" />
              </div>
            </a-tab-pane>
          </a-tabs>
        </a-card>

        <a-card :bordered="false" class="tips-card" style="margin-top: 16px">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>温馨提示</span>
            </div>
          </template>

          <div class="tips-grid">
            <div class="tip-card-item" v-for="(tip, index) in tips" :key="index">
              <div class="tip-icon" :style="{ background: tip.color }">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" stroke-width="2"/>
                  <path d="M12 16V12M12 8H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <div class="tip-content">
                <div class="tip-title">{{ tip.title }}</div>
                <div class="tip-desc">{{ tip.description }}</div>
              </div>
            </div>
          </div>
        </a-card>

        <a-card :bordered="false" class="science-card" style="margin-top: 16px">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                <path d="M12 6.253V17.747M12 6.253C11.6383 5.87663 11.1388 5.65263 10.6167 5.65263C9.68515 5.65263 8.89563 6.39224 8.70963 7.30124L7.05163 15.3392C6.84854 16.3081 7.51002 17.2576 8.50163 17.4932L12 17.747M12 6.253C12.3617 5.87663 12.8612 5.65263 13.3833 5.65263C14.3148 5.65263 15.1044 6.39224 15.2904 7.30124L16.9484 15.3392C17.1515 16.3081 16.49 17.2576 15.4984 17.4932L12 17.747" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>科普小知识</span>
            </div>
          </template>

          <div class="science-content">
            <a-collapse>
              <a-collapse-panel v-for="(item, index) in scienceItems" :key="index" :header="item.title">
                <div class="science-text">{{ item.content }}</div>
              </a-collapse-panel>
            </a-collapse>
          </div>
        </a-card>
      </a-col>
    </a-row>

    <a-modal
      v-model:visible="subscriptionModalVisible"
      title="订阅提醒设置"
      :footer="false"
      width="500px"
    >
      <div class="modal-content">
        <a-form layout="vertical" :model="subscriptionSettings">
          <a-form-item label="是否启用提醒">
            <a-switch v-model="subscriptionSettings.enabled" />
          </a-form-item>

          <a-form-item label="提醒类型">
            <a-checkbox-group v-model="subscriptionSettings.reminderTypes">
              <a-checkbox value="periodStart">月经开始前提醒</a-checkbox>
              <a-checkbox value="ovulation">排卵期提醒</a-checkbox>
              <a-checkbox value="periodEnd">月经结束提醒</a-checkbox>
            </a-checkbox-group>
          </a-form-item>

          <a-form-item label="提前提醒天数">
            <a-input-number
              v-model="subscriptionSettings.daysBefore"
              :min="1"
              :max="7"
              :style="{ width: '100%' }"
            />
            <span style="font-size: 12px; color: #64748b; margin-top: 4px">在事件发生前几天提醒</span>
          </a-form-item>

          <a-form-item label="自定义提醒消息">
            <a-textarea
              v-model="subscriptionSettings.customMessage"
              :rows="3"
              placeholder="请输入自定义提醒消息..."
              :max-length="200"
              show-word-limit
            />
          </a-form-item>

          <a-form-item label="测试通知权限">
            <a-button @click="requestNotificationPermission">
              测试通知
            </a-button>
            <span style="margin-left: 8px; font-size: 12px; color: #64748b">
              当前状态: {{ notificationStatus }}
            </span>
          </a-form-item>

          <div class="modal-actions" style="margin-top: 20px; justify-content: flex-end; display: flex; gap: 12px">
            <a-button size="medium" @click="subscriptionModalVisible = false">取消</a-button>
            <a-button type="primary" size="medium" @click="saveSubscriptionSettings">保存设置</a-button>
          </div>
        </a-form>
      </div>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { Message, Notification } from '@arco-design/web-vue'

interface FormData {
  lastPeriodStart: Date | null
  cycleDays: number
  periodDays: number
  predictMonths: number
}

interface DateItem {
  date: string
  day: number
  phase: 'period' | 'safe' | 'ovulation' | 'fertile'
  isCurrentMonth: boolean
  isToday: boolean
}

interface CycleData {
  id: string
  title: string
  month: number
  year: number
  dates: DateItem[]
  summaryAlert: string
}

interface SubscriptionSettings {
  enabled: boolean
  reminderTypes: string[]
  daysBefore: number
  customMessage: string
}

const STORAGE_KEY_FORM = 'toolbox_ovulation_form'
const STORAGE_KEY_SUBSCRIPTION = 'toolbox_ovulation_subscription'

const formData = ref<FormData>({
  lastPeriodStart: null,
  cycleDays: 28,
  periodDays: 5,
  predictMonths: 3
})

const weekDays = ['日', '一', '二', '三', '四', '五', '六']

const calculated = ref(false)
const cycles = ref<CycleData[]>([])
const activeTab = ref('0')

const sliderMarks = {
  1: '1个月',
  2: '2个月',
  3: '3个月',
  4: '4个月',
  5: '5个月',
  6: '6个月'
}

const subscriptionSettings = ref<SubscriptionSettings>({
  enabled: false,
  reminderTypes: ['periodStart', 'ovulation'],
  daysBefore: 2,
  customMessage: '亲爱的，你的生理周期即将有变化，请注意休息和保暖哦~'
})

const notificationStatus = ref('未知')
const subscriptionModalVisible = ref(false)

const tips = ref([
  {
    title: '经期注意事项',
    description: '保持充足睡眠，避免生冷食物，注意腹部保暖，可适当补充红糖水。',
    color: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)'
  },
  {
    title: '排卵期注意事项',
    description: '白带会增多，注意个人卫生。如果正在备孕，这是最佳时期。',
    color: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)'
  },
  {
    title: '安全期并非绝对安全',
    description: '受情绪、压力、环境等因素影响，排卵可能提前或延后，安全期避孕失败率较高。',
    color: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
  },
  {
    title: '定期检查',
    description: '建议定期进行妇科检查，关注自身健康状况，有异常及时就医。',
    color: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
  }
])

const scienceItems = ref([
  {
    title: '什么是月经周期？',
    content: '月经周期是从月经来潮的第一天算起，到下次月经来潮的第一天为止。正常的月经周期为21-35天，平均28天。周期长短因人而异，但每个女性的月经周期应该是相对规律的。'
  },
  {
    title: '排卵期是如何计算的？',
    content: '排卵期一般在下次月经来潮前的14天左右。通常将排卵日的前5天和后4天，连同排卵日在内共10天称为排卵期。但需要注意的是，这只是理论计算，实际排卵时间可能会因各种因素而变化。'
  },
  {
    title: '安全期真的安全吗？',
    content: '安全期是指月经周期中不易受孕的时期。但需要强调的是，安全期并非绝对安全。因为女性的排卵时间可能会受到情绪、健康状况、环境变化等多种因素的影响而提前或延后，所以依靠安全期避孕并不是一种可靠的方法。'
  },
  {
    title: '为什么要记录月经周期？',
    content: '记录月经周期可以帮助你了解自己的身体规律，及时发现异常情况。规律的月经周期是女性生殖健康的重要标志。如果月经周期突然变得不规律，可能是身体发出的健康信号，建议及时就医检查。'
  }
])

const currentCycleInfo = computed(() => {
  if (!calculated.value || cycles.value.length === 0) return ''
  const currentCycle = cycles.value[0]
  const today = new Date()
  const todayStr = formatDate(today)
  
  const todayItem = currentCycle.dates.find(d => d.date === todayStr)
  if (todayItem) {
    return `今日状态: ${getPhaseLabel(todayItem.phase)}`
  }
  return ''
})

function formatDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function parseDate(dateStr: string): Date {
  return new Date(dateStr)
}

function addDays(date: Date, days: number): Date {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

function getPhaseLabel(phase: string): string {
  const labels: Record<string, string> = {
    period: '月经期',
    safe: '安全期',
    ovulation: '排卵期',
    fertile: '易孕期'
  }
  return labels[phase] || phase
}

function calculateCycles(): void {
  if (!formData.value.lastPeriodStart) {
    Message.warning('请选择上次月经开始日期')
    return
  }

  const lastPeriodStart = formData.value.lastPeriodStart
  const cycleDays = formData.value.cycleDays
  const periodDays = formData.value.periodDays
  const predictMonths = formData.value.predictMonths

  cycles.value = []
  const today = new Date()
  const todayStr = formatDate(today)

  for (let i = 0; i < predictMonths; i++) {
    const cycleStart = addDays(lastPeriodStart, i * cycleDays)
    const cycleEnd = addDays(cycleStart, cycleDays - 1)

    const ovulationDay = addDays(cycleEnd, -14)
    const fertileStart = addDays(ovulationDay, -4)
    const fertileEnd = addDays(ovulationDay, 1)

    const periodEnd = addDays(cycleStart, periodDays - 1)

    const month = cycleStart.getMonth()
    const year = cycleStart.getFullYear()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)

    const startWeekday = firstDay.getDay()
    const dates: DateItem[] = []

    const prevMonth = month === 0 ? 11 : month - 1
    const prevMonthLastDay = new Date(year, prevMonth + 1, 0).getDate()
    for (let d = startWeekday - 1; d >= 0; d--) {
      const day = prevMonthLastDay - d
      const date = new Date(year, prevMonth, day)
      dates.push({
        date: formatDate(date),
        day,
        phase: getPhaseForDate(date, cycleStart, periodEnd, ovulationDay, fertileStart, fertileEnd),
        isCurrentMonth: false,
        isToday: formatDate(date) === todayStr
      })
    }

    for (let d = 1; d <= lastDay.getDate(); d++) {
      const date = new Date(year, month, d)
      dates.push({
        date: formatDate(date),
        day: d,
        phase: getPhaseForDate(date, cycleStart, periodEnd, ovulationDay, fertileStart, fertileEnd),
        isCurrentMonth: true,
        isToday: formatDate(date) === todayStr
      })
    }

    const remainingDays = 42 - dates.length
    const nextMonth = month === 11 ? 0 : month + 1
    const nextYear = month === 11 ? year + 1 : year
    for (let d = 1; d <= remainingDays; d++) {
      const date = new Date(nextYear, nextMonth, d)
      dates.push({
        date: formatDate(date),
        day: d,
        phase: getPhaseForDate(date, cycleStart, periodEnd, ovulationDay, fertileStart, fertileEnd),
        isCurrentMonth: false,
        isToday: formatDate(date) === todayStr
      })
    }

    cycles.value.push({
      id: String(i),
      title: `${year}年${month + 1}月`,
      month,
      year,
      dates,
      summaryAlert: generateSummaryAlert(cycleStart, periodEnd, ovulationDay, fertileStart, fertileEnd)
    })
  }

  calculated.value = true
  activeTab.value = '0'
  saveFormData()
}

function getPhaseForDate(
  date: Date,
  cycleStart: Date,
  periodEnd: Date,
  ovulationDay: Date,
  fertileStart: Date,
  fertileEnd: Date
): 'period' | 'safe' | 'ovulation' | 'fertile' {
  const dateTime = date.getTime()
  
  if (dateTime >= cycleStart.getTime() && dateTime <= periodEnd.getTime()) {
    return 'period'
  }
  
  if (dateTime >= fertileStart.getTime() && dateTime <= fertileEnd.getTime()) {
    return 'fertile'
  }
  
  if (dateTime >= addDays(fertileStart, -2).getTime() && dateTime <= addDays(fertileEnd, 2).getTime()) {
    return 'ovulation'
  }
  
  return 'safe'
}

function generateSummaryAlert(
  cycleStart: Date,
  periodEnd: Date,
  ovulationDay: Date,
  fertileStart: Date,
  fertileEnd: Date
): string {
  return `本周期：月经期 ${formatDate(cycleStart)} ~ ${formatDate(periodEnd)}，易孕期 ${formatDate(fertileStart)} ~ ${formatDate(fertileEnd)}，预计排卵日 ${formatDate(ovulationDay)}`
}

function saveFormData(): void {
  const data = {
    lastPeriodStart: formData.value.lastPeriodStart ? formatDate(formData.value.lastPeriodStart) : null,
    cycleDays: formData.value.cycleDays,
    periodDays: formData.value.periodDays,
    predictMonths: formData.value.predictMonths
  }
  localStorage.setItem(STORAGE_KEY_FORM, JSON.stringify(data))
}

function loadFormData(): void {
  const saved = localStorage.getItem(STORAGE_KEY_FORM)
  if (saved) {
    try {
      const data = JSON.parse(saved)
      if (data.lastPeriodStart) {
        formData.value.lastPeriodStart = parseDate(data.lastPeriodStart)
      }
      formData.value.cycleDays = data.cycleDays || 28
      formData.value.periodDays = data.periodDays || 5
      formData.value.predictMonths = data.predictMonths || 3
    } catch {
      // ignore
    }
  }
}

function loadSubscriptionSettings(): void {
  const saved = localStorage.getItem(STORAGE_KEY_SUBSCRIPTION)
  if (saved) {
    try {
      subscriptionSettings.value = JSON.parse(saved)
    } catch {
      // ignore
    }
  }
}

function saveSubscriptionSettings(): void {
  localStorage.setItem(STORAGE_KEY_SUBSCRIPTION, JSON.stringify(subscriptionSettings.value))
  Message.success('订阅设置已保存')
  subscriptionModalVisible.value = false
}

function showSubscriptionModal(): void {
  subscriptionModalVisible.value = true
  updateNotificationStatus()
}

function updateNotificationStatus(): void {
  if (!('Notification' in window)) {
    notificationStatus.value = '不支持通知'
  } else if (Notification.permission === 'granted') {
    notificationStatus.value = '已授权'
  } else if (Notification.permission === 'denied') {
    notificationStatus.value = '已拒绝'
  } else {
    notificationStatus.value = '未授权'
  }
}

function requestNotificationPermission(): void {
  if (!('Notification' in window)) {
    Message.warning('您的浏览器不支持通知功能，请使用现代浏览器（Chrome、Firefox、Edge等）')
    return
  }

  const isLocalhost = window.location.hostname === 'localhost' || 
                     window.location.hostname === '127.0.0.1' ||
                     window.location.protocol === 'https:'
  
  if (!isLocalhost) {
    Message.warning({
      content: '浏览器通知功能需要在 HTTPS 环境或本地 localhost 下才能正常工作',
      duration: 5000
    })
  }

  Notification.requestPermission().then(permission => {
    if (permission === 'granted') {
      Message.success('通知权限已开启！正在发送测试通知...')
      setTimeout(() => {
        try {
          const notification = new Notification('安全期计算器提醒', {
            body: subscriptionSettings.value.customMessage || '这是一条测试通知，通知功能正常！',
            icon: '📅',
            tag: 'test-notification'
          })
          notification.onclick = function() {
            window.focus()
            notification.close()
          }
        } catch (e) {
          Message.warning('通知发送失败，请检查浏览器设置')
          console.error('Notification error:', e)
        }
      }, 500)
    } else if (permission === 'denied') {
      Message.warning({
        content: '通知权限已被拒绝。请在浏览器设置中手动开启通知权限，然后刷新页面重试。',
        duration: 8000
      })
    } else {
      Message.info('您关闭了权限请求，通知功能无法使用')
    }
    updateNotificationStatus()
  }).catch(error => {
    Message.error('请求通知权限时出错：' + error.message)
    console.error('Notification permission error:', error)
  })
}

onMounted(() => {
  loadFormData()
  loadSubscriptionSettings()
  updateNotificationStatus()
})

watch(
  () => formData.value.predictMonths,
  () => {
    if (calculated.value && formData.value.lastPeriodStart) {
      calculateCycles()
    }
  }
)
</script>

<style scoped>
.ovulation-container {
  padding: 0;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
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

.ovulation-icon {
  background: linear-gradient(135deg, #ec4899 0%, #db2777 100%);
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

.form-card,
.legend-card,
.result-card,
.tips-card,
.science-card {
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

.legend-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px;
  border-radius: 8px;
  background: #f8fafc;
}

.legend-color {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  flex-shrink: 0;
}

.period-color {
  background: linear-gradient(135deg, #f43f5e 0%, #e11d48 100%);
}

.safe-color {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
}

.ovulation-color {
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
}

.fertile-color {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
}

.legend-info {
  flex: 1;
}

.legend-name {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
}

.legend-desc {
  font-size: 12px;
  color: #64748b;
}

.calendar-container {
  background: #f8fafc;
  border-radius: 12px;
  padding: 16px;
}

.calendar-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  margin-bottom: 8px;
}

.weekday {
  text-align: center;
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  padding: 8px;
}

.calendar-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}

.calendar-day {
  aspect-ratio: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  background: white;
}

.calendar-day:not(.current-month) {
  opacity: 0.3;
  background: #f1f5f9;
}

.calendar-day.period {
  background: linear-gradient(135deg, rgba(244, 63, 94, 0.15) 0%, rgba(225, 29, 72, 0.15) 100%);
  border: 1px solid rgba(244, 63, 94, 0.3);
}

.calendar-day.safe {
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.1) 100%);
  border: 1px solid rgba(16, 185, 129, 0.2);
}

.calendar-day.ovulation {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.15) 0%, rgba(29, 78, 216, 0.15) 100%);
  border: 1px solid rgba(59, 130, 246, 0.3);
}

.calendar-day.fertile {
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.15) 0%, rgba(217, 119, 6, 0.15) 100%);
  border: 1px solid rgba(245, 158, 11, 0.3);
}

.calendar-day.today {
  box-shadow: 0 0 0 2px #3b82f6;
  transform: scale(1.05);
}

.calendar-day:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.day-number {
  font-weight: 600;
  color: #1e293b;
}

.phase-indicator {
  font-size: 10px;
  color: #64748b;
  margin-top: 2px;
}

.tips-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.tip-card-item {
  display: flex;
  gap: 12px;
  padding: 16px;
  background: #f8fafc;
  border-radius: 12px;
  transition: all 0.2s ease;
}

.tip-card-item:hover {
  background: #eff6ff;
}

.tip-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  padding: 10px;
  box-sizing: border-box;
  flex-shrink: 0;
}

.tip-icon svg {
  width: 100%;
  height: 100%;
}

.tip-content {
  flex: 1;
}

.tip-title {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 4px;
}

.tip-desc {
  font-size: 12px;
  color: #64748b;
  line-height: 1.5;
}

.science-content {
  padding: 8px 0;
}

.science-content :deep(.arco-collapse-item) {
  margin-bottom: 12px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  background: linear-gradient(135deg, #fafafa 0%, #ffffff 100%);
}

.science-content :deep(.arco-collapse-item:last-child) {
  margin-bottom: 0;
}

.science-content :deep(.arco-collapse-item-header) {
  padding: 16px 20px;
  background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
  border-bottom: none;
  font-weight: 600;
  color: #1e293b;
}

.science-content :deep(.arco-collapse-item-header:hover) {
  background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%);
}

.science-content :deep(.arco-collapse-item-content) {
  padding: 0;
  border-top: 1px solid #e2e8f0;
}

.science-content :deep(.arco-collapse-item-content-box) {
  padding: 20px;
  background: #ffffff;
}

.science-text {
  color: #475569;
  line-height: 1.8;
  font-size: 14px;
  text-indent: 2em;
  letter-spacing: 0.5px;
}

.science-text::first-letter {
  font-size: 18px;
  font-weight: 600;
  color: #3b82f6;
}

.modal-content {
  text-align: left;
}

@media (max-width: 768px) {
  .tips-grid {
    grid-template-columns: 1fr;
  }

  .header-right {
    display: none;
  }

  .calendar-day {
    font-size: 12px;
  }

  .phase-indicator {
    display: none;
  }
}
</style>
