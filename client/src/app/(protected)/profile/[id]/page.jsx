"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";

import api from "@/lib/axios";
import { useAuth } from "@/context/AuthContext";

import ProfileHeader from "@/components/profile/ProfileHeader";
import EditProfileModal from "@/components/profile/EditProfileModal";

const ProfilePage = () => {
    const { id } = useParams();
    const { user } = useAuth();

    const [profile, setProfile] = useState(null);
    const [posts, setPosts] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [isEditOpen, setIsEditOpen] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [profileRes, postsRes] = await Promise.all([
                    api.get(`/user/${id}`),
                    api.get(`/posts/user/${id}`),
                ]);

                setProfile(profileRes.data);
                setPosts(postsRes.data);
            } catch (err) {
                console.error(err);
                setError("User not found.");
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchData();
        }
    }, [id]);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-purple-950 text-white">
                Loading...
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-purple-950 text-red-500">
                {error}
            </div>
        );
    }

    const isOwnProfile = user?._id === profile.user._id;

    return (
        <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-purple-950 px-4 py-8">

            <div className="mx-auto max-w-5xl">

                <ProfileHeader
                    profile={profile}
                    onEditClick={() => setIsEditOpen(true)}
                />

                {isOwnProfile && isEditOpen && (
                    <EditProfileModal
                        profile={profile}
                        onClose={() => setIsEditOpen(false)}
                        onProfileUpdate={(updatedUser) =>
                            setProfile((prev) => ({
                                ...prev,
                                user: updatedUser,
                            }))
                        }
                    />
                )}

                {/* Posts Grid */}
                <div className="mt-10">

                    <h2 className="mb-6 text-2xl font-bold text-white">
                        Posts
                    </h2>

                    {posts.length === 0 ? (
                        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-10 text-center text-zinc-400">
                            No posts yet.
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">

                            {posts.map((post) => (
                                <div
                                    key={post._id}
                                    className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 transition hover:scale-[1.02] hover:border-zinc-700"
                                >
                                    <Image
                                        src={post.image}
                                        alt="Post"
                                        width={500}
                                        height={500}
                                        className="aspect-square h-full w-full object-cover"
                                    />
                                </div>
                            ))}

                        </div>
                    )}

                </div>

            </div>

        </div>
    );
};

export default ProfilePage;