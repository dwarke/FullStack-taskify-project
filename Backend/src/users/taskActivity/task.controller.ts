import { Request, Response } from "express";
import { createResponse } from "../../responseHandler";
import { taskModel } from "../../projectManager/task/task.module";
import { commentModel } from "./task.module";
import { projectModel, teamMemberModel } from "../../projectManager/project/project.module";
import mongoose from "mongoose";
import { io } from "../..";



export const allTasks = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user?._id;
        const project = await projectModel.findOne({ createdBy: userId })
        const tasks = await taskModel.find({ projectId: project?._id });
        createResponse(res, 200, true, "all Tasks", tasks);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};

export const updateTaskStatus = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = req.params.id;
        const userId = req.user?._id;
        console.log("userId-----", userId)
        const { status } = req.body;
        const teamMember = await taskModel.findOne({ _id:id, assignee: userId });
        console.log("teamMember----", teamMember);
        
        if (!teamMember) {
            createResponse(res, 404, false, "this not your task");
            return;
        };
        const  projectId = teamMember.projectId;
         
        const updateProject = await taskModel.findOneAndUpdate({ _id: id, assignee: userId }, { status }, { new: true });
        io.to(projectId.toString()).emit('taskStatusUpdated', updateProject);
        createResponse(res, 200, true, `task is ${status}`, updateProject);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};

export const addComment = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = req.params.id;  // projectId
        const userId = req.user?._id;
        const { comment } = req.body
        const taskComment = await commentModel.findOne({ userId, taskId: id });
        const task = await taskModel.findOne({ _id: id })
        if (!task) {
            createResponse(res, 404, false, "Task not Exist");
            return;
        }
        const teamMember = await teamMemberModel.findOne({ projectId: task.projectId });
        const user = teamMember?.userId.includes(new mongoose.Types.ObjectId(userId));
        if (!comment && user === false) {
            createResponse(res, 404, false, "this not your task");
            return;
        };
        if (taskComment) {
            const updateComment = await commentModel.findOneAndUpdate(
                { userId, taskId: id },
                { comment, mentions: teamMember?.userId },
                { new: true }
            );
            createResponse(res, 200, true, "Add task comments", updateComment);
            return
        }
        const updateComment = new commentModel({ userId, taskId: id, projectId: task.projectId, comment, mentions: teamMember?.userId })
        await updateComment.save();
        createResponse(res, 200, true, "Add task comments", updateComment);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};

export const likeComment = async (req: Request, res: Response): Promise<void> => {
    try {
        const commentId = req.params.id;
        const userIdRaw = req.user?._id;

        if (!userIdRaw) {
            createResponse(res, 401, false, "Unauthorized: userId is missing");
            return;
        }; 

        const userId = new mongoose.Types.ObjectId(userIdRaw);
        const { emoji } = req.body;

        const comment = await commentModel.findById(commentId);
        if (!comment) {
            createResponse(res, 404, false, "Comment not found");
            return;
        };

        // Find existing like from user
        const existingLikeIndex = comment.like.findIndex((like: any) =>
            like.userId.toString() === userId.toString()
        );

        if (existingLikeIndex !== -1) {
            // Update emoji if different
            if (comment.like[existingLikeIndex].emoji !== emoji) {
                comment.like[existingLikeIndex].emoji = emoji;
            } else {
                // If same emoji clicked again, remove the like (toggle off)
                comment.like.splice(existingLikeIndex, 1);
            }
        } else {
            // Add new like
            comment.like.push({ userId, emoji });
        }
        await comment.save();

        // Count emojis
        const emojiCounts = comment.like.reduce((acc: Record<string, number>, curr: any) => {
            acc[curr.emoji] = (acc[curr.emoji] || 0) + 1;
            return acc;
        }, {});

        createResponse(res, 200, true, "Reaction updated", {
            emojiCounts,
            likes: comment.like.length
        });

    } catch (error) {
        createResponse(res, 500, false, "Error processing like", null, (error as Error).message);
        return
    }
};

export const replyComment = async (req: Request, res: Response): Promise<void> => {
    try {
        const commentId = req.params.id; // main comment's ID
        const userId = req.user?._id; // assumed from auth middleware
        const { comment } = req.body;

        if (!comment) {
            createResponse(res, 400, false, "Reply comment is required");
            return;
        }
        const reply = {
            userId,
            comment,
        };
        const updatedComment = await commentModel.findByIdAndUpdate(
            commentId,
            { $push: { reply: reply } },
            { new: true }
        ).populate('reply.userId', 'name'); // optional population

        if (!updatedComment) {
            createResponse(res, 404, false, "Comment not found");
            return;
        }
        createResponse(res, 200, true, "Reply added", updatedComment.reply);

    } catch (error) {
        createResponse(res, 500, false, "Error processing like", null, (error as Error).message);
        return
    };
};


export const showAllComment = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = req.params.id;
        const userId = req.user?._id;
        const taskComment = await commentModel.find({});
        createResponse(res, 200, true, "All task comments", taskComment);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};





