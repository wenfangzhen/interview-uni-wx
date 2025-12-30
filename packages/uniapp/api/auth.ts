import { request } from '../utils/request'

export interface LoginData {
  username: string
  password: string
}

export interface RegisterData {
  username: string
  password: string
  email: string
}

export interface UserInfo {
  id: string
  username: string
  email: string
  avatar?: string
  role?: string
  createdAt?: string
}

export interface AuthResponse {
  token: string
  user: UserInfo
}

// 登录
export function login(data: LoginData): Promise<AuthResponse> {
  return request<AuthResponse>({
    url: '/auth/login',
    method: 'POST',
    data
  })
}

// 注册
export function register(data: RegisterData): Promise<AuthResponse> {
  return request<AuthResponse>({
    url: '/auth/register',
    method: 'POST',
    data
  })
}

// 获取当前用户信息
export function getCurrentUser(): Promise<UserInfo> {
  return request<UserInfo>({
    url: '/auth/me',
    method: 'GET'
  })
}

// 刷新token
export function refreshToken(): Promise<{ token: string }> {
  return request<{ token: string }>({
    url: '/auth/refresh',
    method: 'POST'
  })
}

// 登出
export function logout(): Promise<void> {
  return request<void>({
    url: '/auth/logout',
    method: 'POST'
  })
}

// 一键登录（微信小程序）
export function wxLogin(code: string): Promise<AuthResponse> {
  return request<AuthResponse>({
    url: '/auth/wx-login',
    method: 'POST',
    data: { code }
  })
}