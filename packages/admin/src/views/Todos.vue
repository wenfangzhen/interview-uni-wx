<template>
  <div class="todos-page">
    <el-card>
      <template #header>待办事项</template>
      <el-table :data="todos" stripe v-loading="loading">
        <el-table-column prop="content" label="待办内容" min-width="300" />
        <el-table-column prop="priority" label="优先级" width="120">
          <template #default="{ row }">
            <el-tag :type="getPriorityType(row.priority)">
              {{ getPriorityText(row.priority) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="completed" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.completed ? 'success' : 'info'">
              {{ row.completed ? '已完成' : '未完成' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="deadline" label="截止日期" width="150" />
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import request from '../api/request'

const loading = ref(false)
const todos = ref<any[]>([])

const loadTodos = async () => {
  loading.value = true
  try {
    const res = await request({ url: '/todos', method: 'get' })
    todos.value = res.data
  } catch (error) {
    console.error('加载待办失败:', error)
  } finally {
    loading.value = false
  }
}

const getPriorityType = (priority: string) => {
  const map: Record<string, any> = { low: 'info', medium: 'warning', high: 'danger' }
  return map[priority] || 'info'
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
.todos-page {
  width: 100%;
}
</style>
