"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";

import LikeButton from "./LikeButton";
import CommentSection from "./CommentSection";

const PostCard = ({ post }) => {
    const [showComments, setShowComments] = useState(false);

    return (
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">

            {/* Author */}
            <div className="flex items-center gap-3 p-4">

                <Image
                    src={post.user?.avatar || "/default-avatar.png"}
                    alt={post.user?.name || "User"}
                    width={40}
                    height={40}
                    className="rounded-full"
                />

                <h3 className="font-semibold text-white">
                    {post.user.name}
                </h3>
            </div>

            {/* Post Image */}
            <Image
                src={post.image}
                alt="Post"
                width={700}
                height={700}
                className="h-300 w-full object-cover"
            />

            {/* Actions */}
            <div className="flex items-center gap-4 p-4">
                <LikeButton post={post} />

                <button
                    onClick={() =>
                        setShowComments(!showComments)
                    }
                    className="text-white"
                >
                    <MessageCircle />
                </button>
            </div>

            {/* Caption */}
            <div className="space-y-2 px-4 pb-4">

                <p className="text-white">
                    <span className="font-semibold">
                        {post.user.name}
                    </span>{" "}
                    {post.caption}
                </p>

                {post.comments.length > 0 && (
                    <p className="text-sm text-zinc-400">
                        View all {post.comments.length} comments
                    </p>
                )}

                {post.comments
                    .slice(0, 2)
                    .map((comment) => (
                        <p
                            key={comment._id}
                            className="text-sm text-white"
                        >
                            <span className="font-semibold">
                                {comment.user.name}
                            </span>{" "}
                            {comment.text}
                        </p>
                    ))}

                {showComments && (
                    <CommentSection post={post} />
                )}

            </div>

        </div>
    );
};

export default PostCard;