import mongoose from 'mongoose'
import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import Question from '../src/models/Question.js'
import User from '../src/models/User.js'
import ReviewSchedule from '../src/models/ReviewSchedule.js'
import WrongQuestion from '../src/models/WrongQuestion.js'

dotenv.config()

// 获取当前文件的目录路径
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

/**
 * 从JSON文件读取题目数据
 */
const loadQuestionsFromFile = () => {
  try {
    // 构建JSON文件的路径（相对于项目根目录）
    const jsonFilePath = path.resolve(__dirname, '../../../interview-platform.questions.json')
    
    console.log('正在读取题目文件:', jsonFilePath)
    
    // 检查文件是否存在
    if (!fs.existsSync(jsonFilePath)) {
      throw new Error(`题目文件不存在: ${jsonFilePath}`)
    }
    
    // 读取并解析JSON文件
    const jsonData = fs.readFileSync(jsonFilePath, 'utf8')
    const questions = JSON.parse(jsonData)
    
    console.log(`✓ 成功读取 ${questions.length} 道题目`)
    
    // 数据转换：将MongoDB导出格式转换为数据库模型格式
    const transformedQuestions = questions.map(q => {
      // 处理MongoDB导出的特殊格式
      const question = {
        title: q.title,
        category: q.category,
        keyPoints: q.keyPoints,
        detailAnswer: q.detailAnswer,
        principle: q.principle,
        practicalUse: q.practicalUse,
        codeExample: q.codeExample || '',
        difficulty: q.difficulty || 3
      }
      
      // 如果有note字段，也包含进来
      if (q.note) {
        question.note = q.note
      }
      
      return question
    })
    
    return transformedQuestions
  } catch (error) {
    console.error('读取题目文件失败:', error.message)
    throw error
  }
}

// 创建测试用户
const createTestUsers = async () => {
  const testUsers = [
    {
      username: 'admin',
      email: 'admin@example.com',
      password: '123456',
      nickname: '管理员',
      role: 'admin',
      bio: '这是管理员账号',
      stats: {
        totalDays: 30,
        streakDays: 7,
        lastStudyDate: new Date(),
        totalQuestions: 150,
        masteredQuestions: 80
      }
    },
    {
      username: 'testuser',
      email: 'test@example.com',
      password: '123456',
      nickname: '测试用户',
      role: 'user',
      bio: '这是测试账号，可以一键登录',
      stats: {
        totalDays: 15,
        streakDays: 3,
        lastStudyDate: new Date(),
        totalQuestions: 50,
        masteredQuestions: 20
      }
    }
  ]

  const users = []
  for (const userData of testUsers) {
    const user = await User.create(userData)
    users.push(user)
    console.log(`✓ 创建用户: ${user.username}`)
  }

  return users
}

// 主函数
const seedDatabase = async () => {
  try {
    console.log('正在连接数据库...')
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('数据库连接成功！')

    console.log('\n正在清空现有数据...')
    await Question.deleteMany({})
    await User.deleteMany({})
    await ReviewSchedule.deleteMany({})
    await WrongQuestion.deleteMany({})
    console.log('清空完成！')

    console.log('\n正在从JSON文件读取题目数据...')
    const questions = loadQuestionsFromFile()

    console.log('\n正在导入题目到数据库...')
    const insertedQuestions = await Question.insertMany(questions)
    console.log(`✓ 导入了 ${insertedQuestions.length} 道题目`)

    console.log('\n正在创建测试用户...')
    const users = await createTestUsers()
    console.log('用户创建成功！')

    console.log('\n====================================')
    console.log('✅ 所有数据导入完成！')
    console.log(`📊 共导入 ${questions.length} 道题目`)
    console.log(`👥 创建 ${users.length} 个测试用户`)
    console.log('\n🔑 测试账号：')
    console.log('   用户名: admin / testuser')
    console.log('   密码: 123456')
    console.log('====================================\n')

    process.exit(0)
  } catch (error) {
    console.error('导入失败:', error)
    process.exit(1)
  }
}

// 执行导入
seedDatabase()