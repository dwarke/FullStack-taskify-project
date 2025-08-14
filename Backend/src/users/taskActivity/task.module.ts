
import mongoose, { Schema, model } from "mongoose";
import { comment } from "./task.interface";

const taskCommentSchema = new Schema({
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'project'
    },
    taskId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'task'
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'usersRegister'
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
        comment: {
            type: String,
        },
    }]
}, { timestamps: true, versionKey: false });

export const commentModel = model<comment>('taskComment', taskCommentSchema);