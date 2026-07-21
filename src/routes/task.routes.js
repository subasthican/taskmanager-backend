import express from 'express';
import { createTask, getTasks, updateTask, deleteTask } from '../controllers/task.controller.js';
import validate from '../middlewares/validate.middleware.js';
import { createTaskSchema, updateTaskSchema, searchTask } from '../validations/task.validation.js';
// import { searchTasks } from '../services/task.service.js';

const router = express.Router();

router.route('/')
    .get(getTasks)
    .post(validate(createTaskSchema), createTask);
    
// router.route('/')
//     .get(getTasks)
//     .post(validate(createTaskSchema), createTask); 

// router.post('/search',validate(searchTask),findTask);

router.route('/:id')
    .put(validate(updateTaskSchema), updateTask) 
    .delete(deleteTask);

export default router;