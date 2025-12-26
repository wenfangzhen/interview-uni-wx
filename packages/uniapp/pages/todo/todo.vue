<template>
  <view class="container">
    <!-- 添加待办 -->
    <view class="add-section card">
      <input class="add-input" v-model="newTodoContent" placeholder="输入新待办事项..." />
      <button class="add-btn btn-primary" size="mini" @tap="addTodo">添加</button>
    </view>

    <!-- 待办列表 -->
    <view class="todo-list">
      <view v-for="todo in todos" :key="todo._id" class="todo-item card" :class="{ completed: todo.completed }">
        <view class="todo-check" @tap="toggleTodo(todo._id)">
          <text class="check-icon">{{ todo.completed ? '✅' : '⭕' }}</text>
        </view>
        <view class="todo-content">
          <text class="todo-text">{{ todo.content }}</text>
          <text class="todo-meta">优先级: {{ getPriorityText(todo.priority) }}</text>
          <text v-if="todo.deadline" class="todo-meta">截止: {{ todo.deadline }}</text>
        </view>
        <view class="todo-actions">
          <button class="action-btn" size="mini" @tap.stop="deleteTodo(todo._id)">删除</button>
        </view>
      </view>
    </view>

    <view v-if="todos.length === 0" class="empty-state">
      <text class="empty-text">暂无待办事项</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from '../../src/composables/vue'
import { getTodos, createTodo, toggleTodoStatus, deleteTodo as deleteTodoApi } from '../../src/api/todo'
import type { Todo } from '../../src/types'

const todos = ref<Todo[]>([])
const newTodoContent = ref('')

const loadTodos = async () => {
  try {
    const res = await getTodos()
    todos.value = (res as Todo[]) || []
  } catch (error) {
    console.error('加载待办失败:', error)
  }
}

const addTodo = async () => {
  if (!newTodoContent.value.trim()) {
    uni.showToast({ title: '请输入待办内容', icon: 'none' })
    return
  }
  try {
    await createTodo({
      content: newTodoContent.value,
      completed: false,
      priority: 'medium'
    })
    newTodoContent.value = ''
    loadTodos()
    uni.showToast({ title: '添加成功', icon: 'success' })
  } catch (error) {
    console.error('添加待办失败:', error)
  }
}

const toggleTodo = async (id: string) => {
  try {
    await toggleTodoStatus(id)
    loadTodos()
  } catch (error) {
    console.error('切换状态失败:', error)
  }
}

const deleteTodo = (id: string) => {
  uni.showModal({
    title: '确认删除',
    content: '确定要删除这个待办事项吗？',
    success: async (res) => {
      if (res.confirm) {
        await deleteTodoApi(id)
        loadTodos()
        uni.showToast({ title: '删除成功', icon: 'success' })
      }
    }
  })
}

const getPriorityText = (priority: string) => {
  const map: Record<string, string> = { low: '低', medium: '中', high: '高' }
  return map[priority] || priority
}

onMounted(() => {
  loadTodos()
})
</script>

<style scoped>
.container { padding: 20rpx; }
.add-section { display: flex; align-items: center; gap: 20rpx; padding: 20rpx; margin-bottom: 20rpx; }
.add-input { flex: 1; padding: 16rpx; border: 2rpx solid #dcdfe6; border-radius: 8rpx; font-size: 28rpx; }
.add-btn { width: 120rpx; }
.todo-list { display: flex; flex-direction: column; gap: 20rpx; }
.todo-item { display: flex; align-items: center; padding: 20rpx; }
.todo-item.completed { opacity: 0.6; }
.todo-item.completed .todo-text { text-decoration: line-through; }
.todo-check { margin-right: 20rpx; }
.check-icon { font-size: 40rpx; }
.todo-content { flex: 1; }
.todo-text { display: block; font-size: 28rpx; color: #303133; margin-bottom: 8rpx; }
.todo-meta { display: block; font-size: 24rpx; color: #909399; margin-bottom: 4rpx; }
.todo-actions { margin-left: 20rpx; }
.action-btn { background-color: #f56c6c; color: #ffffff; }
.empty-state { text-align: center; padding: 100rpx 0; }
.empty-text { font-size: 28rpx; color: #909399; }
</style>
