"use client";

import { useState } from "react";
import Image from "next/image";

import api from "@/lib/axios";

const CommentSection = ({ post }) => {
    const [comments, setComments] = useState(post.comments);
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);

    const handleComment = async (e) => {
        e.preventDefault();

        if (!text.trim()) return;

        setLoading(true);

        try {
            const response = await api.post(
                `/posts/${post._id}/comment`,
                {
                    text,
                }
            );

            // Backend returns updated post
            setComments(response.data.comments);

            // Clear input
            setText("");

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mt-4 border-t border-zinc-700 pt-4">

            {/* Existing comments */}
            <div className="space-y-4 max-h-60 overflow-y-auto">

                {comments.map((comment) => (
                    <div
                        key={comment._id}
                        className="flex items-start gap-3"
                    >
                        <Image
                            src={comment.user?.avatar || "/default-avatar.png"}
                            alt={comment.user?.name || "User"}
                            width={32}
                            height={32}
                            className="rounded-full"
                        />

                        <div>
                            <p className="text-sm text-white">
                                <span className="font-semibold">
                                    {comment.user.name}
                                </span>{" "}
                                {comment.text}
                            </p>
                        </div>
                    </div>
                ))}

            </div>

            {/* Add comment */}
            <form
                onSubmit={handleComment}
                className="mt-4 flex gap-2"
            >

                <input
                    type="text"
                    placeholder="Write a comment..."
                    value={text}
                    onChange={(e) =>
                        setText(e.target.value)
                    }
                    className="flex-1 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white outline-none"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading ? "..." : "Post"}
                </button>

            </form>

        </div>
    );
};

export default CommentSection;