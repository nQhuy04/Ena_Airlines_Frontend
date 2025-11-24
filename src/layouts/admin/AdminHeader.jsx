// src/layouts/admin/AdminHeader.jsx

import React from 'react';
import { Layout, Dropdown, Menu, Avatar } from 'antd';
import { UserOutlined, LogoutOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const { Header } = Layout;

const AdminHeader = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const menu = (
        <Menu>
            <Menu.Item key="logout" icon={<LogoutOutlined />} onClick={handleLogout}>
                Đăng xuất
            </Menu.Item>
        </Menu>
    );

    return (
        <Header style={{ background: '#fff', padding: '0 16px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
            <Dropdown overlay={menu} placement="bottomRight">
                <div style={{ cursor: 'pointer' }}>
                    <Avatar icon={<UserOutlined />} style={{ marginRight: 8 }}/>
                    <span>{user?.name} (Admin)</span>
                </div>
            </Dropdown>
        </Header>
    );
};

export default AdminHeader;