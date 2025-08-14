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
exports.dashboard = void 0;
const responseHandler_1 = require("../../responseHandler");
const task_module_1 = require("../../projectManager/task/task.module");
const project_module_1 = require("../../projectManager/project/project.module");
const mongoose_1 = __importDefault(require("mongoose"));
const dashboard = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
        console.log(userId);
        const task = yield project_module_1.teamMemberModel.find({ userId });
        console.log("task----", task);
        const { status, dueDate, priority } = req.body || {};
        const matchConditions = {};
        if (status)
            matchConditions['tasks.status'] = status;
        if (dueDate)
            matchConditions['tasks.dueDate'] = dueDate;
        if (priority)
            matchConditions['tasks.priority'] = priority;
        const [totalTasks, totalProjects, upcomingTasks] = yield Promise.all([
            yield task_module_1.taskModel.find({ assignee: userId }),
            yield project_module_1.teamMemberModel.find({ userId, }),
            yield project_module_1.projectModel.aggregate([
                {
                    $lookup: {
                        from: "teammembers",
                        localField: "_id",
                        foreignField: "projectId",
                        as: "teams"
                    }
                },
                {
                    $match: { "teams.userId": new mongoose_1.default.Types.ObjectId(userId) }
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
        ]);
        (0, responseHandler_1.createResponse)(res, 200, true, "All Activities", {
            totalProjects: totalProjects.length,
            totalTasks: totalTasks.length,
            upcomingTasks
        });
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
    ;
});
exports.dashboard = dashboard;
//# sourceMappingURL=dashboard.controller.js.map