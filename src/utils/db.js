/**
 * db.js - IndexedDB 数据库模块（基于 Dexie.js）
 * 用于持久化存储用户账号数据，替代 localStorage
 */
import Dexie from 'dexie'

const db = new Dexie('NeedDB')

// 定义数据库表结构
db.version(1).stores({
  users: 'id, phone', // id 为主键，phone 建立索引方便按手机号查询
})

export default db