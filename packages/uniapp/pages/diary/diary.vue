<template>
  <view class="container">
    <view class="header">
      <button class="add-btn btn-primary" @tap="goToEdit">新建日记</button>
    </view>

    <view v-for="diary in diaries" :key="diary._id" class="diary-item card" @tap="goToEdit(diary._id)">
      <view class="diary-date">{{ diary.date }}</view>
      <text class="diary-preview">工作: {{ diary.work.substring(0, 50) }}...</text>
      <text class="diary-preview">学习: {{ diary.study.substring(0, 50) }}...</text>
      <text class="diary-preview">心情: {{ diary.mood.substring(0, 50) }}...</text>
    </view>

    <view v-if="diaries.length === 0" class="empty-state">
      <text class="empty-text">暂无学习日记，点击上方按钮创建</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from '../../src/composables/vue'
import { getDiaries } from '../../src/api/diary'
import type { Diary, PaginationResponse } from '../../src/types'

const diaries = ref<Diary[]>([])

const loadDiaries = async () => {
  try {
    const res = await getDiaries({ page: 1, pageSize: 100 })
    diaries.value = (res as any).list || []
  } catch (error) {
    console.error('加载日记失败:', error)
  }
}

const goToEdit = (id?: string) => {
  const url = id ? `/pages/diary-edit/diary-edit?id=${id}` : '/pages/diary-edit/diary-edit'
  uni.navigateTo({ url })
}

onMounted(() => {
  loadDiaries()
})
</script>

<style scoped>
.container { padding: 20rpx; }
.header { margin-bottom: 20rpx; }
.add-btn { width: 100%; }
.diary-item { margin-bottom: 20rpx; }
.diary-date { font-size: 28rpx; font-weight: bold; color: #409EFF; margin-bottom: 12rpx; }
.diary-preview { display: block; font-size: 24rpx; color: #606266; margin-bottom: 8rpx; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.empty-state { text-align: center; padding: 100rpx 0; }
.empty-text { font-size: 28rpx; color: #909399; }
</style>
