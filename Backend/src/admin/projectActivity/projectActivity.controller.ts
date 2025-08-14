import { Request, Response } from "express";
import { createResponse } from "../../responseHandler";
import { projectModel } from "../../projectManager/project/project.module";
import { registerModel } from "../../authentication/auth.module";
import { commentModel } from "../../users/taskActivity/task.module";

export const allProjects = async (req: Request, res: Response): Promise<void> => {
    try {
        const projects = await projectModel.aggregate([
            {
                $lookup: {
                    from: "tasks",
                    localField: "_id",
                    foreignField: "projectId",
                    as: "tasks"
                }
            },
        ]);
        createResponse(res, 200, true, "All projects and Tasks", projects);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    }
}

export const allComments = async (req: Request, res: Response): Promise<void> => {
    try {
        const comment = await commentModel.find({});
        createResponse(res, 200, true, "All comments of tasks", comment);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    }
}

export const allProjectManagers = async (req: Request, res: Response): Promise<void> => {
    try {
        const allProjectManagers = await registerModel.find({ role: 'projectManager' });
        createResponse(res, 200, true, "All ProjectManagers", allProjectManagers);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    }
}

export const allUsers = async (req: Request, res: Response): Promise<void> => {
    try {
        const allUsers = await registerModel.find({ role: 'user' });
        createResponse(res, 200, true, "All Users", allUsers);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    }
}
