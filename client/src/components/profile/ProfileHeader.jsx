"use client";

import { useAuth } from "@/context/AuthContext";

import FollowButton from "./FollowButton";

import { Button } from "@/components/ui/button";

import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar";

const ProfileHeader = ({ profile, onEditClick }) => {

    const { user } = useAuth();

    const isOwnProfile = user?._id === profile.user._id;

    return (

        <div className="mx-auto w-full max-w-5xl rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl md:p-10">

            <div className="flex flex-col items-center gap-8 md:flex-row">

                <Avatar className="h-32 w-32 border-2 border-zinc-700 md:h-40 md:w-40">

                    <AvatarImage
                        src={profile.user.avatar}
                        alt={profile.user.name}
                    />

                    <AvatarFallback className="bg-zinc-800 text-4xl font-bold text-zinc-100">
                        {profile.user.name.charAt(0).toUpperCase()}
                    </AvatarFallback>

                </Avatar>

                <div className="flex-1 text-center md:text-left">

                    <h1 className="text-4xl font-bold text-zinc-100">
                        {profile.user.name}
                    </h1>

                    <p className="mt-3 text-zinc-400">
                        {profile.user.bio || "No bio yet."}
                    </p>

                    <div className="mt-8 flex justify-center gap-10 md:justify-start">

                        <div className="text-center">
                            <p className="text-3xl font-bold text-zinc-100">
                                {profile.followersCount}
                            </p>

                            <p className="text-zinc-500">
                                Followers
                            </p>
                        </div>

                        <div className="text-center">
                            <p className="text-3xl font-bold text-zinc-100">
                                {profile.followingCount}
                            </p>

                            <p className="text-zinc-500">
                                Following
                            </p>
                        </div>

                    </div>

                    <div className="mt-8">

                        {isOwnProfile ? (

                            <Button
                                onClick={onEditClick}
                                className="bg-blue-600 hover:bg-blue-700"
                            >
                                Edit Profile
                            </Button>

                        ) : (

                            <FollowButton
                                userId={profile.user._id}
                                followers={profile.user.followers}
                            />

                        )}

                    </div>

                </div>

            </div>

        </div>

    );
};

export default ProfileHeader;