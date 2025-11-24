// src/components/home/CheapestFlights.jsx (BẢN SLIDER - ĐỒNG BỘ 4 CỘT)

import React, { useState, useEffect } from 'react';
import { Card, Typography, Spin, Tag, Button, Carousel } from 'antd';
import { FireOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import axios from '../../api/axios';
import './HomeComponents.css';

const { Title, Text } = Typography;
const formatCurrency = (amount) => new Intl.NumberFormat('vi-VN').format(amount);

// (Giữ nguyên object cityImages và hàm getCityImage từ code cũ của bạn để tiết kiệm chỗ hiển thị)
const cityImages = {
    'Hà Nội': 'https://statics.vinpearl.com/du-lich-ha-noi-4-ngay-3-dem-13_1681406195.jpg',
    'TP. Hồ Chí Minh': 'https://bcp.cdnchinhphu.vn/334894974524682240/2025/6/30/tphcm-1-1751245519173693919081.jpg',
    'Đà Nẵng': 'https://duonggiahotel.vn/wp-content/uploads/2023/11/dia-diem-du-lich-da-nang-avt.jpg',
    'Nha Trang': 'https://vcdn1-dulich.vnecdn.net/2022/05/09/shutterstock-280926449-6744-15-3483-9174-1652070682.jpg?w=0&h=0&q=100&dpr=1&fit=crop&s=bGCo6Rv6DseMDE_07TT1Aw',
    'Phú Quốc': 'https://hanoitourist.vn/sites/default/files/inline-images/du-lich-Phu-Quoc-02-5022-1649405369.jpg',
    'Đà Lạt': 'https://www.vietnamairlines.com/~/media/SEO-images/kinh-nghiem-du-lich-da-lat/da-lat-vao-mua-hoa-anh-dao-no-ro.png',
    'Huế': 'https://ik.imagekit.io/tvlk/blog/2025/01/dia-diem-du-lich-hue.jpg',
    'Hải Phòng': 'https://statics.vinpearl.com/kinh-nghiem-du-lich-cat-ba_1661328677.jpg',
    'Quy Nhơn': 'https://s3-ap-southeast-1.amazonaws.com/cntatr-assets-ap-southeast-1-250226768838-55a62c9399d4d8a6/2024/07/I2jZ97hQ-dia-diem-du-lich-quy-nhon-0.jpg?tr=q-70,c-at_max,w-1000,h-600',
    'Vinh': 'https://vj-prod-website-cms.s3.ap-southeast-1.amazonaws.com/shutterstock1959228841-1641808203072.png',
    'Buôn Ma Thuột': 'https://media.vietravel.com/images/Content/nhung-trai-nghiem-va-dia-diem-du-lich-buon-ma-thuot-mua-he-2.png',
    'Côn Đảo': 'https://condao.com.vn/uploads/news/2023_03/toan-canh-thi-tran-con-dao_1.jpg',
    'Cần Thơ': 'https://baocantho.com.vn/image/fckeditor/upload/2025/20250927/images/T3a-1-BSS.webp', 
    'Pleiku': 'https://cdn.xanhsm.com/2025/03/d0a31301-du-lich-pleiku-5.jpg',
};

const getCityImage = (cityName) => {
    const key = Object.keys(cityImages).find(k => cityName.includes(k));
    return key ? cityImages[key] : cityImages['Default'];
};

const CheapestFlights = () => {
    const [flights, setFlights] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchCheapest = async () => {
            try {
                const response = await axios.get('/flights/cheapest');
                if (response.EC === 0) {
                    setFlights(response.DT);
                }
            } catch (error) {
                console.error("Failed:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchCheapest();
    }, []);

    // Cấu hình Slider (Carousel)
    const settings = {
        dots: true,
        infinite: true, // Chạy vòng lặp
        speed: 800,     // Tốc độ chuyển cảnh mượt
        slidesToShow: 4, // HIỂN THỊ 4 THẺ (Đồng bộ với phần trên)
        slidesToScroll: 1,
        autoplay: true, // Tự động chạy
        autoplaySpeed: 3000, // Chạy mỗi 3 giây
        arrows: true,    // Hiển thị mũi tên
        pauseOnHover: true,
        responsive: [
            { breakpoint: 1200, settings: { slidesToShow: 3 } },
            { breakpoint: 768, settings: { slidesToShow: 2 } },
            { breakpoint: 576, settings: { slidesToShow: 1 } }
        ]
    };

    if (isLoading) return <div style={{ textAlign: 'center', padding: '50px' }}><Spin /></div>;
    if (flights.length === 0) return null;

    return (
        <div className="cheapest-flights-section">
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <Title level={2} className="section-title-gradient" style={{ marginBottom: '8px' }}>
                    Vé máy bay giá tốt nhất
                </Title>
                <Text type="secondary">Săn ngay những chuyến bay giá rẻ khởi hành trong 30 ngày tới</Text>
            </div>

            {/* Thay thế Row/Col bằng Carousel */}
            <Carousel {...settings} className="flights-carousel" arrows>
                {flights.map((flight) => {
                    const depCity = flight.departureAirportInfo?.city || '';
                    const arrCity = flight.arrivalAirportInfo?.city || '';
                    const fromId = flight.departureAirportInfo?._id;
                    const toId = flight.arrivalAirportInfo?._id;
                    const bgImage = getCityImage(arrCity); 

                    return (
                        <div key={flight._id} className="slide-padding"> {/* Wrapper để tạo khoảng cách giữa các thẻ */}
                            <Link to={`/flights?from=${fromId}&to=${toId}`}>
                                <Card
                                    hoverable
                                    className="destination-card"
                                    style={{ height: '100%' }}
                                    cover={
                                        <div className="card-cover-container" style={{height: 180, overflow: 'hidden', position: 'relative'}}>
                                            <img 
                                                alt={arrCity} 
                                                src={bgImage} 
                                                className="destination-img"
                                                style={{width: '100%', height: '100%', objectFit: 'cover'}}
                                                onError={(e) => {e.target.onerror = null; e.target.src = cityImages['Default']}}
                                            />
                                            <Tag className="card-tag">MỘT CHIỀU</Tag>
                                        </div>
                                    }
                                >
                                   <div 
                                        className="flight-title-truncate" 
                                        title={`${depCity} → ${arrCity}`} /* Để khi di chuột vào vẫn xem được tên đầy đủ */
                                    >
                                        {depCity} ➝ {arrCity}
                                    </div>
                                   <Text type="secondary" style={{fontSize: '0.8rem'}}>Giá tốt nhất từ</Text><br/>
                                   <Text strong style={{ color: 'var(--primary-color)', fontSize: '1.2rem' }}>
                                       {formatCurrency(flight.basePrice.economy)} VND
                                   </Text>
                                </Card>
                            </Link>
                        </div>
                    );
                })}
            </Carousel>
        </div>
    );
};

export default CheapestFlights;




