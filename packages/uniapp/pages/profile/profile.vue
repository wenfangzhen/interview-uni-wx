<template>
  <view class="container">
    <!-- 用户信息 -->
    <view class="user-card card" @tap="handleUserCard">
      <view v-if="isLoggedIn" class="user-info">
        <text class="user-name">{{ userName }}</text>
        <text class="user-id">ID: {{ userId }}</text>
        <text class="login-status">已登录</text>
      </view>
      <view v-else class="user-info">
        <text class="user-name">未登录</text>
        <text class="user-tip">点击登录获得更好体验</text>
      </view>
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

    <!-- 账户操作 -->
    <view class="account-section">
      <view v-if="isLoggedIn" class="menu-item card" @tap="handleLogout">
        <text class="menu-icon">🚪</text>
        <text class="menu-name logout-text">退出登录</text>
        <text class="menu-arrow">›</text>
      </view>
      <view v-else class="menu-item card" @tap="goToLogin">
        <text class="menu-icon">🔑</text>
        <text class="menu-name login-text">立即登录</text>
        <text class="menu-arrow">›</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useUserStore } from '../../stores/user'
import { logoutAndRedirect } from '../../utils/auth'

const userStore = useUserStore()
const userName = ref(userStore.userName)
const userId = ref(userStore.userId)
const isLoggedIn = computed(() => userStore.isLoggedIn)

// 更新用户信息
const updateUserInfo = () => {
  userName.value = userStore.userName
  userId.value = userStore.userId
}

// 点击用户卡片
const handleUserCard = () => {
  if (!isLoggedIn.value) {
    goToLogin()
  }
}

// 跳转到登录页
const goToLogin = () => {
  uni.navigateTo({ url: '/pages/login/login' })
}

// 处理登出
const handleLogout = () => {
  uni.showModal({
    title: '确认退出',
    content: '确定要退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        logoutAndRedirect()
      }
    }
  })
}

const goToCollection = () => uni.navigateTo({ url: '/pages/collection/collection' })
const goToMastered = () => uni.navigateTo({ url: '/pages/mastered/mastered' })
const goToNoted = () => uni.navigateTo({ url: '/pages/noted/noted' })
const goToDiary = () => uni.navigateTo({ url: '/pages/diary/diary' })
const goToTodo = () => uni.navigateTo({ url: '/pages/todo/todo' })

onMounted(() => {
  updateUserInfo()
})
</script>

<style scoped>
.container { padding: 20rpx; }

.user-card { 
  text-align: center; 
  padding: 40rpx; 
  margin-bottom: 30rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.user-info {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.user-name { 
  display: block; 
  font-size: 36rpx; 
  font-weight: bold; 
  margin-bottom: 12rpx; 
}

.user-id { 
  display: block; 
  font-size: 24rpx; 
  opacity: 0.8;
}

.user-tip {
  display: block; 
  font-size: 24rpx; 
  opacity: 0.8;
}

.login-status {
  display: block;
  font-size: 20rpx;
  background: rgba(255, 255, 255, 0.2);
  padding: 8rpx 16rpx;
  border-radius: 20rpx;
  margin-top: 12rpx;
}

.menu-section { 
  display: flex; 
  flex-direction: column; 
  gap: 20rpx; 
  margin-bottom: 30rpx;
}

.account-section {
  display: flex; 
  flex-direction: column; 
  gap: 20rpx; 
}

.menu-item { 
  display: flex; 
  align-items: center; 
  padding: 24rpx; 
}

.menu-icon { 
  font-size: 40rpx; 
  margin-right: 20rpx; 
}

.menu-name { 
  flex: 1; 
  font-size: 28rpx; 
  color: #303133; 
}

.logout-text {
  color: #f56c6c;
}

.login-text {
  color: #409eff;
  font-weight: bold;
}

.menu-arrow { 
  font-size: 40rpx; 
  color: #c0c4cc; 
}
</style>
