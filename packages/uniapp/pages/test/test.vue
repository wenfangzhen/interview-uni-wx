<template>
  <view class="container">
    <view class="progress-bar">
      <view class="progress-fill" :style="{ width: progressPercent + '%' }"></view>
      <text class="progress-text">{{ currentIndex + 1 }} / {{ questions.length }}</text>
    </view>

    <!-- 左侧导航按钮 - 简化版本 -->
    <view class="nav-btn-left" @tap="prevQuestion">
      <text class="nav-icon">‹</text>
    </view>

    <!-- 右侧导航按钮 - 简化版本 -->
    <view class="nav-btn-right" @tap="nextQuestion">
      <text class="nav-icon">›</text>
    </view>

    <!-- 题目卡片容器 - 支持滑动 - 简化版本 -->
    <swiper 
      class="question-swiper" 
      :current="currentIndex" 
      @change="onSwiperChange"
      :duration="300"
    >
      <swiper-item v-for="(question, index) in questions" :key="question._id">
        <view class="question-card card">
          <view class="category-tag tag tag-primary">{{ question.category }}</view>
          <view class="question-title">{{ question.title }}</view>

          <!-- 测试模式：初始隐藏答案 -->
          <view v-if="!showAnswers[index]" class="answer-hint">
            <text class="hint-text">思考后点击查看答案</text>
            <button class="show-btn btn-primary" @tap="showAnswers[index] = true">查看答案</button>
          </view>

          <!-- 显示答案 -->
          <view v-else class="answer-section">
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

            <!-- 备注回显区域 -->
            <view v-if="question.note" class="note-section">
              <view class="note-item">
                <text class="note-label">📝 我的备注</text>
                <text class="note-content">{{ question.note }}</text>
              </view>
            </view>

            <!-- 自我评估 -->
            <view class="assessment">
              <text class="assessment-title">自我评估</text>
              <view class="assessment-buttons">
                <button class="assess-btn btn-success" @tap="markMastered(question)">掌握</button>
                <button class="assess-btn btn-warning" @tap="markCollected(question)">待复习</button>
                <button class="assess-btn btn-danger" @tap="markUnknown">不会</button>
                <button class="assess-btn btn-info" @tap="addNote(question)">{{ question.note ? '编辑备注' : '添加备注' }}</button>
              </view>
            </view>
          </view>
        </view>
      </swiper-item>
    </swiper>

    <!-- 加载状态 -->
    <view v-if="loading" class="loading-state">
      <text class="loading-text">正在加载题目...</text>
    </view>

    <!-- 空状态 -->
    <view v-else-if="questions.length === 0" class="empty-state">
      <text class="empty-text">暂无题目</text>
    </view>

    <!-- 底部导航按钮 - 简化版本 -->
    <view class="bottom-nav-buttons">
      <button class="bottom-nav-btn" @tap="prevQuestion">
        ‹ 上一题
      </button>
      <button class="bottom-nav-btn" @tap="nextQuestion">
        下一题 ›
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app'
import { ref, computed } from 'vue'
import { getRandomQuestionsByCategory, getRandomQuestions, updateQuestionStatus } from '../../api/question'
import type { Question, CategoryType } from '../../types'
import MarkdownRenderer from '../../components/MarkdownRenderer.vue'

const questions = ref<Question[]>([])
const currentIndex = ref(0)
const showAnswers = ref<boolean[]>([])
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
    // 初始化每个题目的答案显示状态
    showAnswers.value = new Array(res.length).fill(false)
    
    console.log('加载题目成功:', res.length, '题')
    console.log('showAnswers初始化:', showAnswers.value)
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
  } else {
    uni.showToast({ title: '已经是第一题了', icon: 'none' })
  }
}

const nextQuestion = () => {
  if (currentIndex.value < questions.value.length - 1) {
    currentIndex.value++
  } else {
    uni.showToast({ title: '已经是最后一题了', icon: 'none' })
  }
}

// 滑动切换题目
const onSwiperChange = (e: any) => {
  console.log('滑动切换:', e.detail.current)
  currentIndex.value = e.detail.current
}

const markMastered = async (question: Question) => {
  await updateQuestionStatus(question._id, { isMastered: true })
  uni.showToast({ title: '已标记为掌握', icon: 'success' })
  nextQuestion()
}

const markCollected = async (question: Question) => {
  await updateQuestionStatus(question._id, { isCollected: true })
  uni.showToast({ title: '已加入待复习', icon: 'success' })
  nextQuestion()
}

const markUnknown = () => {
  uni.showToast({ title: '继续加油!', icon: 'none' })
  nextQuestion()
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
  }
})
</script>

<style scoped>
/* 复用 study.vue 的样式 */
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
  background-color: rgba(103, 194, 58, 0.9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  transition: all 0.3s ease;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.15);
  cursor: pointer;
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
  user-select: none;
}

/* 滑动容器 */
.question-swiper {
  height: calc(100vh - 300rpx);
  margin-bottom: 20rpx;
}

.question-swiper swiper-item {
  padding: 0 20rpx;
  height: 100%;
  overflow-y: auto;
}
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

/* 备注区域 */
.note-section {
  margin-bottom: 30rpx;
  padding: 20rpx;
  background-color: #f8f9fa;
  border-radius: 12rpx;
  border-left: 4rpx solid #67c23a;
}

.note-item {
}

.note-label {
  display: block;
  font-size: 28rpx;
  font-weight: bold;
  color: #67c23a;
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

.assessment { margin-top: 40rpx; padding-top: 30rpx; border-top: 2rpx solid #f0f0f0; }
.assessment-title { display: block; font-size: 28rpx; font-weight: bold; color: #303133; margin-bottom: 20rpx; text-align: center; }
.assessment-buttons { display: flex; gap: 15rpx; flex-wrap: wrap; }
.assess-btn { flex: 1; min-width: 120rpx; border-radius: 8rpx; font-size: 24rpx; }
.btn-success { background-color: #67c23a; color: #ffffff; }
.btn-warning { background-color: #e6a23c; color: #ffffff; }
.btn-danger { background-color: #f56c6c; color: #ffffff; }
.btn-info { background-color: #409EFF; color: #ffffff; }

/* 加载状态 */
.loading-state { text-align: center; padding: 100rpx 0; }
.loading-text { font-size: 28rpx; color: #67c23a; }

/* 空状态 */
.empty-state { text-align: center; padding: 100rpx 0; }
.empty-text { font-size: 28rpx; color: #909399; }

.nav-buttons { display: flex; gap: 20rpx; }
.nav-btn { flex: 1; background-color: #67c23a; color: #ffffff; border-radius: 8rpx; font-size: 28rpx; }
.nav-btn:disabled { background-color: #c0c4cc; }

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
  background-color: #67c23a;
  color: #ffffff;
  border-radius: 12rpx;
  font-size: 28rpx;
  height: 80rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 12rpx rgba(103, 194, 58, 0.3);
}

.bottom-nav-btn:disabled {
  background-color: #c0c4cc;
  color: #ffffff;
  box-shadow: none;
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
  color: #67c23a;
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
  color: #67c23a;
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
</style>
