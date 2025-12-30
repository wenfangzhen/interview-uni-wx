import express from 'express'
import {
  getRecords,
  getRecord,
  createRecord,
  updateRecord,
  deleteRecord,
  getMonthlyStats,
  getCategoryStats,
  getYearlyStats
} from '../controllers/accountingController.js'
import { authenticateToken } from '../middleware/auth.js'

const router = express.Router()

// 所有路由都需要认证
router.use(authenticateToken)

// 记录管理
router.get('/accounting/records', getRecords)
router.get('/accounting/records/:id', getRecord)
router.post('/accounting/records', createRecord)
router.put('/accounting/records/:id', updateRecord)
router.delete('/accounting/records/:id', deleteRecord)

// 统计数据
router.get('/accounting/stats/monthly', getMonthlyStats)
router.get('/accounting/stats/category', getCategoryStats)
router.get('/accounting/stats/yearly', getYearlyStats)

export default router