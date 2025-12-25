import mongoose from 'mongoose'

/**
 * 用户题目状态模型
 * 记录用户对题目的收藏、掌握、备注等状态
 */
const userQuestionStatusSchema = new mongoose.Schema({
  // 用户ID
  userId: {
    type: String,
    required: [true, '用户ID不能为空'],
    index: true
  },
  // 题目ID
  questionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Question',
    required: [true, '题目ID不能为空'],
    index: true
  },
  // 是否收藏
  isCollected: {
    type: Boolean,
    default: false
  },
  // 是否已掌握
  isMastered: {
    type: Boolean,
    default: false
  },
  // 备注
  note: {
    type: String,
    default: ''
  },
  // 复习相关字段
  // 下次复习时间
  nextReviewDate: {
    type: Date,
    default: null
  },
  // 复习次数
  reviewCount: {
    type: Number,
    default: 0
  },
  // 复习间隔（天）
  reviewInterval: {
    type: Number,
    default: 1
  },
  // 记忆程度（1-5，越高越熟练）
  memoryLevel: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  // 最后复习时间
  lastReviewDate: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
})

// 创建复合索引，确保每个用户对每道题只有一条状态记录
userQuestionStatusSchema.index({ userId: 1, questionId: 1 }, { unique: true })

const UserQuestionStatus = mongoose.model('UserQuestionStatus', userQuestionStatusSchema)

export default UserQuestionStatus
