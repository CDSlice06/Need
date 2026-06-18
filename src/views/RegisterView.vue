<template>
  <!--
    RegisterView.vue - 注册页面
    手机号 + 密码 + 基本信息注册，匹配现有设计风格 #5a8f6e
  -->
  <div class="min-h-screen bg-cream-100 flex items-center justify-center px-4 py-8">
    <div class="w-full max-w-md">
      <!-- Logo 区域 -->
      <div class="text-center mb-6">
        <router-link to="/" class="inline-flex items-center gap-2">
          <div class="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            N
          </div>
          <span class="font-bold text-2xl text-text-primary">Need</span>
        </router-link>
        <p class="text-sm text-text-tertiary mt-2">加入邻里互助社区</p>
      </div>

      <!-- 注册卡片 -->
      <div class="need-card">
        <h2 class="text-xl font-bold text-text-primary text-center mb-2">创建账号</h2>
        <p class="text-sm text-text-tertiary text-center mb-6">
          无需资质认证，人人平等参与
        </p>

        <!-- 错误提示 -->
        <div v-if="errorMsg" class="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600 text-center">
          {{ errorMsg }}
        </div>

        <!-- 成功提示 -->
        <div v-if="successMsg" class="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-600 text-center">
          {{ successMsg }}
        </div>

        <form @submit.prevent="handleRegister" class="space-y-4">
          <!-- 姓名 -->
          <div>
            <label class="block text-sm font-medium text-text-primary mb-1.5">
              姓名 <span class="text-red-400">*</span>
            </label>
            <div class="flex items-center gap-2 bg-cream-100 border border-border-light rounded-lg px-3 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
              <span class="text-text-tertiary">👤</span>
              <input
                v-model="form.name"
                type="text"
                placeholder="请输入姓名"
                class="flex-1 py-2.5 text-sm outline-none bg-transparent text-text-primary"
              />
            </div>
          </div>

          <!-- 手机号 -->
          <div>
            <label class="block text-sm font-medium text-text-primary mb-1.5">
              手机号 <span class="text-red-400">*</span>
            </label>
            <div class="flex items-center gap-2 bg-cream-100 border border-border-light rounded-lg px-3 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
              <span class="text-text-tertiary">📱</span>
              <input
                v-model="form.phone"
                type="tel"
                maxlength="11"
                placeholder="请输入11位手机号"
                class="flex-1 py-2.5 text-sm outline-none bg-transparent text-text-primary"
              />
            </div>
          </div>

          <!-- 密码 -->
          <div>
            <label class="block text-sm font-medium text-text-primary mb-1.5">
              密码 <span class="text-red-400">*</span>
            </label>
            <div class="flex items-center gap-2 bg-cream-100 border border-border-light rounded-lg px-3 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
              <span class="text-text-tertiary">🔒</span>
              <input
                v-model="form.password"
                :type="showPwd ? 'text' : 'password'"
                placeholder="至少6位密码"
                class="flex-1 py-2.5 text-sm outline-none bg-transparent text-text-primary"
              />
              <button type="button" @click="showPwd = !showPwd" class="text-text-tertiary hover:text-text-secondary text-sm">
                {{ showPwd ? '🙈' : '👁️' }}
              </button>
            </div>
          </div>

          <!-- 确认密码 -->
          <div>
            <label class="block text-sm font-medium text-text-primary mb-1.5">
              确认密码 <span class="text-red-400">*</span>
            </label>
            <div class="flex items-center gap-2 bg-cream-100 border border-border-light rounded-lg px-3 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
              <span class="text-text-tertiary">🔒</span>
              <input
                v-model="form.confirmPwd"
                type="password"
                placeholder="再次输入密码"
                class="flex-1 py-2.5 text-sm outline-none bg-transparent text-text-primary"
              />
            </div>
          </div>

          <!-- 身份角色 -->
          <div>
            <label class="block text-sm font-medium text-text-primary mb-1.5">身份角色</label>
            <select
              v-model="form.role"
              class="w-full py-2.5 px-3 bg-cream-100 border border-border-light rounded-lg text-sm outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all text-text-primary"
            >
              <option value="">请选择（选填）</option>
              <option value="上班族">上班族</option>
              <option value="学生">学生</option>
              <option value="全职宝妈">全职宝妈</option>
              <option value="退休老人">退休老人</option>
              <option value="自由职业">自由职业</option>
              <option value="其他">其他</option>
            </select>
          </div>

          <!-- 所在小区 -->
          <div>
            <label class="block text-sm font-medium text-text-primary mb-1.5">所在小区</label>
            <div class="flex items-center gap-2 bg-cream-100 border border-border-light rounded-lg px-3 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
              <span class="text-text-tertiary">📍</span>
              <input
                v-model="form.community"
                type="text"
                placeholder="例如：阳光花园小区"
                class="flex-1 py-2.5 text-sm outline-none bg-transparent text-text-primary"
              />
            </div>
          </div>

          <!-- 注册按钮 -->
          <button
            type="submit"
            class="btn-primary w-full py-3 text-base"
            :disabled="loading"
          >
            {{ loading ? '注册中...' : '注册' }}
          </button>
        </form>

        <!-- 无门槛提示 -->
        <div class="mt-4 p-3 bg-primary-50 rounded-lg text-center">
          <p class="text-xs text-primary-600">
            ✅ 无需职业认证、无需上传资质，人人平等参与
          </p>
        </div>

        <!-- 去登录 -->
        <div class="mt-4 text-center">
          <span class="text-sm text-text-tertiary">已有账号？</span>
          <router-link to="/login" class="text-sm text-primary-500 hover:text-primary-600 font-medium ml-1">
            立即登录
          </router-link>
        </div>
      </div>

      <p class="text-center text-xs text-text-tertiary mt-6">
        破除职业壁垒，激活全民微光
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { register } from '../utils/auth.js'

const router = useRouter()

const form = reactive({
  name: '',
  phone: '',
  password: '',
  confirmPwd: '',
  role: '',
  community: '',
})
const showPwd = ref(false)
const loading = ref(false)
const errorMsg = ref('')
const successMsg = ref('')

function handleRegister() {
  errorMsg.value = ''
  successMsg.value = ''

  // 前端校验
  if (!form.name.trim()) {
    errorMsg.value = '请输入姓名'
    return
  }
  if (!form.phone.trim()) {
    errorMsg.value = '请输入手机号'
    return
  }
  if (form.phone.length !== 11 || !/^1\d{10}$/.test(form.phone)) {
    errorMsg.value = '请输入正确的11位手机号'
    return
  }
  if (!form.password) {
    errorMsg.value = '请输入密码'
    return
  }
  if (form.password.length < 6) {
    errorMsg.value = '密码长度不能少于6位'
    return
  }
  if (form.password !== form.confirmPwd) {
    errorMsg.value = '两次密码输入不一致'
    return
  }

  loading.value = true

  // 模拟网络延迟
  setTimeout(() => {
    const result = register({
      name: form.name.trim(),
      phone: form.phone.trim(),
      password: form.password,
      role: form.role,
      community: form.community.trim() || '阳光花园小区',
    })
    loading.value = false

    if (result.success) {
      successMsg.value = '注册成功！正在跳转...'
      setTimeout(() => {
        router.push('/')
      }, 1000)
    } else {
      errorMsg.value = result.message
    }
  }, 600)
}
</script>