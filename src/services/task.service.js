import Task from '../models/task.model.js';
import { PEROEITY_MAP } from '../config/constants.js';

const createTask = async (taskData) => {
    return await Task.create(taskData);
    };

const getAllTasks = async (filterData = {}) => {

    const { search } = filterData;

    let tasks;

    if(search){
        tasks = await Task.find({
            $or:[
                {
                    title:{
                        $regex: search,
                        $options:"i"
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
    else{
        tasks = await Task.find();
    }

    return tasks.sort((a,b)=>{
        const priorityDiff = PEROEITY_MAP[a.priority] - PEROEITY_MAP[b.priority];

        if(priorityDiff !== 0){
            return priorityDiff;
        }

        return new Date(a.createdAt) - new Date(b.createdAt);
    });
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

export { createTask, getAllTasks, updateTaskById, deleteTaskById  };