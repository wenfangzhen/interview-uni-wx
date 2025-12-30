<template>
  <view class="container">
    <view class="header">
      <button class="add-btn btn-primary" @tap="goToEdit()">新建日记</button>
    </view>

    <!-- 加载状态 -->
    <view v-if="loading" class="loading-state">
      <text class="loading-text">加载中...</text>
    </view>

    <!-- 日记列表 -->
    <view v-else>
      <view v-for="diary in diaries" :key="diary._id" class="diary-item card" @tap="goToEdit(diary._id)">
        <view class="diary-header">
          <view class="diary-date">{{ diary.date }}</view>
          <view class="diary-time">{{ formatTime(diary.createTime) }}</view>
        </view>
        <text class="diary-preview">工作: {{ (diary.work || '').substring(0, 50) }}{{ (diary.work || '').length > 50 ? '...' : '' }}</text>
        <text class="diary-preview">学习: {{ (diary.study || '').substring(0, 50) }}{{ (diary.study || '').length > 50 ? '...' : '' }}</text>
        <text class="diary-preview">心情: {{ (diary.mood || '').substring(0, 50) }}{{ (diary.mood || '').length > 50 ? '...' : '' }}</text>
      </view>

      <view v-if="diaries.length === 0" class="empty-state">
        <text class="empty-text">暂无学习日记，点击上方按钮创建</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { getDiaries } from '../../api/diary'
import type { Diary, PaginationResponse } from '../../types'

const diaries = ref<Diary[]>([])
const loading = ref(false)

const loadDiaries = async () => {
  try {
    loading.value = true
    const res = await getDiaries({ page: 1, pageSize: 100 })
    console.log('获取到的日记数据:', res)
    diaries.value = (res as any).list || []
    console.log('处理后的日记列表:', diaries.value)
  } catch (error) {
    console.error('加载日记失败:', error)
    uni.showToast({ title: '加载失败', icon: 'error' })
  } finally {
    loading.value = false
  }
}

const formatTime = (timeString?: string) => {
  if (!timeString) return ''
  const date = new Date(timeString)
  return date.toLocaleTimeString('zh-CN', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: false 
  })
}

const goToEdit = (id?: string | Event) => {
  // 如果传入的是事件对象，说明是点击新建按钮，不传ID
  if (id && typeof id === 'object' && 'type' in id) {
    id = undefined
  }
  
  console.log('跳转编辑页面，ID:', id, '类型:', typeof id)
  
  // 确保ID是有效的字符串
  if (id && (typeof id !== 'string' || id === 'undefined' || id === 'null')) {
    console.error('无效的日记ID:', id)
    uni.showToast({ title: '无效的日记ID', icon: 'error' })
    return
  }
  
  const url = id ? `/pages/diary-edit/diary-edit?id=${id}` : '/pages/diary-edit/diary-edit'
  console.log('跳转URL:', url)
  uni.navigateTo({ url })
}

// 页面首次加载
onMounted(() => {
  loadDiaries()
})

// 页面每次显示时都刷新列表
onShow(() => {
  console.log('日记页面显示，刷新列表')
  loadDiaries()
})
</script>

<style scoped>
.container { padding: 20rpx; }
.header { margin-bottom: 20rpx; }
.add-btn { width: 100%; }
.loading-state { text-align: center; padding: 100rpx 0; }
.loading-text { font-size: 28rpx; color: #909399; }
.diary-item { margin-bottom: 20rpx; }
.diary-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12rpx; }
.diary-date { font-size: 28rpx; font-weight: bold; color: #409EFF; }
.diary-time { font-size: 24rpx; color: #909399; }
.diary-preview { display: block; font-size: 24rpx; color: #606266; margin-bottom: 8rpx; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.empty-state { text-align: center; padding: 100rpx 0; }
.empty-text { font-size: 28rpx; color: #909399; }
</style>
