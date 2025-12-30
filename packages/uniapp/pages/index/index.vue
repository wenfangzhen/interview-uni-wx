                                                <template>
  <view class="container">
    <!-- 欢迎区域 -->
    <view class="welcome-card card">
      <text class="welcome-title">欢迎来到成长平台</text>
      <text class="welcome-subtitle">全栈工程师必备技能学习</text>
    </view>

    <!-- 统计卡片 -->
    <view class="stats-grid">
      <view class="stat-item card clickable" @tap="goToAllQuestions">
        <text class="stat-number">{{ stats.total }}</text>
        <text class="stat-label">题目总数</text>
      </view>
      <view class="stat-item card clickable" @tap="goToMastered">
        <text class="stat-number text-success">{{ stats.mastered }}</text>
        <text class="stat-label">已掌握</text>
      </view>
      <view class="stat-item card clickable" @tap="goToCollection">
        <text class="stat-number text-warning">{{ stats.collected }}</text>
        <text class="stat-label">已收藏</text>
      </view>
      <view class="stat-item card clickable" @tap="goToCategory">
        <text class="stat-number text-primary">{{ stats.categories }}</text>
        <text class="stat-label">题目分类</text>
      </view>
    </view>

    <!-- 学习模式 -->
    <view class="section">
      <view class="section-title">学习模式</view>
      <view class="mode-grid">
        <view class="mode-item card" @tap="goToMixed">
          <text class="mode-icon">🎯</text>
          <text class="mode-name">混合学习</text>
          <text class="mode-desc">随机20题</text>
        </view>
        <view class="mode-item card" @tap="goToCategory">
          <text class="mode-icon">📚</text>
          <text class="mode-name">分类学习</text>
          <text class="mode-desc">按类别学习</text>
        </view>
      </view>
    </view>

    <!-- 快捷入口 -->
    <view class="section">
      <view class="section-title">快捷入口</view>
      <view class="quick-links">
        <view class="quick-item card" @tap="goToCollection">
          <text class="quick-icon">⭐</text>
          <text class="quick-name">我的收藏</text>
        </view>
        <view class="quick-item card" @tap="goToMastered">
          <text class="quick-icon">✅</text>
          <text class="quick-name">已掌握</text>
        </view>
        <view class="quick-item card" @tap="goToNoted">
          <text class="quick-icon">📝</text>
          <text class="quick-name">我的备注</text>
        </view>
        <view class="quick-item card" @tap="goToDiary">
          <text class="quick-icon">📖</text>
          <text class="quick-name">学习日记</text>
        </view>
        <view class="quick-item card" @tap="goToTodo">
          <text class="quick-icon">📋</text>
          <text class="quick-name">待办事项</text>
        </view>
        <view class="quick-item card" @tap="goToAccounting">
          <text class="quick-icon">💰</text>
          <text class="quick-name">记账</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getQuestions, getCollectedQuestions, getMasteredQuestions, getCategories } from '../../api/question'

// 统计数据
const stats = ref({
  total: 0,
  mastered: 0,
  collected: 0,
  categories: 0
})

// 加载统计数据
const loadStats = async () => {
  try {
    // 获取题目总数
    const questionsRes = await getQuestions({ page: 1, pageSize: 1 })
    stats.value.total = (questionsRes as any).pagination?.total || 0

    // 获取已掌握数量
    const masteredRes = await getMasteredQuestions()
    stats.value.mastered = (masteredRes as any[]).length || 0

    // 获取已收藏数量
    const collectedRes = await getCollectedQuestions()
    stats.value.collected = (collectedRes as any[]).length || 0

    // 获取分类数量
    const categoriesRes = await getCategories()
    stats.value.categories = (categoriesRes as any[]).length || 0
  } catch (error) {
    console.error('加载统计数据失败:', error)
  }
}

// 跳转到所有题目页面
const goToAllQuestions = () => {
  uni.navigateTo({ url: '/pages/study/study' })
}

// 跳转到混合学习
const goToMixed = () => {
  uni.navigateTo({ url: '/pages/mixed/mixed' })
}

// 跳转到分类页面
const goToCategory = () => {
  uni.switchTab({ url: '/pages/category/category' })
}

// 跳转到收藏页面
const goToCollection = () => {
  uni.navigateTo({ url: '/pages/collection/collection' })
}

// 跳转到已掌握页面
const goToMastered = () => {
  uni.navigateTo({ url: '/pages/mastered/mastered' })
}

// 跳转到备注页面
const goToNoted = () => {
  uni.navigateTo({ url: '/pages/noted/noted' })
}

// 跳转到学习日记
const goToDiary = () => {
  uni.navigateTo({ url: '/pages/diary/diary' })
}

// 跳转到待办事项
const goToTodo = () => {
  uni.navigateTo({ url: '/pages/todo/todo' })
}

// 跳转到记账页面
const goToAccounting = () => {
  uni.switchTab({ url: '/pages/accounting/accounting' })
}

onMounted(() => {
  loadStats()
})
</script>

<style scoped>
.container {
  padding: 20rpx;
}

/* 欢迎卡片 */
.welcome-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #ffffff;
  padding: 40rpx;
  text-align: center;
  margin-bottom: 20rpx;
}

.welcome-title {
  display: block;
  font-size: 36rpx;
  font-weight: bold;
  margin-bottom: 16rpx;
}

.welcome-subtitle {
  display: block;
  font-size: 28rpx;
  opacity: 0.9;
}

/* 统计网格 */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
  margin-bottom: 30rpx;
}

.stat-item {
  text-align: center;
  padding: 30rpx 20rpx;
}

/* 可点击的统计卡片 */
.clickable {
  transition: all 0.3s ease;
}

.clickable:active {
  transform: scale(0.95);
  opacity: 0.8;
}

.stat-number {
  display: block;
  font-size: 48rpx;
  font-weight: bold;
  margin-bottom: 10rpx;
}

.stat-label {
  display: block;
  font-size: 24rpx;
  color: #909399;
}

/* 章节 */
.section {
  margin-bottom: 30rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 20rpx;
  color: #303133;
}

/* 学习模式网格 */
.mode-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
}

.mode-item {
  text-align: center;
  padding: 40rpx 20rpx;
}

.mode-icon {
  display: block;
  font-size: 64rpx;
  margin-bottom: 16rpx;
}

.mode-name {
  display: block;
  font-size: 28rpx;
  font-weight: bold;
  margin-bottom: 10rpx;
  color: #303133;
}

.mode-desc {
  display: block;
  font-size: 24rpx;
  color: #909399;
}

/* 快捷链接 */
.quick-links {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
}

.quick-item {
  text-align: center;
  padding: 30rpx 20rpx;
}

.quick-icon {
  display: block;
  font-size: 48rpx;
  margin-bottom: 12rpx;
}

.quick-name {
  display: block;
  font-size: 28rpx;
  color: #303133;
}
</style>
