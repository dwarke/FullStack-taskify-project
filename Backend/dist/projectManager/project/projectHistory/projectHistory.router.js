"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
const projectHistory_controller_1 = require("./projectHistory.controller");
const auth_middleware_1 = require("../../../authentication/auth.middleware");
router.post('/addProjectHistory', auth_middleware_1.checkAuthorization, projectHistory_controller_1.addProjectHistory);
exports.default = router;
//# sourceMappingURL=projectHistory.router.js.map