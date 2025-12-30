<template>
  <view class="login-page">
    <view class="login-container">
      <view class="login-header">
        <text class="title">成长平台</text>
        <text class="subtitle">开始你的学习之旅</text>
      </view>

      <view class="tabs">
        <view
          class="tab-item"
          :class="{ active: activeTab === 'login' }"
          @click="activeTab = 'login'"
        >
          登录
        </view>
        <view
          class="tab-item"
          :class="{ active: activeTab === 'register' }"
          @click="activeTab = 'register'"
        >
          注册
        </view>
      </view>

      <view v-if="activeTab === 'login'" class="form-container">
        <view class="form-item">
          <input
            v-model="loginForm.username"
            class="input"
            placeholder="用户名或邮箱"
            placeholder-class="placeholder"
          />
        </view>
        <view class="form-item">
          <input
            v-model="loginForm.password"
            class="input"
            type="password"
            placeholder="密码"
            placeholder-class="placeholder"
          />
        </view>

        <button class="btn-primary" :loading="loading" @click="handleLogin">
          登录
        </button>

        <view class="quick-login">
          <view class="divider">
            <text>一键登录</text>
          </view>
          <view class="quick-buttons">
            <!-- #ifdef MP-WEIXIN -->
            <button class="btn-quick wx-login" @click="handleWxLogin">
              <text class="quick-icon">🟢</text>
              <text>微信登录</text>
            </button>
            <!-- #endif -->
          </view>
          <view class="test-accounts">
            <view class="divider">
              <text>测试账号</text>
            </view>
            <view class="quick-buttons">
              <button class="btn-quick admin-btn" @click="quickLogin('admin')">
                管理员登录
              </button>
              <button class="btn-quick test-btn" @click="quickLogin('testuser')">
                测试用户
              </button>
            </view>
          </view>
        </view>
      </view>

      <view v-else class="form-container">
        <view class="form-item">
          <input
            v-model="registerForm.username"
            class="input"
            placeholder="用户名（3-20个字符）"
            placeholder-class="placeholder"
          />
        </view>
        <view class="form-item">
          <input
            v-model="registerForm.email"
            class="input"
            placeholder="邮箱"
            placeholder-class="placeholder"
          />
        </view>
        <view class="form-item">
          <input
            v-model="registerForm.password"
            class="input"
            type="password"
            placeholder="密码（至少6个字符）"
            placeholder-class="placeholder"
          />
        </view>
        <view class="form-item">
          <input
            v-model="registerForm.confirmPassword"
            class="input"
            type="password"
            placeholder="确认密码"
            placeholder-class="placeholder"
          />
        </view>

        <button class="btn-primary" :loading="loading" @click="handleRegister">
          注册
        </button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '../../stores/user'

const userStore = useUserStore()

const activeTab = ref('login')
const loading = ref(false)

const loginForm = ref({
  username: '',
  password: ''
})

