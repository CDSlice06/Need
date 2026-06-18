<template>
  <!--
    LoginView.vue - 登录页面
    手机号 + 密码登录，匹配现有设计风格 #5a8f6e
  -->
  <div class="min-h-screen bg-cream-100 flex items-center justify-center px-4">
    <div class="w-full max-w-md">
      <!-- Logo 区域 -->
      <div class="text-center mb-8">
        <router-link to="/" class="inline-flex items-center gap-2">
          <div class="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            N
          </div>
          <span class="font-bold text-2xl text-text-primary">Need</span>
        </router-link>
        <p class="text-sm text-text-tertiary mt-2">有需要，就会被看见</p>
      </div>

      <!-- 登录卡片 -->
      <div class="need-card">
        <h2 class="text-xl font-bold text-text-primary text-center mb-6">欢迎回来</h2>

        <!-- 输入错误提示 -->
        <div v-if="errorMsg" class="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600 text-center">
          {{ errorMsg }}
        </div>

        <form @submit.prevent="handleLogin" class="space-y-4">
          <!-- 手机号 -->
          <div>
            <label class="block text-sm font-medium text-text-primary mb-1.5">手机号</label>
            <div class="flex items-center gap-2 bg-cream-100 border border-border-light rounded-lg px-3 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
              <span class="text-text-tertiary">📱</span>
              <input
                v-model="phone"
                type="tel"
                maxlength="11"
                placeholder="请输入手机号"
                class="flex-1 py-2.5 text-sm outline-none bg-transparent text-text-primary"
              />
            </div>
          </div>

          <!-- 密码 -->
          <div>
            <label class="block text-sm font-medium text-text-primary mb-1.5">密码</label>
            <div class="flex items-center gap-2 bg-cream-100 border border-border-light rounded-lg px-3 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
              <span class="text-text-tertiary">🔒</span>
              <input
                v-model="password"
                :type="showPwd ? 'text' : 'password'"
                placeholder="请输入密码"
                class="flex-1 py-2.5 text-sm outline-none bg-transparent text-text-primary"
              />
              <button type="button" @click="showPwd = !showPwd" class="text-text-tertiary hover:text-text-secondary text-sm">
                {{ showPwd ? '🙈' : '👁️' }}
              </button>
            </div>
          </div>

          <!-- 登录按钮 -->
          <button
            type="submit"
            class="btn-primary w-full py-3 text-base"
            :disabled="loading"
          >
            {{ loading ? '登录中...' : '登录' }}
          </button>
        </form>

        <!-- 快速登录提示 -->
        <div class="mt-4 p-3 bg-primary-50 rounded-lg">
          <p class="text-xs text-primary-600 font-medium mb-1">💡 演示账号（密码均为 123456）</p>
          <div class="grid grid-cols-2 gap-1">
            <button
              v-for="demo in demoAccounts"
              :key="demo.phone"
              @click="fillDemo(demo)"
              class="text-xs text-left text-primary-500 hover:text-primary-600 hover:bg-primary-100 rounded px-2 py-1 transition-colors"
            >
              {{ demo.role }}：{{ demo.phone }}
            </button>
          </div>
        </div>

        <!-- 去注册 -->
        <div class="mt-4 text-center">
          <span class="text-sm text-text-tertiary">还没有账号？</span>
          <router-link to="/register" class="text-sm text-primary-500 hover:text-primary-600 font-medium ml-1">
            立即注册
          </router-link>
        </div>
      </div>

      <!-- 底部 -->
      <p class="text-center text-xs text-text-tertiary mt-6">
        破除职业壁垒，激活全民微光
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { login } from '../utils/auth.js'

const router = useRouter()
const route = useRoute()

const phone = ref('')
const password = ref('')
const showPwd = ref(false)
const loading = ref(false)
const errorMsg = ref('')

// 演示账号
const demoAccounts = [
  { phone: '13800001111', password: '123456', role: '上班族-李思远' },
  { phone: '13800002222', password: '123456', role: '退休老人-王阿姨' },
  { phone: '13800003333', password: '123456', role: '学生-小陈' },
  { phone: '13800004444', password: '123456', role: '宝妈-张姐' },
]

function fillDemo(demo) {
  phone.value = demo.phone
  password.value = demo.password
}

function handleLogin() {
  errorMsg.value = ''

  if (!phone.value.trim()) {
    errorMsg.value = '请输入手机号'
    return
  }
  if (!password.value) {
    errorMsg.value = '请输入密码'
    return
  }

  loading.value = true

  // 模拟网络延迟
  setTimeout(() => {
    const result = login(phone.value.trim(), password.value)
    loading.value = false

    if (result.success) {
      // 登录成功，跳转到原目标页面（如果有 redirect 参数），否则跳转首页
      const redirectPath = route.query.redirect || '/'
      router.push(redirectPath)
    } else {
      errorMsg.value = result.message
    }
  }, 600)
}
</script>