import { reactive, computed } from 'vue'

interface User {
  username: string
  password: string
}

interface State {
  users: User[]
  currentUser: string | null
}

const state: State = reactive({
  users: [
    { username: 'admin', password: '123456' }
  ],
  currentUser: null
})

const usersStorageKey = 'toolbox_users'
const currentUserStorageKey = 'toolbox_current_user'

function loadUsers() {
  const storedUsers = localStorage.getItem(usersStorageKey)
  if (storedUsers) {
    state.users = JSON.parse(storedUsers)
  }
  const storedCurrentUser = localStorage.getItem(currentUserStorageKey)
  if (storedCurrentUser) {
    state.currentUser = JSON.parse(storedCurrentUser)
  }
}

function saveUsers() {
  localStorage.setItem(usersStorageKey, JSON.stringify(state.users))
}

function saveCurrentUser() {
  if (state.currentUser) {
    localStorage.setItem(currentUserStorageKey, JSON.stringify(state.currentUser))
  } else {
    localStorage.removeItem(currentUserStorageKey)
  }
}

loadUsers()

export function useUserStore() {
  const isLoggedIn = computed(() => !!state.currentUser)
  const currentUsername = computed(() => state.currentUser)

  function login(username: string, password: string): { success: boolean; message: string } {
    const user = state.users.find(u => u.username === username)
    if (!user) {
      return { success: false, message: '用户不存在' }
    }
    if (user.password !== password) {
      return { success: false, message: '密码错误' }
    }
    state.currentUser = username
    saveCurrentUser()
    return { success: true, message: '登录成功' }
  }

  function register(username: string, password: string): { success: boolean; message: string } {
    if (!username || !password) {
      return { success: false, message: '用户名和密码不能为空' }
    }
    if (state.users.find(u => u.username === username)) {
      return { success: false, message: '用户名已存在' }
    }
    state.users.push({ username, password })
    saveUsers()
    return { success: true, message: '注册成功' }
  }

  function logout() {
    state.currentUser = null
    saveCurrentUser()
  }

  return {
    isLoggedIn,
    currentUsername,
    login,
    register,
    logout
  }
}