import Question from '../models/Question.js'
import UserQuestionStatus from '../models/UserQuestionStatus.js'

/**
 * 获取题目列表（支持分页和分类筛选）
 */
export const getQuestions = async (req, res) => {
  try {
    const { category, keyword, page = 1, pageSize = 20 } = req.query
    const userId = req.query.userId || 'default-user-001'

    // 构建查询条件
    const filter = {}
    if (category) filter.category = category
    if (keyword) {
      filter.$or = [
        { title: { $regex: keyword, $options: 'i' } },
        { note: { $regex: keyword, $options: 'i' } }
      ]
    }

    // 计算分页
    const skip = (page - 1) * pageSize
    const limit = parseInt(pageSize)

    // 查询题目
    const questions = await Question.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 })

    // 查询用户状态
    const questionIds = questions.map(q => q._id)
    const statuses = await UserQuestionStatus.find({
      userId,
      questionId: { $in: questionIds }
    })

    // 合并数据
    const questionsWithStatus = questions.map(question => {
      const status = statuses.find(s => s.questionId.toString() === question._id.toString())
      return {
        ...question.toObject(),
        isCollected: status?.isCollected || false,
        isMastered: status?.isMastered || false,
        note: status?.note || ''
      }
    })

    // 获取总数
    const total = await Question.countDocuments(filter)

    res.json({
      code: 200,
      message: '获取成功',
      data: {
        list: questionsWithStatus,
        pagination: {
          page: parseInt(page),
          pageSize: limit,
          total
        }
      }
    })
  } catch (error) {
    console.error('获取题目列表失败:', error)
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    })
  }
}

/**
 * 根据ID获取题目详情
 */
export const getQuestionById = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.query.userId || 'default-user-001'

    const question = await Question.findById(id)
    if (!question) {
      return res.status(404).json({
        code: 404,
        message: '题目不存在',
        data: null
      })
    }

    // 查询用户状态
    const status = await UserQuestionStatus.findOne({ userId, questionId: id })

    res.json({
      code: 200,
      message: '获取成功',
      data: {
        ...question.toObject(),
        isCollected: status?.isCollected || false,
        isMastered: status?.isMastered || false,
        note: status?.note || ''
      }
    })
  } catch (error) {
    console.error('获取题目详情失败:', error)
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    })
  }
}

/**
 * 获取随机题目（用于混合学习）
 */
export const getRandomQuestions = async (req, res) => {
  try {
    const { count = 20 } = req.query
    const userId = req.query.userId || 'default-user-001'

    // 随机获取题目
    const questions = await Question.aggregate([
      { $sample: { size: parseInt(count) } }
    ])

    // 查询用户状态
    const questionIds = questions.map(q => q._id)
    const statuses = await UserQuestionStatus.find({
      userId,
      questionId: { $in: questionIds }
    })

    // 合并数据
    const questionsWithStatus = questions.map(question => {
      const status = statuses.find(s => s.questionId.toString() === question._id.toString())
      return {
        ...question,
        isCollected: status?.isCollected || false,
        isMastered: status?.isMastered || false,
        note: status?.note || ''
      }
    })

    res.json({
      code: 200,
      message: '获取成功',
      data: questionsWithStatus
    })
  } catch (error) {
    console.error('获取随机题目失败:', error)
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    })
  }
}

/**
 * 根据分类获取随机题目
 */
export const getRandomQuestionsByCategory = async (req, res) => {
  try {
    const { category, count = 20 } = req.query
    const userId = req.query.userId || 'default-user-001'

    if (!category) {
      return res.status(400).json({
        code: 400,
        message: '分类参数不能为空',
        data: null
      })
    }

    // 随机获取指定分类的题目
    const questions = await Question.aggregate([
      { $match: { category } },
      { $sample: { size: parseInt(count) } }
    ])

    // 查询用户状态
    const questionIds = questions.map(q => q._id)
    const statuses = await UserQuestionStatus.find({
      userId,
      questionId: { $in: questionIds }
    })

    // 合并数据
    const questionsWithStatus = questions.map(question => {
      const status = statuses.find(s => s.questionId.toString() === question._id.toString())
      return {
        ...question,
        isCollected: status?.isCollected || false,
        isMastered: status?.isMastered || false,
        note: status?.note || ''
      }
    })

    res.json({
      code: 200,
      message: '获取成功',
      data: questionsWithStatus
    })
  } catch (error) {
    console.error('获取随机题目失败:', error)
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    })
  }
}

/**
 * 更新题目状态（收藏、掌握、备注）
 */
export const updateQuestionStatus = async (req, res) => {
  try {
    const { id } = req.params
    const { isCollected, isMastered, note } = req.body
    const userId = req.body.userId || 'default-user-001'

    // 检查题目是否存在
    const question = await Question.findById(id)
    if (!question) {
      return res.status(404).json({
        code: 404,
        message: '题目不存在',
        data: null
      })
    }

    // 更新或创建用户状态
    const updateData = {}
    if (isCollected !== undefined) updateData.isCollected = isCollected
    if (isMastered !== undefined) updateData.isMastered = isMastered
    if (note !== undefined) updateData.note = note

    const status = await UserQuestionStatus.findOneAndUpdate(
      { userId, questionId: id },
      updateData,
      { upsert: true, new: true }
    )

    res.json({
      code: 200,
      message: '更新成功',
      data: status
    })
  } catch (error) {
    console.error('更新题目状态失败:', error)
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    })
  }
}

