"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_1 = require("../../authentication/auth.middleware");
const router = (0, express_1.Router)();
const dashboard_controller_1 = require("./dashboard.controller");
router.get('/dashboard', auth_middleware_1.checkAuthorization, auth_middleware_1.adminRole, dashboard_controller_1.dashboard);
exports.default = router;
//# sourceMappingURL=dashboard.router.js.map