// 简单的服务器测试脚本
import express from 'express'

const app = express()

app.get('/test', (req, res) => {
  res.json({ message: '服务器运行正常' })
})

const PORT = 3001

app.listen(PORT, () => {
  console.log(`测试服务器运行在端口 ${PORT}`)
  console.log('如果看到这条消息，说明基本语法没有问题')
  process.exit(0)
})