import express from 'express'
import * as diaryController from '../controllers/diaryController.js'

const router = express.Router()

router.get('/diaries', diaryController.getDiaries)
router.get('/diaries/date', diaryController.getDiaryByDate)
router.get('/diaries/:id', diaryController.getDiaryById)
router.post('/diaries', diaryController.createDiary)
router.put('/diaries/:id', diaryController.updateDiary)
router.delete('/diaries/:id', diaryController.deleteDiary)

export default router
