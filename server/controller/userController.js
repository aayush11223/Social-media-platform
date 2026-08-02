import User from "../models/userModel.js";

//get User Profile
export const getUserProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found.",
            });
        }

        res.status(200).json({
            user,
            followersCount: user.followers.length,
            followingCount: user.following.length,
        });

    } catch (error) {
        next(error);
    }
};

//Update Profile
export const updateProfile = async (req, res, next) => {

    try {

        const user = await User.findById(req.user.id);


        if (req.body.name) {
            user.name = req.body.name;
        }


        if (req.body.bio) {
            user.bio = req.body.bio;
        }


        if (req.file) {
            user.avatar = req.file.path;
        }


        await user.save();


        res.status(200).json({
            message: "Profile updated",
            user
        });


    } catch (error) {

        next(error);

    }

}

//follow users
export const followUser = async (req, res, next) => {
    try {
        const targetUser = await User.findById(req.params.id);
        const currentUser = await User.findById(req.user.id);

        if (!targetUser) {
            return res.status(404).json({
                message: "User not found.",
            });
        }

        if (req.user.id === req.params.id) {
            return res.status(400).json({
                message: "You cannot follow yourself.",
            });
        }

        const alreadyFollowing = currentUser.following.some(
            (id) => id.toString() === req.params.id
        );

        if (alreadyFollowing) {
            return res.status(400).json({
                message: "Already following this user.",
            });
        }

        currentUser.following.push(targetUser._id);
        targetUser.followers.push(currentUser._id);

        await currentUser.save();
        await targetUser.save();

        res.status(200).json({
            message: "User followed successfully.",
        });

    } catch (error) {
        next(error);
    }
};

//unfollow user
export const unfollowUser = async (req, res, next) => {
    try {
        const targetUser = await User.findById(req.params.id);
        const currentUser = await User.findById(req.user.id);

        if (!targetUser) {
            return res.status(404).json({
                message: "User not found.",
            });
        }

        if (req.user.id === req.params.id) {
            return res.status(400).json({
                message: "You cannot unfollow yourself.",
            });
        }

        const alreadyFollowing = currentUser.following.some(
            (id) => id.toString() === req.params.id
        );

        if (!alreadyFollowing) {
            return res.status(400).json({
                message: "You are not following this user.",
            });
        }

        currentUser.following.pull(targetUser._id);
        targetUser.followers.pull(currentUser._id);

        await currentUser.save();
        await targetUser.save();

        res.status(200).json({
            message: "User unfollowed successfully.",
        });

    } catch (error) {
        next(error);
    }
};