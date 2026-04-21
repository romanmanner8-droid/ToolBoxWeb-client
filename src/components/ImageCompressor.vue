<template>
  <div class="image-compressor-container">
    <div class="compressor-header">
      <div class="header-info">
        <div class="title-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z" stroke="currentColor" stroke-width="2"/>
            <path d="M8.5 10.5C9.88071 10.5 11 9.38071 11 8C11 6.61929 9.88071 5.5 8.5 5.5C7.11929 5.5 6 6.61929 6 8C6 9.38071 7.11929 10.5 8.5 10.5Z" fill="currentColor"/>
            <path d="M21 15L16 10L6 21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="header-text">
          <h2>在线图片压缩</h2>
          <p class="header-desc">支持多种格式，智能压缩，无损体验</p>
        </div>
      </div>
    </div>

    <div class="compressor-layout">
      <div class="upload-section" :class="{ 'has-image': originalImage, 'is-dragging': isDragging }">
        <div 
          class="upload-area"
          @click="triggerUpload"
          @dragover="onDragOver"
          @dragleave="onDragLeave"
          @drop="onDrop"
        >
          <input 
            type="file" 
            ref="fileInput"
            :accept="acceptTypes"
            @change="onFileChange"
            style="display: none"
          />
          
          <div class="upload-content" v-if="!originalImage">
            <div class="upload-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 3V16M12 16L8 12M12 16L16 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M20 17V19C20 20.1046 19.1046 21 18 21H6C4.89543 21 4 20.1046 4 19V17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <h3>点击或拖拽图片到此处上传</h3>
            <p class="upload-hint">支持 JPG、PNG、WebP、GIF 等常见格式</p>
            <p class="upload-size">单张图片最大支持 20MB</p>
            <span class="upload-btn">
              选择文件
            </span>
          </div>
          
          <div class="preview-content" v-else>
            <div class="image-wrapper">
              <img :src="originalImage" alt="Original" class="preview-image" />
              <div class="image-info">
                <span class="info-label">原图</span>
                <span class="info-size">{{ formatSize(originalSize) }}</span>
                <span class="info-dimensions">{{ originalWidth }} × {{ originalHeight }}</span>
              </div>
            </div>
            <a-button class="change-btn" type="text" @click.stop="clearImages">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              重新上传
            </a-button>
          </div>
        </div>
      </div>

      <div class="settings-section" v-if="originalImage">
        <div class="settings-card">
          <h3 class="settings-title">压缩设置</h3>
          
          <div class="setting-item">
            <div class="setting-header">
              <span class="setting-label">输出格式</span>
              <span class="setting-value">{{ getFormatLabel(outputFormat) }}</span>
            </div>
            <a-select v-model="outputFormat" :style="{ width: '100%' }" size="large">
              <a-option value="original">保持原格式</a-option>
              <a-option value="image/jpeg">JPEG</a-option>
              <a-option value="image/png">PNG</a-option>
              <a-option value="image/webp">WebP</a-option>
            </a-select>
          </div>

          <div class="setting-item">
            <div class="setting-header">
              <span class="setting-label">压缩质量</span>
              <span class="setting-value">{{ quality }}%</span>
            </div>
            <a-slider
              v-model="quality"
              :min="1"
              :max="100"
              :step="1"
              :marks="qualityMarks"
            />
            <div class="slider-hint">
              <span>低质量（小体积）</span>
              <span>高质量（大体积）</span>
            </div>
            <div class="quality-presets">
              <span class="preset-label">快速选择：</span>
              <a-tag
                v-for="preset in qualityPresets"
                :key="preset.value"
                class="preset-tag"
                @click="quality = preset.value"
                :class="{ 'active': quality === preset.value }"
              >
                {{ preset.label }}
              </a-tag>
            </div>
          </div>

          <div class="setting-item">
            <div class="setting-header">
              <span class="setting-label">尺寸限制</span>
              <a-switch v-model="enableSizeLimit" size="small" />
            </div>
            <div class="size-options" v-if="enableSizeLimit">
              <div class="size-input-group">
                <div class="size-input-item">
                  <label>最大宽度 (px)</label>
                  <a-input-number
                    v-model="maxWidth"
                    :min="1"
                    :max="10000"
                    :style="{ width: '100%' }"
                    placeholder="不限制"
                  />
                </div>
                <div class="size-input-item">
                  <label>最大高度 (px)</label>
                  <a-input-number
                    v-model="maxHeight"
                    :min="1"
                    :max="10000"
                    :style="{ width: '100%' }"
                    placeholder="不限制"
                  />
                </div>
              </div>
              <div class="size-presets">
                <span class="preset-label">预设尺寸：</span>
                <a-tag
                  v-for="preset in sizePresets"
                  :key="preset.name"
                  class="preset-tag"
                  @click="applySizePreset(preset)"
                  :class="{ 'active': maxWidth === preset.width && maxHeight === preset.height }"
                >
                  {{ preset.name }}
                </a-tag>
              </div>
            </div>
          </div>

          <div class="setting-item">
            <div class="setting-header">
              <span class="setting-label">按百分比缩放</span>
              <a-switch v-model="enableScalePercent" size="small" />
            </div>
            <div class="scale-options" v-if="enableScalePercent">
              <a-slider
                v-model="scalePercent"
                :min="1"
                :max="100"
                :step="1"
                :marks="scaleMarks"
              />
              <div class="scale-info">
                <span>新尺寸：{{ Math.round(originalWidth * scalePercent / 100) }} × {{ Math.round(originalHeight * scalePercent / 100) }}</span>
              </div>
              <div class="scale-presets">
                <span class="preset-label">快速选择：</span>
                <a-tag
                  v-for="preset in scalePresets"
                  :key="preset.value"
                  class="preset-tag"
                  @click="scalePercent = preset.value"
                  :class="{ 'active': scalePercent === preset.value }"
                >
                  {{ preset.label }}
                </a-tag>
              </div>
            </div>
          </div>

          <div class="preview-info" v-if="originalImage">
            <div class="preview-info-item">
              <span class="preview-info-label">当前设置</span>
            </div>
            <div class="preview-info-content">
              <div class="preview-info-row">
                <span>格式：</span>
                <span class="highlight">{{ getFormatLabel(outputFormat) }}</span>
              </div>
              <div class="preview-info-row">
                <span>质量：</span>
                <span class="highlight">{{ quality }}%</span>
              </div>
              <div class="preview-info-row">
                <span>尺寸：</span>
                <span class="highlight">{{ getExpectedDimensions() }}</span>
              </div>
              <div class="preview-info-row">
                <span>预估大小：</span>
                <span class="highlight highlight-warning">{{ getEstimatedSize() }}</span>
              </div>
            </div>
          </div>

          <a-button
            type="primary"
            long
            size="large"
            class="compress-btn"
            :loading="isCompressing"
            @click="compressImage"
          >
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 3V16M12 16L8 12M12 16L16 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M20 17V19C20 20.1046 19.1046 21 18 21H6C4.89543 21 4 20.1046 4 19V17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            开始压缩
          </a-button>
        </div>
      </div>
    </div>

    <div class="result-section" v-if="compressedImage">
      <div class="result-header">
        <h3>压缩结果</h3>
        <div class="result-stats">
          <div class="stat-item">
            <span class="stat-label">压缩率</span>
            <span class="stat-value compression" :class="{ 'good': compressionRate > 0 }">
              {{ compressionRate > 0 ? '-' : '' }}{{ Math.abs(compressionRate) }}%
            </span>
          </div>
          <div class="stat-item">
            <span class="stat-label">原大小</span>
            <span class="stat-value">{{ formatSize(originalSize) }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">压缩后</span>
            <span class="stat-value">{{ formatSize(compressedSize) }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">节省</span>
            <span class="stat-value saved">{{ formatSize(originalSize - compressedSize) }}</span>
          </div>
        </div>
      </div>

      <div class="result-preview">
        <div class="preview-card">
          <div class="preview-card-header">
            <span class="preview-label">原图</span>
            <span class="preview-size">{{ formatSize(originalSize) }}</span>
          </div>
          <div class="preview-image-wrapper">
            <img :src="originalImage" alt="Original" />
          </div>
        </div>

        <div class="preview-divider">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 12H19M12 5L19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>

        <div class="preview-card">
          <div class="preview-card-header">
            <span class="preview-label">压缩后</span>
            <span class="preview-size">{{ formatSize(compressedSize) }}</span>
          </div>
          <div class="preview-image-wrapper">
            <img :src="compressedImage" alt="Compressed" />
          </div>
        </div>
      </div>

      <div class="result-actions">
        <a-button type="primary" size="large" class="download-btn" @click="downloadImage">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 17V19C4 20.1046 4.89543 21 6 21H18C19.1046 21 20 20.1046 20 19V17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <path d="M12 3V15M12 15L8 11M12 15L16 11" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          下载图片
        </a-button>
        <a-button size="large" @click="clearImages">
          重新压缩
        </a-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Message } from '@arco-design/web-vue'

const fileInput = ref<HTMLInputElement | null>(null)
const isDragging = ref(false)
const originalImage = ref<string>('')
const compressedImage = ref<string>('')
const originalSize = ref<number>(0)
const compressedSize = ref<number>(0)
const originalWidth = ref<number>(0)
const originalHeight = ref<number>(0)
const originalType = ref<string>('')
const isCompressing = ref(false)

const outputFormat = ref<string>('original')
const quality = ref<number>(80)
const enableSizeLimit = ref(false)
const maxWidth = ref<number | undefined>(undefined)
const maxHeight = ref<number | undefined>(undefined)
const enableScalePercent = ref(false)
const scalePercent = ref<number>(100)

const acceptTypes = 'image/jpeg,image/png,image/webp,image/gif,image/bmp'

const qualityMarks = {
  20: '20%',
  50: '50%',
  80: '80%',
  100: '100%'
}

const qualityPresets = [
  { label: '低', value: 30 },
  { label: '中', value: 60 },
  { label: '高', value: 80 },
  { label: '极高', value: 95 }
]

const scaleMarks = {
  25: '25%',
  50: '50%',
  75: '75%',
  100: '100%'
}

const scalePresets = [
  { label: '25%', value: 25 },
  { label: '50%', value: 50 },
  { label: '75%', value: 75 },
  { label: '100%', value: 100 }
]

const sizePresets = [
  { name: '头像', width: 200, height: 200 },
  { name: '缩略图', width: 300, height: 300 },
  { name: '网页', width: 800, height: 600 },
  { name: '高清', width: 1920, height: 1080 }
]

const compressionRate = computed(() => {
  if (originalSize.value === 0) return 0
  return Math.round((1 - compressedSize.value / originalSize.value) * 100)
})

function formatSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

function getFormatLabel(format: string): string {
  const labels: Record<string, string> = {
    'original': '保持原格式',
    'image/jpeg': 'JPEG',
    'image/png': 'PNG',
    'image/webp': 'WebP'
  }
  return labels[format] || format
}

function applySizePreset(preset: { name: string; width: number; height: number }) {
  maxWidth.value = preset.width
  maxHeight.value = preset.height
  enableSizeLimit.value = true
}

function triggerUpload() {
  if (fileInput.value) {
    fileInput.value.click()
  }
}

function onDragOver(e: DragEvent) {
  e.preventDefault()
  e.stopPropagation()
  isDragging.value = true
}

function onDragLeave(e: DragEvent) {
  e.preventDefault()
  e.stopPropagation()
  isDragging.value = false
}

function onDrop(e: DragEvent) {
  e.preventDefault()
  e.stopPropagation()
  isDragging.value = false
  
  const files = e.dataTransfer?.files
  if (files && files.length > 0) {
    const file = files[0]
    if (file.type.startsWith('image/')) {
      loadImage(file)
    } else {
      Message.error('请上传图片文件')
    }
  }
}

function onFileChange(e: Event) {
  const input = e.target as HTMLInputElement
  const files = input.files
  if (files && files.length > 0) {
    loadImage(files[0])
  }
}

function loadImage(file: File) {
  if (!file.type.startsWith('image/')) {
    Message.error('请上传图片文件')
    return
  }

  if (file.size > 20 * 1024 * 1024) {
    Message.error('图片大小不能超过 20MB')
    return
  }

  const reader = new FileReader()
  reader.onload = (e) => {
    const dataUrl = e.target?.result as string
    const img = new Image()
    img.onload = () => {
      originalImage.value = dataUrl
      originalSize.value = file.size
      originalWidth.value = img.width
      originalHeight.value = img.height
      originalType.value = file.type
      compressedImage.value = ''
      compressedSize.value = 0
      Message.success('图片加载成功')
    }
    img.onerror = () => {
      Message.error('图片加载失败')
    }
    img.src = dataUrl
  }
  reader.onerror = () => {
    Message.error('文件读取失败')
  }
  reader.readAsDataURL(file)
}

function getExpectedDimensions(): string {
  let width = originalWidth.value
  let height = originalHeight.value

  if (enableScalePercent.value && scalePercent.value !== 100) {
    width = Math.round(originalWidth.value * scalePercent.value / 100)
    height = Math.round(originalHeight.value * scalePercent.value / 100)
  }

  if (enableSizeLimit.value) {
    if (maxWidth.value && width > maxWidth.value) {
      const ratio = maxWidth.value / width
      width = maxWidth.value
      height = Math.round(height * ratio)
    }
    if (maxHeight.value && height > maxHeight.value) {
      const ratio = maxHeight.value / height
      height = maxHeight.value
      width = Math.round(width * ratio)
    }
  }

  return `${width} × ${height}`
}

function getEstimatedSize(): string {
  const qualityRatio = quality.value / 100
  let scaleRatio = 1

  if (enableScalePercent.value) {
    scaleRatio = scalePercent.value / 100
  }

  if (enableSizeLimit.value) {
    let width = originalWidth.value
    let height = originalHeight.value
    if (maxWidth.value && width > maxWidth.value) {
      const ratio = maxWidth.value / width
      width = maxWidth.value
      height = Math.round(height * ratio)
    }
    if (maxHeight.value && height > maxHeight.value) {
      const ratio = maxHeight.value / height
      height = maxHeight.value
      width = Math.round(width * ratio)
    }
    scaleRatio = (width * height) / (originalWidth.value * originalHeight.value)
  }

  const estimated = Math.round(originalSize.value * qualityRatio * Math.sqrt(scaleRatio))
  return `约 ${formatSize(estimated)}（仅供参考）`
}

function compressImage() {
  if (!originalImage.value) {
    Message.warning('请先上传图片')
    return
  }

  isCompressing.value = true

  const img = new Image()
  img.onload = () => {
    let targetWidth = img.width
    let targetHeight = img.height

    if (enableScalePercent.value && scalePercent.value !== 100) {
      targetWidth = Math.round(img.width * scalePercent.value / 100)
      targetHeight = Math.round(img.height * scalePercent.value / 100)
    }

    if (enableSizeLimit.value) {
      if (maxWidth.value && targetWidth > maxWidth.value) {
        const ratio = maxWidth.value / targetWidth
        targetWidth = maxWidth.value
        targetHeight = Math.round(targetHeight * ratio)
      }
      if (maxHeight.value && targetHeight > maxHeight.value) {
        const ratio = maxHeight.value / targetHeight
        targetHeight = maxHeight.value
        targetWidth = Math.round(targetWidth * ratio)
      }
    }

    const canvas = document.createElement('canvas')
    canvas.width = targetWidth
    canvas.height = targetHeight

    const ctx = canvas.getContext('2d')
    if (!ctx) {
      Message.error('压缩失败')
      isCompressing.value = false
      return
    }

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, targetWidth, targetHeight)
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight)

    let exportFormat = originalType.value
    if (outputFormat.value !== 'original') {
      exportFormat = outputFormat.value
    }

    const qualityValue = quality.value / 100

    try {
      const compressedDataUrl = canvas.toDataURL(exportFormat, qualityValue)
      
      const base64String = compressedDataUrl.split(',')[1]
      const padding = base64String.endsWith('==') ? 2 : base64String.endsWith('=') ? 1 : 0
      const sizeBytes = Math.ceil((base64String.length * 3) / 4) - padding

      compressedImage.value = compressedDataUrl
      compressedSize.value = sizeBytes

      if (compressedSize.value < originalSize.value) {
        Message.success(`压缩完成，节省了 ${formatSize(originalSize.value - compressedSize.value)}`)
      } else {
        Message.warning('压缩后大小未减小，建议尝试降低质量或尺寸')
      }
    } catch (error) {
      Message.error('压缩失败，请尝试其他格式')
    } finally {
      isCompressing.value = false
    }
  }
  img.onerror = () => {
    Message.error('图片加载失败')
    isCompressing.value = false
  }
  img.src = originalImage.value
}

