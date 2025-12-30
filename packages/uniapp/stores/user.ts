import { 
  login as apiLogin, 
  register as apiRegister, 
  getCurrentUser as apiGetCurrentUser,
  logout as apiLogout,
  wxLogin as apiWxLogin,
  type LoginData,
  type RegisterData,
  type UserInfo,
  type AuthResponse
} from '../api/auth'

// 用户状态管理
const userState = {
  userName: '学习者',
  userId: 'user_001',
  isLoggedIn: false,
  token: '',
  userInfo: null as UserInfo | null
}

export const useUserStore = () => {
  return {
    userName: userState.userName,
    userId: userState.userId,
    isLoggedIn: userState.isLoggedIn,
    token: userState.token,
    userInfo: userState.userInfo,
    
    // 登录
    async login(loginData: LoginData) {
      try {
        const response = await apiLogin(loginData)
        this.setAuthData(response)
        return response
      } catch (error) {
        console.error('登录失败:', error)
        throw error
      }
    },

    // 注册
    async register(registerData: RegisterData) {
      try {
        const response = await apiRegister(registerData)
        this.setAuthData(response)
        return response
      } catch (error) {
        console.error('注册失败:', error)
        throw error
      }
    },

    // 微信一键登录
    async wxLogin() {
      try {
        // 获取微信登录code
        const loginRes = await new Promise<any>((resolve, reject) => {
          uni.login({
            provider: 'weixin',
            success: resolve,
            fail: reject
          })
        })

        if (!loginRes.code) {
          throw new Error('获取微信登录code失败')
        }

        const response = await apiWxLogin(loginRes.code)
        this.setAuthData(response)
        return response
      } catch (error) {
        console.error('微信登录失败:', error)
        throw error
      }
    },

    // 设置认证数据
    setAuthData(authResponse: AuthResponse) {
      userState.token = authResponse.token
      userState.userId = authResponse.user.id
      userState.userName = authResponse.user.username
      userState.userInfo = authResponse.user
      userState.isLoggedIn = true

      // 保存到本地存储
      uni.setStorageSync('token', authResponse.token)
      uni.setStorageSync('userInfo', authResponse.user)
    },

    // 初始化用户状态（从本地存储恢复）
    initUserState() {
      try {
        const token = uni.getStorageSync('token')
        const userInfo = uni.getStorageSync('userInfo')

        if (token && userInfo) {
          userState.token = token
          userState.userId = userInfo.id
          userState.userName = userInfo.username
          userState.userInfo = userInfo
          userState.isLoggedIn = true
        }
      } catch (error) {
        console.error('初始化用户状态失败:', error)
      }
    },

    // 获取当前用户信息
    async getCurrentUser() {
      try {
        const userInfo = await apiGetCurrentUser()
        userState.userId = userInfo.id
        userState.userName = userInfo.username
        userState.userInfo = userInfo
        uni.setStorageSync('userInfo', userInfo)
        return userInfo
      } catch (error) {
        console.error('获取用户信息失败:', error)
        throw error
      }
    },
    
    // 设置用户信息
    setUserInfo(name: string, id: string) {
      userState.userName = name
      userState.userId = id
      userState.isLoggedIn = true
    },
    
    // 登出
    async logout() {
      try {
        await apiLogout()
      } catch (error) {
        console.error('登出API调用失败:', error)
      } finally {
        // 无论API调用是否成功，都清除本地状态
        userState.userName = '学习者'
        userState.userId = 'user_001'
        userState.isLoggedIn = false
        userState.token = ''
        userState.userInfo = null

        // 清除本地存储
        uni.removeStorageSync('token')
        uni.removeStorageSync('userInfo')
      }
    }
  }
}