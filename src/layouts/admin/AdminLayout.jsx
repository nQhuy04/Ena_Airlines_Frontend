// src/layouts/admin/AdminLayout.jsx

import React from 'react';
import { Layout, Menu } from 'antd';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  DashboardOutlined,
  AppstoreOutlined,
  UserOutlined,
  ShopOutlined,
  ShoppingCartOutlined,
  RocketOutlined,
} from '@ant-design/icons';
import AdminHeader from './AdminHeader';
import './AdminLayout.css'; 
import { TeamOutlined } from '@ant-design/icons';

const { Sider, Content } = Layout;

const menuItems = [
    { key: '/admin/dashboard', icon: <DashboardOutlined />, label: <Link to="/admin/dashboard">Dashboard</Link> },
    { key: '/admin/bookings', icon: <ShoppingCartOutlined />, label: <Link to="/admin/bookings">Quản lý Đặt vé</Link> },
    { key: '/admin/flights', icon: <RocketOutlined />, label: <Link to="/admin/flights">Quản lý Chuyến bay</Link> },

    { key: '/admin/crew', icon: <TeamOutlined />, label: <Link to="/admin/crew">Quản lý Nhân sự</Link> },

    { 
        key: 'platform', 
        icon: <AppstoreOutlined />, 
        label: 'Dữ liệu Nền tảng',
        children: [
            { key: '/admin/airports', icon: <ShopOutlined />, label: <Link to="/admin/airports">Sân bay</Link> },
            { key: '/admin/aircrafts', icon: <RocketOutlined rotate={90} />, label: <Link to="/admin/aircrafts">Đội bay</Link> }, // Đổi icon chút cho khác
        ]
    },
    { key: '/admin/users', icon: <UserOutlined />, label: <Link to="/admin/users">Người dùng</Link> },
];

const AdminLayout = () => {
    const location = useLocation();

    return (
        <Layout className="admin-layout">
            <Sider collapsible className="admin-sider" width={240}>
                <div className="admin-logo">
                    ENA COMMAND
                </div>
                <Menu 
                    theme="dark" 
                    mode="inline" 
                    selectedKeys={[location.pathname]} 
                    defaultOpenKeys={['platform']} // Mặc định mở menu con
                    items={menuItems} 
                    style={{ marginTop: '16px', border: 'none' }}
                />
            </Sider>
            <Layout>
                <AdminHeader />
                <Content>
                    <div className="admin-content-wrapper">
                        <Outlet />
                    </div>
                </Content>
            </Layout>
        </Layout>
    );
};

export default AdminLayout;