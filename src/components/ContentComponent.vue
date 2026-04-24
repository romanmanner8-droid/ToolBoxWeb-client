<template>
  <a-layout-content class="content">
    <div class="function-area">
      <template v-if="selectedFunction === 'countdown'">
        <Countdown />
      </template>
      <template v-else-if="selectedFunction === 'randomPicker'">
        <RandomPicker />
      </template>
      <template v-else-if="selectedFunction === 'imageCompressor'">
        <ImageCompressor />
      </template>
      <template v-else-if="selectedFunction === 'onlineClock'">
        <OnlineClock />
      </template>
      <template v-else-if="selectedFunction === 'bmiCalculator'">
        <BMICalculator />
      </template>
      <template v-else-if="selectedFunction === 'whatToEat'">
        <WhatToEat />
      </template>
      <template v-else-if="selectedFunction === 'game2048'">
        <Game2048 />
      </template>
      <template v-else-if="selectedFunction === 'ovulationCalculator'">
        <OvulationCalculator />
      </template>
      <template v-else-if="selectedFunction === 'sm2Encryptor'">
        <SM2Encryptor />
      </template>
      <template v-else-if="selectedFunction === 'sm4Encryptor'">
        <SM4Encryptor />
      </template>
      <template v-else>
        <div class="welcome-section">
          <div class="welcome-illustration">
            <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="50" y="80" width="300" height="160" rx="8" fill="url(#bgGradient)"/>
              <rect x="70" y="100" width="260" height="120" rx="4" fill="white"/>
              <circle cx="120" cy="140" r="25" fill="#4facfe"/>
              <circle cx="120" cy="140" r="15" fill="white"/>
              <rect x="160" y="125" width="140" height="8" rx="4" fill="#e2e8f0"/>
              <rect x="160" y="145" width="100" height="6" rx="3" fill="#e2e8f0"/>
              <rect x="160" y="165" width="80" height="6" rx="3" fill="#e2e8f0"/>
              <circle cx="280" cy="220" r="30" fill="#00f2fe" opacity="0.3"/>
              <circle cx="100" cy="100" r="15" fill="#4facfe" opacity="0.2"/>
              <defs>
                <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#4facfe"/>
                  <stop offset="100%" stop-color="#00f2fe"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h1 class="welcome-title">欢迎使用工具箱</h1>
          <p class="welcome-desc">从左侧功能列表选择需要使用的工具</p>
          <div class="quick-actions">
            <div class="action-card" @click="selectFunction('countdown')">
              <div class="action-icon countdown-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                  <path d="M12 6V12L16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <div class="action-info">
                <div class="action-name">高考倒计时</div>
                <div class="action-desc">实时追踪考试时间</div>
              </div>
            </div>
            <div class="action-card" @click="selectFunction('randomPicker')">
              <div class="action-icon random-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 7C2 5.89543 2.89543 5 4 5H10L12 7H20C21.1046 7 22 7.89543 22 9V17C22 18.1046 21.1046 19 20 19H4C2.89543 19 2 18.1046 2 17V7Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="8.5" cy="13" r="1.5" fill="currentColor"/>
                  <circle cx="12" cy="13" r="1.5" fill="currentColor"/>
                  <circle cx="15.5" cy="13" r="1.5" fill="currentColor"/>
                </svg>
              </div>
              <div class="action-info">
                <div class="action-name">随机点名</div>
                <div class="action-desc">公平随机选择</div>
              </div>
            </div>
            <div class="action-card" @click="selectFunction('imageCompressor')">
              <div class="action-icon compressor-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/>
                  <circle cx="8.5" cy="8.5" r="2.5" fill="currentColor"/>
                  <path d="M21 15L17 11L6 21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <div class="action-info">
                <div class="action-name">图片压缩</div>
                <div class="action-desc">智能压缩图片</div>
              </div>
            </div>
            <div class="action-card" @click="selectFunction('bmiCalculator')">
              <div class="action-icon bmi-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 7V4C4 3.44772 4.44772 3 5 3H19C19.5523 3 20 3.44772 20 4V7M4 7V20C4 20.5523 4.44772 21 5 21H19C19.5523 21 20 20.5523 20 20V7M4 7H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M12 11V17M9 14H15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <div class="action-info">
                <div class="action-name">BMI计算</div>
                <div class="action-desc">科学健康管理</div>
              </div>
            </div>
            <div class="action-card" @click="selectFunction('whatToEat')">
              <div class="action-icon food-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 8h1a4 4 0 010 8h-1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <div class="action-info">
                <div class="action-name">今天吃什么</div>
                <div class="action-desc">告别选择困难</div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>
  </a-layout-content>
</template>

<script setup lang="ts">
import Countdown from './Countdown.vue'
import RandomPicker from './RandomPicker.vue'
import ImageCompressor from './ImageCompressor.vue'
import OnlineClock from './OnlineClock.vue'
import BMICalculator from './BMICalculator.vue'
import WhatToEat from './WhatToEat.vue'
import Game2048 from './Game2048.vue'
import OvulationCalculator from './OvulationCalculator.vue'
import SM2Encryptor from './SM2Encryptor.vue'
import SM4Encryptor from './SM4Encryptor.vue'

const props = defineProps<{
  selectedFunction: string | null
}>()

const emit = defineEmits<{
  (e: 'select-function', key: string): void
}>()

function selectFunction(key: string) {
  emit('select-function', key)
}
</script>

<style scoped>
.content {
  background: #f8fafc;
  padding: 24px;
}

.function-area {
  background: white;
  border-radius: 16px;
  padding: 24px;
  min-height: calc(100vh - 112px);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.welcome-section {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  min-height: 500px;
}

.welcome-illustration {
  width: 400px;
  height: 300px;
  margin-bottom: 32px;
}

.welcome-title {
  font-size: 32px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 12px;
}

.welcome-desc {
  font-size: 16px;
  color: #64748b;
  margin-bottom: 40px;
}

.quick-actions {
  display: flex;
  gap: 24px;
}

.action-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  background: #f8fafc;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  min-width: 220px;
}

.action-card:hover {
  background: white;
  border-color: #4facfe;
  box-shadow: 0 8px 24px rgba(79, 172, 254, 0.15);
  transform: translateY(-2px);
}

.action-icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px;
  box-sizing: border-box;
}

.countdown-icon {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
}

.random-icon {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
}

.compressor-icon {
  background: linear-gradient(135deg, #4ade80 0%, #22c55e 100%);
  color: white;
}

.clock-icon {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: white;
}

.bmi-icon {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
}

.food-icon {
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
  color: white;
}

.action-icon svg {
  width: 100%;
  height: 100%;
}

.action-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.action-name {
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
}

.action-desc {
  font-size: 13px;
  color: #64748b;
}
</style>