// src/components/home/Testimonials.jsx (SỬ DỤNG REACT-FAST-MARQUEE)

import React, { useState, useEffect } from 'react';
import { Card, Avatar, Rate, Typography } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import axios from '../../api/axios';
import Marquee from "react-fast-marquee"; // <<-- Thư viện mới siêu mượt
import './Testimonials.css';

const { Title, Paragraph, Text } = Typography;

const Testimonials = () => {
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const response = await axios.get('/reviews');
                if (response.EC === 0) {
                    setReviews(response.DT);
                }
            } catch (error) {
                console.error(error);
            }
        };
        fetchReviews();
    }, []);

    if (reviews.length === 0) return null;

    return (
        <div className="testimonials-section">
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <Title level={2}>Khách hàng nói gì về chúng tôi?</Title>
                <Paragraph style={{ fontSize: '1.1rem', color: 'var(--light-text-color)' }}>
                    Hơn 10.000+ hành khách đã tin tưởng và hài lòng với dịch vụ của ENA Airlines.
                </Paragraph>
            </div>

            {/* 
                speed: Tốc độ di chuyển (càng nhỏ càng chậm) 
                gradient: Tạo hiệu ứng mờ 2 bên
                pauseOnHover: Di chuột vào tự đứng yên
            */}
            <Marquee speed={40} pauseOnHover={true} gradient={true} gradientColor={[255, 255, 255]}>
                <div style={{ display: 'flex', padding: '10px 0' }}>
                    {reviews.map((review) => (
                        <div key={review._id} className="marquee-item">
                            <Card className="review-card" bordered={false}>
                                <div className="review-header">
                                    <Avatar 
                                        size={50} 
                                        icon={<UserOutlined />} 
                                        style={{ backgroundColor: '#87d068', minWidth: '50px' }}
                                        src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${review.user?.name || 'User'}`} 
                                    />
                                    <div className="reviewer-info">
                                        <Text strong className="reviewer-name">{review.user?.name || 'Ẩn danh'}</Text>
                                        <Rate disabled defaultValue={review.rating} style={{ fontSize: '14px', color: '#fadb14' }} />
                                    </div>
                                </div>
                                <Paragraph ellipsis={{ rows: 3, expandable: false }} className="review-content">
                                    "{review.comment}"
                                </Paragraph>
                            </Card>
                        </div>
                    ))}
                </div>
            </Marquee>
        </div>
    );
};

export default Testimonials;