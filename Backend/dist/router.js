"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
const auth_router_1 = __importDefault(require("./authentication/auth.router"));
const dashboard_router_1 = __importDefault(require("./admin/dashboard/dashboard.router"));
const projectActivity_router_1 = __importDefault(require("./admin/projectActivity/projectActivity.router"));
const dashboard_router_2 = __importDefault(require("./projectManager/dashboard/dashboard.router"));
const project_router_1 = __importDefault(require("./projectManager/project/project.router"));
const task_router_1 = __importDefault(require("./projectManager/task/task.router"));
const task_router_2 = __importDefault(require("./users/taskActivity/task.router"));
const dashboard_router_3 = __importDefault(require("./users/dashboard/dashboard.router"));
router.use('/', auth_router_1.default);
router.use('/admin', dashboard_router_1.default);
router.use('/admin', projectActivity_router_1.default);
router.use('/manager', dashboard_router_2.default);
router.use('/manager/project', project_router_1.default);
router.use('/manager/task', task_router_1.default);
router.use('/user', task_router_2.default);
router.use('/user', dashboard_router_3.default);
exports.default = router;
//# sourceMappingURL=router.js.map