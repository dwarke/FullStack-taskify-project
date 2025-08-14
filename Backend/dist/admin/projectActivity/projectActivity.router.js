"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
const projectActivity_controller_1 = require("./projectActivity.controller");
const auth_middleware_1 = require("../../authentication/auth.middleware");
router.get('/allProjects', auth_middleware_1.checkAuthorization, auth_middleware_1.adminRole, projectActivity_controller_1.allProjects);
router.get('/allComments', auth_middleware_1.checkAuthorization, auth_middleware_1.adminRole, projectActivity_controller_1.allComments);
router.get('/allProjectManagers', auth_middleware_1.checkAuthorization, auth_middleware_1.adminRole, projectActivity_controller_1.allProjectManagers);
router.get('/allUsers', auth_middleware_1.checkAuthorization, auth_middleware_1.adminRole, projectActivity_controller_1.allUsers);
exports.default = router;
//# sourceMappingURL=projectActivity.router.js.map