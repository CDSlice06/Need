<template>
  <div class="min-h-screen bg-[#FAF9F6] flex">
    <!-- 左侧：登录注册表单 -->
    <div class="w-full md:w-[420px] min-h-screen bg-white flex flex-col justify-center px-6 md:px-10 py-8 relative">
      <!-- Logo -->
      <div class="absolute top-8 left-10">
        <div class="flex items-center gap-1">
          <span class="text-2xl font-bold text-[#5CBF8A]">Need</span>
          <span class="text-lg">❤️</span>
        </div>
      </div>

      <!-- 主标题区 -->
      <div class="mb-8">
        <h1 class="text-[26px] font-bold text-[#333333] leading-tight mb-3">
          Need 连接邻里需求，<br>让互助温暖生活
        </h1>
        <p class="text-[14px] text-[#666666] mb-4">有求必应，有能必帮，共建美好社区</p>
        <!-- 标语 -->
        <div class="flex items-center justify-center gap-2 text-primary-500 text-sm font-medium mb-2">
          <span class="text-primary-400">❝❝❝</span>
          <span>有需要，就会被看见</span>
          <span class="text-primary-400">❞❞❞</span>
        </div>
        <p class="text-xs text-primary-400 text-center">Where there is need, there is recognition.</p>
      </div>

      <!-- Tab 切换 -->
      <div class="flex bg-[#F5F5F5] rounded-full mb-6 p-1">
        <button
          @click="activeTab = 'login'"
          :class="activeTab === 'login' ? 'bg-white text-[#333333] shadow-sm' : 'text-[#999999]'"
          class="flex-1 py-2.5 text-[14px] font-medium rounded-full transition-all"
        >
          登录
        </button>
        <button
          @click="activeTab = 'register'"
          :class="activeTab === 'register' ? 'bg-[#E8F5ED] text-[#5CBF8A] shadow-sm' : 'text-[#999999]'"
          class="flex-1 py-2.5 text-[14px] font-medium rounded-full transition-all flex items-center justify-center gap-1"
        >
          <span v-if="activeTab === 'register'">✓</span>
          注册
        </button>
      </div>

      <!-- 登录表单 -->
      <div v-show="activeTab === 'login' && !showForgotPassword" class="space-y-4">
        <!-- 手机号输入 -->
        <div>
          <label class="block text-[13px] text-[#666666] mb-1.5">手机号</label>
          <input
            v-model="loginForm.phone"
            type="text"
            placeholder="请输入手机号"
            class="w-full px-4 py-3 border border-[#E8E8E8] rounded-lg text-[14px] focus:outline-none focus:border-[#5CBF8A] transition-colors"
          />
        </div>

        <!-- 密码输入 -->
        <div>
          <label class="block text-[13px] text-[#666666] mb-1.5">密码</label>
          <div class="relative">
            <input
              v-model="loginForm.password"
              :type="showLoginPassword ? 'text' : 'password'"
              placeholder="请输入密码"
              class="w-full px-4 py-3 pr-10 border border-[#E8E8E8] rounded-lg text-[14px] focus:outline-none focus:border-[#5CBF8A] transition-colors"
            />
            <button
              @click="showLoginPassword = !showLoginPassword"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-[#999999] text-lg hover:text-[#666666] transition-colors"
            >{{ showLoginPassword ? '🙈' : '👁' }}</button>
          </div>
        </div>

        <!-- 记住我 & 忘记密码 -->
        <div class="flex items-center justify-between text-[12px]">
          <label class="flex items-center gap-2 text-[#666666] cursor-pointer">
            <input v-model="rememberMe" type="checkbox" class="w-4 h-4 rounded border-[#E8E8E8] text-[#5CBF8A] focus:ring-[#5CBF8A]" />
            记住我
          </label>
          <a href="#" @click.prevent="showForgotPassword = !showForgotPassword" class="text-[#5CBF8A] hover:underline">{{ showForgotPassword ? '返回登录' : '忘记密码？' }}</a>
        </div>

        <!-- 登录按钮 -->
        <button
          @click="handleLogin"
          :disabled="loading"
          class="w-full py-3.5 bg-[#5CBF8A] text-white rounded-lg text-[15px] font-medium hover:bg-[#4DAF7A] transition-colors disabled:opacity-50"
        >
          {{ loading ? '登录中...' : '登录 Need' }}
        </button>

        <!-- 注册入口 -->
        <p class="text-center text-[13px] text-[#999999]">
          还没有账号？
          <button @click="activeTab = 'register'" class="text-[#5CBF8A] hover:underline font-medium">立即注册</button>
        </p>
      </div>

      <!-- 找回密码表单 -->
      <div v-show="showForgotPassword" class="space-y-4">
        <div class="text-center mb-2">
          <h2 class="text-[18px] font-bold text-[#333333]">找回密码</h2>
          <p class="text-[13px] text-[#999999] mt-1">输入注册手机号，设置新密码</p>
        </div>

        <div>
          <label class="block text-[13px] text-[#666666] mb-1.5">手机号</label>
          <input
            v-model="forgotPasswordForm.phone"
            type="text"
            placeholder="请输入注册时的手机号"
            class="w-full px-4 py-3 border border-[#E8E8E8] rounded-lg text-[14px] focus:outline-none focus:border-[#5CBF8A] transition-colors"
          />
        </div>

        <div>
          <label class="block text-[13px] text-[#666666] mb-1.5">新密码</label>
          <div class="relative">
            <input
              v-model="forgotPasswordForm.newPassword"
              :type="showForgotPasswordForm ? 'text' : 'password'"
              placeholder="请输入新密码（至少6位）"
              class="w-full px-4 py-3 pr-10 border border-[#E8E8E8] rounded-lg text-[14px] focus:outline-none focus:border-[#5CBF8A] transition-colors"
            />
            <button
              @click="showForgotPasswordForm = !showForgotPasswordForm"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-[#999999] text-lg hover:text-[#666666] transition-colors"
            >{{ showForgotPasswordForm ? '🙈' : '👁' }}</button>
          </div>
        </div>

        <div>
          <label class="block text-[13px] text-[#666666] mb-1.5">确认新密码</label>
          <div class="relative">
            <input
              v-model="forgotPasswordForm.confirmPassword"
              :type="showForgotPasswordForm ? 'text' : 'password'"
              placeholder="请再次输入新密码"
              class="w-full px-4 py-3 pr-10 border border-[#E8E8E8] rounded-lg text-[14px] focus:outline-none focus:border-[#5CBF8A] transition-colors"
            />
            <button
              @click="showForgotPasswordForm = !showForgotPasswordForm"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-[#999999] text-lg hover:text-[#666666] transition-colors"
            >{{ showForgotPasswordForm ? '🙈' : '👁' }}</button>
          </div>
        </div>

        <button
          @click="handleResetPassword"
          :disabled="loading"
          class="w-full py-3.5 bg-[#5CBF8A] text-white rounded-lg text-[15px] font-medium hover:bg-[#4DAF7A] transition-colors disabled:opacity-50"
        >
          {{ loading ? '重置中...' : '重置密码' }}
        </button>
      </div>

      <!-- 注册表单 -->
      <div v-show="activeTab === 'register'" class="space-y-4">
        <div>
          <label class="block text-[13px] text-[#666666] mb-1.5">姓名</label>
          <input
            v-model="registerForm.name"
            type="text"
            placeholder="请输入您的姓名"
            class="w-full px-4 py-3 border border-[#E8E8E8] rounded-lg text-[14px] focus:outline-none focus:border-[#5CBF8A] transition-colors"
          />
        </div>

        <div>
          <label class="block text-[13px] text-[#666666] mb-1.5">手机号</label>
          <input
            v-model="registerForm.phone"
            type="text"
            placeholder="请输入11位手机号"
            class="w-full px-4 py-3 border border-[#E8E8E8] rounded-lg text-[14px] focus:outline-none focus:border-[#5CBF8A] transition-colors"
          />
        </div>

        <div>
          <label class="block text-[13px] text-[#666666] mb-1.5">密码</label>
          <div class="relative">
            <input
              v-model="registerForm.password"
              :type="showRegisterPassword ? 'text' : 'password'"
              placeholder="请设置密码（至少6位）"
              class="w-full px-4 py-3 pr-10 border border-[#E8E8E8] rounded-lg text-[14px] focus:outline-none focus:border-[#5CBF8A] transition-colors"
            />
            <button
              @click="showRegisterPassword = !showRegisterPassword"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-[#999999] text-lg hover:text-[#666666] transition-colors"
            >{{ showRegisterPassword ? '🙈' : '👁' }}</button>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-[13px] text-[#666666] mb-1.5">身份角色</label>
            <select
              v-model="registerForm.role"
              class="w-full px-4 py-3 border border-[#E8E8E8] rounded-lg text-[14px] focus:outline-none focus:border-[#5CBF8A] transition-colors bg-white"
            >
              <option value="">请选择</option>
              <option value="上班族">上班族</option>
              <option value="学生">学生</option>
              <option value="退休老人">退休老人</option>
              <option value="全职宝妈">全职宝妈</option>
              <option value="自由职业">自由职业</option>
            </select>
          </div>
          <div>
            <label class="block text-[13px] text-[#666666] mb-1.5">所在省份</label>
            <select
              v-model="registerForm.province"
              class="w-full px-4 py-3 border border-[#E8E8E8] rounded-lg text-[14px] focus:outline-none focus:border-[#5CBF8A] transition-colors bg-white"
            >
              <option value="">请选择</option>
              <option value="北京市">北京市</option>
              <option value="上海市">上海市</option>
              <option value="广东省">广东省</option>
              <option value="江苏省">江苏省</option>
              <option value="浙江省">浙江省</option>
              <option value="山东省">山东省</option>
              <option value="河南省">河南省</option>
              <option value="四川省">四川省</option>
              <option value="湖北省">湖北省</option>
              <option value="湖南省">湖南省</option>
              <option value="河北省">河北省</option>
              <option value="福建省">福建省</option>
              <option value="陕西省">陕西省</option>
              <option value="辽宁省">辽宁省</option>
              <option value="安徽省">安徽省</option>
              <option value="江西省">江西省</option>
              <option value="重庆市">重庆市</option>
              <option value="天津市">天津市</option>
              <option value="其他">其他</option>
            </select>
          </div>
        </div>

        <button
          @click="handleRegister"
          :disabled="loading"
          class="w-full py-3.5 bg-[#5CBF8A] text-white rounded-lg text-[15px] font-medium hover:bg-[#4DAF7A] transition-colors disabled:opacity-50 mt-2"
        >
          {{ loading ? '注册中...' : '注册 Need' }}
        </button>

        <p class="text-center text-[13px] text-[#999999]">
          已有账号？
          <button @click="activeTab = 'login'" class="text-[#5CBF8A] hover:underline font-medium">立即登录</button>
        </p>
      </div>

      <!-- 底部协议 -->
      <div class="mt-6 pt-4 border-t border-[#E8E8E8]">
        <p class="text-[11px] text-[#999999] text-center leading-relaxed">
          继续使用即表示您同意 Need 的
          <a href="#" class="text-[#5CBF8A] hover:underline">服务条款</a>
          和
          <a href="#" class="text-[#5CBF8A] hover:underline">隐私政策</a>
        </p>
        <p class="text-[11px] text-[#999999] text-center mt-3 flex items-center justify-center gap-1">
          <span>❤️</span>
          为生活中的每一个需要，找到温暖的解决方案
        </p>
      </div>
    </div>

    <!-- 右侧：功能展示 -->
    <div class="hidden md:flex flex-1 p-8 flex-col gap-5 overflow-auto">
      <!-- 第一行：社区互助 + 生活服务 -->
      <div class="grid grid-cols-2 gap-5">
        <!-- 社区互助 -->
        <div class="bg-white rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)] transition-shadow">
          <div class="flex items-start justify-between">
            <div>
              <h3 class="text-[16px] font-bold text-[#333333] mb-2">社区互助</h3>
              <p class="text-[13px] text-[#666666] mb-1">邻里互帮互助</p>
              <p class="text-[13px] text-[#666666]">让社区更温暖</p>
            </div>
            <div class="w-16 h-16 bg-[#E8F5ED] rounded-xl flex items-center justify-center text-3xl">
              🤝
            </div>
          </div>
          <div class="mt-4 flex items-center gap-2">
            <div class="w-8 h-8 bg-[#D4EDDA] rounded-lg flex items-center justify-center text-lg">💚</div>
          </div>
        </div>

        <!-- 生活服务 -->
        <div class="bg-white rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)] transition-shadow">
          <div class="flex items-start justify-between">
            <div>
              <h3 class="text-[16px] font-bold text-[#333333] mb-2">生活服务</h3>
              <p class="text-[13px] text-[#666666] mb-1">解决生活琐事</p>
              <p class="text-[13px] text-[#666666]">节省时间精力</p>
            </div>
            <div class="w-16 h-16 bg-[#E3F2FD] rounded-xl flex items-center justify-center text-3xl">
              🔧
            </div>
          </div>
          <div class="mt-4 flex items-center gap-2">
            <div class="w-8 h-8 bg-[#BBDEFB] rounded-lg flex items-center justify-center text-lg">🏠</div>
          </div>
        </div>
      </div>

      <!-- 第二行：大图品牌展示 -->
      <div class="bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)] transition-shadow relative overflow-hidden">
        <div class="text-center py-8">
          <div class="text-5xl font-bold text-[#5CBF8A] mb-3">Need<span class="text-red-400">❤️</span></div>
          <p class="text-[14px] text-[#666666]">让每一个需要被看见，让每一份善意被连接</p>
        </div>
        <div class="flex items-center justify-center gap-6 py-4">
          <div class="text-center">
            <div class="w-12 h-12 bg-[#E8F5ED] rounded-full flex items-center justify-center text-xl mb-1 mx-auto">👨‍👩‍👧</div>
          </div>
          <div class="text-center">
            <div class="w-12 h-12 bg-[#E8F5ED] rounded-full flex items-center justify-center text-xl mb-1 mx-auto">👴</div>
          </div>
          <div class="text-center">
            <div class="w-12 h-12 bg-[#E8F5ED] rounded-full flex items-center justify-center text-xl mb-1 mx-auto">🤝</div>
          </div>
          <div class="text-center">
            <div class="w-12 h-12 bg-[#E8F5ED] rounded-full flex items-center justify-center text-xl mb-1 mx-auto">👵</div>
          </div>
          <div class="text-center">
            <div class="w-12 h-12 bg-[#E8F5ED] rounded-full flex items-center justify-center text-xl mb-1 mx-auto">📍</div>
          </div>
        </div>
      </div>

      <!-- 第三行：求助发布 / 便民信息 / 爱心传递 -->
      <div class="grid grid-cols-3 gap-5">
        <!-- 求助发布 -->
        <div class="bg-white rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)] transition-shadow">
          <div class="flex items-start gap-3">
            <div class="w-12 h-12 bg-[#FFF5F0] rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
              📱
            </div>
            <div>
              <h3 class="text-[14px] font-bold text-[#333333] mb-1">求助发布</h3>
              <p class="text-[12px] text-[#666666] leading-relaxed">一键发布需求<br>快速获得帮助</p>
            </div>
          </div>
        </div>

        <!-- 便民信息 -->
        <div class="bg-white rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)] transition-shadow">
          <div class="flex items-start gap-3">
            <div class="w-12 h-12 bg-[#FFF8E7] rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
              🔍
            </div>
            <div>
              <h3 class="text-[14px] font-bold text-[#333333] mb-1">便民信息</h3>
              <p class="text-[12px] text-[#666666] leading-relaxed">实用信息聚合<br>生活更便捷</p>
            </div>
          </div>
        </div>

        <!-- 爱心传递 -->
        <div class="bg-white rounded-2xl p-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)] transition-shadow">
          <div class="flex items-start gap-3">
            <div class="w-12 h-12 bg-[#FFEBEE] rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
              ❤️
            </div>
            <div>
              <h3 class="text-[14px] font-bold text-[#333333] mb-1">爱心传递</h3>
              <p class="text-[12px] text-[#666666] leading-relaxed">分享爱心时刻<br>传递温暖力量</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 错误提示 -->
    <div
      v-if="error"
      class="fixed top-6 left-1/2 -translate-x-1/2 bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm shadow-lg z-50"
    >
      {{ error }}
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { login, register, resetPassword } from '../utils/auth.js'
import { dashboardStats, users } from '../data/mockData.js'

const router = useRouter()
const activeTab = ref('login')
const loading = ref(false)
const error = ref('')
const showLoginPassword = ref(false)
const showRegisterPassword = ref(false)
const showForgotPassword = ref(false)
const showForgotPasswordForm = ref(false)
const rememberMe = ref(false)

// 页面加载时恢复记住的手机号
onMounted(() => {
  const savedPhone = localStorage.getItem('need_remember_phone')
  if (savedPhone) {
    loginForm.phone = savedPhone
    rememberMe.value = true
  }
})

const loginForm = reactive({
  phone: '',
  password: '',
})

const registerForm = reactive({
  name: '',
  phone: '',
  password: '',
  role: '',
  province: '',
  community: '',
})

const forgotPasswordForm = reactive({
  phone: '',
  newPassword: '',
  confirmPassword: '',
})

async function handleLogin() {
  if (!loginForm.phone || !loginForm.password) {
    error.value = '请输入手机号和密码'
    setTimeout(() => error.value = '', 3000)
    return
  }
  loading.value = true
  const result = login(loginForm.phone, loginForm.password, rememberMe.value)
  loading.value = false
  if (result.success) {
    // 记住我：保存手机号到 localStorage
    if (rememberMe.value) {
      localStorage.setItem('need_remember_phone', loginForm.phone)
    } else {
      localStorage.removeItem('need_remember_phone')
    }
    router.push('/')
  } else {
    error.value = result.message
    setTimeout(() => error.value = '', 3000)
  }
}

async function handleRegister() {
  if (!registerForm.name || !registerForm.phone || !registerForm.password) {
    error.value = '请填写所有必填字段'
    setTimeout(() => error.value = '', 3000)
    return
  }
  if (registerForm.phone.length !== 11) {
    error.value = '请输入正确的11位手机号'
    setTimeout(() => error.value = '', 3000)
    return
  }
  if (registerForm.password.length < 6) {
    error.value = '密码长度不能少于6位'
    setTimeout(() => error.value = '', 3000)
    return
  }
  loading.value = true
  const result = register({
    name: registerForm.name,
    phone: registerForm.phone,
    password: registerForm.password,
    role: registerForm.role,
    province: registerForm.province,
    community: '阳光花园小区',
  })
  loading.value = false
  if (result.success) {
    dashboardStats.overview.totalUsers++
    // 同步到 mockData 的 users 数组
    users.push({
      id: result.user.id,
      name: result.user.name,
      role: result.user.role,
      community: result.user.community,
      skills: result.user.skills || [],
      avatar: '',
    })
    router.push('/')
  } else {
    error.value = result.message
    setTimeout(() => error.value = '', 3000)
  }
}

async function handleResetPassword() {
  if (!forgotPasswordForm.phone || !forgotPasswordForm.newPassword || !forgotPasswordForm.confirmPassword) {
    error.value = '请填写所有字段'
    setTimeout(() => error.value = '', 3000)
    return
  }
  if (forgotPasswordForm.newPassword !== forgotPasswordForm.confirmPassword) {
    error.value = '两次输入的密码不一致'
    setTimeout(() => error.value = '', 3000)
    return
  }
  if (forgotPasswordForm.newPassword.length < 6) {
    error.value = '新密码长度不能少于6位'
    setTimeout(() => error.value = '', 3000)
    return
  }
  loading.value = true
  const result = resetPassword(forgotPasswordForm.phone, forgotPasswordForm.newPassword)
  loading.value = false
  if (result.success) {
    // 重置成功后返回登录表单
    forgotPasswordForm.phone = ''
    forgotPasswordForm.newPassword = ''
    forgotPasswordForm.confirmPassword = ''
    showForgotPassword.value = false
    error.value = result.message
    setTimeout(() => error.value = '', 3000)
  } else {
    error.value = result.message
    setTimeout(() => error.value = '', 3000)
  }
}
</script>