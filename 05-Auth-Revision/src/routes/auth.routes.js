import {Router} from 'express';
import * as authController from '../controllers/auth.controller.js'

const authRouther=Router();

authRouther.post("/register",authController.register);
authRouther.get("/get-me",authController.getMe);





export default authRouther;