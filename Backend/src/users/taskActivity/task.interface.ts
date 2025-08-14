import mongoose from "mongoose";

interface replyComment {
    userId: mongoose.Types.ObjectId,
    comment: string
};

interface Like {
    userId: mongoose.Types.ObjectId;
    emoji: 'smile' | 'heart' | 'strong';
}

export interface comment {
    projectId: mongoose.Types.ObjectId,
    taskId: mongoose.Types.ObjectId,
    userId: mongoose.Types.ObjectId,
    comment: string,
    mentions: string
    like: Like[],
    emoji: string,
    reply: replyComment[]
};