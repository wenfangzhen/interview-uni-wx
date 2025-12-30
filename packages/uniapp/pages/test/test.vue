<template>
  <view class="container">
    <view class="progress-bar">
      <view class="progress-fill" :style="{ width: progressPercent + '%' }"></view>
      <text class="progress-text">{{ currentIndex + 1 }} / {{ questions.length }}</text>
    </view>

    <view v-if="currentQuestion" class="question-card card">
      <view class="category-tag tag tag-primary">{{ currentQuestion.category }}</view>
      <view class="question-title">{{ currentQuestion.title }}</view>

      <!-- 测试模式：初始隐藏答案 -->
      <view v-if="!showAnswer" class="answer-hint">
        <text class="hint-text">思考后点击查看答案</text>
        <button class="show-btn btn-primary" @tap="showAnswer = true">查看答案</button>
      </view>

      <!-- 显示答案 -->
      <view v-else class="answer-section">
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

        <!-- 自我评估 -->
        <view class="assessment">
          <text class="assessment-title">自我评估</text>
          <view class="assessment-buttons">
            <button class="assess-btn btn-success" @tap="markMastered">掌握</button>
            <button class="assess-btn btn-warning" @tap="markCollected">待复习</button>
            <button class="assess-btn btn-danger" @tap="markUnknown">不会</button>
          </view>
        </view>
      </view>
    </view>

    <!-- 加载状态 -->
    <view v-if="loading" class="loading-state">
      <text class="loading-text">正在加载题目...</text>
    </view>

    <!-- 空状态 -->
    <view v-else-if="questions.length === 0" class="empty-state">
      <text class="empty-text">暂无题目</text>
    </view>

    <view class="nav-buttons">
      <button class="nav-btn" :disabled="currentIndex === 0" @tap="prevQuestion">上一题</button>
      <button class="nav-btn" :disabled="currentIndex === questions.length - 1" @tap="nextQuestion">下一题</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app'
import { ref, computed } from 'vue'
import { getRandomQuestionsByCategory, getRandomQuestions, updateQuestionStatus } from '../../api/question'
import type { Question, CategoryType } from '../../types'

const questions = ref<Question[]>([])
const currentIndex = ref(0)
const showAnswer = ref(false)
const category = ref<CategoryType>('')
const mode = ref('')
const loading = ref(false)

const currentQuestion = computed(() => questions.value[currentIndex.value])
const progressPercent = computed(() => {
  if (questions.value.length === 0) return 0
  return ((currentIndex.value + 1) / questions.value.length) * 100
})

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
    showAnswer.value = false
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

const prevQuestion = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
    showAnswer.value = false
  }
}

const nextQuestion = () => {
  if (currentIndex.value < questions.value.length - 1) {
    currentIndex.value++
    showAnswer.value = false
  }
}

const markMastered = async () => {
  await updateQuestionStatus(currentQuestion.value._id, { isMastered: true })
  uni.showToast({ title: '已标记为掌握', icon: 'success' })
  nextQuestion()
}

const markCollected = async () => {
  await updateQuestionStatus(currentQuestion.value._id, { isCollected: true })
  uni.showToast({ title: '已加入待复习', icon: 'success' })
  nextQuestion()
}

const markUnknown = () => {
  uni.showToast({ title: '继续加油!', icon: 'none' })
  nextQuestion()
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
/* 复用 study.vue 的样式 */
.container { padding: 20rpx; }
.progress-bar { position: relative; height: 40rpx; background-color: #f0f0f0; border-radius: 20rpx; margin-bottom: 20rpx; overflow: hidden; }
.progress-fill { position: absolute; left: 0; top: 0; height: 100%; background: linear-gradient(90deg, #67c23a 0%, #e6a23c 100%); transition: width 0.3s ease; }
.progress-text { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); font-size: 24rpx; color: #303133; font-weight: bold; z-index: 1; }
.question-card { margin-bottom: 20rpx; }
.category-tag { margin-bottom: 20rpx; }
.question-title { font-size: 32rpx; font-weight: bold; color: #303133; margin-bottom: 30rpx; line-height: 1.6; }
.answer-hint { text-align: center; padding: 80rpx 0; }
.hint-text { display: block; font-size: 28rpx; color: #909399; margin-bottom: 30rpx; }
.show-btn { width: 300rpx; }
.answer-section { margin-bottom: 30rpx; }
.answer-item { margin-bottom: 30rpx; }
.answer-label { display: block; font-size: 28rpx; font-weight: bold; color: #67c23a; margin-bottom: 12rpx; }
.answer-content { display: block; font-size: 28rpx; color: #606266; line-height: 1.8; white-space: pre-wrap; }
.assessment { margin-top: 40rpx; padding-top: 30rpx; border-top: 2rpx solid #f0f0f0; }
.assessment-title { display: block; font-size: 28rpx; font-weight: bold; color: #303133; margin-bottom: 20rpx; text-align: center; }
.assessment-buttons { display: flex; gap: 20rpx; }
.assess-btn { flex: 1; border-radius: 8rpx; font-size: 26rpx; }
.btn-success { background-color: #67c23a; color: #ffffff; }
.btn-warning { background-color: #e6a23c; color: #ffffff; }
.btn-danger { background-color: #f56c6c; color: #ffffff; }

/* 加载状态 */
.loading-state { text-align: center; padding: 100rpx 0; }
.loading-text { font-size: 28rpx; color: #67c23a; }

/* 空状态 */
.empty-state { text-align: center; padding: 100rpx 0; }
.empty-text { font-size: 28rpx; color: #909399; }

.nav-buttons { display: flex; gap: 20rpx; }
.nav-btn { flex: 1; background-color: #67c23a; color: #ffffff; border-radius: 8rpx; font-size: 28rpx; }
.nav-btn:disabled { background-color: #c0c4cc; }
</style>
