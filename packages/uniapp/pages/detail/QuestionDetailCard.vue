<template>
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
      <button class="action-btn" @tap="$emit('toggle-collect')">
        {{ question.isCollected ? '取消收藏' : '收藏' }}
      </button>
      <button class="action-btn" @tap="$emit('toggle-master')">
        {{ question.isMastered ? '取消掌握' : '已掌握' }}
      </button>
      <button class="action-btn" @tap="$emit('add-note')">
        {{ question.note ? '编辑备注' : '添加备注' }}
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { Question } from '../../types'

interface Props {
  question: Question | null
}

defineProps<Props>()

defineEmits<{
  'toggle-collect': []
  'toggle-master': []
  'add-note': []
}>()
</script>

<style scoped>
.question-card { 
  margin-bottom: 20rpx; 
  padding: 30rpx;
  background: white;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
}

.category-tag { 
  display: inline-block;
  padding: 8rpx 16rpx;
  border-radius: 20rpx;
  font-size: 24rpx;
  color: white;
  background: #007aff;
  margin-bottom: 20rpx; 
}

.question-title { 
  font-size: 36rpx; 
  font-weight: bold; 
  color: #303133; 
  margin-bottom: 30rpx; 
  line-height: 1.6; 
}

.answer-section { 
  margin-bottom: 30rpx; 
}

.answer-item { 
  margin-bottom: 30rpx; 
  padding: 20rpx;
  background: #f8f9fa;
  border-radius: 12rpx;
  border-left: 4rpx solid #409EFF;
}

.answer-label { 
  display: block; 
  font-size: 28rpx; 
  font-weight: bold; 
  color: #409EFF; 
  margin-bottom: 12rpx; 
}

.answer-content { 
  display: block; 
  font-size: 28rpx; 
  color: #606266; 
  line-height: 1.8; 
  white-space: pre-wrap; 
}

.note-section { 
  margin-bottom: 30rpx; 
  padding: 20rpx; 
  background-color: #fff3cd; 
  border-radius: 12rpx; 
  border-left: 4rpx solid #ffc107; 
}

.note-item { }

.note-label { 
  display: block; 
  font-size: 28rpx; 
  font-weight: bold; 
  color: #856404; 
  margin-bottom: 12rpx; 
}

.note-content { 
  display: block; 
  font-size: 28rpx; 
  color: #856404; 
  line-height: 1.8; 
  white-space: pre-wrap; 
  font-style: italic; 
}

.action-buttons { 
  display: flex; 
  gap: 20rpx; 
  margin-top: 30rpx;
}

.action-btn { 
  flex: 1; 
  background-color: #f0f0f0; 
  color: #606266; 
  border-radius: 8rpx; 
  font-size: 26rpx; 
  padding: 20rpx;
  border: none;
  transition: all 0.3s ease;
}

.action-btn:active {
  background-color: #e0e0e0;
  transform: scale(0.98);
}

/* 卡片样式 */
.card {
  background: white;
  border-radius: 12rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
}
</style>