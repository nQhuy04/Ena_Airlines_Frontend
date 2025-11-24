// src/pages/LoginPage.jsx (GIAO DIỆN SPLIT SCREEN)

import React, { useState } from 'react';
import { Form, Input, Button, notification, Divider } from 'antd';
import { MailOutlined, LockOutlined, GoogleOutlined, FacebookFilled } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { useAuth } from '../contexts/AuthContext';
import './LoginPage.css';

const LoginPage = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [isLoading, setIsLoading] = useState(false);

    const onFinish = async (values) => {
        setIsLoading(true);
        try {
            const response = await axios.post('/auth/login', values);
            if (response.EC === 0) {
                const { accessToken, user } = response.DT;
                login(user, accessToken);
                notification.success({
                    message: 'Đăng nhập thành công!',
                    description: `Chào mừng ${user.name} trở lại.`
                });
                if (user.role === 'admin') {
                    navigate('/admin/dashboard');
                } else {
                    navigate('/');
                }
            } else {
                notification.error({ message: 'Đăng nhập thất bại', description: response.EM });
            }
        } catch (error) {
            notification.error({ message: 'Lỗi kết nối', description: 'Đã có lỗi xảy ra, vui lòng thử lại sau.' });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="login-page-container">
            <div className="login-split-layout">
                
                {/* CỘT TRÁI: HÌNH ẢNH */}
                <div className="login-banner-side">
                    <div className="banner-content">
                        <div className="banner-title">Khám phá thế giới cùng ENA Airlines</div>
                        <div className="banner-text">Trải nghiệm những chuyến bay đẳng cấp với mức giá tốt nhất thị trường.</div>
                    </div>
                </div>

                {/* CỘT PHẢI: FORM */}
                <div className="login-form-side">
                    <div className="login-title">Xin chào! 👋</div>
                    <div className="login-subtitle">Nhập thông tin để bắt đầu hành trình.</div>

                    <Form name="login" onFinish={onFinish} layout="vertical" size="large">
                        <Form.Item
                            name="email"
                            rules={[{ required: true, message: 'Vui lòng nhập email!' }, { type: 'email', message: 'Email không hợp lệ!' }]}
                        >
                            <Input prefix={<MailOutlined />} placeholder="Email của bạn" />
                        </Form.Item>

                        <Form.Item
                            name="password"
                            rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
                        >
                            <Input.Password prefix={<LockOutlined />} placeholder="Mật khẩu" />
                        </Form.Item>
                        
                        <Form.Item>
                            <Button type="primary" htmlType="submit" block loading={isLoading} style={{ height: '45px', fontWeight: '600' }}>
                                Đăng nhập
                            </Button>
                        </Form.Item>

                        {/* (Tùy chọn thêm) Nút đăng nhập xã hội giả lập cho đẹp */}
                        <Divider plain><span style={{ color: 'var(--light-text-color)', fontSize: '0.8rem' }}>Hoặc tiếp tục với</span></Divider>
                        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '20px' }}>
                            <Button icon={<GoogleOutlined />} style={{ flex: 1 }}>Google</Button>
                            <Button icon={<FacebookFilled />} style={{ flex: 1 }}>Facebook</Button>
                        </div>
                        
                        <div style={{ textAlign: 'center' }}>
                            <span style={{ color: 'var(--light-text-color)' }}>Chưa có tài khoản? </span>
                            <Link to="/register" style={{ fontWeight: '600' }}>Đăng ký ngay</Link>
                        </div>
                    </Form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;