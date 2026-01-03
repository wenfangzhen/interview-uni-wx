import { handleNetworkError, handleAuthError, handleBusinessError } from './error'

// 根据平台设置不同的BASE_URL
let BASE_URL = ''

// #ifdef H5
BASE_URL = import.meta.env?.VITE_API_BASE_URL || 'http://localhost:3000/api'
// #endif

// #ifdef MP-WEIXIN || MP-ALIPAY || MP-BAIDU || MP-TOUTIAO
BASE_URL = 'http://localhost:3000/api'
// #endif

// #ifdef APP-PLUS
BASE_URL = 'http://localhost:3000/api'
// #endif

interface RequestOptions {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: any
  header?: any
}

export function request<T = any>(options: RequestOptions): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const token = uni.getStorageSync('token')
    const headers: any = {
      'Content-Type': 'application/json',
      ...options.header
    }

    if (token) {
      headers.Authorization = `Bearer ${token}`
    }

    // 处理GET请求的参数
    let url = BASE_URL + options.url
    let requestData = options.data

    if (options.method === 'GET' && options.data) {
      // GET请求将参数拼接到URL中 - 兼容微信小程序
      const queryParams: string[] = []
      Object.keys(options.data).forEach(key => {
        if (options.data[key] !== undefined && options.data[key] !== null) {
          queryParams.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(options.data[key]))}`)
        }
      })
      const queryString = queryParams.join('&')
      if (queryString) {
        url += (url.includes('?') ? '&' : '?') + queryString
      }
      requestData = undefined
    }

    console.log('发起请求:', { url, method: options.method, data: requestData })

    uni.request({
      url,
      method: options.method || 'GET',
      data: requestData,
      header: headers,
      success: (res: any) => {
        console.log('请求响应:', { url, statusCode: res.statusCode, data: res.data })
        if (res.statusCode === 200) {
          // 检查业务状态码
          if (res.data && res.data.code && res.data.code !== 200) {
            handleBusinessError(res.data.message || '操作失败')
            reject(res.data)
          } else {
            // 如果有data字段，返回data，否则返回整个响应
            const result = res.data && res.data.data !== undefined ? res.data.data : res.data
            resolve(result as T)
          }
        } else if (res.statusCode === 401) {
          handleAuthError()
          reject(new Error('登录已过期'))
        } else {
          const message = res.data?.message || `请求失败 (${res.statusCode})`
          handleBusinessError(message)
          reject(res.data)
        }
      },
      fail: (err) => {
        console.error('网络请求失败:', err)
        handleNetworkError(err)
        reject(err)
      }
    })
  })
}

// Export convenience methods
export function get<T = any>(url: string, data?: any): Promise<T> {
  return request<T>({ url, method: 'GET', data })
}

export function post<T = any>(url: string, data?: any): Promise<T> {
  return request<T>({ url, method: 'POST', data })
}

export function put<T = any>(url: string, data?: any): Promise<T> {
  return request<T>({ url, method: 'PUT', data })
}

export function del<T = any>(url: string, data?: any): Promise<T> {
  return request<T>({ url, method: 'DELETE', data })
}
