import { request } from '../utils/request'

export interface AccountingRecord {
  id: string
  type: 'income' | 'expense'
  amount: number
  category: string
  note?: string
  date: string
  createdAt: string
  updatedAt: string
}

export interface CreateRecordData {
  type: 'income' | 'expense'
  amount: number
  category: string
  note?: string
  date: string
}

export interface MonthlyStats {
  income: number
  expense: number
  balance: number
}

export interface RecordsQuery {
  page?: number
  limit?: number
  type?: 'income' | 'expense'
  category?: string
  startDate?: string
  endDate?: string
}

// 获取记账记录列表
export const getAccountingRecords = (query: RecordsQuery = {}): Promise<{records: AccountingRecord[], pagination: any}> => {
  return request({
    url: '/accounting/records',
    method: 'GET',
    data: query
  })
}

// 获取单条记录
export const getAccountingRecord = (id: string): Promise<AccountingRecord> => {
  return request({
    url: `/accounting/records/${id}`,
    method: 'GET'
  })
}

// 创建记账记录
export const createAccountingRecord = (data: CreateRecordData): Promise<AccountingRecord> => {
  return request({
    url: '/accounting/records',
    method: 'POST',
    data
  })
}

// 更新记账记录
export const updateAccountingRecord = (id: string, data: Partial<CreateRecordData>): Promise<AccountingRecord> => {
  return request({
    url: `/accounting/records/${id}`,
    method: 'PUT',
    data
  })
}

// 删除记账记录
export const deleteAccountingRecord = (id: string): Promise<void> => {
  return request({
    url: `/accounting/records/${id}`,
    method: 'DELETE'
  })
}

// 获取月度统计
export const getMonthlyStats = (year?: number, month?: number): Promise<MonthlyStats> => {
  const now = new Date()
  const targetYear = year || now.getFullYear()
  const targetMonth = month || now.getMonth() + 1
  
  return request({
    url: '/accounting/stats/monthly',
    method: 'GET',
    data: { year: targetYear, month: targetMonth }
  })
}

// 获取分类统计
export const getCategoryStats = (type?: 'income' | 'expense', year?: number, month?: number) => {
  const now = new Date()
  const targetYear = year || now.getFullYear()
  const targetMonth = month || now.getMonth() + 1
  
  return request({
    url: '/accounting/stats/category',
    method: 'GET',
    data: { type, year: targetYear, month: targetMonth }
  })
}

// 获取年度统计
export const getYearlyStats = (year?: number) => {
  const targetYear = year || new Date().getFullYear()
  
  return request({
    url: '/accounting/stats/yearly',
    method: 'GET',
    data: { year: targetYear }
  })
}