// src/components/home/TravelBlog.jsx

import React from 'react';
import { Row, Col, Typography, Card } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import './HomeComponents.css';

const { Title, Paragraph } = Typography;

const blogs = [
    {
        img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop',
        date: '20 Tháng 11, 2025',
        title: 'Kinh nghiệm săn vé máy bay Tết giá rẻ không thể bỏ qua',
        desc: 'Bỏ túi ngay những mẹo nhỏ này để tiết kiệm chi phí cho chuyến về quê ăn Tết của bạn...'
    },
    {
        img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop',
        date: '15 Tháng 11, 2025',
        title: 'Top 10 món ăn đường phố phải thử khi đến Đà Nẵng',
        desc: 'Ẩm thực Đà Nẵng luôn níu chân du khách với Mì Quảng, Bánh Xèo và Hải sản tươi ngon...'
    },
    {
        img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1938&auto=format&fit=crop',
        date: '10 Tháng 11, 2025',
        title: 'Hành lý ký gửi: Những quy định mới nhất năm 2025',
        desc: 'Cập nhật những thay đổi về quy định hành lý để tránh rắc rối tại sân bay...'
    }
];

const TravelBlog = () => {
    return (
        <div className="travel-blog-section">
            {/* Header của Section */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '40px' }}>
                <div>
                    <Title level={2} className="section-title-gradient" style={{ textAlign: 'left', margin: 0 }}>
                        Cẩm nang du lịch
                    </Title>
                    <Paragraph type="secondary" style={{ fontSize: '1.1rem', marginTop: '8px', maxWidth: '600px' }}>
                        Khám phá văn hóa, ẩm thực và bí kíp dịch chuyển
                    </Paragraph>
                </div>
                <a href="#" style={{ fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    Xem tất cả <ArrowRightOutlined />
                </a>
            </div>

            {/* Grid bài viết */}
            <Row gutter={[32, 32]}>
                {blogs.map((blog, index) => (
                    <Col key={index} xs={24} md={8}>
                        {/* Thẻ Card Custom */}
                        <div className="blog-card">
                            {/* Phần Ảnh có hiệu ứng Zoom */}
                            <div className="blog-img-wrapper">
                                <div className="blog-overlay"></div>
                                <img src={blog.img} alt={blog.title} />
                            </div>
                            
                            {/* Phần nội dung */}
                            <div className="blog-content">
                                <span className="blog-date">{blog.date}</span>
                                <h3 className="blog-title">{blog.title}</h3>
                                <Paragraph 
                                    className="blog-desc" 
                                    ellipsis={{ rows: 2 }}
                                >
                                    {blog.desc}
                                </Paragraph>
                            </div>
                        </div>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default TravelBlog;