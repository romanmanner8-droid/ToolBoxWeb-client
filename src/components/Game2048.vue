<template>
  <div class="game2048-container">
    <div class="page-header">
      <div class="header-left">
        <div class="title-icon game-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" stroke-width="2"/>
            <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" stroke-width="2"/>
            <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" stroke-width="2"/>
            <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" stroke-width="2"/>
          </svg>
        </div>
        <div class="header-text">
          <h2>2048 小游戏</h2>
          <p class="header-desc">经典数字益智游戏，挑战你的策略思维</p>
        </div>
      </div>
      <div class="header-right">
        <a-space>
          <a-button @click="showInviteModal" size="small">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="14" height="14">
              <path d="M8.684 13.5C9.875 12.567 10.871 11.44 11.581 10.163C12.652 11.334 14.217 12.143 16 12.5C18.178 12.923 20 11.354 20 9.5C20 7.646 18.178 6.077 16 6.5C14.217 6.857 12.652 7.666 11.581 8.837C10.871 7.56 9.875 6.433 8.684 5.5C8.308 5.156 7.833 5 7.33 5C5.845 5 4.675 5.843 4.675 7C4.675 7.543 4.891 8.054 5.276 8.48C6.095 9.231 6.987 10.008 7.831 10.72C6.987 11.432 6.095 12.209 5.276 12.96C4.891 13.386 4.675 13.897 4.675 14.44C4.675 15.597 5.845 16.444 7.33 16.444C7.833 16.444 8.308 16.288 8.684 15.944Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>邀请好友</span>
          </a-button>
        </a-space>
      </div>
    </div>

    <a-row :gutter="16">
      <a-col :xs="24" :md="10" :lg="8">
        <a-card :bordered="false" class="score-card">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" stroke="currentColor" stroke-width="2"/>
                <path d="M12 6V12L16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>游戏统计</span>
            </div>
          </template>

          <div class="score-display">
            <div class="score-item current-score">
              <div class="score-label">当前分数</div>
              <div class="score-value">{{ score }}</div>
            </div>
            <div class="score-item best-score">
              <div class="score-label">最高分数</div>
              <div class="score-value">{{ bestScore }}</div>
            </div>
          </div>

          <div class="game-actions" style="margin-top: 16px">
            <a-space size="small" style="width: 100%; justify-content: center">
              <a-button type="primary" @click="startNewGame" size="medium">
                新游戏
              </a-button>
              <a-button @click="undoMove" :disabled="!canUndo" size="medium">
                撤销
              </a-button>
            </a-space>
          </div>
        </a-card>

        <a-card :bordered="false" class="tip-card" style="margin-top: 16px">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" stroke-width="2"/>
                <path d="M12 16V12M12 8H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>游戏玩法</span>
            </div>
          </template>

          <div class="usage-tips">
            <a-timeline :mode="simple" size="small">
              <a-timeline-item label="Step 1" dot-color="#3b82f6">
                <div class="tip-item">
                  <strong>移动方块</strong>
                  <p>使用键盘方向键（↑↓←→）或在触屏设备上滑动屏幕，所有方块会向同一方向移动。当方块碰到边界或其他方块时停止移动。</p>
                </div>
              </a-timeline-item>
              <a-timeline-item label="Step 2" dot-color="#10b981">
                <div class="tip-item">
                  <strong>合并相同数字</strong>
                  <p>当两个数值相同的方块在移动过程中碰撞时，它们会合并成一个数值翻倍的新方块。例如：2+2=4，4+4=8，以此类推。每次合并都会获得分数，数值越大，分数越多。</p>
                </div>
              </a-timeline-item>
              <a-timeline-item label="Step 3" dot-color="#f59e0b">
                <div class="tip-item">
                  <strong>高分技巧</strong>
                  <p>尽量保持最大的方块固定在角落（通常是右下角），按照从大到小的顺序排列成蛇形。避免让小方块分散在各个角落，尽量保持棋盘整洁。每一步移动前考虑下一步可能的移动方向。</p>
                </div>
              </a-timeline-item>
              <a-timeline-item label="Step 4" dot-color="#8b5cf6">
                <div class="tip-item">
                  <strong>达到 2048</strong>
                  <p>成功合成 2048 方块即可获胜！但游戏不会结束，您可以继续挑战更高的数字（4096、8192 等），追求更高的分数记录。</p>
                </div>
              </a-timeline-item>
              <a-timeline-item label="Step 5" dot-color="#ef4444">
                <div class="tip-item">
                  <strong>游戏结束</strong>
                  <p>当棋盘上没有空格子，且相邻的方块都无法合并时，游戏结束。此时您的分数会被记录到历史记录中。点击新游戏按钮开始新的一局。</p>
                </div>
              </a-timeline-item>
            </a-timeline>
          </div>
        </a-card>
      </a-col>

      <a-col :xs="24" :md="14" :lg="16">
        <a-card :bordered="false" class="game-card">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                <path d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M14 2V8H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>游戏区域</span>
              <a-tag v-if="gameOver" color="red">游戏结束</a-tag>
              <a-tag v-else-if="gameWon" color="green">恭喜获胜</a-tag>
            </div>
          </template>

          <div class="game-container" ref="gameContainerRef" @touchstart="handleTouchStart" @touchmove="handleTouchMove" @touchend="handleTouchEnd">
            <div class="game-board">
              <div
                v-for="(row, rowIndex) in board"
                :key="rowIndex"
                class="board-row"
              >
                <div
                  v-for="(cell, colIndex) in row"
                  :key="`${rowIndex}-${colIndex}`"
                  class="board-cell"
                  :class="`tile-${cell}`"
                >
                  <span v-if="cell !== 0">{{ cell }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="control-hint" style="margin-top: 16px; text-align: center; color: #64748b; font-size: 13px">
            使用键盘 <kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd> 方向键控制，或滑动屏幕
          </div>
        </a-card>

        <a-card :bordered="false" class="history-card" style="margin-top: 16px">
          <template #title>
            <div class="card-title">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
                <path d="M12 8V12L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>历史记录</span>
              <a-tag color="arcoblue" size="small">{{ historyRecords.length }} 条</a-tag>
            </div>
          </template>

          <div v-if="historyRecords.length === 0" class="empty-history">
            <p>暂无游戏记录，开始游戏吧！</p>
          </div>

          <a-table
            v-else
            :columns="historyColumns"
            :data="historyRecords"
            :pagination="{ pageSize: 5, showSizeChanger: false }"
            size="small"
          >
            <template #result="{ record }">
              <a-tag :color="record.won ? 'green' : 'orange'">
                {{ record.won ? '获胜' : '结束' }}
              </a-tag>
            </template>
          </a-table>
        </a-card>
      </a-col>
    </a-row>

    <a-modal
      v-model:visible="gameOverModalVisible"
      title="游戏结束"
      :footer="false"
      width="400px"
    >
      <div class="modal-content">
        <div class="game-over-icon">
          <svg v-if="gameWon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" stroke="#10b981" stroke-width="2"/>
            <path d="M9 12L11 14L15 10" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="#ef4444" stroke-width="2"/>
            <path d="M15 9L9 15M9 9L15 15" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <h3 class="game-over-title">{{ gameWon ? '恭喜获胜！' : '游戏结束' }}</h3>
        <p class="game-over-score">最终得分：<span>{{ score }}</span></p>
        <p class="game-over-best" v-if="score >= bestScore && score > 0">
          🎉 新纪录！
        </p>
        <div class="modal-actions" style="margin-top: 20px; justify-content: center; display: flex; gap: 12px">
          <a-button size="medium" @click="gameOverModalVisible = false">关闭</a-button>
          <a-button type="primary" size="medium" @click="startNewGame; gameOverModalVisible = false">再来一局</a-button>
        </div>
      </div>
    </a-modal>

    <a-modal
      v-model:visible="inviteModalVisible"
      title="邀请好友"
      :footer="false"
      width="450px"
    >
      <div class="modal-content">
        <div class="invite-info">
          <div class="invite-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.684 13.5C9.875 12.567 10.871 11.44 11.581 10.163C12.652 11.334 14.217 12.143 16 12.5C18.178 12.923 20 11.354 20 9.5C20 7.646 18.178 6.077 16 6.5C14.217 6.857 12.652 7.666 11.581 8.837C10.871 7.56 9.875 6.433 8.684 5.5C8.308 5.156 7.833 5 7.33 5C5.845 5 4.675 5.843 4.675 7C4.675 7.543 4.891 8.054 5.276 8.48C6.095 9.231 6.987 10.008 7.831 10.72C6.987 11.432 6.095 12.209 5.276 12.96C4.891 13.386 4.675 13.897 4.675 14.44C4.675 15.597 5.845 16.444 7.33 16.444C7.833 16.444 8.308 16.288 8.684 15.944Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <p>分享游戏链接，邀请好友一起来挑战 2048！</p>
        </div>

        <a-form layout="vertical" style="margin-top: 16px">
          <a-form-item label="邀请链接">
            <a-input-group>
              <a-input :model-value="inviteLink" readonly />
              <a-button type="primary" @click="copyInviteLink">
                复制链接
              </a-button>
            </a-input-group>
          </a-form-item>
        </a-form>

        <div class="modal-actions" style="margin-top: 20px; justify-content: flex-end; display: flex">
          <a-button size="medium" @click="inviteModalVisible = false">关闭</a-button>
        </div>
      </div>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { Message, type TableColumnData } from '@arco-design/web-vue'

interface GameState {
  board: number[][]
  score: number
  bestScore: number
  gameOver: boolean
  gameWon: boolean
}

interface HistoryRecord {
  id: number
  score: number
  date: string
  won: boolean
}

const STORAGE_KEY_GAME = 'toolbox_2048_game'
const STORAGE_KEY_HISTORY = 'toolbox_2048_history'
const STORAGE_KEY_BEST = 'toolbox_2048_best'

const BOARD_SIZE = 4

const board = ref<number[][]>([])
const score = ref(0)
const bestScore = ref(0)
const gameOver = ref(false)
const gameWon = ref(false)
const gameOverModalVisible = ref(false)
const inviteModalVisible = ref(false)
const inviteLink = ref('')

const previousBoard = ref<number[][] | null>(null)
const previousScore = ref(0)
const canUndo = ref(false)

const gameContainerRef = ref<HTMLElement | null>(null)
const touchStartX = ref(0)
const touchStartY = ref(0)

const historyRecords = ref<HistoryRecord[]>([])

const tileColors: Record<number, { bg: string; color: string }> = {
  0: { bg: '#cdc1b4', color: 'transparent' },
  2: { bg: '#eee4da', color: '#776e65' },
  4: { bg: '#ede0c8', color: '#776e65' },
  8: { bg: '#f2b179', color: '#f9f6f2' },
  16: { bg: '#f59563', color: '#f9f6f2' },
  32: { bg: '#f67c5f', color: '#f9f6f2' },
  64: { bg: '#f65e3b', color: '#f9f6f2' },
  128: { bg: '#edcf72', color: '#f9f6f2' },
  256: { bg: '#edcc61', color: '#f9f6f2' },
  512: { bg: '#edc850', color: '#f9f6f2' },
  1024: { bg: '#edc53f', color: '#f9f6f2' },
  2048: { bg: '#edc22e', color: '#f9f6f2' },
}

const historyColumns: TableColumnData[] = [
  {
    title: '排名',
    width: 80,
    align: 'center',
    render: ({ rowIndex }: any) => rowIndex + 1,
  },
  {
    title: '得分',
    dataIndex: 'score',
    width: 120,
    align: 'center',
  },
  {
    title: '结果',
    slotName: 'result',
    width: 100,
    align: 'center',
  },
  {
    title: '日期',
    dataIndex: 'date',
    width: 180,
  },
]

function createEmptyBoard(): number[][] {
  return Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(0))
}

