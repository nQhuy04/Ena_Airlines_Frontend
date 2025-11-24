// src/layouts/Footer.jsx (PHIÊN BẢN MEGA)
import React from 'react';
import { Layout, Input, Button, Space } from 'antd';
import { FacebookFilled, InstagramOutlined, TwitterOutlined, YoutubeFilled, SendOutlined } from '@ant-design/icons';
import './layout.css';

const { Footer: AntFooter } = Layout;

const Footer = () => {
    return (
        <AntFooter className="app-footer">
            <div className="footer-container">
                {/* Cột 1: Thương hiệu & Newsletter */}
                <div className="footer-brand">
                    <h2>ENA Airlines</h2>
                    <p className="footer-desc">
                        Kết nối bạn với thế giới. Trải nghiệm những chuyến bay đẳng cấp, an toàn và tiện nghi nhất cùng chúng tôi.
                    </p>
                    <div style={{ marginTop: '20px' }}>
                        <h5 style={{ color: 'white', marginBottom: '10px' }}>Đăng ký nhận ưu đãi</h5>
                        <Space.Compact style={{ width: '100%' }}>
                            <Input placeholder="Email của bạn" style={{ borderRadius: '4px 0 0 4px' }} />
                            <Button type="primary" icon={<SendOutlined />} style={{ borderRadius: '0 4px 4px 0' }}>Gửi</Button>
                        </Space.Compact>
                    </div>
                </div>

                {/* Cột 2 */}
                <div className="footer-section">
                    <h4>Khám phá</h4>
                    <ul>
                        <li><a href="#">Về ENA Airlines</a></li>
                        <li><a href="#">Đội bay hiện đại</a></li>
                        <li><a href="#">Tin tức & Báo chí</a></li>
                        <li><a href="#">Cơ hội nghề nghiệp</a></li>
                    </ul>
                </div>

                {/* Cột 3 */}
                <div className="footer-section">
                    <h4>Hỗ trợ</h4>
                    <ul>
                        <li><a href="#">Trung tâm trợ giúp</a></li>
                        <li><a href="#">Chính sách hoàn hủy</a></li>
                        <li><a href="#">Quy định hành lý</a></li>
                        <li><a href="#">Thủ tục check-in</a></li>
                    </ul>
                </div>

                {/* Cột 4: Mạng xã hội */}
                <div className="footer-section">
                    <h4>Kết nối</h4>
                    <div className="footer-socials">
                        <Space size="large" style={{ fontSize: '1.5rem' }}>
                            <a href="https://www.facebook.com/hquang.2104"><FacebookFilled /></a>
                            <a href="https://www.instagram.com/_huang2104/"><InstagramOutlined /></a>
                            <a href="#"><TwitterOutlined /></a>
                            <a href="#"><YoutubeFilled /></a>
                        </Space>
                    </div>
                    <p style={{ marginTop: '20px', opacity: 0.7 }}>
                        Hotline: 1900 1234<br/>
                        Email: support@ena.com
                    </p>
                </div>
            </div>
            <div className="footer-bottom">
                ENA Airlines ©{new Date().getFullYear()} - All rights reserved.
            </div>
        </AntFooter>
    );
};

export default Footer;