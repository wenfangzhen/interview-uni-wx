import jwt from 'jsonwebtoken'
import User from '../models/User.js'

/**
 * 生成 JWT Token
 */
const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  )
}

/**
 * 用户注册
 */
export const register = async (req, res) => {
  try {
    const { username, email, password, nickname } = req.body

    // 检查用户是否已存在
    const existingUser = await User.findOne({
      $or: [{ username }, { email }]
    })

    if (existingUser) {
      return res.status(400).json({
        code: 400,
        message: existingUser.username === username ? '用户名已存在' : '邮箱已被注册',
        data: null
      })
    }

    // 创建新用户
    const user = await User.create({
      username,
      email,
      password,
      nickname: nickname || username
    })

    // 生成 token
    const token = generateToken(user._id)

    res.status(201).json({
      code: 200,
      message: '注册成功',
      data: {
        token,
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          nickname: user.nickname,
          avatar: user.avatar,
          role: user.role
        }
      }
    })
  } catch (error) {
    console.error('注册失败:', error)
    res.status(500).json({
      code: 500,
      message: error.message || '注册失败',
      data: null
    })
  }
}

/**
 * 用户登录
 */
export const login = async (req, res) => {
  try {
    const { username, password } = req.body

    // 查找用户（包含密码字段）
    const user = await User.findOne({
      $or: [{ username }, { email: username }]
    }).select('+password')

    if (!user) {
      return res.status(401).json({
        code: 401,
        message: '用户名或密码错误',
        data: null
      })
    }

    // 验证密码
    const isPasswordValid = await user.comparePassword(password)
    if (!isPasswordValid) {
      return res.status(401).json({
        code: 401,
        message: '用户名或密码错误',
        data: null
      })
    }

    // 检查账号状态
    if (!user.isActive) {
      return res.status(403).json({
        code: 403,
        message: '账号已被禁用',
        data: null
      })
    }

    // 生成 token
    const token = generateToken(user._id)

    // 更新最后学习日期
    user.stats.lastStudyDate = new Date()
    await user.save()

    res.json({
      code: 200,
      message: '登录成功',
      data: {
        token,
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          nickname: user.nickname,
          avatar: user.avatar,
          role: user.role,
          stats: user.stats
        }
      }
    })
  } catch (error) {
    console.error('登录失败:', error)
    res.status(500).json({
      code: 500,
      message: '登录失败',
      data: null
    })
  }
}

/**
 * 获取当前用户信息
 */
export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId)

    if (!user) {
      return res.status(404).json({
        code: 404,
        message: '用户不存在',
        data: null
      })
    }

    res.json({
      code: 200,
      message: '获取成功',
      data: {
        id: user._id,
        username: user.username,
        email: user.email,
        nickname: user.nickname,
        avatar: user.avatar,
        bio: user.bio,
        role: user.role,
        stats: user.stats,
        createdAt: user.createdAt
      }
    })
  } catch (error) {
    console.error('获取用户信息失败:', error)
    res.status(500).json({
      code: 500,
      message: '获取用户信息失败',
      data: null
    })
  }
}

/**
 * 更新用户信息
 */
export const updateProfile = async (req, res) => {
  try {
    const { nickname, avatar, bio } = req.body

    const user = await User.findByIdAndUpdate(
      req.userId,
      { nickname, avatar, bio },
      { new: true, runValidators: true }
    )

    if (!user) {
      return res.status(404).json({
        code: 404,
        message: '用户不存在',
        data: null
      })
    }

    res.json({
      code: 200,
      message: '更新成功',
      data: {
        id: user._id,
        username: user.username,
        email: user.email,
        nickname: user.nickname,
        avatar: user.avatar,
        bio: user.bio
      }
    })
  } catch (error) {
    console.error('更新用户信息失败:', error)
    res.status(500).json({
      code: 500,
      message: '更新失败',
      data: null
    })
  }
}

/**
 * 修改密码
 */
export const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body

    const user = await User.findById(req.userId).select('+password')

    if (!user) {
      return res.status(404).json({
        code: 404,
        message: '用户不存在',
        data: null
      })
    }

    // 验证旧密码
    const isPasswordValid = await user.comparePassword(oldPassword)
    if (!isPasswordValid) {
      return res.status(401).json({
        code: 401,
        message: '原密码错误',
        data: null
      })
    }

    // 更新密码
    user.password = newPassword
    await user.save()

    res.json({
      code: 200,
      message: '密码修改成功',
      data: null
    })
  } catch (error) {
    console.error('修改密码失败:', error)
    res.status(500).json({
      code: 500,
      message: '修改密码失败',
      data: null
    })
  }
}
