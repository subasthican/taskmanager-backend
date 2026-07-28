import Task from '../models/task.model.js';
import { PEROEITY_MAP } from '../config/constants.js';

import { Query, trusted } from 'mongoose';
// import { number } from 'joi';

const createTask = async (taskData) => {
    return await Task.create(taskData);
    };

const getAllTasks = async (filterData = {}) => {

    const { search, category, priority, page = 1 ,limit = 10 } = filterData;

    const query = {};

    if (search) {
        query.$or = [
            {
                title: {
                    $regex: search,
                    $options: "i"
                }
            },
            {
                category: {
                    $regex: search,
                    $options: "i"
                }
            }
        ];
    }

    if (category) {
        query.category = category;
    }

    if (priority) {
        query.priority = priority;
    }

    const skip = (page-1) * limit;

    const tasks = await Task.find(query)
    .skip(Number(skip))
    .limit(Number(limit));

    const total = await Task.countDocuments(query);

    const sortedTasks = tasks.sort((a, b) => {
        const priorityDiff = PEROEITY_MAP[a.priority] - PEROEITY_MAP[b.priority];

        if (priorityDiff !== 0) {
            return priorityDiff;
        }

        return new Date(a.createdAt) - new Date(b.createdAt);
    });

    return{
        success: true,
        data: {
            tasks: sortedTasks,
            pagination: {
                total,
                page: Number(page),
                limit: Number(limit),
                totalPage: Math.ceil(total / limit)
            }
        }
    }
};

const getCompletedTask = async () => {
    return await Task.find({
        completed:true
    }).sort({
        completedAt: -1
    });
    
};

const completeTask = async (taskId) => {
    return await Task.findByIdAndUpdate(
        taskId,
        {
            completed: true,
            completedAt: new Date()
        },
        {
            new: true
        }
    );
};

const undoTask = async (taskId) => {
    return await Task.findByIdAndUpdate(
        taskId,
        {
            completed: false,
            completedAt: null
        },
        {
            new: true
        }
    );
};


const updateTaskById = async (taskId, updateData) => {
    return await Task.findByIdAndUpdate(taskId, updateData, { new: true });
    };

const deleteTaskById = async (taskId) => {
    return await Task.findByIdAndDelete(taskId);
    };

// const searchTasks = async (search) => {

//     if(!search){
//         return await Task.find();
//     }

//     return await Task.find({
//         $or :[
//             {
//                 title:{
//                     $regex: search,
//                     $options: "i"
//                 }
//             },
//             {
//                 category:{
//                     $regex: search,
//                     $options:"i"
//                 }
//             }
//         ]
//     });
// }

export { createTask, getAllTasks, updateTaskById, deleteTaskById ,getCompletedTask,completeTask,undoTask };