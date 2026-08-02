"use client";

import { useState } from "react";

import api from "@/lib/axios";

import { useAuth } from "@/context/AuthContext";

import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const EditProfileModal = ({
    profile,
    onClose,
    onProfileUpdate,
}) => {

    const [name, setName] = useState(profile.user.name);
    const [bio, setBio] = useState(profile.user.bio);
    const [avatar, setAvatar] = useState(null);

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const { updateUser } = useAuth();

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");

        try {

            const formData = new FormData();

            formData.append("name", name);
            formData.append("bio", bio);

            if (avatar) {
                formData.append("avatar", avatar);
            }

            const response = await api.put(
                "/user/profile",
                formData
            );

            onProfileUpdate(response.data.user);
            updateUser(response.data.user);
            setSuccess("Profile updated successfully.");

            setTimeout(() => {
                onClose();
            }, 800);

        } catch (err) {

            console.error(err);

            setError(
                err.response?.data?.message ||
                "Failed to update profile."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-md p-4">

            <div className="relative w-full max-w-xl rounded-2xl border border-white/10 bg-zinc-900 p-6 shadow-2xl">

                <button
                    onClick={onClose}
                    className="absolute right-5 top-5 text-zinc-400 transition hover:text-red-500"
                >
                    <X size={22} />
                </button>

                <h2 className="mb-6 text-2xl font-bold text-white">
                    Edit Profile
                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    <div className="space-y-2">

                        <Label className="text-zinc-200">
                            Name
                        </Label>

                        <Input
                            value={name}
                            onChange={(e) =>
                                setName(e.target.value)
                            }
                            className="border-zinc-700 bg-zinc-800 text-white"
                        />

                    </div>

                    <div className="space-y-2">

                        <Label className="text-zinc-200">
                            Bio
                        </Label>

                        <Textarea
                            rows={4}
                            value={bio}
                            onChange={(e) =>
                                setBio(e.target.value)
                            }
                            className="border-zinc-700 bg-zinc-800 text-white"
                        />

                    </div>

                    <div className="space-y-2">

                        <Label className="text-zinc-200">
                            Avatar
                        </Label>

                        <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setAvatar(e.target.files[0])}
                            className="
        border-zinc-700
        bg-zinc-800
        text-zinc-300

        file:cursor-pointer
        file:mr-4
        file:rounded-md
        file:border-0
        file:bg-blue-600
        file:px-4
        file:text-sm
        file:font-medium
        file:text-white
        file:transition-colors
        hover:file:bg-blue-700
    "
                        />

                    </div>

                    <Button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 cursor-pointer"
                    >
                        {loading ? "Updating..." : "Save Changes"}
                    </Button>

                    {success && (
                        <p className="text-center text-green-500">
                            {success}
                        </p>
                    )}

                    {error && (
                        <p className="text-center text-red-500">
                            {error}
                        </p>
                    )}

                </form>

            </div>

        </div>

    );
};

export default EditProfileModal;