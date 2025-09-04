"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
const task_controller_1 = require("./task.controller");
const auth_middleware_1 = require("../../authentication/auth.middleware");
const project_middleware_1 = require("../../projectManager/project/project.middleware");
router.get('/allTasks', auth_middleware_1.checkAuthorization, task_controller_1.allTasks);
router.put('/updateTaskStatus/:id', auth_middleware_1.checkAuthorization, project_middleware_1.upload.array('file', 5), task_controller_1.updateTaskStatus);
router.post('/addComment/:id', auth_middleware_1.checkAuthorization, task_controller_1.addComment);
router.post('/likeComment/:id', auth_middleware_1.checkAuthorization, task_controller_1.likeComment);
router.post('/replyComment/:id', auth_middleware_1.checkAuthorization, task_controller_1.replyComment);
router.post('/showAllComment', auth_middleware_1.checkAuthorization, task_controller_1.showAllComment);
router.get('/getProject/:id', auth_middleware_1.checkAuthorization, task_controller_1.getProject);
router.get('/allProjects', auth_middleware_1.checkAuthorization, task_controller_1.allProjects);
router.get('/allProjectUsers', auth_middleware_1.checkAuthorization, task_controller_1.allProjectUsers);
exports.default = router;
//# sourceMappingURL=task.router.js.map