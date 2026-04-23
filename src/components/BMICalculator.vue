<template>
  <div class="bmi-calculator-container">
    <div class="page-header">
      <div class="header-left">
        <div class="title-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 7V4C4 3.44772 4.44772 3 5 3H19C19.5523 3 20 3.44772 20 4V7M4 7V20C4 20.5523 4.44772 21 5 21H19C19.5523 21 20 20.5523 20 20V7M4 7H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M12 11V17M9 14H15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="header-text">
          <h2>BMI标准身高体重计算</h2>
          <p class="header-desc">科学计算，健康管理</p>
        </div>
      </div>
      <div class="header-right">
        <a-radio-group v-model="gender" type="button" size="small">
          <a-radio value="male">男性</a-radio>
          <a-radio value="female">女性</a-radio>
        </a-radio-group>
      </div>
    </div>

    <a-row :gutter="20">
      <a-col :xs="24" :md="14" :lg="10">
        <a-card :bordered="false" class="main-card">
          <div class="input-section">
            <div class="input-group">
              <div class="input-label">身高 (cm)</div>
              <a-input-number 
                v-model="height" 
                :min="50" 
                :max="250" 
                :step="1"
                placeholder="请输入身高"
                size="large"
                :style="{ width: '100%' }"
                :controls="false"
              />
            </div>

            <div class="input-group">
              <div class="input-label">体重 (kg)</div>
              <a-input-number 
                v-model="weight" 
                :min="10" 
                :max="300" 
                :step="0.1"
                placeholder="请输入体重"
                size="large"
                :style="{ width: '100%' }"
                :controls="false"
              />
            </div>

            <a-button type="primary" long size="large" class="calculate-btn" @click="calculateBMI">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              计算 BMI
            </a-button>
          </div>

          <div v-if="bmiResult" class="result-section" :class="resultClass">
            <div class="result-top">
              <div class="bmi-display">
                <div class="bmi-label">您的 BMI 指数</div>
                <div class="bmi-value">{{ bmiResult }}</div>
              </div>
              <a-tag :color="resultTagColor" size="medium" class="status-tag">{{ resultStatus }}</a-tag>
            </div>

            <div class="result-range">
              <span class="range-label">正常范围</span>
              <span class="range-value">18.5 - 23.9</span>
            </div>

            <a-divider style="margin: 16px 0" />

            <div class="weight-info">
              <div class="info-item">
                <span class="info-label">标准体重</span>
                <span class="info-value">{{ idealWeight }} kg</span>
                <span class="info-gender">
                  ({{ gender === 'male' ? '男' : '女' }}性公式)
                </span>
              </div>
              <div class="info-item">
                <span class="info-label">健康体重范围</span>
                <span class="info-value">{{ healthyWeightRange }}</span>
              </div>
            </div>

            <div class="suggestion-box">
              <div class="suggestion-title">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" stroke-width="2"/>
                  <path d="M12 16V12M12 8H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                健康建议
              </div>
              <p class="suggestion-text">{{ suggestion }}</p>
            </div>
          </div>
        </a-card>
      </a-col>

      <a-col :xs="24" :md="10" :lg="14">
        <a-card :bordered="false" class="tip-card">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
                <path d="M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z" stroke="currentColor" stroke-width="2"/>
                <path d="M8 7H16M8 11H16M8 15H13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>健康小贴士</span>
            </div>
          </template>
          <template #extra>
            <a-button type="text" size="small" @click="openTipEditor">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                <path d="M11 5H6C4.89543 5 4 5.89543 4 7V17C4 18.1046 4.89543 19 6 19H18C19.1046 19 20 18.1046 20 17V12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M18.5 2.5C19.8807 1.11929 22.1193 1.11929 23.5 2.5C24.8807 3.88071 24.8807 6.11929 23.5 7.5L16 15L12 16L13 12L20.5 4.5L18.5 2.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              管理提示
            </a-button>
          </template>

          <div class="tip-list">
            <div 
              v-for="(tip, index) in displayTips" 
              :key="index"
              class="tip-item"
            >
              <div class="tip-icon" :style="{ background: getTipColor(index) }">
                {{ index + 1 }}
              </div>
              <p class="tip-text">{{ tip }}</p>
            </div>
          </div>
        </a-card>

        <a-card :bordered="false" class="share-card" style="margin-top: 16px">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
                <circle cx="18" cy="5" r="3" stroke="currentColor" stroke-width="2"/>
                <circle cx="6" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
                <circle cx="18" cy="19" r="3" stroke="currentColor" stroke-width="2"/>
                <path d="M8.59 13.51L15.42 17.49M15.41 6.51L8.59 10.49" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <span>分享给好友</span>
            </div>
          </template>

          <div class="share-buttons">
            <a-space size="small" wrap>
              <a-button size="medium" class="share-btn wechat-btn" @click="shareToWechat">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 01.213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 00.167-.054l1.903-1.114a.864.864 0 01.717-.098 10.16 10.16 0 002.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348z"/>
                </svg>
                微信分享
              </a-button>
              <a-button size="medium" class="share-btn qrcode-btn" @click="showQRCode = true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18">
                  <rect x="3" y="3" width="7" height="7"/>
                  <rect x="14" y="3" width="7" height="7"/>
                  <rect x="14" y="14" width="7" height="7"/>
                  <rect x="3" y="14" width="7" height="7"/>
                </svg>
                二维码
              </a-button>
              <a-button size="medium" class="share-btn copy-btn" @click="copyLink">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18">
                  <rect x="9" y="9" width="13" height="13" rx="2"/>
                  <path d="M5 15H4C2.89543 15 2 14.1046 2 13V4C2 2.89543 2.89543 2 4 2H13C14.1046 2 15 2.89543 15 4V5"/>
                </svg>
                复制链接
              </a-button>
            </a-space>
          </div>
        </a-card>
      </a-col>
    </a-row>

    <a-card :bordered="false" class="reference-card" style="margin-top: 16px">
      <template #title>
        <div class="card-title">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
            <path d="M12 6.253V17.747M12 6.253C10.8203 5.47653 9.44191 5 8 5C4.13401 5 1 8.13401 1 12C1 15.866 4.13401 19 8 19C9.44191 19 10.8203 18.5235 12 17.747M12 6.253C13.1797 5.47653 14.5581 5 16 5C19.866 5 23 8.13401 23 12C23 15.866 19.866 19 16 19C14.5581 19 13.1797 18.5235 12 17.747" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>标准体重对照表</span>
          <a-tag :color="gender === 'male' ? 'blue' : 'pink'">
            {{ gender === 'male' ? '男性' : '女性' }}
          </a-tag>
        </div>
      </template>

      <a-table 
        :columns="columns" 
        :data="tableData" 
        :pagination="false"
        size="small"
        :scroll="{ y: 320 }"
      >
        <template #weight="{ record }">
          <span class="weight-range">{{ record.minWeight }} - {{ record.maxWeight }} kg</span>
        </template>
      </a-table>
    </a-card>

    <a-modal 
      v-model:visible="showTipEditor" 
      title="管理健康小贴士" 
      width="560px"
      @ok="saveTips"
      okText="保存"
      cancelText="取消"
    >
      <div class="tip-editor-section">
        <div class="editor-header">
          <span>当前提示列表</span>
          <a-button size="small" @click="addNewTip">
            <template #icon>
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="14" height="14">
                <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </template>
            添加提示
          </a-button>
        </div>
        
        <div class="editor-list">
          <div 
            v-for="(tip, index) in editingTips" 
            :key="index"
            class="editor-item"
          >
            <div class="item-order">{{ index + 1 }}</div>
            <a-textarea 
              v-model="editingTips[index]" 
              :rows="2" 
              placeholder="输入提示内容..."
              :max-length="200"
              show-word-limit
              size="small"
            />
            <a-button 
              type="text" 
              size="small" 
              status="danger"
              @click="removeTip(index)"
              :disabled="editingTips.length <= 1"
              class="remove-btn"
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                <path d="M19 7V4C19 3.44772 18.5523 3 18 3H6C5.44772 3 5 3.44772 5 4V7M3 7L5 20C5 20.5523 5.44772 21 6 21H18C18.5523 21 19 20.5523 19 20L21 7H3Z" stroke="currentColor" stroke-width="2"/>
              </svg>
            </a-button>
          </div>
        </div>

        <a-divider style="margin: 16px 0" />

        <div class="reset-section">
          <a-button size="small" @click="resetToDefault" type="outline">
            恢复默认提示
          </a-button>
        </div>
      </div>
    </a-modal>

    <a-modal v-model:visible="showQRCode" title="分享二维码" :footer="false" width="400px">
      <div class="qrcode-container">
        <div class="qrcode-placeholder">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="120" height="120">
            <rect x="3" y="3" width="7" height="7"/>
            <rect x="14" y="3" width="7" height="7"/>
            <rect x="14" y="14" width="7" height="7"/>
            <rect x="3" y="14" width="7" height="7"/>
          </svg>
        </div>
        <p class="qrcode-text">扫描二维码即可分享 BMI 计算器给好友</p>
      </div>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Message } from '@arco-design/web-vue'

