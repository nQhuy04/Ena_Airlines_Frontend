// src/layouts/Header.jsx (ĐÃ DỌN DẸP - TIẾNG VIỆT GỐC)

import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Layout, Menu, Button, Dropdown, Switch } from 'antd';
import { UserOutlined, LogoutOutlined, BulbOutlined, BulbFilled } from '@ant-design/icons';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import NotificationBell from './NotificationBell';
import './layout.css';

const { Header: AntHeader } = Layout;

const Header = () => {
    const { user, isAuthenticated, logout } = useAuth();
    const { isDarkMode, toggleTheme } = useTheme();
    
    const navigate = useNavigate();
    const location = useLocation();

    // Định nghĩa Menu (Tiếng Việt cố định)
    const menuItems = [
        { key: '/', label: <Link to="/">Trang chủ</Link> },
        { key: '/flights', label: <Link to="/flights">Tìm chuyến bay</Link> },
        { key: '/explore', label: <Link to="/explore">Khám phá</Link> },
        { key: '/support', label: <Link to="/support">Hỗ trợ</Link> },
        { key: '/about', label: <Link to="/about">Về chúng tôi</Link> },
    ];

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const userMenu = (
        <Menu>
            <Menu.Item key="my-bookings" icon={<UserOutlined />}>
                <Link to="/my-bookings">Chuyến bay của tôi</Link>
            </Menu.Item>
            <Menu.Item key="logout" icon={<LogoutOutlined />} onClick={handleLogout}>
                Đăng xuất
            </Menu.Item>
        </Menu>
    );

    return (
        <AntHeader className="app-header app-header-shadow">
            <div className="header-container">
                <div className="header-logo">
                    <Link to="/">
                        {/* LOGO ẢNH */}
                        <img src="/img/logo.png" alt="ENA Logo" className="logo-img" />
                        
                        {/* TEXT THƯƠNG HIỆU */}
                        <span className="brand-name">ENA Airlines</span>
                    </Link>
                </div>
                
                <Menu
                    mode="horizontal"
                    selectedKeys={[location.pathname]}
                    items={menuItems}
                    style={{ 
                        flex: 1, 
                        minWidth: 0, 
                        border: 'none', 
                        justifyContent: 'center', 
                        background: 'transparent',
                        lineHeight: '80px'
                    }}
                />
                
                <div className="header-right-actions">
                    
                    {/* 1. Nút chuyển chế độ Tối/Sáng */}
                    <Switch
                        checkedChildren={<BulbFilled />}
                        unCheckedChildren={<BulbOutlined />}
                        checked={isDarkMode}
                        onChange={toggleTheme}
                        style={{ backgroundColor: isDarkMode ? '#006ce4' : undefined }}
                    />

                    {/* 2. Khu vực User (Đăng nhập / Chưa đăng nhập) */}
                    {isAuthenticated ? (
                        <>
                            <NotificationBell />
                            <Dropdown overlay={userMenu} placement="bottomRight">
                                <Button type="text" icon={<UserOutlined />} style={{ fontSize: '1rem', fontWeight: 500 }}>
                                    Xin chào, {user.name}
                                </Button>
                            </Dropdown>
                        </>
                    ) : (
                        <>
                            <Link to="/login"><Button>Đăng nhập</Button></Link>
                            <Link to="/register"><Button type="primary">Đăng ký</Button></Link>
                        </>
                    )}
                </div>
            </div>
        </AntHeader>
    );
};

export default Header;