"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import api from "@/lib/axios";
import { useAuth } from "@/context/AuthContext";

import PostCard from "@/components/posts/PostCard";

const HomePage = () => {
    const { user, loading } = useAuth();
    const router = useRouter();

    const [posts, setPosts] = useState([]);
    const [postsLoading, setPostsLoading] = useState(true);

    // Protect Route
    useEffect(() => {
        if (!loading && !user) {
            router.push("/login");
        }
    }, [loading, user, router]);

    // Fetch Feed
    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await api.get("/posts/feed");

                setPosts(response.data);
            } catch (error) {
                console.error("Failed to fetch posts:", error);
            } finally {
                setPostsLoading(false);
            }
        };

        if (user) {
            fetchPosts();
        }
    }, [user]);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-purple-950 text-white">
                Loading...
            </div>
        );
    }

    if (!user) return null;

    return (
        <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-purple-950 pt-24 pb-10 px-4">

            <div className="mx-auto max-w-2xl space-y-6">

                <div className="mb-8">
                    <h1 className="mt-2 text-5xl font-extrabold text-white">
                        Welcome back,
                        <span className="bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">
                            {" "}
                            {user.name}
                        </span>
                    </h1>

                    <p className="mt-3 text-zinc-400">
                        Explore your feed, connect with friends, and share your moments.
                    </p>
                </div>

                {postsLoading ? (
                    <div className="text-center text-zinc-400">
                        Loading posts...
                    </div>
                ) : posts.length === 0 ? (
                    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-8 text-center text-zinc-400">
                        No posts yet.
                    </div>
                ) : (
                    posts.map((post) => (
                        <PostCard
                            key={post._id}
                            post={post}
                        />
                    ))
                )}

            </div>

        </div>
    );
};

export default HomePage;