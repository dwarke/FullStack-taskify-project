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
exports.allProjectUsers = exports.allProjects = exports.getProject = exports.showAllComment = exports.replyComment = exports.likeComment = exports.addComment = exports.updateTaskStatus = exports.allTasks = void 0;
const responseHandler_1 = require("../../responseHandler");
const task_module_1 = require("../../projectManager/task/task.module");
const task_module_2 = require("./task.module");
const project_module_1 = require("../../projectManager/project/project.module");
const mongoose_1 = __importDefault(require("mongoose"));
const __1 = require("../..");
const allTasks = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
        const tasks = yield task_module_1.taskModel.find({ assignee: userId });
        (0, responseHandler_1.createResponse)(res, 200, true, "all Tasks", tasks);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
    ;
});
exports.allTasks = allTasks;
const updateTaskStatus = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const id = req.params.id;
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
        console.log("userId-----", userId);
        const { status } = req.body;
        const teamMember = yield task_module_1.taskModel.findOne({ _id: id, assignee: userId });
        console.log("teamMember----", teamMember);
        if (!teamMember) {
            (0, responseHandler_1.createResponse)(res, 404, false, "this not your task");
            return;
        }
        ;
        const imagePaths = req.files && Array.isArray(req.files) && req.files.length > 0
            ? req.files.map((file) => file.filename)
            : teamMember.file;
        const projectId = teamMember.projectId;
        const updateProject = yield task_module_1.taskModel.findOneAndUpdate({ _id: id, assignee: userId }, { status, file: imagePaths }, { new: true });
        __1.io.to(projectId.toString()).emit('taskStatusUpdated', updateProject);
        (0, responseHandler_1.createResponse)(res, 200, true, `task is ${status}`, updateProject);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
    ;
});
exports.updateTaskStatus = updateTaskStatus;
const addComment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const id = req.params.id;
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
        const { comment } = req.body;
        const taskComment = yield task_module_2.commentModel.findOne({ userId, taskId: id });
        const task = yield task_module_1.taskModel.findOne({ _id: id });
        if (!task) {
            (0, responseHandler_1.createResponse)(res, 404, false, "Task not Exist");
            return;
        }
        const teamMember = yield project_module_1.teamMemberModel.findOne({ projectId: task.projectId });
        const user = teamMember === null || teamMember === void 0 ? void 0 : teamMember.userId.includes(new mongoose_1.default.Types.ObjectId(userId));
        if (!comment && user === false) {
            (0, responseHandler_1.createResponse)(res, 404, false, "this not your task");
            return;
        }
        ;
        if (taskComment) {
            const updateComment = yield task_module_2.commentModel.findOneAndUpdate({ userId, taskId: id }, { comment, mentions: teamMember === null || teamMember === void 0 ? void 0 : teamMember.userId }, { new: true });
            (0, responseHandler_1.createResponse)(res, 200, true, "Add task comments", updateComment);
            return;
        }
        const updateComment = new task_module_2.commentModel({ userId, taskId: id, projectId: task.projectId, comment, mentions: teamMember === null || teamMember === void 0 ? void 0 : teamMember.userId });
        yield updateComment.save();
        (0, responseHandler_1.createResponse)(res, 200, true, "Add task comments", updateComment);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
    ;
});
exports.addComment = addComment;
const likeComment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const commentId = req.params.id;
        const userIdRaw = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
        if (!userIdRaw) {
            (0, responseHandler_1.createResponse)(res, 401, false, "Unauthorized: userId is missing");
            return;
        }
        ;
        const userId = new mongoose_1.default.Types.ObjectId(userIdRaw);
        const { emoji } = req.body;
        const comment = yield task_module_2.commentModel.findById(commentId);
        if (!comment) {
            (0, responseHandler_1.createResponse)(res, 404, false, "Comment not found");
            return;
        }
        ;
        const existingLikeIndex = comment.like.findIndex((like) => like.userId.toString() === userId.toString());
        if (existingLikeIndex !== -1) {
            if (comment.like[existingLikeIndex].emoji !== emoji) {
                comment.like[existingLikeIndex].emoji = emoji;
            }
            else {
                comment.like.splice(existingLikeIndex, 1);
            }
        }
        else {
            comment.like.push({ userId, emoji });
        }
        yield comment.save();
        const emojiCounts = comment.like.reduce((acc, curr) => {
            acc[curr.emoji] = (acc[curr.emoji] || 0) + 1;
            return acc;
        }, {});
        (0, responseHandler_1.createResponse)(res, 200, true, "Reaction updated", {
            emojiCounts,
            likes: comment.like.length
        });
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Error processing like", null, error.message);
        return;
    }
});
exports.likeComment = likeComment;
const replyComment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const commentId = req.params.id;
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
        const { comment } = req.body;
        if (!comment) {
            (0, responseHandler_1.createResponse)(res, 400, false, "Reply comment is required");
            return;
        }
        const reply = {
            userId,
            comment,
        };
        const updatedComment = yield task_module_2.commentModel.findByIdAndUpdate(commentId, { $push: { reply: reply } }, { new: true }).populate('reply.userId', 'name');
        if (!updatedComment) {
            (0, responseHandler_1.createResponse)(res, 404, false, "Comment not found");
            return;
        }
        (0, responseHandler_1.createResponse)(res, 200, true, "Reply added", updatedComment.reply);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Error processing like", null, error.message);
        return;
    }
    ;
});
exports.replyComment = replyComment;
const showAllComment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const id = req.params.id;
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
        const taskComment = yield task_module_2.commentModel.find({});
        (0, responseHandler_1.createResponse)(res, 200, true, "All task comments", taskComment);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
    ;
});
exports.showAllComment = showAllComment;
const getProject = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.id;
        const task = yield task_module_1.taskModel.findOne({ _id: id });
        if (!task) {
            (0, responseHandler_1.createResponse)(res, 404, false, "task not found");
            return;
        }
        const project = yield project_module_1.projectModel.findOne({ _id: task.projectId });
        (0, responseHandler_1.createResponse)(res, 200, true, "project details", project);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
});
exports.getProject = getProject;
const allProjects = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.user._id;
        const task = yield task_module_1.taskModel.find({ assignee: userId });
        const project = yield project_module_1.projectModel.find({ _id: task.map((p) => p.projectId) });
        console.log("project--------", project);
        (0, responseHandler_1.createResponse)(res, 200, true, "project details", project);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
});
exports.allProjects = allProjects;
const allProjectUsers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.user._id;
        const projectTeam = yield project_module_1.teamMemberModel.aggregate([
            {
                $match: {
                    userId: new mongoose_1.default.Types.ObjectId(userId),
                },
            },
            {
                $unwind: "$userId"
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
                $unwind: "$userDetails"
            },
            {
                $group: {
                    _id: "$projectId",
                    members: { $push: "$userDetails" },
                }
            },
            {
                $lookup: {
                    from: "projects",
                    localField: "_id",
                    foreignField: "_id",
                    as: "project"
                }
            },
            {
                $unwind: "$project"
            },
            {
                $project: {
                    _id: 0,
                    projectId: "$_id",
                    projectTitle: "$project.title",
                    members: 1
                }
            }
        ]);
        console.log("projectTeam-----", projectTeam);
        (0, responseHandler_1.createResponse)(res, 200, true, "project details", projectTeam);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
});
exports.allProjectUsers = allProjectUsers;
//# sourceMappingURL=task.controller.js.map