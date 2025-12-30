import request from './request'

// 获取题目列表
export function getQuestions(params?: any) {
  return request({
    url: '/questions',
    method: 'get',
    params
  })
}

// 获取题目详情
export function getQuestionById(id: string) {
  return request({
    url: `/questions/${id}`,
    method: 'get'
  })
}

// 创建题目
export function createQuestion(data: any) {
  return request({
    url: '/questions',
    method: 'post',
    data
  })
}

// 更新题目
export function updateQuestion(id: string, data: any) {
  return request({
    url: `/questions/${id}`,
    method: 'put',
    data
  })
}

// 删除题目
export function deleteQuestion(id: string) {
  return request({
    url: `/questions/${id}`,
    method: 'delete'
  })
}

// 获取分类
export function getCategories() {
  return request({
    url: '/categories',
    method: 'get'
  })
}

// 获取统计数据
export function getStats() {
  return request({
    url: '/stats',
    method: 'get'
  })
}
