import mongoose from 'mongoose'

/**
 * 待办事项模型
 */
const todoSchema = new mongoose.Schema({
  // 用户ID
  userId: {
    type: String,
    required: [true, '用户ID不能为空'],
    index: true
  },
  // 待办内容
  content: {
    type: String,
    required: [true, '待办内容不能为空'],
    trim: true
  },
  // 是否完成
  completed: {
    type: Boolean,
    default: false
  },
  // 优先级
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  // 截止日期
  deadline: {
    type: String,
    default: null
  }
}, {
  timestamps: true
})

// 创建索引
todoSchema.index({ userId: 1, completed: 1 })

const Todo = mongoose.model('Todo', todoSchema)

export default Todo
