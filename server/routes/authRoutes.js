import express from "express";
import {
    registerUser,
    loginUser, getCurrentUser
} from "../controller/authController.js";

import protect from "../middleware/protect.js";

const router = express.Router();

//for register
router.post('/register', registerUser);

//for login
router.post('/login', loginUser);

//for current user
router.get("/me", protect, getCurrentUser);

export default router;