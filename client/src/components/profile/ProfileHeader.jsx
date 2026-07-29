"use client";

import { useAuth } from "@/context/AuthContext";
import FollowButton from "./FollowButton";

import { Button } from "@/components/ui/button";

import {
    Avatar,
    AvatarImage,
    AvatarFallback,
} from "@/components/ui/avatar";

const ProfileHeader = ({ profile }) => {
    const { user } = useAuth();

    const isOwnProfile = user?._id === profile.user._id;

    return (
        <div className="mx-auto w-full max-w-5xl rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl md:p-10">

            <div className="flex flex-col items-center gap-8 md:flex-row md:items-center">

                <Avatar className="h-32 w-32 border-2 border-zinc-700 md:h-40 md:w-40">
                    <AvatarImage
                        src={profile.user.avatar}
                        alt={profile.user.name}
                    />

                    <AvatarFallback className="bg-zinc-800 text-4xl font-bold text-zinc-100">
                        {profile.user.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                </Avatar>

                <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">

                    <h1 className="text-3xl font-bold text-zinc-100 md:text-4xl">
                        {profile.user.name}
                    </h1>

                    <p className="mt-3 max-w-xl text-zinc-400">
                        {profile.user.bio || "No bio yet."}
                    </p>

                    <div className="mt-8 flex gap-10">

                        <div className="text-center">

                            <p className="text-3xl font-bold text-zinc-100">
                                {profile.followersCount}
                            </p>

                            <p className="text-sm text-zinc-500">
                                Followers
                            </p>

                        </div>

                        <div className="text-center">

                            <p className="text-3xl font-bold text-zinc-100">
                                {profile.followingCount}
                            </p>

                            <p className="text-sm text-zinc-500">
                                Following
                            </p>

                        </div>

                    </div>

                    <div className="mt-8 w-full md:w-auto">

                        {isOwnProfile ? (
                            <Button className="w-full bg-blue-600 text-white hover:bg-blue-700 md:w-auto">
                                Edit Profile
                            </Button>
                        ) : (
                            <FollowButton userId={profile.user._id} />
                        )}

                    </div>

                </div>

            </div>

        </div>
    );
};

export default ProfileHeader;