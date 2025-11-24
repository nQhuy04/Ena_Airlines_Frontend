// src/components/auth/AdminRoute.jsx

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Spin, Alert } from 'antd';

const AdminRoute = () => {
    const { user, isAuthenticated, isLoading } = useAuth();

    // Trường hợp 1: AuthContext vẫn đang trong quá trình tải (kiểm tra localStorage)
    // Chúng ta cần thêm isLoading vào AuthContext để xử lý trường hợp này
    if (isLoading) {
        return <div style={{ textAlign: 'center', padding: '100px' }}><Spin size="large" /></div>;
    }

    // Trường hợp 2: Đã xác thực và có vai trò là 'admin'
    if (isAuthenticated && user?.role === 'admin') {
        return <Outlet />; // Cho phép truy cập
    }

    // Trường hợp 3: Đã đăng nhập nhưng không phải admin
    if (isAuthenticated && user?.role !== 'admin') {
        return (
            <div style={{ padding: '50px' }}>
                <Alert
                    message="Không có quyền truy cập"
                    description="Bạn không có quyền truy cập vào trang này."
                    type="error"
                    showIcon
                />
            </div>
        );
    }
    
    // Trường hợp 4: Chưa đăng nhập
    return <Navigate to="/login" replace />;
};

export default AdminRoute;