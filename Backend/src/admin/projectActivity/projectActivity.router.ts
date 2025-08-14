import { Router } from "express";
const router = Router();


import { allProjects, allComments, allProjectManagers, allUsers } from './projectActivity.controller';
import { adminRole, checkAuthorization } from "../../authentication/auth.middleware";

router.get('/allProjects', checkAuthorization, adminRole, allProjects);
router.get('/allComments', checkAuthorization, adminRole, allComments);
router.get('/allProjectManagers', checkAuthorization, adminRole, allProjectManagers);
router.get('/allUsers', checkAuthorization, adminRole, allUsers);

export default router;