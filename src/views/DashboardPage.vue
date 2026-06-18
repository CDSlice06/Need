<template>
  <!--
    DashboardPage.vue - 民生治理看板（新设计风格）
  -->
  <div class="page-container pb-16 md:pb-0">
    <!-- 页面标题 -->
    <div class="mb-5">
      <h1 class="text-xl font-bold text-text-primary mb-1">📊 民生治理看板</h1>
      <p class="text-xs text-text-tertiary">
        社区高频诉求数据公开 · 全民参与基层治理
      </p>
    </div>

    <!-- 平台总览数据 -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
      <div class="need-card text-center">
        <div class="text-xl font-bold text-primary-500">{{ stats.overview.totalUsers }}</div>
        <div class="text-xs text-text-tertiary">注册居民</div>
      </div>
      <div class="need-card text-center">
        <div class="text-xl font-bold text-primary-500">{{ stats.overview.totalOrders }}</div>
        <div class="text-xs text-text-tertiary">累计需求</div>
      </div>
      <div class="need-card text-center">
        <div class="text-xl font-bold text-primary-500">{{ stats.overview.totalCompleted }}</div>
        <div class="text-xs text-text-tertiary">已完成</div>
      </div>
      <div class="need-card text-center">
        <div class="text-xl font-bold text-primary-500">{{ stats.overview.satisfaction }}</div>
        <div class="text-xs text-text-tertiary">满意度</div>
      </div>
    </div>

    <!-- 社区高频诉求柱状图 -->
    <section class="need-card mb-5">
      <h2 class="text-base font-semibold text-text-primary mb-2">📈 社区高频民生诉求统计</h2>
      <p class="text-xs text-text-tertiary mb-4">
        数据来源：全平台居民发布的需求与订单统计
      </p>

      <div class="flex items-end justify-around gap-2 h-48 mb-2 overflow-x-auto">
        <div
          v-for="(item, index) in sortedStats"
          :key="item.name"
          class="flex flex-col items-center flex-1 min-w-0"
        >
          <span class="text-xs font-medium text-text-primary mb-1">{{ item.count }}</span>
          <div
            class="w-full max-w-[50px] rounded-t-lg transition-all duration-700"
            :style="{
              height: (item.count / maxCount * 100) + '%',
              backgroundColor: item.color,
              minHeight: '4px'
            }"
          ></div>
          <span class="text-xs text-text-tertiary mt-2 text-center">{{ item.name }}</span>
        </div>
      </div>

      <div class="flex flex-wrap gap-2 mt-4 pt-3 border-t border-border-light">
        <div v-for="item in stats.categoryStats" :key="item.name" class="flex items-center gap-1">
          <span class="w-2 h-2 rounded-sm" :style="{ backgroundColor: item.color }"></span>
          <span class="text-xs text-text-tertiary">{{ item.name }}</span>
        </div>
      </div>
    </section>

    <!-- 月度趋势 -->
    <section class="need-card mb-5">
      <h2 class="text-base font-semibold text-text-primary mb-3">📅 月度需求趋势</h2>
      <div class="overflow-x-auto">
        <table class="w-full text-xs">
          <thead>
            <tr class="border-b border-border-light">
              <th class="text-left py-2 text-text-tertiary font-normal">月份</th>
              <th class="text-right py-2 text-text-tertiary font-normal">需求数</th>
              <th class="text-right py-2 text-text-tertiary font-normal">完成数</th>
              <th class="text-right py-2 text-text-tertiary font-normal">完成率</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in stats.monthlyTrend" :key="item.month" class="border-b border-border-light">
              <td class="py-2 text-text-primary">{{ item.month }}</td>
              <td class="py-2 text-right text-text-secondary">{{ item.requests }}</td>
              <td class="py-2 text-right text-text-secondary">{{ item.completed }}</td>
              <td class="py-2 text-right text-primary-500 font-medium">
                {{ (item.completed / item.requests * 100).toFixed(1) }}%
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 小区分布 -->
    <section class="need-card mb-5">
      <h2 class="text-base font-semibold text-text-primary mb-3">🏘️ 覆盖小区分布</h2>
      <div class="space-y-2">
        <div v-for="item in stats.communityDistribution" :key="item.name" class="flex items-center gap-3">
          <span class="text-xs text-text-secondary w-16 flex-shrink-0">{{ item.name }}</span>
          <div class="flex-1 bg-cream-200 rounded-full h-2 overflow-hidden">
            <div
              class="bg-primary-400 h-full rounded-full transition-all duration-700"
              :style="{ width: (item.value / maxCommunity * 100) + '%' }"
            ></div>
          </div>
          <span class="text-xs text-text-tertiary w-8 text-right">{{ item.value }}</span>
        </div>
      </div>
    </section>

    <!-- 平台运营数据 -->
    <section class="need-card">
      <h2 class="text-base font-semibold text-text-primary mb-3">💼 平台运营概况</h2>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
        <div class="p-3 bg-primary-50 rounded-lg text-center">
          <div class="text-lg font-bold text-primary-600">¥{{ stats.overview.totalRevenue }}</div>
          <div class="text-xs text-text-tertiary">累计服务费收入</div>
        </div>
        <div class="p-3 bg-primary-50 rounded-lg text-center">
          <div class="text-lg font-bold text-primary-600">{{ stats.overview.totalPointsIssued }}</div>
          <div class="text-xs text-text-tertiary">已发放邻里积分</div>
        </div>
        <div class="p-3 bg-primary-50 rounded-lg text-center">
          <div class="text-lg font-bold text-primary-600">10%</div>
          <div class="text-xs text-text-tertiary">平台服务费率</div>
        </div>
      </div>
      <p class="text-xs text-text-tertiary mt-3 text-center">
        平台依靠付费订单10%服务费维持运营，不依赖政府补贴
      </p>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { dashboardStats } from '../data/mockData.js'

const stats = dashboardStats

const sortedStats = computed(() => {
  return [...stats.categoryStats].sort((a, b) => b.count - a.count)
})

const maxCount = computed(() => {
  return Math.max(...stats.categoryStats.map(s => s.count))
})

const maxCommunity = computed(() => {
  return Math.max(...stats.communityDistribution.map(c => c.value))
})
</script>