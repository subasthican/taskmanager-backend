import express from 'express';
import { createTask, getTasks, updateTask, deleteTask, completeTask, undoTask, getCompletedTask  } from '../controllers/task.controller.js';
import validate from '../middlewares/validate.middleware.js';
import { createTaskSchema, updateTaskSchema, searchTask } from '../validations/task.validation.js';

// import { searchTasks } from '../services/task.service.js';

const router = express.Router();

router.post('/list',getTasks);
router.post('/',validate(createTaskSchema),createTask)

router.get('/completed',getCompletedTask);

router.route('/:id')
    .put(validate(updateTaskSchema), updateTask) 
    .delete(deleteTask);

    router.put('/:id/complete',completeTask);
    router.put('/:id/undo',undoTask);

export default router;