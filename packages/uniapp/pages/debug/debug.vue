<template>
  <view class="container">
    <view class="debug-section">
      <text class="section-title">🔍 API调试工具</text>
      
      <view class="test-buttons">
        <button class="test-btn" @tap="testCategories">测试分类列表</button>
        <button class="test-btn" @tap="testMixedQuestions">测试混合题目</button>
        <button class="test-btn" @tap="testCategoryQuestions('html')">测试HTML题目</button>
        <button class="test-btn" @tap="testCategoryQuestions('css')">测试CSS题目</button>
        <button class="test-btn" @tap="testCategoryQuestions('js')">测试JS题目</button>
      </view>
      
      <view class="result-area">
        <text class="result-title">测试结果：</text>
        <text class="result-content">{{ debugResult }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { getCategories, getRandomQuestions, getRandomQuestionsByCategory } from '../../api/question'

const debugResult = ref('点击按钮开始测试...')

const testCategories = async () => {
  try {
    debugResult.value = '正在测试分类列表...'
    const result = await getCategories()
    debugResult.value = `分类列表成功：\n${JSON.stringify(result, null, 2)}`
  } catch (error) {
    debugResult.value = `分类列表失败：\n${JSON.stringify(error, null, 2)}`
  }
}

const testMixedQuestions = async () => {
  try {
    debugResult.value = '正在测试混合题目...'
    const result = await getRandomQuestions(5)
    debugResult.value = `混合题目成功：\n获得 ${result.length} 道题目\n${JSON.stringify(result.map(q => ({ title: q.title, category: q.category })), null, 2)}`
  } catch (error) {
    debugResult.value = `混合题目失败：\n${JSON.stringify(error, null, 2)}`
  }
}

const testCategoryQuestions = async (category: string) => {
  try {
    debugResult.value = `正在测试${category}分类题目...`
    const result = await getRandomQuestionsByCategory(category as any, 3)
    debugResult.value = `${category}题目成功：\n获得 ${result.length} 道题目\n${JSON.stringify(result.map(q => ({ title: q.title, category: q.category })), null, 2)}`
  } catch (error) {
    debugResult.value = `${category}题目失败：\n${JSON.stringify(error, null, 2)}`
  }
}
</script>

<style scoped>
.container {
  padding: 20rpx;
}

.debug-section {
  background: #f8f9fa;
  padding: 30rpx;
  border-radius: 12rpx;
}

.section-title {
  display: block;
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 30rpx;
  color: #333;
}

.test-buttons {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  margin-bottom: 30rpx;
}

.test-btn {
  background-color: #007aff;
  color: white;
  border-radius: 8rpx;
  font-size: 28rpx;
  padding: 20rpx;
}

.result-area {
  background: white;
  padding: 20rpx;
  border-radius: 8rpx;
  border: 2rpx solid #e0e0e0;
}

.result-title {
  display: block;
  font-size: 28rpx;
  font-weight: bold;
  margin-bottom: 16rpx;
  color: #333;
}

.result-content {
  display: block;
  font-size: 24rpx;
  color: #666;
  white-space: pre-wrap;
  word-break: break-all;
}
</style>