"use client";

import { useState } from "react";

import api from "@/lib/axios";

import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const CreatePostModal = ({
    onClose,
    onPostCreated,
}) => {

    const [caption, setCaption] = useState("");
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (preview) {
            URL.revokeObjectURL(preview);
        }

        const previewUrl = URL.createObjectURL(file);

        setImage(file);
        setPreview(previewUrl);
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");

        try {

            const formData = new FormData();

            formData.append("caption", caption);
            formData.append("image", image);

            const response = await api.post(
                "/posts",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            setSuccess("Post created successfully.");

            onPostCreated(response.data);

            setCaption("");
            setImage(null);
            setPreview("");

            setTimeout(() => {
                onClose();
            }, 800);

        } catch (err) {

            console.error(err);

            setError(
                err.response?.data?.message ||
                "Failed to create post."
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
                    Create Post
                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    {preview && (

                        <img
                            src={preview}
                            alt="Preview"
                            className="h-72 w-full rounded-xl object-cover"
                        />

                    )}

                    <div className="space-y-2">

                        <Label className="text-zinc-200">
                            Image
                        </Label>

                        <Input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="
                                border-zinc-700
                                bg-zinc-800
                                text-zinc-300

                                file:mr-4
                                file:rounded-md
                                file:border-0
                                file:bg-blue-600
                                file:px-4
                                file:text-sm
                                file:font-medium
                                file:text-white
                                hover:file:bg-blue-700
                                file:cursor-pointer
                            "
                        />

                    </div>

                    <div className="space-y-2">

                        <Label className="text-zinc-200">
                            Caption
                        </Label>

                        <Textarea
                            rows={4}
                            value={caption}
                            onChange={(e) =>
                                setCaption(e.target.value)
                            }
                            className="border-zinc-700 bg-zinc-800 text-white"
                            placeholder="Write a caption..."
                        />

                    </div>

                    <Button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 cursor-pointer"
                    >
                        {loading ? "Posting..." : "Create Post"}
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

export default CreatePostModal;