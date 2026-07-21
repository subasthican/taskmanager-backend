import Task from '../models/task.model.js';
import { PEROEITY_MAP } from '../config/constants.js';

const createTask = async (taskData) => {
    return await Task.create(taskData);
    };

const getAllTasks = async () => {
    try {
            const tasks = await Task.find();

            return tasks.sort((a,b) => {
                const priortyDiff = PEROEITY_MAP[a.priority] - PEROEITY_MAP[b.priority];
                if(priortyDiff!==0)
                {
                    return priortyDiff;
                }
            return new Date(a.createdAt) - new Date(b.createdAt);
                    
            })
        } catch (error) {
            console.log(error);
    }
    
    };

const updateTaskById = async (taskId, updateData) => {
    return await Task.findByIdAndUpdate(taskId, updateData, { new: true });
    };

const deleteTaskById = async (taskId) => {
    return await Task.findByIdAndDelete(taskId);
    };

const searchTasks = async (search) => {

    if(!search){
        return await Task.find();
    }

    return await Task.find({
        $or :[
            {
                title:{
                    $regex: search,
                    $options: "i"
                }
            },
            {
                category:{
                    $regex: search,
                    $options:"i"
                }
            }
        ]
    });
}

export { createTask, getAllTasks, updateTaskById, deleteTaskById ,searchTasks };