function downloadImage() {
  if (!compressedImage.value) {
    Message.warning('没有可下载的图片')
    return
  }

  const link = document.createElement('a')
  link.download = `compressed_${Date.now()}.${getFileExtension()}`
  link.href = compressedImage.value
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  Message.success('下载中...')
}

function getFileExtension(): string {
  const format = outputFormat.value === 'original' ? originalType.value : outputFormat.value
  const extensions: Record<string, string> = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/gif': 'gif',
    'image/bmp': 'bmp'
  }
  return extensions[format] || 'png'
}

function clearImages() {
  originalImage.value = ''
  compressedImage.value = ''
  originalSize.value = 0
  compressedSize.value = 0
  originalWidth.value = 0
  originalHeight.value = 0
  originalType.value = ''
  enableSizeLimit.value = false
  enableScalePercent.value = false
  scalePercent.value = 100
  quality.value = 80
  maxWidth.value = undefined
  maxHeight.value = undefined
  outputFormat.value = 'original'
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}
</script>

<style scoped>
.image-compressor-container {
  padding: 0;
}

.compressor-header {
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

.compressor-layout {
  display: flex;
  gap: 24px;
}

.upload-section {
  flex: 1;
}

.upload-area {
  border-radius: 16px;
  border: 2px dashed #e2e8f0;
  transition: all 0.3s ease;
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8fafc;
  cursor: pointer;
  position: relative;
}

.upload-area:hover {
  border-color: #4facfe;
  background: #f0f9ff;
}

.upload-section.is-dragging .upload-area {
  border-color: #4facfe;
  border-style: solid;
  background: rgba(79, 172, 254, 0.1);
  box-shadow: 0 0 20px rgba(79, 172, 254, 0.3);
}

.upload-section.has-image .upload-area {
  border-style: solid;
  border-color: #e2e8f0;
  background: white;
}

.upload-content {
  text-align: center;
  padding: 40px;
  width: 100%;
  height: 100%;
}

.upload-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 24px;
  background: linear-gradient(135deg, rgba(79, 172, 254, 0.1) 0%, rgba(0, 242, 254, 0.1) 100%);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #4facfe;
  padding: 20px;
  box-sizing: border-box;
}

