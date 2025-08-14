import { Router } from "express";

const router = Router();

import {dashboard} from './dashboard.controller';
import { checkAuthorization } from "../../authentication/auth.middleware";

router.get('/dashboard',checkAuthorization,dashboard)



export default router;