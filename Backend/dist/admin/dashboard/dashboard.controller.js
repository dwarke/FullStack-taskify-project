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
exports.dashboard = void 0;
const responseHandler_1 = require("../../responseHandler");
const project_module_1 = require("../../projectManager/project/project.module");
const auth_module_1 = require("../../authentication/auth.module");
const dashboard_pdf_1 = require("./dashboard.pdf");
const dashboard = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { status, dueDate, project, priority } = req.body || {};
        const matchConditions = {};
        if (status)
            matchConditions['tasks.status'] = status;
        if (dueDate)
            matchConditions['tasks.dueDate'] = { $lte: new Date(dueDate) };
        if (priority)
            matchConditions['tasks.priority'] = priority;
        if (project)
            matchConditions['title'] = project;
        const [totalProjectManager, totalUsers, pendingProject, completeProject, projectTaskDone, projects] = yield Promise.all([
            yield auth_module_1.registerModel.find({ role: 'projectManager' }),
            yield auth_module_1.registerModel.find({ role: 'user' }),
            yield project_module_1.projectModel.find({ status: 'inProgress' }),
            yield project_module_1.projectModel.find({ status: 'complete' }),
            yield project_module_1.projectModel.aggregate([
                {
                    $lookup: {
                        from: "tasks",
                        localField: "_id",
                        foreignField: "projectId",
                        as: "tasks"
                    }
                },
                {
                    $unwind: "$tasks"
                },
                {
                    $group: {
                        _id: {
                            projectId: "$_id",
                            status: "$tasks.status"
                        },
                        count: { $sum: 1 }
                    }
                },
                {
                    $group: {
                        _id: "$_id.projectId",
                        statuses: {
                            $push: {
                                status: "$_id.status",
                                count: "$count"
                            }
                        }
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
                        toDo: {
                            $let: {
                                vars: {
                                    toDoObj: {
                                        $first: {
                                            $filter: {
                                                input: "$statuses",
                                                as: "item",
                                                cond: { $eq: ["$$item.status", "toDo"] }
                                            }
                                        }
                                    }
                                },
                                in: { $ifNull: ["$$toDoObj.count", 0] }
                            }
                        },
                        inProgress: {
                            $let: {
                                vars: {
                                    inProgressObj: {
                                        $first: {
                                            $filter: {
                                                input: "$statuses",
                                                as: "item",
                                                cond: { $eq: ["$$item.status", "inProgress"] }
                                            }
                                        }
                                    }
                                },
                                in: { $ifNull: ["$$inProgressObj.count", 0] }
                            }
                        },
                        done: {
                            $let: {
                                vars: {
                                    doneObj: {
                                        $first: {
                                            $filter: {
                                                input: "$statuses",
                                                as: "item",
                                                cond: { $eq: ["$$item.status", "done"] }
                                            }
                                        }
                                    }
                                },
                                in: { $ifNull: ["$$doneObj.count", 0] }
                            }
                        },
                        completionPercentage: {
                            $let: {
                                vars: {
                                    total: {
                                        $add: [
                                            {
                                                $let: {
                                                    vars: {
                                                        toDoObj: {
                                                            $first: {
                                                                $filter: {
                                                                    input: "$statuses",
                                                                    as: "item",
                                                                    cond: { $eq: ["$$item.status", "toDo"] }
                                                                }
                                                            }
                                                        }
                                                    },
                                                    in: { $ifNull: ["$$toDoObj.count", 0] }
                                                }
                                            },
                                            {
                                                $let: {
                                                    vars: {
                                                        inProgressObj: {
                                                            $first: {
                                                                $filter: {
                                                                    input: "$statuses",
                                                                    as: "item",
                                                                    cond: { $eq: ["$$item.status", "inProgress"] }
                                                                }
                                                            }
                                                        }
                                                    },
                                                    in: { $ifNull: ["$$inProgressObj.count", 0] }
                                                }
                                            },
                                            {
                                                $let: {
                                                    vars: {
                                                        doneObj: {
                                                            $first: {
                                                                $filter: {
                                                                    input: "$statuses",
                                                                    as: "item",
                                                                    cond: { $eq: ["$$item.status", "done"] }
                                                                }
                                                            }
                                                        }
                                                    },
                                                    in: { $ifNull: ["$$doneObj.count", 0] }
                                                }
                                            }
                                        ]
                                    },
                                    doneCount: {
                                        $let: {
                                            vars: {
                                                doneObj: {
                                                    $first: {
                                                        $filter: {
                                                            input: "$statuses",
                                                            as: "item",
                                                            cond: { $eq: ["$$item.status", "done"] }
                                                        }
                                                    }
                                                }
                                            },
                                            in: { $ifNull: ["$$doneObj.count", 0] }
                                        }
                                    }
                                },
                                in: {
                                    $cond: [
                                        { $eq: ["$$total", 0] },
                                        0,
                                        {
                                            $round: [
                                                { $multiply: [{ $divide: ["$$doneCount", "$$total"] }, 100] },
                                                2
                                            ]
                                        }
                                    ]
                                }
                            }
                        }
                    }
                }
            ]),
            yield project_module_1.projectModel.aggregate([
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
                    $lookup: {
                        from: "usersregisters",
                        localField: "createdBy",
                        foreignField: "_id",
                        as: "users"
                    }
                },
                {
                    $unwind: '$users'
                },
                {
                    $match: matchConditions
                },
                {
                    $group: {
                        _id: {
                            manager: '$createdBy',
                            _id: '$_id',
                            name: '$users.name'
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
                        managerName: '$_id.name',
                        title: 1,
                        description: 1,
                        dueDate: 1,
                        file: 1,
                        tasks: 1
                    }
                },
            ])
        ]);
        const filePath = (0, dashboard_pdf_1.generateDashboardPDF)({
            totalProjectManager: totalProjectManager.length,
            totalUsers: totalUsers.length,
            pendingProject: pendingProject.length,
            completeProject: completeProject.length,
            projectTaskDone,
            projects
        });
        console.log("PDF saved to:", filePath);
        (0, responseHandler_1.createResponse)(res, 200, true, "All Activities", {
            totalProjectManager: totalProjectManager.length,
            totalUsers: totalUsers.length,
            pendingProject: pendingProject.length,
            completeProject: completeProject.length,
            projectTaskDone,
            projects
        });
    }
    catch (error) {
        (0, responseHandler_1.createResponse)(res, 500, false, "Failed to fetch User", null, error.message);
        return;
    }
});
exports.dashboard = dashboard;
//# sourceMappingURL=dashboard.controller.js.map