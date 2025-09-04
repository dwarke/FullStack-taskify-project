
import mongoose, { Schema, model } from "mongoose";
import { comment } from "./task.interface";

const taskCommentSchema = new Schema({
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'project'
    },
    projectName: {
            type: String,
        },
    taskId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'task'
    },
    taskName: {
            type: String,
        },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'usersRegister'
    },
    userName: {
            type: String,
        },
    comment: {
        type: String,
    },
    mentions: [{
        type: String,
        required: true
    }],
    like: [{
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'usersRegister',
            required: true
        },
        userName: {
            type: String,
        },
        emoji: {
            type: String,
            enum: ['smile', 'heart', 'strong'],
            required: true
        }
    }],
    reply: [{
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'usersRegister'
        },
        userName: {
            type: String,
        },
        comment: {
            type: String,
        },
    }]
}, { timestamps: true, versionKey: false });

export const commentModel = model<comment>('taskComment', taskCommentSchema);