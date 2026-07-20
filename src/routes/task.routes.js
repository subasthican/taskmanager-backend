import express from 'express';
import { createTask, getTasks, updateTask, deleteTask } from '../controllers/task.controller.js';
import validate from '../middlewares/validate.middleware.js';
import { createTaskSchema, updateTaskSchema } from '../validations/task.validation.js';

const router = express.Router();

router.route('/')
    .get(getTasks)
    .post(validate(createTaskSchema), createTask); 

router.route('/:id')
    .put(validate(updateTaskSchema), updateTask) 
    .delete(deleteTask);

export default router;