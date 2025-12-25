import Todo from '../models/Todo.js'

// 获取待办列表
export const getTodos = async (req, res) => {
  try {
    const { completed } = req.query
    const userId = req.query.userId || 'default-user-001'

    const filter = { userId }
    if (completed !== undefined) {
      filter.completed = completed === 'true'
    }

    const todos = await Todo.find(filter).sort({ createdAt: -1 })

    res.json({ code: 200, message: '获取成功', data: todos })
  } catch (error) {
    console.error('获取待办失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误', data: null })
  }
}

// 创建待办
export const createTodo = async (req, res) => {
  try {
    const userId = req.body.userId || 'default-user-001'
    const todo = await Todo.create({ ...req.body, userId })
    res.json({ code: 200, message: '创建成功', data: todo })
  } catch (error) {
    console.error('创建待办失败:', error)
    res.status(500).json({ code: 500, message: error.message || '服务器错误', data: null })
  }
}

// 更新待办
export const updateTodo = async (req, res) => {
  try {
    const { id } = req.params
    const todo = await Todo.findByIdAndUpdate(id, req.body, { new: true, runValidators: true })

    if (!todo) {
      return res.status(404).json({ code: 404, message: '待办不存在', data: null })
    }

    res.json({ code: 200, message: '更新成功', data: todo })
  } catch (error) {
    console.error('更新待办失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误', data: null })
  }
}

// 切换待办状态
export const toggleTodoStatus = async (req, res) => {
  try {
    const { id } = req.params
    const todo = await Todo.findById(id)

    if (!todo) {
      return res.status(404).json({ code: 404, message: '待办不存在', data: null })
    }

    todo.completed = !todo.completed
    await todo.save()

    res.json({ code: 200, message: '状态切换成功', data: todo })
  } catch (error) {
    console.error('切换待办状态失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误', data: null })
  }
}

// 删除待办
export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params
    const todo = await Todo.findByIdAndDelete(id)

    if (!todo) {
      return res.status(404).json({ code: 404, message: '待办不存在', data: null })
    }

    res.json({ code: 200, message: '删除成功', data: null })
  } catch (error) {
    console.error('删除待办失败:', error)
    res.status(500).json({ code: 500, message: '服务器错误', data: null })
  }
}
