import express from 'express'
import {
  getAllRecords,
  createRecordForUser,
  updateAnyRecord,
  deleteAnyRecord,
  getAllUsers,
  getUserMonthlyStats,
  getAllUsersStatsOverview
} from '../controllers/adminAccountingController.js'
import { 
  getCategoryStats as getUserCategoryStats,
  getYearlyStats as getUserYearlyStats
} from '../controllers/accountingController.js'
import { authenticateToken, requireAdmin } from '../middleware/auth.js'

const router = express.Router()

// 测试路由（无需认证）
router.get('/admin/test', (req, res) => {
  res.json({
    code: 200,
    message: '管理员路由正常工作',
    data: { timestamp: new Date().toISOString() }
  })
})

// 所有其他路由都需要管理员权限
router.use(authenticateToken)
router.use(requireAdmin)

// 用户管理
router.get('/admin/users', getAllUsers)

// 记录管理
router.get('/admin/accounting/records', getAllRecords)
router.post('/admin/accounting/records', createRecordForUser)
router.put('/admin/accounting/records/:id', updateAnyRecord)
router.delete('/admin/accounting/records/:id', deleteAnyRecord)

// 统计数据
router.get('/admin/accounting/stats/monthly', getUserMonthlyStats)
router.get('/admin/accounting/stats/category', getUserCategoryStats)
router.get('/admin/accounting/stats/yearly', getUserYearlyStats)
router.get('/admin/accounting/stats/overview', getAllUsersStatsOverview)

export default router