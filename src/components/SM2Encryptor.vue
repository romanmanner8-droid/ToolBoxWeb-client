<template>
  <div class="sm2-container">
    <a-card :bordered="false" class="sm2-card">
      <template #title>
        <div class="card-title">
          <div class="title-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="title-text">
            <span>国密SM2加密解密</span>
            <span class="title-subtitle">基于椭圆曲线密码算法的非对称加密</span>
          </div>
        </div>
      </template>

      <a-tabs v-model:activeKey="activeTab" type="card">
        <a-tab-pane key="keypair" title="密钥管理">
          <a-row :gutter="[16, 16]">
            <a-col :span="24">
              <a-card :bordered="false" class="section-card">
                <template #title>
                  <div class="section-title">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>生成密钥对</span>
                  </div>
                </template>
                <a-space direction="vertical" :size="16" style="width: 100%">
                  <a-form :model="{}" layout="vertical">
                    <a-form-item>
                      <a-button type="primary" @click="generateKeyPair" :loading="generating">
                        <template #icon>
                          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                          </svg>
                        </template>
                        生成密钥对
                      </a-button>
                    </a-form-item>
                  </a-form>

                  <div v-if="privateKey && publicKey">
                    <a-divider>生成结果</a-divider>
                    <a-row :gutter="[16, 16]">
                      <a-col :span="24">
                        <a-descriptions :column="1" bordered size="small">
                          <a-descriptions-item label="私钥 (32字节HEX)">
                            <div class="key-display">
                              <a-input-textarea
                                :value="privateKey"
                                :rows="3"
                                readonly
                              />
                              <a-space style="margin-top: 8px">
                                <a-button size="small" @click="copyToClipboard(privateKey, '私钥')">
                                  复制私钥
                                </a-button>
                                <a-button size="small" @click="saveKeyPair">
                                  保存到本地
                                </a-button>
                              </a-space>
                            </div>
                          </a-descriptions-item>
                          <a-descriptions-item label="公钥 (65字节HEX)">
                            <div class="key-display">
                              <a-input-textarea
                                :value="publicKey"
                                :rows="2"
                                readonly
                              />
                              <a-space style="margin-top: 8px">
                                <a-button size="small" @click="copyToClipboard(publicKey, '公钥')">
                                  复制公钥
                                </a-button>
                              </a-space>
                            </div>
                          </a-descriptions-item>
                        </a-descriptions>
                      </a-col>
                    </a-row>
                  </div>
                </a-space>
              </a-card>
            </a-col>

            <a-col :span="24">
              <a-card :bordered="false" class="section-card">
                <template #title>
                  <div class="section-title">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>已保存的密钥对</span>
                  </div>
                </template>
                <div v-if="savedKeyPairs.length > 0">
                  <a-list
                    :data-source="savedKeyPairs"
                    :pagination="{ pageSize: 3, size: 'small' }"
                    size="small"
                  >
                    <template #renderItem="{ item, index }">
                      <a-list-item>
                        <a-list-item-meta
                          :title="`密钥对 #${index + 1}`"
                          :description="`创建时间: ${item.createdAt}`"
                        />
                        <template #actions>
                          <a-button size="small" type="text" @click="loadKeyPair(item)">
                            加载
                          </a-button>
                          <a-button size="small" type="text" status="danger" @click="deleteKeyPair(index)">
                            删除
                          </a-button>
                        </template #actions>
                      </a-list-item>
                    </template>
                  </a-list>
                </div>
                <a-empty v-else description="暂无保存的密钥对" />
              </a-card>
            </a-col>
          </a-row>
        </a-tab-pane>

        <a-tab-pane key="encrypt" title="加密">
          <a-card :bordered="false" class="section-card">
            <template #title>
              <div class="section-title">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span>SM2加密</span>
              </div>
            </template>
            <a-form :model="{}" layout="vertical">
              <a-form-item label="公钥">
                <a-input-textarea
                  v-model="encryptPublicKey"
                  placeholder="请输入公钥（可从密钥管理页面复制）"
                  :rows="2"
                  allow-clear
                />
                <div class="form-hint">
                  <a-button type="text" size="small" @click="useCurrentPublicKey">
                    使用当前公钥
                  </a-button>
                </div>
              </a-form-item>
              <a-form-item label="加密内容">
                <a-input-textarea
                  v-model="encryptPlaintext"
                  placeholder="请输入需要加密的内容"
                  :rows="4"
                  allow-clear
                />
              </a-form-item>
              <a-form-item label="加密模式">
                <a-radio-group v-model="encryptMode">
                  <a-radio :value="0">C1C3C2 (新标准)</a-radio>
                  <a-radio :value="1">C1C2C3 (旧标准)</a-radio>
                </a-radio-group>
              </a-form-item>
              <a-form-item>
                <a-button type="primary" @click="doEncrypt" :loading="encrypting">
                  加密
                </a-button>
              </a-form-item>
            </a-form>

            <div v-if="encryptResult">
              <a-divider>加密结果</a-divider>
              <a-input-textarea
                :value="encryptResult"
                :rows="4"
                readonly
              />
              <a-space style="margin-top: 12px">
                <a-button type="primary" size="small" @click="copyToClipboard(encryptResult, '加密结果')">
                  复制结果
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
                <span>SM2解密</span>
              </div>
            </template>
            <a-form :model="{}" layout="vertical">
              <a-form-item label="私钥">
                <a-input-textarea
                  v-model="decryptPrivateKey"
                  placeholder="请输入私钥"
                  :rows="2"
                  allow-clear
                />
                <div class="form-hint">
                  <a-button type="text" size="small" @click="useCurrentPrivateKey">
                    使用当前私钥
                  </a-button>
                </div>
              </a-form-item>
              <a-form-item label="加密内容 (密文)">
                <a-input-textarea
                  v-model="decryptCiphertext"
                  placeholder="请输入需要解密的密文（HEX格式）"
                  :rows="4"
                  allow-clear
                />
              </a-form-item>
              <a-form-item label="解密模式">
                <a-radio-group v-model="decryptMode">
                  <a-radio :value="0">C1C3C2 (新标准)</a-radio>
                  <a-radio :value="1">C1C2C3 (旧标准)</a-radio>
                </a-radio-group>
              </a-form-item>
              <a-form-item>
                <a-button type="primary" @click="doDecrypt" :loading="decrypting">
                  解密
                </a-button>
              </a-form-item>
            </a-form>

            <div v-if="decryptResult">
              <a-divider>解密结果</a-divider>
              <a-input-textarea
                :value="decryptResult"
                :rows="3"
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
                <span>SM2算法介绍</span>
              </div>
            </template>
            <a-descriptions :column="1" bordered>
              <a-descriptions-item label="算法类型">
                非对称加密算法（公钥密码算法）
              </a-descriptions-item>
              <a-descriptions-item label="标准来源">
                GM/T 0003.1-2012 《SM2椭圆曲线公钥密码算法 第1部分：总则》
              </a-descriptions-item>
              <a-descriptions-item label="安全强度">
                基于256位素数域椭圆曲线，安全强度相当于RSA 3072位
              </a-descriptions-item>
              <a-descriptions-item label="密钥长度">
                <ul class="intro-list">
                  <li>私钥：256位（32字节HEX，64个字符）</li>
                  <li>公钥：未压缩65字节（04开头，130个HEX字符）</li>
                </ul>
              </a-descriptions-item>
              <a-descriptions-item label="主要功能">
                <ul class="intro-list">
                  <li><strong>加密解密</strong>：使用公钥加密，私钥解密</li>
                  <li><strong>数字签名</strong>：使用私钥签名，公钥验签（注：当前gm-crypto库未提供此API）</li>
                  <li><strong>密钥交换</strong>：双方协商生成共享密钥</li>
                </ul>
              </a-descriptions-item>
              <a-descriptions-item label="应用场景">
                <ul class="intro-list">
                  <li>身份认证与访问控制</li>
                  <li>电子签章与数字签名</li>
                  <li>数据加密传输</li>
                  <li>金融支付安全</li>
                  <li>物联网设备认证</li>
                </ul>
              </a-descriptions-item>
              <a-descriptions-item label="加密模式说明">
                <ul class="intro-list">
                  <li><strong>C1C3C2 (新标准)</strong>：密文结构为：椭圆曲线点C1 + 哈希值C3 + 密文C2</li>
                  <li><strong>C1C2C3 (旧标准)</strong>：密文结构为：椭圆曲线点C1 + 密文C2 + 哈希值C3</li>
                </ul>
              </a-descriptions-item>
              <a-descriptions-item label="优势特点">
                <ul class="intro-list">
                  <li>密钥长度短，安全强度高</li>
                  <li>计算速度快，适合移动端</li>
                  <li>国产自主可控，符合等保要求</li>
                  <li>广泛应用于金融、政务等领域</li>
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
import { ref, onMounted } from 'vue'
import { Message } from '@arco-design/web-vue'
import { SM2 } from 'gm-crypto'

