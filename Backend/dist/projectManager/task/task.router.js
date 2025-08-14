"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
const task_controller_1 = require("./task.controller");
const auth_middleware_1 = require("../../authentication/auth.middleware");
const project_middleware_1 = require("../project/project.middleware");
const task_validation_1 = require("./task.validation");
router.post('/addTask/:id', auth_middleware_1.checkAuthorization, auth_middleware_1.projectManagerRole, (0, auth_middleware_1.validateRequest)(task_validation_1.taskValidationSchema), project_middleware_1.upload.array('file', 5), task_controller_1.addTask);
router.delete('/deleteTask/:id', auth_middleware_1.checkAuthorization, auth_middleware_1.projectManagerRole, task_controller_1.deleteTask);
router.put('/updateTask/:id', auth_middleware_1.checkAuthorization, auth_middleware_1.projectManagerRole, project_middleware_1.upload.array('file', 5), task_controller_1.updateTask);
router.get('/getTask/:id', auth_middleware_1.checkAuthorization, auth_middleware_1.projectManagerRole, task_controller_1.getTask);
router.get('/allTask', auth_middleware_1.checkAuthorization, auth_middleware_1.projectManagerRole, task_controller_1.allTask);
router.get('/allTeamMember', auth_middleware_1.checkAuthorization, auth_middleware_1.projectManagerRole, task_controller_1.allTeamMember);
router.get('/taskHistory/:id', auth_middleware_1.checkAuthorization, auth_middleware_1.projectManagerRole, task_controller_1.taskHistory);
exports.default = router;
//# sourceMappingURL=task.router.js.map