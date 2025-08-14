import { Router } from "express";
import { adminRole, checkAuthorization } from "../../authentication/auth.middleware";

const router = Router()

import {dashboard} from './dashboard.controller'

router.get('/dashboard',checkAuthorization,adminRole,dashboard)


export default router;