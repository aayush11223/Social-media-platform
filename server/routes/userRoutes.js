import express from "express";

import {
    getUserProfile,
    updateProfile,
    followUser,
    unfollowUser,
} from "../controller/userController.js";

import protect from "../middleware/protect.js";

import upload from "../middleware/upload.js";


const router = express.Router();

router.get("/:id", getUserProfile);

router.put(
    "/profile",
    protect,
    upload.single("avatar"),
    updateProfile
);

router.put("/:id/follow", protect, followUser);

router.put("/:id/unfollow", protect, unfollowUser);

export default router;