.upload-icon svg {
  width: 100%;
  height: 100%;
}

.upload-content h3 {
  margin: 0 0 12px 0;
  font-size: 18px;
  font-weight: 600;
  color: #1e293b;
}

.upload-hint {
  margin: 0 0 8px 0;
  font-size: 14px;
  color: #64748b;
}

.upload-size {
  margin: 0 0 20px 0;
  font-size: 13px;
  color: #94a3b8;
}

.upload-btn {
  display: inline-block;
  height: 44px;
  line-height: 44px;
  font-size: 15px;
  font-weight: 500;
  padding: 0 32px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(79, 172, 254, 0.3);
  transition: all 0.2s ease;
}

.upload-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(79, 172, 254, 0.4);
}

.preview-content {
  width: 100%;
  position: relative;
}

.image-wrapper {
  width: 100%;
  height: 360px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.preview-image {
  max-width: 100%;
  max-height: 300px;
  object-fit: contain;
  border-radius: 8px;
}

.image-info {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
}

.info-label {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
  background: rgba(79, 172, 254, 0.1);
  padding: 4px 12px;
  border-radius: 6px;
}

.info-size,
.info-dimensions {
  font-size: 13px;
  color: #64748b;
}

.change-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  color: #94a3b8;
  display: flex;
  align-items: center;
  gap: 4px;
  z-index: 10;
}

