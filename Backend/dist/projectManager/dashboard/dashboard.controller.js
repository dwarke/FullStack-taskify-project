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
const project_module_1 = require("../project/project.module");
const mongoose_1 = __importDefault(require("mongoose"));
const dashboard = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a._id;
        const [totalProjects, totalTasks] = yield Promise.all([
            yield project_module_1.projectModel.find({ createdBy: userId }),
            yield project_module_1.projectModel.aggregate([
                {
                    $match: { 'createdBy': new mongoose_1.default.Types.ObjectId(userId) }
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
        (0, responseHandler_1.createResponse)(res, 200, true, "All Activities", {
            totalProjects: totalProjects.length,
            totalTasks: totalTasks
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