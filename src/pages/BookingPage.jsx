// src/pages/BookingPage.jsx (BẢN FULL UI & AUTHENTICATED CHECK)

import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Spin, notification, Result, Button, Row, Col, Typography, Tag } from 'antd';
import { 
    ArrowRightOutlined, CrownFilled, CheckCircleOutlined, ThunderboltFilled
} from '@ant-design/icons';
import axios from '../api/axios';
import SeatMap from '../components/booking/SeatMap';
import { useAuth } from '../contexts/AuthContext'; // 1. IMPORT AUTH

const { Title, Text } = Typography;
const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

const BookingPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth(); // 2. LẤY STATE LOGIN

    const [flight, setFlight] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [totalPrice, setTotalPrice] = useState(0);

    // ... (Giữ nguyên các useEffect load data và tính tiền)
    // Kiểm tra xem có ghế Thương gia nào được chọn không
    const hasBusinessSeat = useMemo(() => {
        return selectedSeats.some(s => s.class === 'business');
    }, [selectedSeats]);

    useEffect(() => {
        const fetchFlightDetails = async () => {
            setIsLoading(true);
            try {
                const response = await axios.get(`/flights/${id}`);
                if (response.EC === 0) {
                    setFlight(response.DT);
                } else {
                    setError(response.EM || 'Không tìm thấy chuyến bay.');
                }
            } catch (err) {
                setError('Có lỗi xảy ra, không thể tải thông tin chuyến bay.');
            } finally {
                setIsLoading(false);
            }
        };
        fetchFlightDetails();
    }, [id]);

    useEffect(() => {
        if (flight) {
            const newTotalPrice = selectedSeats.reduce((total, seat) => {
                const price = flight.basePrice[seat.class];
                return total + price;
            }, 0);
            setTotalPrice(newTotalPrice);
        }
    }, [selectedSeats, flight]);


    const handleSeatSelect = (seat) => {
        setSelectedSeats(prevSelected => {
            const isAlreadySelected = prevSelected.some(s => s.number === seat.number);
            if (isAlreadySelected) {
                return prevSelected.filter(s => s.number !== seat.number);
            } else {
                return [...prevSelected, seat];
            }
        });
    };
    
    const handleContinue = () => {
        // 3. KIỂM TRA ĐĂNG NHẬP TRƯỚC KHI TIẾP TỤC
        if (!isAuthenticated) {
            notification.info({
                message: 'Vui lòng đăng nhập',
                description: 'Bạn cần đăng nhập để tiếp tục đặt vé.',
            });
            // Lưu lại URL hiện tại (để quay lại nếu cần) - logic đơn giản thì chỉ cần đá về login
            navigate('/login');
            return;
        }

        const bookingInfo = {
            flight,
            selectedSeats,
            totalPrice,
        };
        navigate('/passenger-info', { state: { bookingInfo } });
    };

    // ... (Phần TicketPerks và return giữ nguyên, copy lại từ phiên bản UI xịn ở trên)
    const TicketPerks = () => {
        if (selectedSeats.length === 0) return null;
        const isBusiness = hasBusinessSeat;
        const color = isBusiness ? '#d48806' : '#006ce4';
        const bgColor = isBusiness ? '#fffbe6' : '#e6f7ff';
        const title = isBusiness ? 'QUYỀN LỢI THƯƠNG GIA' : 'TIỆN ÍCH PHỔ THÔNG';
        const perks = isBusiness 
            ? ['Hành lý 32kg', 'Phòng chờ VIP', 'Suất ăn cao cấp', 'Lối đi ưu tiên'] 
            : ['Hành lý 7kg', 'Nước uống miễn phí', 'Cổng sạc USB'];

        return (
            <div style={{ marginTop: '15px', padding: '12px', background: bgColor, borderRadius: '8px', border: `1px dashed ${color}` }}>
                <div style={{ color: color, fontWeight: 'bold', fontSize: '0.8rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    {isBusiness ? <CrownFilled /> : <CheckCircleOutlined />} {title}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {perks.map((p, i) => (
                        <Tag key={i} color={isBusiness ? 'orange' : 'blue'} style={{ margin: 0 }}>{p}</Tag>
                    ))}
                </div>
            </div>
        );
    };

    if (isLoading) { return <div style={{ textAlign: 'center', padding: '100px' }}><Spin size="large" /></div>; }
    if (error) { return <Result status="error" title="Lỗi tải dữ liệu" subTitle={error} extra={<Button onClick={() => navigate('/')}>Về Trang chủ</Button>} />; }

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <Title level={2} style={{ marginBottom: '8px' }}>Chọn ghế cho chuyến bay</Title>
                <Text type="secondary" style={{ fontSize: '1.1rem' }}>
                     {flight?.flightNumber} <ArrowRightOutlined style={{fontSize: '0.8rem'}}/> {flight?.departureAirport.city} đến {flight?.arrivalAirport.city}
                </Text>
            </div>

            <Row gutter={[48, 32]}>
                <Col xs={24} md={15} lg={16}>
                    {flight && (
                        <SeatMap
                            seats={flight.seats}
                            selectedSeats={selectedSeats}
                            onSeatSelect={handleSeatSelect}
                        />
                    )}
                </Col>
                
                <Col xs={24} md={9} lg={8} style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
                    <div style={{
                        background: 'var(--component-bg)',
                        borderRadius: '24px',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
                        border: hasBusinessSeat ? '2px solid #d48806' : '1px solid var(--border-color)', 
                        overflow: 'hidden',
                        position: 'relative',
                        transition: 'all 0.3s ease'
                    }}>
                        {/* Header Vé */}
                        <div style={{ 
                            padding: '20px 24px', 
                            background: hasBusinessSeat ? 'linear-gradient(135deg, #d48806 0%, #ffd666 100%)' : 'var(--background-color)',
                            color: hasBusinessSeat ? 'white' : 'inherit',
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                        }}>
                            <Text strong style={{ fontSize: '1.2rem', color: 'inherit' }}>
                                {flight.departureAirport.iataCode} <ArrowRightOutlined /> {flight.arrivalAirport.iataCode}
                            </Text>
                            {hasBusinessSeat && <Tag color="#fff" style={{color:'#d48806', fontWeight:'bold', margin:0}}>VIP</Tag>}
                        </div>

                        <div style={{ padding: '20px 24px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                <Text type="secondary">Ngày đi</Text>
                                <Text strong>{new Date(flight.departureTime).toLocaleDateString('vi-VN')}</Text>
                            </div>
                            
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', alignItems: 'flex-start' }}>
                                <Text type="secondary">Ghế đã chọn</Text>
                                <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', justifyContent: 'flex-end', width: '60%' }}>
                                    {selectedSeats.length > 0 ? selectedSeats.map(s => (
                                        <Tag key={s.number} color={s.class === 'business' ? 'gold' : 'blue'} style={{margin: 0, fontWeight: 600}}>
                                            {s.number}
                                        </Tag>
                                    )) : <Text disabled>Chưa chọn</Text>}
                                </div>
                            </div>

                            <TicketPerks />
                        
                        </div>

                        <div style={{ position: 'relative', height: '20px', width: '100%', background: 'var(--component-bg)' }}>
                             <div style={{ position: 'absolute', top: '50%', left: '-10px', width: '20px', height: '20px', background: '#f7f9fa', borderRadius: '50%' }}></div>
                             <div style={{ position: 'absolute', top: '50%', right: '-10px', width: '20px', height: '20px', background: '#f7f9fa', borderRadius: '50%' }}></div>
                             <div style={{ borderTop: '2px dashed var(--border-color)', width: '100%', position: 'absolute', top: '50%' }}></div>
                        </div>

                        <div style={{ padding: '20px 24px 30px' }}>
                             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                                <Text type="secondary">Giá vé:</Text>
                                <Text>{formatCurrency(totalPrice * 0.9)}</Text> 
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                <Text type="secondary">Thuế & Phí:</Text>
                                <Text>{formatCurrency(totalPrice * 0.1)}</Text> 
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', padding: '10px', background: 'var(--background-color)', borderRadius: '8px' }}>
                                <Text strong style={{ fontSize: '1.1rem' }}>TỔNG CỘNG</Text>
                                <Title level={3} style={{ color: hasBusinessSeat ? '#d48806' : 'var(--primary-color)', margin: 0 }}>
                                    {formatCurrency(totalPrice)}
                                </Title>
                            </div>

                            <Button
                                type="primary"
                                size="large"
                                block
                                disabled={selectedSeats.length === 0}
                                onClick={handleContinue}
                                icon={<ThunderboltFilled />}
                                style={{ 
                                    height: '55px', borderRadius: '12px', fontSize: '1.1rem', fontWeight: '700',
                                    background: hasBusinessSeat ? 'linear-gradient(135deg, #d48806, #ffc53d)' : undefined, 
                                    borderColor: hasBusinessSeat ? '#d48806' : undefined,
                                    boxShadow: hasBusinessSeat ? '0 5px 20px rgba(212, 136, 6, 0.4)' : '0 5px 20px rgba(0, 108, 228, 0.3)'
                                }}
                            >
                                Tiếp tục
                            </Button>
                        </div>
                    </div>
                </Col>
            </Row>
        </div>
    );
};

export default BookingPage;