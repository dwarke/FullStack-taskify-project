import { Request, Response } from "express";
import { createResponse } from "../../responseHandler";
import { projectModel } from "../project/project.module";
import { taskModel } from "../task/task.module";
import mongoose from "mongoose";

export const dashboard = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user?._id
        const [totalProjects, totalTasks] = await Promise.all([
            await projectModel.find({ createdBy: userId }),
            await projectModel.aggregate([
                {
                    $match : {'createdBy': new mongoose.Types.ObjectId(userId)}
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
                {
                    $group: {
                        _id: {
                            manager: '$createdBy',
                            _id: '$_id'
                        },
                        title: { $first: '$title' },
                        description: { $first: '$description' },
                        dueDate: { $first: '$dueDate' },
                        file: { $first: '$file' },
                        tasks: {
                            $push: {
                                title: '$tasks.title',
                                description: '$tasks.description',
                                dueDate: '$tasks.dueDate',
                                priority: "$tasks.priority",
                                file: '$tasks.file',
                                assignee: '$tasks.assignee'
                            }
                        }
                    }
                },
                {
                    $project: {
                        _id: 0,
                        projectId: '$_id._id',
                        projectManager: '$_id.manager',
                        title: 1,
                        description: 1,
                        dueDate: 1,
                        file: 1,
                        tasks: 1
                    }
                },
            ])
        ]);
        createResponse(res, 200, true, "All Activities", {
            totalProjects: totalProjects.length,
            totalTasks: totalTasks
        });

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};