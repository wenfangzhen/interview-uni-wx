import jwt from 'jsonwebtoken'

/**
 * JWT 认证中间件
 */
export const authenticate = async (req, res, next) => {
  try {
    // 从请求头获取 token
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        code: 401,
        message: '未提供认证令牌',
        data: null
      })
    }

    // 提取 token
    const token = authHeader.substring(7)

    // 验证 token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key')

    // 将用户 ID 添加到请求对象
    req.userId = decoded.userId

    next()
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        code: 401,
        message: '无效的认证令牌',
        data: null
      })
    }

    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        code: 401,
        message: '认证令牌已过期',
        data: null
      })
    }

    return res.status(500).json({
      code: 500,
      message: '认证失败',
      data: null
    })
  }
}

/**
 * 可选认证中间件（token 存在则验证，不存在也放行）
 */
export const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7)
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key')
      req.userId = decoded.userId
    }

    next()
  } catch (error) {
    // 认证失败也继续，但不设置 userId
    next()
  }
}
