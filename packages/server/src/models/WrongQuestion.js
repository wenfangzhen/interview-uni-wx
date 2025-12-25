import mongoose from 'mongoose'

/**
 * 错题本模型
 */
const wrongQuestionSchema = new mongoose.Schema({
  // 用户ID
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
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
  // 答错次数
  wrongCount: {
    type: Number,
    default: 1
  },
  // 最后答错时间
  lastWrongDate: {
    type: Date,
    default: Date.now
  },
  // 答错原因/备注
  reason: {
    type: String,
    default: ''
  },
  // 是否已订正
  isCorrected: {
    type: Boolean,
    default: false
  },
  // 订正时间
  correctedDate: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
})

// 创建复合索引
wrongQuestionSchema.index({ userId: 1, questionId: 1 }, { unique: true })
wrongQuestionSchema.index({ userId: 1, isCorrected: 1 })

const WrongQuestion = mongoose.model('WrongQuestion', wrongQuestionSchema)

export default WrongQuestion
