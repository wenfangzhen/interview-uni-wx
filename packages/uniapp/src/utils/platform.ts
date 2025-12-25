/**
 * 平台兼容性工具
 */

// 获取当前平台
export const getPlatform = () => {
  // #ifdef H5
  return 'h5'
  // #endif
  
  // #ifdef MP-WEIXIN
  return 'mp-weixin'
  // #endif
  
  // #ifdef MP-ALIPAY
  return 'mp-alipay'
  // #endif
  
  // #ifdef MP-BAIDU
  return 'mp-baidu'
  // #endif
  
  // #ifdef MP-TOUTIAO
  return 'mp-toutiao'
  // #endif
  
  // #ifdef APP-PLUS
  return 'app-plus'
  // #endif
  
  return 'unknown'
}

// 是否为H5平台
export const isH5 = () => {
  // #ifdef H5
  return true
  // #endif
  return false
}

// 是否为小程序平台
export const isMiniProgram = () => {
  // #ifdef MP-WEIXIN || MP-ALIPAY || MP-BAIDU || MP-TOUTIAO
  return true
  // #endif
  return false
}

// 是否为App平台
export const isApp = () => {
  // #ifdef APP-PLUS
  return true
  // #endif
  return false
}

// 获取系统信息
export const getSystemInfo = () => {
  return new Promise((resolve, reject) => {
    uni.getSystemInfo({
      success: resolve,
      fail: reject
    })
  })
}

// 设置导航栏标题
export const setNavigationBarTitle = (title: string) => {
  uni.setNavigationBarTitle({
    title
  })
}

// 显示加载提示
export const showLoading = (title: string = '加载中...') => {
  uni.showLoading({
    title,
    mask: true
  })
}

// 隐藏加载提示
export const hideLoading = () => {
  uni.hideLoading()
}

// 显示消息提示
export const showToast = (title: string, icon: 'success' | 'error' | 'none' = 'none') => {
  uni.showToast({
    title,
    icon,
    duration: 2000
  })
}

// 显示确认对话框
export const showModal = (title: string, content: string) => {
  return new Promise((resolve, reject) => {
    uni.showModal({
      title,
      content,
      success: (res) => {
        if (res.confirm) {
          resolve(true)
        } else {
          resolve(false)
        }
      },
      fail: reject
    })
  })
}

// 页面跳转
export const navigateTo = (url: string) => {
  uni.navigateTo({ url })
}

export const redirectTo = (url: string) => {
  uni.redirectTo({ url })
}

export const reLaunch = (url: string) => {
  uni.reLaunch({ url })
}

export const switchTab = (url: string) => {
  uni.switchTab({ url })
}

export const navigateBack = (delta: number = 1) => {
  uni.navigateBack({ delta })
}