import mongoose, { Schema, model } from "mongoose";
import { project, teamMember } from "./project.interface";

const projectSchema = new Schema({
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: 'user'
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    dueDate: {
        type: Date,
        required: true,
        validate: {
            validator: function (value: Date) {
                return value.getTime() > Date.now();
            },
            message: "Due date must be in the future"
        }
    },
    file: [{
        type: String,
        required: true
    }],
    status: {
        type: String,
        enum: ['inProgress', 'canceled', 'complete'],
        default: 'inProgress'
    },
}, { timestamps: true, versionKey: false });

export const projectModel = model<project>('project', projectSchema);

const TeamMembersSchema = new Schema({
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "project",
        required: true,
    },
    userId: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "usersRegister",
        required: true,
    }],
}, { timestamps: true, versionKey: false });

export const teamMemberModel = model<teamMember>('teamMember', TeamMembersSchema);


import { projectHistory } from "./project.interface";

const projectHistorySchema = new Schema({
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'project'
    },
    projectName: {
        type: String,
    },
    updates: [
        {
            description: { type: String, required: true },
             updatedDate: { type: String }, // e.g. "2025-08-12"
            updatedTime: { type: String }, // e.g. "14:35:20"
            updatedAt: { type: Date, default: Date.now }
        }
    ]
}, { timestamps: true, versionKey: false });

export const projectHistoryModel = model<projectHistory>('projectsHistory', projectHistorySchema);
