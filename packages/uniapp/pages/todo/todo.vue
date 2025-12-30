<template>
  <view class="container">
    <!-- 头部操作区 -->
    <view class="header">
      <button class="add-btn btn-primary" @tap="showAddModal">新建待办</button>
      <view class="filter-tabs">
        <view 
          class="tab-item" 
          :class="{ active: activeTab === 'all' }" 
          @tap="switchTab('all')"
        >
          全部
        </view>
        <view 
          class="tab-item" 
          :class="{ active: activeTab === 'pending' }" 
          @tap="switchTab('pending')"
        >
          待完成
        </view>
        <view 
          class="tab-item" 
          :class="{ active: activeTab === 'completed' }" 
          @tap="switchTab('completed')"
        >
          已完成
        </view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="loading" class="loading-state">
      <text class="loading-text">加载中...</text>
    </view>

    <!-- 待办列表 -->
    <view v-else class="todo-list">
      <view 
        v-for="todo in filteredTodos" 
        :key="todo._id" 
        class="todo-item card"
        :class="{ completed: todo.completed }"
      >
        <!-- 待办内容区 -->
        <view class="todo-content" @tap="toggleComplete(todo)">
          <view class="checkbox" :class="{ checked: todo.completed }">
            <text v-if="todo.completed" class="check-icon">✓</text>
          </view>
          <view class="content-text">
            <text class="todo-title" :class="{ completed: todo.completed }">
              {{ todo.content }}
            </text>
            <text v-if="todo.note" class="todo-note">{{ todo.note }}</text>
            <view class="todo-meta">
              <text class="priority" :class="'priority-' + todo.priority">
                {{ getPriorityText(todo.priority) }}
              </text>
              <text v-if="todo.deadline" class="deadline">
                {{ formatDate(todo.deadline) }}
              </text>
            </view>
          </view>
        </view>

        <!-- 操作按钮 -->
        <view class="todo-actions">
          <button class="action-btn edit-btn" @tap="editTodo(todo)">编辑</button>
          <button class="action-btn delete-btn" @tap="deleteTodoItem(todo)">删除</button>
        </view>
      </view>

      <!-- 空状态 -->
      <view v-if="filteredTodos.length === 0" class="empty-state">
        <text class="empty-text">
          {{ activeTab === 'all' ? '暂无待办事项' : 
             activeTab === 'pending' ? '暂无待完成事项' : '暂无已完成事项' }}
        </text>
      </view>
    </view>

    <!-- 添加/编辑弹窗 -->
    <view v-if="showModal" class="modal-overlay" @tap="hideModal">
      <view class="modal-content" @tap.stop>
        <view class="modal-header">
          <text class="modal-title">{{ isEdit ? '编辑待办' : '新建待办' }}</text>
          <text class="close-btn" @tap="hideModal">×</text>
        </view>
        
        <view class="modal-body">
          <!-- 待办内容 -->
          <view class="form-item">
            <text class="label">待办内容 *</text>
            <textarea 
              v-model="formData.content" 
              class="textarea"
              placeholder="请输入待办内容"
              maxlength="200"
            />
          </view>

          <!-- 优先级 -->
          <view class="form-item">
            <text class="label">优先级</text>
            <view class="priority-options">
              <view 
                v-for="option in priorityOptions" 
                :key="option.value"
                class="priority-option"
                :class="{ active: formData.priority === option.value }"
                @tap="formData.priority = option.value"
              >
                <text class="priority-text" :class="'priority-' + option.value">
                  {{ option.label }}
                </text>
              </view>
            </view>
          </view>

          <!-- 备注 -->
          <view class="form-item">
            <text class="label">备注</text>
            <textarea 
              v-model="formData.note" 
              class="textarea"
              placeholder="请输入备注信息"
              maxlength="500"
            />
          </view>

          <!-- 截止日期 -->
          <view class="form-item">
            <text class="label">截止日期</text>
            <picker 
              mode="date" 
              :value="formData.deadline" 
              @change="onDateChange"
              class="date-picker"
            >
              <view class="picker-text">
                {{ formData.deadline || '请选择截止日期' }}
              </view>
            </picker>
          </view>
        </view>

        <view class="modal-footer">
          <button class="cancel-btn" @tap="hideModal">取消</button>
          <button class="confirm-btn btn-primary" @tap="saveTodo">
            {{ isEdit ? '更新' : '创建' }}
          </button>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { getTodos, createTodo, updateTodo, deleteTodo, toggleTodoStatus } from '../../api/todo'
import type { Todo } from '../../types'

// 响应式数据
const todos = ref<Todo[]>([])
const loading = ref(false)
const showModal = ref(false)
const isEdit = ref(false)
const activeTab = ref<'all' | 'pending' | 'completed'>('all')

