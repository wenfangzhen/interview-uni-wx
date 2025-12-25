import { defineStore } from 'pinia'
import { ref } from '../composables/vue'
import { post } from '../utils/request'
import type { ApiResponse } from '../types'

interface LoginResponse {
  token: string
  user: {
    id: string
    username: string
    email: string
    nickname: string
  }
}

export const useUserStore = defineStore('user', () => {
  const token = ref(uni.getStorageSync('token') || '')
  const userInfo = ref<any>(uni.getStorageSync('userInfo') || null)

  const login = async (data: { username: string; password: string }) => {
    try {
      const response = await post<ApiResponse<LoginResponse>>('/auth/login', data)
      
      if (response && response.code === 200) {
        token.value = response.data.token
        userInfo.value = response.data.user
        uni.setStorageSync('token', token.value)
        uni.setStorageSync('userInfo', userInfo.value)
      } else {
        throw new Error((response as any)?.message || '登录失败')
      }
    } catch (error: any) {
      throw new Error(error.message || '登录失败')
    }
  }

  const register = async (data: {
    username: string
    email: string
    password: string
  }) => {
    try {
      const response = await post<ApiResponse<any>>('/auth/register', {
        ...data,
        nickname: data.username
      })
      
      if (response && response.code === 200) {
        return response
      } else {
        throw new Error((response as any)?.message || '注册失败')
      }
    } catch (error: any) {
      throw new Error(error.message || '注册失败')
    }
  }

  const logout = () => {
    token.value = ''
    userInfo.value = null
    uni.removeStorageSync('token')
    uni.removeStorageSync('userInfo')
    uni.reLaunch({ url: '/pages/login/login' })
  }

  return {
    token,
    userInfo,
    login,
    register,
    logout
  }
})
