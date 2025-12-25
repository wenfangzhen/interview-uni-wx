<template>
  <div class="diaries-page">
    <el-card>
      <template #header>学习日记</template>
      <el-table :data="diaries" stripe v-loading="loading">
        <el-table-column prop="date" label="日期" width="150" />
        <el-table-column prop="work" label="工作内容" min-width="200" show-overflow-tooltip />
        <el-table-column prop="study" label="学习内容" min-width="200" show-overflow-tooltip />
        <el-table-column prop="mood" label="心情" min-width="150" show-overflow-tooltip />
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import request from '../api/request'

const loading = ref(false)
const diaries = ref<any[]>([])

const loadDiaries = async () => {
  loading.value = true
  try {
    const res = await request({ url: '/diaries', method: 'get', params: { page: 1, pageSize: 100 } })
    diaries.value = res.data.list
  } catch (error) {
    console.error('加载日记失败:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadDiaries()
})
</script>

<style scoped>
.diaries-page {
  width: 100%;
}
</style>
