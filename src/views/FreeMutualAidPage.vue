<template>
  <!--
    FreeMutualAidPage.vue - 无偿互助专区（新设计风格）
  -->
  <div class="page-container pb-16 md:pb-0">
    <!-- 页面标题 -->
    <div class="mb-5">
      <h1 class="text-xl font-bold text-text-primary mb-1">🤝 无偿互助专区</h1>
      <p class="text-xs text-text-tertiary">
        邻里互帮互助，积分兑换好礼
      </p>
    </div>

    <!-- 当前用户积分 -->
    <div class="need-card mb-5 bg-gradient-to-r from-primary-50 to-cream-100">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-xs text-text-tertiary">我的邻里积分</p>
          <p class="text-2xl font-bold text-primary-600">{{ currentUser.value.points }}</p>
          <p class="text-xs text-text-secondary mt-1">累计获得 {{ currentUser.value.totalEarned }} 积分</p>
        </div>
        <router-link to="/publish" class="btn-primary text-xs">
          ✏️ 发布互助任务
        </router-link>
      </div>
    </div>

    <!-- 积分兑换商品 -->
    <section class="mb-5">
      <h2 class="text-base font-semibold text-text-primary mb-3">🎁 积分兑换商城</h2>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
        <div
          v-for="item in exchangeItems"
          :key="item.id"
          class="need-card text-center hover:shadow-md transition-shadow cursor-pointer"
        >
          <div class="text-2xl mb-2">{{ item.icon }}</div>
          <h4 class="text-sm font-medium text-text-primary">{{ item.name }}</h4>
          <p class="text-xs text-primary-500 font-medium mt-1">{{ item.points }} 积分</p>
          <p class="text-xs text-text-tertiary">库存 {{ item.stock }}</p>
          <button
            class="mt-2 text-xs px-3 py-1 rounded-full transition-all"
            :class="currentUser.value.points >= item.points ? 'btn-primary' : 'bg-cream-100 text-text-tertiary cursor-not-allowed'"
            :disabled="currentUser.value.points < item.points || item.stock <= 0"
            @click="exchangeItem(item)"
          >
            {{ item.stock <= 0 ? '已兑完' : currentUser.value.points >= item.points ? '兑换' : '积分不足' }}
          </button>
        </div>
      </div>
    </section>

    <!-- 任务列表 -->
    <section>
      <h2 class="text-base font-semibold text-text-primary mb-3">📋 互助任务列表</h2>

      <!-- 筛选 -->
      <div class="flex flex-wrap items-center gap-2 mb-3">
        <button
          v-for="s in statusFilters"
          :key="s.value"
          @click="activeFilter = s.value"
          class="px-3 py-1.5 rounded-full text-xs transition-all"
          :class="activeFilter === s.value ? 'bg-primary-500 text-white' : 'bg-cream-100 text-text-secondary hover:bg-cream-200'"
        >
          {{ s.label }} ({{ getCount(s.value) }})
        </button>
      </div>

      <div class="space-y-3">
        <div v-if="filteredTasks.length === 0" class="need-card text-center py-12">
          <div class="text-4xl mb-3">📭</div>
          <p class="text-text-tertiary">暂无符合条件的任务</p>
        </div>

        <div
          v-for="task in filteredTasks"
          :key="task.id"
          class="need-card hover:shadow-md transition-shadow"
        >
          <div class="flex items-start justify-between mb-2">
            <div class="flex items-center gap-2">
              <span class="tag-free">无偿</span>
              <span
                class="text-xs px-2 py-0.5 rounded-full"
                :class="statusClass(task.status)"
              >
                {{ task.status }}
              </span>
            </div>
            <span class="text-lg font-bold text-primary-500">
              +{{ task.points }} <span class="text-xs text-text-tertiary font-normal">积分</span>
            </span>
          </div>

          <h3 class="font-medium text-text-primary mb-2">{{ task.title }}</h3>
          <p class="text-xs text-text-secondary mb-3">{{ task.detail }}</p>

          <div class="flex items-center gap-2 mb-3">
            <div class="w-7 h-7 bg-primary-200 rounded-full flex items-center justify-center text-white text-xs font-medium">
              {{ task.publisher.name.charAt(0) }}
            </div>
            <span class="text-xs text-text-secondary">{{ task.publisher.name }}</span>
            <span class="text-xs text-text-tertiary">{{ task.publisher.role }}</span>
          </div>

          <div v-if="task.acceptor" class="flex items-center gap-2 mb-3 p-2 bg-primary-50 rounded-lg">
            <span class="text-xs text-primary-600">🤝 已由 <strong>{{ task.acceptorName }}</strong> 接取</span>
          </div>

          <div v-if="task.maxVolunteers" class="mb-3">
            <div class="flex items-center justify-between text-xs text-text-tertiary mb-1">
              <span>已报名 {{ task.volunteers }}/{{ task.maxVolunteers }} 人</span>
            </div>
            <div class="w-full bg-cream-200 rounded-full h-1.5">
              <div
                class="bg-primary-400 h-1.5 rounded-full transition-all"
                :style="{ width: (task.volunteers / task.maxVolunteers * 100) + '%' }"
              ></div>
            </div>
          </div>

          <div class="flex flex-wrap gap-1 mb-3">
            <span v-for="tag in task.tags" :key="tag" class="tag-hashtag">{{ tag }}</span>
          </div>

          <div class="flex items-center justify-between text-xs pt-2 border-t border-border-light">
            <span class="text-text-tertiary">📍 {{ task.location }}</span>
            <span class="text-text-tertiary">🕐 {{ task.frequency }}</span>
            <button
              v-if="task.status === '待领取' && !isSelf(task)"
              class="btn-primary text-xs px-3 py-1"
              @click="acceptTask(task)"
            >
              领取任务
            </button>
            <button
              v-else-if="task.status === '进行中' && task.acceptorName === getCurrentUserFull()?.name"
              class="btn-primary text-xs px-3 py-1"
              @click="completeTask(task)"
            >
              标记完成
            </button>
            <span v-else-if="task.status === '待领取' && isSelf(task)" class="text-xs text-text-tertiary">自己发布</span>
            <span v-else-if="task.status === '进行中'" class="text-xs text-primary-500">进行中</span>
            <span v-else class="text-xs text-text-tertiary">已完成</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { freeTasks, exchangeItems, dashboardStats } from '../data/mockData.js'
