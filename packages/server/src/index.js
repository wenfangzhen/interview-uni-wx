import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import dotenv from 'dotenv'
import { connectDatabase } from './config/database.js'
import questionRoutes from './routes/questionRoutes.js'
import diaryRoutes from './routes/diaryRoutes.js'
import todoRoutes from './routes/todoRoutes.js'
import authRoutes from './routes/authRoutes.js'
import wrongQuestionRoutes from './routes/wrongQuestionRoutes.js'
import reviewRoutes from './routes/reviewRoutes.js'
import accountingRoutes from './routes/accountingRoutes.js'
import adminAccountingRoutes from './routes/adminAccountingRoutes.js'

// 加载环境变量
dotenv.config()

// 创建 Express 应用
const app = express()

// 中间件
app.use(cors()) // 跨域支持
app.use(bodyParser.json()) // 解析 JSON 请求体
app.use(bodyParser.urlencoded({ extended: true })) // 解析 URL 编码请求体

// API 路由
app.use('/api/auth', authRoutes)
app.use('/api', questionRoutes)
app.use('/api', diaryRoutes)
app.use('/api', todoRoutes)
app.use('/api', wrongQuestionRoutes)
app.use('/api', reviewRoutes)
app.use('/api', accountingRoutes)
app.use('/api', adminAccountingRoutes)

// 健康检查路由
app.get('/health', (req, res) => {
  res.json({
    code: 200,
    message: '服务运行正常',
    data: {
      status: 'healthy',
      timestamp: new Date().toISOString()
    }
  })
})

// 测试路由 - 检查管理员路由是否正常
app.get('/api/test', (req, res) => {
  res.json({
    code: 200,
    message: 'API 路由正常',
    data: {
      availableRoutes: [
        '/api/admin/users',
        '/api/admin/accounting/records',
        '/api/admin/accounting/stats/monthly'
      ]
    }
  })
})

// 404 处理
app.use((req, res) => {
  res.status(404).json({
    code: 404,
    message: '接口不存在',
    data: null
  })
})

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error('服务器错误:', err)
  res.status(500).json({
    code: 500,
    message: err.message || '服务器内部错误',
    data: null
  })
})

// 启动服务器
const PORT = process.env.PORT || 3000

const startServer = async () => {
  try {
    // 连接数据库
    await connectDatabase()

    // 启动服务器
    app.listen(PORT, () => {
      console.log(`====================================`)
      console.log(`🚀 服务器已启动`)
      console.log(`📡 端口: ${PORT}`)
      console.log(`🌍 环境: ${process.env.NODE_ENV || 'development'}`)
      console.log(`📝 API 地址: http://localhost:${PORT}/api`)
      console.log(`====================================`)
    })
  } catch (error) {
    console.error('启动服务器失败:', error)
    process.exit(1)
  }
}

startServer()
