import React, { useState } from 'react';
import { Form, Input, Button, notification, Divider, Typography } from 'antd';
import { UserOutlined, MailOutlined, LockOutlined, GoogleOutlined, FacebookFilled } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import './RegisterPage.css'; // <-- QUAN TRỌNG: Đảm bảo dòng này có tồn tại

const { Title } = Typography;

const RegisterPage = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    const onFinish = async (values) => {
        setIsLoading(true);
        try {
            const response = await axios.post('/auth/register', values);
            
            if (response.EC === 0) {
                notification.success({
                    message: 'Đăng ký thành công!',
                    description: 'Tài khoản của bạn đã được tạo. Vui lòng đăng nhập.'
                });
                navigate('/login');
            } else {
                notification.error({ message: 'Đăng ký thất bại', description: response.EM });
            }
        } catch (error) {
            notification.error({ message: 'Lỗi kết nối', description: 'Đã có lỗi xảy ra, vui lòng thử lại sau.' });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="register-page-container">
            <div className="register-split-layout">
                
                {/* --- CỘT TRÁI: ẢNH MINH HỌA (View cửa sổ máy bay) --- */}
                <div className="register-banner-side">
                    <div className="banner-content">
                        <div className="banner-title">Bắt đầu hành trình mới</div>
                        <div className="banner-text">Tham gia cùng hàng triệu hành khách và tận hưởng những ưu đãi độc quyền.</div>
                    </div>
                </div>

                {/* --- CỘT PHẢI: FORM ĐĂNG KÝ --- */}
                <div className="register-form-side">
                    <div style={{ marginBottom: '24px' }}>
                        <Title level={2} className="login-title" style={{ margin: 0 }}>Tạo tài khoản 🚀</Title>
                        <div className="login-subtitle">Chỉ mất vài giây để tham gia với chúng tôi.</div>
                    </div>

                    <Form name="register" onFinish={onFinish} layout="vertical" size="large">
                        <Form.Item
                            name="name"
                            rules={[{ required: true, message: 'Vui lòng nhập họ tên!' }]}
                        >
                            <Input prefix={<UserOutlined style={{ color: '#bfbfbf' }}/>} placeholder="Họ và tên của bạn" />
                        </Form.Item>

                        <Form.Item
                            name="email"
                            rules={[{ required: true, message: 'Vui lòng nhập email!' }, { type: 'email', message: 'Email không hợp lệ!' }]}
                        >
                            <Input prefix={<MailOutlined style={{ color: '#bfbfbf' }}/>} placeholder="Địa chỉ Email" />
                        </Form.Item>

                        <Form.Item
                            name="password"
                            rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }, { min: 6, message: 'Mật khẩu phải có ít nhất 6 ký tự!' }]}
                        >
                            <Input.Password prefix={<LockOutlined style={{ color: '#bfbfbf' }}/>} placeholder="Mật khẩu" />
                        </Form.Item>

                        <Form.Item
                            name="confirmPassword"
                            dependencies={['password']}
                            rules={[
                                { required: true, message: 'Vui lòng xác nhận mật khẩu!' },
                                ({ getFieldValue }) => ({
                                    validator(_, value) {
                                        if (!value || getFieldValue('password') === value) {
                                            return Promise.resolve();
                                        }
                                        return Promise.reject(new Error('Hai mật khẩu không khớp!'));
                                    },
                                }),
                            ]}
                        >
                            <Input.Password prefix={<LockOutlined style={{ color: '#bfbfbf' }}/>} placeholder="Nhập lại mật khẩu" />
                        </Form.Item>

                        <Form.Item>
                            <Button type="primary" htmlType="submit" block loading={isLoading} style={{ height: '45px', fontWeight: '600', borderRadius: '8px' }}>
                                Đăng ký ngay
                            </Button>
                        </Form.Item>
                        
                        <Divider plain><span style={{ color: 'var(--light-text-color)', fontSize: '0.8rem' }}>Hoặc đăng ký với</span></Divider>
                        
                        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
                             <Button icon={<GoogleOutlined />} block style={{ height: '40px' }}>Google</Button>
                             <Button icon={<FacebookFilled />} block style={{ height: '40px' }}>Facebook</Button>
                        </div>

                        <div style={{ textAlign: 'center' }}>
                            <span style={{ color: 'var(--light-text-color)' }}>Đã có tài khoản? </span>
                            <Link to="/login" style={{ fontWeight: '600' }}>Đăng nhập</Link>
                        </div>
                    </Form>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;