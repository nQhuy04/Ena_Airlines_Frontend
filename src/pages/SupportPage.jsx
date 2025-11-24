// src/pages/SupportPage.jsx (ĐƠN GIẢN & TINH TẾ)

import React from 'react';
import { Typography, Collapse, Row, Col } from 'antd';
import { 
    QuestionCircleOutlined, PhoneOutlined, MailOutlined, 
    ScheduleOutlined, SafetyCertificateOutlined, RedoOutlined, InfoCircleOutlined
} from '@ant-design/icons';
import './SupportPage.css';

const { Title, Text, Paragraph } = Typography;
const { Panel } = Collapse;

// Danh sách chủ đề tĩnh
const topics = [
    { title: 'Đặt & Đổi vé', icon: <ScheduleOutlined />, desc: 'Hướng dẫn thay đổi lịch trình' },
    { title: 'Hoàn tiền', icon: <RedoOutlined />, desc: 'Quy trình xử lý hoàn tiền' },
    { title: 'Hành lý', icon: <SafetyCertificateOutlined />, desc: 'Quy định kích thước & trọng lượng' },
    { title: 'Khác', icon: <InfoCircleOutlined />, desc: 'Các thông tin chung khác' },
];

const faqs = [
    { q: 'Tôi muốn hủy vé thì làm thế nào?', a: 'Quý khách vui lòng truy cập vào mục "Chuyến bay của tôi", chọn chuyến bay cần hủy và nhấn nút "Hủy yêu cầu". Hệ thống sẽ tự động tính toán khoản hoàn tiền.' },
    { q: 'Bao lâu tôi sẽ nhận được tiền hoàn lại?', a: 'Thời gian xử lý thông thường là 24 giờ làm việc kể từ khi yêu cầu được chấp nhận. Tiền sẽ được chuyển về phương thức thanh toán ban đầu.' },
    { q: 'Trẻ em đi máy bay cần giấy tờ gì?', a: 'Trẻ em dưới 14 tuổi cần mang theo Giấy khai sinh (Bản gốc hoặc bản sao trích lục hợp lệ). Trẻ em trên 14 tuổi cần Căn cước công dân.' },
    { q: 'Quy định hành lý xách tay?', a: 'Mỗi hành khách được mang 01 kiện hành lý xách tay không quá 7kg và kích thước không quá 56cm x 36cm x 23cm.' },
    { q: 'Tôi chưa nhận được vé điện tử?', a: 'Vui lòng kiểm tra hòm thư Spam. Nếu vẫn chưa nhận được sau 30 phút, hãy liên hệ hotline của chúng tôi.' },
];

const SupportPage = () => {
    return (
        <div>
            {/* HERO */}
            <div className="support-hero">
                <div className="support-content-layer">
                    <Title style={{ color: 'white', margin: 0, fontSize: '2.5rem' }}>Trung tâm trợ giúp</Title>
                    <Paragraph style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', marginTop: '10px' }}>
                        Giải đáp thắc mắc & Hỗ trợ khách hàng 24/7
                    </Paragraph>
                </div>
            </div>

            <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 20px' }}>
                
                {/* TOPIC INFO (Static) */}
                <div className="support-topics-container">
                    <Row gutter={[24, 24]}>
                        {topics.map((t, i) => (
                            <Col xs={24} sm={12} md={6} key={i}>
                                <div className="topic-card">
                                    <div className="topic-icon">{t.icon}</div>
                                    <Title level={5} style={{margin: '10px 0 5px'}}>{t.title}</Title>
                                    <Text type="secondary" style={{fontSize: '0.85rem'}}>{t.desc}</Text>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </div>

                {/* FAQ SECTION */}
                <div className="faq-section">
                    <Title level={2} style={{ textAlign: 'center', marginBottom: '40px' }}>Câu hỏi thường gặp</Title>
                    <Collapse accordion ghost className="faq-collapse" size="large">
                        {faqs.map((item, index) => (
                            <Panel header={item.q} key={index}>
                                <p style={{ color: 'var(--light-text-color)', lineHeight: 1.6 }}>{item.a}</p>
                            </Panel>
                        ))}
                    </Collapse>
                </div>

                {/* CONTACT INFO */}
                <Row gutter={[32, 32]} style={{ marginBottom: '60px' }}>
                    <Col xs={24} md={12}>
                        <div className="contact-area">
                            <Title level={3} style={{ color: 'white', marginTop: 0 }}>Liên hệ trực tiếp</Title>
                            <p style={{ opacity: 0.9 }}>Đội ngũ tư vấn viên chuyên nghiệp của chúng tôi luôn sẵn sàng lắng nghe bạn.</p>
                        </div>
                    </Col>
                    <Col xs={24} md={12}>
                        <Row gutter={[16, 16]}>
                            <Col span={24}>
                                <div className="contact-box" style={{background: 'var(--component-bg)', border: '1px solid var(--border-color)'}}>
                                    <PhoneOutlined className="contact-icon" style={{color: 'var(--primary-color)'}}/>
                                    <div>
                                        <Text type="secondary">Hotline 24/7</Text>
                                        <Title level={4} style={{ margin: 0 }}>1900 1234</Title>
                                    </div>
                                </div>
                            </Col>
                            <Col span={24}>
                                <div className="contact-box" style={{background: 'var(--component-bg)', border: '1px solid var(--border-color)'}}>
                                    <MailOutlined className="contact-icon" style={{color: 'var(--primary-color)'}}/>
                                    <div>
                                        <Text type="secondary">Email hỗ trợ</Text>
                                        <Title level={5} style={{ margin: 0 }}>support@ena-airlines.com</Title>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </Col>
                </Row>

            </div>
        </div>
    );
};

export default SupportPage;