const registerForm = ref({
  username: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const handleLogin = async () => {
  if (!loginForm.value.username) {
    uni.showToast({ title: '请输入用户名', icon: 'none' })
    return
  }
  if (!loginForm.value.password) {
    uni.showToast({ title: '请输入密码', icon: 'none' })
    return
  }

  loading.value = true
  try {
    await userStore.login(loginForm.value)
    uni.showToast({ title: '登录成功', icon: 'success' })
    setTimeout(() => {
      uni.reLaunch({ url: '/pages/index/index' })
    }, 500)
  } catch (error: any) {
    uni.showToast({
      title: error.message || '登录失败',
      icon: 'none'
    })
  } finally {
    loading.value = false
  }
}

const handleRegister = async () => {
  if (!registerForm.value.username) {
    uni.showToast({ title: '请输入用户名', icon: 'none' })
    return
  }
  if (registerForm.value.username.length < 3) {
    uni.showToast({ title: '用户名至少3个字符', icon: 'none' })
    return
  }
  if (!registerForm.value.email) {
    uni.showToast({ title: '请输入邮箱', icon: 'none' })
    return
  }
  if (!registerForm.value.password) {
    uni.showToast({ title: '请输入密码', icon: 'none' })
    return
  }
  if (registerForm.value.password.length < 6) {
    uni.showToast({ title: '密码至少6个字符', icon: 'none' })
    return
  }
  if (registerForm.value.password !== registerForm.value.confirmPassword) {
    uni.showToast({ title: '两次密码不一致', icon: 'none' })
    return
  }

  loading.value = true
  try {
    await userStore.register(registerForm.value)
    uni.showToast({ title: '注册成功，请登录', icon: 'success' })
    activeTab.value = 'login'
    loginForm.value.username = registerForm.value.username
    registerForm.value = {
      username: '',
      email: '',
      password: '',
      confirmPassword: ''
    }
  } catch (error: any) {
    uni.showToast({
      title: error.message || '注册失败',
      icon: 'none'
    })
  } finally {
    loading.value = false
  }
}

const quickLogin = (username: string) => {
  loginForm.value.username = username
  loginForm.value.password = '123456'
  handleLogin()
}

// 微信一键登录
const handleWxLogin = async () => {
  loading.value = true
  try {
    await userStore.wxLogin()
    uni.showToast({ title: '微信登录成功', icon: 'success' })
    setTimeout(() => {
      uni.reLaunch({ url: '/pages/index/index' })
    }, 500)
  } catch (error: any) {
    uni.showToast({
      title: error.message || '微信登录失败',
      icon: 'none'
    })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40rpx;
}

.login-container {
  width: 100%;
  max-width: 600rpx;
  background: white;
  border-radius: 32rpx;
  padding: 60rpx 40rpx;
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.3);
}

.login-header {
  text-align: center;
  margin-bottom: 60rpx;
}

.title {
  display: block;
  font-size: 48rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 16rpx;
}

.subtitle {
  display: block;
  font-size: 28rpx;
  color: #666;
}

.tabs {
  display: flex;
  margin-bottom: 48rpx;
  border-bottom: 2rpx solid #f0f0f0;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 24rpx 0;
  font-size: 32rpx;
  color: #666;
  position: relative;
}

.tab-item.active {
  color: #667eea;
  font-weight: bold;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60rpx;
  height: 4rpx;
  background: #667eea;
  border-radius: 2rpx;
}

.form-container {
  margin-top: 32rpx;
}

.form-item {
  margin-bottom: 24rpx;
}

.input {
  width: 100%;
  height: 72rpx;
  padding: 0 24rpx;
  font-size: 28rpx;
  background: #f5f5f5;
  border-radius: 12rpx;
  border: 2rpx solid #f5f5f5;
  transition: all 0.3s;
}

.input:focus {
  background: white;
  border-color: #667eea;
}

.placeholder {
  color: #999;
}

.btn-primary {
  width: 100%;
  height: 72rpx;
  line-height: 72rpx;
  background: #667eea;
  color: white;
  font-size: 30rpx;
  font-weight: bold;
  border-radius: 12rpx;
  border: none;
  margin-top: 16rpx;
}

.btn-primary::after {
  border: none;
}

.quick-login {
  margin-top: 48rpx;
}

.divider {
  text-align: center;
  position: relative;
  margin-bottom: 32rpx;
}

.divider text {
  position: relative;
  padding: 0 20rpx;
  font-size: 24rpx;
  color: #999;
  background: white;
  z-index: 1;
}

.divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1rpx;
  background: #e0e0e0;
}

.quick-buttons {
  display: flex;
  gap: 16rpx;
}

.btn-quick {
  flex: 1;
  height: 72rpx;
  line-height: 72rpx;
  background: white;
  color: #667eea;
  font-size: 28rpx;
  border: 2rpx solid #667eea;
  border-radius: 12rpx;
}

.btn-quick::after {
  border: none;
}

.wx-login {
  background: #07c160;
  color: white;
  border-color: #07c160;
}

.quick-icon {
  margin-right: 8rpx;
}

.test-accounts {
  margin-top: 32rpx;
}

.admin-btn {
  background: #e74c3c;
  color: white;
  border-color: #e74c3c;
}

.test-btn {
  background: #3498db;
  color: white;
  border-color: #3498db;
}
</style>
