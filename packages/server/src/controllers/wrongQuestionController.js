import WrongQuestion from '../models/WrongQuestion.js'
import Question from '../models/Question.js'

/**
 * 添加错题
 */
export const addWrongQuestion = async (req, res) => {
  try {
    const { questionId, reason } = req.body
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

    // 查找是否已存在
    let wrongQuestion = await WrongQuestion.findOne({ userId, questionId })

    if (wrongQuestion) {
      // 已存在，更新答错次数
      wrongQuestion.wrongCount += 1
      wrongQuestion.lastWrongDate = new Date()
      if (reason) wrongQuestion.reason = reason
      wrongQuestion.isCorrected = false // 重新标记为未订正
      await wrongQuestion.save()
    } else {
      // 创建新记录
      wrongQuestion = await WrongQuestion.create({
        userId,
        questionId,
        reason: reason || '',
        wrongCount: 1
      })
    }

    res.json({
      code: 200,
      message: '添加成功',
      data: wrongQuestion
    })
  } catch (error) {
    console.error('添加错题失败:', error)
    res.status(500).json({
      code: 500,
      message: '添加错题失败',
      data: null
    })
  }
}

/**
 * 获取错题列表
 */
export const getWrongQuestions = async (req, res) => {
  try {
    const userId = req.userId
    const { isCorrected, page = 1, pageSize = 20 } = req.query

    // 构建查询条件
    const filter = { userId }
    if (isCorrected !== undefined) {
      filter.isCorrected = isCorrected === 'true'
    }

    const skip = (page - 1) * parseInt(pageSize)
    const limit = parseInt(pageSize)

    // 查询错题并填充题目信息
    const wrongQuestions = await WrongQuestion.find(filter)
      .populate('questionId')
      .sort({ lastWrongDate: -1 })
      .skip(skip)
      .limit(limit)

    // 过滤掉题目被删除的记录
    const validWrongQuestions = wrongQuestions.filter(wq => wq.questionId)

    // 组合数据
    const result = validWrongQuestions.map(wq => ({
      wrongQuestionId: wq._id,
      wrongCount: wq.wrongCount,
      lastWrongDate: wq.lastWrongDate,
      reason: wq.reason,
      isCorrected: wq.isCorrected,
      correctedDate: wq.correctedDate,
      question: wq.questionId
    }))

    const total = await WrongQuestion.countDocuments(filter)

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
    console.error('获取错题列表失败:', error)
    res.status(500).json({
      code: 500,
      message: '获取错题列表失败',
      data: null
    })
  }
}

/**
 * 标记为已订正
 */
export const markAsCorrected = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.userId

    const wrongQuestion = await WrongQuestion.findOne({ _id: id, userId })

    if (!wrongQuestion) {
      return res.status(404).json({
        code: 404,
        message: '错题记录不存在',
        data: null
      })
    }

    wrongQuestion.isCorrected = true
    wrongQuestion.correctedDate = new Date()
    await wrongQuestion.save()

    res.json({
      code: 200,
      message: '标记成功',
      data: wrongQuestion
    })
  } catch (error) {
    console.error('标记订正失败:', error)
    res.status(500).json({
      code: 500,
      message: '标记订正失败',
      data: null
    })
  }
}

/**
 * 删除错题记录
 */
export const deleteWrongQuestion = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.userId

    const wrongQuestion = await WrongQuestion.findOneAndDelete({ _id: id, userId })

    if (!wrongQuestion) {
      return res.status(404).json({
        code: 404,
        message: '错题记录不存在',
        data: null
      })
    }

    res.json({
      code: 200,
      message: '删除成功',
      data: null
    })
  } catch (error) {
    console.error('删除错题失败:', error)
    res.status(500).json({
      code: 500,
      message: '删除错题失败',
      data: null
    })
  }
}

/**
 * 获取错题统计
 */
export const getWrongQuestionStats = async (req, res) => {
  try {
    const userId = req.userId

    // 总错题数
    const totalCount = await WrongQuestion.countDocuments({ userId })

    // 未订正错题数
    const uncorrectedCount = await WrongQuestion.countDocuments({
      userId,
      isCorrected: false
    })

    // 已订正错题数
    const correctedCount = await WrongQuestion.countDocuments({
      userId,
      isCorrected: true
    })

    // 按分类统计
    const categoryStats = await WrongQuestion.aggregate([
      { $match: { userId } },
      {
        $lookup: {
          from: 'questions',
          localField: 'questionId',
          foreignField: '_id',
          as: 'question'
        }
      },
      { $unwind: '$question' },
      {
        $group: {
          _id: '$question.category',
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          category: '$_id',
          count: 1,
          _id: 0
        }
      },
      { $sort: { count: -1 } }
    ])

    res.json({
      code: 200,
      message: '获取成功',
      data: {
        totalCount,
        uncorrectedCount,
        correctedCount,
        categoryStats
      }
    })
  } catch (error) {
    console.error('获取错题统计失败:', error)
    res.status(500).json({
      code: 500,
      message: '获取错题统计失败',
      data: null
    })
  }
}
