import asyncHandler from 'express-async-handler';
import * as taskService from '../services/task.service.js';


const createTask = asyncHandler(async (req, res) => {
    const task = await taskService.createTask(req.body);
    res.status(201).json(task);
    });

const getTasks = asyncHandler(async (req, res) => {
    const tasks = await taskService.getAllTasks(req.body);
    res.status(200).json(tasks);
});

// const findTask = asyncHandler(async (req, res) => {
//     const tasks = await taskService.searchTasks(req.body.search);
//     res.status(200).json(tasks);
// });

const updateTask = asyncHandler(async (req, res) => {
    const updatedTask = await taskService.updateTaskById(req.params.id, req.body);
    
    if (!updatedTask) {
        res.status(404);
        throw new Error('Task not found');
    }
    res.status(200).json(updatedTask);
    });

const deleteTask = asyncHandler(async (req, res) => {
    const deletedTask = await taskService.deleteTaskById(req.params.id);
    
    if (!deletedTask) {
        res.status(404);
        throw new Error('Task not found');
    }
    res.status(200).json({ message: 'Task deleted successfully' });
    });

const completeTask = asyncHandler(async(req,res) => {
    const task = await taskService.completeTask(req.params.id);

    if (!task)
    {
        res.status(404);
        throw new Error('Task not found');
    }
    res.status(200).json(task);
})

const undoTask = asyncHandler(async(req,res) => {
    const task = await taskService.undoTask(req.params.id);
    if (!task)
    {
        res.status(404);
        throw new Error('Task not found');
    }
    res.status(200).json(task);
});

const getCompletedTask = asyncHandler(async(req,res) => {
    const tasks = await taskService.getCompletedTask();

    res.status(200).json(tasks);
})



export { createTask, getTasks, updateTask, deleteTask, completeTask, undoTask , getCompletedTask};