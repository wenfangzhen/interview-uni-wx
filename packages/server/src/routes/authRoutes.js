import express from 'express'
import * as authController from '../controllers/authController.js'
import { authenticate } from '../middleware/auth.js'

const router = express.Router()

// 公开路由
router.post('/register', authController.register)
router.post('/login', authController.login)

// 需要认证的路由
router.get('/me', authenticate, authController.getCurrentUser)
router.put('/profile', authenticate, authController.updateProfile)
router.put('/password', authenticate, authController.changePassword)

export default router