const STORAGE_KEY = 'toolbox_bmi_tips'

const defaultTips = [
  'BMI（身体质量指数）是国际上常用的衡量人体胖瘦程度以及是否健康的一个标准。计算方法是体重（kg）除以身高（m）的平方。',
  '保持健康的体重对于预防慢性病（如心血管疾病、糖尿病等）非常重要。建议定期进行体检，并保持适当的运动和均衡的饮食。',
  '男性标准体重计算公式：(身高cm - 80) × 70%，女性标准体重计算公式：(身高cm - 70) × 60%。',
  'BMI 小于18.5为体重偏轻，18.5-23.9为正常范围，24-27.9为体重偏重，大于等于28为肥胖。'
]

const gender = ref<'male' | 'female'>('male')
const height = ref<number | undefined>(undefined)
const weight = ref<number | undefined>(undefined)
const bmiResult = ref<string>('')
const tips = ref<string[]>([...defaultTips])
const editingTips = ref<string[]>([])
const showTipEditor = ref(false)
const showQRCode = ref(false)

const columns = [
  {
    title: '身高 (cm)',
    dataIndex: 'height',
    width: 100,
    align: 'center' as const,
  },
  {
    title: '正常体重范围',
    dataIndex: 'weight',
    slotName: 'weight',
    align: 'center' as const,
  }
]