function cloneBoard(b: number[][]): number[][] {
  return b.map(row => [...row])
}

function getEmptyCells(b: number[][]): { row: number; col: number }[] {
  const empty: { row: number; col: number }[] = []
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if (b[row][col] === 0) {
        empty.push({ row, col })
      }
    }
  }
  return empty
}

function addRandomTile(b: number[][]): void {
  const empty = getEmptyCells(b)
  if (empty.length === 0) return

  const { row, col } = empty[Math.floor(Math.random() * empty.length)]
  b[row][col] = Math.random() < 0.9 ? 2 : 4
}

function canMove(b: number[][]): boolean {
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if (b[row][col] === 0) return true
      if (col < BOARD_SIZE - 1 && b[row][col] === b[row][col + 1]) return true
      if (row < BOARD_SIZE - 1 && b[row][col] === b[row + 1][col]) return true
    }
  }
  return false
}

function slideAndMerge(row: number[]): { newRow: number[]; scoreGained: number } {
  let newRow = row.filter(x => x !== 0)
  let scoreGained = 0

  for (let i = 0; i < newRow.length - 1; i++) {
    if (newRow[i] === newRow[i + 1]) {
      newRow[i] *= 2
      scoreGained += newRow[i]
      newRow.splice(i + 1, 1)
    }
  }

  while (newRow.length < BOARD_SIZE) {
    newRow.push(0)
  }

  return { newRow, scoreGained }
}

