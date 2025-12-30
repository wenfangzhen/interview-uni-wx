<template>
  <view class="swipeable-detail-container">
    <!-- 左侧箭头按钮 -->
    <view 
      v-if="questionList.length > 1"
      class="nav-arrow nav-arrow-left" 
      :class="{ disabled: currentIndex === 0 }"
      @tap="goToPrevious"
    >
      <text class="arrow-icon">‹</text>
    </view>
    
    <!-- 右侧箭头按钮 -->
    <view 
      v-if="questionList.length > 1"
      class="nav-arrow nav-arrow-right" 
      :class="{ disabled: currentIndex === questionList.length - 1 }"
      @tap="goToNext"
    >
      <text class="arrow-icon">›</text>
    </view>

    <!-- 滑动区域 -->
    <swiper 
      v-if="questionList.length > 1"
      class="swiper-container"
      :current="currentIndex"
      @change="onSwiperChange"
      :indicator-dots="false"
      :autoplay="false"
      :circular="false"
    >
      <swiper-item 
        v-for="(questionItem, index) in questionList" 
        :key="questionItem._id"
        class="swiper-item"
      >
        <scroll-view class="scroll-content" scroll-y>
          <view class="container">
            <QuestionDetailCard 
              :question="questionItem"
              @toggle-collect="toggleCollect"
              @toggle-master="toggleMaster"
              @add-note="addNote"
            />
          </view>
        </scroll-view>
      </swiper-item>
    </swiper>

    <!-- 单个题目时的普通显示 -->
    <scroll-view v-else class="scroll-content single-question" scroll-y>
      <view class="container">
        <QuestionDetailCard 
          v-if="question"
          :question="question"
          @toggle-collect="toggleCollect"
          @toggle-master="toggleMaster"
          @add-note="addNote"
        />
      </view>
    </scroll-view>

    <!-- 题目计数器 -->
    <view v-if="questionList.length > 1" class="question-counter">
      <text class="counter-text">{{ currentIndex + 1 }} / {{ questionList.length }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app'
import { ref, computed, watch } from 'vue'
import { getQuestionById, updateQuestionStatus, getMasteredQuestions, getNotedQuestions, getCollectedQuestions } from '../../api/question'
import QuestionDetailCard from './QuestionDetailCard.vue'
import type { Question } from '../../types'

const question = ref<Question | null>(null)
const questionList = ref<Question[]>([])
const currentIndex = ref(0)
const sourceType = ref<string>('')

// 当前显示的题目
const currentQuestion = computed(() => {
  if (questionList.value.length > 0) {
    return questionList.value[currentIndex.value]
  }
  return question.value
})

// 监听索引变化，更新当前题目
watch(currentIndex, (newIndex) => {
  if (questionList.value.length > 0) {
    question.value = questionList.value[newIndex]
  }
})

const loadQuestion = async (id: string) => {
  try {
    const res = await getQuestionById(id)
    question.value = res
  } catch (error) {
    console.error('加载题目失败:', error)
  }
}

const loadQuestionList = async (type: string) => {
  try {
    let questions: Question[] = []
    switch (type) {
      case 'mastered':
        questions = await getMasteredQuestions()
        break
      case 'noted':
        questions = await getNotedQuestions()
        break
      case 'collected':
        questions = await getCollectedQuestions()
        break
    }
    questionList.value = questions
  } catch (error) {
    console.error('加载题目列表失败:', error)
  }
}

const onSwiperChange = (e: any) => {
  currentIndex.value = e.detail.current
}

const goToPrevious = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  }
}

const goToNext = () => {
  if (currentIndex.value < questionList.value.length - 1) {
    currentIndex.value++
  }
}

const toggleCollect = async () => {
  const targetQuestion = currentQuestion.value
  if (!targetQuestion) return
  
  const newStatus = !targetQuestion.isCollected
  await updateQuestionStatus(targetQuestion._id, { isCollected: newStatus })
  targetQuestion.isCollected = newStatus
  
  // 如果在收藏页面且取消收藏，从列表中移除
  if (sourceType.value === 'collected' && !newStatus) {
    questionList.value.splice(currentIndex.value, 1)
    if (currentIndex.value >= questionList.value.length && questionList.value.length > 0) {
      currentIndex.value = questionList.value.length - 1
    }
  }
  
  uni.showToast({ title: newStatus ? '收藏成功' : '取消收藏', icon: 'success' })
}

const toggleMaster = async () => {
  const targetQuestion = currentQuestion.value
  if (!targetQuestion) return
  
  const newStatus = !targetQuestion.isMastered
  await updateQuestionStatus(targetQuestion._id, { isMastered: newStatus })
  targetQuestion.isMastered = newStatus
  
  // 如果在已掌握页面且取消掌握，从列表中移除
  if (sourceType.value === 'mastered' && !newStatus) {
    questionList.value.splice(currentIndex.value, 1)
    if (currentIndex.value >= questionList.value.length && questionList.value.length > 0) {
      currentIndex.value = questionList.value.length - 1
    }
  }
  
  uni.showToast({ title: newStatus ? '标记为已掌握' : '取消掌握', icon: 'success' })
}

const addNote = () => {
  const targetQuestion = currentQuestion.value
  if (!targetQuestion) return
  
  uni.showModal({
    title: '添加备注',
    editable: true,
    placeholderText: '请输入备注内容',
    content: targetQuestion.note || '',
    success: async (res) => {
      if (res.confirm && targetQuestion) {
        await updateQuestionStatus(targetQuestion._id, { note: res.content })
        targetQuestion.note = res.content
        uni.showToast({ title: '备注成功', icon: 'success' })
      }
    }
  })
}

onLoad(async (options: any) => {
  if (options.id) {
    sourceType.value = options.source || ''
    
    if (options.source && ['mastered', 'noted', 'collected'].includes(options.source)) {
      // 加载对应类型的题目列表
      await loadQuestionList(options.source)
      
      // 找到当前题目在列表中的位置
      const index = questionList.value.findIndex(q => q._id === options.id)
      if (index !== -1) {
        currentIndex.value = index
        question.value = questionList.value[index]
      } else {
        // 如果在列表中找不到，单独加载
        await loadQuestion(options.id)
      }
    } else {
      // 单独加载题目
      await loadQuestion(options.id)
    }
  }
})
</script>

<style scoped>
.swipeable-detail-container {
  position: relative;
  height: 100vh;
  overflow: hidden;
}

.nav-arrow {
  position: fixed;
  top: 50%;
  transform: translateY(-50%);
  width: 80rpx;
  height: 80rpx;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  transition: all 0.3s ease;
}

.nav-arrow-left {
  left: 20rpx;
}

.nav-arrow-right {
  right: 20rpx;
}

.nav-arrow.disabled {
  opacity: 0.3;
  pointer-events: none;
}

.arrow-icon {
  color: white;
  font-size: 48rpx;
  font-weight: bold;
  line-height: 1;
}

.swiper-container {
  height: 100%;
  width: 100%;
}

.swiper-item {
  height: 100%;
}

.scroll-content {
  height: 100%;
  width: 100%;
}

.single-question {
  height: 100vh;
}

.container { 
  padding: 20rpx; 
  min-height: 100%;
  box-sizing: border-box;
}

.question-counter {
  position: fixed;
  bottom: 100rpx;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 12rpx 24rpx;
  border-radius: 20rpx;
  z-index: 100;
}

.counter-text {
  font-size: 24rpx;
}
</style>
