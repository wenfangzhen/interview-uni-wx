import mongoose from 'mongoose'

/**
 * 复习计划模型（艾宾浩斯记忆曲线）
 */
const reviewScheduleSchema = new mongoose.Schema({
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
  // 下次复习日期
  nextReviewDate: {
    type: Date,
    required: true,
    index: true
  },
  // 复习阶段（基于艾宾浩斯曲线：1天、2天、4天、7天、15天）
  reviewStage: {
    type: Number,
    default: 0, // 0: 新学习, 1-5: 复习阶段
    min: 0,
    max: 5
  },
  // 记忆强度（1-5）
  memoryStrength: {
    type: Number,
    default: 1,
    min: 1,
    max: 5
  },
  // 复习次数
  reviewCount: {
    type: Number,
    default: 0
  },
  // 最后复习时间
  lastReviewDate: {
    type: Date,
    default: null
  },
  // 是否已完成所有复习
  isCompleted: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
})

/**
 * 艾宾浩斯遗忘曲线复习间隔（天）
 * 阶段0: 新学习，1天后复习
 * 阶段1: 2天后复习
 * 阶段2: 4天后复习
 * 阶段3: 7天后复习
 * 阶段4: 15天后复习
 * 阶段5: 30天后复习（完成）
 */
const REVIEW_INTERVALS = [1, 2, 4, 7, 15, 30]

/**
 * 计算下次复习日期
 */
reviewScheduleSchema.methods.calculateNextReviewDate = function() {
  const interval = REVIEW_INTERVALS[this.reviewStage] || 30
  const nextDate = new Date()
  nextDate.setDate(nextDate.getDate() + interval)
  return nextDate
}

/**
 * 更新复习进度
 */
reviewScheduleSchema.methods.updateProgress = function(memoryStrength) {
  this.reviewCount += 1
  this.lastReviewDate = new Date()
  this.memoryStrength = memoryStrength

  // 根据记忆强度决定是否进入下一阶段
  if (memoryStrength >= 4 && this.reviewStage < 5) {
    this.reviewStage += 1
  } else if (memoryStrength <= 2 && this.reviewStage > 0) {
    // 记忆不牢固，退回上一阶段
    this.reviewStage -= 1
  }

  // 计算下次复习时间
  this.nextReviewDate = this.calculateNextReviewDate()

  // 完成所有复习阶段
  if (this.reviewStage >= 5 && memoryStrength >= 4) {
    this.isCompleted = true
  }
}

// 创建复合索引
reviewScheduleSchema.index({ userId: 1, questionId: 1 }, { unique: true })
reviewScheduleSchema.index({ userId: 1, nextReviewDate: 1, isCompleted: 1 })

const ReviewSchedule = mongoose.model('ReviewSchedule', reviewScheduleSchema)

export default ReviewSchedule
