<template>
  <!--
    HomePage.vue - 首页（新设计风格）
    参考设计：Hero横幅 + 平台数据 + 双专区卡片 + 智能匹配 + 热门推荐 + 四大亮点
  -->
  <div class="page-container pb-16 md:pb-0">
    <!-- ========== Hero 横幅 ========== -->
    <section class="need-card mb-5 relative overflow-hidden">
      <div class="flex flex-col md:flex-row items-center gap-4 md:gap-8">
        <div class="flex-1 w-full">
          <h1 class="text-xl md:text-2xl font-bold text-text-primary mb-2">
            破除职业壁垒，激活全民微光
          </h1>
          <p class="text-xs md:text-sm text-text-secondary mb-4">
            人人各尽其能，共建邻里民生生态
          </p>
          <!-- 平台数据 -->
          <div class="flex flex-wrap gap-4 md:gap-6">
            <div class="flex items-center gap-2">
              <span class="text-xl">👥</span>
              <div>
                <div class="stat-number text-lg">{{ stats.overview.totalUsers }}</div>
                <div class="stat-label">平台居民</div>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-xl">📋</span>
              <div>
                <div class="stat-number text-lg">{{ stats.overview.totalOrders }}</div>
                <div class="stat-label">服务需求</div>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-xl">✅</span>
              <div>
                <div class="stat-number text-lg">{{ stats.overview.totalCompleted }}</div>
                <div class="stat-label">互助完成</div>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-xl">💎</span>
              <div>
                <div class="stat-number text-lg">{{ stats.overview.totalPointsIssued }}</div>
                <div class="stat-label">邻里积分</div>
              </div>
            </div>
          </div>
        </div>
        <!-- 装饰插画区 -->
        <div class="w-48 h-32 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center">
          <div class="text-center">
            <div class="text-4xl mb-2">👨‍🔧👩‍🏫👵👦</div>
            <p class="text-xs text-primary-600">全民参与 · 邻里互助</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ========== 双专区卡片 ========== -->
    <section class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
      <!-- 付费劳务专区 -->
      <router-link to="/paid-service" class="need-card hover:shadow-md transition-all group cursor-pointer">
        <div class="flex items-start gap-4">
          <div class="w-16 h-16 bg-red-50 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
            🔧
          </div>
          <div class="flex-1">
            <h2 class="text-lg font-semibold text-text-primary mb-1">付费劳务专区</h2>
            <p class="text-xs text-text-tertiary mb-2">自由接单 · 灵活赚钱</p>
            <p class="text-sm text-text-secondary leading-relaxed">
              家政维修 / 课业辅导 / 跑腿代办<br/>
              技能变现，收入自主
            </p>
            <button class="btn-primary text-xs mt-3 px-4 py-2">进入专区</button>
          </div>
        </div>
      </router-link>

      <!-- 无偿互助专区 -->
      <router-link to="/free-aid" class="need-card hover:shadow-md transition-all group cursor-pointer">
        <div class="flex items-start gap-4">
          <div class="w-16 h-16 bg-primary-50 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
            🤝
          </div>
          <div class="flex-1">
            <h2 class="text-lg font-semibold text-text-primary mb-1">无偿互助专区</h2>
            <p class="text-xs text-text-tertiary mb-2">邻里互助 · 积分激励</p>
            <p class="text-sm text-text-secondary leading-relaxed">
              公益帮扶 / 经验分享 / 互助求助<br/>
              助人为乐，积分兑换好礼
            </p>
            <button class="btn-primary text-xs mt-3 px-4 py-2">进入专区</button>
          </div>
        </div>
      </router-link>
    </section>

    <!-- ========== 邻里供需发布 ========== -->
    <section class="need-card mb-5">
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-2xl">
          📢
        </div>
        <div class="flex-1">
          <h2 class="text-base font-semibold text-text-primary">邻里供需发布</h2>
          <p class="text-xs text-text-tertiary">求助、接单、互换 — 满足日常生活需求</p>
        </div>
        <router-link to="/publish" class="btn-primary text-xs px-4 py-2">
          立即发布
        </router-link>
      </div>
    </section>

    <!-- ========== 智能需求匹配 ========== -->
    <section class="need-card mb-5">
      <h2 class="text-base font-semibold text-text-primary mb-1">智能需求匹配</h2>
      <p class="text-xs text-text-tertiary mb-3">输入您的需求，智能匹配周边居民为您提供帮助</p>

      <!-- 搜索框 -->
      <div class="flex gap-2 mb-4">
        <div class="flex-1 flex items-center gap-2 bg-cream-100 rounded-lg border border-border-light px-4 py-2.5">
          <span class="text-text-tertiary">🔍</span>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="请输入您的需求，如：家电维修、辅导孩子作业..."
            class="flex-1 text-sm outline-none text-text-secondary bg-transparent"
            @keyup.enter="doSearch"
          />
        </div>
        <button @click="doSearch" class="btn-primary px-6">智能匹配</button>
      </div>

      <!-- 匹配流程展示 -->
      <div class="flex items-center justify-between gap-2 mb-4">
        <div class="flex-1 text-center p-3 bg-cream-100 rounded-lg">
          <div class="text-xl mb-1">📝</div>
          <div class="text-xs font-medium text-text-primary">语义理解需求</div>
          <div class="text-xs text-text-tertiary">解析关键词</div>
        </div>
        <span class="text-text-quaternary">→</span>
        <div class="flex-1 text-center p-3 bg-cream-100 rounded-lg">
          <div class="text-xl mb-1">🎯</div>
          <div class="text-xs font-medium text-text-primary">匹配技能标签</div>
          <div class="text-xs text-text-tertiary">智能筛选服务者</div>
        </div>
        <span class="text-text-quaternary">→</span>
        <div class="flex-1 text-center p-3 bg-cream-100 rounded-lg">
          <div class="text-xl mb-1">📍</div>
          <div class="text-xs font-medium text-text-primary">计算距离位置</div>
          <div class="text-xs text-text-tertiary">优先推荐邻里</div>
        </div>
        <span class="text-text-quaternary">→</span>
        <div class="flex-1 text-center p-3 bg-cream-100 rounded-lg">
          <div class="text-xl mb-1">✨</div>
          <div class="text-xs font-medium text-text-primary">展示匹配结果</div>
          <div class="text-xs text-text-tertiary">选择合适人选</div>
        </div>
      </div>

      <!-- 匹配结果 -->
      <div v-if="matchResult" class="bg-primary-50 rounded-lg p-4 fade-in">
        <div v-if="matchResult.matched">
          <p class="text-sm font-medium text-primary-600 mb-3">{{ matchResult.message }}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div
              v-for="user in matchResult.results"
              :key="user.id"
              class="flex items-center gap-3 bg-white rounded-lg p-3"
            >
              <div class="w-10 h-10 bg-primary-200 rounded-full flex items-center justify-center text-white font-medium text-sm">
                {{ user.name.charAt(0) }}
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2">
                  <span class="font-medium text-sm text-text-primary">{{ user.name }}</span>
                  <span class="text-xs text-text-tertiary">{{ user.role }}</span>
                </div>
                <p class="text-xs text-text-tertiary truncate">{{ user.intro }}</p>
              </div>
              <button class="btn-primary text-xs px-3 py-1.5" @click="contactUser(user)">联系</button>
            </div>
          </div>
        </div>
        <div v-else class="text-sm text-text-secondary">
          {{ matchResult.message }}
        </div>
      </div>
    </section>

    <!-- ========== 热门服务推荐 ========== -->
    <section class="mb-5">
      <div class="flex items-center justify-between mb-3">
        <h2 class="text-base font-semibold text-text-primary">热门服务推荐</h2>
        <router-link to="/paid-service" class="text-xs text-primary-500 hover:underline">查看更多 →</router-link>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div
          v-for="order in hotOrders"
          :key="order.id"
          class="need-card hover:shadow-md transition-all cursor-pointer group"
        >
          <!-- 服务类型标签 -->
          <div class="flex items-center gap-2 mb-2">
            <span class="tag-paid">付费</span>
            <span class="text-xs text-text-tertiary">{{ order.type }}</span>
          </div>
          <!-- 标题 -->
          <h3 class="text-sm font-medium text-text-primary mb-2 line-clamp-2">{{ order.title }}</h3>
          <!-- 发布者 -->
          <div class="flex items-center gap-2 mb-2">
            <div class="w-6 h-6 bg-primary-200 rounded-full flex items-center justify-center text-white text-xs">
              {{ order.publisher.name.charAt(0) }}
            </div>
            <span class="text-xs text-text-secondary">{{ order.publisher.name }}</span>
            <span class="text-xs text-text-tertiary">★ {{ order.rating || '4.8' }}</span>
          </div>
          <!-- 价格 -->
          <div class="flex items-center justify-between">
            <span class="text-lg font-bold text-red-500">¥{{ order.price }}</span>
            <span class="text-xs text-text-tertiary">{{ order.distance || '1.2km' }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ========== 四大核心亮点 ========== -->
    <section class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
      <div class="need-card text-center">
        <div class="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center text-xl mx-auto mb-2">
          👥
        </div>
        <h3 class="text-sm font-medium text-text-primary mb-1">全民参与</h3>
        <p class="text-xs text-text-tertiary">零门槛互助</p>
      </div>
      <div class="need-card text-center">
        <div class="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center text-xl mx-auto mb-2">
          🔄
        </div>
        <h3 class="text-sm font-medium text-text-primary mb-1">双专区隔离</h3>
        <p class="text-xs text-text-tertiary">有偿/无偿分区</p>
      </div>
      <div class="need-card text-center">
        <div class="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center text-xl mx-auto mb-2">
          🎯
        </div>
        <h3 class="text-sm font-medium text-text-primary mb-1">智能精准匹配</h3>
        <p class="text-xs text-text-tertiary">需求-技能匹配</p>
      </div>
      <div class="need-card text-center">
        <div class="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center text-xl mx-auto mb-2">
          ♻️
        </div>
        <h3 class="text-sm font-medium text-text-primary mb-1">可持续生态</h3>
        <p class="text-xs text-text-tertiary">积分激励循环</p>
      </div>
    </section>

    <!-- ========== 底部三栏：经验分享/技能干货/数据看板 ========== -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <!-- 民生经验分享 -->
      <router-link to="/community" class="need-card hover:shadow-md transition-all cursor-pointer">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center text-xl">
            📝
          </div>
          <div>
            <h3 class="text-sm font-semibold text-text-primary">民生经验分享</h3>
            <p class="text-xs text-text-tertiary">分享生活技巧</p>
          </div>
        </div>
        <p class="text-xs text-text-secondary leading-relaxed">
          解决民生难题<br/>
          低成本便民生活方案
        </p>
      </router-link>

      <!-- 民生技能干货 -->
      <router-link to="/community" class="need-card hover:shadow-md transition-all cursor-pointer">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center text-xl">
            🔧
          </div>
          <div>
            <h3 class="text-sm font-semibold text-text-primary">民生技能干货</h3>
            <p class="text-xs text-text-tertiary">实用教程干货</p>
          </div>
        </div>
        <p class="text-xs text-text-secondary leading-relaxed">
          提升生活技能<br/>
          家电维修/陪护技巧
        </p>
      </router-link>

      <!-- 民生数据看板 -->
      <router-link to="/dashboard" class="need-card hover:shadow-md transition-all cursor-pointer">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-xl">
            📊
          </div>
          <div>
            <h3 class="text-sm font-semibold text-text-primary">民生数据看板</h3>
            <p class="text-xs text-text-tertiary">数据透明可视化</p>
          </div>
        </div>
        <p class="text-xs text-text-secondary leading-relaxed">
          共建美好社区<br/>
          社区高频需求统计
        </p>
      </router-link>
    </section>
  </div>
</template>

<script setup>
/**
 * HomePage.vue 首页逻辑（新设计风格）
 * 核心功能：Hero横幅 + 双专区 + 智能匹配 + 热门推荐
 */
import { ref, computed } from 'vue'
import { matchNeeds } from '../utils/matching.js'
import { paidOrders, dashboardStats } from '../data/mockData.js'

// 搜索相关
const searchQuery = ref('')
const matchResult = ref(null)

// 平台数据
const stats = dashboardStats

// 热门订单（取前4个）
const hotOrders = computed(() => paidOrders.slice(0, 4))

// 执行智能匹配搜索
function doSearch() {
  if (!searchQuery.value.trim()) {
    matchResult.value = { matched: false, message: '请输入需求描述', results: [], logic: '' }
    return
  }
  matchResult.value = matchNeeds(searchQuery.value)
}

// 联系用户
function contactUser(user) {
  alert(`已发送联系请求给 ${user.name}（${user.role}）\n\n对方将尽快通过平台回复您。`)
}
</script>