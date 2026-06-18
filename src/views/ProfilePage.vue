<template>
  <!--
    ProfilePage.vue - 个人中心（新设计风格）
  -->
  <div class="page-container pb-16 md:pb-0">
    <!-- 用户信息卡片 -->
    <div class="need-card mb-4">
      <div class="flex flex-col md:flex-row items-center md:items-start gap-4">
        <div class="w-16 h-16 bg-primary-300 rounded-full flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
          {{ user.name.charAt(0) }}
        </div>
        <div class="flex-1 text-center md:text-left">
          <div class="flex items-center justify-center md:justify-start gap-2">
            <h2 class="text-lg font-bold text-text-primary">{{ user.name }}</h2>
            <span class="text-xs bg-primary-100 text-primary-600 px-1.5 py-0.5 rounded">{{ userLevel }}</span>
          </div>
          <p class="text-xs text-text-tertiary">{{ user.role }} · {{ user.community }}</p>
          <div class="flex flex-wrap gap-1 mt-2 justify-center md:justify-start">
            <span v-for="skill in user.skills" :key="skill" class="text-xs bg-primary-50 text-primary-600 px-2 py-0.5 rounded-full">
              {{ skill }}
            </span>
          </div>
        </div>
        <div class="flex gap-4 md:gap-6">
          <div class="text-center">
            <div class="text-lg font-bold text-primary-500">{{ user.points }}</div>
            <div class="text-xs text-text-tertiary">邻里积分</div>
          </div>
          <div class="text-center">
            <div class="text-lg font-bold text-red-500">¥{{ user.totalEarned }}</div>
            <div class="text-xs text-text-tertiary">累计收入</div>
          </div>
        </div>
        <button class="btn-outline text-xs flex-shrink-0" @click="openEdit">✏️ 编辑资料</button>
      </div>
    </div>

    <!-- 数据统计 -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
      <div class="need-card text-center py-2">
        <div class="text-lg font-bold text-primary-500">{{ user.completedOrders }}</div>
        <div class="text-xs text-text-tertiary">完成付费订单</div>
      </div>
      <div class="need-card text-center py-2">
        <div class="text-lg font-bold text-primary-500">{{ user.completedTasks }}</div>
        <div class="text-xs text-text-tertiary">完成无偿任务</div>
      </div>
      <div class="need-card text-center py-2">
        <div class="text-lg font-bold text-primary-500">{{ myRequests.length }}</div>
        <div class="text-xs text-text-tertiary">发布求助</div>
      </div>
      <div class="need-card text-center py-2">
        <div class="text-lg font-bold text-primary-500">{{ myServices.length }}</div>
        <div class="text-xs text-text-tertiary">提供服务</div>
      </div>
    </div>

    <!-- 双向身份Tab -->
    <div class="need-card mb-4">
      <div class="flex gap-2 mb-3">
        <button
          @click="activeTab = 'requests'"
          class="flex-1 py-2 rounded-lg text-center text-sm font-medium transition-all"
          :class="activeTab === 'requests' ? 'bg-primary-500 text-white' : 'bg-cream-100 text-text-secondary'"
        >
          🙏 我发布的求助 ({{ myRequests.length }})
        </button>
        <button
          @click="activeTab = 'services'"
          class="flex-1 py-2 rounded-lg text-center text-sm font-medium transition-all"
          :class="activeTab === 'services' ? 'bg-primary-500 text-white' : 'bg-cream-100 text-text-secondary'"
        >
          🛠️ 我提供的服务 ({{ myServices.length }})
        </button>
      </div>

      <p class="text-xs text-text-tertiary mb-3 text-center">
        💡 Need平台无固定"求助者/服务者"身份标签，所有人既可求助也可提供服务
      </p>

      <!-- 求助列表 -->
      <div v-if="activeTab === 'requests'" class="space-y-2">
        <div v-if="myRequests.length === 0" class="text-center py-8 text-text-tertiary">
          <div class="text-2xl mb-2">📭</div>
          <p>暂无求助记录</p>
        </div>
        <div
          v-for="req in myRequests"
          :key="req.id"
          class="flex items-center gap-3 p-3 bg-cream-100 rounded-lg"
        >
          <span class="text-lg">{{ req.price > 0 ? '💰' : '🤝' }}</span>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-text-primary truncate">{{ req.title }}</p>
            <p class="text-xs text-text-tertiary">{{ req.type }} · {{ req.createTime }}</p>
          </div>
          <div class="text-right flex-shrink-0">
            <span
              class="text-xs px-2 py-0.5 rounded-full"
              :class="statusClass(req.status)"
            >
              {{ req.status }}
            </span>
            <p v-if="req.price > 0" class="text-sm font-bold text-red-500 mt-0.5">¥{{ req.price }}</p>
            <p v-else class="text-xs text-primary-500 mt-0.5">+{{ req.points }}积分</p>
          </div>
        </div>
      </div>

      <!-- 服务列表 -->
      <div v-if="activeTab === 'services'" class="space-y-2">
        <div v-if="myServices.length === 0" class="text-center py-8 text-text-tertiary">
          <div class="text-2xl mb-2">🛠️</div>
          <p>暂无服务记录</p>
        </div>
        <div
          v-for="svc in myServices"
          :key="svc.id"
          class="flex items-center gap-3 p-3 bg-cream-100 rounded-lg"
        >
          <span class="text-lg">{{ svc.price > 0 ? '💰' : '🤝' }}</span>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-text-primary truncate">{{ svc.title }}</p>
            <p class="text-xs text-text-tertiary">{{ svc.type }} · {{ svc.createTime }}</p>
          </div>
          <div class="text-right flex-shrink-0">
            <span
              class="text-xs px-2 py-0.5 rounded-full"
              :class="statusClass(svc.status)"
            >
              {{ svc.status }}
            </span>
            <p v-if="svc.price > 0" class="text-sm font-bold text-red-500 mt-0.5">¥{{ svc.price }}</p>
            <p v-else class="text-xs text-primary-500 mt-0.5">+{{ svc.points }}积分</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 积分兑换入口 -->
    <div class="need-card">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="font-medium text-text-primary">🎁 积分兑换</h3>
          <p class="text-xs text-text-tertiary mt-1">当前积分 {{ user.points }}，可兑换生活物资</p>
        </div>
        <router-link to="/free-aid" class="btn-primary text-xs">去兑换</router-link>
      </div>
    </div>

    <!-- 编辑资料弹窗 -->
    <div v-if="showEditModal" class="fixed inset-0 bg-black/30 flex items-center justify-center z-50" @click.self="showEditModal = false">
      <div class="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
        <h3 class="text-lg font-bold text-text-primary mb-4">编辑个人资料</h3>
        <div class="space-y-3">
          <div>
            <label class="block text-sm text-text-primary mb-1">姓名</label>
            <input v-model="editForm.name" type="text" class="input-field" />
          </div>
          <div>
            <label class="block text-sm text-text-primary mb-1">角色</label>
            <select v-model="editForm.role" class="input-field bg-white">
              <option value="上班族">上班族</option>
              <option value="学生">学生</option>
              <option value="退休老人">退休老人</option>
              <option value="全职宝妈">全职宝妈</option>
              <option value="自由职业">自由职业</option>
              <option value="普通居民">普通居民</option>
            </select>
          </div>
          <div>
            <label class="block text-sm text-text-primary mb-1">小区</label>
            <input v-model="editForm.community" type="text" class="input-field" placeholder="例如：阳光花园小区3栋" />
          </div>
          <div>
            <label class="block text-sm text-text-primary mb-1">技能标签（逗号分隔）</label>
            <input v-model="editForm.skillsText" type="text" class="input-field" placeholder="例如：家电维修, 英语辅导" />
          </div>
        </div>
        <div class="flex gap-2 mt-5">
          <button class="btn-outline flex-1" @click="showEditModal = false">取消</button>
          <button class="btn-primary flex-1" @click="saveProfile">保存</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { getCurrentUserFull } from '../utils/auth.js'
