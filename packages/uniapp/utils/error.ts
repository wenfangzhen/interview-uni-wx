// 网络错误处理
export function handleNetworkError(error: any) {
  console.error('网络错误:', error)
  
  // 显示错误提示
  uni.showToast({
    title: '网络连接失败，请检查网络设置',
    icon: 'none',
    duration: 2000
  })
}

// 认证错误处理
export function handleAuthError() {
  console.error('认证失败，需要重新登录')
  
  // 清除本地存储的用户信息
  uni.removeStorageSync('token')
  uni.removeStorageSync('userInfo')
  
  // 显示错误提示
  uni.showToast({
    title: '登录已过期，请重新登录',
    icon: 'none',
    duration: 2000
  })
  
  // 延迟跳转到登录页面
  setTimeout(() => {
    uni.reLaunch({
      url: '/pages/login/login'
    })
  }, 2000)
}

// 业务错误处理
export function handleBusinessError(message: string) {
  console.error('业务错误:', message)
  
  // 显示错误提示
  uni.showToast({
    title: message || '操作失败',
    icon: 'none',
    duration: 2000
  })
}