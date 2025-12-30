import express from 'express'
import * as questionController from '../controllers/questionController.js'

const router = express.Router()

// 题目查询路由
router.get('/questions', questionController.getQuestions)
router.get('/questions/random', questionController.getRandomQuestions)
router.get('/questions/random/category', questionController.getRandomQuestionsByCategory)
router.get('/questions/collected', questionController.getCollectedQuestions)
router.get('/questions/mastered', questionController.getMasteredQuestions)
router.get('/questions/noted', questionController.getNotedQuestions)
router.get('/questions/:id', questionController.getQuestionById)

// 题目状态更新
router.put('/questions/:id/status', questionController.updateQuestionStatus)

// 题目管理路由（后台）
router.post('/questions', questionController.createQuestion)
router.put('/questions/:id', questionController.updateQuestion)
router.delete('/questions/:id', questionController.deleteQuestion)

// 分类路由
router.get('/categories', questionController.getCategories)

// 统计路由
router.get('/stats', questionController.getStats)

export default router