import { updateCurrentUser } from '../utils/auth.js'

const profileTrigger = ref(0)
const user = computed(() => {
  void profileTrigger.value
  return getCurrentUserFull() || { name: '用户', role: '', community: '', skills: [], points: 0, totalEarned: 0, completedOrders: 0, completedTasks: 0, myRequests: [], myServices: [] }
})
const activeTab = ref('services')

const userLevel = computed(() => {
  const pts = user.value?.points || 0
  if (pts >= 1000) return 'Lv.5'
  if (pts >= 600) return 'Lv.4'
  if (pts >= 300) return 'Lv.3'
  if (pts >= 100) return 'Lv.2'
  return 'Lv.1'
})

const myRequests = computed(() => user.value?.myRequests || [])
const myServices = computed(() => user.value?.myServices || [])

// 编辑资料
const showEditModal = ref(false)
const editForm = reactive({
  name: '',
  role: '',
  community: '',
  skillsText: '',
})

function openEdit() {
  const u = user.value
  editForm.name = u.name || ''
  editForm.role = u.role || ''
  editForm.community = u.community || ''
  editForm.skillsText = (u.skills || []).join(', ')
  showEditModal.value = true
}

function saveProfile() {
  const skills = editForm.skillsText.split(',').map(s => s.trim()).filter(Boolean)
  updateCurrentUser({
    name: editForm.name,
    role: editForm.role,
    community: editForm.community,
    skills,
  })
  showEditModal.value = false
  profileTrigger.value++
}

function statusClass(status) {
  const map = {
    '待接单': 'bg-yellow-50 text-yellow-600',
    '进行中': 'bg-blue-50 text-blue-600',
    '已完成': 'bg-green-50 text-green-600',
    '已发布': 'bg-primary-50 text-primary-600',
  }
  return map[status] || 'bg-cream-100 text-text-tertiary'
}
</script>