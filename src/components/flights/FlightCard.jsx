// src/components/flights/FlightCard.jsx (TÍCH HỢP SO SÁNH HẠNG VÉ)

import React, { useState } from 'react';
import { Typography, Button, Tag, Tooltip, Modal } from 'antd';
import { 
    RocketOutlined, WifiOutlined, CoffeeOutlined, UsbOutlined, 
    InfoCircleOutlined, CheckCircleFilled, CloseCircleFilled, CrownFilled
} from '@ant-design/icons';
import { Link } from 'react-router-dom';
import './FlightCard.css';

const { Text, Title } = Typography;

// Hàm tiện ích
const formatTime = (dateString) => new Date(dateString).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
const formatDate = (dateString) => new Date(dateString).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });

const calculateDuration = (start, end) => {
    const diff = new Date(end) - new Date(start);
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.round((diff % 3600000) / 60000);
    return `${hours}h ${minutes}m`;
};

// Dữ liệu so sánh quyền lợi (Cứng)
const ticketClasses = [
    {
        name: 'Phổ Thông',
        code: 'ECONOMY',
        color: '#006ce4',
        benefits: [
            { name: 'Hành lý xách tay', value: '7kg' },
            { name: 'Hành lý ký gửi', value: '23kg' },
            { name: 'Suất ăn', value: 'Tiêu chuẩn (Nước & Snack)' },
            { name: 'Giải trí', value: 'Màn hình chung' },
            { name: 'Phòng chờ VIP', value: false },
            { name: 'Ưu tiên check-in', value: false },
            { name: 'Đổi vé/Hoàn tiền', value: 'Có phí' },
        ]
    },
    {
        name: 'Thương Gia',
        code: 'BUSINESS',
        color: '#d48806', // Màu vàng sang trọng
        isPremium: true,
        benefits: [
            { name: 'Hành lý xách tay', value: '10kg (2 kiện)' },
            { name: 'Hành lý ký gửi', value: '32kg' },
            { name: 'Suất ăn', value: 'Cao cấp (Menu nóng A la carte)' },
            { name: 'Giải trí', value: 'Màn hình riêng HD' },
            { name: 'Phòng chờ VIP', value: true },
            { name: 'Ưu tiên check-in', value: true },
            { name: 'Đổi vé/Hoàn tiền', value: 'Miễn phí' },
        ]
    }
];

const FlightCard = ({ flight }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    const duration = calculateDuration(flight.departureTime, flight.arrivalTime);
    const bookedSeats = flight.seatInfo ? flight.seatInfo.booked : 0;
    const totalSeats = flight.seatInfo ? flight.seatInfo.total : 0;

    return (
        <>
            <div className="flight-card">
                {/* --- PHẦN TRÁI --- */}
                <div className="ticket-left">
                    <div className="ticket-header">
                        <div className="airline-brand">
                            <div className="airline-logo-placeholder">
                                <RocketOutlined />
                            </div>
                            <div>
                                <Text strong style={{ fontSize: '1.1rem', display: 'block' }}>ENA Airlines</Text>
                                <Text type="secondary" style={{ fontSize: '0.8rem' }}>{flight.aircraft?.model}</Text>
                            </div>
                        </div>
                        <Tag color="blue">{formatDate(flight.departureTime)}</Tag>
                    </div>

                    <div className="ticket-route">
                        <div className="route-point">
                            <div className="route-time">{formatTime(flight.departureTime)}</div>
                            <div className="route-code">{flight.departureAirport?.iataCode}</div>
                            <div className="route-city">{flight.departureAirport?.city}</div>
                        </div>

                        <div className="route-duration">
                            <Text type="secondary">{duration}</Text>
                            <div className="plane-icon-track">
                                <RocketOutlined className="plane-icon" />
                            </div>
                            <Text type="secondary" style={{ fontSize: '0.8rem' }}>Bay thẳng</Text>
                        </div>

                        <div className="route-point">
                            <div className="route-time">{formatTime(flight.arrivalTime)}</div>
                            <div className="route-code">{flight.arrivalAirport?.iataCode}</div>
                            <div className="route-city">{flight.arrivalAirport?.city}</div>
                        </div>
                    </div>

                    <div className="ticket-footer">
                        <Tooltip title="Wifi tốc độ cao"><WifiOutlined style={{ color: 'var(--light-text-color)' }}/></Tooltip>
                        <Tooltip title="Suất ăn nhẹ"><CoffeeOutlined style={{ color: 'var(--light-text-color)' }}/></Tooltip>
                        <Tooltip title="Cổng sạc USB"><UsbOutlined style={{ color: 'var(--light-text-color)' }}/></Tooltip>
                        
                        {/* NÚT XEM QUYỀN LỢI MỚI */}
                        <div 
                            className="benefits-link" 
                            onClick={() => setIsModalOpen(true)}
                            style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--primary-color)', cursor: 'pointer', fontWeight: 500, fontSize: '0.85rem', marginLeft: '15px' }}
                        >
                            <InfoCircleOutlined /> Chi tiết hạng vé
                        </div>

                        <div style={{ marginLeft: 'auto' }}>
                            <Text type="secondary" style={{ fontSize: '0.85rem' }}>
                                Còn lại: <span style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>{totalSeats - bookedSeats}</span> ghế
                            </Text>
                        </div>
                    </div>
                </div>

                {/* --- PHẦN PHẢI --- */}
                <div className="ticket-right">
                    <div className="price-label">Giá vé một chiều</div>
                    <div className="price-tag">
                        {new Intl.NumberFormat('vi-VN').format(flight.basePrice.economy)} <small>VND</small>
                    </div>
                    
                    <Link to={`/booking/${flight._id}`} style={{ width: '100%' }}>
                        <Button type="primary" size="large" className="select-btn">
                            Chọn chuyến bay
                        </Button>
                    </Link>
                    
                    <Text type="secondary" style={{ fontSize: '0.75rem', marginTop: '12px' }}>
                        *Đã bao gồm thuế & phí
                    </Text>
                </div>
            </div>

            {/* --- MODAL SO SÁNH HẠNG VÉ --- */}
            <Modal
                title={<div style={{textAlign:'center', marginBottom:'20px', fontSize:'1.5rem'}}>Quyền lợi Hạng vé</div>}
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                footer={null}
                width={700}
                centered
            >
                <div className="benefits-table-container">
                    {ticketClasses.map((cls, index) => (
                        <div key={index} className="class-column" style={{ borderTop: `4px solid ${cls.color}`, background: cls.isPremium ? '#fffbe6' : 'white' }}>
                            <div className="class-header" style={{ color: cls.color }}>
                                {cls.isPremium && <CrownFilled style={{ marginRight: 5 }} />}
                                {cls.name.toUpperCase()}
                            </div>
                            <div className="class-price-sample">
                                {cls.isPremium ? 
                                    `${new Intl.NumberFormat('vi-VN').format(flight.basePrice.business)} ₫` : 
                                    `${new Intl.NumberFormat('vi-VN').format(flight.basePrice.economy)} ₫`
                                }
                            </div>
                            <div className="benefit-list">
                                {cls.benefits.map((item, idx) => (
                                    <div key={idx} className="benefit-item">
                                        <span className="benefit-name">{item.name}</span>
                                        <span className="benefit-value">
                                            {item.value === true ? <CheckCircleFilled style={{ color: '#52c41a' }} /> :
                                             item.value === false ? <CloseCircleFilled style={{ color: '#d9d9d9' }} /> : 
                                             <span style={{ fontWeight: 600 }}>{item.value}</span>}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </Modal>
        </>
    );
};

export default FlightCard;