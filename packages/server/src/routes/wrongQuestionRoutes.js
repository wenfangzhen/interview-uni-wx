import express from 'express'
import * as wrongQuestionController from '../controllers/wrongQuestionController.js'
import { authenticate } from '../middleware/auth.js'

const router = express.Router()

// 所有路由都需要认证
router.use(authenticate)

router.post('/wrong-questions', wrongQuestionController.addWrongQuestion)
router.get('/wrong-questions', wrongQuestionController.getWrongQuestions)
router.get('/wrong-questions/stats', wrongQuestionController.getWrongQuestionStats)
router.put('/wrong-questions/:id/correct', wrongQuestionController.markAsCorrected)
router.delete('/wrong-questions/:id', wrongQuestionController.deleteWrongQuestion)

export default router
