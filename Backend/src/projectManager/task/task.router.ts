import { Router } from "express";
const router = Router();

import { addTask, deleteTask, updateTask,getTask, allTask, allTeamMember, taskHistory} from './task.controller';
import { checkAuthorization, projectManagerRole, validateRequest } from "../../authentication/auth.middleware";
import { upload } from "../project/project.middleware";
import { taskValidationSchema } from "./task.validation";

router.post('/addTask/:id', checkAuthorization, projectManagerRole, validateRequest(taskValidationSchema) ,upload.array('file', 5), addTask);
router.delete('/deleteTask/:id', checkAuthorization, projectManagerRole, deleteTask);
router.put('/updateTask/:id', checkAuthorization, projectManagerRole,upload.array('file', 5), updateTask);
router.get('/getTask/:id', checkAuthorization, projectManagerRole, getTask);
router.get('/allTask', checkAuthorization, projectManagerRole, allTask);
router.get('/allTeamMember', checkAuthorization, projectManagerRole, allTeamMember);
router.get('/taskHistory/:id', checkAuthorization, projectManagerRole, taskHistory);

export default router;