/**
 * 获取用户收藏的题目
 */
export const getCollectedQuestions = async (req, res) => {
  try {
    const userId = req.query.userId || 'default-user-001'

    // 查询用户收藏的状态
    const statuses = await UserQuestionStatus.find({
      userId,
      isCollected: true
    }).populate('questionId')

    // 过滤出题目数据
    const questions = statuses
      .filter(s => s.questionId)
      .map(s => ({
        ...s.questionId.toObject(),
        isCollected: s.isCollected,
        isMastered: s.isMastered,
        note: s.note
      }))

    res.json({
      code: 200,
      message: '获取成功',
      data: questions
    })
  } catch (error) {
    console.error('获取收藏题目失败:', error)
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    })
  }
}

/**
 * 获取用户已掌握的题目
 */
export const getMasteredQuestions = async (req, res) => {
  try {
    const userId = req.query.userId || 'default-user-001'

    const statuses = await UserQuestionStatus.find({
      userId,
      isMastered: true
    }).populate('questionId')

    const questions = statuses
      .filter(s => s.questionId)
      .map(s => ({
        ...s.questionId.toObject(),
        isCollected: s.isCollected,
        isMastered: s.isMastered,
        note: s.note
      }))

    res.json({
      code: 200,
      message: '获取成功',
      data: questions
    })
  } catch (error) {
    console.error('获取已掌握题目失败:', error)
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    })
  }
}

/**
 * 获取用户有备注的题目
 */
export const getNotedQuestions = async (req, res) => {
  try {
    const userId = req.query.userId || 'default-user-001'

    const statuses = await UserQuestionStatus.find({
      userId,
      note: { $ne: '' }
    }).populate('questionId')

    const questions = statuses
      .filter(s => s.questionId)
      .map(s => ({
        ...s.questionId.toObject(),
        isCollected: s.isCollected,
        isMastered: s.isMastered,
        note: s.note
      }))

    res.json({
      code: 200,
      message: '获取成功',
      data: questions
    })
  } catch (error) {
    console.error('获取备注题目失败:', error)
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    })
  }
}

/**
 * 获取所有分类及题目数量
 */
export const getCategories = async (req, res) => {
  try {
    // 聚合查询，按分类统计数量
    const categories = await Question.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          _id: 0,
          name: '$_id',
          count: 1
        }
      },
      {
        $sort: { name: 1 }
      }
    ])

    res.json({
      code: 200,
      message: '获取成功',
      data: categories
    })
  } catch (error) {
    console.error('获取分类失败:', error)
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    })
  }
}

/**
 * 创建题目（后台管理使用）
 */
export const createQuestion = async (req, res) => {
  try {
    const question = await Question.create(req.body)
    res.json({
      code: 200,
      message: '创建成功',
      data: question
    })
  } catch (error) {
    console.error('创建题目失败:', error)
    res.status(500).json({
      code: 500,
      message: error.message || '服务器错误',
      data: null
    })
  }
}

/**
 * 更新题目（后台管理使用）
 */
export const updateQuestion = async (req, res) => {
  try {
    const { id } = req.params
    const question = await Question.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    })

    if (!question) {
      return res.status(404).json({
        code: 404,
        message: '题目不存在',
        data: null
      })
    }

    res.json({
      code: 200,
      message: '更新成功',
      data: question
    })
  } catch (error) {
    console.error('更新题目失败:', error)
    res.status(500).json({
      code: 500,
      message: error.message || '服务器错误',
      data: null
    })
  }
}

/**
 * 获取统计数据（后台管理使用）
 */
export const getStats = async (req, res) => {
  try {
    // 题目总数
    const totalQuestions = await Question.countDocuments()
    
    // 分类数量
    const categories = await Question.distinct('category')
    const totalCategories = categories.length
    
    // 今日新增题目
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const todayQuestions = await Question.countDocuments({
      createdAt: { $gte: today }
    })
    
    // 有备注的题目数量
    const notedQuestions = await UserQuestionStatus.countDocuments({
      note: { $ne: '' }
    })

    res.json({
      code: 200,
      message: '获取成功',
      data: {
        totalQuestions,
        totalCategories,
        todayQuestions,
        notedQuestions
      }
    })
  } catch (error) {
    console.error('获取统计数据失败:', error)
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    })
  }
}

/**
 * 删除题目（后台管理使用）
 */
export const deleteQuestion = async (req, res) => {
  try {
    const { id } = req.params
    const question = await Question.findByIdAndDelete(id)

    if (!question) {
      return res.status(404).json({
        code: 404,
        message: '题目不存在',
        data: null
      })
    }

    // 同时删除相关的用户状态
    await UserQuestionStatus.deleteMany({ questionId: id })

    res.json({
      code: 200,
      message: '删除成功',
      data: null
    })
  } catch (error) {
    console.error('删除题目失败:', error)
    res.status(500).json({
      code: 500,
      message: '服务器错误',
      data: null
    })
  }
}