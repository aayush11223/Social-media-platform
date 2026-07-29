"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import api from "@/lib/axios";
import ProfileHeader from "@/components/profile/ProfileHeader";

const ProfilePage = () => {
    const { id } = useParams();

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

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
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-purple-950 px-4 text-center text-red-500">
                {error}
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-purple-950 px-4 py-8 md:px-8 md:py-10">

            <ProfileHeader profile={profile} />

        </div>
    );
};

export default ProfilePage;