"use client";

import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(false);

    const register = async (userData) => {
        try {
            setLoading(true);

            // API call will be added later

            console.log("Register:", userData);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const login = async (userData) => {
        try {
            setLoading(true);

            // API call will be added later

            console.log("Login:", userData);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        setToken(null);

        localStorage.removeItem("token");
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                register,
                login,
                logout,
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