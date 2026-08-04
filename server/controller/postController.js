import Post from "../models/postModel.js";
import cloudinary from "../config/cloudinary.js";

// created post
export const createPost = async (req, res, next) => {
    try {

        console.log("Body:", req.body);
        console.log("File:", req.file);

        const { caption } = req.body;

        if (!req.file) {
            return res.status(400).json({
                message: "Image is required.",
            });
        }

        const uploadResult = await cloudinary.uploader.upload(
            req.file.path
        );

        const post = await Post.create({
            user: req.user._id,
            caption,
            image: uploadResult.secure_url,
        });

        res.status(201).json(post);

    } catch (error) {
        next(error);
    }
};

// get all posts
export const getFeedPosts = async (req, res, next) => {
    try {

        const posts = await Post.find()
            .populate("user", "name avatar")
            .sort({ createdAt: -1 });

        res.status(200).json(posts);

    } catch (error) {
        next(error);
    }
};

// get posts by id
export const getUserPosts = async (req, res, next) => {
    try {

        const posts = await Post.find({
            user: req.params.id,
        })
            .populate("user", "name avatar")
            .sort({ createdAt: -1 });

        res.status(200).json(posts);

    } catch (error) {
        next(error);
    }
};

// delete post by id
export const deletePost = async (req, res, next) => {
    try {

        // Find the post first
        const post = await Post.findById(req.params.id);

        // Check if post exists
        if (!post) {
            return res.status(404).json({
                message: "Post not found.",
            });
        }

        // Check if logged-in user owns the post
        if (post.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You are not authorized to delete this post.",
            });
        }

        // Delete the post
        await Post.findByIdAndDelete(req.params.id);

        return res.status(200).json({
            message: "Post deleted successfully.",
        });

    } catch (error) {
        next(error);
    }
};

// Like / Unlike post
export const likePost = async (req, res, next) => {
    try {

        // Find the post
        const post = await Post.findById(req.params.id);

        // Check if post exists
        if (!post) {
            return res.status(404).json({
                message: "Post not found.",
            });
        }

        // Check if user has already liked the post
        if (post.likes.includes(req.user._id)) {

            // Unlike the post
            post.likes.pull(req.user._id);

        } else {

            // Like the post
            post.likes.push(req.user._id);

        }

        // Save the updated post
        await post.save();

        // Return updated post
        res.status(200).json(post);

    } catch (error) {
        next(error);
    }
};

// Add comment
export const addComment = async (req, res, next) => {
    try {

        // Find the post
        const post = await Post.findById(req.params.id);

        // Check if post exists
        if (!post) {
            return res.status(404).json({
                message: "Post not found.",
            });
        }

        // Get comment text
        const { text } = req.body;

        // Add comment
        post.comments.push({
            user: req.user._id,
            text,
        });

        // Save the updated post
        await post.save();

        // Populate comment user details (optional but useful)
        await post.populate("comments.user", "name avatar");

        res.status(200).json(post);

    } catch (error) {
        next(error);
    }
};