function moveLeft(b: number[][]): { newBoard: number[][]; scoreGained: number; moved: boolean } {
  const newBoard = createEmptyBoard()
  let totalScore = 0
  let moved = false

  for (let row = 0; row < BOARD_SIZE; row++) {
    const { newRow, scoreGained } = slideAndMerge(b[row])
    newBoard[row] = newRow
    totalScore += scoreGained
    if (JSON.stringify(b[row]) !== JSON.stringify(newRow)) {
      moved = true
    }
  }

  return { newBoard, scoreGained: totalScore, moved }
}

function moveRight(b: number[][]): { newBoard: number[][]; scoreGained: number; moved: boolean } {
  const reversed = b.map(row => row.reverse())
  const { newBoard, scoreGained, moved } = moveLeft(reversed)
  return {
    newBoard: newBoard.map(row => row.reverse()),
    scoreGained,
    moved,
  }
}

function transpose(b: number[][]): number[][] {
  const transposed = createEmptyBoard()
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      transposed[col][row] = b[row][col]
    }
  }
  return transposed
}

function moveUp(b: number[][]): { newBoard: number[][]; scoreGained: number; moved: boolean } {
  const transposed = transpose(b)
  const { newBoard, scoreGained, moved } = moveLeft(transposed)
  return {
    newBoard: transpose(newBoard),
    scoreGained,
    moved,
  }
}

