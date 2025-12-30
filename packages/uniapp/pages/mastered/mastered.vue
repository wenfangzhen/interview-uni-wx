<template>
  <view class="container">
    <view v-for="question in questions" :key="question._id" class="question-item card" @tap="goToDetail(question._id)">
      <view class="category-tag tag tag-success">{{ question.category }}</view>
      <text class="question-title">{{ question.title }}</text>
      <text v-if="question.note" class="note-text">📝 {{ question.note }}</text>
    </view>
    <view v-if="questions.length === 0" class="empty-state">
      <text class="empty-text">暂无已掌握题目</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getMasteredQuestions } from '../../api/question'
import type { Question } from '../../types'

const questions = ref<Question[]>([])

const loadQuestions = async () => {
  try {
    const res = await getMasteredQuestions()
    questions.value = res
  } catch (error) {
    console.error('加载已掌握题目失败:', error)
  }
}

const goToDetail = (id: string) => {
  uni.navigateTo({ url: `/pages/detail/detail?id=${id}&source=mastered` })
}

onMounted(() => {
  loadQuestions()
})
</script>

<style scoped>
.container { 
  padding: 20rpx; 
}

.question-item { 
  margin-bottom: 20rpx; 
  padding: 30rpx;
  background: white;
  border-radius: 12rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.question-item:active {
  transform: scale(0.98);
  box-shadow: 0 1rpx 4rpx rgba(0, 0, 0, 0.1);
}

.category-tag { 
  display: inline-block;
  padding: 8rpx 16rpx;
  border-radius: 20rpx;
  font-size: 24rpx;
  color: white;
  margin-bottom: 12rpx; 
}

.tag-success {
  background: #4cd964;
}

.question-title { 
  display: block; 
  font-size: 28rpx; 
  color: #303133; 
  line-height: 1.6; 
  margin-bottom: 8rpx;
  font-weight: 500;
}

.note-text { 
  display: block; 
  font-size: 24rpx; 
  color: #909399; 
  margin-top: 8rpx; 
  background: #f8f9fa;
  padding: 12rpx;
  border-radius: 6rpx;
}

.empty-state { 
  text-align: center; 
  padding: 100rpx 0; 
}

.empty-text { 
  font-size: 28rpx; 
  color: #909399; 
}

.card {
  background: white;
  border-radius: 12rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
}
</style>
