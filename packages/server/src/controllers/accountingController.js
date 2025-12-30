import AccountingRecord from '../models/AccountingRecord.js'
import mongoose from 'mongoose'

// 获取记账记录列表
export const getRecords = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      type, 
      category, 
      startDate, 
      endDate 
    } = req.query
    
    const userId = req.user.id
    
    // 构建查询条件
    const query = { userId }
    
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
    
    // 查询记录
    const records = await AccountingRecord.find(query)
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

// 获取单条记录
export const getRecord = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.user.id
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        code: 400,
        message: '无效的记录ID',
        data: null
      })
    }
    
    const record = await AccountingRecord.findOne({ _id: id, userId })
    
    if (!record) {
      return res.status(404).json({
        code: 404,
        message: '记录不存在',
        data: null
      })
    }
    
    res.json({
      code: 200,
      message: '获取成功',
      data: record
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

// 创建记账记录
export const createRecord = async (req, res) => {
  try {
    const { type, amount, category, note, date } = req.body
    const userId = req.user.id
    
    // 验证必填字段
    if (!type || !amount || !category || !date) {
      return res.status(400).json({
        code: 400,
        message: '请填写完整信息',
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

// 更新记账记录
export const updateRecord = async (req, res) => {
  try {
    const { id } = req.params
    const { type, amount, category, note, date } = req.body
    const userId = req.user.id
    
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
    
    // 更新记录
    const record = await AccountingRecord.findOneAndUpdate(
      { _id: id, userId },
      updateData,
      { new: true, runValidators: true }
    )
    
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

// 删除记账记录
export const deleteRecord = async (req, res) => {
  try {
    const { id } = req.params
    const userId = req.user.id
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        code: 400,
        message: '无效的记录ID',
        data: null
      })
    }
    
    const record = await AccountingRecord.findOneAndDelete({ _id: id, userId })
    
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

// 获取月度统计
export const getMonthlyStats = async (req, res) => {
  try {
    const { year, month } = req.query
    const userId = req.user.id
    
    const now = new Date()
    const targetYear = parseInt(year) || now.getFullYear()
    const targetMonth = parseInt(month) || now.getMonth() + 1
    
    // 计算月份的开始和结束日期
    const startDate = new Date(targetYear, targetMonth - 1, 1)
    const endDate = new Date(targetYear, targetMonth, 0, 23, 59, 59, 999)
    
    // 聚合查询
    const stats = await AccountingRecord.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(userId),
          date: { $gte: startDate, $lte: endDate }
        }
      },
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

// 获取分类统计
export const getCategoryStats = async (req, res) => {
  try {
    const { type, year, month } = req.query
    const userId = req.user.id
    
    const now = new Date()
    const targetYear = parseInt(year) || now.getFullYear()
    const targetMonth = parseInt(month) || now.getMonth() + 1
    
    // 计算月份的开始和结束日期
    const startDate = new Date(targetYear, targetMonth - 1, 1)
    const endDate = new Date(targetYear, targetMonth, 0, 23, 59, 59, 999)
    
    // 构建查询条件
    const matchCondition = {
      userId: new mongoose.Types.ObjectId(userId),
      date: { $gte: startDate, $lte: endDate }
    }
    
    if (type) {
      matchCondition.type = type
    }
    
    // 聚合查询
    const stats = await AccountingRecord.aggregate([
      { $match: matchCondition },
      {
        $group: {
          _id: {
            type: '$type',
            category: '$category'
          },
          total: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { total: -1 }
      }
    ])
    
    res.json({
      code: 200,
      message: '获取成功',
      data: {
        stats,
        year: targetYear,
        month: targetMonth
      }
    })
  } catch (error) {
    console.error('获取分类统计失败:', error)
    res.status(500).json({
      code: 500,
      message: '获取统计失败',
      data: null
    })
  }
}

// 获取年度统计
export const getYearlyStats = async (req, res) => {
  try {
    const { year } = req.query
    const userId = req.user.id
    
    const targetYear = parseInt(year) || new Date().getFullYear()
    
    // 计算年份的开始和结束日期
    const startDate = new Date(targetYear, 0, 1)
    const endDate = new Date(targetYear, 11, 31, 23, 59, 59, 999)
    
    // 按月统计
    const monthlyStats = await AccountingRecord.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(userId),
          date: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: {
            month: { $month: '$date' },
            type: '$type'
          },
          total: { $sum: '$amount' }
        }
      },
      {
        $sort: { '_id.month': 1 }
      }
    ])
    
    // 年度总计
    const yearlyTotal = await AccountingRecord.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(userId),
          date: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' }
        }
      }
    ])
    
    // 处理数据
    const months = Array.from({ length: 12 }, (_, i) => ({
      month: i + 1,
      income: 0,
      expense: 0,
      balance: 0
    }))
    
    monthlyStats.forEach(stat => {
      const monthIndex = stat._id.month - 1
      if (stat._id.type === 'income') {
        months[monthIndex].income = stat.total
      } else if (stat._id.type === 'expense') {
        months[monthIndex].expense = stat.total
      }
    })
    
    months.forEach(month => {
      month.balance = month.income - month.expense
    })
    
    let totalIncome = 0
    let totalExpense = 0
    
    yearlyTotal.forEach(stat => {
      if (stat._id === 'income') {
        totalIncome = stat.total
      } else if (stat._id === 'expense') {
        totalExpense = stat.total
      }
    })
    
    res.json({
      code: 200,
      message: '获取成功',
      data: {
        year: targetYear,
        months,
        total: {
          income: totalIncome,
          expense: totalExpense,
          balance: totalIncome - totalExpense
        }
      }
    })
  } catch (error) {
    console.error('获取年度统计失败:', error)
    res.status(500).json({
      code: 500,
      message: '获取统计失败',
      data: null
    })
  }
}