function moveDown(b: number[][]): { newBoard: number[][]; scoreGained: number; moved: boolean } {
  const transposed = transpose(b)
  const { newBoard, scoreGained, moved } = moveRight(transposed)
  return {
    newBoard: transpose(newBoard),
    scoreGained,
    moved,
  }
}

function checkWin(b: number[][]): boolean {
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if (b[row][col] === 2048) return true
    }
  }
  return false
}

function saveGameState(): void {
  const state: GameState = {
    board: board.value,
    score: score.value,
    bestScore: bestScore.value,
    gameOver: gameOver.value,
    gameWon: gameWon.value,
  }
  localStorage.setItem(STORAGE_KEY_GAME, JSON.stringify(state))
}

function loadGameState(): void {
  const saved = localStorage.getItem(STORAGE_KEY_GAME)
  if (saved) {
    try {
      const state: GameState = JSON.parse(saved)
      board.value = state.board
      score.value = state.score
      gameOver.value = state.gameOver
      gameWon.value = state.gameWon
    } catch {
      // ignore
    }
  }
}

function saveHistory(): void {
  localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(historyRecords.value))
}

function loadHistory(): void {
  const saved = localStorage.getItem(STORAGE_KEY_HISTORY)
  if (saved) {
    try {
      historyRecords.value = JSON.parse(saved)
    } catch {
      historyRecords.value = []
    }
  }
}

