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
exports.taskHistory = exports.allTeamMember = exports.allTask = exports.getTask = exports.updateTask = exports.deleteTask = exports.addTask = void 0;
const task_module_1 = require("./task.module");
const responseHandler_1 = require("../../responseHandler");
const project_module_1 = require("../project/project.module");
const BASE_URL = process.env.BASE_URL;
const index_1 = require("../../index");
const mongoose_1 = __importDefault(require("mongoose"));
const addTask = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
        const projectId = req.params.id;
        const { title, description, assignee, priority } = req.body;
        const dueDate = new Date(req.body.dueDate);
        if (isNaN(dueDate.getTime()) || dueDate <= new Date()) {
            (0, responseHandler_1.createResponse)(res, 400, false, "Invalid or past due date");
            return;
        }
        ;
        const project = yield project_module_1.projectModel.findOne({ _id: projectId, createdBy: userId });
        if (!project) {
            (0, responseHandler_1.createResponse)(res, 404, false, "Project does not exist");
            return;
        }
        ;
        const projectDueDate = new Date(project.dueDate);
        if (dueDate >= projectDueDate) {
            (0, responseHandler_1.createResponse)(res, 400, false, "Task due date cannot be later than project due date");
            return;
        }
        const imagePaths = req.files && Array.isArray(req.files)
            ? req.files.map((file) => file.filename)
            : [];
        const task = new task_module_1.taskModel({ projectId: projectId, title, description, assignee, priority, dueDate, file: imagePaths });
        yield task.save();
        index_1.io.to(project._id.toString()).emit('taskAssigned', task);
        (0, responseHandler_1.createResponse)(res, 201, true, "Your task added", task);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
    ;
});
exports.addTask = addTask;
const deleteTask = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.id;
        const deleteTask = yield task_module_1.taskModel.findOneAndDelete({ _id: id });
        (0, responseHandler_1.createResponse)(res, 201, true, "Your task deleted", deleteTask);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
    ;
});
exports.deleteTask = deleteTask;
const updateTask = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.id;
        const { title, description, assignee, priority, status } = req.body;
        const taskData = yield task_module_1.taskModel.findOne({ _id: id });
        const existingProject = yield project_module_1.projectModel.findOne({ _id: taskData === null || taskData === void 0 ? void 0 : taskData.projectId });
        if (!existingProject) {
            (0, responseHandler_1.createResponse)(res, 404, false, "Project not found");
            return;
        }
        ;
        const projectId = existingProject._id;
        const imagePaths = req.files && Array.isArray(req.files) && req.files.length > 0
            ? req.files.map((file) => file.filename)
            : existingProject.file;
        const task = yield task_module_1.taskModel.findOne({ _id: id, assignee: assignee });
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
        const projectHistory = yield task_module_1.taskHistoryModel.findOne({ projectId: id });
        if (projectHistory) {
            yield task_module_1.taskHistoryModel.findOneAndUpdate({ projectId: existingProject._id, taskId: taskData === null || taskData === void 0 ? void 0 : taskData._id }, { $push: { updates: historyEntry } }, { new: true });
        }
        else {
            yield task_module_1.taskHistoryModel.create({
                projectId: existingProject._id,
                taskId: taskData === null || taskData === void 0 ? void 0 : taskData._id,
                taskName: taskData === null || taskData === void 0 ? void 0 : taskData.title,
                updates: [historyEntry]
            });
        }
        ;
        if (!task) {
            const updateTask = yield task_module_1.taskModel.findOneAndUpdate({ _id: id }, { title, description, $push: { assignee }, priority, file: imagePaths }, { new: true });
            (0, responseHandler_1.createResponse)(res, 200, true, "Your task updated", updateTask);
            return;
        }
        ;
        const updateTask = yield task_module_1.taskModel.findOneAndUpdate({ _id: id }, { title, description, priority, file: imagePaths }, { new: true });
        index_1.io.to(projectId.toString()).emit('taskStatusUpdated', updateTask);
        (0, responseHandler_1.createResponse)(res, 200, true, "Your task in updated", updateTask);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
    ;
});
exports.updateTask = updateTask;
const getTask = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.id;
        const task = yield task_module_1.taskModel.findById(id);
        if (!task) {
            (0, responseHandler_1.createResponse)(res, 404, false, "Project not found");
            return;
        }
        (0, responseHandler_1.createResponse)(res, 200, true, "Your task", task);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
});
exports.getTask = getTask;
const allTask = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
        const projects = yield project_module_1.projectModel.aggregate([
            {
                $match: {
                    createdBy: new mongoose_1.default.Types.ObjectId(userId),
                },
            },
            {
                $lookup: {
                    from: "tasks",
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
                    newRoot: "$taskDetails",
                },
            },
        ]);
        (0, responseHandler_1.createResponse)(res, 200, true, "Your task deleted", projects);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
});
exports.allTask = allTask;
const allTeamMember = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
        console.log(userId);
        const team = yield project_module_1.projectModel.aggregate([
            {
                $lookup: {
                    from: "teammembers",
                    localField: "_id",
                    foreignField: "projectId",
                    as: "teamDetails"
                }
            },
            {
                $unwind: '$teamDetails'
            },
        ]);
        (0, responseHandler_1.createResponse)(res, 200, true, "Your task deleted", team);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
    ;
});
exports.allTeamMember = allTeamMember;
const taskHistory = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.id;
        const task = yield task_module_1.taskModel.find({ _id: id });
        if (!task) {
            (0, responseHandler_1.createResponse)(res, 400, false, "task are not exist");
            return;
        }
        const taskHistory = yield task_module_1.taskHistoryModel.find({ taskId: id });
        console.log("taskHistory-----", taskHistory);
        (0, responseHandler_1.createResponse)(res, 200, true, "Task History", taskHistory);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
});
exports.taskHistory = taskHistory;
//# sourceMappingURL=task.controller.js.map