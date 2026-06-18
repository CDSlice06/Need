/**
 * ============================================================
 * Need 平台 - 响应式共享数据源
 * 使用 Vue reactive 确保所有页面共享同一份数据，一处修改处处生效
 * ============================================================
 */
import { reactive } from 'vue'
import db from '../utils/db.js'

// ========== 一、当前登录用户信息 ==========
export const currentUser = reactive({
  id: '',
  name: '',
  avatar: '',
  role: '',
  community: '',
  phone: '',
  points: 0,
  totalEarned: 0,
  completedOrders: 0,
  completedTasks: 0,
  skills: [],
  myRequests: [],
  myServices: [],
})

// ========== 二、用户列表 ==========
export const users = reactive([])

// ========== 三、付费劳务订单数据 ==========
export const paidOrders = reactive([])

// ========== 四、无偿互助任务数据 ==========
export const freeTasks = reactive([])

// ========== 五、积分兑换商品 ==========
export const exchangeItems = reactive([])

// ========== 六、社区帖子数据（6大民生分区） ==========
export const communityPosts = reactive([])

// ========== 七、民生治理看板数据 ==========
export const dashboardStats = reactive({
  categoryStats: [],
  monthlyTrend: [],
  overview: {
    totalUsers: 0,
    totalOrders: 0,
    totalCompleted: 0,
    totalPointsIssued: 0,
    totalRevenue: 0,
    satisfaction: '0%',
  },
  communityDistribution: [],
})

// ========== 八、6大民生分区定义（静态配置） ==========
export const communityZones = [
  {
    key: 'A',
    name: '民生问题反馈',
    icon: '📋',
    desc: '平台功能/服务痛点反馈',
    color: 'bg-orange-50 text-orange-600 border-orange-200',
    activeColor: 'bg-orange-100 text-orange-700 border-orange-300',
  },
  {
    key: 'B',
    name: '民生共创许愿',
    icon: '💡',
    desc: '空白民生痛点，构想新工具',
    color: 'bg-purple-50 text-purple-600 border-purple-200',
    activeColor: 'bg-purple-100 text-purple-700 border-purple-300',
  },
  {
    key: 'C',
    name: '民生供需发布',
    icon: '📢',
    desc: '日常便民接单、民生求助',
    color: 'bg-blue-50 text-blue-600 border-blue-200',
    activeColor: 'bg-blue-100 text-blue-700 border-blue-300',
  },
  {
    key: 'D',
    name: '民生经验分享',
    icon: '📝',
    desc: '解决日常民生难题的实操经验',
    color: 'bg-green-50 text-green-600 border-green-200',
    activeColor: 'bg-green-100 text-green-700 border-green-300',
  },
  {
    key: 'E',
    name: '技能干货教程',
    icon: '🔧',
    desc: '针对性解决民生痛点的实操教程',
    color: 'bg-teal-50 text-teal-600 border-teal-200',
    activeColor: 'bg-teal-100 text-teal-700 border-teal-300',
  },
  {
    key: 'F',
    name: '线下互助活动',
    icon: '🎯',
    desc: '民间自发解决集体民生问题',
    color: 'bg-red-50 text-red-600 border-red-200',
    activeColor: 'bg-red-100 text-red-700 border-red-300',
  },
]

// ========== 九、智能匹配技能库 ==========
export const skillMatchingDB = reactive([])

// ========== 十、个人中心 - 双向身份数据 ==========
export const myRequests = reactive([])
export const myServices = reactive([])

