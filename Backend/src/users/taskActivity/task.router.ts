import { Router } from "express";
const router = Router();

import {allTasks, updateTaskStatus, addComment, likeComment, replyComment, showAllComment } from './task.controller';
import { checkAuthorization} from "../../authentication/auth.middleware";
import { commentValidation } from "./task.validation";

router.post('/allTasks',checkAuthorization,allTasks);
router.put('/updateTaskStatus/:id',checkAuthorization,updateTaskStatus);
router.post('/addComment/:id',checkAuthorization,addComment);
router.post('/likeComment/:id',checkAuthorization,likeComment);
router.post('/replyComment/:id',checkAuthorization,replyComment);
router.post('/showAllComment',checkAuthorization,showAllComment);


export default router;