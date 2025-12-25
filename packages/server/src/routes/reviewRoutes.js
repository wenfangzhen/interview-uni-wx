import express from 'express'
import * as reviewController from '../controllers/reviewController.js'
import { authenticate } from '../middleware/auth.js'

const router = express.Router()

// 所有路由都需要认证
router.use(authenticate)

router.post('/reviews', reviewController.createReviewSchedule)
router.get('/reviews/today', reviewController.getTodayReviews)
router.get('/reviews', reviewController.getAllReviewSchedules)
router.get('/reviews/stats', reviewController.getReviewStats)
router.put('/reviews/:scheduleId/complete', reviewController.completeReview)

export default router
