"use client";

import { useEffect, useState } from "react";

import api from "@/lib/axios";

import { useAuth } from "@/context/AuthContext";

import { Button } from "@/components/ui/button";

const FollowButton = ({ userId, followers }) => {

    const { user } = useAuth();

    const [isFollowing, setIsFollowing] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!user) return;
        //Suppose AuthContext is still loading, thne it shows null.

        const following = followers.some(
            (id) => id.toString() === user._id
        );

        setIsFollowing(following);

    }, [followers, user]);

    const handleFollow = async () => {

        if (loading) return;

        setLoading(true);

        // Save current state so we can rollback if needed
        const previousState = isFollowing;

        // Optimistic UI update
        setIsFollowing(!previousState);

        try {

            if (previousState) {
                await api.put(`/user/${userId}/unfollow`);
            } else {
                await api.put(`/user/${userId}/follow`);
            }

        } catch (error) {

            console.error(error);

            // Rollback UI
            setIsFollowing(previousState);

        } finally {

            setLoading(false);

        }
    };

    return (
        <Button
            onClick={handleFollow}
            disabled={loading}
            className={
                isFollowing
                    ? "bg-zinc-700 hover:bg-zinc-600 text-white md:w-auto"
                    : "bg-blue-600 hover:bg-blue-700 text-white md:w-auto"
            }
        >
            {loading
                ? "Please wait..."
                : isFollowing
                    ? "Following"
                    : "Follow"}
        </Button>
    );
};

export default FollowButton;