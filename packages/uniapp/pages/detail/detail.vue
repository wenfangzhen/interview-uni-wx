<template>
  <view class="container">
    <view v-if="question" class="question-card card">
      <view class="category-tag tag tag-primary">{{ question.category }}</view>
      <view class="question-title">{{ question.title }}</view>
      <view class="answer-section">
        <view class="answer-item">
          <text class="answer-label">📌 答案要点</text>
          <text class="answer-content">{{ question.keyPoints }}</text>
        </view>
        <view class="answer-item">
          <text class="answer-label">📝 详细答案</text>
          <text class="answer-content">{{ question.detailAnswer }}</text>
        </view>
        <view class="answer-item">
          <text class="answer-label">🔬 底层原理</text>
          <text class="answer-content">{{ question.principle }}</text>
        </view>
        <view class="answer-item">
          <text class="answer-label">💡 实际运用</text>
          <text class="answer-content">{{ question.practicalUse }}</text>
        </view>
      </view>
      
      <!-- 备注回显区域 -->
      <view v-if="question.note" class="note-section">
        <view class="note-item">
          <text class="note-label">📝 我的备注</text>
          <text class="note-content">{{ question.note }}</text>
        </view>
      </view>
      
      <view class="action-buttons">
        <button class="action-btn" @tap="toggleCollect">{{ question.isCollected ? '取消收藏' : '收藏' }}</button>
        <button class="action-btn" @tap="toggleMaster">{{ question.isMastered ? '取消掌握' : '已掌握' }}</button>
        <button class="action-btn" @tap="addNote">{{ question.note ? '编辑备注' : '添加备注' }}</button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'
import { getQuestionById, updateQuestionStatus } from '../../api/question'
import type { Question } from '../../types'

const question = ref<Question | null>(null)

const loadQuestion = async (id: string) => {
  try {
    const res = await getQuestionById(id)
    question.value = res
  } catch (error) {
    console.error('加载题目失败:', error)
  }
}

const toggleCollect = async () => {
  if (!question.value) return
  const newStatus = !question.value.isCollected
  await updateQuestionStatus(question.value._id, { isCollected: newStatus })
  question.value.isCollected = newStatus
  uni.showToast({ title: newStatus ? '收藏成功' : '取消收藏', icon: 'success' })
}

const toggleMaster = async () => {
  if (!question.value) return
  const newStatus = !question.value.isMastered
  await updateQuestionStatus(question.value._id, { isMastered: newStatus })
  question.value.isMastered = newStatus
  uni.showToast({ title: newStatus ? '标记为已掌握' : '取消掌握', icon: 'success' })
}

const addNote = () => {
  if (!question.value) return
  uni.showModal({
    title: '添加备注',
    editable: true,
    placeholderText: '请输入备注内容',
    content: question.value.note || '',
    success: async (res) => {
      if (res.confirm && question.value) {
        await updateQuestionStatus(question.value._id, { note: res.content })
        question.value.note = res.content
        uni.showToast({ title: '备注成功', icon: 'success' })
      }
    }
  })
}

onLoad((options: any) => {
  if (options.id) {
    loadQuestion(options.id)
  }
})
</script>

<style scoped>
.container { padding: 20rpx; }
.question-card { margin-bottom: 20rpx; }
.category-tag { margin-bottom: 20rpx; }
.question-title { font-size: 32rpx; font-weight: bold; color: #303133; margin-bottom: 30rpx; line-height: 1.6; }
.answer-section { margin-bottom: 30rpx; }
.answer-item { margin-bottom: 30rpx; }
.answer-label { display: block; font-size: 28rpx; font-weight: bold; color: #409EFF; margin-bottom: 12rpx; }
.answer-content { display: block; font-size: 28rpx; color: #606266; line-height: 1.8; white-space: pre-wrap; }
.note-section { margin-bottom: 30rpx; padding: 20rpx; background-color: #f8f9fa; border-radius: 12rpx; border-left: 4rpx solid #409EFF; }
.note-item { }
.note-label { display: block; font-size: 28rpx; font-weight: bold; color: #409EFF; margin-bottom: 12rpx; }
.note-content { display: block; font-size: 28rpx; color: #606266; line-height: 1.8; white-space: pre-wrap; font-style: italic; }
.action-buttons { display: flex; gap: 20rpx; }
.action-btn { flex: 1; background-color: #f0f0f0; color: #606266; border-radius: 8rpx; font-size: 26rpx; }
</style>
