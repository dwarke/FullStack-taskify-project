"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectHistory = exports.getProjectTeam = exports.allTeams = exports.allUsers = exports.deleteTeamMember = exports.addTeamMember = exports.getProject = exports.allProject = exports.updateProject = exports.deleteProject = exports.addProject = void 0;
const responseHandler_1 = require("../../responseHandler");
const project_module_1 = require("./project.module");
const auth_module_1 = require("../../authentication/auth.module");
const mongoose_1 = __importDefault(require("mongoose"));
const project_middleware_1 = require("./project.middleware");
const BASE_URL = process.env.BASE_URL;
const index_1 = require("../../index");
const addProject = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
        const { title, description } = req.body;
        const dueDate = new Date(req.body.dueDate);
        if (isNaN(dueDate.getTime()) || dueDate <= new Date()) {
            (0, responseHandler_1.createResponse)(res, 400, false, "Invalid or past due date");
            return;
        }
        const imagePaths = req.files && Array.isArray(req.files)
            ? req.files.map((file) => file.filename)
            : [];
        const project = new project_module_1.projectModel({ createdBy: userId, title, description, dueDate, file: imagePaths });
        yield project.save();
        (0, responseHandler_1.createResponse)(res, 200, true, "Your Project added", project);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
    ;
});
exports.addProject = addProject;
const deleteProject = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.id;
        const deleteProject = yield project_module_1.projectModel.findOneAndDelete({ _id: id });
        (0, responseHandler_1.createResponse)(res, 200, true, "Your Project deleted", deleteProject);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
    ;
});
exports.deleteProject = deleteProject;
const updateProject = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.id;
        const { title, description, dueDate, status } = req.body;
        const existingProject = yield project_module_1.projectModel.findById(id);
        if (!existingProject) {
            (0, responseHandler_1.createResponse)(res, 404, false, "Project not found");
            return;
        }
        ;
        const projectId = existingProject._id;
        const imagePaths = req.files && Array.isArray(req.files) && req.files.length > 0
            ? req.files.map((file) => file.filename)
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
        const projectHistory = yield project_module_1.projectHistoryModel.findOne({ projectId: id });
        if (projectHistory) {
            yield project_module_1.projectHistoryModel.findOneAndUpdate({
                projectId: id,
            }, {
                $push: { updates: historyEntry }
            }, { new: true });
        }
        else {
            yield project_module_1.projectHistoryModel.create({
                projectId: existingProject._id,
                projectName: existingProject.title,
                updates: [historyEntry]
            });
        }
        const updateProject = yield project_module_1.projectModel.findOneAndUpdate({ _id: id }, { title, description, dueDate, file: imagePaths, status }, { new: true });
        index_1.io.to(projectId.toString()).emit('projectStatusUpdated', updateProject);
        (0, responseHandler_1.createResponse)(res, 200, true, "Project updated successfully", updateProject);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
    ;
});
exports.updateProject = updateProject;
const allProject = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
        const allProject = yield project_module_1.projectModel.find({ createdBy: userId });
        (0, responseHandler_1.createResponse)(res, 200, true, "All your created Projects", allProject);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
});
exports.allProject = allProject;
const getProject = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const id = req.params.id;
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
        const project = yield project_module_1.projectModel.findById(id);
        console.log("project-----", project);
        (0, responseHandler_1.createResponse)(res, 200, true, "Your created Project", project);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
});
exports.getProject = getProject;
const addTeamMember = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.id;
        const { userId } = req.body;
        const findUser = yield auth_module_1.registerModel.findOne({ _id: userId });
        if (!findUser) {
            (0, responseHandler_1.createResponse)(res, 404, false, "user are not exist");
            return;
        }
        ;
        const project = yield project_module_1.projectModel.findOne({ _id: id });
        if (!project) {
            (0, responseHandler_1.createResponse)(res, 404, false, "project are not exist");
            return;
        }
        const teamMember = yield project_module_1.teamMemberModel.findOne({ projectId: id });
        if (teamMember) {
            const member = yield project_module_1.teamMemberModel.findOne({ userId });
            if (member) {
                (0, responseHandler_1.createResponse)(res, 404, false, "user are already exist");
                return;
            }
            ;
            const addUser = yield project_module_1.teamMemberModel.findOneAndUpdate({ projectId: id }, { $push: { userId } }, { new: true });
            (0, responseHandler_1.createResponse)(res, 200, true, "ProjectTeam create successfully", addUser);
            return;
        }
        else {
            const addUser = new project_module_1.teamMemberModel({ projectId: id, userId });
            yield addUser.save();
        }
        const fullTeam = yield project_module_1.teamMemberModel.findOne({ projectId: id });
        const userIds = (fullTeam === null || fullTeam === void 0 ? void 0 : fullTeam.userId) || [];
        const teamUsers = yield auth_module_1.registerModel.find({ _id: { $in: userIds } });
        const emails = teamUsers.map(user => user.email);
        yield (0, project_middleware_1.sendMailToTeam)(emails, "New Team Member Added", `User ${findUser.name} has joined the project team.`);
        (0, responseHandler_1.createResponse)(res, 200, true, "Team member added and mail sent", fullTeam);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
    ;
});
exports.addTeamMember = addTeamMember;
const deleteTeamMember = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.id;
        const { userId } = req.body;
        const deleteMember = yield project_module_1.teamMemberModel.findOne({ _id: id });
        console.log('deleteMember----', deleteMember);
        if (!deleteMember) {
            (0, responseHandler_1.createResponse)(res, 404, false, "projectId are not exist");
            return;
        }
        if (deleteMember) {
            const member = yield project_module_1.teamMemberModel.findOneAndUpdate({ _id: id }, { $pull: { userId } }, { new: true });
            (0, responseHandler_1.createResponse)(res, 200, true, "Your teamMember deleted", member);
            return;
        }
        const member = yield project_module_1.teamMemberModel.findOneAndDelete({ _id: id, userId: [] });
        (0, responseHandler_1.createResponse)(res, 200, true, "Your teamMember deleted", member);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
    ;
});
exports.deleteTeamMember = deleteTeamMember;
const allUsers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const users = yield auth_module_1.registerModel.find({ role: 'User' });
        (0, responseHandler_1.createResponse)(res, 200, true, "All Users", users);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
});
exports.allUsers = allUsers;
const allTeams = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
        const team = yield project_module_1.teamMemberModel.aggregate([
            {
                $lookup: {
                    from: "projects",
                    localField: "projectId",
                    foreignField: "_id",
                    as: "productDetails"
                }
            },
            {
                $match: { 'productDetails.createdBy': new mongoose_1.default.Types.ObjectId(userId) }
            },
            {
                $lookup: {
                    from: "usersregisters",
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
        (0, responseHandler_1.createResponse)(res, 200, true, "All projects team member ", team);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
    ;
});
exports.allTeams = allTeams;
const getProjectTeam = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.id;
        const projectTeam = yield project_module_1.teamMemberModel.aggregate([
            {
                $match: {
                    projectId: new mongoose_1.default.Types.ObjectId(id)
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
                $unwind: "$userDetails",
            },
            {
                $project: {
                    _id: "$userDetails._id",
                    name: "$userDetails.name",
                },
            },
        ]);
        (0, responseHandler_1.createResponse)(res, 200, true, "Project team members", projectTeam);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
});
exports.getProjectTeam = getProjectTeam;
const projectHistory = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const id = req.params.id;
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
        const project = yield project_module_1.projectModel.findOne({ _id: id, createdBy: userId });
        if (!project) {
            (0, responseHandler_1.createResponse)(res, 400, false, "projectId are not exist");
            return;
        }
        const projectHistory = yield project_module_1.projectHistoryModel.find({ projectId: id });
        (0, responseHandler_1.createResponse)(res, 200, true, "Project History", projectHistory);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
});
exports.projectHistory = projectHistory;
//# sourceMappingURL=project.controller.js.map