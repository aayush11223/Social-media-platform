import express from "express";
import {
    registerUser,
    loginUser
} from "../controller/authController.js"

const router = express.Router();

//for register
router.post('/register', registerUser);

//for login
router.post('/login', loginUser);


export default router;