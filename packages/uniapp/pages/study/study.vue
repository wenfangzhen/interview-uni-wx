<template>
  <view class="container">
    <!-- 进度条 -->
    <view class="progress-bar">
      <view class="progress-fill" :style="{ width: progressPercent + '%' }"></view>
      <text class="progress-text">{{ currentIndex + 1 }} / {{ questions.length }}</text>
    </view>

    <!-- 左侧导航按钮 -->
    <view class="nav-btn-left" :class="{ disabled: currentIndex === 0 }" @tap="prevQuestion">
      <text class="nav-icon">‹</text>
    </view>

    <!-- 右侧导航按钮 -->
    <view class="nav-btn-right" :class="{ disabled: currentIndex === questions.length - 1 }" @tap="nextQuestion">
      <text class="nav-icon">›</text>
    </view>

    <!-- 题目卡片容器 - 支持滑动 -->
    <swiper 
      class="question-swiper" 
      :current="currentIndex" 
      @change="onSwiperChange"
      :duration="300"
      :disable-touch="questions.length <= 1"
    >
      <swiper-item v-for="(question, index) in questions" :key="question._id">
        <view v-if="Math.abs(index - currentIndex) <= 1" class="question-card card">
          <!-- 分类标签 -->
          <view class="category-tag tag tag-primary">{{ question.category }}</view>

          <!-- 题目标题 -->
          <view class="question-title">{{ question.title }}</view>

          <!-- 答案区域 -->
          <view class="answer-section">
            <view class="answer-item">
              <text class="answer-label">📌 答案要点</text>
              <MarkdownRenderer :content="question.keyPoints" />
            </view>

            <view class="answer-item">
              <text class="answer-label">📝 详细答案</text>
              <MarkdownRenderer :content="question.detailAnswer" />
            </view>

            <view class="answer-item">
              <text class="answer-label">🔬 底层原理</text>
              <MarkdownRenderer :content="question.principle" />
            </view>

            <view class="answer-item">
              <text class="answer-label">💡 实际运用</text>
              <MarkdownRenderer :content="question.practicalUse" />
            </view>

            <view v-if="question.codeExample" class="answer-item">
              <text class="answer-label">💻 代码示例</text>
              <MarkdownRenderer :content="question.codeExample" />
            </view>
          </view>

          <!-- 备注回显区域 -->
          <view v-if="question.note" class="note-section">
            <view class="note-item">
              <text class="note-label">📝 我的备注</text>
              <text class="note-content">{{ question.note }}</text>
            </view>
          </view>

          <!-- 操作按钮 -->
          <view class="action-buttons">
            <button class="action-btn" @tap="toggleCollect(question)">
              {{ question.isCollected ? '取消收藏' : '收藏' }}
            </button>
            <button class="action-btn" @tap="toggleMaster(question)">
              {{ question.isMastered ? '取消掌握' : '已掌握' }}
            </button>
            <button class="action-btn" @tap="addNote(question)">{{ question.note ? '编辑备注' : '添加备注' }}</button>
          </view>
        </view>
      </swiper-item>
    </swiper>

    <!-- 底部导航按钮 -->
    <view class="bottom-nav-buttons">
      <button class="bottom-nav-btn" :disabled="currentIndex === 0" @tap="prevQuestion">
        ‹ 上一题
      </button>
      <button class="bottom-nav-btn" :disabled="currentIndex === questions.length - 1" @tap="nextQuestion">
        下一题 ›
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
import { getRandomQuestionsByCategory, getRandomQuestions, getQuestions, updateQuestionStatus } from '../../api/question'
import type { Question, CategoryType } from '../../types'
import MarkdownRenderer from '../../components/MarkdownRenderer.vue'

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
    } else if (mode.value === 'all') {
      // 全部题目模式：获取所有题目（分页）
      const questionsRes = await getQuestions({ page: 1, pageSize: 50 })
      res = (questionsRes as any).list || []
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

// 滑动切换题目
const onSwiperChange = (e: any) => {
  currentIndex.value = e.detail.current
}

// 切换收藏状态
const toggleCollect = async (question: Question) => {
  try {
    const newStatus = !question.isCollected
    await updateQuestionStatus(question._id, { isCollected: newStatus })
    question.isCollected = newStatus
    uni.showToast({
      title: newStatus ? '收藏成功' : '取消收藏',
      icon: 'success'
    })
  } catch (error) {
    console.error('更新收藏状态失败:', error)
  }
}

// 切换掌握状态
const toggleMaster = async (question: Question) => {
  try {
    const newStatus = !question.isMastered
    await updateQuestionStatus(question._id, { isMastered: newStatus })
    question.isMastered = newStatus
    uni.showToast({
      title: newStatus ? '标记为已掌握' : '取消掌握',
      icon: 'success'
    })
  } catch (error) {
    console.error('更新掌握状态失败:', error)
  }
}

// 添加备注
const addNote = (question: Question) => {
  uni.showModal({
    title: '添加备注',
    editable: true,
    placeholderText: '请输入备注内容',
    content: question.note || '',
    success: async (res) => {
      if (res.confirm) {
        try {
          await updateQuestionStatus(question._id, { note: res.content })
          question.note = res.content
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
  } else {
    // 默认加载所有题目
    mode.value = 'all'
    loadQuestions()
  }
})
</script>

<style scoped>
.container {
  padding: 20rpx;
  position: relative;
}

/* 左右侧导航按钮 */
.nav-btn-left,
.nav-btn-right {
  position: fixed;
  top: 50%;
  transform: translateY(-50%);
  width: 80rpx;
  height: 80rpx;
  background-color: rgba(64, 158, 255, 0.9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  transition: all 0.3s ease;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.15);
}

.nav-btn-left {
  left: 20rpx;
}

.nav-btn-right {
  right: 20rpx;
}

.nav-btn-left.disabled,
.nav-btn-right.disabled {
  background-color: rgba(192, 196, 204, 0.6);
  pointer-events: none;
}

.nav-icon {
  font-size: 40rpx;
  color: #ffffff;
  font-weight: bold;
  line-height: 1;
}

/* 滑动容器 */
.question-swiper {
  height: calc(100vh - 200rpx);
  margin-bottom: 20rpx;
}

.question-swiper swiper-item {
  padding: 0 20rpx;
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

/* 备注区域 */
.note-section {
  margin-bottom: 30rpx;
  padding: 20rpx;
  background-color: #f8f9fa;
  border-radius: 12rpx;
  border-left: 4rpx solid #409EFF;
}

.note-item {
}

.note-label {
  display: block;
  font-size: 28rpx;
  font-weight: bold;
  color: #409EFF;
  margin-bottom: 12rpx;
}

.note-content {
  display: block;
  font-size: 28rpx;
  color: #606266;
  line-height: 1.8;
  white-space: pre-wrap;
  font-style: italic;
}

/* Markdown样式 */
:deep(.h1) {
  font-size: 36rpx;
  font-weight: bold;
  color: #303133;
  margin: 20rpx 0 16rpx 0;
}

:deep(.h2) {
  font-size: 32rpx;
  font-weight: bold;
  color: #303133;
  margin: 18rpx 0 14rpx 0;
}

:deep(.h3) {
  font-size: 30rpx;
  font-weight: bold;
  color: #409EFF;
  margin: 16rpx 0 12rpx 0;
}

:deep(.h4) {
  font-size: 28rpx;
  font-weight: bold;
  color: #606266;
  margin: 14rpx 0 10rpx 0;
}

:deep(.paragraph) {
  margin-bottom: 16rpx;
  line-height: 1.8;
}

:deep(.bold) {
  font-weight: bold;
  color: #303133;
}

:deep(.italic) {
  font-style: italic;
  color: #606266;
}

:deep(.list) {
  margin: 16rpx 0;
  padding-left: 30rpx;
}

:deep(.ordered-list) {
  margin: 16rpx 0;
  padding-left: 30rpx;
}

:deep(.list-item) {
  margin-bottom: 8rpx;
  line-height: 1.6;
  list-style-type: disc;
}

:deep(.ordered-list-item) {
  margin-bottom: 8rpx;
  line-height: 1.6;
  list-style-type: decimal;
}

:deep(.link) {
  color: #409EFF;
  text-decoration: underline;
}

:deep(.divider) {
  border: none;
  border-top: 2rpx solid #e0e0e0;
  margin: 20rpx 0;
}

:deep(.inline-code) {
  background-color: #f5f5f5;
  color: #e96900;
  padding: 4rpx 8rpx;
  border-radius: 4rpx;
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-size: 24rpx;
}

:deep(.code-block) {
  background-color: #f8f8f8;
  border: 2rpx solid #e0e0e0;
  border-radius: 8rpx;
  margin: 16rpx 0;
  overflow: hidden;
}

:deep(.code-lang) {
  background-color: #e0e0e0;
  color: #666;
  padding: 8rpx 16rpx;
  font-size: 22rpx;
  font-weight: bold;
}

:deep(.code-content) {
  padding: 16rpx;
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-size: 24rpx;
  line-height: 1.5;
  color: #333;
  white-space: pre-wrap;
  word-wrap: break-word;
  overflow-x: auto;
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

/* 底部导航按钮 */
.bottom-nav-buttons {
  display: flex;
  gap: 20rpx;
  position: fixed;
  bottom: 20rpx;
  left: 20rpx;
  right: 20rpx;
  z-index: 50;
}

.bottom-nav-btn {
  flex: 1;
  background-color: #409EFF;
  color: #ffffff;
  border-radius: 12rpx;
  font-size: 28rpx;
  height: 80rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 12rpx rgba(64, 158, 255, 0.3);
}

.bottom-nav-btn:disabled {
  background-color: #c0c4cc;
  color: #ffffff;
  box-shadow: none;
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