function saveBestScore(): void {
  localStorage.setItem(STORAGE_KEY_BEST, JSON.stringify(bestScore.value))
}

function loadBestScore(): void {
  const saved = localStorage.getItem(STORAGE_KEY_BEST)
  if (saved) {
    try {
      bestScore.value = JSON.parse(saved)
    } catch {
      bestScore.value = 0
    }
  }
}

function addHistoryRecord(won: boolean): void {
  const record: HistoryRecord = {
    id: Date.now(),
    score: score.value,
    date: new Date().toLocaleString('zh-CN'),
    won,
  }
  historyRecords.value.unshift(record)
  if (historyRecords.value.length > 50) {
    historyRecords.value.pop()
  }
  saveHistory()
}

function startNewGame(): void {
  if (score.value > 0 && !gameOver.value) {
    addHistoryRecord(gameWon.value)
  }

  previousBoard.value = null
  previousScore.value = 0
  canUndo.value = false

  board.value = createEmptyBoard()
  score.value = 0
  gameOver.value = false
  gameWon.value = false

  addRandomTile(board.value)
  addRandomTile(board.value)
  saveGameState()
}

function handleMove(direction: 'left' | 'right' | 'up' | 'down'): void {
  if (gameOver.value) return

  let result
  switch (direction) {
    case 'left':
      result = moveLeft(board.value)
      break
    case 'right':
      result = moveRight(board.value)
      break
    case 'up':
      result = moveUp(board.value)
      break
    case 'down':
      result = moveDown(board.value)
      break
  }

  if (result.moved) {
    previousBoard.value = cloneBoard(board.value)
    previousScore.value = score.value
    canUndo.value = true

    board.value = result.newBoard
    score.value += result.scoreGained

    addRandomTile(board.value)

    if (!gameWon.value && checkWin(board.value)) {
      gameWon.value = true
    }

    if (!canMove(board.value)) {
      gameOver.value = true
      addHistoryRecord(gameWon.value)
      gameOverModalVisible.value = true
    }

    if (score.value > bestScore.value) {
      bestScore.value = score.value
      saveBestScore()
    }

    saveGameState()
  }
}

function undoMove(): void {
  if (!canUndo.value || !previousBoard.value) return

  board.value = previousBoard.value
  score.value = previousScore.value
  canUndo.value = false
  previousBoard.value = null
  previousScore.value = 0
  saveGameState()
}

function handleKeyDown(event: KeyboardEvent): void {
  switch (event.key) {
    case 'ArrowLeft':
      event.preventDefault()
      handleMove('left')
      break
    case 'ArrowRight':
      event.preventDefault()
      handleMove('right')
      break
    case 'ArrowUp':
      event.preventDefault()
      handleMove('up')
      break
    case 'ArrowDown':
      event.preventDefault()
      handleMove('down')
      break
  }
}

function handleTouchStart(event: TouchEvent): void {
  const touch = event.touches[0]
  touchStartX.value = touch.clientX
  touchStartY.value = touch.clientY
}

function handleTouchMove(event: TouchEvent): void {
  event.preventDefault()
}

function handleTouchEnd(event: TouchEvent): void {
  const touch = event.changedTouches[0]
  const deltaX = touch.clientX - touchStartX.value
  const deltaY = touch.clientY - touchStartY.value

  const minSwipeDistance = 30

  if (Math.abs(deltaX) > Math.abs(deltaY)) {
    if (Math.abs(deltaX) > minSwipeDistance) {
      handleMove(deltaX > 0 ? 'right' : 'left')
    }
  } else {
    if (Math.abs(deltaY) > minSwipeDistance) {
      handleMove(deltaY > 0 ? 'down' : 'up')
    }
  }
}

