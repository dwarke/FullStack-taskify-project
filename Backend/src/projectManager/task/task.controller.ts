import { Request, Response } from "express";
import { taskModel, taskHistoryModel } from "./task.module";
import { createResponse } from "../../responseHandler";
import { projectModel } from "../project/project.module";
const BASE_URL = process.env.BASE_URL;
import { io } from "../../index";
import mongoose from "mongoose";

export const addTask = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user?._id;
        const projectId = req.params.id;  // projectId
        const { title, description, assignee, priority } = req.body;
        const dueDate = new Date(req.body.dueDate);

        if (isNaN(dueDate.getTime()) || dueDate <= new Date()) {
            createResponse(res, 400, false, "Invalid or past due date");
            return;
        };

        const project = await projectModel.findOne({ _id: projectId, createdBy: userId });
        if (!project) {
            createResponse(res, 404, false, "Project does not exist");
            return;
        };

        const projectDueDate = new Date(project.dueDate);

        if (dueDate >= projectDueDate) {
            createResponse(res, 400, false, "Task due date cannot be later than project due date");
            return;
        }

        const imagePaths =
            req.files && Array.isArray(req.files)
                ? req.files.map((file: Express.Multer.File) => file.filename)
                : [];

        const task = new taskModel({ projectId: projectId, title, description, assignee, priority, dueDate, file: imagePaths });
        await task.save();

        // const assigneeUser = await registerModel.findById(assignee);
        // if (assigneeUser?.email) {
        //     await sendTaskAssignmentMail(assigneeUser.email, assigneeUser.name, title, dueDate);
        // }


        io.to(project._id.toString()).emit('taskAssigned', task);
        createResponse(res, 201, true, "Your task added", task);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};

export const deleteTask = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = req.params.id
        const deleteTask = await taskModel.findOneAndDelete({ _id: id });
        createResponse(res, 201, true, "Your task deleted", deleteTask);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};

export const updateTask = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = req.params.id;
        const { title, description, assignee, priority, status } = req.body;

        const taskData = await taskModel.findOne({ _id: id })
        const existingProject = await projectModel.findOne({ _id: taskData?.projectId });
        if (!existingProject) {
            createResponse(res, 404, false, "Project not found");
            return;
        };
        const projectId = existingProject._id
        const imagePaths =
            req.files && Array.isArray(req.files) && req.files.length > 0
                ? req.files.map((file: Express.Multer.File) => file.filename)
                : existingProject.file;

        const task = await taskModel.findOne({ _id: id, assignee: assignee });

        const dueDateObj = new Date(existingProject.dueDate);
        const formattedDueDate = !isNaN(dueDateObj.getTime())
            ? dueDateObj.toISOString()
            : "Invalid Date";
        const now = new Date();
        const historyEntry = {
            description: `
            Updated project - 
            Title: ${existingProject.title} to change ${title}, 
            Description: ${existingProject.description} to change ${title}, 
            DueDate: ${formattedDueDate} to change ${title}, 
            Status: ${existingProject.status} to change ${status}`,
            updatedDate: now.toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "2-digit" }),
            updatedTime: now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true })
        };

        const projectHistory = await taskHistoryModel.findOne({ projectId: id });
        if (projectHistory) {
            await taskHistoryModel.findOneAndUpdate(
                { projectId: existingProject._id, taskId: taskData?._id },
                { $push: { updates: historyEntry } },
                { new: true }
            );
        } else {
            await taskHistoryModel.create({
                projectId: existingProject._id,
                taskId: taskData?._id,
                taskName: taskData?.title,
                updates: [historyEntry]
            });
        };

        if (!task) {
            const updateTask = await taskModel.findOneAndUpdate(
                { _id: id },
                { title, description, $push: { assignee }, priority, file: imagePaths },
                { new: true }
            );
            createResponse(res, 200, true, "Your task updated", updateTask);
            return;
        };

        const updateTask = await taskModel.findOneAndUpdate(
            { _id: id },
            { title, description, priority, file: imagePaths },
            { new: true }
        );

        io.to(projectId.toString()).emit('taskStatusUpdated', updateTask);
        //  io.to(projectId).emit('taskAssigned', task);
        createResponse(res, 200, true, "Your task in updated", updateTask);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};

export const getTask = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = req.params.id
        const task = await taskModel.findById(id)
        if (!task) {
            createResponse(res, 404, false, "Project not found");
            return;
        }
        createResponse(res, 200, true, "Your task", task);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    }
}

export const allTask = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user?._id;
        const projects = await projectModel.aggregate([
            {
                $match: {
                    createdBy: new mongoose.Types.ObjectId(userId), // Only projects created by the user
                },
            },
            {
                $lookup: {
                    from: "tasks", // Task collection
                    localField: "_id",
                    foreignField: "projectId",
                    as: "taskDetails",
                },
            },
            {
                $unwind: "$taskDetails",
            },
            {
                $replaceRoot: {
                    newRoot: "$taskDetails", // Replace project doc with the task doc
                },
            },
        ]);
        createResponse(res, 200, true, "Your task deleted", projects);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    }
}

export const allTeamMember = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user?._id;
        console.log(userId);
        const team = await projectModel.aggregate([
            {
                $lookup: {
                    from: "teammembers", // Join with products collection
                    localField: "_id",
                    foreignField: "projectId",
                    as: "teamDetails"
                }
            },
            // {
            //     $match:{'teamDetails.createdBy': new mongoose.Types.ObjectId(userId)}
            // },
            {
                $unwind: '$teamDetails'
            },
        ]);
        createResponse(res, 200, true, "Your task deleted", team);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};

export const taskHistory = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = req.params.id
        const task = await taskModel.find({ _id: id })
        if (!task) {
            createResponse(res, 400, false, "task are not exist");
            return;
        }
        const taskHistory = await taskHistoryModel.find({ taskId: id });
        console.log("taskHistory-----",taskHistory);
        
        createResponse(res, 200, true, "Task History", taskHistory);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    }
}