const tableData = computed(() => {
  const data = []
  const startHeight = gender.value === 'male' ? 150 : 145
  const endHeight = gender.value === 'male' ? 190 : 185
  
  for (let h = startHeight; h <= endHeight; h += 5) {
    const minWeight = Math.round(18.5 * Math.pow(h / 100, 2) * 10) / 10
    const maxWeight = Math.round(23.9 * Math.pow(h / 100, 2) * 10) / 10
    data.push({
      key: h.toString(),
      height: `${h} cm`,
      minWeight,
      maxWeight
    })
  }
  return data
})

const resultStatus = computed(() => {
  if (!bmiResult.value) return ''
  const bmi = parseFloat(bmiResult.value)
  if (bmi < 18.5) return '偏瘦'
  if (bmi < 24) return '正常'
  if (bmi < 28) return '偏胖'
  return '肥胖'
})

const resultTagColor = computed(() => {
  if (!bmiResult.value) return ''
  const bmi = parseFloat(bmiResult.value)
  if (bmi < 18.5) return 'blue'
  if (bmi < 24) return 'green'
  if (bmi < 28) return 'orange'
  return 'red'
})

const resultClass = computed(() => {
  if (!bmiResult.value) return ''
  const bmi = parseFloat(bmiResult.value)
  if (bmi < 18.5) return 'result-underweight'
  if (bmi < 24) return 'result-normal'
  if (bmi < 28) return 'result-overweight'
  return 'result-obese'
})

