import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import './style.css'
import { isLoggedIn, waitForDB } from './utils/auth.js'
import { initSeedData } from './data/mockData.js'

// AuthPage 同步加载（首屏入口，登录和注册合并在一个页面，Tab 切换无路由跳转，彻底消除白屏）
import AuthPage from './views/AuthPage.vue'

// 功能页面懒加载
const HomePage = () => import('./views/HomePage.vue')
const PaidServicePage = () => import('./views/PaidServicePage.vue')
const FreeMutualAidPage = () => import('./views/FreeMutualAidPage.vue')
const DashboardPage = () => import('./views/DashboardPage.vue')
const PublishPage = () => import('./views/PublishPage.vue')
const CommunityPostsPage = () => import('./views/CommunityPostsPage.vue')
const ProfilePage = () => import('./views/ProfilePage.vue')

// ========== 路由配置 ==========
// 登录和注册合并为 /auth 单页面，Tab 切换，无路由跳转
const routes = [
  { path: '/', name: 'Home', component: HomePage, meta: { title: '首页', requiresAuth: true } },
  { path: '/paid-service', name: 'PaidService', component: PaidServicePage, meta: { title: '付费劳务专区', requiresAuth: true } },
  { path: '/free-aid', name: 'FreeAid', component: FreeMutualAidPage, meta: { title: '无偿互助专区', requiresAuth: true } },
  { path: '/dashboard', name: 'Dashboard', component: DashboardPage, meta: { title: '民生治理看板', requiresAuth: true } },
  { path: '/publish', name: 'Publish', component: PublishPage, meta: { title: '发布服务/求助', requiresAuth: true } },
  { path: '/community', name: 'Community', component: CommunityPostsPage, meta: { title: '社区帖子广场', requiresAuth: true } },
  { path: '/profile', name: 'Profile', component: ProfilePage, meta: { title: '个人中心', requiresAuth: true } },
  { path: '/auth', name: 'Auth', component: AuthPage, meta: { title: '登录/注册', guest: true } },
  // 兼容旧路由 /login /register → 重定向到 /auth
  { path: '/login', redirect: '/auth' },
  { path: '/register', redirect: '/auth' },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

// ========== 路由守卫 ==========
router.beforeEach((to, from, next) => {
  const loggedIn = isLoggedIn()

  if (to.meta.requiresAuth && !loggedIn) {
    // 未登录，跳转到认证页，携带原目标路由用于登录后跳回
    next({ path: '/auth', query: { redirect: to.fullPath } })
  } else if (to.meta.guest && loggedIn) {
    // 已登录用户访问认证页，直接跳转到首页
    next({ path: '/' })
  } else {
    next()
  }
})

// 动态更新页面标题
router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} - Need` : 'Need - 邻里民生互助平台'
})

const app = createApp(App)
app.use(router)

// 等待数据库和路由都就绪后再挂载，避免粘贴 URL 到浏览器时白屏
Promise.all([waitForDB(), router.isReady()]).then(async () => {
  await initSeedData() // 初始化种子数据
  app.mount('#app')
})