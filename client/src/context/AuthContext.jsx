"use client";

import { createContext, useContext, useEffect, useState } from "react";
import api from "@/lib/axios";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check if user is already logged in
    useEffect(() => {
        const fetchCurrentUser = async () => {
            try {
                const storedToken = localStorage.getItem("token");

                if (!storedToken) {
                    setLoading(false);
                    return;
                }

                setToken(storedToken);

                const response = await api.get("/auth/me");

                setUser(response.data);

            } catch (error) {
                console.log(error);

                localStorage.removeItem("token");
                setToken(null);
                setUser(null);

            } finally {
                setLoading(false);
            }
        };

        fetchCurrentUser();
    }, []);

    const updateUser = (updatedUser) => {
        setUser(updatedUser);
    };

    const register = async (userData) => {
        try {
            setLoading(true);

            const response = await api.post("/auth/register", userData);

            return response.data;
        } catch (error) {
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const login = async (userData) => {
        try {
            setLoading(true);

            const response = await api.post("/auth/login", userData);

            localStorage.setItem("token", response.data.token);

            setToken(response.data.token);
            setUser(response.data.user);

            return response.data;

        } catch (error) {
            throw error;

        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem("token");

        setUser(null);
        setToken(null);
    };



    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                login,
                register,
                logout,
                updateUser,
            }}
        >
            {children}

        </AuthContext.Provider>
    );
};

const useAuth = () => {
    return useContext(AuthContext);
};

export { AuthProvider, useAuth };