import { getCurrentUserFull, updateCurrentUser } from '../utils/auth.js'

const activeFilter = ref('all')
const statusFilters = [
  { label: '全部', value: 'all' },
  { label: '待领取', value: '待领取' },
  { label: '进行中', value: '进行中' },
  { label: '已完成', value: '已完成' },
]

// 使用 auth 系统同步用户数据
const trigger = ref(0)
const currentUser = computed(() => {
  void trigger.value
  return getCurrentUserFull() || { name: '', role: '', points: 0, totalEarned: 0, skills: [], myRequests: [], myServices: [] }
})

function getCount(status) {
  if (status === 'all') return freeTasks.length
  return freeTasks.filter(t => t.status === status).length
}

const filteredTasks = computed(() => {
  let list = freeTasks
  if (activeFilter.value !== 'all') {
    list = list.filter(t => t.status === activeFilter.value)
  }
  return list
})

// 领取任务
function isSelf(task) {
  const user = getCurrentUserFull()
  if (!user) return false
  const publisher = task.publisher
  return publisher && (publisher.name === user.name || publisher.phone === user.phone)
}

function acceptTask(task) {
  const user = getCurrentUserFull()
  if (!user || isSelf(task)) return
  task.status = '进行中'
  task.acceptor = user
  task.acceptorName = user.name
  task.volunteers = (task.volunteers || 0) + 1
  // 更新用户服务列表
  updateCurrentUser({
    myServices: [...(user.myServices || []), { id: 'sv' + Date.now().toString(36), title: task.title, type: task.type, status: '进行中', createTime: new Date().toISOString().slice(0, 10), points: task.points || 0 }]
  })
  trigger.value++
}

function completeTask(task) {
  const user = getCurrentUserFull()
  if (!user) return
  task.status = '已完成'
  dashboardStats.overview.totalCompleted++
  // 奖励积分
  const points = (user.points || 0) + (task.points || 0)
  const totalEarned = (user.totalEarned || 0) + (task.points || 0)
  const completedTasks = (user.completedTasks || 0) + 1
  updateCurrentUser({ points, totalEarned, completedTasks })
  // 更新服务列表中对应的状态
  const svcIdx = (user.myServices || []).findIndex(s => s.title === task.title)
  if (svcIdx !== -1) {
    const updatedServices = [...user.myServices]
    updatedServices[svcIdx] = { ...updatedServices[svcIdx], status: '已完成' }
    updateCurrentUser({ myServices: updatedServices })
  }
  trigger.value++
}

// 积分兑换
function exchangeItem(item) {
  const user = getCurrentUserFull()
  if (!user || item.stock <= 0) return
  if (currentUser.value.points < item.points) return
  item.stock--
  updateCurrentUser({ points: user.points - item.points })
  trigger.value++
}

function statusClass(status) {
  const map = {
    '待领取': 'bg-yellow-50 text-yellow-600',
    '进行中': 'bg-blue-50 text-blue-600',
    '已完成': 'bg-green-50 text-green-600',
  }
  return map[status] || 'bg-cream-100 text-text-tertiary'
}
</script>