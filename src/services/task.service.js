import Task from '../models/task.model.js';
import { PEROEITY_MAP } from '../config/constants.js';
import { Query } from 'mongoose';

const createTask = async (taskData) => {
    return await Task.create(taskData);
    };

const getAllTasks = async (filterData = {}) => {
    try {

<<<<<<< HEAD
        const {
            search,
            category,
            priority
        } = filterData;


        let query = {};


        // Search filter
        if(search){
            query.$or = [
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
            ];
=======
    const { search, category, priority } = filterData;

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

    const tasks = await Task.find(query);

    return tasks.sort((a, b) => {
        const priorityDiff = PEROEITY_MAP[a.priority] - PEROEITY_MAP[b.priority];

        if (priorityDiff !== 0) {
            return priorityDiff;
>>>>>>> 0640481 (Update task retrieval logic to use request body and enhance filtering capabilities)
        }


        // Category filter
        if(category){
            query.category = category;
        }


        // Priority filter
        if(priority){
            query.priority = priority;
        }


        const tasks = await Task.find(query);


        return tasks.sort((a,b)=>{

            const priorityDiff =
            PEROEITY_MAP[a.priority] -
            PEROEITY_MAP[b.priority];


            if(priorityDiff !== 0){
                return priorityDiff;
            }


            return new Date(a.createdAt) - new Date(b.createdAt);

        });


    } catch(error){
        console.log(error);
    }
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