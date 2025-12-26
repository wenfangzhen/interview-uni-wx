<template>
  <view class="container">
    <view class="category-list">
      <view
        v-for="category in categories"
        :key="category.name"
        class="category-item card"
        @tap="selectCategory(category.name)"
      >
        <view class="category-info">
          <text class="category-name">{{ category.name }}</text>
          <text class="category-count">{{ category.count }} 题</text>
        </view>
        <view class="category-actions">
          <button class="action-btn btn-study" size="mini" @tap.stop="goToStudy(category.name)">
            背题
          </button>
          <button class="action-btn btn-test" size="mini" @tap.stop="goToTest(category.name)">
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
import { ref, onMounted } from '../../src/composables/vue'
import { getCategories } from '../../src/api/question'
import type { CategoryType } from '../../src/types'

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

// 选择分类
const selectCategory = (name: string) => {
  uni.showActionSheet({
    itemList: ['背题模式', '测试模式'],
    success: (res) => {
      if (res.tapIndex === 0) {
        goToStudy(name)
      } else if (res.tapIndex === 1) {
        goToTest(name)
      }
    }
  })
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
  padding: 20rpx;
}

.category-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.category-item {
  padding: 24rpx;
}

.category-info {
  margin-bottom: 20rpx;
}

.category-name {
  display: block;
  font-size: 32rpx;
  font-weight: bold;
  color: #303133;
  margin-bottom: 8rpx;
}

.category-count {
  display: block;
  font-size: 24rpx;
  color: #909399;
}

.category-actions {
  display: flex;
  gap: 20rpx;
}

.action-btn {
  flex: 1;
  border-radius: 8rpx;
  font-size: 26rpx;
}

.btn-study {
  background-color: #409EFF;
  color: #ffffff;
}

.btn-test {
  background-color: #67c23a;
  color: #ffffff;
}

.empty-state {
  text-align: center;
  padding: 100rpx 0;
}

.empty-text {
  font-size: 28rpx;
  color: #909399;
}
</style>
