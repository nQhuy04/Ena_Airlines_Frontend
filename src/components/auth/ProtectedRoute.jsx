// src/components/auth/ProtectedRoute.jsx

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const ProtectedRoute = () => {
    const { isAuthenticated } = useAuth();

    // Nếu đã xác thực (đăng nhập), cho phép truy cập.
    // <Outlet /> sẽ render bất kỳ route con nào được định nghĩa bên trong.
    if (isAuthenticated) {
        return <Outlet />;
    }

    // Nếu chưa, điều hướng về trang đăng nhập.
    return <Navigate to="/login" replace />;
};

export default ProtectedRoute;