<template>
  <div class="bmi-calculator-container">
    <div class="calculator-header">
      <div class="header-info">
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
    </div>

    <a-row :gutter="[24, 24]">
      <a-col :xs="24" :lg="12">
        <a-card :bordered="false" class="calculator-card">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>BMI 计算</span>
            </div>
          </template>
          <template #extra>
            <a-radio-group v-model="gender" type="button" size="small">
              <a-radio value="male">男性</a-radio>
              <a-radio value="female">女性</a-radio>
            </a-radio-group>
          </template>

          <div class="input-section">
            <div class="input-row">
              <div class="input-label">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
                  <path d="M4 8C4 5.79086 5.79086 4 8 4H16C18.2091 4 20 5.79086 20 8V16C20 18.2091 18.2091 20 16 20H8C5.79086 20 4 18.2091 4 16V8Z" stroke="currentColor" stroke-width="2"/>
                  <path d="M9 8H15M12 8V16M15 12H18M6 12H9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
                <span>身高 (cm)</span>
              </div>
              <a-input-number 
                v-model="height" 
                :min="50" 
                :max="250" 
                :step="1"
                placeholder="请输入身高"
                size="large"
                :style="{ width: '100%' }"
                @change="calculateBMI"
              />
            </div>

            <div class="input-row">
              <div class="input-label">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="18" height="18">
                  <path d="M12 3V21M3 12H21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
                </svg>
                <span>体重 (kg)</span>
              </div>
              <a-input-number 
                v-model="weight" 
                :min="10" 
                :max="300" 
                :step="0.1"
                placeholder="请输入体重"
                size="large"
                :style="{ width: '100%' }"
                @change="calculateBMI"
              />
            </div>

            <a-button type="primary" long size="large" class="calculate-btn" @click="calculateBMI">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                <path d="M4 7V4C4 3.44772 4.44772 3 5 3H19C19.5523 3 20 3.44772 20 4V7M4 7V20C4 20.5523 4.44772 21 5 21H19C19.5523 21 20 20.5523 20 20V7M4 7H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 11V17M9 14H15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              计算 BMI
            </a-button>
          </div>

          <div v-if="bmiResult" class="result-section" :class="resultClass">
            <div class="result-header">
              <span class="result-label">您的 BMI 指数</span>
              <a-tag :color="resultTagColor">{{ resultStatus }}</a-tag>
            </div>
            <div class="result-value">{{ bmiResult }}</div>
            <div class="result-range">
              正常范围: <span>18.5 - 23.9</span>
            </div>
            
            <div class="ideal-weight">
              <div class="ideal-item">
                <span class="ideal-label">标准体重</span>
                <span class="ideal-value">{{ idealWeight }} kg</span>
              </div>
              <div class="ideal-item">
                <span class="ideal-label">健康范围</span>
                <span class="ideal-value">{{ healthyWeightRange }}</span>
              </div>
            </div>

            <div class="suggestion-text">
              {{ suggestion }}
            </div>
          </div>
        </a-card>
      </a-col>

      <a-col :xs="24" :lg="12">
        <a-card :bordered="false" class="tip-card">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" stroke-width="2"/>
                <path d="M12 16V12M12 8H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>温馨提示</span>
            </div>
          </template>
          <template #extra>
            <a-button type="text" size="small" @click="openTipEditor">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                <path d="M11 5H6C4.89543 5 4 5.89543 4 7V17C4 18.1046 4.89543 19 6 19H18C19.1046 19 20 18.1046 20 17V12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M18.5 2.5C19.8807 1.11929 22.1193 1.11929 23.5 2.5C24.8807 3.88071 24.8807 6.11929 23.5 7.5L16 15L12 16L13 12L20.5 4.5L18.5 2.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              编辑提示
            </a-button>
          </template>

          <div class="tip-content">
            <p v-if="customTip">{{ customTip }}</p>
            <template v-else>
              <p>BMI（身体质量指数）是国际上常用的衡量人体胖瘦程度以及是否健康的一个标准。计算方法是体重（kg）除以身高（m）的平方。</p>
              <p style="margin-top: 12px;">保持健康的体重对于预防慢性病（如心血管疾病、糖尿病等）非常重要。建议定期进行体检，并保持适当的运动和均衡的饮食。</p>
            </template>
          </div>
        </a-card>

        <a-card :bordered="false" class="share-card" style="margin-top: 24px">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                <circle cx="18" cy="5" r="3" stroke="currentColor" stroke-width="2"/>
                <circle cx="6" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
                <circle cx="18" cy="19" r="3" stroke="currentColor" stroke-width="2"/>
                <path d="M8.59 13.51L15.42 17.49M15.41 6.51L8.59 10.49" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <span>分享给好友</span>
            </div>
          </template>

          <div class="share-buttons">
            <a-space size="large" wrap>
              <a-button size="large" class="share-btn wechat-btn" @click="shareToWechat">
                <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                  <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 01.213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 00.167-.054l1.903-1.114a.864.864 0 01.717-.098 10.16 10.16 0 002.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178A1.17 1.17 0 014.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178 1.17 1.17 0 01-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 01.598.082l1.584.926a.272.272 0 00.14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 01-.023-.156.49.49 0 01.201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-3.063-6.023-7.062-6.122zm-2.036 2.493c.535 0 .969.44.969.983a.976.976 0 01-.969.983.976.976 0 01-.969-.983c0-.542.434-.983.969-.983zm4.844 0c.535 0 .969.44.969.983a.976.976 0 01-.969.983.976.976 0 01-.969-.983c0-.542.434-.983.969-.983z"/>
                </svg>
                <span>微信分享</span>
              </a-button>
              <a-button size="large" class="share-btn qrcode-btn" @click="showQRCode = true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="24" height="24">
                  <rect x="3" y="3" width="7" height="7"/>
                  <rect x="14" y="3" width="7" height="7"/>
                  <rect x="14" y="14" width="7" height="7"/>
                  <rect x="3" y="14" width="7" height="7"/>
                </svg>
                <span>生成二维码</span>
              </a-button>
              <a-button size="large" class="share-btn copy-btn" @click="copyLink">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="24" height="24">
                  <rect x="9" y="9" width="13" height="13" rx="2"/>
                  <path d="M5 15H4C2.89543 15 2 14.1046 2 13V4C2 2.89543 2.89543 2 4 2H13C14.1046 2 15 2.89543 15 4V5"/>
                </svg>
                <span>复制链接</span>
              </a-button>
            </a-space>
          </div>
        </a-card>
      </a-col>
    </a-row>

    <a-card :bordered="false" class="reference-card" style="margin-top: 24px">
      <template #title>
        <div class="card-title">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
            <path d="M12 6.253V17.747M12 6.253C10.8203 5.47653 9.44191 5 8 5C4.13401 5 1 8.13401 1 12C1 15.866 4.13401 19 8 19C9.44191 19 10.8203 18.5235 12 17.747M12 6.253C13.1797 5.47653 14.5581 5 16 5C19.866 5 23 8.13401 23 12C23 15.866 19.866 19 16 19C14.5581 19 13.1797 18.5235 12 17.747" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>标准体重对照表</span>
        </div>
      </template>

      <a-tabs v-model:activeKey="activeTab">
        <a-tab-pane key="male" title="男性标准体重">
          <a-table 
            :columns="columns" 
            :data="maleTableData" 
            :pagination="false"
            size="small"
          >
            <template #weight="{ record }">
              <span class="weight-range">{{ record.minWeight }} - {{ record.maxWeight }} kg</span>
            </template>
          </a-table>
        </a-tab-pane>
        <a-tab-pane key="female" title="女性标准体重">
          <a-table 
            :columns="columns" 
            :data="femaleTableData" 
            :pagination="false"
            size="small"
          >
            <template #weight="{ record }">
              <span class="weight-range">{{ record.minWeight }} - {{ record.maxWeight }} kg</span>
            </template>
          </a-table>
        </a-tab-pane>
      </a-tabs>
    </a-card>

    <a-modal v-model:visible="showTipEditor" title="编辑温馨提示" @ok="saveCustomTip" width="500px">
      <a-textarea 
        v-model="tempTip" 
        :rows="6" 
        placeholder="请输入温馨提示内容..."
        :max-length="500"
        show-word-limit
      />
    </a-modal>

    <a-modal v-model:visible="showQRCode" title="分享二维码" :footer="false" width="400px">
      <div class="qrcode-container">
        <div class="qrcode-placeholder">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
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

