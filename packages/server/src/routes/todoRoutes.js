import express from 'express'
import * as todoController from '../controllers/todoController.js'

const router = express.Router()

router.get('/todos', todoController.getTodos)
router.post('/todos', todoController.createTodo)
router.put('/todos/:id', todoController.updateTodo)
router.put('/todos/:id/toggle', todoController.toggleTodoStatus)
router.delete('/todos/:id', todoController.deleteTodo)

export default router
