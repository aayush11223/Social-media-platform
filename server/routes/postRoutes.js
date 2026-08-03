import express from "express";

import { protect } from "../middleware/protect.js";
import upload from "../middleware/upload.js";

import {
    createPost,
    getFeedPosts,
    getUserPosts,
    deletePost,
    likePost,
    addComment,
} from "../controller/postController.js";

const router = express.Router();

router.post("/", protect, upload.single("image"), createPost);

router.get("/feed", protect, getFeedPosts);

router.get("/user/:id", protect, getUserPosts);

router.delete("/:id", protect, deletePost);

router.put("/:id/like", protect, likePost);

router.post("/:id/comment", protect, addComment);

export default router;