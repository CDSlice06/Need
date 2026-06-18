<template>
  <!--
    PublishPage.vue - 发布服务/求助页（新设计风格）
  -->
  <div class="page-container pb-16 md:pb-0">
    <div class="max-w-xl mx-auto px-4 md:px-0">
      <!-- 页面标题 -->
      <div class="mb-5 text-center">
        <h1 class="text-xl font-bold text-text-primary mb-1">✏️ 发布服务 / 求助</h1>
        <p class="text-xs text-text-tertiary">
          无需资质认证 · 人人可发布 · 付费/无偿自由选择
        </p>
      </div>

      <!-- 发布类型选择 -->
      <div class="need-card mb-4">
        <div class="flex gap-3">
          <button
            @click="publishType = 'service'"
            class="flex-1 py-3 rounded-lg text-center transition-all border-2"
            :class="publishType === 'service' ? 'border-primary-500 bg-primary-50 text-primary-600' : 'border-border-light text-text-tertiary hover:bg-cream-100'"
          >
            <div class="text-xl mb-1">🛠️</div>
            <div class="text-sm font-medium">发布服务</div>
            <div class="text-xs opacity-75">我有一技之长</div>
          </button>
          <button
            @click="publishType = 'request'"
            class="flex-1 py-3 rounded-lg text-center transition-all border-2"
            :class="publishType === 'request' ? 'border-primary-500 bg-primary-50 text-primary-600' : 'border-border-light text-text-tertiary hover:bg-cream-100'"
          >
            <div class="text-xl mb-1">🙏</div>
            <div class="text-sm font-medium">发布求助</div>
            <div class="text-xs opacity-75">我需要帮忙</div>
          </button>
        </div>
      </div>

      <!-- 发布表单 -->
      <div class="need-card">
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <!-- 标题 -->
          <div>
            <label class="block text-sm font-medium text-text-primary mb-1.5">
              {{ publishType === 'service' ? '服务标题' : '求助标题' }} <span class="text-red-400">*</span>
            </label>
            <input
              v-model="form.title"
              type="text"
              :placeholder="publishType === 'service' ? '例如：周末家电小修小补...' : '例如：洗衣机坏了需要维修...'"
              class="input-field"
              required
            />
          </div>

          <!-- 类型 -->
          <div>
            <label class="block text-sm font-medium text-text-primary mb-1.5">类型 <span class="text-red-400">*</span></label>
            <select v-model="form.type" class="input-field bg-white" required>
              <option value="">请选择类型</option>
              <option v-for="t in types" :key="t" :value="t">{{ t }}</option>
            </select>
          </div>

          <!-- 服务模式 -->
          <div>
            <label class="block text-sm font-medium text-text-primary mb-1.5">服务模式 <span class="text-red-400">*</span></label>
            <div class="flex gap-3">
              <button
                type="button"
                @click="form.mode = 'paid'"
                class="flex-1 py-2.5 rounded-lg text-center text-sm transition-all border-2"
                :class="form.mode === 'paid' ? 'border-red-400 bg-red-50 text-red-500' : 'border-border-light text-text-tertiary'"
              >
                💰 付费服务
              </button>
              <button
                type="button"
                @click="form.mode = 'free'"
                class="flex-1 py-2.5 rounded-lg text-center text-sm transition-all border-2"
                :class="form.mode === 'free' ? 'border-primary-500 bg-primary-50 text-primary-600' : 'border-border-light text-text-tertiary'"
              >
                🤝 无偿互助
              </button>
            </div>
            <div v-if="form.mode === 'paid'" class="mt-3">
              <label class="block text-xs text-text-tertiary mb-1">价格（元/次）</label>
              <input v-model="form.price" type="number" placeholder="例如：50" class="input-field" min="1" />
              <p class="text-xs text-text-tertiary mt-1">
                平台收取10%服务费，实际到账 {{ form.price ? '¥' + (form.price * 0.9).toFixed(0) : '—' }}
              </p>
            </div>
            <div v-if="form.mode === 'free'" class="mt-3 p-2 bg-primary-50 rounded-lg text-xs text-primary-600">
              完成无偿互助任务可获得 <strong>30-60 邻里积分</strong> 奖励
            </div>
          </div>

          <!-- 详细描述 -->
          <div>
            <label class="block text-sm font-medium text-text-primary mb-1.5">详细描述</label>
            <textarea
              v-model="form.detail"
              rows="3"
              :placeholder="publishType === 'service' ? '描述你的技能、可服务时间...' : '描述你的需求、时间要求...'"
              class="input-field resize-none"
            ></textarea>
          </div>

          <!-- 预计时长 -->
          <div>
            <label class="block text-sm font-medium text-text-primary mb-1.5">预计时长</label>
            <select v-model="form.duration" class="input-field bg-white">
              <option value="">请选择</option>
              <option value="1小时内">1小时内</option>
              <option value="1-2小时">1-2小时</option>
              <option value="2-4小时">2-4小时</option>
              <option value="半天">半天</option>
              <option value="灵活安排">灵活安排</option>
            </select>
          </div>

          <!-- 位置 -->
          <div>
            <label class="block text-sm font-medium text-text-primary mb-1.5">位置</label>
            <input v-model="form.location" type="text" placeholder="例如：阳光花园小区3栋" class="input-field" />
          </div>

          <!-- 发布分区 -->
          <div>
            <label class="block text-sm font-medium text-text-primary mb-1.5">发布分区 <span class="text-red-400">*</span></label>
            <select v-model="form.zone" class="input-field bg-white" required>
              <option v-for="z in publishableZones" :key="z.key" :value="z.key">{{ z.icon }} {{ z.name }} - {{ z.desc }}</option>
            </select>
          </div>

          <!-- 提醒 -->
          <div class="p-3 bg-primary-50 rounded-lg text-center">
            <p class="text-xs text-primary-600">
              ✅ 本平台不设职业门槛、无需上传资质证书
            </p>
            <p class="text-xs text-primary-500 mt-1">
              "不分职业，人人可输出价值"
            </p>
          </div>

          <!-- 提交按钮 -->
          <button type="submit" class="btn-primary w-full py-3" :disabled="submitted">
            {{ submitted ? '✅ 发布成功！' : publishType === 'service' ? '🚀 发布服务' : '📢 发布求助' }}
          </button>
        </form>

        <!-- 发布成功提示 -->
        <div v-if="submitted" class="mt-4 p-4 bg-green-50 rounded-lg text-center fade-in">
          <div class="text-2xl mb-2">🎉</div>
          <p class="text-green-700 font-medium">发布成功！</p>
          <p class="text-xs text-green-500 mt-1">
            {{ publishType === 'service' ? '你的服务已发布，等待邻居联系' : '你的求助已发布，周边邻居将响应' }}
          </p>
          <button @click="resetForm" class="btn-outline mt-3 text-xs">继续发布</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { communityPosts, paidOrders, freeTasks, dashboardStats, communityZones, myRequests, myServices } from '../data/mockData.js'
