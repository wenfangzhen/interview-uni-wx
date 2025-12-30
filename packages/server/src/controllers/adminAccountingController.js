import AccountingRecord from '../models/AccountingRecord.js'
import User from '../models/User.js'
import mongoose from 'mongoose'

// 管理员获取所有用户的记账记录
export const getAllRecords = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      type, 
      category, 
      startDate, 
      endDate,
      userId 
    } = req.query
    
    // 构建查询条件
    const query = {}
    
    if (userId) {
      query.userId = userId
    }
    
    if (type) {
      query.type = type
    }
    
    if (category) {
      query.category = category
    }
    
    if (startDate || endDate) {
      query.date = {}
      if (startDate) {
        query.date.$gte = new Date(startDate)
      }
      if (endDate) {
        query.date.$lte = new Date(endDate)
      }
    }
    
    // 分页参数
    const skip = (parseInt(page) - 1) * parseInt(limit)
    
    // 查询记录并关联用户信息
    const records = await AccountingRecord.find(query)
      .populate('userId', 'username email')
      .sort({ date: -1, createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
    
    // 获取总数
    const total = await AccountingRecord.countDocuments(query)
    
    res.json({
      code: 200,
      message: '获取成功',
      data: {
        records,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        }
      }
    })
  } catch (error) {
    console.error('获取记录失败:', error)
    res.status(500).json({
      code: 500,
      message: '获取记录失败',
      data: null
    })
  }
}

// 管理员创建记账记录
export const createRecordForUser = async (req, res) => {
  try {
    const { type, amount, category, note, date, userId } = req.body
    
    // 验证必填字段
    if (!type || !amount || !category || !date || !userId) {
      return res.status(400).json({
        code: 400,
        message: '请填写完整信息',
        data: null
      })
    }
    
    // 验证用户是否存在
    const user = await User.findById(userId)
    if (!user) {
      return res.status(404).json({
        code: 404,
        message: '用户不存在',
        data: null
      })
    }
    
    // 验证类型
    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({
        code: 400,
        message: '无效的记录类型',
        data: null
      })
    }
    
    // 验证金额
    if (isNaN(amount) || amount <= 0) {
      return res.status(400).json({
        code: 400,
        message: '请输入有效金额',
        data: null
      })
    }
    
    // 创建记录
    const record = new AccountingRecord({
      type,
      amount: parseFloat(amount),
      category: category.trim(),
      note: note ? note.trim() : undefined,
      date: new Date(date),
      userId
    })
    
    await record.save()
    
    // 返回包含用户信息的记录
    await record.populate('userId', 'username email')
    
    res.status(201).json({
      code: 201,
      message: '创建成功',
      data: record
    })
  } catch (error) {
    console.error('创建记录失败:', error)
    res.status(500).json({
      code: 500,
      message: '创建记录失败',
      data: null
    })
  }
}

// 管理员更新记账记录
export const updateAnyRecord = async (req, res) => {
  try {
    const { id } = req.params
    const { type, amount, category, note, date, userId } = req.body
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        code: 400,
        message: '无效的记录ID',
        data: null
      })
    }
    
    // 构建更新数据
    const updateData = {}
    
    if (type !== undefined) {
      if (!['income', 'expense'].includes(type)) {
        return res.status(400).json({
          code: 400,
          message: '无效的记录类型',
          data: null
        })
      }
      updateData.type = type
    }
    
    if (amount !== undefined) {
      if (isNaN(amount) || amount <= 0) {
        return res.status(400).json({
          code: 400,
          message: '请输入有效金额',
          data: null
        })
      }
      updateData.amount = parseFloat(amount)
    }
    
    if (category !== undefined) {
      updateData.category = category.trim()
    }
    
    if (note !== undefined) {
      updateData.note = note ? note.trim() : undefined
    }
    
    if (date !== undefined) {
      updateData.date = new Date(date)
    }
    
    if (userId !== undefined) {
      // 验证用户是否存在
      const user = await User.findById(userId)
      if (!user) {
        return res.status(404).json({
          code: 404,
          message: '用户不存在',
          data: null
        })
      }
      updateData.userId = userId
    }
    
    // 更新记录
    const record = await AccountingRecord.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('userId', 'username email')
    
    if (!record) {
      return res.status(404).json({
        code: 404,
        message: '记录不存在',
        data: null
      })
    }
    
    res.json({
      code: 200,
      message: '更新成功',
      data: record
    })
  } catch (error) {
    console.error('更新记录失败:', error)
    res.status(500).json({
      code: 500,
      message: '更新记录失败',
      data: null
    })
  }
}

