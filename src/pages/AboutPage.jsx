// src/pages/AboutPage.jsx

import React from 'react';
import { Typography, Row, Col, Card, Timeline, Statistic, Divider } from 'antd';
import { 
    RocketOutlined, GlobalOutlined, UsergroupAddOutlined, 
    TrophyOutlined, HeartFilled, CheckCircleFilled, SafetyCertificateFilled 
} from '@ant-design/icons';
import './AboutPage.css'; // Import CSS

const { Title, Paragraph, Text } = Typography;

const AboutPage = () => {
    // Dữ liệu Ban lãnh đạo (ĐÂY LÀ CHỖ BẠN THAY ẢNH VÀ TÊN)
    const teamMembers = [
        {
            name: "Nguyễn Anh Tài", // Tên Anh của bạn
            role: "CEO & Founder",
            img: "/img/Tai1.jpg", // Ảnh đại diện (mặc định là ảnh doanh nhân mẫu)
            quote: "Khát vọng của tôi là đưa ENA Airlines trở thành niềm tự hào của bầu trời Việt Nam."
        },
        {
            name: "Nguyễn Quang Huy", // Tên Bạn
            role: "CTO - Giám đốc Công nghệ",
            img: "/img/Huy.jpg",
            quote: "Công nghệ không chỉ là mã code, đó là cách chúng tôi mang lại sự tiện nghi cho từng hành khách."
        },
        {
            name: "Lê Ngọc Bảo Quyên",
            role: "Giám đốc Vận hành",
            img: "/img/Quyen.jpg",
            quote: "An toàn và Đúng giờ là hai mệnh lệnh quan trọng nhất tại ENA."
        }
    ];

    const coreValues = [
        { icon: <SafetyCertificateFilled style={{ color: '#52c41a' }}/>, title: "An Toàn", desc: "Là ưu tiên hàng đầu trong mọi chuyến bay." },
        { icon: <HeartFilled style={{ color: '#ff4d4f' }}/>, title: "Tận Tâm", desc: "Phục vụ khách hàng như người thân." },
        { icon: <RocketOutlined style={{ color: '#1890ff' }}/>, title: "Đổi Mới", desc: "Không ngừng cải tiến công nghệ & dịch vụ." },
        { icon: <CheckCircleFilled style={{ color: '#faad14' }}/>, title: "Chính Trực", desc: "Minh bạch trong mọi chính sách và giá vé." },
    ];

    return (
        <div className="about-container">
            {/* 1. HERO BANNER */}
            <div className="about-hero">
                <Title style={{ color: 'white', fontSize: '3.5rem', marginBottom: '10px' }}>HÀNH TRÌNH VƯƠN XA</Title>
                <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.2rem' }}>
                    Từ một ước mơ nhỏ đến hãng hàng không được yêu thích nhất
                </Text>
            </div>

            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
                
                {/* 2. GIỚI THIỆU & THỐNG KÊ */}
                <Row gutter={[60, 40]} align="middle" style={{ marginBottom: '80px' }}>
                    <Col xs={24} md={12}>
                        <Title level={2} style={{marginBottom: '20px'}}>Câu chuyện của chúng tôi</Title>
                        <Paragraph style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--light-text-color)' }}>
                            ENA Airlines được thành lập vào năm 2024 với một sứ mệnh đơn giản nhưng đầy tham vọng: 
                            <strong> "Ai cũng có thể bay"</strong>. Chúng tôi hiểu rằng, mỗi chuyến bay không chỉ là sự di chuyển, 
                            mà là hành trình kết nối những giấc mơ, những cơ hội kinh doanh và những cuộc đoàn tụ.
                        </Paragraph>
                        <Paragraph style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--light-text-color)' }}>
                            Sở hữu đội bay Airbus và Boeing hiện đại bậc nhất thế giới, cùng đội ngũ phi công và tiếp viên 
                            được đào tạo chuẩn quốc tế, chúng tôi cam kết mang đến sự an tâm tuyệt đối cho khách hàng.
                        </Paragraph>
                    </Col>
                    <Col xs={24} md={12}>
                        <Row gutter={[24, 24]}>
                            <Col span={12}>
                                <Card bordered={false} style={{textAlign: 'center', background: '#e6f7ff'}}>
                                    <Statistic title="Hành khách" value={10} suffix="Triệu+" valueStyle={{color: '#006ce4', fontWeight: 'bold'}} prefix={<UsergroupAddOutlined />}/>
                                </Card>
                            </Col>
                            <Col span={12}>
                                <Card bordered={false} style={{textAlign: 'center', background: '#fff7e6'}}>
                                    <Statistic title="Chuyến bay" value={150} suffix="/ ngày" valueStyle={{color: '#d48806', fontWeight: 'bold'}} prefix={<RocketOutlined />}/>
                                </Card>
                            </Col>
                            <Col span={12}>
                                <Card bordered={false} style={{textAlign: 'center', background: '#f6ffed'}}>
                                    <Statistic title="Điểm đến" value={25} suffix="Tỉnh thành" valueStyle={{color: '#389e0d', fontWeight: 'bold'}} prefix={<GlobalOutlined />}/>
                                </Card>
                            </Col>
                            <Col span={12}>
                                <Card bordered={false} style={{textAlign: 'center', background: '#fff1f0'}}>
                                    <Statistic title="Giải thưởng" value={12} valueStyle={{color: '#cf1322', fontWeight: 'bold'}} prefix={<TrophyOutlined />}/>
                                </Card>
                            </Col>
                        </Row>
                    </Col>
                </Row>

                {/* 3. LÃNH ĐẠO (Team Section) */}
                <div style={{ marginBottom: '80px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <Title level={2}>Ban Lãnh Đạo</Title>
                        <Text type="secondary" style={{ fontSize: '1.1rem' }}>Những người chèo lái con thuyền ENA Airlines</Text>
                    </div>
                    <Row gutter={[32, 32]} justify="center">
                        {teamMembers.map((member, index) => (
                            <Col xs={24} md={8} key={index}>
                                <div className="team-card">
                                    <div className="team-img-wrapper">
                                        <img src={member.img} alt={member.name} className="team-img" />
                                    </div>
                                    <div className="team-info">
                                        <div className="team-role">{member.role}</div>
                                        <Title level={4} style={{ margin: '5px 0' }}>{member.name}</Title>
                                        <div style={{ height: '2px', width: '40px', background: 'var(--primary-color)', margin: '15px auto' }}></div>
                                        <Text type="secondary" style={{ fontStyle: 'italic' }}>"{member.quote}"</Text>
                                    </div>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </div>

                {/* 4. GIÁ TRỊ CỐT LÕI */}
                <div style={{ marginBottom: '80px', textAlign: 'center' }}>
                    <Title level={2} style={{marginBottom: '40px'}}>Giá Trị Cốt Lõi</Title>
                    <Row gutter={[24, 24]}>
                        {coreValues.map((val, idx) => (
                            <Col xs={24} sm={12} md={6} key={idx}>
                                <Card hoverable style={{ height: '100%', borderTop: '4px solid var(--primary-color)' }}>
                                    <div style={{ fontSize: '2.5rem', marginBottom: '15px' }}>{val.icon}</div>
                                    <Title level={4}>{val.title}</Title>
                                    <Text type="secondary">{val.desc}</Text>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </div>

                {/* 5. LỊCH SỬ HÌNH THÀNH (Timeline) */}
                <div className="history-section">
                    <Title level={2} style={{ textAlign: 'center', marginBottom: '40px' }}>Chặng Đường Phát Triển</Title>
                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <Timeline mode="alternate">
                            <Timeline.Item color="green" label="2024">
                                <h3 style={{margin:0}}>Thành lập ENA Airlines</h3>
                                <p>Chuyến bay thương mại đầu tiên cất cánh từ TP.HCM đi Hà Nội.</p>
                            </Timeline.Item>
                            <Timeline.Item color="blue" label="Q1 2025">
                                <h3 style={{margin:0}}>Mở rộng mạng lưới</h3>
                                <p>Phủ sóng 10 sân bay lớn nhất Việt Nam. Đón vị khách thứ 100.000.</p>
                            </Timeline.Item>
                            <Timeline.Item color="red" label="Q2 2025">
                                <h3 style={{margin:0}}>Số hóa toàn diện</h3>
                                <p>Ra mắt Website & App đặt vé phiên bản 2.0 với trải nghiệm AI.</p>
                            </Timeline.Item>
                            <Timeline.Item color="gray" label="Tương lai">
                                <h3 style={{margin:0}}>Vươn ra quốc tế</h3>
                                <p>Kế hoạch mở đường bay thẳng đến Bangkok, Singapore và Seoul.</p>
                            </Timeline.Item>
                        </Timeline>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AboutPage;