// 表单数据
const formData = ref({
  content: '',
  priority: 'medium' as 'low' | 'medium' | 'high',
  note: '',
  deadline: ''
})

const editingTodo = ref<Todo | null>(null)

// 优先级选项
const priorityOptions = [
  { value: 'low', label: '低' },
  { value: 'medium', label: '中' },
  { value: 'high', label: '高' }
]

// 计算属性 - 过滤后的待办列表
const filteredTodos = computed(() => {
  switch (activeTab.value) {
    case 'pending':
      return todos.value.filter(todo => !todo.completed)
    case 'completed':
      return todos.value.filter(todo => todo.completed)
    default:
      return todos.value
  }
})

// 加载待办列表
const loadTodos = async () => {
  try {
    loading.value = true
    const res = await getTodos()
    todos.value = (res as any).data || res || []
  } catch (error) {
    console.error('加载待办列表失败:', error)
    uni.showToast({ title: '加载失败', icon: 'error' })
  } finally {
    loading.value = false
  }
}

// 切换标签页
const switchTab = (tab: 'all' | 'pending' | 'completed') => {
  activeTab.value = tab
}

// 显示添加弹窗
const showAddModal = () => {
  isEdit.value = false
  editingTodo.value = null
  resetForm()
  showModal.value = true
}

// 编辑待办
const editTodo = (todo: Todo) => {
  isEdit.value = true
  editingTodo.value = todo
  formData.value = {
    content: todo.content,
    priority: todo.priority,
    note: todo.note || '',
    deadline: todo.deadline || ''
  }
  showModal.value = true
}

// 隐藏弹窗
const hideModal = () => {
  showModal.value = false
  resetForm()
}

// 重置表单
const resetForm = () => {
  formData.value = {
    content: '',
    priority: 'medium',
    note: '',
    deadline: ''
  }
}

// 日期选择
const onDateChange = (e: any) => {
  formData.value.deadline = e.detail.value
}

// 保存待办
const saveTodo = async () => {
  if (!formData.value.content.trim()) {
    uni.showToast({ title: '请输入待办内容', icon: 'error' })
    return
  }

  try {
    const todoData = {
      content: formData.value.content.trim(),
      priority: formData.value.priority,
      note: formData.value.note.trim(),
      deadline: formData.value.deadline || undefined,
      completed: false
    }

    if (isEdit.value && editingTodo.value) {
      await updateTodo(editingTodo.value._id!, todoData)
      uni.showToast({ title: '更新成功', icon: 'success' })
    } else {
      await createTodo(todoData)
      uni.showToast({ title: '创建成功', icon: 'success' })
    }

    hideModal()
    loadTodos()
  } catch (error) {
    console.error('保存待办失败:', error)
    uni.showToast({ title: '保存失败', icon: 'error' })
  }
}

// 切换完成状态
const toggleComplete = async (todo: Todo) => {
  try {
    await toggleTodoStatus(todo._id!)
    todo.completed = !todo.completed
    uni.showToast({ 
      title: todo.completed ? '已完成' : '已取消完成', 
      icon: 'success' 
    })
  } catch (error) {
    console.error('切换状态失败:', error)
    uni.showToast({ title: '操作失败', icon: 'error' })
  }
}

// 删除待办
const deleteTodoItem = (todo: Todo) => {
  uni.showModal({
    title: '确认删除',
    content: '确定要删除这个待办事项吗？',
    success: async (res) => {
      if (res.confirm) {
        try {
          await deleteTodo(todo._id!)
          uni.showToast({ title: '删除成功', icon: 'success' })
          loadTodos()
        } catch (error) {
          console.error('删除失败:', error)
          uni.showToast({ title: '删除失败', icon: 'error' })
        }
      }
    }
  })
}

// 获取优先级文本
const getPriorityText = (priority: string) => {
  const map = { low: '低', medium: '中', high: '高' }
  return map[priority as keyof typeof map] || '中'
}

// 格式化日期
const formatDate = (dateString: string) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const targetDate = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  
  const diffTime = targetDate.getTime() - today.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) return '今天'
  if (diffDays === 1) return '明天'
  if (diffDays === -1) return '昨天'
  if (diffDays > 0) return `${diffDays}天后`
  return `${Math.abs(diffDays)}天前`
}

// 页面生命周期
onMounted(() => {
  loadTodos()
})

onShow(() => {
  loadTodos()
})
</script>

<style scoped>
.container {
  padding: 20rpx;
  min-height: 100vh;
  background-color: #f8f8f8;
}

/* 头部样式 */
.header {
  margin-bottom: 20rpx;
}