const activeTab = ref('keypair')

const privateKey = ref('')
const publicKey = ref('')
const savedKeyPairs = ref<{ privateKey: string; publicKey: string; createdAt: string }[]>([])
const generating = ref(false)

const encryptPublicKey = ref('')
const encryptPlaintext = ref('')
const encryptMode = ref<number>(0)
const encrypting = ref(false)
const encryptResult = ref('')

const decryptPrivateKey = ref('')
const decryptCiphertext = ref('')
const decryptMode = ref<number>(0)
const decrypting = ref(false)
const decryptResult = ref('')

const STORAGE_KEY = 'toolbox_sm2_keypairs'

function loadSavedKeyPairs() {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    savedKeyPairs.value = JSON.parse(stored)
  }
}

function generateKeyPair() {
  generating.value = true
  try {
    const keyPair = SM2.generateKeyPair()
    privateKey.value = keyPair.privateKey
    publicKey.value = keyPair.publicKey
    Message.success('密钥对生成成功')
  } catch (error) {
    Message.error('密钥对生成失败: ' + (error as Error).message)
  } finally {
    generating.value = false
  }
}

function saveKeyPair() {
  if (!privateKey.value || !publicKey.value) {
    Message.warning('没有可保存的密钥对')
    return
  }
  const keyPair = {
    privateKey: privateKey.value,
    publicKey: publicKey.value,
    createdAt: new Date().toLocaleString('zh-CN')
  }
  savedKeyPairs.value.unshift(keyPair)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(savedKeyPairs.value))
  Message.success('密钥对已保存到本地')
}

