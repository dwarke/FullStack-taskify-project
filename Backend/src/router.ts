import { Router } from "express";
const router = Router()



import authentication from './authentication/auth.router'

import adminDashboard from './admin/dashboard/dashboard.router'
import adminProjectAllActivity from './admin/projectActivity/projectActivity.router'

import projectManagerDashboard from './projectManager/dashboard/dashboard.router'
import project from './projectManager/project/project.router'
import task from './projectManager/task/task.router'

import taskActivity from './users/taskActivity/task.router'
import userDashboard from './users/dashboard/dashboard.router'


router.use('/',authentication);
router.use('/admin',adminDashboard);
router.use('/admin',adminProjectAllActivity);

// ----- projectManager ------
router.use('/manager',projectManagerDashboard);
router.use('/manager/project',project);
router.use('/manager/task',task);

// ------- user --------
router.use('/user',taskActivity);
router.use('/user',userDashboard);

export default router;