.add-btn {
  width: 100%;
  margin-bottom: 20rpx;
}

.filter-tabs {
  display: flex;
  background: white;
  border-radius: 12rpx;
  padding: 8rpx;
  box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.1);
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 16rpx 0;
  border-radius: 8rpx;
  font-size: 28rpx;
  color: #666;
  transition: all 0.3s;
}

.tab-item.active {
  background: #409EFF;
  color: white;
}

/* 加载和空状态 */
.loading-state, .empty-state {
  text-align: center;
  padding: 100rpx 0;
}

.loading-text, .empty-text {
  font-size: 28rpx;
  color: #909399;
}

/* 待办列表样式 */
.todo-list {
  margin-top: 20rpx;
}

.todo-item {
  margin-bottom: 20rpx;
  padding: 24rpx;
  background: white;
  border-radius: 12rpx;
  box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.1);
  transition: all 0.3s;
}

.todo-item.completed {
  opacity: 0.7;
}

.todo-content {
  display: flex;
  align-items: flex-start;
  margin-bottom: 16rpx;
}

.checkbox {
  width: 40rpx;
  height: 40rpx;
  border: 2rpx solid #ddd;
  border-radius: 50%;
  margin-right: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  flex-shrink: 0;
  margin-top: 4rpx;
}

.checkbox.checked {
  background: #409EFF;
  border-color: #409EFF;
}

.check-icon {
  color: white;
  font-size: 24rpx;
  font-weight: bold;
}

.content-text {
  flex: 1;
}

.todo-title {
  display: block;
  font-size: 32rpx;
  color: #333;
  line-height: 1.4;
  margin-bottom: 8rpx;
}

.todo-title.completed {
  text-decoration: line-through;
  color: #999;
}

.todo-note {
  display: block;
  font-size: 26rpx;
  color: #666;
  margin-bottom: 12rpx;
  line-height: 1.4;
}

.todo-meta {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.priority {
  font-size: 22rpx;
  padding: 4rpx 12rpx;
  border-radius: 20rpx;
  color: white;
}

.priority-low {
  background: #67C23A;
}

.priority-medium {
  background: #E6A23C;
}

.priority-high {
  background: #F56C6C;
}

.deadline {
  font-size: 22rpx;
  color: #909399;
}

.todo-actions {
  display: flex;
  gap: 16rpx;
  justify-content: flex-end;
}

.action-btn {
  padding: 8rpx 20rpx;
  border-radius: 20rpx;
  font-size: 24rpx;
  border: none;
}

.edit-btn {
  background: #409EFF;
  color: white;
}

.delete-btn {
  background: #F56C6C;
  color: white;
}

/* 弹窗样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  width: 90%;
  max-width: 600rpx;
  background: white;
  border-radius: 16rpx;
  overflow: hidden;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32rpx;
  border-bottom: 1rpx solid #eee;
}

.modal-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.close-btn {
  font-size: 48rpx;
  color: #999;
  line-height: 1;
}

.modal-body {
  padding: 32rpx;
}

.form-item {
  margin-bottom: 32rpx;
}

.label {
  display: block;
  font-size: 28rpx;
  color: #333;
  margin-bottom: 12rpx;
}

.textarea {
  width: 100%;
  min-height: 120rpx;
  padding: 16rpx;
  border: 1rpx solid #ddd;
  border-radius: 8rpx;
  font-size: 28rpx;
  box-sizing: border-box;
}

.priority-options {
  display: flex;
  gap: 16rpx;
}

.priority-option {
  flex: 1;
  text-align: center;
  padding: 16rpx;
  border: 1rpx solid #ddd;
  border-radius: 8rpx;
  transition: all 0.3s;
}

.priority-option.active {
  border-color: #409EFF;
  background: #f0f9ff;
}

.priority-text {
  font-size: 26rpx;
}

.date-picker {
  width: 100%;
}

.picker-text {
  padding: 16rpx;
  border: 1rpx solid #ddd;
  border-radius: 8rpx;
  font-size: 28rpx;
  color: #333;
}

.modal-footer {
  display: flex;
  gap: 16rpx;
  padding: 32rpx;
  border-top: 1rpx solid #eee;
}

.cancel-btn, .confirm-btn {
  flex: 1;
  padding: 20rpx;
  border-radius: 8rpx;
  font-size: 28rpx;
  border: none;
}

.cancel-btn {
  background: #f5f5f5;
  color: #666;
}

/* 通用按钮样式 */
.btn-primary {
  background: #409EFF;
  color: white;
}

/* 卡片样式 */
.card {
  background: white;
  border-radius: 12rpx;
  box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.1);
}
</style>