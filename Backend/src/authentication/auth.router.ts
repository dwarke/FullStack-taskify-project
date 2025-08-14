import { Router } from "express";
const router = Router();

import { checkAuthorization, validateRequest } from "./auth.middleware";
import { registerValidation } from "./auth.validation";
import { register, login, forgotPassword, resetPassword, logout, profile, userProfile } from './auth.controller'
import { upload } from "../projectManager/project/project.middleware";

router.post('/register', validateRequest(registerValidation) , register);
router.post('/login', login);
router.post('/forgotPassword', forgotPassword);
router.post('/resetPassword', resetPassword);
router.post('/logout', logout);
router.put('/profile', checkAuthorization, upload.single("profile"), profile);
router.get('/userProfile', checkAuthorization, userProfile);

export default router;