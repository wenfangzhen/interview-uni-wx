// 题目分类类型
export type CategoryType =
  | 'html' | 'css' | 'js' | 'es6' | 'ts'
  | 'vue2' | 'vue3' | '微信小程序' | 'uniapp' | 'node'
  | 'node框架' | '数据库' | 'webpack' | 'vite' | 'tips'
  | '常见bug' | 'react' | '项目难点' | '常用工具函数' | '常用正则'
  | '常用代码片段' | '设计模式' | '项目架构' | '项目优化' | '计算机基础'
  | '算法' | '数据结构' | '浏览器' | '前端工程化' | '前端场景'
  | '前端系统架构设计' | 'electron' | 'flutter' | 'nuxt' | 'next'
  | 'CI/CD' | 'git' | '项目部署' | 'AI' | '前端安全'
  | '项目管理' | '初级全栈开发工程师' | '中级全栈开发工程师' | '高级全栈开发工程师'

// 题目接口
export interface Question {
  _id: string
  title: string // 题目标题
  category: CategoryType // 题目分类
  keyPoints: string // 答案要点
  detailAnswer: string // 详细答案
  principle: string // 底层原理
  practicalUse: string // 实际项目运用情景
  codeExample?: string // 代码示例
  isCollected?: boolean // 是否收藏
  isMastered?: boolean // 是否已掌握
  note?: string // 备注
  createTime: string
  updateTime: string
}

// 用户状态接口
export interface UserQuestionStatus {
  _id?: string
  userId: string
  questionId: string
  isCollected: boolean // 是否收藏
  isMastered: boolean // 是否已掌握
  note: string // 备注
  createTime?: string
  updateTime?: string
}

// 学习日记接口
export interface Diary {
  _id?: string
  userId: string
  date: string // 日期
  work: string // 今日工作
  study: string // 今日学习
  mood: string // 今日心情
  createTime?: string
  updateTime?: string
}

// 待办事项接口
export interface Todo {
  _id?: string
  userId: string
  content: string // 待办内容
  completed: boolean // 是否完成
  priority: 'low' | 'medium' | 'high' // 优先级
  note?: string // 备注
  deadline?: string // 截止日期
  createTime?: string
  updateTime?: string
}

// API 响应接口
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

// 分页接口
export interface Pagination {
  page: number
  pageSize: number
  total: number
}

// 分页响应接口
export interface PaginationResponse<T> {
  list: T[]
  pagination: Pagination
}
