"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import api from "@/lib/axios";
import { useAuth } from "@/context/AuthContext";

import ProfileHeader from "@/components/profile/ProfileHeader";
import EditProfileModal from "@/components/profile/EditProfileModal";

const ProfilePage = () => {
    const { id } = useParams();
    const { user } = useAuth();

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [isEditOpen, setIsEditOpen] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get(`/user/${id}`);
                setProfile(response.data);
            } catch (err) {
                console.error(err);
                setError("User not found.");
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchProfile();
        }
    }, [id]);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-purple-950 text-zinc-100">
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
        <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-purple-950 px-4 py-8 md:px-8">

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

        </div>
    );
};

export default ProfilePage;