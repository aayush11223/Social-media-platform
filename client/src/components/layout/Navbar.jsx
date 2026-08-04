"use client";

import { useState } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import CreatePostModal from "@/components/posts/CreatePostModal";

import {
    Plus,
    Home,
    Search,
    User,
    LogOut,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

const Navbar = () => {

    const [open, setOpen] = useState(false);

    const { user, logout } = useAuth();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push("/login");
    };

    return (
        <>

            <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl">

                <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">

                    {/* Logo */}
                    <Link
                        href="/home"
                        className="text-xl font-bold text-white"
                    >
                        SocialApp
                    </Link>

                    {/* Navigation */}
                    <div className="flex items-center gap-2 md:gap-4">

                        {/* Home */}
                        <Link href="/home">
                            <Button
                                variant="ghost"
                                className="cursor-pointer text-zinc-200 hover:bg-zinc-800 hover:text-white"
                            >
                                <Home className="h-5 w-5 md:mr-2" />
                                <span className="hidden md:inline">
                                    Home
                                </span>
                            </Button>
                        </Link>

                        {/* Create Post */}
                        <Button
                            onClick={() => setOpen(true)}
                            variant="ghost"
                            className="cursor-pointer text-zinc-200 hover:bg-zinc-800 hover:text-white"
                        >
                            <Plus className="h-5 w-5 md:mr-2" />
                            <span className="hidden md:inline">
                                Create Post
                            </span>
                        </Button>

                        {/* Search */}
                        <Button
                            variant="ghost"
                            className="cursor-pointer text-zinc-200 hover:bg-zinc-800 hover:text-white"
                        >
                            <Search className="h-5 w-5 md:mr-2" />
                            <span className="hidden md:inline">
                                Search
                            </span>
                        </Button>

                        {/* Profile */}
                        <Link href={`/profile/${user?._id}`}>
                            <Button
                                variant="ghost"
                                className="cursor-pointer text-zinc-200 hover:bg-zinc-800 hover:text-white"
                            >
                                <User className="h-5 w-5 md:mr-2" />
                                <span className="hidden md:inline">
                                    Profile
                                </span>
                            </Button>
                        </Link>

                        {/* Logout */}
                        <Button
                            onClick={handleLogout}
                            variant="ghost"
                            className="cursor-pointer text-red-400 hover:bg-red-600 hover:text-white"
                        >
                            <LogOut className="h-5 w-5 md:mr-2" />
                            <span className="hidden md:inline">
                                Logout
                            </span>
                        </Button>

                    </div>

                </nav>

            </header>

            {open && (
                <CreatePostModal
                    onClose={() => setOpen(false)}
                    onPostCreated={(newPost) => {

                        console.log("New Post:", newPost);

                        setOpen(false);

                        // Later we'll refresh the feed here.

                    }}
                />
            )}

        </>
    );
};

export default Navbar;