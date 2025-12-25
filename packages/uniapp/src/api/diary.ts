import { get, post, put, del } from '../utils/request'
import type { Diary, PaginationResponse } from '../types'

/**
 * 获取学习日记列表
 * @param params 查询参数
 */
export function getDiaries(params?: {
  page?: number
  pageSize?: number
}) {
  return get<PaginationResponse<Diary>>('/diaries', params)
}

/**
 * 根据 ID 获取日记详情
 * @param id 日记 ID
 */
export function getDiaryById(id: string) {
  return get<Diary>(`/diaries/${id}`)
}

/**
 * 创建学习日记
 * @param diary 日记数据
 */
export function createDiary(diary: Omit<Diary, '_id' | 'userId' | 'createTime' | 'updateTime'>) {
  return post<Diary>('/diaries', diary)
}

/**
 * 更新学习日记
 * @param id 日记 ID
 * @param diary 日记数据
 */
export function updateDiary(id: string, diary: Partial<Diary>) {
  return put<Diary>(`/diaries/${id}`, diary)
}

/**
 * 删除学习日记
 * @param id 日记 ID
 */
export function deleteDiary(id: string) {
  return del(`/diaries/${id}`)
}

/**
 * 根据日期获取日记
 * @param date 日期字符串
 */
export function getDiaryByDate(date: string) {
  return get<Diary>('/diaries/date', { date })
}
