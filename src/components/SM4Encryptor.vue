<template>
  <div class="sm4-container">
    <a-card :bordered="false" class="sm4-card">
      <template #title>
        <div class="card-title">
          <div class="title-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M7 11V7a5 5 0 0110 0v4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="title-text">
            <span>国密SM4加密解密</span>
            <span class="title-subtitle">分组密码算法 - 对称加密</span>
          </div>
        </div>
      </template>

      <a-tabs v-model:activeKey="activeTab" type="card">
        <a-tab-pane key="encrypt" title="加密">
          <a-card :bordered="false" class="section-card">
            <template #title>
              <div class="section-title">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span>SM4加密配置</span>
              </div>
            </template>
            <a-form :model="{}" layout="vertical">
              <a-row :gutter="[16, 0]">
                <a-col :xs="24" :md="12">
                  <a-form-item label="加密内容">
                    <a-textarea
                      v-model="encryptPlaintext"
                      placeholder="请输入需要加密的明文内容"
                      :rows="4"
                      allow-clear
                    />
                  </a-form-item>
                </a-col>
                <a-col :xs="24" :md="12">
                  <a-form-item label="密钥 (16字节)">
                    <a-input
                      v-model="encryptKey"
                      placeholder="请输入密钥（32个十六进制字符，如：0123456789abcdeffedcba9876543210）"
                      allow-clear
                    />
                    <div class="form-hint">
                      密钥必须为32个十六进制字符（16字节）
                    </div>
                  </a-form-item>
                  <a-form-item>
                    <a-button size="small" @click="generateRandomKey">
                      生成随机密钥
                    </a-button>
                  </a-form-item>
                </a-col>
              </a-row>

              <a-divider>加密模式配置</a-divider>

              <a-row :gutter="[16, 0]">
                <a-col :xs="24" :md="8">
                  <a-form-item label="加密模式">
                    <a-select v-model="encryptMode">
                      <a-option value="ecb">ECB (电子密码本)</a-option>
                      <a-option value="cbc">CBC (密码分组链接)</a-option>
                    </a-select>
                  </a-form-item>
                </a-col>
                <a-col :xs="24" :md="8">
                  <a-form-item label="填充模式">
                    <a-select v-model="encryptPadding">
                      <a-option value="pkcs7">PKCS#7 Padding</a-option>
                      <a-option value="pkcs5">PKCS#5 Padding</a-option>
                      <a-option value="none">No Padding</a-option>
                    </a-select>
                  </a-form-item>
                </a-col>
                <a-col :xs="24" :md="8">
                  <a-form-item label="输出格式">
                    <a-radio-group v-model="encryptOutput">
                      <a-radio value="hex">十六进制 (HEX)</a-radio>
                      <a-radio value="array">字节数组</a-radio>
                    </a-radio-group>
                  </a-form-item>
                </a-col>
              </a-row>

              <a-row v-if="encryptMode === 'cbc'" :gutter="[16, 0]">
                <a-col :xs="24" :md="12">
                  <a-form-item label="初始化向量 (IV) - CBC模式必填">
                    <a-input
                      v-model="encryptIv"
                      placeholder="请输入IV（32个十六进制字符）"
                      allow-clear
                    />
                    <div class="form-hint">
                      IV必须为32个十六进制字符（16字节）
                    </div>
                  </a-form-item>
                </a-col>
                <a-col :xs="24" :md="12">
                  <a-form-item label=" ">
                    <a-button size="small" @click="generateRandomIv">
                      生成随机IV
                    </a-button>
                  </a-form-item>
                </a-col>
              </a-row>

              <a-form-item>
                <a-button type="primary" @click="doEncrypt" :loading="encrypting">
                  <template #icon>
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </template>
                  加密
                </a-button>
              </a-form-item>
            </a-form>

            <div v-if="encryptResult">
              <a-divider>加密结果</a-divider>
              <a-textarea
                :model-value="encryptResult"
                :rows="4"
                readonly
              />
              <a-space style="margin-top: 12px">
                <a-button type="primary" size="small" @click="copyToClipboard(encryptResult, '加密结果')">
                  复制结果
                </a-button>
                <a-button size="small" @click="switchToDecrypt">
                  去解密
                </a-button>
              </a-space>
            </div>
          </a-card>
        </a-tab-pane>

        <a-tab-pane key="decrypt" title="解密">
          <a-card :bordered="false" class="section-card">
            <template #title>
              <div class="section-title">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.267 15.393a.975.975 0 00-.8-.296.975.975 0 00-.8.296.982.982 0 00-.314.712c0 .27.107.526.314.712a.975.975 0 00.8.296.975.975 0 00.8-.296.982.982 0 00.314-.712v-.003a.982.982 0 00-.314-.709zM19 11h-1V7a6 6 0 00-12 0v4H5a1 1 0 00-1 1v8a1 1 0 001 1h14a1 1 0 001-1v-8a1 1 0 00-1-1zM9 7a3 3 0 016 0v4H9V7z" fill="currentColor"/>
                </svg>
                <span>SM4解密配置</span>
              </div>
            </template>
            <a-form :model="{}" layout="vertical">
              <a-row :gutter="[16, 0]">
                <a-col :xs="24" :md="12">
                  <a-form-item label="加密内容 (密文)">
                    <a-textarea
                      v-model="decryptCiphertext"
                      placeholder="请输入需要解密的密文（十六进制字符串）"
                      :rows="4"
                      allow-clear
                    />
                  </a-form-item>
                </a-col>
                <a-col :xs="24" :md="12">
                  <a-form-item label="密钥 (16字节)">
                    <a-input
                      v-model="decryptKey"
                      placeholder="请输入密钥（32个十六进制字符）"
                      allow-clear
                    />
                  </a-form-item>
                </a-col>
              </a-row>

              <a-divider>解密模式配置</a-divider>

              <a-row :gutter="[16, 0]">
                <a-col :xs="24" :md="8">
                  <a-form-item label="解密模式">
                    <a-select v-model="decryptMode">
                      <a-option value="ecb">ECB (电子密码本)</a-option>
                      <a-option value="cbc">CBC (密码分组链接)</a-option>
                    </a-select>
                  </a-form-item>
                </a-col>
                <a-col :xs="24" :md="8">
                  <a-form-item label="填充模式">
                    <a-select v-model="decryptPadding">
                      <a-option value="pkcs7">PKCS#7 Padding</a-option>
                      <a-option value="pkcs5">PKCS#5 Padding</a-option>
                      <a-option value="none">No Padding</a-option>
                    </a-select>
                  </a-form-item>
                </a-col>
                <a-col :xs="24" :md="8">
                  <a-form-item label="输入格式">
                    <a-radio-group v-model="decryptInput">
                      <a-radio value="hex">十六进制 (HEX)</a-radio>
                      <a-radio value="array">字节数组</a-radio>
                    </a-radio-group>
                  </a-form-item>
                </a-col>
              </a-row>

              <a-row v-if="decryptMode === 'cbc'" :gutter="[16, 0]">
                <a-col :xs="24" :md="24">
                  <a-form-item label="初始化向量 (IV) - CBC模式必填">
                    <a-input
                      v-model="decryptIv"
                      placeholder="请输入IV（32个十六进制字符）"
                      allow-clear
                    />
                  </a-form-item>
                </a-col>
              </a-row>

              <a-form-item>
                <a-button type="primary" @click="doDecrypt" :loading="decrypting">
                  <template #icon>
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12.267 15.393a.975.975 0 00-.8-.296.975.975 0 00-.8.296.982.982 0 00-.314.712c0 .27.107.526.314.712a.975.975 0 00.8.296.975.975 0 00.8-.296.982.982 0 00.314-.712v-.003a.982.982 0 00-.314-.709zM19 11h-1V7a6 6 0 00-12 0v4H5a1 1 0 00-1 1v8a1 1 0 001 1h14a1 1 0 001-1v-8a1 1 0 00-1-1zM9 7a3 3 0 016 0v4H9V7z" fill="currentColor"/>
                    </svg>
                  </template>
                  解密
                </a-button>
              </a-form-item>
            </a-form>

            <div v-if="decryptResult">
              <a-divider>解密结果</a-divider>
              <a-textarea
                :model-value="decryptResult"
                :rows="4"
                readonly
              />
              <a-space style="margin-top: 12px">
                <a-button type="primary" size="small" @click="copyToClipboard(decryptResult, '解密结果')">
                  复制结果
                </a-button>
              </a-space>
            </div>
          </a-card>
        </a-tab-pane>

        <a-tab-pane key="intro" title="算法介绍">
          <a-card :bordered="false" class="section-card">
            <template #title>
              <div class="section-title">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span>SM4算法介绍</span>
              </div>
            </template>
            <a-descriptions :column="1" bordered>
              <a-descriptions-item label="算法类型">
                对称分组密码算法（块密码）
              </a-descriptions-item>
              <a-descriptions-item label="标准来源">
                GM/T 0002-2012 《SM4分组密码算法》
              </a-descriptions-item>
              <a-descriptions-item label="安全强度">
                128位密钥，128位分组长度，安全强度相当于AES-128
              </a-descriptions-item>
              <a-descriptions-item label="核心参数">
                <ul class="intro-list">
                  <li><strong>分组长度</strong>：128位（16字节）</li>
                  <li><strong>密钥长度</strong>：128位（16字节，32个十六进制字符）</li>
                  <li><strong>轮密钥数</strong>：32个轮密钥</li>
                  <li><strong>迭代轮数</strong>：32轮非线性迭代</li>
                </ul>
              </a-descriptions-item>
              <a-descriptions-item label="支持的加密模式">
                <ul class="intro-list">
                  <li><strong>ECB</strong> (Electronic Codebook)：电子密码本模式，每个分组独立加密</li>
                  <li><strong>CBC</strong> (Cipher Block Chaining)：密码分组链接模式，每个分组与前一分组相关（需要IV）</li>
                </ul>
              </a-descriptions-item>
              <a-descriptions-item label="填充模式说明">
                <ul class="intro-list">
                  <li><strong>PKCS#7</strong>：标准填充，填充值为填充字节数（最常用）</li>
                  <li><strong>PKCS#5</strong>：与PKCS#7类似，通常用于8字节块大小</li>
                  <li><strong>No Padding</strong>：不填充，数据长度必须为16字节的整数倍</li>
                </ul>
              </a-descriptions-item>
              <a-descriptions-item label="初始化向量 (IV) 说明">
                <ul class="intro-list">
                  <li>IV用于CBC模式</li>
                  <li>长度必须为16字节（32个十六进制字符）</li>
                  <li>IV不需要保密，但必须是随机的或唯一的</li>
                  <li>相同的IV和密钥加密相同的明文会产生相同的密文</li>
                  <li>解密时需要使用与加密时相同的IV</li>
                </ul>
              </a-descriptions-item>
              <a-descriptions-item label="应用场景">
                <ul class="intro-list">
                  <li>数据加密存储</li>
                  <li>网络传输加密</li>
                  <li>VPN隧道加密</li>
                  <li>无线局域网安全</li>
                  <li>金融IC卡应用</li>
                  <li>电子政务系统</li>
                </ul>
              </a-descriptions-item>
              <a-descriptions-item label="优势特点">
                <ul class="intro-list">
                  <li>设计安全，抗差分和线性密码分析</li>
                  <li>软硬件实现效率高</li>
                  <li>国产自主可控，符合等保要求</li>
                  <li>广泛应用于金融、政务等领域</li>
                  <li>与AES算法安全强度相当</li>
                </ul>
              </a-descriptions-item>
            </a-descriptions>
          </a-card>
        </a-tab-pane>
      </a-tabs>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Message } from '@arco-design/web-vue'
