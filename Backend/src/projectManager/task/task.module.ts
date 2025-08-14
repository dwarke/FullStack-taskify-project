import { required } from "joi";
import mongoose, { Schema, model } from "mongoose";
import { taskInterFace } from "./task.interface";

const taskSchema = new Schema({
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'project'
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    assignee: [{
        type: String,
        required: true
    }],
    dueDate: {
        type: String,
        required: true,
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
        default: 'medium',
    },
    file: [{
        type: String,
        required: true
    }],
    status: {
        type: String,
        enum: ['toDo', 'inProgress', 'done'],
        default: 'toDo',
    },
},{timestamps:true, versionKey:false})

export const taskModel = model<taskInterFace>('task', taskSchema);


import { taskHistory } from "./task.interface";

const taskHistorySchema = new Schema({
    projectId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'project'
    },
    taskId:{
        type:mongoose.Schema.Types.ObjectId,
        ref: 'task'
    },
    taskName: {
        type: String,
    },
    updates: [
        {
            description: { type: String, required: true },
             updatedDate: { type: String },
            updatedTime: { type: String }, 
            updatedAt: { type: Date, default: Date.now }
        }
    ]
},{timestamps:true, versionKey:false});

export const taskHistoryModel = model<taskHistory>('taskHistory',taskHistorySchema);
