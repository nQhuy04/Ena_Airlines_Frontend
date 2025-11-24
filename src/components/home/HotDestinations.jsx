// src/components/home/HotDestinations.jsx

import React, { useMemo } from 'react';
import { Card, Typography, Row, Col, Spin } from 'antd';
import { Link } from 'react-router-dom';
import { useAirports } from '../../contexts/AirportContext'; // Sử dụng Context để lấy dữ liệu sân bay
import './HomeComponents.css';

const { Title } = Typography;

const HotDestinations = () => {
    // Lấy danh sách sân bay mới nhất từ Context
    const { airports, isLoading } = useAirports(); 

    // Tính toán danh sách điểm đến dựa trên dữ liệu thật
    const destinations = useMemo(() => {
        // Nếu chưa tải xong danh sách sân bay, trả về rỗng
        if (isLoading || !airports || airports.length === 0) return [];

        // Hàm tìm ID theo mã IATA (Ví dụ tìm ID của 'SGN')
        const getId = (code) => airports.find(a => a.iataCode === code)?._id;
        const getName = (code) => airports.find(a => a.iataCode === code)?.city;

        // Danh sách cấu hình cứng (nhưng ID sẽ động)
        const rawData = [
            { 
                fromCode: 'SGN', toCode: 'HAN', // TP.HCM -> Hà Nội
                price: '1.500.000', 
                img: 'https://media.truhomes.vn/u/truhomes/img/news/2023/11/23/04/54/ho-tay-quan-tay-ho-tp-ha-noi-1700668451.2687.jpg' 
            },
            { 
                fromCode: 'HAN', toCode: 'DAD', // Hà Nội -> Đà Nẵng
                price: '999.000', 
                img: 'https://vcdn1-dulich.vnecdn.net/2022/06/03/cauvang-1654247842-9403-1654247849.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=Swd6JjpStebEzT6WARcoOA' 
            },
            { 
                fromCode: 'SGN', toCode: 'PQC', // TP.HCM -> Phú Quốc
                price: '799.000', 
                img: 'https://ik.imagekit.io/tvlk/blog/2025/02/YxzFGZxQ-kinh-nghiem-du-lich-phu-quoc-6.jpg' 
            },
            { 
                fromCode: 'DAD', toCode: 'SGN', // Đà Nẵng -> TP.HCM
                price: '1.200.000', 
                img: 'https://bcp.cdnchinhphu.vn/334894974524682240/2025/6/30/tphcm-1-1751245519173693919081.jpg' 
            },
        ];

        // Map lại để gắn ID thật từ database vào
        return rawData.map(item => ({
            ...item,
            fromId: getId(item.fromCode),
            toId: getId(item.toCode),
            fromName: getName(item.fromCode) || item.fromCode,
            toName: getName(item.toCode) || item.toCode,
        })).filter(item => item.fromId && item.toId); // Chỉ lấy những chặng mà hệ thống tìm thấy ID
        
    }, [airports, isLoading]);

    if (isLoading) {
        return <div style={{ textAlign: 'center', padding: '40px' }}><Spin size="large" /></div>;
    }

    return (
        <div className="hot-destinations-section">
            <Title level={2} className="section-title-gradient" style={{ textAlign: 'center', marginBottom: '32px' }}>Điểm đến yêu thích</Title>
            <Row gutter={[24, 24]}>
                {destinations.map((dest, index) => (
                    <Col key={index} xs={24} sm={12} md={6}>
                        <Link to={`/flights?from=${dest.fromId}&to=${dest.toId}`}>
                            <Card
                                hoverable
                                className="destination-card"
                                cover={<img alt={dest.toName} src={dest.img} className="destination-img" />}
                            >
                                <Card.Meta 
                                    title={`${dest.fromName} → ${dest.toName}`} 
                                    description={
                                        <span style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>
                                            Chỉ từ {dest.price} VND
                                        </span>
                                    } 
                                />
                            </Card>
                        </Link>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default HotDestinations;