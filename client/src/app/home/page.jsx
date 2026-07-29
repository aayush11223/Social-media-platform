"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/context/AuthContext";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";

const HomePage = () => {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push("/login");
        }
    }, [loading, user, router]);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-purple-950 text-zinc-100">
                Loading...
            </div>
        );
    }

    if (!user) {
        return null;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-purple-950 px-4 py-10">

            <div className="mx-auto max-w-4xl">

                <Card className="border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">

                    <CardHeader>

                        <CardTitle className="text-3xl text-zinc-100">
                            Welcome Back 👋
                        </CardTitle>

                        <CardDescription className="text-zinc-400">
                            Home dashboard
                        </CardDescription>

                    </CardHeader>

                    <CardContent>

                        <h2 className="text-lg text-zinc-300">
                            Logged in as
                        </h2>

                        <p className="mt-2 text-2xl font-semibold text-blue-400">
                            {user.name}
                        </p>

                    </CardContent>

                </Card>

            </div>

        </div>
    );
};

export default HomePage;