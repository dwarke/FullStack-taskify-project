import { Router } from "express";
const router = Router();

import {dashboard} from './dashboard.controller';
import { checkAuthorization, projectManagerRole } from "../../authentication/auth.middleware";

router.get('/dashboard',checkAuthorization,projectManagerRole,dashboard)


export default router