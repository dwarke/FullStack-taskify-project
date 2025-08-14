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
Object.defineProperty(exports, "__esModule", { value: true });
exports.allUsers = exports.allProjectManagers = exports.allComments = exports.allProjects = void 0;
const responseHandler_1 = require("../../responseHandler");
const project_module_1 = require("../../projectManager/project/project.module");
const auth_module_1 = require("../../authentication/auth.module");
const task_module_1 = require("../../users/taskActivity/task.module");
const allProjects = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const projects = yield project_module_1.projectModel.aggregate([
            {
                $lookup: {
                    from: "tasks",
                    localField: "_id",
                    foreignField: "projectId",
                    as: "tasks"
                }
            },
        ]);
        (0, responseHandler_1.createResponse)(res, 200, true, "All projects and Tasks", projects);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
});
exports.allProjects = allProjects;
const allComments = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const comment = yield task_module_1.commentModel.find({});
        (0, responseHandler_1.createResponse)(res, 200, true, "All comments of tasks", comment);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
});
exports.allComments = allComments;
const allProjectManagers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const allProjectManagers = yield auth_module_1.registerModel.find({ role: 'projectManager' });
        (0, responseHandler_1.createResponse)(res, 200, true, "All ProjectManagers", allProjectManagers);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
});
exports.allProjectManagers = allProjectManagers;
const allUsers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const allUsers = yield auth_module_1.registerModel.find({ role: 'user' });
        (0, responseHandler_1.createResponse)(res, 200, true, "All Users", allUsers);
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
});
exports.allUsers = allUsers;
//# sourceMappingURL=projectActivity.controller.js.map