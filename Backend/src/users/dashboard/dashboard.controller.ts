import { Request, Response } from "express";

import { createResponse } from "../../responseHandler";
import { taskModel } from "../../projectManager/task/task.module";
import { registerModel } from "../../authentication/auth.module";
import { projectModel, teamMemberModel } from "../../projectManager/project/project.module";
import { commentModel } from "../taskActivity/task.module";
import mongoose from "mongoose";


export const dashboard = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user?._id;
        console.log(userId);

        const task = await teamMemberModel.find({ userId });
        console.log("task----", task);
        const { status, dueDate, priority } = req.body || {}
        const matchConditions: any = {};
        if (status) matchConditions['tasks.status'] = status;
        if (dueDate) matchConditions['tasks.dueDate'] = dueDate;
        if (priority) matchConditions['tasks.priority'] = priority;

        const [totalTasks, totalProjects, upcomingTasks] = await Promise.all([
            await taskModel.find({ assignee: userId }),
            await teamMemberModel.find({ userId, }),
            await projectModel.aggregate([
                {
                    $lookup: {
                        from: "teammembers",
                        localField: "_id",
                        foreignField: "projectId",
                        as: "teams"
                    }
                },
                {
                    $match: { "teams.userId": new mongoose.Types.ObjectId(userId) }
                },
                {
                    $lookup: {
                        from: "tasks",
                        localField: "_id",
                        foreignField: "projectId",
                        as: "tasks"
                    }
                },
                {
                    $unwind: '$tasks'
                },
                ...(Object.keys(matchConditions).length
                    ? [{ $match: matchConditions }]
                    : []),
                {
                    $group: {
                        _id: '$_id',
                        projectName: { $first: '$title' },
                        tasks: {
                            $push: {
                                taskName: '$tasks.title',
                                description: '$tasks.description',
                                dueDate: '$tasks.dueDate',
                                priority: '$tasks.priority',
                                file: '$tasks.file',
                                status: '$tasks.status',
                            }
                        }
                    }
                },
                {
                    $project: {
                        _id: 0,
                        projectId: '$_id',
                        projectName: 1,
                        tasks: 1
                    }
                }
            ]),
            // await taskModel.find({
            //     assignee: userId,
            //     dueDate: { $gte: new Date() } // Only future or today's tasks
            // }).sort({ dueDate: 1 }) // Earliest first
            // .select('title dueDate priority status')
        ]);

        createResponse(res, 200, true, "All Activities", {
            totalProjects: totalProjects.length,
            totalTasks: totalTasks.length,
            // taskDeadlines,
            upcomingTasks
        });

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};