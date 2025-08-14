import mongoose from "mongoose";

export interface project {
    createdBy: mongoose.Types.ObjectId,
    title: string,
    description: string,
    dueDate: string,
    status: 'inProgress' | 'canceled' | 'complete',
    file: string;
};

export interface teamMember {
    projectId: mongoose.Types.ObjectId,
    userId: mongoose.Types.ObjectId[],
};

interface history {
    description: string,
    updatedDate: string,
    updatedTime: string,
    updatedAt: Date
}

export interface projectHistory {
    projectId: mongoose.Types.ObjectId,
     title: string,
    updates: history[]
}