function loadKeyPair(item: { privateKey: string; publicKey: string; createdAt: string }) {
  privateKey.value = item.privateKey
  publicKey.value = item.publicKey
  Message.success('密钥对已加载')
}

function deleteKeyPair(index: number) {
  savedKeyPairs.value.splice(index, 1)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(savedKeyPairs.value))
  Message.success('密钥对已删除')
}

function copyToClipboard(text: string, name: string) {
  navigator.clipboard.writeText(text).then(() => {
    Message.success(`${name}已复制到剪贴板`)
  }).catch(() => {
    Message.error('复制失败')
  })
}

function useCurrentPublicKey() {
  if (publicKey.value) {
    encryptPublicKey.value = publicKey.value
    Message.success('已使用当前公钥')
  } else {
    Message.warning('当前没有可用的公钥')
  }
}

function useCurrentPrivateKey() {
  if (privateKey.value) {
    decryptPrivateKey.value = privateKey.value
    Message.success('已使用当前私钥')
  } else {
    Message.warning('当前没有可用的私钥')
  }
}

function doEncrypt() {
  if (!encryptPublicKey.value) {
    Message.warning('请输入公钥')
    return
  }
  if (!encryptPlaintext.value) {
    Message.warning('请输入加密内容')
    return
  }
  encrypting.value = true
  try {
    encryptResult.value = SM2.encrypt(encryptPlaintext.value, encryptPublicKey.value, {
      inputEncoding: 'utf8',
      outputEncoding: 'hex',
      mode: encryptMode.value
    } as any)
    Message.success('加密成功')
  } catch (error) {
    Message.error('加密失败: ' + (error as Error).message)
  } finally {
    encrypting.value = false
  }
}

function doDecrypt() {
  if (!decryptPrivateKey.value) {
    Message.warning('请输入私钥')
    return
  }
  if (!decryptCiphertext.value) {
    Message.warning('请输入密文')
    return
  }
  decrypting.value = true
  try {
    decryptResult.value = SM2.decrypt(decryptCiphertext.value, decryptPrivateKey.value, {
      inputEncoding: 'hex',
      outputEncoding: 'utf8',
      mode: decryptMode.value
    } as any)
    Message.success('解密成功')
  } catch (error) {
    Message.error('解密失败: ' + (error as Error).message)
  } finally {
    decrypting.value = false
  }
}

onMounted(() => {
  loadSavedKeyPairs()
})
</script>

<style scoped>
.sm2-container {
  padding: 0;
}

.sm2-card {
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
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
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
  color: #6366f1;
  font-weight: 500;
}

.section-card {
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.02) 0%, rgba(139, 92, 246, 0.02) 100%);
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
  color: #6366f1;
}

.key-display {
  width: 100%;
}

.form-hint {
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
