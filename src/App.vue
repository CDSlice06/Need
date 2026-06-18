<template>
  <div class="min-h-screen bg-cream">
    <!-- 手机端顶部导航栏 -->
    <div class="md:hidden fixed top-0 left-0 right-0 z-40 bg-white shadow-sm border-b border-border-light">
      <div class="flex items-center justify-between px-4 py-3">
        <div class="flex items-center gap-2">
          <span class="text-lg font-bold text-primary-500">Need</span>
          <span class="text-sm">❤️</span>
        </div>
        <div class="flex items-center gap-3">
          <span v-if="loggedIn" class="text-xs text-text-tertiary">Lv.{{ userLevel?.replace('Lv.', '') }}</span>
          <button @click="mobileMenuOpen = !mobileMenuOpen" class="text-text-primary">
            <span v-if="!mobileMenuOpen" class="text-xl">☰</span>
            <span v-else class="text-xl">✕</span>
          </button>
        </div>
      </div>
    </div>

    <!-- 手机端遮罩 -->
    <div v-if="mobileMenuOpen" class="md:hidden fixed inset-0 bg-black/30 z-40" @click="mobileMenuOpen = false"></div>

    <!-- 左侧导航栏 - 桌面端固定 + 手机端抽屉 -->
    <aside
      class="fixed top-0 left-0 h-full w-56 bg-white border-r border-border-light flex flex-col z-50 transition-transform duration-300"
      :class="isAuthPage ? 'hidden' : (mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0')"
    >
      <!-- Logo -->
      <div class="px-4 py-5">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
            <span class="text-white text-sm font-bold">N</span>
          </div>
          <div>
            <div class="flex items-center gap-1">
              <span class="text-lg font-bold text-primary-500">Need</span>
              <span class="text-sm">❤️</span>
            </div>
            <p class="text-[10px] text-text-tertiary">邻里民生互助平台</p>
          </div>
        </div>
      </div>

      <!-- 导航菜单 -->
      <nav class="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          @click="mobileMenuOpen = false"
          class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all"
          :class="isActive(item.path) ? 'bg-primary-50 text-primary-600 font-medium' : 'text-text-secondary hover:bg-cream-100'"
        >
          <span class="text-base">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </router-link>
      </nav>

      <!-- 底部用户信息 -->
      <div class="px-4 py-3 border-t border-border-light">
        <div v-if="!loggedIn" class="space-y-2">
          <router-link to="/auth" @click="mobileMenuOpen = false" class="btn-primary w-full text-xs block text-center">登录</router-link>
          <router-link to="/auth" @click="mobileMenuOpen = false" class="btn-outline w-full text-xs block text-center">注册</router-link>
        </div>
        <div v-else class="flex items-center gap-3">
          <div class="w-9 h-9 bg-primary-300 rounded-full flex items-center justify-center text-white text-sm font-medium">
            {{ userInfo?.name?.charAt(0) || 'U' }}
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-text-primary truncate">{{ userInfo?.name }}</p>
            <div class="flex items-center gap-1">
              <span class="text-xs text-primary-500">{{ userLevel }}</span>
              <span class="text-xs text-text-tertiary">{{ userInfo?.points || 0 }}积分</span>
            </div>
          </div>
          <button
            @click="handleLogout"
            class="text-xs text-red-400 hover:text-red-500 flex-shrink-0"
          >
            退出
          </button>
        </div>
      </div>
    </aside>

    <!-- 主内容区 -->
    <main
      :class="mainMarginClass"
      class="min-h-screen transition-all duration-300"
    >
      <div class="p-4 md:p-6 pt-16 md:pt-6">
        <router-view />
      </div>
    </main>

    <!-- 右侧信息面板 - 仅桌面端 -->
    <aside
      v-if="loggedIn && !isAuthPage"
      class="hidden md:block fixed top-0 right-0 h-full w-72 bg-white border-l border-border-light overflow-y-auto"
    >
      <div class="p-4">
        <!-- 用户卡片 -->
        <div class="text-center mb-5">
          <div class="w-16 h-16 bg-primary-300 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-2">
            {{ userInfo?.name?.charAt(0) || 'U' }}
          </div>
          <h3 class="font-medium text-text-primary">{{ userInfo?.name }}</h3>
          <div class="flex items-center justify-center gap-2 mt-1">
            <span class="text-xs bg-primary-100 text-primary-600 px-1.5 py-0.5 rounded">{{ userLevel }}</span>
            <span class="text-xs text-text-tertiary">{{ userInfo?.role }}</span>
          </div>
          <p class="text-xs text-text-tertiary mt-1">{{ userInfo?.community }}</p>
        </div>

        <!-- 签到 -->
        <div class="mb-4">
          <button class="btn-primary w-full text-xs" @click="handleSignIn" :disabled="signedInToday">
            {{ signedInToday ? '今日已签到' : '每日签到 +10积分' }}
          </button>
        </div>

        <!-- 数据统计 -->
        <div class="grid grid-cols-3 gap-2 mb-4">
          <div class="text-center p-2 bg-cream-100 rounded-lg">
            <div class="text-sm font-bold text-primary-500">{{ userInfo?.points || 0 }}</div>
            <div class="text-[10px] text-text-tertiary">积分</div>
          </div>
          <div class="text-center p-2 bg-cream-100 rounded-lg">
            <div class="text-sm font-bold text-red-500">{{ userInfo?.myServices?.length || 0 }}</div>
            <div class="text-[10px] text-text-tertiary">服务</div>
          </div>
          <div class="text-center p-2 bg-cream-100 rounded-lg">
            <div class="text-sm font-bold text-primary-500">{{ userInfo?.myRequests?.length || 0 }}</div>
            <div class="text-[10px] text-text-tertiary">求助</div>
          </div>
        </div>

        <!-- 积分兑换 -->
        <div class="mb-4">
          <h4 class="text-xs font-medium text-text-primary mb-2">🎁 积分兑换</h4>
          <div class="space-y-2">
            <div
              v-for="item in exchangeItems.slice(0, 4)"
              :key="item.id"
              class="flex items-center gap-2 p-2 bg-cream-100 rounded-lg"
            >
              <span class="text-lg">{{ item.icon }}</span>
              <div class="flex-1 min-w-0">
                <p class="text-xs text-text-primary truncate">{{ item.name }}</p>
                <p class="text-[10px] text-text-tertiary">{{ item.points }}积分</p>
              </div>
              <button class="text-xs text-primary-500 hover:text-primary-600 font-medium" @click="exchangeItem(item)">兑换</button>
            </div>
          </div>
        </div>

        <!-- 社区高频需求 -->
        <div>
          <h4 class="text-xs font-medium text-text-primary mb-2">📊 社区高频需求 TOP5</h4>
          <div class="space-y-1.5">
            <div
              v-for="(item, idx) in dashboardStats.categoryStats.slice(0, 5)"
              :key="idx"
              class="flex items-center gap-2"
            >
              <span class="text-xs text-text-tertiary w-4">{{ idx + 1 }}</span>
              <div class="flex-1 h-5 bg-cream-100 rounded-full overflow-hidden">
                <div
                  class="h-full rounded-full transition-all"
                  :style="{ width: (item.count / dashboardStats.categoryStats[0]?.count * 100) + '%', backgroundColor: item.color }"
                ></div>
              </div>
              <span class="text-[10px] text-text-tertiary w-8 text-right">{{ item.count }}</span>
            </div>
          </div>
        </div>
      </div>
    </aside>

    <!-- 手机端底部导航栏 -->
    <nav v-if="!isAuthPage" class="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border-light z-40">
      <div class="grid grid-cols-5 py-1">
        <router-link
          v-for="item in mobileNavItems"
          :key="item.path"
          :to="item.path"
          class="flex flex-col items-center justify-center py-1.5 text-[10px] transition-colors"
          :class="isActive(item.path) ? 'text-primary-500' : 'text-text-tertiary'"
        >
          <span class="text-lg mb-0.5">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </router-link>
      </div>
    </nav>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getCurrentUserFull, logout, isLoggedIn, signIn, updateCurrentUser } from './utils/auth.js'
