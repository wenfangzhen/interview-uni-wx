// 测试登录功能
const fetch = require('node-fetch')

async function testLogin() {
  try {
    console.log('测试登录API...')
    
    // 测试登录
    const loginResponse = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        username: 'testuser',
        password: 'password123'
      })
    })

    const loginData = await loginResponse.json()
    console.log('登录响应:', loginData)

    if (loginResponse.ok && loginData.token) {
      console.log('✅ 登录成功，token:', loginData.token)
      
      // 测试使用token访问记账接口
      console.log('\n测试记账接口...')
      const recordsResponse = await fetch('http://localhost:3000/api/accounting/records?limit=10', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${loginData.token}`,
          'Content-Type': 'application/json'
        }
      })

      const recordsData = await recordsResponse.json()
      console.log('记账接口响应:', recordsData)

      if (recordsResponse.ok) {
        console.log('✅ 记账接口访问成功')
      } else {
        console.log('❌ 记账接口访问失败:', recordsResponse.status, recordsData)
      }
    } else {
      console.log('❌ 登录失败:', loginResponse.status, loginData)
    }

  } catch (error) {
    console.error('测试失败:', error)
  }
}

testLogin()