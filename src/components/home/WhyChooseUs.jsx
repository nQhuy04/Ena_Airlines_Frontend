// src/components/home/WhyChooseUs.jsx (RỰC RỠ SẮC MÀU)
import React from 'react';
import { Row, Col, Typography } from 'antd';
import { SafetyCertificateFilled, ClockCircleFilled, SmileFilled, SketchOutlined } from '@ant-design/icons';
import './HomeComponents.css';

const { Title, Paragraph } = Typography;

const features = [
    { 
        icon: <SafetyCertificateFilled />, 
        title: "An toàn tuyệt đối", 
        desc: "Tiêu chuẩn an toàn hàng không quốc tế.",
        // Gradient Xanh biển
        color: "linear-gradient(135deg, #006ce4 0%, #00d2ff 100%)"
    },
    { 
        icon: <ClockCircleFilled />, 
        title: "Đúng giờ", 
        desc: "Cam kết tỷ lệ đúng giờ cao nhất.",
        // Gradient Tím
        color: "linear-gradient(135deg, #722ed1 0%, #eb2f96 100%)" 
    },
    { 
        icon: <SmileFilled />, 
        title: "Tận tâm", 
        desc: "Đội ngũ chuyên nghiệp, thân thiện.",
        // Gradient Cam Vàng
        color: "linear-gradient(135deg, #fa8c16 0%, #ffd666 100%)"
    },
    { 
        icon: <SketchOutlined />, // Đổi icon Kim cương cho "Giá tốt"
        title: "Giá tốt nhất", 
        desc: "Luôn có vé rẻ và ưu đãi mỗi ngày.",
        // Gradient Xanh Lá
        color: "linear-gradient(135deg, #13c2c2 0%, #52c41a 100%)"
    },
];

const WhyChooseUs = () => {
    return (
        <div className="why-choose-section">
             {/* Thay đổi tiêu đề dùng class gradient text mới */}
            <Title level={2} className="section-title-gradient" style={{ marginBottom: '50px' }}>
                Trải nghiệm đẳng cấp cùng ENA Airlines
            </Title>
            
            <Row gutter={[48, 48]} justify="center">
                {features.map((item, index) => (
                    <Col key={index} xs={24} sm={12} md={6} style={{ textAlign: 'center' }}>
                        {/* Gắn màu gradient vào background của icon */}
                        <div className="feature-icon-wrapper" style={{ background: item.color }}>
                            {item.icon}
                        </div>
                        <Title level={4} style={{ marginBottom: '8px' }}>{item.title}</Title>
                        <Paragraph type="secondary">{item.desc}</Paragraph>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default WhyChooseUs;