// 管理员删除记账记录
export const deleteAnyRecord = async (req, res) => {
  try {
    const { id } = req.params
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        code: 400,
        message: '无效的记录ID',
        data: null
      })
    }
    
    const record = await AccountingRecord.findByIdAndDelete(id)
    
    if (!record) {
      return res.status(404).json({
        code: 404,
        message: '记录不存在',
        data: null
      })
    }
    
    res.json({
      code: 200,
      message: '删除成功',
      data: null
    })
  } catch (error) {
    console.error('删除记录失败:', error)
    res.status(500).json({
      code: 500,
      message: '删除记录失败',
      data: null
    })
  }
}

// 获取所有用户列表
export const getAllUsers = async (req, res) => {
  try {
    console.log('获取用户列表请求')
    const users = await User.find({}, 'username email createdAt')
      .sort({ createdAt: -1 })
    
    console.log(`找到 ${users.length} 个用户`)
    res.json({
      code: 200,
      message: '获取成功',
      data: users
    })
  } catch (error) {
    console.error('获取用户列表失败:', error)
    res.status(500).json({
      code: 500,
      message: '获取用户列表失败',
      data: null
    })
  }
}

// 管理员获取指定用户的月度统计
export const getUserMonthlyStats = async (req, res) => {
  try {
    const { year, month, userId } = req.query
    
    const now = new Date()
    const targetYear = parseInt(year) || now.getFullYear()
    const targetMonth = parseInt(month) || now.getMonth() + 1
    
    // 计算月份的开始和结束日期
    const startDate = new Date(targetYear, targetMonth - 1, 1)
    const endDate = new Date(targetYear, targetMonth, 0, 23, 59, 59, 999)
    
    // 构建查询条件
    const matchCondition = {
      date: { $gte: startDate, $lte: endDate }
    }
    
    if (userId) {
      matchCondition.userId = new mongoose.Types.ObjectId(userId)
    }
    
    // 聚合查询
    const stats = await AccountingRecord.aggregate([
      { $match: matchCondition },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' }
        }
      }
    ])
    
    // 处理结果
    let income = 0
    let expense = 0
    
    stats.forEach(stat => {
      if (stat._id === 'income') {
        income = stat.total
      } else if (stat._id === 'expense') {
        expense = stat.total
      }
    })
    
    const balance = income - expense
    
    res.json({
      code: 200,
      message: '获取成功',
      data: {
        income,
        expense,
        balance,
        year: targetYear,
        month: targetMonth
      }
    })
  } catch (error) {
    console.error('获取月度统计失败:', error)
    res.status(500).json({
      code: 500,
      message: '获取统计失败',
      data: null
    })
  }
}

// 管理员获取所有用户统计概览
export const getAllUsersStatsOverview = async (req, res) => {
  try {
    const { year, month } = req.query
    
    const now = new Date()
    const targetYear = parseInt(year) || now.getFullYear()
    const targetMonth = parseInt(month) || now.getMonth() + 1
    
    // 计算月份的开始和结束日期
    const startDate = new Date(targetYear, targetMonth - 1, 1)
    const endDate = new Date(targetYear, targetMonth, 0, 23, 59, 59, 999)
    
    // 按用户聚合统计
    const userStats = await AccountingRecord.aggregate([
      {
        $match: {
          date: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: {
            userId: '$userId',
            type: '$type'
          },
          total: { $sum: '$amount' }
        }
      },
      {
        $group: {
          _id: '$_id.userId',
          stats: {
            $push: {
              type: '$_id.type',
              total: '$total'
            }
          }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user'
        }
      },
      {
        $unwind: '$user'
      }
    ])
    
    // 处理数据
    const processedStats = userStats.map(userStat => {
      let income = 0
      let expense = 0
      
      userStat.stats.forEach((stat) => {
        if (stat.type === 'income') {
          income = stat.total
        } else if (stat.type === 'expense') {
          expense = stat.total
        }
      })
      
      return {
        userId: userStat._id,
        username: userStat.user.username,
        email: userStat.user.email,
        income,
        expense,
        balance: income - expense
      }
    })
    
    // 计算总计
    const totalStats = processedStats.reduce(
      (acc, curr) => ({
        income: acc.income + curr.income,
        expense: acc.expense + curr.expense,
        balance: acc.balance + curr.balance
      }),
      { income: 0, expense: 0, balance: 0 }
    )
    
    res.json({
      code: 200,
      message: '获取成功',
      data: {
        year: targetYear,
        month: targetMonth,
        userStats: processedStats,
        totalStats
      }
    })
  } catch (error) {
    console.error('获取统计概览失败:', error)
    res.status(500).json({
      code: 500,
      message: '获取统计失败',
      data: null
    })
  }
}