import { exchangeItems, dashboardStats } from './data/mockData.js'

const route = useRoute()
const router = useRouter()
const mobileMenuOpen = ref(false)

// 登录状态
const loggedIn = computed(() => {
  void route.path
  return isLoggedIn()
})

const signInTrigger = ref(0)
const userInfo = computed(() => {
  void route.path
  void signInTrigger.value
  return loggedIn.value ? getCurrentUserFull() : null
})

const isAuthPage = computed(() => route.path === '/auth')

// 用户等级
const userLevel = computed(() => {
  const pts = userInfo.value?.points || 0
  if (pts >= 1000) return 'Lv.5'
  if (pts >= 600) return 'Lv.4'
  if (pts >= 300) return 'Lv.3'
  if (pts >= 100) return 'Lv.2'
  return 'Lv.1'
})

// 主内容区 margin
const mainMarginClass = computed(() => {
  if (isAuthPage.value) return ''
  return 'md:ml-56 md:mr-72'
})

// 导航菜单
const navItems = [
  { path: '/', label: '首页', icon: '🏠' },
  { path: '/paid-service', label: '付费劳务', icon: '💰' },
  { path: '/free-aid', label: '无偿互助', icon: '🤝' },
  { path: '/dashboard', label: '数据看板', icon: '📊' },
  { path: '/community', label: '帖子广场', icon: '💬' },
  { path: '/publish', label: '发布', icon: '✏️' },
  { path: '/profile', label: '个人中心', icon: '👤' },
]

const mobileNavItems = [
  { path: '/', label: '首页', icon: '🏠' },
  { path: '/paid-service', label: '付费', icon: '💰' },
  { path: '/publish', label: '发布', icon: '✏️' },
  { path: '/community', label: '社区', icon: '💬' },
  { path: '/profile', label: '我的', icon: '👤' },
]

function isActive(path) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

// 每日签到
const signedInToday = computed(() => {
  const today = new Date().toISOString().slice(0, 10)
  return userInfo.value?.lastSignInDate === today
})

function handleSignIn() {
  const result = signIn()
  if (result.success) {
    signInTrigger.value++
  }
}

// 积分兑换
function exchangeItem(item) {
  const user = getCurrentUserFull()
  if (!user || user.points < item.points || item.stock <= 0) return
  const newPoints = user.points - item.points
  item.stock--
  updateCurrentUser({ points: newPoints })
  signInTrigger.value++
}

// 退出登录
function handleLogout() {
  logout()
  mobileMenuOpen.value = false
  router.push('/auth')
}
</script>