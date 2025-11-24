// src/contexts/AuthContext.jsx (NÂNG CẤP)

import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true); // <<-- THÊM STATE MỚI

    useEffect(() => {
        try {
            const storedUser = localStorage.getItem('user');
            const accessToken = localStorage.getItem('accessToken');
            
            if (storedUser && accessToken) {
                setUser(JSON.parse(storedUser));
            }
        } catch (error) {
            // Xử lý lỗi nếu JSON.parse thất bại
            console.error("Failed to parse user from localStorage", error);
        } finally {
            setIsLoading(false); // <<-- DÙ THẾ NÀO CŨNG KẾT THÚC LOADING
        }
    }, []);

    const login = (userData, token) => {
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('accessToken', token);
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('accessToken');
        setUser(null);
    };

    const value = {
        user,
        isAuthenticated: !!user,
        isLoading, // <<-- CUNG CẤP GIÁ TRỊ RA NGOÀI
        login,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    return useContext(AuthContext);
};