import mongoose from 'mongoose'

/**
 * 学习日记模型
 */
const diarySchema = new mongoose.Schema({
  // 用户ID
  userId: {
    type: String,
    required: [true, '用户ID不能为空'],
    index: true
  },
  // 日期
  date: {
    type: String,
    required: [true, '日期不能为空']
  },
  // 今日工作
  work: {
    type: String,
    default: ''
  },
  // 今日学习
  study: {
    type: String,
    default: ''
  },
  // 今日心情
  mood: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
})

// 创建复合索引
diarySchema.index({ userId: 1, date: 1 }, { unique: true })

const Diary = mongoose.model('Diary', diarySchema)

export default Diary