import { getCurrentUser, updateCurrentUser } from '../utils/auth.js'

const publishType = ref('service')
const submitted = ref(false)

// 可发布的分区（排除 A 区反馈）
const publishableZones = communityZones.filter(z => z.key !== 'A')

const types = [
  '家电维修', '课业辅导', '老人陪护', '跑腿代办',
  '电脑维修', '手工教学', '家政清洁', '育儿互助',
  '烹饪教学', '水电维修', '木工维修', '其他便民服务',
]

const form = reactive({
  title: '',
  type: '',
  mode: 'paid',
  price: '',
  detail: '',
  duration: '',
  location: '阳光花园小区',
  zone: 'C',
})

// 从当前用户读取默认位置
onMounted(() => {
  const user = getCurrentUser()
  if (user?.community) {
    form.location = user.community
  }
})

function handleSubmit() {
  if (!form.title || !form.type || !form.mode) return

  const user = getCurrentUser()
  const publisher = user || { name: '匿名用户', role: '居民', community: '阳光花园小区' }
  const now = new Date().toISOString().slice(0, 10)
  const zone = form.zone || 'C'
  const zoneName = communityZones.find(z => z.key === zone)?.name || '民生供需发布'

  // 创建帖子对象
  const post = {
    id: 'p' + Date.now().toString(36),
    zone,
    zoneName,
    author: publisher,
    title: form.title,
    content: form.detail,
    type: form.type,
    mode: form.mode,
    price: form.mode === 'paid' ? Number(form.price) || 0 : 0,
    points: form.mode === 'free' ? 30 : 0,
    detail: form.detail,
    duration: form.duration,
    location: form.location || '阳光花园小区',
    status: '待接单',
    createTime: now,
    tags: [form.mode === 'paid' ? '#有偿便民劳务接单' : '#邻里无偿民生帮扶'],
    likes: 0,
    comments: 0,
    isHot: false,
  }

  // 写入社区帖子列表
  communityPosts.unshift(post)

  // 根据模式写入对应订单列表
  if (form.mode === 'paid') {
    paidOrders.unshift({
      id: 'po' + Date.now().toString(36),
      title: form.title,
      type: form.type,
      price: Number(form.price) || 0,
      unit: '次',
      publisher,
      status: '待接单',
      tags: ['#有偿便民劳务接单'],
      detail: form.detail,
      serviceFee: Math.round((Number(form.price) || 0) * 0.1),
      createTime: now,
      location: form.location || '阳光花园小区',
    })
  } else {
    freeTasks.unshift({
      id: 'ft' + Date.now().toString(36),
      title: form.title,
      type: form.type,
      points: 30,
      publisher,
      status: '待领取',
      tags: ['#邻里无偿民生帮扶'],
      detail: form.detail,
      createTime: now,
      location: form.location || '阳光花园小区',
      frequency: '单次',
    })
  }

  // 更新看板统计
  dashboardStats.overview.totalOrders++
  // 更新分类统计
  const cat = dashboardStats.categoryStats.find(c => c.name === form.type)
  if (cat) {
    cat.count++
  } else {
    dashboardStats.categoryStats.push({ name: form.type, count: 1, color: '#94d8b3' })
  }

  // 更新用户资料
  if (user) {
    if (publishType.value === 'service') {
      myServices.push({ id: 'sv' + Date.now().toString(36), title: form.title, type: form.type, status: '已发布', createTime: now, price: Number(form.price) || 0 })
      updateCurrentUser({ myServices: [...(user.myServices || []), { id: 'sv' + Date.now().toString(36), title: form.title, type: form.type, status: '已发布', createTime: now, price: Number(form.price) || 0 }] })
    } else {
      myRequests.push({ id: 'rq' + Date.now().toString(36), title: form.title, type: form.type, status: '待接单', createTime: now, price: Number(form.price) || 0 })
      updateCurrentUser({ myRequests: [...(user.myRequests || []), { id: 'rq' + Date.now().toString(36), title: form.title, type: form.type, status: '待接单', createTime: now, price: Number(form.price) || 0 }] })
    }
  }

  submitted.value = true
}

function resetForm() {
  submitted.value = false
  form.title = ''
  form.type = ''
  form.mode = 'paid'
  form.price = ''
  form.detail = ''
  form.duration = ''
  form.location = '阳光花园小区'
  form.zone = 'C'
}
</script>