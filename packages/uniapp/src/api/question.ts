import { get, post, put } from '../utils/request'
import type { Question, PaginationResponse, CategoryType } from '../types'

/**
 * 获取题目列表
 * @param params 查询参数
 */
export function getQuestions(params?: {
  category?: CategoryType
  page?: number
  pageSize?: number
}) {
  return get<PaginationResponse<Question>>('/questions', params)
}

/**
 * 根据 ID 获取题目详情
 * @param id 题目 ID
 */
export function getQuestionById(id: string) {
  return get<Question>(`/questions/${id}`)
}

/**
 * 获取随机题目（用于混合学习）
 * @param count 题目数量
 */
export function getRandomQuestions(count: number = 20) {
  return get<Question[]>('/questions/random', { count })
}

/**
 * 根据分类获取随机题目（用于背题/测试模式）
 * @param category 题目分类
 * @param count 题目数量
 */
export function getRandomQuestionsByCategory(category: CategoryType, count?: number) {
  return get<Question[]>('/questions/random/category', { category, count })
}

/**
 * 更新题目状态（收藏、已掌握、备注）
 * @param questionId 题目 ID
 * @param status 状态数据
 */
export function updateQuestionStatus(questionId: string, status: {
  isCollected?: boolean
  isMastered?: boolean
  note?: string
}) {
  return put(`/questions/${questionId}/status`, status)
}

/**
 * 获取用户收藏的题目
 */
export function getCollectedQuestions() {
  return get<Question[]>('/questions/collected')
}

/**
 * 获取用户已掌握的题目
 */
export function getMasteredQuestions() {
  return get<Question[]>('/questions/mastered')
}

/**
 * 获取用户有备注的题目
 */
export function getNotedQuestions() {
  return get<Question[]>('/questions/noted')
}

/**
 * 获取所有题目分类
 */
export function getCategories() {
  return get<{ name: string; count: number }[]>('/categories')
}
