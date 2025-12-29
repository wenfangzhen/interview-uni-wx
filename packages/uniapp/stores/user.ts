// 简单的用户状态管理
const userState = {
  userName: '学习者',
  userId: 'user_001',
  isLoggedIn: false
}

export const useUserStore = () => {
  return {
    userName: userState.userName,
    userId: userState.userId,
    isLoggedIn: userState.isLoggedIn,
    
    setUserInfo(name: string, id: string) {
      userState.userName = name
      userState.userId = id
      userState.isLoggedIn = true
    },
    
    logout() {
      userState.userName = '学习者'
      userState.userId = 'user_001'
      userState.isLoggedIn = false
    }
  }
}