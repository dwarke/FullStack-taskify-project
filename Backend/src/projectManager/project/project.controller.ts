import { Request, Response } from "express";
import { createResponse } from "../../responseHandler";
import { projectModel, teamMemberModel, projectHistoryModel } from "./project.module";
import { registerModel } from "../../authentication/auth.module";
import mongoose from "mongoose";
import { sendMailToTeam } from "./project.middleware";
const BASE_URL = process.env.BASE_URL
import { io } from "../../index";


export const addProject = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user?._id
        const { title, description } = req.body;

        const dueDate = new Date(req.body.dueDate);
        if (isNaN(dueDate.getTime()) || dueDate <= new Date()) {
            createResponse(res, 400, false, "Invalid or past due date");
            return;
        }

        const imagePaths =
            req.files && Array.isArray(req.files)
                ? req.files.map((file: Express.Multer.File) => file.filename)
                : [];


        const project = new projectModel({ createdBy: userId, title, description, dueDate, file: imagePaths });
        await project.save();
        createResponse(res, 200, true, "Your Project added", project);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};

export const deleteProject = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = req.params.id;

        const deleteProject = await projectModel.findOneAndDelete({ _id: id });
        createResponse(res, 200, true, "Your Project deleted", deleteProject);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};

export const updateProject = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = req.params.id;
        const { title, description, dueDate, status } = req.body;
        const existingProject = await projectModel.findById(id);
        if (!existingProject) {
            createResponse(res, 404, false, "Project not found");
            return;
        };
        const projectId = existingProject._id
        const imagePaths =
            req.files && Array.isArray(req.files) && req.files.length > 0
                ? req.files.map((file: Express.Multer.File) => file.filename)
                : existingProject.file;

        const dueDateObj = new Date(existingProject.dueDate);
        const formattedDueDate = !isNaN(dueDateObj.getTime())
            ? dueDateObj.toISOString()
            : "Invalid Date";
            const now = new Date();
        const historyEntry = {
            description: ` 
            Updated project - 
            Title: ${title}, 
            Description: ${description},  
            DueDate: ${formattedDueDate}, 
            Status: ${status}`,
            updatedDate: now.toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "2-digit" }),
            updatedTime: now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true })
        };

        // Save update record to history
        const projectHistory = await projectHistoryModel.findOne({ projectId: id })
        if (projectHistory) {
            await projectHistoryModel.findOneAndUpdate({
                projectId: id,
            },
                {
                    $push: { updates: historyEntry }
                },
                { new: true }
            );

        } else {
            await projectHistoryModel.create({
                projectId: existingProject._id,
                projectName: existingProject.title,
                updates: [historyEntry]
            });
        }

        const updateProject = await projectModel.findOneAndUpdate(
            { _id: id },
            { title, description, dueDate, file: imagePaths, status },
            { new: true }
        );
        io.to(projectId.toString()).emit('projectStatusUpdated', updateProject);
        createResponse(res, 200, true, "Project updated successfully", updateProject);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};

export const allProject = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user?._id

        const allProject = await projectModel.find({ createdBy: userId });
        createResponse(res, 200, true, "All your created Projects", allProject);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    }
}

export const getProject = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = req.params.id
        const userId = req.user?._id
        const project = await projectModel.findById(id)
        console.log("project-----", project);

        createResponse(res, 200, true, "Your created Project", project);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    }
}

//--------------- teamMember ------------ //

export const addTeamMember = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = req.params.id;  // projectId
        const { userId } = req.body;

        const findUser = await registerModel.findOne({ _id: userId });
        if (!findUser) {
            createResponse(res, 404, false, "user are not exist");
            return;
        };
        const project = await projectModel.findOne({ _id: id });
        if (!project) {
            createResponse(res, 404, false, "project are not exist");
            return;
        }
        const teamMember = await teamMemberModel.findOne({ projectId: id });
        if (teamMember) {
            const member = await teamMemberModel.findOne({ userId });
            if (member) {
                createResponse(res, 404, false, "user are already exist");
                return;
            };
            const addUser = await teamMemberModel.findOneAndUpdate(
                { projectId: id },
                { $push: { userId } },
                { new: true }
            );
            createResponse(res, 200, true, "ProjectTeam create successfully", addUser);
            return;
        } else {
            const addUser = new teamMemberModel({ projectId: id, userId });
            await addUser.save();
        }

        const fullTeam = await teamMemberModel.findOne({ projectId: id });
        const userIds = fullTeam?.userId || [];

        const teamUsers = await registerModel.find({ _id: { $in: userIds } });
        const emails = teamUsers.map(user => user.email);

        await sendMailToTeam(emails, "New Team Member Added", `User ${findUser.name} has joined the project team.`);

        createResponse(res, 200, true, "Team member added and mail sent", fullTeam);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};

