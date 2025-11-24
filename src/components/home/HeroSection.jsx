// src/components/home/HeroSection.jsx (ĐÃ TÁCH LAYER ĐỂ FIX LỖI LỊCH)

import React from 'react';
import { Typography, Carousel } from 'antd';
import FlightSearchForm from '../forms/FlightSearchForm';
import './HomeComponents.css';

const { Title, Paragraph } = Typography;

const bannerImages = [
    'https://congdankhuyenhoc.qltns.mediacdn.vn/449484899827462144/2024/1/30/san-bay-noi-bai-1706586389649450373322.png',
    'https://special.nhandan.vn/vinh-ha-long-du-khach-quoc-te/assets/ket9EuvGzh/28-1500x844.jpg',
    'https://bcp.cdnchinhphu.vn/334894974524682240/2025/6/23/phu-quoc-17506756503251936667562.jpg',
    'https://media-cdn-v2.laodong.vn/storage/newsportal/2023/8/26/1233716/Sau-Dich-Benh-Covid-.jpg'
];

const HeroSection = () => {
    return (
        <div className="hero-wrapper">
            {/* --- LAYER 1: BACKGROUND MASK (CHỊU TRÁCH NHIỆM BO TRÒN VÀ CHỨA ẢNH) --- */}
            <div className="hero-bg-mask">
                <Carousel 
                    autoplay 
                    effect="fade" 
                    autoplaySpeed={5000} 
                    speed={1000} 
                    dots={false} 
                    className="hero-carousel"
                >
                    {bannerImages.map((img, index) => (
                        <div key={index}>
                            <div 
                                className="hero-slide" 
                                style={{ backgroundImage: `url('${img}')` }}
                            ></div>
                        </div>
                    ))}
                </Carousel>
            </div>

            {/* --- LAYER 2: CONTENT (NỔI LÊN TRÊN VÀ TRÀN VIỀN THOẢI MÁI) --- */}
            <div className="hero-content-layer">
                <Title level={1} className="hero-title-large">
                    Vi vu thế giới
                </Title>
                <Paragraph className="hero-subtitle">
                    Cùng ENA Airlines trải nghiệm những chuyến bay đẳng cấp với giá tốt nhất.
                </Paragraph>
                
                <div className="hero-form-wrapper">
                    <FlightSearchForm />
                </div>
            </div>
        </div>
    );
}

export default HeroSection;