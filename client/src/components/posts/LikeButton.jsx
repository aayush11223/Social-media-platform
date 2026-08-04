"use client";

import { useState } from "react";
import { Heart } from "lucide-react";

import api from "@/lib/axios";
import { useAuth } from "@/context/AuthContext";

const LikeButton = ({ post }) => {
    const { user } = useAuth();

    const [liked, setLiked] = useState(
        post.likes.some(
            (id) => id.toString() === user?._id.toString()
        )
    );

    const [likesCount, setLikesCount] = useState(
        post.likes.length
    );

    const handleLike = async () => {
        // Save current state for rollback
        const previousLiked = liked;
        const previousLikesCount = likesCount;

        // Optimistic update
        if (liked) {
            setLiked(false);
            setLikesCount((prev) => prev - 1);
        } else {
            setLiked(true);
            setLikesCount((prev) => prev + 1);
        }

        try {
            await api.put(`/posts/${post._id}/like`);
        } catch (error) {
            console.error(error);

            // Roll back if API fails
            setLiked(previousLiked);
            setLikesCount(previousLikesCount);
        }
    };

    return (
        <button
            onClick={handleLike}
            className="flex items-center gap-2 text-white transition hover:opacity-80 cursor-pointer"
        >
            <Heart
                className={`h-6 w-6 ${liked
                    ? "fill-red-500 text-red-500"
                    : "text-white"
                    }`}
            />

            <span className="text-sm">
                {likesCount}
            </span>
        </button>
    );
};

export default LikeButton;