<template>
  <view class="container">
    <!-- 用户信息 -->
    <view class="user-card card">
      <text class="user-name">{{ userName }}</text>
      <text class="user-id">ID: {{ userId }}</text>
    </view>

    <!-- 功能菜单 -->
    <view class="menu-section">
      <view class="menu-item card" @tap="goToCollection">
        <text class="menu-icon">⭐</text>
        <text class="menu-name">我的收藏</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item card" @tap="goToMastered">
        <text class="menu-icon">✅</text>
        <text class="menu-name">已掌握题目</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item card" @tap="goToNoted">
        <text class="menu-icon">📝</text>
        <text class="menu-name">备注题目</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item card" @tap="goToDiary">
        <text class="menu-icon">📔</text>
        <text class="menu-name">学习日记</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item card" @tap="goToTodo">
        <text class="menu-icon">📋</text>
        <text class="menu-name">待办事项</text>
        <text class="menu-arrow">›</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from '../../src/composables/vue'
import { useUserStore } from '../../src/stores/user'

const userStore = useUserStore()
const userName = ref(userStore.userName)
const userId = ref(userStore.userId)

const goToCollection = () => uni.navigateTo({ url: '/pages/collection/collection' })
const goToMastered = () => uni.navigateTo({ url: '/pages/mastered/mastered' })
const goToNoted = () => uni.navigateTo({ url: '/pages/noted/noted' })
const goToDiary = () => uni.navigateTo({ url: '/pages/diary/diary' })
const goToTodo = () => uni.navigateTo({ url: '/pages/todo/todo' })
</script>

<style scoped>
.container { padding: 20rpx; }
.user-card { text-align: center; padding: 40rpx; margin-bottom: 30rpx; }
.user-name { display: block; font-size: 36rpx; font-weight: bold; color: #303133; margin-bottom: 12rpx; }
.user-id { display: block; font-size: 24rpx; color: #909399; }
.menu-section { display: flex; flex-direction: column; gap: 20rpx; }
.menu-item { display: flex; align-items: center; padding: 24rpx; }
.menu-icon { font-size: 40rpx; margin-right: 20rpx; }
.menu-name { flex: 1; font-size: 28rpx; color: #303133; }
.menu-arrow { font-size: 40rpx; color: #c0c4cc; }
</style>