import smCrypto from 'sm-crypto'

const sm4 = smCrypto.sm4

const activeTab = ref('encrypt')

const encryptPlaintext = ref('')
const encryptKey = ref('')
const encryptMode = ref<'ecb' | 'cbc'>('ecb')
const encryptPadding = ref<'pkcs7' | 'pkcs5' | 'none'>('pkcs7')
const encryptOutput = ref<'hex' | 'array'>('hex')
const encryptIv = ref('')
const encrypting = ref(false)
const encryptResult = ref('')

const decryptCiphertext = ref('')
const decryptKey = ref('')
const decryptMode = ref<'ecb' | 'cbc'>('ecb')
const decryptPadding = ref<'pkcs7' | 'pkcs5' | 'none'>('pkcs7')
const decryptInput = ref<'hex' | 'array'>('hex')
const decryptIv = ref('')
const decrypting = ref(false)
const decryptResult = ref('')

function generateRandomBytes(length: number): string {
  const bytes = new Uint8Array(length)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

function generateRandomKey() {
  encryptKey.value = generateRandomBytes(16)
  Message.success('随机密钥已生成')
}

function generateRandomIv() {
  encryptIv.value = generateRandomBytes(16)
  Message.success('随机IV已生成')
}

function copyToClipboard(text: string, name: string) {
  navigator.clipboard.writeText(text).then(() => {
    Message.success(`${name}已复制到剪贴板`)
  }).catch(() => {
    Message.error('复制失败')
  })
}

function doEncrypt() {
  if (!encryptPlaintext.value) {
    Message.warning('请输入加密内容')
    return
  }
  if (!encryptKey.value) {
    Message.warning('请输入密钥')
    return
  }
  if (encryptKey.value.length !== 32) {
    Message.warning('密钥必须为32个十六进制字符（16字节）')
    return
  }
  if (encryptMode.value === 'cbc' && !encryptIv.value) {
    Message.warning('CBC模式下请输入IV')
    return
  }
  if (encryptMode.value === 'cbc' && encryptIv.value.length !== 32) {
    Message.warning('IV必须为32个十六进制字符（16字节）')
    return
  }

  encrypting.value = true
  try {
    const options: any = {
      mode: encryptMode.value,
      padding: encryptPadding.value
    }

    if (encryptMode.value === 'cbc' && encryptIv.value) {
      options.iv = encryptIv.value
    }

    if (encryptOutput.value === 'array') {
      options.output = 'array'
    }

    const result = sm4.encrypt(encryptPlaintext.value, encryptKey.value, options)
    
    if (Array.isArray(result)) {
      encryptResult.value = JSON.stringify(result)
    } else {
      encryptResult.value = result
    }
    Message.success('加密成功')
  } catch (error) {
    Message.error('加密失败: ' + (error as Error).message)
  } finally {
    encrypting.value = false
  }
}

function doDecrypt() {
  if (!decryptCiphertext.value) {
    Message.warning('请输入密文')
    return
  }
  if (!decryptKey.value) {
    Message.warning('请输入密钥')
    return
  }
  if (decryptKey.value.length !== 32) {
    Message.warning('密钥必须为32个十六进制字符（16字节）')
    return
  }
  if (decryptMode.value === 'cbc' && !decryptIv.value) {
    Message.warning('CBC模式下请输入IV')
    return
  }
  if (decryptMode.value === 'cbc' && decryptIv.value.length !== 32) {
    Message.warning('IV必须为32个十六进制字符（16字节）')
    return
  }

  decrypting.value = true
  try {
    const options: any = {
      mode: decryptMode.value,
      padding: decryptPadding.value
    }

    if (decryptMode.value === 'cbc' && decryptIv.value) {
      options.iv = decryptIv.value
    }

    let ciphertext: string | number[] = decryptCiphertext.value
    if (decryptInput.value === 'array') {
      try {
        ciphertext = JSON.parse(decryptCiphertext.value)
      } catch {
        Message.error('字节数组格式无效')
        return
      }
    }

    const result = sm4.decrypt(ciphertext, decryptKey.value, options)
    
    if (Array.isArray(result)) {
      decryptResult.value = JSON.stringify(result)
    } else {
      decryptResult.value = result
    }
    Message.success('解密成功')
  } catch (error) {
    Message.error('解密失败: ' + (error as Error).message)
  } finally {
    decrypting.value = false
  }
}

function switchToDecrypt() {
  activeTab.value = 'decrypt'
  decryptCiphertext.value = encryptResult.value
  decryptInput.value = encryptOutput.value === 'array' ? 'array' : 'hex'
  decryptKey.value = encryptKey.value
  decryptMode.value = encryptMode.value
  decryptPadding.value = encryptPadding.value
  if (encryptMode.value === 'cbc') {
    decryptIv.value = encryptIv.value
  }
  Message.info('已切换到解密模式，加密结果和参数已带入')
}
</script>

<style scoped>
.sm4-container {
  padding: 0;
}

.sm4-card {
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
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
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
  color: #10b981;
  font-weight: 500;
}

.section-card {
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.02) 0%, rgba(5, 150, 105, 0.02) 100%);
  border-radius: 12px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #1e293b;
  font-weight: 600;
}

.section-title svg {
  width: 18px;
  height: 18px;
  color: #10b981;
}

.form-hint {
  font-size: 12px;
  color: #64748b;
  margin-top: 4px;
}

.intro-list {
  margin: 0;
  padding-left: 20px;
}

.intro-list li {
  margin: 4px 0;
}
</style>
