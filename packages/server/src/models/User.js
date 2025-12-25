import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

/**
 * 用户模型
 */
const userSchema = new mongoose.Schema({
  // 用户名
  username: {
    type: String,
    required: [true, '用户名不能为空'],
    unique: true,
    trim: true,
    minlength: [3, '用户名至少3个字符'],
    maxlength: [20, '用户名最多20个字符']
  },
  // 邮箱
  email: {
    type: String,
    required: [true, '邮箱不能为空'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, '请输入有效的邮箱地址']
  },
  // 密码（加密存储）
  password: {
    type: String,
    required: [true, '密码不能为空'],
    minlength: [6, '密码至少6个字符'],
    select: false // 查询时默认不返回密码
  },
  // 昵称
  nickname: {
    type: String,
    default: ''
  },
  // 头像
  avatar: {
    type: String,
    default: ''
  },
  // 个性签名
  bio: {
    type: String,
    default: ''
  },
  // 角色
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  // 学习统计
  stats: {
    // 总学习天数
    totalDays: { type: Number, default: 0 },
    // 连续学习天数
    streakDays: { type: Number, default: 0 },
    // 最后学习日期
    lastStudyDate: { type: Date, default: null },
    // 总学习题目数
    totalQuestions: { type: Number, default: 0 },
    // 已掌握题目数
    masteredQuestions: { type: Number, default: 0 }
  },
  // 账号状态
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
})

// 保存前加密密码
userSchema.pre('save', async function(next) {
  // 只有密码被修改时才加密
  if (!this.isModified('password')) return next()

  try {
    // 生成盐值并加密
    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password, salt)
    next()
  } catch (error) {
    next(error)
  }
})

// 验证密码方法
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password)
}

// 创建索引
userSchema.index({ username: 1 })
userSchema.index({ email: 1 })

const User = mongoose.model('User', userSchema)

export default User
