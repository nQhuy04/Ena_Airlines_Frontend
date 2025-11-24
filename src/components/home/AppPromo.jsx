// src/components/home/AppPromo.jsx
import React from 'react';
import { Typography } from 'antd';
import { AppleFilled, AndroidFilled } from '@ant-design/icons';
import './HomeComponents.css';

const { Title, Paragraph } = Typography;

const AppPromo = () => {
    return (
        <div className="app-promo-section">
            <div className="app-promo-content">
                <Title style={{ color: '#4db5ff', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: 10 }}>
                    Tải ứng dụng ENA Airlines
                </Title>
                <Title level={2} style={{ color: 'white', marginTop: 0, fontSize: '2.8rem' }}>
                    Chuyến bay trong tầm tay
                </Title>
                <Paragraph style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', maxWidth: '500px' }}>
                    Săn vé rẻ nhanh hơn, nhận thông báo chuyến bay và quản lý hành trình dễ dàng với ứng dụng ENA Airlines.
                </Paragraph>
                
                <div className="app-buttons">
                    <a href="#" className="app-btn">
                        <AppleFilled style={{ fontSize: '24px' }} />
                        <div style={{textAlign: 'left'}}>
                            <div style={{fontSize: '10px'}}>Download on the</div>
                            <div style={{fontWeight: 'bold', fontSize: '14px'}}>App Store</div>
                        </div>
                    </a>
                    <a href="#" className="app-btn">
                        <AndroidFilled style={{ fontSize: '24px' }} />
                        <div style={{textAlign: 'left'}}>
                            <div style={{fontSize: '10px'}}>GET IT ON</div>
                            <div style={{fontWeight: 'bold', fontSize: '14px'}}>Google Play</div>
                        </div>
                    </a>
                </div>
            </div>
            <div className="app-promo-img-wrapper">
                {/* Link ảnh điện thoại mẫu iPhone */}
                <img 
                    src="https://pngimg.com/d/iphone_12_PNG12.png" 
                    alt="Mobile App" 
                    className="app-phone-img"
                />
            </div>
        </div>
    );
};

export default AppPromo;