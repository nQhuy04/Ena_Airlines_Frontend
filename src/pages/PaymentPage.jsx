// src/pages/PaymentPage.jsx

import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Row, Col, Card, Form, Input, Button, Typography, Divider, notification, Spin } from 'antd';
import { CreditCardOutlined, LockOutlined, CheckCircleFilled } from '@ant-design/icons';
import axios from '../api/axios';
import './PaymentPage.css';

const { Title, Text } = Typography;
const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

const PaymentPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [form] = Form.useForm();
    
    // Lấy dữ liệu booking từ trang trước
    const [bookingPayload, setBookingPayload] = useState(location.state?.bookingPayload);
    const [totalPrice, setTotalPrice] = useState(location.state?.totalPrice);
    
    const [isProcessing, setIsProcessing] = useState(false);

    // Bảo vệ route
    useEffect(() => {
        if (!bookingPayload) navigate('/');
    }, [bookingPayload, navigate]);

    // XỬ LÝ THANH TOÁN
    const onFinish = async (values) => {
        setIsProcessing(true);

        // 1. Giả lập độ trễ của ngân hàng (2 giây)
        await new Promise(resolve => setTimeout(resolve, 2000));

        try {
            // 2. Gọi API tạo booking thật
            const response = await axios.post('/bookings', bookingPayload);
            
            if (response.EC === 0) {
                // 3. Thành công -> Chuyển hướng sang trang Success kèm kết quả
                navigate('/passenger-info', { 
                    state: { 
                        bookingResult: response.DT, // Kết quả trả về từ backend (Mã vé...)
                        successMode: true // Cờ báo hiệu để hiển thị màn hình thành công
                    } 
                });
            } else {
                notification.error({ message: 'Thanh toán thất bại', description: response.EM });
                setIsProcessing(false);
            }
        } catch (error) {
            notification.error({ message: 'Lỗi giao dịch', description: 'Không thể kết nối đến cổng thanh toán.' });
            setIsProcessing(false);
        }
    };

    if (!bookingPayload) return null;

    return (
        <div className="payment-container">
            <Row gutter={[48, 32]} justify="center">
                {/* CỘT TRÁI: THÔNG TIN THẺ */}
                <Col xs={24} md={14}>
                    <div className="payment-section-title">
                        <CreditCardOutlined style={{ fontSize: '28px', color: 'var(--primary-color)' }} />
                        <Title level={2} style={{ margin: 0 }}>Thanh toán an toàn</Title>
                    </div>

                    {/* HÌNH ẢNH THẺ VISA ẢO */}
                    <div className="credit-card-visual">
                        <div style={{display: 'flex', justifyContent: 'space-between'}}>
                            <div className="card-chip"></div>
                            <div className="card-logo">VISA</div>
                        </div>
                        <div className="card-number-display">
                            4242 **** **** 4242
                        </div>
                        <div className="card-details">
                            <div>
                                Chủ thẻ
                                <strong>NGUYEN VAN A</strong>
                            </div>
                            <div>
                                Hết hạn
                                <strong>12/28</strong>
                            </div>
                        </div>
                    </div>

                    <Card bordered={false} style={{ borderRadius: '16px', boxShadow: 'var(--shadow-soft)' }}>
                        <Form form={form} layout="vertical" onFinish={onFinish} size="large">
                            <Form.Item label="Số thẻ" name="cardNumber" rules={[{ required: true, message: 'Nhập số thẻ!' }]}>
                                <Input placeholder="0000 0000 0000 0000" prefix={<CreditCardOutlined style={{color: '#bfbfbf'}}/>} />
                            </Form.Item>
                            
                            <Row gutter={16}>
                                <Col span={12}>
                                    <Form.Item label="Ngày hết hạn" name="expiry" rules={[{ required: true, message: 'MM/YY' }]}>
                                        <Input placeholder="MM/YY" />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item label="Mã bảo mật (CVV)" name="cvc" rules={[{ required: true, message: '3 số' }]}>
                                        <Input.Password placeholder="123" prefix={<LockOutlined style={{color: '#bfbfbf'}}/>} />
                                    </Form.Item>
                                </Col>
                            </Row>
                            
                            <Form.Item label="Tên chủ thẻ" name="name" rules={[{ required: true, message: 'Nhập tên in trên thẻ' }]}>
                                <Input placeholder="NGUYEN VAN A" style={{textTransform: 'uppercase'}}/>
                            </Form.Item>

                            <Button 
                                type="primary" 
                                htmlType="submit" 
                                size="large" 
                                block 
                                loading={isProcessing}
                                style={{ height: '50px', borderRadius: '10px', fontSize: '1.1rem', fontWeight: 'bold', marginTop: '10px' }}
                            >
                                {isProcessing ? 'Đang xử lý giao dịch...' : `Thanh toán ${formatCurrency(totalPrice)}`}
                            </Button>
                            
                            <div style={{ textAlign: 'center', marginTop: '16px', color: '#888', fontSize: '0.8rem' }}>
                                <LockOutlined /> Giao dịch được mã hóa và bảo mật 100%
                            </div>
                        </Form>
                    </Card>
                </Col>
            </Row>

            {/* MODAL LOADING TOÀN MÀN HÌNH KHI XỬ LÝ */}
            {isProcessing && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(255,255,255,0.9)', zIndex: 9999,
                    display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'
                }}>
                    <Spin size="large" />
                    <Title level={3} style={{ marginTop: '24px', color: 'var(--primary-color)' }}>Đang kết nối tới ngân hàng...</Title>
                    <Text>Vui lòng không tắt trình duyệt.</Text>
                </div>
            )}
        </div>
    );
};

export default PaymentPage;