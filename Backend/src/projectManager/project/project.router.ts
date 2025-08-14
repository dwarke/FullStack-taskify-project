import { Router } from "express";
const router = Router();

import { checkAuthorization, projectManagerRole, validateRequest } from "../../authentication/auth.middleware";
import { upload } from "./project.middleware";
import { addProject, deleteProject, updateProject, getProject, addTeamMember, deleteTeamMember, allProject,allUsers, allTeams,getProjectTeam, projectHistory } from './project.controller'
import { projectValidation } from "./project.validation";

router.post('/addProject', checkAuthorization, projectManagerRole,validateRequest(projectValidation), upload.array('file', 5), addProject);
router.delete('/deleteProject/:id', checkAuthorization, projectManagerRole, deleteProject);
router.put('/updateProject/:id', checkAuthorization, projectManagerRole,upload.array('file', 5), updateProject);
router.get('/allProject', checkAuthorization, projectManagerRole, allProject);
router.get('/getProject/:id', checkAuthorization, projectManagerRole, getProject);
router.get('/projectHistory/:id', checkAuthorization,projectManagerRole, projectHistory);
// -------teamMember------//
router.post('/addTeamMember/:id', checkAuthorization, projectManagerRole, addTeamMember);
router.put('/deleteTeamMember/:id', checkAuthorization, projectManagerRole, deleteTeamMember);
router.get('/allUsers', checkAuthorization, projectManagerRole, allUsers);
router.get('/allTeams', checkAuthorization, projectManagerRole, allTeams);
router.get('/getProjectTeam/:id', checkAuthorization, projectManagerRole, getProjectTeam);



export default router