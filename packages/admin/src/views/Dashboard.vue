<template>
  <div class="dashboard">
    <el-row :gutter="20">
      <el-col :span="6" v-for="stat in stats" :key="stat.title">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" :style="{ backgroundColor: stat.color }">
              <el-icon :size="30"><component :is="stat.icon" /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stat.value }}</div>
              <div class="stat-title">{{ stat.title }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card class="mt-20">
      <template #header>
        <span>最近更新的题目</span>
      </template>
      <el-table :data="recentQuestions" stripe>
        <el-table-column prop="title" label="题目标题" />
        <el-table-column prop="category" label="分类" width="150" />
        <el-table-column prop="updatedAt" label="更新时间" width="200">
          <template #default="{ row }">
            {{ formatDate(row.updatedAt) }}
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getQuestions, getStats } from '../api/question'
import { Document, Reading, List, EditPen } from '@element-plus/icons-vue'

const stats = ref([
  { title: '题目总数', value: 0, icon: 'Document', color: '#409EFF' },
  { title: '题目分类', value: 0, icon: 'Reading', color: '#67C23A' },
  { title: '今日新增', value: 0, icon: 'List', color: '#E6A23C' },
  { title: '备注题目', value: 0, icon: 'EditPen', color: '#F56C6C' }
])

const recentQuestions = ref<any[]>([])

const loadStats = async () => {
  try {
    const [statsRes, questionsRes] = await Promise.all([
      getStats(),
      getQuestions({ page: 1, pageSize: 10 })
    ])
    
    stats.value[0].value = statsRes.data.totalQuestions
    stats.value[1].value = statsRes.data.totalCategories
    stats.value[2].value = statsRes.data.todayQuestions
    stats.value[3].value = statsRes.data.notedQuestions
    
    recentQuestions.value = questionsRes.data.list
  } catch (error) {
    console.error('加载统计数据失败:', error)
  }
}

const formatDate = (date: string) => {
  return new Date(date).toLocaleString('zh-CN')
}

onMounted(() => {
  loadStats()
})
</script>

<style scoped>
.dashboard {
  width: 100%;
}

.stat-card {
  cursor: pointer;
  transition: transform 0.2s;
}

.stat-card:hover {
  transform: translateY(-5px);
}

.stat-content {
  display: flex;
  align-items: center;
  gap: 20px;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
}

.stat-info {
  flex: 1;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: #303133;
  margin-bottom: 5px;
}

.stat-title {
  font-size: 14px;
  color: #909399;
}

.mt-20 {
  margin-top: 20px;
}
</style>
