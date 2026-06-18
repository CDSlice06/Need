/**
 * ============================================================
 * Need 平台 - 智能需求匹配引擎
 * ============================================================
 * 创新点：输入生活需求关键词，自动匹配拥有对应技能的周边居民
 * 使用关键词匹配算法模拟智能匹配，体现技术赋能全民互助
 * 不依赖大模型API，纯本地逻辑实现
 * ============================================================
 */

import { skillMatchingDB, users } from '../data/mockData.js'

/**
 * 智能匹配核心函数
 * @param {string} query - 用户输入的需求描述
 * @returns {Object} 匹配结果：匹配的技能、推荐用户列表、匹配逻辑说明
 */
export function matchNeeds(query) {
  if (!query || query.trim().length < 2) {
    return { matched: false, message: '请输入至少2个字的需求描述', results: [], logic: '' }
  }

  const lowerQuery = query.toLowerCase().trim()
  const matchResults = []  // 存放匹配结果 [{skill, matchUsers, matchedKeywords, score}]

  // 遍历技能匹配库，统计每个技能的匹配关键词
  for (const entry of skillMatchingDB) {
    const matchedKeywords = []
    for (const keyword of entry.keywords) {
      if (lowerQuery.includes(keyword)) {
        matchedKeywords.push(keyword)
      }
    }
    if (matchedKeywords.length > 0) {
      matchResults.push({
        skill: entry.skill,
        matchUsers: entry.matchUsers,
        matchedKeywords,
        score: matchedKeywords.length,  // 匹配关键词越多，分数越高
      })
    }
  }

  // 按匹配分数降序排列
  matchResults.sort((a, b) => b.score - a.score)

  if (matchResults.length === 0) {
    return {
      matched: false,
      message: '暂未匹配到相关技能，建议尝试更具体的描述（如"洗衣机坏了"、"需要辅导数学"）',
      results: [],
      logic: `分析你的需求"${query}"，未在技能库中匹配到关键词。建议尝试：家电维修、课业辅导、老人陪护、跑腿代办、手工教学等关键词。`,
    }
  }

  // 获取匹配到的用户详细信息
  const topResult = matchResults[0]
  const matchedUsers = []
  for (const userName of topResult.matchUsers) {
    const user = users.find(u => u.name === userName)
    if (user) {
      matchedUsers.push({
        ...user,
        relevance: topResult.score >= 3 ? '高' : topResult.score >= 2 ? '中' : '一般',
      })
    }
  }

  // 生成匹配逻辑说明（用于答辩展示技术原理）
  let logic = `【匹配逻辑说明】\n`
  logic += `分析需求描述："${query}"\n`
  logic += `匹配到的关键词：${topResult.matchedKeywords.join('、')}\n`
  logic += `匹配到的技能类型：${topResult.skill}\n`
  logic += `技能匹配得分：${topResult.score}分\n`
  logic += `推荐用户：${topResult.matchUsers.join('、')}\n`
  logic += `\n技术原理：基于本地关键词库进行语义匹配，将用户输入的需求描述与预设的技能标签进行交叉比对，按匹配度降序输出推荐结果。`

  return {
    matched: true,
    message: `匹配到「${topResult.skill}」相关技能，为您推荐以下邻居：`,
    results: matchedUsers,
    logic,
    skill: topResult.skill,
    allMatches: matchResults.slice(0, 3),  // 展示前3个匹配结果
  }
}

/**
 * 获取热门搜索建议
 */
export function getSearchSuggestions() {
  return [
    '洗衣机坏了需要维修',
    '孩子数学辅导',
    '陪老人去医院',
    '帮忙取快递',
    '电脑蓝屏',
    '教手工做贺卡',
    '学做家常菜',
    '帮忙搬东西',
  ]
}