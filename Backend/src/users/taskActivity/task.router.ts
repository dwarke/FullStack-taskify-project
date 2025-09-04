import { Router } from "express";
const router = Router();

import {allTasks, updateTaskStatus, addComment, likeComment, replyComment, showAllComment, getProject, allProjects, allProjectUsers } from './task.controller';
import { checkAuthorization} from "../../authentication/auth.middleware";
import { commentValidation } from "./task.validation";
import { upload } from "../../projectManager/project/project.middleware";

router.get('/allTasks',checkAuthorization,allTasks);
router.put('/updateTaskStatus/:id',checkAuthorization, upload.array('file', 5),updateTaskStatus);
router.post('/addComment/:id',checkAuthorization,addComment);
router.post('/likeComment/:id',checkAuthorization,likeComment);
router.post('/replyComment/:id',checkAuthorization,replyComment);
router.post('/showAllComment',checkAuthorization,showAllComment);
router.get('/getProject/:id',checkAuthorization,getProject);
router.get('/allProjects',checkAuthorization,allProjects);
router.get('/allProjectUsers',checkAuthorization,allProjectUsers);


export default router;