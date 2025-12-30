<template>
  <view class="container">
    <!-- 混合学习说明 -->
    <view class="intro-card card">
      <text class="intro-title">🎯 混合学习模式</text>
      <text class="intro-desc">从所有题目分类中随机选择 20 道题进行学习</text>
    </view>

    <!-- 模式选择 -->
    <view class="mode-select">
      <button class="mode-btn btn-primary" @tap="startStudy">开始背题</button>
      <button class="mode-btn btn-success" @tap="startTest">开始测试</button>
    </view>

    <!-- 统计信息 -->
    <view class="stats-card card">
      <text class="stats-title">学习统计</text>
      <view class="stats-items">
        <view class="stats-item">
          <text class="stats-value">{{ stats.total }}</text>
          <text class="stats-label">总题数</text>
        </view>
        <view class="stats-item">
          <text class="stats-value text-success">{{ stats.mastered }}</text>
          <text class="stats-label">已掌握</text>
        </view>
        <view class="stats-item">
          <text class="stats-value text-warning">{{ stats.collected }}</text>
          <text class="stats-label">已收藏</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getRandomQuestions, getQuestions, getMasteredQuestions, getCollectedQuestions } from '../../api/question'

const stats = ref({ total: 0, mastered: 0, collected: 0 })

// 开始背题模式
const startStudy = async () => {
  try {
    const res = await getRandomQuestions(20)
    if (res.length > 0) {
      uni.navigateTo({ url: '/pages/study/study?mode=mixed' })
    } else {
      uni.showToast({ title: '暂无题目', icon: 'none' })
    }
  } catch (error) {
    console.error('加载题目失败:', error)
  }
}

// 开始测试模式
const startTest = async () => {
  try {
    const res = await getRandomQuestions(20)
    if (res.length > 0) {
      uni.navigateTo({ url: '/pages/test/test?mode=mixed' })
    } else {
      uni.showToast({ title: '暂无题目', icon: 'none' })
    }
  } catch (error) {
    console.error('加载题目失败:', error)
  }
}

// 加载统计数据
const loadStats = async () => {
  try {
    const [totalRes, masteredRes, collectedRes] = await Promise.all([
      getQuestions({ page: 1, pageSize: 1 }),
      getMasteredQuestions(),
      getCollectedQuestions()
    ])
    stats.value.total = (totalRes as any).pagination?.total || 0
    stats.value.mastered = (masteredRes as any[]).length || 0
    stats.value.collected = (collectedRes as any[]).length || 0
  } catch (error) {
    console.error('加载统计失败:', error)
  }
}

onMounted(() => {
  loadStats()
})
</script>

<style scoped>
.container { padding: 20rpx; }
.intro-card { text-align: center; padding: 40rpx; margin-bottom: 30rpx; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; }
.intro-title { display: block; font-size: 36rpx; font-weight: bold; margin-bottom: 16rpx; }
.intro-desc { display: block; font-size: 28rpx; opacity: 0.9; }
.mode-select { display: flex; gap: 20rpx; margin-bottom: 30rpx; }
.mode-btn { flex: 1; height: 88rpx; font-size: 32rpx; border-radius: 12rpx; }
.stats-card { padding: 30rpx; }
.stats-title { display: block; font-size: 32rpx; font-weight: bold; margin-bottom: 24rpx; color: #303133; }
.stats-items { display: flex; justify-content: space-around; }
.stats-item { text-align: center; }
.stats-value { display: block; font-size: 40rpx; font-weight: bold; margin-bottom: 8rpx; }
.stats-label { display: block; font-size: 24rpx; color: #909399; }
</style>
