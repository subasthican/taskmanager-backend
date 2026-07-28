import Joi from 'joi';

const createTaskSchema = Joi.object({
    title: Joi.string().min(3).max(100).required().messages({
        'string.base': 'Title should be a type of text',
        'string.empty': 'Title cannot be an empty field',
        'string.min': 'Title should have a minimum length of 3',
        'any.required': 'Title is a required field'
    }),
    completed: Joi.boolean(),
    category: Joi.string().required(),
    priority: Joi.string().required()
    });

const updateTaskSchema = Joi.object({
    title: Joi.string().min(1).max(100),
    completed: Joi.boolean(),
    category: Joi.string().optional(),
    priority: Joi.string().optional(),
    completedAt: Joi.date().allow(null),
    }).min(1); 
    
const searchTask = Joi.object({
    search: Joi.string().allow('').optional()
})
export { createTaskSchema, updateTaskSchema ,searchTask };