export const deleteTeamMember = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = req.params.id;  // projectId
        const { userId } = req.body
        const deleteMember = await teamMemberModel.findOne({ _id: id });
        console.log('deleteMember----', deleteMember);

        if (!deleteMember) {
            createResponse(res, 404, false, "projectId are not exist");
            return;
        }
        if (deleteMember) {
            const member = await teamMemberModel.findOneAndUpdate({ _id: id }, { $pull: { userId } }, { new: true });
            createResponse(res, 200, true, "Your teamMember deleted", member);
            return
        }
        const member = await teamMemberModel.findOneAndDelete({ _id: id, userId: [] });
        createResponse(res, 200, true, "Your teamMember deleted", member);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};

export const allUsers = async (req: Request, res: Response): Promise<void> => {
    try {
        const users = await registerModel.find({ role: 'User' });
        createResponse(res, 200, true, "All Users", users);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    }
}

export const allTeams = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user?._id;

        const team = await teamMemberModel.aggregate([
            {
                $lookup: {
                    from: "projects", // Join with products collection
                    localField: "projectId",
                    foreignField: "_id",
                    as: "productDetails"
                }
            },
            {
                $match: { 'productDetails.createdBy': new mongoose.Types.ObjectId(userId) }
            },
            {
                $lookup: {
                    from: "usersregisters", // Join with products collection
                    localField: "userId",
                    foreignField: "_id",
                    as: "userDetails"
                }
            },
            {
                $unwind: '$userDetails'
            },
            {
                $group: {
                    _id: {
                        projectId: '$projectId',
                    },
                    teamMembers: {
                        $push: {
                            id: '$userDetails._id',
                            name: '$userDetails.name',
                            phone: '$userDetails.phone',
                            profile: '$userDetails.profile',
                            gender: '$userDetails.gender',
                            DOB: '$userDetails.DOB',
                            city: '$userDetails.city',
                            state: '$userDetails.state',
                        }
                    }
                }
            },
            {
                $project: {
                    _id: 0,
                    projectId: '$_id.projectId',
                    teamMembers: 1
                }
            }
        ]);
        createResponse(res, 200, true, "All projects team member ", team);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    };
};

export const getProjectTeam = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = req.params.id
        const projectTeam = await teamMemberModel.aggregate([
            {
                $match: {
                    projectId: new mongoose.Types.ObjectId(id)
                }
            },
            {
                $unwind: "$userId",
            },
            {
                $lookup: {
                    from: "usersregisters",
                    localField: "userId",
                    foreignField: "_id",
                    as: "userDetails",
                },
            },
            {
                $unwind: "$userDetails", // Optional: flatten array
            },
            {
                $project: {
                    _id: "$userDetails._id",
                    name: "$userDetails.name",
                },
            },
        ]);
        createResponse(res, 200, true, "Project team members", projectTeam);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    }
}

export const projectHistory = async (req: Request, res: Response): Promise<void> => {
    try {
        const id = req.params.id
        const userId = req.user?._id
        const project = await projectModel.findOne({ _id: id, createdBy: userId });

        if (!project) {
            createResponse(res, 400, false, "projectId are not exist");
            return;
        }
        const projectHistory = await projectHistoryModel.find({ projectId: id })

        createResponse(res, 200, true, "Project History", projectHistory);

    } catch (error) {
        createResponse(res, 500, false, "Failed to fetch User", null, (error as Error).message);
        return;
    }
}

