import request from './request'

export interface AccountingRecord {
  _id: string
  type: 'income' | 'expense'
  amount: number
  category: string
  note?: string
  date: string
  userId: string
  createdAt: string
  updatedAt: string
}

export interface CreateRecordData {
  type: 'income' | 'expense'
  amount: number
  category: string
  note?: string
  date: string
  userId: string
}

export interface RecordsQuery {
  page?: number
  limit?: number
  type?: 'income' | 'expense'
  category?: string
  startDate?: string
  endDate?: string
  userId?: string
}

export interface MonthlyStats {
  income: number
  expense: number
  balance: number
  year: number
  month: number
}

// 获取记账记录列表
export const getAccountingRecords = (params: RecordsQuery = {}) => {
  return request.get('/admin/accounting/records', { params })
}

// 获取单条记录
export const getAccountingRecord = (id: string) => {
  return request.get(`/admin/accounting/records/${id}`)
}

// 创建记账记录
export const createAccountingRecord = (data: CreateRecordData) => {
  return request.post('/admin/accounting/records', data)
}

// 更新记账记录
export const updateAccountingRecord = (id: string, data: Partial<CreateRecordData>) => {
  return request.put(`/admin/accounting/records/${id}`, data)
}

// 删除记账记录
export const deleteAccountingRecord = (id: string) => {
  return request.delete(`/admin/accounting/records/${id}`)
}

// 获取用户列表（用于管理端选择用户）
export const getUsers = () => {
  return request.get('/admin/users')
}

// 获取月度统计
export const getMonthlyStats = (params: { year?: number; month?: number; userId?: string } = {}) => {
  return request.get('/admin/accounting/stats/monthly', { params })
}

// 获取分类统计
export const getCategoryStats = (params: { type?: 'income' | 'expense'; year?: number; month?: number; userId?: string } = {}) => {
  return request.get('/admin/accounting/stats/category', { params })
}

// 获取年度统计
export const getYearlyStats = (params: { year?: number; userId?: string } = {}) => {
  return request.get('/admin/accounting/stats/yearly', { params })
}

// 获取所有用户的统计概览
export const getAllUsersStats = (params: { year?: number; month?: number } = {}) => {
  return request.get('/admin/accounting/stats/overview', { params })
}