const gender = ref<'male' | 'female'>('male')
const height = ref<number | undefined>(undefined)
const weight = ref<number | undefined>(undefined)
const bmiResult = ref<string>('')
const customTip = ref<string>('')
const tempTip = ref<string>('')
const showTipEditor = ref(false)
const showQRCode = ref(false)
const activeTab = ref<'male' | 'female'>('male')

const STORAGE_KEY = 'toolbox_bmi_tip'

const columns = [
  {
    title: '身高 (cm)',
    dataIndex: 'height',
    width: 120,
  },
  {
    title: '正常体重范围',
    dataIndex: 'weight',
    slotName: 'weight',
  }
]

const maleTableData = computed(() => {
  const data = []
  for (let h = 150; h <= 190; h += 5) {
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

const femaleTableData = computed(() => {
  const data = []
  for (let h = 145; h <= 185; h += 5) {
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
  tempTip.value = customTip.value || ''
  showTipEditor.value = true
}

function saveCustomTip() {
  customTip.value = tempTip.value.trim()
  localStorage.setItem(STORAGE_KEY, customTip.value)
  showTipEditor.value = false
  Message.success('保存成功')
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

onMounted(() => {
  const savedTip = localStorage.getItem(STORAGE_KEY)
  if (savedTip) {
    customTip.value = savedTip
  }
})
</script>

<style scoped>
.bmi-calculator-container {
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
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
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

.calculator-card,
.tip-card,
.share-card,
.reference-card {
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.card-title {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #334155;
  font-weight: 600;
}

.input-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.input-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.input-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 500;
  color: #475569;
}

.calculate-btn {
  height: 48px;
  border-radius: 12px;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  border: none;
  font-size: 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s ease;
}

.calculate-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(16, 185, 129, 0.3);
}

.result-section {
  margin-top: 24px;
  padding: 24px;
  border-radius: 16px;
  text-align: center;
}

.result-normal {
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.1) 100%);
  border: 1px solid rgba(16, 185, 129, 0.3);
}

.result-underweight {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(37, 99, 235, 0.1) 100%);
  border: 1px solid rgba(59, 130, 246, 0.3);
}

.result-overweight {
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(217, 119, 6, 0.1) 100%);
  border: 1px solid rgba(245, 158, 11, 0.3);
}

.result-obese {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(220, 38, 38, 0.1) 100%);
  border: 1px solid rgba(239, 68, 68, 0.3);
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.result-label {
  font-size: 14px;
  color: #64748b;
}

.result-value {
  font-size: 56px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 8px;
}

.result-range {
  font-size: 14px;
  color: #64748b;
  margin-bottom: 16px;
}

.result-range span {
  font-weight: 600;
  color: #10b981;
}

.ideal-weight {
  display: flex;
  justify-content: center;
  gap: 32px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 12px;
  margin-bottom: 16px;
}

.ideal-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ideal-label {
  font-size: 13px;
  color: #64748b;
}

.ideal-value {
  font-size: 18px;
  font-weight: 600;
  color: #1e293b;
}

.suggestion-text {
  font-size: 14px;
  color: #475569;
  line-height: 1.8;
  text-align: left;
}

.tip-content {
  font-size: 14px;
  color: #475569;
  line-height: 1.8;
}

.share-buttons {
  display: flex;
  justify-content: center;
}

.share-btn {
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 24px;
  transition: all 0.3s ease;
}

.share-btn:hover {
  transform: translateY(-2px);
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
  color: #10b981;
}

.qrcode-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px;
}

.qrcode-placeholder {
  width: 180px;
  height: 180px;
  background: #f8fafc;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  margin-bottom: 16px;
}

.qrcode-placeholder svg {
  width: 100px;
  height: 100px;
}

.qrcode-text {
  font-size: 14px;
  color: #64748b;
  text-align: center;
}

@media (max-width: 768px) {
  .result-value {
    font-size: 40px;
  }
  
  .ideal-weight {
    flex-direction: column;
    gap: 12px;
  }
  
  .share-buttons {
    flex-direction: column;
  }
  
  .share-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>