// src/pages/HomePage.jsx (DỌN DẸP)

import React from 'react';
import { Row, Col, Card } from 'antd';
import HeroSection from '../components/home/HeroSection';
import HotDestinations from '../components/home/HotDestinations';
import CheapestFlights from '../components/home/CheapestFlights';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Testimonials from '../components/home/Testimonials';
import AppPromo from '../components/home/AppPromo';    
import TravelBlog from '../components/home/TravelBlog'; 

const HomePage = () => {
    return (
        <div className="homepage-container"> {/* Class container bọc toàn bộ */}
            
            {/* --- THÊM CÁC BACKGROUND BLOB TẠI ĐÂY --- */}
            <div className="bg-blob blob-1"></div>
            <div className="bg-blob blob-2"></div>
            <div className="bg-blob blob-3"></div>

            {/* Nội dung chính */}
            <HeroSection />

            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>

                <WhyChooseUs />
                
                
                <HotDestinations />
                <CheapestFlights />

                {/* MODULE CẨM NANG */}
                <TravelBlog />

                {/* MODULE APP PROMO */}
                <AppPromo />
            </div>

            <Testimonials />
        </div>
    );
};

export default HomePage;