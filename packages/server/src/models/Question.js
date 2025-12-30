import mongoose from 'mongoose'

/**
 * 题目模型
 */
const questionSchema = new mongoose.Schema({
  // 题目标题
  title: {
    type: String,
    required: [true, '题目标题不能为空'],
    trim: true
  },
  // 题目分类
  category: {
    type: String,
    required: [true, '题目分类不能为空'],
    enum: [
      'html', 'css', 'js', 'es6', 'ts',
      'vue2', 'vue3', '微信小程序', 'uniapp', 'node',
      'node框架', '数据库', 'webpack', 'vite', 'tips',
      '常见bug', 'react', '项目难点', '常用工具函数', '常用正则',
      '常用代码片段', '设计模式', '项目架构', '项目优化', '计算机基础',
      '算法', '数据结构', '浏览器', '前端工程化', '前端场景',
      '前端系统架构设计', 'electron', 'flutter', 'nuxt', 'next',
      'CI/CD', 'git', '项目部署', 'AI', '前端安全',
      '项目管理', '初级全栈开发工程师', '中级全栈开发工程师', '高级全栈开发工程师'
    ]
  },
  // 答案要点
  keyPoints: {
    type: String,
    required: [true, '答案要点不能为空']
  },
  // 详细答案
  detailAnswer: {
    type: String,
    required: [true, '详细答案不能为空']
  },
  // 底层原理
  principle: {
    type: String,
    required: [true, '底层原理不能为空']
  },
  // 实际项目运用情景
  practicalUse: {
    type: String,
    required: [true, '实际项目运用不能为空']
  },
  // 代码示例（支持 Markdown）
  codeExample: {
    type: String,
    default: ''
  },
  // 难度等级（1-5）
  difficulty: {
    type: Number,
    default: 3,
    min: 1,
    max: 5
  },
  // 备注信息
  note: {
    type: String,
    default: '',
    trim: true
  }
}, {
  timestamps: true, // 自动添加 createdAt 和 updatedAt
  toJSON: { virtuals: true }, // 序列化时包含虚拟字段
  toObject: { virtuals: true }
})

// 创建索引，提高查询性能
questionSchema.index({ category: 1 })
questionSchema.index({ title: 'text' }) // 全文搜索索引

const Question = mongoose.model('Question', questionSchema)

export default Question
