import mongoose from 'mongoose';
import { PEROEITY } from '../config/constants.js';


const taskSchema = new mongoose.Schema(
    {
        title: {
        type: String,
        required: [true, 'Task title is required'],
        trim: true,
        },
        completed: {
        type: Boolean,
        default: false,
        },
        category: { type: String, default: 'General' },
        priority: {
            type: String,
            enum:Object.values(PEROEITY),
            default: PEROEITY.MEDIUM
        },
        completedAt: {
            type: Date,
            default: null
        },
    },
    {
        timestamps: true,
    }
    );

export default mongoose.model('Task', taskSchema);