<template>
  <!--
    PaidServicePage.vue - 付费劳务专区（新设计风格）
    配色：深绿#5a8f6e 背景#faf9f6 卡片12px圆角
  -->
  <div class="page-container pb-16 md:pb-0">
    <!-- 页面标题 -->
    <div class="mb-5">
      <h1 class="text-xl font-bold text-text-primary mb-1">💰 付费劳务专区</h1>
      <p class="text-xs text-text-tertiary">
        发布技能服务，灵活接单赚钱 · 平台服务费10%
      </p>
    </div>

    <!-- 筛选栏 -->
    <div class="need-card mb-4">
      <div class="flex flex-wrap items-center gap-2">
        <span class="text-sm text-text-secondary">筛选：</span>
        <button
          v-for="s in statusFilters"
          :key="s.value"
          @click="activeFilter = s.value"
          class="px-3 py-1.5 rounded-full text-xs transition-all"
          :class="activeFilter === s.value ? 'bg-primary-500 text-white' : 'bg-cream-100 text-text-secondary hover:bg-cream-200'"
        >
          {{ s.label }} ({{ getCount(s.value) }})
        </button>
        <select
          v-model="skillFilter"
          class="md:ml-auto px-3 py-1.5 text-xs border border-border-light rounded-lg focus:outline-none focus:border-primary-400 bg-white"
        >
          <option value="">全部类型</option>
          <option v-for="t in skillTypes" :key="t" :value="t">{{ t }}</option>
        </select>
      </div>
    </div>

    <!-- 订单列表 -->
    <div class="space-y-3">
      <div v-if="filteredOrders.length === 0" class="need-card text-center py-12">
        <div class="text-4xl mb-3">📭</div>
        <p class="text-text-tertiary">暂无符合条件的订单</p>
      </div>

      <div
        v-for="order in filteredOrders"
        :key="order.id"
        class="need-card hover:shadow-md transition-shadow"
      >
        <!-- 订单头部 -->
        <div class="flex items-start justify-between mb-2">
          <div class="flex items-center gap-2">
            <span class="tag-paid">付费</span>
            <span
              class="text-xs px-2 py-0.5 rounded-full"
              :class="statusClass(order.status)"
            >
              {{ order.status }}
            </span>
          </div>
          <span class="text-lg font-bold text-red-500">
            ¥{{ order.price }}<span class="text-xs text-text-tertiary font-normal">/{{ order.unit }}</span>
          </span>
        </div>

        <!-- 订单标题 -->
        <h3 class="font-medium text-text-primary mb-2">{{ order.title }}</h3>

        <!-- 订单详情 -->
        <p class="text-xs text-text-secondary mb-3">{{ order.detail }}</p>

        <!-- 发布者信息 -->
        <div class="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
          <div class="w-7 h-7 bg-primary-200 rounded-full flex items-center justify-center text-white text-xs font-medium">
            {{ order.publisher.name.charAt(0) }}
          </div>
          <span class="text-xs text-text-secondary">{{ order.publisher.name }}</span>
          <span class="text-xs text-text-tertiary">{{ order.publisher.role }}</span>
          <span class="text-xs text-text-quaternary ml-2">{{ order.createTime }}</span>
        </div>

        <!-- 接单者信息 -->
        <div v-if="order.acceptor" class="flex items-center gap-2 mb-3 p-2 bg-primary-50 rounded-lg">
          <span class="text-xs text-primary-600">🤝 已由 <strong>{{ order.acceptorName }}</strong> 接单</span>
        </div>

        <!-- 标签 -->
        <div class="flex flex-wrap gap-1 mb-3">
          <span v-for="tag in order.tags" :key="tag" class="tag-hashtag">{{ tag }}</span>
        </div>

        <!-- 底部信息 -->
        <div class="flex items-center justify-between text-xs pt-2 border-t border-border-light">
          <span class="text-text-tertiary">📍 {{ order.location }}</span>
          <span class="bg-orange-50 text-orange-500 px-2 py-0.5 rounded">
            服务费 ¥{{ order.serviceFee }}
          </span>
          <button
            v-if="order.status === '待接单' && !isSelf(order)"
            class="btn-primary text-xs px-3 py-1"
            @click="acceptOrder(order)"
          >
            立即接单
          </button>
          <button
            v-else-if="order.status === '进行中' && order.acceptorName === getCurrentUserFull()?.name"
            class="btn-primary text-xs px-3 py-1"
            @click="completeOrder(order)"
          >
            标记完成
          </button>
          <span v-else-if="order.status === '待接单' && isSelf(order)" class="text-xs text-text-tertiary">自己发布</span>
          <span v-else-if="order.status === '进行中'" class="text-xs text-primary-500">进行中</span>
          <span v-else class="text-xs text-text-tertiary">已完成</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { paidOrders, dashboardStats } from '../data/mockData.js'
import { getCurrentUserFull, updateCurrentUser } from '../utils/auth.js'

const trigger = ref(0)

const activeFilter = ref('all')
const statusFilters = [
  { label: '全部', value: 'all' },
  { label: '待接单', value: '待接单' },
  { label: '进行中', value: '进行中' },
  { label: '已完成', value: '已完成' },
]

const skillFilter = ref('')
const skillTypes = computed(() => [...new Set(paidOrders.map(o => o.type))])

function getCount(status) {
  if (status === 'all') return paidOrders.length
  return paidOrders.filter(o => o.status === status).length
}

const filteredOrders = computed(() => {
  let list = paidOrders
  if (activeFilter.value !== 'all') {
    list = list.filter(o => o.status === activeFilter.value)
  }
  if (skillFilter.value) {
    list = list.filter(o => o.type === skillFilter.value)
  }
  return list
})

// 接单
function isSelf(order) {
  const user = getCurrentUserFull()
  if (!user) return false
  const publisher = order.publisher
  return publisher && (publisher.name === user.name || publisher.phone === user.phone)
}

function acceptOrder(order) {
  const user = getCurrentUserFull()
  if (!user || isSelf(order)) return
  order.status = '进行中'
  order.acceptor = user
  order.acceptorName = user.name
  // 更新用户服务列表
  updateCurrentUser({
    myServices: [...(user.myServices || []), { id: 'sv' + Date.now().toString(36), title: order.title, type: order.type, status: '进行中', createTime: new Date().toISOString().slice(0, 10), price: order.price || 0 }]
  })
  trigger.value++
}

function completeOrder(order) {
  const user = getCurrentUserFull()
  if (!user) return
  order.status = '已完成'
  dashboardStats.overview.totalCompleted++
  // 更新用户完成计数和收入
  const completedOrders = (user.completedOrders || 0) + 1
  const totalEarned = (user.totalEarned || 0) + (order.price || 0)
  updateCurrentUser({ completedOrders, totalEarned })
  // 更新服务列表中对应的状态
  const svcIdx = (user.myServices || []).findIndex(s => s.title === order.title)
  if (svcIdx !== -1) {
    const updatedServices = [...user.myServices]
    updatedServices[svcIdx] = { ...updatedServices[svcIdx], status: '已完成' }
    updateCurrentUser({ myServices: updatedServices })
  }
  trigger.value++
}

function statusClass(status) {
  const map = {
    '待接单': 'bg-yellow-50 text-yellow-600',
    '进行中': 'bg-blue-50 text-blue-600',
    '已完成': 'bg-green-50 text-green-600',
  }
  return map[status] || 'bg-cream-100 text-text-tertiary'
}
</script>