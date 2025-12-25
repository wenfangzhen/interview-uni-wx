import ReviewSchedule from '../models/ReviewSchedule.js'
import Question from '../models/Question.js'
import UserQuestionStatus from '../models/UserQuestionStatus.js'

/**
 * 创建复习计划
 */
export const createReviewSchedule = async (req, res) => {
  try {
    const { questionId } = req.body
    const userId = req.userId

    // 检查题目是否存在
    const question = await Question.findById(questionId)
    if (!question) {
      return res.status(404).json({
        code: 404,
        message: '题目不存在',
        data: null
      })
    }

    // 检查是否已有复习计划
    let schedule = await ReviewSchedule.findOne({ userId, questionId })

    if (schedule) {
      return res.json({
        code: 200,
        message: '复习计划已存在',
        data: schedule
      })
    }

    // 创建新的复习计划（1天后开始复习）
    const nextReviewDate = new Date()
    nextReviewDate.setDate(nextReviewDate.getDate() + 1)

    schedule = await ReviewSchedule.create({
      userId,
      questionId,
      nextReviewDate,
      reviewStage: 0,
      memoryStrength: 1
    })

    res.json({
      code: 200,
      message: '创建成功',
      data: schedule
    })
  } catch (error) {
    console.error('创建复习计划失败:', error)
    res.status(500).json({
      code: 500,
      message: '创建复习计划失败',
      data: null
    })
  }
}

/**
 * 获取今日需要复习的题目
 */
export const getTodayReviews = async (req, res) => {
  try {
    const userId = req.userId
    const today = new Date()
    today.setHours(23, 59, 59, 999) // 今天结束时间

    // 查找需要复习的题目
    const schedules = await ReviewSchedule.find({
      userId,
      nextReviewDate: { $lte: today },
      isCompleted: false
    })
    .populate('questionId')
    .sort({ nextReviewDate: 1 })

    // 过滤掉题目被删除的记录
    const validSchedules = schedules.filter(s => s.questionId)

    const result = validSchedules.map(schedule => ({
      scheduleId: schedule._id,
      nextReviewDate: schedule.nextReviewDate,
      reviewStage: schedule.reviewStage,
      memoryStrength: schedule.memoryStrength,
      reviewCount: schedule.reviewCount,
      lastReviewDate: schedule.lastReviewDate,
      question: schedule.questionId
    }))

    res.json({
      code: 200,
      message: '获取成功',
      data: result
    })
  } catch (error) {
    console.error('获取复习列表失败:', error)
    res.status(500).json({
      code: 500,
      message: '获取复习列表失败',
      data: null
    })
  }
}

/**
 * 完成复习并更新进度
 */
export const completeReview = async (req, res) => {
  try {
    const { scheduleId } = req.params
    const { memoryStrength } = req.body // 1-5，记忆强度
    const userId = req.userId

    if (!memoryStrength || memoryStrength < 1 || memoryStrength > 5) {
      return res.status(400).json({
        code: 400,
        message: '记忆强度必须在1-5之间',
        data: null
      })
    }

    const schedule = await ReviewSchedule.findOne({ _id: scheduleId, userId })

    if (!schedule) {
      return res.status(404).json({
        code: 404,
        message: '复习计划不存在',
        data: null
      })
    }

    // 更新复习进度
    schedule.updateProgress(memoryStrength)
    await schedule.save()

    // 同时更新用户题目状态
    await UserQuestionStatus.findOneAndUpdate(
      { userId, questionId: schedule.questionId },
      {
        lastReviewDate: new Date(),
        nextReviewDate: schedule.nextReviewDate,
        reviewCount: schedule.reviewCount,
        memoryLevel: memoryStrength
      },
      { upsert: true }
    )

    res.json({
      code: 200,
      message: '复习完成',
      data: {
        schedule,
        nextReviewDate: schedule.nextReviewDate,
        isCompleted: schedule.isCompleted
      }
    })
  } catch (error) {
    console.error('完成复习失败:', error)
    res.status(500).json({
      code: 500,
      message: '完成复习失败',
      data: null
    })
  }
}

/**
 * 获取复习统计
 */
export const getReviewStats = async (req, res) => {
  try {
    const userId = req.userId
    const today = new Date()
    today.setHours(23, 59, 59, 999)

    // 今日待复习数
    const todayCount = await ReviewSchedule.countDocuments({
      userId,
      nextReviewDate: { $lte: today },
      isCompleted: false
    })

    // 总复习题目数
    const totalCount = await ReviewSchedule.countDocuments({ userId })

    // 已完成复习数
    const completedCount = await ReviewSchedule.countDocuments({
      userId,
      isCompleted: true
    })

    // 各阶段分布
    const stageDistribution = await ReviewSchedule.aggregate([
      { $match: { userId, isCompleted: false } },
      {
        $group: {
          _id: '$reviewStage',
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          stage: '$_id',
          count: 1,
          _id: 0
        }
      },
      { $sort: { stage: 1 } }
    ])

    res.json({
      code: 200,
      message: '获取成功',
      data: {
        todayCount,
        totalCount,
        completedCount,
        inProgressCount: totalCount - completedCount,
        stageDistribution
      }
    })
  } catch (error) {
    console.error('获取复习统计失败:', error)
    res.status(500).json({
      code: 500,
      message: '获取复习统计失败',
      data: null
    })
  }
}

/**
 * 获取所有复习计划
 */
export const getAllReviewSchedules = async (req, res) => {
  try {
    const userId = req.userId
    const { isCompleted, page = 1, pageSize = 20 } = req.query

    const filter = { userId }
    if (isCompleted !== undefined) {
      filter.isCompleted = isCompleted === 'true'
    }

    const skip = (page - 1) * parseInt(pageSize)
    const limit = parseInt(pageSize)

    const schedules = await ReviewSchedule.find(filter)
      .populate('questionId')
      .sort({ nextReviewDate: 1 })
      .skip(skip)
      .limit(limit)

    const validSchedules = schedules.filter(s => s.questionId)

    const result = validSchedules.map(schedule => ({
      scheduleId: schedule._id,
      nextReviewDate: schedule.nextReviewDate,
      reviewStage: schedule.reviewStage,
      memoryStrength: schedule.memoryStrength,
      reviewCount: schedule.reviewCount,
      lastReviewDate: schedule.lastReviewDate,
      isCompleted: schedule.isCompleted,
      question: schedule.questionId
    }))

    const total = await ReviewSchedule.countDocuments(filter)

    res.json({
      code: 200,
      message: '获取成功',
      data: {
        list: result,
        pagination: {
          page: parseInt(page),
          pageSize: limit,
          total
        }
      }
    })
  } catch (error) {
    console.error('获取复习计划失败:', error)
    res.status(500).json({
      code: 500,
      message: '获取复习计划失败',
      data: null
    })
  }
}
