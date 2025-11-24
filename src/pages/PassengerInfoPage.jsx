// src/pages/PassengerInfoPage.jsx (PHIÊN BẢN ULTRA-PREMIUM)

import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Row, Col, Form, Input, Button, Typography, notification, Result, Spin } from 'antd';
import { 
    UserOutlined, MailOutlined, PhoneOutlined, SafetyCertificateOutlined, 
    ArrowRightOutlined, CheckCircleFilled, HomeOutlined, RocketOutlined,
    ThunderboltFilled, CrownFilled, CheckCircleOutlined 
} from '@ant-design/icons';
import axios from '../api/axios';
import './PassengerInfoPage.css';

const { Title, Text } = Typography;
const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

const PassengerInfoPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [form] = Form.useForm();

    const [bookingInfo, setBookingInfo] = useState(location.state?.bookingInfo);
    const isSuccessMode = location.state?.successMode;
    const bookingResult = location.state?.bookingResult;
    
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Kiểm tra vé VIP (logic giống trang trước)
    const hasBusinessSeat = bookingInfo?.selectedSeats?.some(s => s.class === 'business');

    useEffect(() => {
        if (!bookingInfo && !isSuccessMode) navigate('/');
    }, [bookingInfo, isSuccessMode, navigate]);

    const onFinish = (values) => {
        const passengers = bookingInfo.selectedSeats.map(seat => ({
            fullName: values.passengers[seat.number],
        }));
        const bookingPayload = {
            flight: bookingInfo.flight._id,
            passengers,
            seatNumbers: bookingInfo.selectedSeats.map(seat => ({ seatNumber: seat.number })),
        };
        // Chuyển hướng sang Payment
        navigate('/payment', { state: { bookingPayload, totalPrice: bookingInfo.totalPrice } });
    };
    
    if (isSuccessMode && bookingResult) {
        // ... (Giao diện Success giữ nguyên - đoạn code này bạn đã có rồi) ...
        // (Tôi để ngắn gọn ở đây để tập trung vào phần Form nhé)
        return (
            <div className="success-screen-container">
                <div className="success-card">
                    <div className="success-icon-wrapper"><CheckCircleFilled /></div>
                    <Title level={2} style={{marginBottom:10}}>Thanh toán thành công!</Title>
                    <Text type="secondary" style={{fontSize:'1.1rem'}}>Vé điện tử đã được gửi đến email của bạn.</Text>
                    <div className="booking-code-box">
                        <div className="booking-code-label">Mã đặt chỗ</div>
                        <div className="booking-code-value">{bookingResult.bookingCode}</div>
                    </div>
                    <div className="success-actions">
                        <Button size="large" icon={<HomeOutlined/>} onClick={()=>navigate('/')}>Về trang chủ</Button>
                        <Button type="primary" size="large" icon={<RocketOutlined/>} onClick={()=>navigate('/my-bookings')}>Xem vé</Button>
                    </div>
                </div>
            </div>
        )
    }

    if (!bookingInfo) return null;

    return (
        <div className="passenger-page-container">
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px' }}>
                
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <Title level={2} style={{ margin: 0 }}>Thông tin hành khách</Title>
                    <Text type="secondary" style={{fontSize: '1.1rem'}}>Chỉ còn một bước nữa thôi, chuyến bay đang chờ bạn!</Text>
                </div>

                <Row gutter={[48, 32]}>
                    
                    {/* --- CỘT TRÁI: FORM (CARD HIỆN ĐẠI) --- */}
                    <Col xs={24} md={15} lg={16}>
                        <div className="passenger-form-card">
                            <Form form={form} layout="vertical" onFinish={onFinish} size="large">
                                
                                {/* KHỐI 1: HÀNH KHÁCH */}
                                <div className="form-section">
                                    <div className="section-header">
                                        <div className="section-icon"><UserOutlined /></div>
                                        <Title level={4} style={{ margin: 0 }}>Ai sẽ bay?</Title>
                                    </div>

                                    {bookingInfo.selectedSeats.map((seat, index) => (
                                        <div key={seat.number} className="passenger-input-group">
                                            <div style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
                                                <Text strong>Hành khách {index + 1}</Text>
                                                <div className={`seat-badge ${seat.class}`}>
                                                    {seat.number} • {seat.class === 'business' ? 'Thương gia' : 'Phổ thông'}
                                                </div>
                                            </div>
                                            <Form.Item
                                                name={['passengers', seat.number]}
                                                rules={[{ required: true, message: 'Vui lòng nhập họ tên đúng như CCCD/Hộ chiếu' }]}
                                                style={{ marginBottom: 0 }}
                                            >
                                                <Input placeholder="VD: NGUYEN VAN A" className="custom-input" />
                                            </Form.Item>
                                        </div>
                                    ))}
                                </div>

                                {/* KHỐI 2: LIÊN HỆ */}
                                <div className="form-section" style={{ marginTop: '30px' }}>
                                    <div className="section-header">
                                        <div className="section-icon warning"><SafetyCertificateOutlined /></div>
                                        <div>
                                            <Title level={4} style={{ margin: 0 }}>Thông tin liên hệ</Title>
                                            <Text type="secondary" style={{ fontSize: '0.85rem' }}>Vé điện tử sẽ được gửi về địa chỉ này.</Text>
                                        </div>
                                    </div>
                                    
                                    <Row gutter={16}>
                                        <Col span={12}>
                                            <Form.Item name="email" rules={[{ required: true, type: 'email', message: 'Email không hợp lệ' }]}>
                                                <Input prefix={<MailOutlined style={{color: '#bfbfbf'}}/>} placeholder="Email" className="custom-input" />
                                            </Form.Item>
                                        </Col>
                                        <Col span={12}>
                                            <Form.Item name="phone" rules={[{ required: true, message: 'SĐT là bắt buộc' }]}>
                                                <Input prefix={<PhoneOutlined style={{color: '#bfbfbf'}}/>} placeholder="Số điện thoại" className="custom-input" />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                </div>
                                
                                <Button htmlType="submit" id="submit-btn" style={{ display: 'none' }} />
                            </Form>
                        </div>
                    </Col>

                    {/* --- CỘT PHẢI: VÉ RICH TICKET (COPY STYLE TỪ BOOKING PAGE) --- */}
                    <Col xs={24} md={9} lg={8} style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
                        <div className={`ticket-summary ${hasBusinessSeat ? 'ticket-vip' : ''}`}>
                            
                            {/* HEADER VÉ */}
                            <div className="ticket-top">
                                <div className="route-display">
                                    <span>{bookingInfo.flight.departureAirport.iataCode}</span>
                                    <ArrowRightOutlined style={{fontSize:'0.9rem'}}/>
                                    <span>{bookingInfo.flight.arrivalAirport.iataCode}</span>
                                </div>
                                {hasBusinessSeat && <div className="vip-badge"><CrownFilled /> VIP</div>}
                            </div>

                            {/* BODY VÉ */}
                            <div className="ticket-middle">
                                <div className="info-row">
                                    <span className="label">Chuyến bay</span>
                                    <span className="value">{bookingInfo.flight.flightNumber}</span>
                                </div>
                                <div className="info-row">
                                    <span className="label">Ngày bay</span>
                                    <span className="value">{new Date(bookingInfo.flight.departureTime).toLocaleDateString('vi-VN')}</span>
                                </div>
                                <div className="info-row">
                                    <span className="label">Ghế ({bookingInfo.selectedSeats.length})</span>
                                    <div className="seat-tags">
                                        {bookingInfo.selectedSeats.map(s => (
                                            <span key={s.number} className={`mini-seat-tag ${s.class}`}>
                                                {s.number}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* RĂNG CƯA XÉ VÉ */}
                            <div className="ticket-rip">
                                <div className="rip-hole-left"></div>
                                <div className="rip-line"></div>
                                <div className="rip-hole-right"></div>
                            </div>

                            {/* FOOTER VÉ & TOTAL */}
                            <div className="ticket-bottom">
                                <div className="total-display">
                                    <span className="label">Tổng thanh toán</span>
                                    <span className="total-price">{formatCurrency(bookingInfo.totalPrice)}</span>
                                </div>
                                
                                <Button
                                    type="primary"
                                    size="large"
                                    block
                                    className={`action-btn ${hasBusinessSeat ? 'btn-vip' : ''}`}
                                    onClick={() => document.getElementById('submit-btn').click()}
                                    icon={<ThunderboltFilled />}
                                >
                                    Thanh toán ngay
                                </Button>
                            </div>
                        </div>
                    </Col>

                </Row>
            </div>
        </div>
    );
};

export default PassengerInfoPage;