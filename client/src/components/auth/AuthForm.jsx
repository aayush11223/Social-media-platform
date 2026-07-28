"use client";

import { useState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

import { useAuth } from "@/context/AuthContext";

import { useRouter } from "next/navigation";

const AuthForm = () => {

    const router = useRouter();

    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const { login, register } = useAuth();

    const handleBtn = () => {
        setIsLogin((prev) => !prev);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        try {
            if (isLogin) {
                await login(formData);
                router.push("/home");
            } else {
                await register(formData);

                setIsLogin(true);

                setFormData({
                    name: "",
                    email: "",
                    password: "",
                });

                setSuccess("Registration successful. Please login.");
            }

        } catch (err) {
            setError(
                err.response?.data?.message || "Something went wrong."
            );
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-purple-950 px-4">

            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl">
                <h1 className="text-center text-3xl font-bold text-zinc-100">
                    {isLogin ? "Welcome Back 👋" : "Create Account"}
                </h1>

                <p className="mt-2 mb-8 text-center text-zinc-400">
                    {isLogin
                        ? "Login to continue to your account"
                        : "Join our social media community"}
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {!isLogin && (
                        <div className="space-y-2">
                            <Label className="text-zinc-200">Name</Label>
                            <Input
                                type="text"
                                placeholder="Enter your name"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                                className="bg-zinc-800 border-zinc-700 text-zinc-100 placeholder:text-zinc-500"
                            />
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label className="text-zinc-200">Email</Label>
                        <Input
                            type="email"
                            placeholder="Enter your email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                            className="bg-zinc-800 border-zinc-700 text-zinc-100 placeholder:text-zinc-500"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label className="text-zinc-200">Password</Label>
                        <Input
                            type="password"
                            placeholder="Enter your password"
                            required
                            value={formData.password}
                            onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
                            className="bg-zinc-800  border-zinc-700 text-zinc-100 placeholder:text-zinc-500"
                        />
                    </div>

                    <Button
                        type="Submit"
                        className="w-full cursor-pointer bg-blue-600 hover:bg-blue-700 text-white">
                        {isLogin ? "Login" : "Sign Up"}
                    </Button>

                    {error && (
                        <p className="text-center text-sm text-red-500">
                            {error}
                        </p>
                    )}

                    {success && (
                        <p className="text-green-500 text-center">
                            {success}
                        </p>
                    )}

                    <p className="text-center text-sm text-zinc-400">
                        {isLogin
                            ? "Don't have an account?"
                            : "Already have an account?"}{" "}
                        <button
                            type="button"
                            onClick={handleBtn}
                            className="font-medium text-blue-500 cursor-pointer transition-colors hover:text-blue-400"
                        >
                            {isLogin ? "Sign Up" : "Login"}
                        </button>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default AuthForm;