<template>
  <view class="container">
    <!-- 进度条 -->
    <view class="progress-bar">
      <view class="progress-fill" :style="{ width: progressPercent + '%' }"></view>
      <text class="progress-text">{{ currentIndex + 1 }} / {{ questions.length }}</text>
    </view>

    <!-- 题目卡片 -->
    <view v-if="currentQuestion" class="question-card card">
      <!-- 分类标签 -->
      <view class="category-tag tag tag-primary">{{ currentQuestion.category }}</view>

      <!-- 题目标题 -->
      <view class="question-title">{{ currentQuestion.title }}</view>

      <!-- 答案区域 -->
      <view class="answer-section">
        <view class="answer-item">
          <text class="answer-label">📌 答案要点</text>
          <text class="answer-content">{{ currentQuestion.keyPoints }}</text>
        </view>

        <view class="answer-item">
          <text class="answer-label">📝 详细答案</text>
          <text class="answer-content">{{ currentQuestion.detailAnswer }}</text>
        </view>

        <view class="answer-item">
          <text class="answer-label">🔬 底层原理</text>
          <text class="answer-content">{{ currentQuestion.principle }}</text>
        </view>

        <view class="answer-item">
          <text class="answer-label">💡 实际运用</text>
          <text class="answer-content">{{ currentQuestion.practicalUse }}</text>
        </view>
      </view>

      <!-- 操作按钮 -->
      <view class="action-buttons">
        <button class="action-btn" @tap="toggleCollect">
          {{ currentQuestion.isCollected ? '取消收藏' : '收藏' }}
        </button>
        <button class="action-btn" @tap="toggleMaster">
          {{ currentQuestion.isMastered ? '取消掌握' : '已掌握' }}
        </button>
        <button class="action-btn" @tap="addNote">备注</button>
      </view>
    </view>

    <!-- 导航按钮 -->
    <view class="nav-buttons">
      <button class="nav-btn" :disabled="currentIndex === 0" @tap="prevQuestion">
        上一题
      </button>
      <button class="nav-btn" :disabled="currentIndex === questions.length - 1" @tap="nextQuestion">
        下一题
      </button>
    </view>

    <!-- 加载状态 -->
    <view v-if="loading" class="loading-state">
      <text class="loading-text">正在加载题目...</text>
    </view>

    <!-- 空状态 -->
    <view v-else-if="questions.length === 0" class="empty-state">
      <text class="empty-text">暂无题目</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app'
import { ref, computed } from 'vue'
import { getRandomQuestionsByCategory, getRandomQuestions, updateQuestionStatus } from '../../api/question'
import type { Question, CategoryType } from '../../types'

// 题目列表
const questions = ref<Question[]>([])
// 当前题目索引
const currentIndex = ref(0)
// 加载状态
const loading = ref(false)
// 分类
const category = ref<CategoryType>('')
// 模式
const mode = ref('')

// 当前题目
const currentQuestion = computed(() => questions.value[currentIndex.value])

// 进度百分比
const progressPercent = computed(() => {
  if (questions.value.length === 0) return 0
  return ((currentIndex.value + 1) / questions.value.length) * 100
})

// 加载题目
const loadQuestions = async () => {
  loading.value = true
  try {
    let res
    if (mode.value === 'mixed') {
      // 混合模式：随机获取所有分类的题目
      res = await getRandomQuestions(20)
    } else {
      // 分类模式：获取指定分类的题目
      res = await getRandomQuestionsByCategory(category.value)
    }
    questions.value = res
    currentIndex.value = 0
  } catch (error) {
    console.error('加载题目失败:', error)
    uni.showToast({
      title: '加载题目失败',
      icon: 'none'
    })
  } finally {
    loading.value = false
  }
}

// 上一题
const prevQuestion = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  }
}

// 下一题
const nextQuestion = () => {
  if (currentIndex.value < questions.value.length - 1) {
    currentIndex.value++
  }
}

// 切换收藏状态
const toggleCollect = async () => {
  try {
    const newStatus = !currentQuestion.value.isCollected
    await updateQuestionStatus(currentQuestion.value._id, { isCollected: newStatus })
    currentQuestion.value.isCollected = newStatus
    uni.showToast({
      title: newStatus ? '收藏成功' : '取消收藏',
      icon: 'success'
    })
  } catch (error) {
    console.error('更新收藏状态失败:', error)
  }
}

// 切换掌握状态
const toggleMaster = async () => {
  try {
    const newStatus = !currentQuestion.value.isMastered
    await updateQuestionStatus(currentQuestion.value._id, { isMastered: newStatus })
    currentQuestion.value.isMastered = newStatus
    uni.showToast({
      title: newStatus ? '标记为已掌握' : '取消掌握',
      icon: 'success'
    })
  } catch (error) {
    console.error('更新掌握状态失败:', error)
  }
}

// 添加备注
const addNote = () => {
  uni.showModal({
    title: '添加备注',
    editable: true,
    placeholderText: '请输入备注内容',
    content: currentQuestion.value.note || '',
    success: async (res) => {
      if (res.confirm) {
        try {
          await updateQuestionStatus(currentQuestion.value._id, { note: res.content })
          currentQuestion.value.note = res.content
          uni.showToast({
            title: '备注成功',
            icon: 'success'
          })
        } catch (error) {
          console.error('添加备注失败:', error)
        }
      }
    }
  })
}

onLoad((options: any) => {
  if (options.category) {
    category.value = decodeURIComponent(options.category) as CategoryType
    loadQuestions()
  } else if (options.mode) {
    mode.value = options.mode
    loadQuestions()
  }
})
</script>

<style scoped>
.container {
  padding: 20rpx;
}

/* 进度条 */
.progress-bar {
  position: relative;
  height: 40rpx;
  background-color: #f0f0f0;
  border-radius: 20rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
}

.progress-fill {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  background: linear-gradient(90deg, #409EFF 0%, #67c23a 100%);
  transition: width 0.3s ease;
}

.progress-text {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  font-size: 24rpx;
  color: #303133;
  font-weight: bold;
  z-index: 1;
}

/* 题目卡片 */
.question-card {
  margin-bottom: 20rpx;
}

.category-tag {
  margin-bottom: 20rpx;
}

.question-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #303133;
  margin-bottom: 30rpx;
  line-height: 1.6;
}

/* 答案区域 */
.answer-section {
  margin-bottom: 30rpx;
}

.answer-item {
  margin-bottom: 30rpx;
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

/* 操作按钮 */
.action-buttons {
  display: flex;
  gap: 20rpx;
}

.action-btn {
  flex: 1;
  background-color: #f0f0f0;
  color: #606266;
  border-radius: 8rpx;
  font-size: 26rpx;
}

/* 导航按钮 */
.nav-buttons {
  display: flex;
  gap: 20rpx;
}

.nav-btn {
  flex: 1;
  background-color: #409EFF;
  color: #ffffff;
  border-radius: 8rpx;
  font-size: 28rpx;
}

.nav-btn:disabled {
  background-color: #c0c4cc;
  color: #ffffff;
}

/* 加载状态 */
.loading-state {
  text-align: center;
  padding: 100rpx 0;
}

.loading-text {
  font-size: 28rpx;
  color: #409EFF;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 100rpx 0;
}

.empty-text {
  font-size: 28rpx;
  color: #909399;
}
</style>
