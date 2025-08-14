import mongoose from "mongoose"

export interface taskInterFace {
    projectId: mongoose.Types.ObjectId
    title: string,
    description: string
    assignee: string
    dueDate: string
    priority: string
    file: string
    status: 'toDo' | 'In Progress' | 'Done'
}

interface history {
    description: string,
    updatedDate: string,
    updatedTime: string,
    updatedAt: Date
}

export interface taskHistory {
    projectId: mongoose.Types.ObjectId,
    taskId: mongoose.Types.ObjectId,
    description: history[]
}