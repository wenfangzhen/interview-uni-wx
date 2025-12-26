<template>
  <view class="container">
    <view v-for="question in questions" :key="question._id" class="question-item card" @tap="goToDetail(question._id)">
      <view class="category-tag tag tag-warning">{{ question.category }}</view>
      <text class="question-title">{{ question.title }}</text>
      <text v-if="question.note" class="note-text">📝 {{ question.note }}</text>
    </view>
    <view v-if="questions.length === 0" class="empty-state">
      <text class="empty-text">暂无备注题目</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from '../../src/composables/vue'
import { getNotedQuestions } from '../../src/api/question'
import type { Question } from '../../src/types'

const questions = ref<Question[]>([])

const loadQuestions = async () => {
  try {
    const res = await getNotedQuestions()
    questions.value = res
  } catch (error) {
    console.error('加载备注题目失败:', error)
  }
}

const goToDetail = (id: string) => {
  uni.navigateTo({ url: `/pages/detail/detail?id=${id}` })
}

onMounted(() => {
  loadQuestions()
})
</script>

<style scoped>
.container { padding: 20rpx; }
.question-item { margin-bottom: 20rpx; }
.category-tag { margin-bottom: 12rpx; }
.question-title { display: block; font-size: 28rpx; color: #303133; margin-bottom: 8rpx; line-height: 1.6; }
.note-text { display: block; font-size: 24rpx; color: #909399; margin-top: 8rpx; }
.empty-state { text-align: center; padding: 100rpx 0; }
.empty-text { font-size: 28rpx; color: #909399; }
</style>
