// src/pages/MyBookingsPage.jsx (BẢN FULL: HỦY VÉ + HOÀN TIỀN + ĐÁNH GIÁ)

import React, { useState, useEffect } from 'react';
import { Spin, Typography, Empty, Result, Tag, Divider, Row, Col, Button, Popconfirm, notification, Modal, Form, Input, Rate } from 'antd';
import { 
    RocketOutlined, CalendarOutlined, QrcodeOutlined, 
    CheckCircleFilled, ClockCircleFilled, CloseCircleFilled, DeleteOutlined, 
    InfoCircleOutlined, StarOutlined, StarFilled 
} from '@ant-design/icons';
import axios from '../api/axios';
import './MyBookingsPage.css';

const { Title, Text } = Typography;
const { TextArea } = Input;

const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('vi-VN', {
        day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
};

const MyBookingsPage = () => {
    const [bookings, setBookings] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // --- STATE CHO REVIEW ---
    const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
    const [form] = Form.useForm();
    
    const fetchMyBookings = async () => {
        if (bookings.length === 0) setIsLoading(true);
        try {
            const response = await axios.get('/bookings/my-bookings');
            if (response.EC === 0) {
                setBookings(response.DT);
            } else {
                setError(response.EM || 'Không thể tải danh sách chuyến bay.');
            }
        } catch (err) {
            console.error("Error fetching bookings:", err);
            setError('Đã có lỗi xảy ra. Vui lòng thử lại.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchMyBookings();
    }, []);

    // --- LOGIC HỦY VÉ ---
    const handleCancelBooking = async (bookingId) => {
        try {
            const response = await axios.patch(`/bookings/${bookingId}/status`, { status: 'cancelled' });
            if (response.EC === 0) {
                notification.success({ 
                    message: 'Hủy vé thành công', 
                    description: 'Yêu cầu hủy đã được xử lý. Số tiền hoàn lại sẽ được gửi về tài khoản của bạn trong 24h.' 
                });
                fetchMyBookings(); 
            } else {
                notification.error({ message: 'Lỗi', description: response.EM });
            }
        } catch (error) {
            notification.error({ message: 'Lỗi server', description: 'Không thể hủy vé lúc này.' });
        }
    };

    // --- LOGIC GỬI ĐÁNH GIÁ ---
    const handleReviewSubmit = async (values) => {
        try {
            const response = await axios.post('/reviews', values);
            if (response.EC === 0 || response.status === 200) {
                notification.success({ message: 'Cảm ơn đánh giá của bạn!', description: 'Ý kiến của bạn giúp chúng tôi phục vụ tốt hơn.' });
                setIsReviewModalOpen(false);
                form.resetFields();
            } else {
                notification.error({ message: 'Lỗi', description: 'Không thể gửi đánh giá.' });
            }
        } catch (error) {
            notification.error({ message: 'Lỗi', description: 'Đã có lỗi xảy ra.' });
        }
    };

    const openReviewModal = () => {
        setIsReviewModalOpen(true);
    };

    const renderStatus = (status) => {
        if (!status) return <Tag>UNKNOWN</Tag>;
        switch (status) {
            case 'confirmed':
                return <Tag icon={<CheckCircleFilled />} color="success">ĐÃ XUẤT VÉ</Tag>;
            case 'pending':
                return <Tag icon={<ClockCircleFilled />} color="gold">CHỜ DUYỆT</Tag>;
            case 'pending_payment':
                return <Tag icon={<ClockCircleFilled />} color="warning">CHỜ THANH TOÁN</Tag>;
            case 'cancelled':
                return <Tag icon={<CloseCircleFilled />} color="error">ĐÃ HỦY</Tag>;
            default:
                return <Tag>{status.toUpperCase()}</Tag>;
        }
    };

    if (isLoading) return <div style={{ textAlign: 'center', padding: '100px' }}><Spin size="large" /></div>;
    if (error) return <Result status="error" title="Tải dữ liệu thất bại" subTitle={error} />;

    return (
        <div className="my-bookings-container">
            <Title level={2} style={{ marginBottom: '32px' }}>Chuyến bay của tôi</Title>
            
            {bookings && bookings.length > 0 ? (
                bookings.map(booking => {
                    if (!booking || !booking.flight) return null;

                    const canCancel = booking.status === 'pending' || booking.status === 'pending_payment';
                    const canReview = booking.status === 'confirmed';
                    
                    // Tính toán hoàn tiền (Giả lập 85%)
                    const refundRate = 0.85;
                    const feeRate = 1 - refundRate;
                    const refundAmount = booking.totalAmount * refundRate;
                    const feeAmount = booking.totalAmount * feeRate;

                    return (
                        <div key={booking._id} className="booking-card">
                            <div className="booking-header">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <QrcodeOutlined style={{ fontSize: '1.2rem', color: 'var(--primary-color)' }} />
                                    <Text strong>Mã đặt chỗ: <span style={{ color: 'var(--primary-color)', fontSize: '1.1rem' }}>{booking.bookingCode}</span></Text>
                                </div>
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                    {renderStatus(booking.status)}
                                    
                                    {/* NÚT HỦY VÉ */}
                                    {canCancel && (
                                        <Popconfirm
                                            title={<span style={{ fontSize: '16px' }}>Xác nhận hủy vé?</span>}
                                            description={
                                                <div style={{ maxWidth: '350px', marginTop: '10px' }}>
                                                    <p style={{ marginBottom: '10px' }}>Hành động này sẽ hủy bỏ vé và nhả ghế ngay lập tức.</p>
                                                    <div style={{ background: '#fffbe6', border: '1px solid #ffe58f', padding: '12px', borderRadius: '6px' }}>
                                                        <div style={{ fontWeight: 'bold', color: '#d48806', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                                            <InfoCircleOutlined /> CHÍNH SÁCH HOÀN TIỀN
                                                        </div>
                                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px' }}>
                                                            <span>Giá vé gốc:</span>
                                                            <span>{new Intl.NumberFormat('vi-VN').format(booking.totalAmount)} đ</span>
                                                        </div>
                                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px', color: '#cf1322' }}>
                                                            <span>Phí hủy vé (15%):</span>
                                                            <span>- {new Intl.NumberFormat('vi-VN').format(feeAmount)} đ</span>
                                                        </div>
                                                        <div style={{ borderTop: '1px dashed #d9d9d9', paddingTop: '6px', marginTop: '6px', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', color: '#28a745', fontSize: '14px' }}>
                                                            <span>SỐ TIỀN HOÀN LẠI:</span>
                                                            <span>{new Intl.NumberFormat('vi-VN').format(refundAmount)} đ</span>
                                                        </div>
                                                    </div>
                                                    <p style={{ fontSize: '12px', color: '#888', marginTop: '8px' }}>
                                                        * Số tiền hoàn lại sẽ được tự động chuyển về tài khoản của bạn trong 24h làm việc.
                                                    </p>
                                                </div>
                                            }
                                            onConfirm={() => handleCancelBooking(booking._id)}
                                            okText="Đồng ý Hủy"
                                            cancelText="Quay lại"
                                            okButtonProps={{ danger: true }}
                                        >
                                            <Button size="small" danger icon={<DeleteOutlined />}>Hủy yêu cầu</Button>
                                        </Popconfirm>
                                    )}

                                    {/* NÚT VIẾT ĐÁNH GIÁ */}
                                    {canReview && (
                                        <Button 
                                            size="small" 
                                            type="primary" 
                                            ghost 
                                            icon={<StarOutlined />}
                                            onClick={openReviewModal}
                                        >
                                            Đánh giá
                                        </Button>
                                    )}
                                </div>
                            </div>

                            <div className="booking-body">
                                <div className="flight-route-title">
                                    <Text strong style={{ fontSize: '1.3rem' }}>{booking.flight.departureAirport?.city} ({booking.flight.departureAirport?.iataCode})</Text>
                                    <RocketOutlined rotate={90} style={{ color: 'var(--light-text-color)', fontSize: '1rem' }} />
                                    <Text strong style={{ fontSize: '1.3rem' }}>{booking.flight.arrivalAirport?.city} ({booking.flight.arrivalAirport?.iataCode})</Text>
                                </div>

                                <Row gutter={[24, 24]}>
                                    <Col xs={24} md={16}>
                                        <div className="info-grid">
                                            <div>
                                                <div className="info-item-label">Ngày giờ bay</div>
                                                <div className="info-item-value"><CalendarOutlined /> {formatDate(booking.flight.departureTime)}</div>
                                            </div>
                                            <div>
                                                <div className="info-item-label">Chuyến bay</div>
                                                <div className="info-item-value">{booking.flight.flightNumber}</div>
                                            </div>
                                            <div>
                                                <div className="info-item-label">Máy bay</div>
                                                <div className="info-item-value">{booking.flight.aircraft?.model}</div>
                                            </div>
                                        </div>
                                    </Col>
                                    
                                    <Col xs={0} md={1} style={{ display: 'flex', justifyContent: 'center' }}>
                                        <Divider type="vertical" style={{ height: '100%' }} />
                                    </Col>

                                    <Col xs={24} md={7}>
                                        <div className="info-item-label">Ghế đã chọn ({Array.isArray(booking.bookedSeats) ? booking.bookedSeats.length : 0})</div>
                                        <div style={{ marginTop: '8px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                            {Array.isArray(booking.bookedSeats) && booking.bookedSeats.map(seat => (
                                                <Tag key={seat.seatNumber} color="blue" style={{ margin: 0, fontSize: '0.9rem', padding: '4px 10px' }}>
                                                    {seat.seatNumber}
                                                </Tag>
                                            ))}
                                        </div>
                                        
                                        <Divider style={{ margin: '12px 0' }}/>
                                        
                                        <div className="info-item-label">Tổng tiền</div>
                                        <div className="info-item-value" style={{ color: 'var(--primary-color)', fontSize: '1.2rem' }}>
                                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(booking.totalAmount || 0)}
                                        </div>
                                    </Col>
                                </Row>
                            </div>
                        </div>
                    );
                })
            ) : (
                <Empty description="Bạn chưa đặt chuyến bay nào." image={Empty.PRESENTED_IMAGE_SIMPLE} />
            )}

            {/* MODAL FORM VIẾT ĐÁNH GIÁ */}
            <Modal
                title={<div style={{display:'flex', alignItems:'center', gap:'10px'}}><StarFilled style={{color:'#fadb14'}}/> Viết đánh giá dịch vụ</div>}
                open={isReviewModalOpen}
                onCancel={() => setIsReviewModalOpen(false)}
                footer={null}
                centered
            >
                <div style={{marginBottom: '20px', color: '#666'}}>
                    Chia sẻ trải nghiệm của bạn về chuyến bay này để giúp chúng tôi và các khách hàng khác nhé.
                </div>
                <Form form={form} onFinish={handleReviewSubmit} layout="vertical">
                    <Form.Item label="Mức độ hài lòng" name="rating" initialValue={5} rules={[{ required: true }]}>
                        <Rate style={{ fontSize: 28, color: '#fadb14' }} />
                    </Form.Item>
                    <Form.Item label="Nhận xét của bạn" name="comment" rules={[{ required: true, message: 'Vui lòng viết vài dòng cảm nhận' }]}>
                        <TextArea rows={4} placeholder="Chuyến bay thế nào? Tiếp viên có nhiệt tình không?..." />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" block size="large" style={{ borderRadius: '8px', height: '45px', fontWeight: 600 }}>
                            Gửi đánh giá
                        </Button>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default MyBookingsPage;