function showInviteModal(): void {
  const baseUrl = window.location.origin + window.location.pathname
  inviteLink.value = `${baseUrl}?invite=2048&t=${Date.now()}`
  inviteModalVisible.value = true
}

function copyInviteLink(): void {
  navigator.clipboard.writeText(inviteLink.value).then(() => {
    Message.success('链接已复制到剪贴板')
  }).catch(() => {
    Message.error('复制失败，请手动复制')
  })
}

watch([score, bestScore], () => {
  const style = document.createElement('style')
  style.id = 'tile-colors'
  let css = ''
  
  for (const [value, colors] of Object.entries(tileColors)) {
    if (value !== '0') {
      css += `.tile-${value} { background: ${colors.bg}; color: ${colors.color}; }`
    }
  }
  
  style.innerHTML = css
  const existing = document.getElementById('tile-colors')
  if (existing) {
    existing.remove()
  }
  document.head.appendChild(style)
}, { immediate: true })

onMounted(() => {
  loadBestScore()
  loadHistory()
  loadGameState()

  if (board.value.length === 0 || gameOver.value) {
    startNewGame()
  }

  window.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
})
</script>

<style scoped>
.game2048-container {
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

.game-icon {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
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

.score-card,
.game-card,
.tip-card,
.history-card {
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

.score-display {
  display: flex;
  gap: 16px;
}

.score-item {
  flex: 1;
  text-align: center;
  padding: 16px;
  border-radius: 12px;
}

.current-score {
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
}

.best-score {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
}

.score-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 4px;
}

.score-value {
  font-size: 28px;
  font-weight: 700;
  color: white;
}

.game-actions {
  display: flex;
  justify-content: center;
}

.game-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;
}

.game-board {
  background: #bbada0;
  border-radius: 8px;
  padding: 10px;
  display: inline-block;
}

.board-row {
  display: flex;
  gap: 10px;
}

.board-row:not(:last-child) {
  margin-bottom: 10px;
}

.board-cell {
  width: 80px;
  height: 80px;
  border-radius: 6px;
  background: #cdc1b4;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 28px;
  font-weight: 700;
  transition: all 0.15s ease;
}

.board-cell span {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
}

.control-hint kbd {
  display: inline-block;
  padding: 2px 8px;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  font-family: monospace;
  margin: 0 2px;
}

.usage-tips {
  padding: 4px 0;
}

.tip-item {
  line-height: 1.5;
}

.tip-item strong {
  color: #334155;
  font-size: 13px;
}

.tip-item p {
  margin: 2px 0 0 0;
  color: #64748b;
  font-size: 12px;
}

.empty-history {
  text-align: center;
  padding: 32px 0;
  color: #94a3b8;
}

.empty-history p {
  margin: 0;
  font-size: 13px;
}

.modal-content {
  text-align: center;
}

.game-over-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 16px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.game-over-icon svg {
  width: 100%;
  height: 100%;
}

.game-over-title {
  margin: 0 0 8px;
  font-size: 24px;
  font-weight: 700;
  color: #1e293b;
}

.game-over-score {
  margin: 0;
  font-size: 16px;
  color: #64748b;
}

.game-over-score span {
  font-weight: 700;
  color: #3b82f6;
}

.game-over-best {
  margin: 8px 0 0;
  font-size: 14px;
  color: #10b981;
  font-weight: 600;
}

.invite-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.invite-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  padding: 16px;
  box-sizing: border-box;
}

.invite-icon svg {
  width: 100%;
  height: 100%;
}

.invite-info p {
  margin: 0;
  color: #64748b;
  font-size: 14px;
}

@media (max-width: 768px) {
  .board-cell {
    width: 60px;
    height: 60px;
    font-size: 20px;
  }

  .score-value {
    font-size: 20px;
  }

  .header-right {
    display: none;
  }
}
</style>