const idealWeight = computed(() => {
  if (!height.value) return '--'
  const h = height.value / 100
  const ideal = gender.value === 'male' 
    ? Math.round((h - 0.8) * 70 * 10) / 10
    : Math.round((h - 0.7) * 60 * 10) / 10
  return ideal
})

const healthyWeightRange = computed(() => {
  if (!height.value) return '--'
  const h = height.value / 100
  const min = Math.round(18.5 * h * h * 10) / 10
  const max = Math.round(23.9 * h * h * 10) / 10
  return `${min} - ${max} kg`
})

const suggestion = computed(() => {
  if (!bmiResult.value) return ''
  const bmi = parseFloat(bmiResult.value)
  if (bmi < 18.5) {
    return '您的体重偏轻，建议适当增加营养摄入，保持规律的饮食习惯，并适当进行力量训练来增加肌肉量。'
  } else if (bmi < 24) {
    return '恭喜！您的体重处于正常范围。请继续保持均衡的饮食和适量的运动，维持健康的生活方式。'
  } else if (bmi < 28) {
    return '您的体重偏重，建议适当控制饮食，减少高热量食物的摄入，同时增加有氧运动，帮助减轻体重。'
  } else {
    return '您的体重超标较多，肥胖可能增加多种疾病的风险。建议咨询专业医生或营养师，制定科学的减重计划。'
  }
})

const displayTips = computed(() => {
  return tips.value.length > 0 ? tips.value : defaultTips
})

function getTipColor(index: number) {
  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899']
  return colors[index % colors.length]
}

function calculateBMI() {
  if (!height.value || !weight.value) {
    Message.warning('请输入完整的身高和体重')
    return
  }
  
  const h = height.value / 100
  const bmi = weight.value / (h * h)
  bmiResult.value = bmi.toFixed(1)
}

function openTipEditor() {
  editingTips.value = [...tips.value]
  showTipEditor.value = true
}

function addNewTip() {
  editingTips.value.push('')
}

function removeTip(index: number) {
  if (editingTips.value.length > 1) {
    editingTips.value.splice(index, 1)
  }
}

function saveTips() {
  const validTips = editingTips.value.filter(tip => tip.trim() !== '')
  if (validTips.length === 0) {
    Message.warning('请至少保留一条提示')
    return
  }
  tips.value = validTips
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tips.value))
  showTipEditor.value = false
  Message.success('保存成功')
}

function resetToDefault() {
  editingTips.value = [...defaultTips]
}

function shareToWechat() {
  Message.info('请使用微信扫描二维码分享')
  showQRCode.value = true
}

function copyLink() {
  const link = window.location.href
  navigator.clipboard.writeText(link).then(() => {
    Message.success('链接已复制到剪贴板')
  }).catch(() => {
    Message.error('复制失败，请手动复制')
  })
}

function loadTips() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) {
    try {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed) && parsed.length > 0) {
        tips.value = parsed
      }
    } catch {
      tips.value = [...defaultTips]
    }
  }
}

onMounted(() => {
  loadTips()
})
</script>

<style scoped>
.bmi-calculator-container {
  padding: 0;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-right {
  display: flex;
  align-items: center;
}

.title-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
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

.main-card,
.tip-card,
.share-card,
.reference-card {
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

.input-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.input-label {
  font-size: 13px;
  font-weight: 500;
  color: #475569;
}

.calculate-btn {
  height: 44px;
  border-radius: 10px;
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  border: none;
  font-size: 15px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s ease;
  margin-top: 4px;
}

.calculate-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.result-section {
  margin-top: 16px;
  padding: 20px;
  border-radius: 12px;
}

.result-normal {
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(5, 150, 105, 0.08) 100%);
  border: 1px solid rgba(16, 185, 129, 0.2);
}

.result-underweight {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(37, 99, 235, 0.08) 100%);
  border: 1px solid rgba(59, 130, 246, 0.2);
}