.change-btn:hover {
  color: #4facfe;
}

.change-btn svg {
  width: 16px;
  height: 16px;
}

.settings-section {
  width: 400px;
  flex-shrink: 0;
}

.settings-card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.settings-title {
  margin: 0 0 20px 0;
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
  padding-bottom: 12px;
  border-bottom: 1px solid #f1f5f9;
}

.setting-item {
  margin-bottom: 24px;
}

.setting-item:last-of-type {
  margin-bottom: 16px;
}

.setting-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.setting-label {
  font-size: 14px;
  font-weight: 500;
  color: #334155;
}

.setting-value {
  font-size: 14px;
  color: #4facfe;
  font-weight: 500;
}

.slider-hint {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  font-size: 12px;
  color: #94a3b8;
}

.quality-presets,
.scale-presets,
.size-presets {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.preset-label {
  font-size: 13px;
  color: #64748b;
}

.preset-tag {
  cursor: pointer;
  transition: all 0.2s;
  user-select: none;
}

.preset-tag:hover {
  border-color: #4facfe;
  color: #4facfe;
}

.preset-tag.active {
  background: rgba(79, 172, 254, 0.1);
  border-color: #4facfe;
  color: #4facfe;
}

.size-options,
.scale-options {
  margin-top: 16px;
  padding: 16px;
  background: #f8fafc;
  border-radius: 12px;
}

.size-input-group {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.size-input-item {
  flex: 1;
}

.size-input-item label {
  display: block;
  font-size: 13px;
  color: #64748b;
  margin-bottom: 6px;
}

.scale-info {
  margin-top: 12px;
  text-align: center;
  font-size: 14px;
  color: #4facfe;
  font-weight: 500;
}

.preview-info {
  margin-bottom: 20px;
  padding: 16px;
  background: linear-gradient(135deg, rgba(79, 172, 254, 0.05) 0%, rgba(0, 242, 254, 0.05) 100%);
  border-radius: 12px;
  border: 1px solid rgba(79, 172, 254, 0.2);
}

.preview-info-label {
  font-size: 13px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 8px;
}

.preview-info-row {
  display: flex;
  justify-content: space-between;
  padding: 4px 0;
  font-size: 13px;
  color: #64748b;
}

.highlight {
  color: #4facfe;
  font-weight: 500;
}

.highlight-warning {
  color: #f59e0b;
}

.compress-btn {
  height: 52px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 14px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border: none;
  box-shadow: 0 4px 15px rgba(79, 172, 254, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.compress-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(79, 172, 254, 0.4);
}

.compress-btn svg {
  width: 20px;
  height: 20px;
}

.result-section {
  margin-top: 32px;
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f1f5f9;
}

.result-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #1e293b;
}

.result-stats {
  display: flex;
  gap: 32px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.stat-label {
  font-size: 12px;
  color: #94a3b8;
}

.stat-value {
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
}

.stat-value.compression {
  color: #ef4444;
}

.stat-value.compression.good {
  color: #22c55e;
}

.stat-value.saved {
  color: #4facfe;
}

.result-preview {
  display: flex;
  align-items: stretch;
  gap: 24px;
  margin-bottom: 24px;
}

.preview-card {
  flex: 1;
  background: #f8fafc;
  border-radius: 12px;
  overflow: hidden;
}

.preview-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: linear-gradient(135deg, rgba(79, 172, 254, 0.05) 0%, rgba(0, 242, 254, 0.05) 100%);
}

.preview-label {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
}

.preview-size {
  font-size: 13px;
  color: #4facfe;
  font-weight: 500;
}

.preview-image-wrapper {
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
}

.preview-image-wrapper img {
  max-width: 100%;
  max-height: 200px;
  object-fit: contain;
  border-radius: 8px;
}

.preview-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  color: #cbd5e1;
}

.preview-divider svg {
  width: 24px;
  height: 24px;
}

.result-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
}

.download-btn {
  height: 48px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 12px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border: none;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 32px;
}

.download-btn svg {
  width: 20px;
  height: 20px;
}

@media (max-width: 1200px) {
  .compressor-layout {
    flex-direction: column;
  }

  .settings-section {
    width: 100%;
  }

  .result-stats {
    gap: 16px;
  }
}

@media (max-width: 768px) {
  .result-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .result-stats {
    width: 100%;
    flex-wrap: wrap;
    justify-content: space-between;
  }

  .stat-item {
    align-items: flex-start;
  }

  .result-preview {
    flex-direction: column;
  }

  .preview-divider {
    transform: rotate(90deg);
    height: 40px;
    width: auto;
  }
}
</style>
