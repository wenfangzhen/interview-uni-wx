import Diary from '../models/Diary.js'

// 获取日记列表
export const getDiaries = async (req, res) => {
  try {
    const { page = 1, pageSize = 20 } = req.query
    const userId = req.query.userId || 'default-user-001'

    const skip = (page - 1) * pageSize
    const limit = parseInt(pageSize)

    const diaries = await Diary.find({ userId })
      .sort({ date: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit)

    const total = await Diary.countDocuments({ userId })

    res.json({
      code: 200,
      message: '获取成功',
      data: {
        list: diaries,
        pagination: { page: parseInt(page), pageSize: limit, total }
      }
    })
  } catch (error) {
    console.error('获取日记失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误', data: null })
  }
}

// 根据ID获取日记
export const getDiaryById = async (req, res) => {
  try {
    const { id } = req.params
    console.log('获取日记ID:', id, '类型:', typeof id)
    
    // 验证ID格式
    if (!id || id === '[object Object]' || id === 'undefined' || id === 'null') {
      return res.status(400).json({ 
        code: 400, 
        message: '无效的日记ID', 
        data: null 
      })
    }

    const diary = await Diary.findById(id)

    if (!diary) {
      return res.status(404).json({ code: 404, message: '日记不存在', data: null })
    }

    res.json({ code: 200, message: '获取成功', data: diary })
  } catch (error) {
    console.error('获取日记失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误', data: null })
  }
}

// 创建日记
export const createDiary = async (req, res) => {
  try {
    const userId = req.body.userId || 'default-user-001'
    const diary = await Diary.create({ ...req.body, userId })
    res.json({ code: 200, message: '创建成功', data: diary })
  } catch (error) {
    console.error('创建日记失败:', error)
    res.status(500).json({ code: 500, message: error.message || '服务器错误', data: null })
  }
}

// 更新日记
export const updateDiary = async (req, res) => {
  try {
    const { id } = req.params
    const diary = await Diary.findByIdAndUpdate(id, req.body, { new: true, runValidators: true })

    if (!diary) {
      return res.status(404).json({ code: 404, message: '日记不存在', data: null })
    }

    res.json({ code: 200, message: '更新成功', data: diary })
  } catch (error) {
    console.error('更新日记失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误', data: null })
  }
}

// 删除日记
export const deleteDiary = async (req, res) => {
  try {
    const { id } = req.params
    const diary = await Diary.findByIdAndDelete(id)

    if (!diary) {
      return res.status(404).json({ code: 404, message: '日记不存在', data: null })
    }

    res.json({ code: 200, message: '删除成功', data: null })
  } catch (error) {
    console.error('删除日记失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误', data: null })
  }
}

// 根据日期获取日记
export const getDiaryByDate = async (req, res) => {
  try {
    const { date } = req.query
    const userId = req.query.userId || 'default-user-001'
    
    if (!date) {
      return res.status(400).json({ code: 400, message: '日期参数不能为空', data: null })
    }

    const diary = await Diary.findOne({ userId, date })
    
    if (!diary) {
      return res.status(404).json({ code: 404, message: '该日期没有日记记录', data: null })
    }

    res.json({ code: 200, message: '获取成功', data: diary })
  } catch (error) {
    console.error('根据日期获取日记失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误', data: null })
  }
}