.result-overweight {
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.08) 0%, rgba(217, 119, 6, 0.08) 100%);
  border: 1px solid rgba(245, 158, 11, 0.2);
}

.result-obese {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.08) 0%, rgba(220, 38, 38, 0.08) 100%);
  border: 1px solid rgba(239, 68, 68, 0.2);
}

.result-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.bmi-display {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.bmi-label {
  font-size: 12px;
  color: #64748b;
}

.bmi-value {
  font-size: 36px;
  font-weight: 700;
  color: #1e293b;
  line-height: 1;
}

.status-tag {
  font-size: 13px;
  padding: 4px 12px;
}

.result-range {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 8px;
}

.range-label {
  font-size: 12px;
  color: #64748b;
}

.range-value {
  font-size: 13px;
  font-weight: 600;
  color: #10b981;
}

.weight-info {
  display: flex;
  gap: 16px;
  margin-top: 8px;
}

.info-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 8px;
}

.info-label {
  font-size: 12px;
  color: #64748b;
}

.info-value {
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
}

.info-gender {
  font-size: 11px;
  color: #3b82f6;
  background: rgba(59, 130, 246, 0.1);
  padding: 2px 6px;
  border-radius: 4px;
  margin-left: 4px;
}

.suggestion-box {
  margin-top: 12px;
  padding: 12px;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 8px;
}

.suggestion-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: #475569;
  margin-bottom: 8px;
}

.suggestion-text {
  font-size: 13px;
  color: #475569;
  line-height: 1.7;
  margin: 0;
}

.tip-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tip-item {
  display: flex;
  gap: 12px;
  padding: 12px;
  background: #f8fafc;
  border-radius: 8px;
  transition: all 0.2s;
}

.tip-item:hover {
  background: #f1f5f9;
}

.tip-icon {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 12px;
  font-weight: 600;
  flex-shrink: 0;
}

.tip-text {
  font-size: 13px;
  color: #475569;
  line-height: 1.6;
  margin: 0;
}

.share-buttons {
  display: flex;
  justify-content: flex-start;
}

.share-btn {
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 16px;
  font-size: 13px;
  transition: all 0.2s ease;
}

.share-btn:hover {
  transform: translateY(-1px);
}

.wechat-btn {
  background: linear-gradient(135deg, #07c160 0%, #05a654 100%);
  color: white;
  border: none;
}

.qrcode-btn {
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  color: white;
  border: none;
}

.copy-btn {
  background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
  color: white;
  border: none;
}

.weight-range {
  font-weight: 500;
  color: #3b82f6;
}

.tip-editor-section {
  max-height: 500px;
  overflow-y: auto;
}

.editor-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  font-size: 14px;
  font-weight: 500;
  color: #475569;
}

.editor-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.editor-item {
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 12px;
  background: #f8fafc;
  border-radius: 8px;
}

.item-order {
  width: 24px;
  height: 24px;
  background: #3b82f6;
  color: white;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  flex-shrink: 0;
}

.editor-item .arco-textarea {
  flex: 1;
}

.remove-btn {
  flex-shrink: 0;
}

.reset-section {
  display: flex;
  justify-content: flex-start;
}

.qrcode-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
}

.qrcode-placeholder {
  color: #cbd5e1;
  margin-bottom: 16px;
}

.qrcode-text {
  font-size: 14px;
  color: #64748b;
  text-align: center;
  margin: 0;
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  .bmi-value {
    font-size: 28px;
  }
  
  .weight-info {
    flex-direction: column;
  }
  
  .share-buttons {
    flex-wrap: wrap;
  }
}
</style>