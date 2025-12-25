import { get, post, put, del } from '../utils/request'
import type { Todo } from '../types'

/**
 * 获取待办事项列表
 * @param params 查询参数
 */
export function getTodos(params?: {
  completed?: boolean
}) {
  return get<Todo[]>('/todos', params)
}

/**
 * 创建待办事项
 * @param todo 待办事项数据
 */
export function createTodo(todo: Omit<Todo, '_id' | 'userId' | 'createTime' | 'updateTime'>) {
  return post<Todo>('/todos', todo)
}

/**
 * 更新待办事项
 * @param id 待办事项 ID
 * @param todo 待办事项数据
 */
export function updateTodo(id: string, todo: Partial<Todo>) {
  return put<Todo>(`/todos/${id}`, todo)
}

/**
 * 删除待办事项
 * @param id 待办事项 ID
 */
export function deleteTodo(id: string) {
  return del(`/todos/${id}`)
}

/**
 * 切换待办事项完成状态
 * @param id 待办事项 ID
 */
export function toggleTodoStatus(id: string) {
  return put(`/todos/${id}/toggle`)
}
