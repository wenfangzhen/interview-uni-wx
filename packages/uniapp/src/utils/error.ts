/**
 * 错误处理工具
 */

// 错误类型
export enum ErrorType {
  NETWORK = 'NETWORK',
  AUTH = 'AUTH',
  VALIDATION = 'VALIDATION',
  BUSINESS = 'BUSINESS',
  UNKNOWN = 'UNKNOWN'
}

// 自定义错误类
export class AppError extends Error {
  type: ErrorType
  code?: number

  constructor(message: string, type: ErrorType = ErrorType.UNKNOWN, code?: number) {
    super(message)
    this.type = type
    this.code = code
    this.name = 'AppError'
  }
}

// 错误处理器
export const handleError = (error: any) => {
  console.error('Error:', error)

  let message = '发生未知错误'
  let type = ErrorType.UNKNOWN

  if (error instanceof AppError) {
    message = error.message
    type = error.type
  } else if (error?.message) {
    message = error.message
  }

  // 根据错误类型显示不同的提示
  switch (type) {
    case ErrorType.NETWORK:
      message = '网络连接失败，请检查网络设置'
      break
    case ErrorType.AUTH:
      message = '登录已过期，请重新登录'
      break
    case ErrorType.VALIDATION:
      // 使用原始错误消息
      break
    case ErrorType.BUSINESS:
      // 使用原始错误消息
      break
    default:
      message = '操作失败，请稍后重试'
  }

  // 显示错误提示
  uni.showToast({
    title: message,
    icon: 'none',
    duration: 3000
  })

  return { message, type }
}

// 网络错误处理
export const handleNetworkError = (error: any) => {
  return handleError(new AppError('网络请求失败', ErrorType.NETWORK))
}

// 认证错误处理
export const handleAuthError = () => {
  handleError(new AppError('登录已过期', ErrorType.AUTH))
  
  // 清除本地存储
  uni.removeStorageSync('token')
  uni.removeStorageSync('userInfo')
  
  // 跳转到登录页
  uni.reLaunch({ url: '/pages/login/login' })
}

// 业务错误处理
export const handleBusinessError = (message: string, code?: number) => {
  return handleError(new AppError(message, ErrorType.BUSINESS, code))
}

// 表单验证错误处理
export const handleValidationError = (message: string) => {
  return handleError(new AppError(message, ErrorType.VALIDATION))
}