// ========== 十一、初始化种子数据 ==========
export async function initSeedData() {
  // 检查 IndexedDB 中是否已有用户数据，避免重复初始化
  try {
    const existingUsers = await db.users.count()
    if (existingUsers > 0) {
      // 已有用户数据，同步到内存中的 users 数组
      const allUsers = await db.users.toArray()
      // 只同步非种子用户（种子用户 ID 以 'u00' 开头）
      const realUsers = allUsers.filter(u => u.password)
      for (const u of realUsers) {
        const exists = users.find(x => x.id === u.id)
        if (!exists) {
          users.push({ id: u.id, name: u.name, role: u.role, community: u.community, skills: u.skills || [], avatar: '' })
        }
      }
      // 种子数据只需初始化一次，检查 paidOrders 是否已填充
      if (paidOrders.length > 0) return
    }
  } catch (e) {
    console.error('检查 IndexedDB 失败:', e)
  }

  // 已初始化则跳过
  if (paidOrders.length > 0) return

  // 演示用户（同时存入 IndexedDB）
  const seedUsers = [
    { id: 'u001', name: '李思远', role: '上班族', community: '阳光花园小区3栋', skills: ['家电维修', '电脑故障排查', '英语辅导'], avatar: '' },
    { id: 'u002', name: '王阿姨', role: '退休老人', community: '阳光花园小区1栋', skills: ['家常菜教学', '老人陪护', '针线缝补'], avatar: '' },
    { id: 'u003', name: '小陈同学', role: '学生', community: '阳光花园小区5栋', skills: ['小学全科辅导', '初中数学辅导', '编程入门'], avatar: '' },
    { id: 'u004', name: '张姐', role: '全职宝妈', community: '阳光花园小区2栋', skills: ['手工DIY', '育儿经验', '烘焙教学'], avatar: '' },
    { id: 'u005', name: '赵师傅', role: '退休老人', community: '阳光花园小区6栋', skills: ['水电维修', '木工活', '家电维修'], avatar: '' },
  ]

  for (const u of seedUsers) {
    users.push(u)
    // 存入 IndexedDB（种子用户无密码，不可登录）
    try {
      const existing = await db.users.get(u.id)
      if (!existing) {
        await db.users.put(u)
      }
    } catch (e) { /* 忽略 */ }
  }

  // 付费订单
  paidOrders.push(
    { id: 'po001', title: '帮忙辅导初中数学，备战期末考试', type: '课业辅导', price: 80, unit: '次', publisher: users[2], status: '待接单', tags: ['#课业辅导民生需求'], detail: '初二数学，需要帮孩子复习函数和几何部分，每次2小时左右', serviceFee: 8, createTime: '2026-06-15', location: '阳光花园小区5栋' },
    { id: 'po002', title: '洗衣机不脱水了，急寻师傅上门看看', type: '家电维修', price: 50, unit: '次', publisher: users[3], status: '待接单', tags: ['#家政维修民生需求'], detail: '家里洗衣机脱水功能坏了，滚筒转但不出水', serviceFee: 5, createTime: '2026-06-14', location: '阳光花园小区2栋' },
    { id: 'po003', title: '教孩子做手工贺卡，教师节礼物', type: '手工教学', price: 40, unit: '次', publisher: users[3], status: '待接单', tags: ['#个人便民技能接单'], detail: '教小朋友制作立体贺卡，材料自备，适合6-10岁', serviceFee: 4, createTime: '2026-06-16', location: '阳光花园小区2栋' },
    { id: 'po004', title: '帮忙取快递+买菜，今天下午', type: '跑腿代办', price: 30, unit: '次', publisher: users[1], status: '待接单', tags: ['#跑腿代办民生需求'], detail: '腿脚不方便，帮忙取3个快递并去菜市场买点青菜和鸡蛋', serviceFee: 3, createTime: '2026-06-16', location: '阳光花园小区1栋' },
  )

  // 无偿任务
  freeTasks.push(
    { id: 'ft001', title: '帮独居老人每周读报1小时', type: '老人陪护', points: 50, publisher: users[1], status: '待领取', tags: ['#邻里无偿民生帮扶'], detail: '小区1栋的刘奶奶视力不好，希望有人每周帮忙读报', createTime: '2026-06-15', location: '阳光花园小区1栋', frequency: '每周' },
    { id: 'ft002', title: '小区花园除草公益活动', type: '社区公益', points: 30, publisher: users[4], status: '待领取', tags: ['#邻里公益互助民生需求'], detail: '小区中心花园杂草太多了，周日组织大家一起除草', createTime: '2026-06-14', location: '阳光花园小区中心花园', frequency: '单次', volunteers: 5, maxVolunteers: 10 },
    { id: 'ft003', title: '帮忙修理楼道灯开关', type: '家电维修', points: 25, publisher: users[4], status: '待领取', tags: ['#邻里无偿民生帮扶'], detail: '3栋2楼楼道灯开关坏了，需要换个新的，材料已买好', createTime: '2026-06-16', location: '阳光花园小区3栋', frequency: '单次' },
    { id: 'ft004', title: '教退休老人用智能手机', type: '技能教学', points: 35, publisher: users[1], status: '待领取', tags: ['#邻里无偿民生帮扶'], detail: '小区几位老人想学微信视频通话和手机支付', createTime: '2026-06-13', location: '阳光花园小区活动室', frequency: '每周' },
  )

  // 积分兑换商品
  exchangeItems.push(
    { id: 'ex001', name: '金龙鱼大米5kg', points: 200, icon: '🍚', stock: 20 },
    { id: 'ex002', name: '鲁花花生油1.8L', points: 180, icon: '🫒', stock: 15 },
    { id: 'ex003', name: '社区便民理发券', points: 80, icon: '💇', stock: 30 },
    { id: 'ex004', name: '洗衣液3kg装', points: 100, icon: '🧴', stock: 25 },
    { id: 'ex005', name: '纸巾组合装(24卷)', points: 60, icon: '🧻', stock: 40 },
    { id: 'ex006', name: '社区便民维修1次', points: 150, icon: '🔧', stock: 10 },
  )

  // 社区帖子
  communityPosts.push(
    { id: 'p001', zone: 'A', zoneName: '民生问题反馈', author: users[3], title: '家政维修订单匹配不太准，希望能优化', content: '上周发布了洗衣机维修需求，系统匹配到的师傅离我们小区很远，等了2天才来。希望平台能优先匹配周边1公里内的邻居。', tags: ['#家政维修民生需求', '#便民匹配故障'], likes: 23, comments: 5, createTime: '2026-06-15', isHot: false },
    { id: 'p002', zone: 'B', zoneName: '民生共创许愿', author: users[2], title: '想要一个邻里闲置物品交换小程序', content: '发现小区里很多人家有闲置物品（婴儿车、旧书、小家电），扔掉可惜，卖二手又麻烦。想开发一个专门面向小区的闲置交换功能。', tags: ['#民生项目共创', '#便民工具构想'], likes: 45, comments: 12, createTime: '2026-06-12', isHot: true },
    { id: 'p003', zone: 'C', zoneName: '民生供需发布', author: users[2], title: '【有偿】暑假数学辅导，初中数学一对一', content: '大三理工科学生，暑假留校，可以帮初中的弟弟妹妹辅导数学，50元/小时。', tags: ['#有偿便民劳务接单', '#课业辅导民生需求'], likes: 15, comments: 3, createTime: '2026-06-16', isHot: false },
    { id: 'p004', zone: 'D', zoneName: '民生经验分享', author: users[1], title: '夏天省电小妙招，空调这样开最省电', content: '分享几个夏天省电方法：1. 空调温度设定26-27度最省电；2. 配合风扇使用，冷气循环更快；3. 定期清洗滤网；4. 拉上窗帘遮阳。', tags: ['#低成本便民生活方案', '#家庭省钱民生妙招'], likes: 56, comments: 15, createTime: '2026-06-15', isHot: true },
    { id: 'p005', zone: 'E', zoneName: '技能干货教程', author: users[4], title: '水龙头漏水自己修，不用请师傅花冤枉钱', content: '水龙头漏水90%是密封圈老化了。步骤：1. 先关总阀；2. 用扳手拧开龙头把手；3. 取出旧密封圈；4. 去五金店买个同型号的，2块钱；5. 装回去拧紧。', tags: ['#家电故障维修干货', '#居家民生难题解法'], likes: 88, comments: 22, createTime: '2026-06-12', isHot: true },
    { id: 'p006', zone: 'F', zoneName: '线下互助活动', author: users[4], title: '本周日小区花园除草+种花活动', content: '小区中心花园杂草长太高了，周日上午9点组织除草活动，顺便种一些月季花。有工具的自带，没有的现场分。干完活一起在楼下喝茶聊天！', tags: ['#邻里线下民生互助', '#集体公益民生行动'], likes: 19, comments: 8, createTime: '2026-06-15', isHot: false, activityTime: '2026-06-18 上午9:00', activityLocation: '阳光花园小区中心花园' },
  )

  // 看板统计
  dashboardStats.categoryStats.push(
    { name: '家电维修', count: 156, color: '#94d8b3' },
    { name: '课业辅导', count: 132, color: '#5cbf8a' },
    { name: '老人陪护', count: 98, color: '#3da36a' },
    { name: '跑腿代办', count: 87, color: '#afe7c9' },
    { name: '手工教学', count: 45, color: '#d6f3e3' },
    { name: '邻里互助', count: 73, color: '#2d8654' },
    { name: '电脑维修', count: 38, color: '#e8f5ed' },
    { name: '其他便民服务', count: 62, color: '#f0faf4' },
  )
  dashboardStats.monthlyTrend.push(
    { month: '1月', requests: 45, completed: 38 },
    { month: '2月', requests: 52, completed: 44 },
    { month: '3月', requests: 63, completed: 55 },
    { month: '4月', requests: 71, completed: 63 },
    { month: '5月', requests: 85, completed: 76 },
    { month: '6月', requests: 92, completed: 81 },
  )
  Object.assign(dashboardStats.overview, {
    totalUsers: 5,
    totalOrders: 8,
    totalCompleted: 0,
    totalPointsIssued: 140,
    totalRevenue: 0,
    satisfaction: '100%',
  })
  dashboardStats.communityDistribution.push(
    { name: '阳光花园', value: 186 },
    { name: '翠苑新村', value: 112 },
    { name: '月亮湾', value: 98 },
    { name: '桂花城', value: 65 },
    { name: '其他小区', value: 25 },
  )

  // 智能匹配技能库
  skillMatchingDB.push(
    { keywords: ['维修', '坏了', '漏水', '不制冷', '不加热', '故障', '修理', '水龙头', '马桶', '空调', '冰箱', '洗衣机', '灯', '电路', '插座', '开关'], skill: '家电维修', matchUsers: ['赵师傅', '李思远'] },
    { keywords: ['辅导', '补课', '作业', '考试', '数学', '英语', '语文', '物理', '化学', '学习', '功课', '家教', '编程', '函数', '口语'], skill: '课业辅导', matchUsers: ['小陈同学', '李思远'] },
    { keywords: ['老人', '陪护', '陪诊', '陪聊', '照顾', '看护', '独居', '医院', '复查', '读报', '聊天', '陪伴'], skill: '老人陪护', matchUsers: ['王阿姨', '赵师傅'] },
    { keywords: ['跑腿', '取快递', '买菜', '代买', '代办', '送', '取', '搬', '扛', '抬', '送货', '快递'], skill: '跑腿代办', matchUsers: ['小陈同学', '李思远'] },
    { keywords: ['手工', 'DIY', '烘焙', '缝补', '针线', '织', '贺卡', '收纳', '改造', '装饰', '花', '剪纸'], skill: '手工教学', matchUsers: ['张姐', '王阿姨'] },
    { keywords: ['电脑', '蓝屏', '系统', '重装', '软件', '网络', 'WiFi', '路由器', '手机', '智能机', '微信', '支付'], skill: '电脑/数码维修', matchUsers: ['李思远', '小陈同学'] },
    { keywords: ['保洁', '打扫', '清洁', '擦窗', '拖地', '大扫除'], skill: '家政清洁', matchUsers: ['张姐', '王阿姨'] },
    { keywords: ['做饭', '菜', '烧菜', '炖汤', '家常菜', '厨艺', '炒菜'], skill: '家常菜教学', matchUsers: ['王阿姨'] },
    { keywords: ['育儿', '带娃', '孩子', '宝宝', '看娃', '照看', '小孩', '婴儿', '幼儿'], skill: '育儿互助', matchUsers: ['张姐'] },
    { keywords: ['木工', '家具', '柜子', '桌子', '椅子', '架子', '钉', '锯'], skill: '木工维修', matchUsers: ['赵师傅'] },
  )
}