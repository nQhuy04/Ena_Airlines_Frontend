// src/pages/ExplorePage.jsx

import React, { useState } from 'react';
import { Typography, Row, Col, Modal, Button } from 'antd';
import { 
    EnvironmentOutlined, CameraOutlined, RocketOutlined,
    GlobalOutlined, FilterOutlined
} from '@ant-design/icons';
import './ExplorePage.css'; // Import CSS mới

const { Title, Paragraph, Text } = Typography;

// DỮ LIỆU GIẢ LẬP PHONG PHÚ
const destinations = [
    // BIỂN ĐẢO
    { id: 1, type: 'sea', city: 'Phú Quốc', title: 'Hoàng hôn Đảo Ngọc', image: 'https://cdn3.ivivu.com/2024/11/du-lich-phu-quoc-ivivu1.jpg', content: 'Chi tiết về Phú Quốc...' },
    { id: 2, type: 'sea', city: 'Nha Trang', title: 'Vịnh biển quyến rũ', image: 'https://images2.thanhnien.vn/528068263637045248/2023/6/5/anh-01-16859402497861207466047.jpg', content: 'Chi tiết về Nha Trang...' },
    { id: 6, type: 'sea', city: 'Côn Đảo', title: 'Thiên đường bí ẩn', image: 'https://cdn11.dienmaycholon.vn/filewebdmclnew/DMCL21/Picture/News/News_expe_14013/14013.png?version=210834', content: 'Chi tiết về Côn Đảo...' },

    // THÀNH PHỐ
    { id: 3, type: 'city', city: 'Hà Nội', title: 'Ngàn năm văn hiến', image: 'https://etrip4utravel.s3-ap-southeast-1.amazonaws.com/images/article/2022/11/a1040374-9b63-4c63-850e-1fcb8d0b0a97.png', content: 'Chi tiết Hà Nội...' },
    { id: 4, type: 'city', city: 'TP. HCM', title: 'Thành phố không ngủ', image: 'https://bcp.cdnchinhphu.vn/334894974524682240/2025/6/30/tphcm-1-1751245519173693919081.jpg', content: 'Chi tiết Sài Gòn...' },
    { id: 7, type: 'city', city: 'Đà Nẵng', title: 'Thành phố đáng sống', image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?q=80&w=2000', content: 'Chi tiết Đà Nẵng...' },

    // NÚI RỪNG
    { id: 5, type: 'mountain', city: 'Đà Lạt', title: 'Xứ sở sương mù', image: 'https://www.lmd.vn/Image/GetImage?imageUrl=https%3A%2F%2Ffirebasestorage.googleapis.com%2Fv0%2Fb%2Ftinhthanfoundation.appspot.com%2Fo%2FImages%252Ftour-phu-yen-da-lat-3-ngay-2-dem-phuyentourist-4-b7f94b94-9f29-4b8a-adc9-6cae02614fd9.png%3Falt%3Dmedia%26t%3D638798594660497642', content: 'Chi tiết Đà Lạt...' },
    { id: 8, type: 'mountain', city: 'Buôn Ma Thuột', title: 'Hương vị Đại ngàn', image: 'https://media.vietravel.com/images/Content/du-lich-buon-ma-thuot-2.png', content: 'Chi tiết...' },
    {
        id: 9,
        type: 'mountain',
        city: 'Sapa',
        title: 'Thị trấn trong sương',
        image: 'https://cdn.baolaocai.vn/images/2c77a1fcf62764f842a62d823ed57061a8cec174a200849bfc759cfde097ca87/sapa-2.jpg',
        desc: 'Nơi gặp gỡ của đất trời với những thửa ruộng bậc thang và đỉnh Fansipan hùng vĩ.',
        content: 'Sapa mê hoặc du khách với vẻ đẹp huyền ảo của sương mù, nét văn hóa độc đáo của đồng bào dân tộc vùng cao và đỉnh Fansipan - Nóc nhà Đông Dương. Hãy thưởng thức lẩu cá hồi và đồ nướng trong tiết trời se lạnh đặc trưng.'
    },
];

const filters = [
    { key: 'all', label: 'Tất cả', icon: <GlobalOutlined /> },
    { key: 'sea', label: 'Biển đảo', icon: <EnvironmentOutlined /> },
    { key: 'city', label: 'Thành phố', icon: <CameraOutlined /> },
    { key: 'mountain', label: 'Núi rừng', icon: <FilterOutlined /> }, // Tạm dùng icon này
];


// Helper tạm để map ID thật (nếu bạn muốn nút "Đặt vé" trong modal hoạt động thật)
const placeIds = {
    'Đà Nẵng': '692031f8e6dce87a0fe2bcf0', // Thay ID thật vào đây sau
    'Hà Nội': '692031f8e6dce87a0fe2bcee'
};

const ExplorePage = () => {
    const [activeFilter, setActiveFilter] = useState('all');
    const [selectedPlace, setSelectedPlace] = useState(null);

    // Lọc dữ liệu
    const filteredData = activeFilter === 'all' 
        ? destinations 
        : destinations.filter(d => d.type === activeFilter);

    return (
        <div className="explore-container">
            {/* 1. HEADER */}
            <div className="explore-header">
                <div className="explore-header-content">
                    <Title level={1} style={{ color: 'white', fontSize: '3.5rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: 10 }}>
                        INSPIRE YOUR TRIP
                    </Title>
                    <Paragraph style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.3rem' }}>
                        Mỗi điểm đến là một câu chuyện. Bạn chọn câu chuyện nào cho hôm nay?
                    </Paragraph>
                </div>
            </div>

            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
                
                {/* 2. FILTER BAR */}
                <div className="explore-filters">
                    {filters.map(f => (
                        <div 
                            key={f.key} 
                            className={`filter-btn ${activeFilter === f.key ? 'active' : ''}`}
                            onClick={() => setActiveFilter(f.key)}
                        >
                            {f.icon} {f.label}
                        </div>
                    ))}
                </div>

                {/* 3. MASONRY-STYLE GRID */}
                <Row gutter={[24, 24]}>
                    {filteredData.map((place) => (
                        <Col xs={24} sm={12} lg={8} key={place.id}>
                            <div 
                                className="explore-card-wrapper"
                                onClick={() => setSelectedPlace(place)}
                            >
                                <img src={place.image} alt={place.city} className="explore-card-img" />
                                
                                <div className="explore-tag">
                                    {place.type === 'sea' ? 'Biển đảo' : place.type === 'city' ? 'Thành phố' : 'Thiên nhiên'}
                                </div>

                                <div className="explore-card-overlay">
                                    <div className="place-title">{place.city}</div>
                                    <div style={{ fontSize: '1.1rem', fontWeight: 500, opacity: 0.9 }}>{place.title}</div>
                                    <div className="place-desc">
                                        Bấm để xem chi tiết hướng dẫn du lịch, địa điểm ăn chơi và đặt vé ngay hôm nay.
                                    </div>
                                </div>
                            </div>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* 4. MODAL CHI TIẾT (Xịn hơn) */}
            <Modal
                open={!!selectedPlace}
                onCancel={() => setSelectedPlace(null)}
                footer={null}
                width={900}
                centered
                bodyStyle={{ padding: 0, borderRadius: '16px', overflow: 'hidden' }}
                closeIcon={<span style={{color: 'white', fontSize: '20px'}}>✕</span>}
            >
                {selectedPlace && (
                    <div>
                        <div style={{ height: '350px', position: 'relative' }}>
                            <img 
                                src={selectedPlace.image} 
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                                alt={selectedPlace.city}
                            />
                            <div style={{ 
                                position: 'absolute', bottom: 0, left: 0, width: '100%', 
                                background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)', /* Tăng độ tối gradient lên */
                                padding: '30px', 
                                color: 'white'
                            }}>
                                {/* --- THÊM CLASS 'text-always-white' VÀO ĐÂY --- */}
                                <h1 className="text-always-white" style={{ margin: 0, fontSize: '3rem', fontWeight: 700 }}>
                                    {selectedPlace.city}
                                </h1>
                                <p className="text-always-white" style={{ fontSize: '1.2rem', opacity: 0.95, margin: '5px 0 0' }}>
                                    {selectedPlace.title}
                                </p>
                                {/* ---------------------------------------------- */}
                            </div>
                        </div>

                        <div style={{ padding: '40px' }}>
                            <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>
                                <div style={{ flex: 1 }}>
                                    <Title level={3} style={{ marginTop: 0 }}>Giới thiệu</Title>
                                    <Paragraph style={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
                                        {selectedPlace.content} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                    </Paragraph>
                                </div>
                                <div style={{ width: '250px', background: '#f7f9fa', padding: '20px', borderRadius: '12px', border: '1px solid #eee' }}>
                                    <Button 
                                        type="primary" 
                                        size="large" 
                                        block 
                                        icon={<RocketOutlined />}
                                        style={{ height: '50px', borderRadius: '8px', marginBottom: '15px' }}
                                        href={`/flights?to=${placeIds[selectedPlace.city] || ''}`} // (Bạn cần map lại ID thật)
                                    >
                                        Đặt vé đi ngay
                                    </Button>
                                    <Text type="secondary" style={{ fontSize: '0.9rem' }}>
                                        Giá vé chỉ từ <br/>
                                        <strong style={{ color: 'var(--primary-color)', fontSize: '1.2rem' }}>599.000 ₫</strong>
                                    </Text>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};



export default ExplorePage;