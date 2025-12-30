import { useUserStore } from '../stores/user'

// 检查用户是否已登录
export function checkAuth(): boolean {
  const userStore = useUserStore()
  return userStore.isLoggedIn && !!userStore.token
}

// 需要登录的页面检查
export function requireAuth() {
  if (!checkAuth()) {
    uni.showModal({
      title: '提示',
      content: '请先登录',
      showCancel: false,
      success: () => {
        uni.navigateTo({ url: '/pages/login/login' })
      }
    })
    return false
  }
  return true
}

// 自动登录检查
export function autoLogin() {
  const userStore = useUserStore()
  
  // 从本地存储恢复用户状态
  userStore.initUserState()
  
  // 如果没有登录状态，跳转到登录页
  if (!userStore.isLoggedIn) {
    uni.showModal({
      title: '欢迎使用',
      content: '请登录以获得更好的体验',
      confirmText: '去登录',
      cancelText: '游客模式',
      success: (res) => {
        if (res.confirm) {
          uni.navigateTo({ url: '/pages/login/login' })
        } else {
          // 游客模式，使用默认用户信息
          userStore.setUserInfo('游客用户', 'guest_' + Date.now())
        }
      }
    })
  }
}

// 登出并跳转到登录页
export async function logoutAndRedirect() {
  const userStore = useUserStore()
  await userStore.logout()
  
  uni.showToast({ title: '已退出登录', icon: 'success' })
  setTimeout(() => {
    uni.reLaunch({ url: '/pages/login/login' })
  }, 500)
}