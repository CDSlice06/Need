/**
 * auth.js - 登录注册工具模块
 * 使用 IndexedDB（Dexie.js）持久化存储用户数据
 * 保持同步 API 接口，内部通过内存缓存 + 异步持久化实现
 */
import db from './db.js'

// ========== 内存缓存（同步读写，保证 API 兼容） ==========
let usersCache = []
let currentUserCache = null

// ========== 初始化：从 IndexedDB 加载数据到内存 ==========
const ready = (async () => {
  try {
    usersCache = await db.users.toArray()
    // 恢复记住的会话
    const savedSession = localStorage.getItem('need_session')
    if (savedSession) {
      try {
        const sessionData = JSON.parse(savedSession)
        const user = usersCache.find(u => u.id === sessionData.id)
        if (user) {
          currentUserCache = { ...user }
          delete currentUserCache.password
        } else {
          localStorage.removeItem('need_session')
        }
      } catch (e) {
        localStorage.removeItem('need_session')
      }
    }
  } catch (e) {
    console.error('数据库初始化失败:', e)
    usersCache = []
  }
})()

// 等待数据库就绪
export function waitForDB() {
  return ready
}

// ========== 用户数据操作 ==========

/**
 * 注册新用户
 * @param {Object} userData - { name, phone, password, role, community }
 * @returns {Object} { success, message, user }
 */
export function register({ name, phone, password, role, province, community }) {
  if (!name || !phone || !password) {
    return { success: false, message: '请填写所有必填字段' }
  }
  if (phone.length !== 11 || !/^1\d{10}$/.test(phone)) {
    return { success: false, message: '请输入正确的11位手机号' }
  }
  if (password.length < 6) {
    return { success: false, message: '密码长度不能少于6位' }
  }

  const exists = usersCache.find(u => u.phone === phone)
  if (exists) {
    return { success: false, message: '该手机号已注册，请直接登录' }
  }

  const newUser = {
    id: 'u' + Date.now().toString(36),
    name,
    phone,
    password,
    role: role || '普通居民',
    province: province || '',
    community: community || '阳光花园小区',
    points: 0,
    totalEarned: 0,
    completedOrders: 0,
    completedTasks: 0,
    skills: [],
    myRequests: [],
    myServices: [],
  }

  // 同步更新内存缓存
  usersCache.push(newUser)
  currentUserCache = { ...newUser }
  delete currentUserCache.password

  // 异步持久化到 IndexedDB
  db.users.put(newUser).catch(e => console.error('保存用户失败:', e))

  return { success: true, message: '注册成功！', user: currentUserCache }
}

/**
 * 登录
 * @param {string} phone - 手机号
 * @param {string} password - 密码
 * @returns {Object} { success, message, user }
 */
export function login(phone, password, rememberMe = false) {
  if (!phone || !password) {
    return { success: false, message: '请输入手机号和密码' }
  }

  const user = usersCache.find(u => u.phone === phone)
  if (!user) {
    return { success: false, message: '该手机号未注册，请先注册' }
  }
  if (user.password !== password) {
    return { success: false, message: '密码错误，请重试' }
  }

  currentUserCache = { ...user }
  delete currentUserCache.password

  // 记住我：持久化会话到 localStorage
  if (rememberMe) {
    localStorage.setItem('need_session', JSON.stringify({ id: user.id }))
  }

  return { success: true, message: '登录成功！', user: currentUserCache }
}

/**
 * 退出登录
 */
export function logout() {
  currentUserCache = null
  localStorage.removeItem('need_session')
  localStorage.removeItem('need_remember_phone')
}

/**
 * 获取当前登录用户信息
 * @returns {Object|null}
 */
export function getCurrentUser() {
  return currentUserCache
}

/**
 * 检查是否已登录
 * @returns {boolean}
 */
export function isLoggedIn() {
  return !!currentUserCache
}

/**
 * 获取当前用户完整信息
 * @returns {Object|null}
 */
export function getCurrentUserFull() {
  if (!currentUserCache) return null
  return {
    ...currentUserCache,
    points: currentUserCache.points ?? 0,
    totalEarned: currentUserCache.totalEarned ?? 0,
    completedOrders: currentUserCache.completedOrders ?? 0,
    completedTasks: currentUserCache.completedTasks ?? 0,
    skills: currentUserCache.skills ?? [],
    myRequests: currentUserCache.myRequests ?? [],
    myServices: currentUserCache.myServices ?? [],
  }
}

// ========== 工具函数 ==========
function today() {
  return new Date().toISOString().slice(0, 10) // YYYY-MM-DD
}

/**
 * 每日签到：+10 积分
 * @returns {{ success: boolean, points: number, alreadySignedIn?: boolean }}
 */
export function signIn() {
  if (!currentUserCache) return { success: false, points: 0 }

  // 检查是否已签到
  if (currentUserCache.lastSignInDate === today()) {
    return { success: false, points: currentUserCache.points || 0, alreadySignedIn: true }
  }

  currentUserCache.points = (currentUserCache.points || 0) + 10
  currentUserCache.lastSignInDate = today()

  // 同步更新缓存中的用户数据
  const idx = usersCache.findIndex(u => u.id === currentUserCache.id)
  if (idx !== -1) {
    usersCache[idx].points = currentUserCache.points
    usersCache[idx].lastSignInDate = currentUserCache.lastSignInDate
    // 异步持久化到 IndexedDB
    db.users.put(usersCache[idx]).catch(e => console.error('签到保存失败:', e))
  }

  return { success: true, points: currentUserCache.points }
}

/**
 * 重置密码
 * @param {string} phone - 手机号
 * @param {string} newPassword - 新密码
 * @returns {Object} { success, message }
 */
export function resetPassword(phone, newPassword) {
  if (!phone || !newPassword) {
    return { success: false, message: '请输入手机号和新密码' }
  }
  if (phone.length !== 11 || !/^1\d{10}$/.test(phone)) {
    return { success: false, message: '请输入正确的11位手机号' }
  }
  if (newPassword.length < 6) {
    return { success: false, message: '新密码长度不能少于6位' }
  }

  const user = usersCache.find(u => u.phone === phone)
  if (!user) {
    return { success: false, message: '该手机号未注册，请先注册' }
  }

  user.password = newPassword

  // 同步更新 IndexedDB
  db.users.put(user).catch(e => console.error('重置密码保存失败:', e))

  return { success: true, message: '密码重置成功，请使用新密码登录' }
}

/**
 * 更新当前用户信息（通用方法，供其他模块调用）
 * @param {Object} updates - 要更新的字段
 */
export function updateCurrentUser(updates) {
  if (!currentUserCache) return
  Object.assign(currentUserCache, updates)

  const idx = usersCache.findIndex(u => u.id === currentUserCache.id)
  if (idx !== -1) {
    Object.assign(usersCache[idx], updates)
    db.users.put(usersCache[idx]).catch(e => console.error('更新用户失败:', e))
  }
}