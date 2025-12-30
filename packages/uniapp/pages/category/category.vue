<template>
  <view class="container">
    <view class="category-list">
      <view
        v-for="category in categories"
        :key="category.name"
        class="category-item"
      >
        <view class="category-info">
          <text class="category-name">{{ category.name }}</text>
          <text class="category-count">{{ category.count }}题</text>
        </view>
        <view class="category-actions">
          <button class="action-btn btn-study" @tap="goToStudy(category.name)">
            背题
          </button>
          <button class="action-btn btn-test" @tap="goToTest(category.name)">
            测试
          </button>
        </view>
      </view>
    </view>

    <!-- 空状态 -->
    <view v-if="categories.length === 0" class="empty-state">
      <text class="empty-text">暂无题目分类</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getCategories } from '../../api/question'
import type { CategoryType } from '../../types'

// 分类列表
const categories = ref<{ name: string; count: number }[]>([])

// 加载分类列表
const loadCategories = async () => {
  try {
    const res = await getCategories()
    categories.value = res
  } catch (error) {
    console.error('加载分类失败:', error)
  }
}

// 进入背题模式
const goToStudy = (category: string) => {
  uni.navigateTo({
    url: `/pages/study/study?category=${encodeURIComponent(category)}`
  })
}

// 进入测试模式
const goToTest = (category: string) => {
  uni.navigateTo({
    url: `/pages/test/test?category=${encodeURIComponent(category)}`
  })
}

onMounted(() => {
  loadCategories()
})
</script>

<style scoped>
.container {
  padding: 24rpx 16rpx;
  background-color: #f8f9fa;
  min-height: 100vh;
}

.category-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16rpx;
  padding-bottom: 160rpx;
}

.category-item {
  padding: 20rpx 16rpx;
  background: #ffffff;
  border-radius: 12rpx;
  border: 1rpx solid #e9ecef;
  transition: all 0.2s ease;
  min-height: 140rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.category-item:hover {
  border-color: #007bff;
  box-shadow: 0 2rpx 8rpx rgba(0, 123, 255, 0.15);
}

.category-info {
  text-align: center;
  margin-bottom: 16rpx;
}

.category-name {
  display: block;
  font-size: 28rpx;
  font-weight: 500;
  color: #212529;
  margin-bottom: 6rpx;
  line-height: 1.3;
  word-break: break-all;
}

.category-count {
  font-size: 22rpx;
  color: #6c757d;
  font-weight: 400;
}

.category-actions {
  display: flex;
  gap: 12rpx;
}

.action-btn {
  flex: 1;
  height: 60rpx;
  line-height: 60rpx;
  font-size: 24rpx;
  font-weight: 500;
  border: none;
  border-radius: 8rpx;
  color: #ffffff;
  text-align: center;
  transition: all 0.2s ease;
}

.btn-study {
  background-color: #007bff;
}

.btn-study:active {
  background-color: #0056b3;
  transform: scale(0.98);
}

.btn-test {
  background-color: #28a745;
}

.btn-test:active {
  background-color: #1e7e34;
  transform: scale(0.98);
}

.empty-state {
  text-align: center;
  padding: 80rpx 40rpx;
  color: #6c757d;
}

.empty-text {
  font-size: 28rpx;
}

/* 响应式设计 */
@media (max-width: 750rpx) {
  .container {
    padding: 20rpx 12rpx;
  }
  
  .category-list {
    gap: 12rpx;
  }
  
  .category-item {
    padding: 16rpx 12rpx;
    min-height: 130rpx;
  }
  
  .category-name {
    font-size: 26rpx;
  }
  
  .category-count {
    font-size: 20rpx;
  }
  
  .action-btn {
    height: 56rpx;
    line-height: 56rpx;
    font-size: 22rpx;
  }
}

@media (max-width: 600rpx) {
  .category-list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 400rpx) {
  .category-list {
    grid-template-columns: 1fr;
  }
  
  .category-item {
    min-height: 120rpx;
  }
}
</style>
