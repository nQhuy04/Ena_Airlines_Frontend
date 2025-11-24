import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const DynamicTitle = () => {
    const location = useLocation();

    useEffect(() => {
        const path = location.pathname;
        let title = 'ENA Airlines | Vi vu thế giới'; // Mặc định

        if (path.includes('/login')) title = 'Đăng nhập - ENA Airlines';
        else if (path.includes('/register')) title = 'Đăng ký - ENA Airlines';
        else if (path.includes('/flights')) title = 'Kết quả tìm kiếm - ENA Airlines';
        else if (path.includes('/booking')) title = 'Đặt vé & Thanh toán - ENA Airlines';
        else if (path.includes('/my-bookings')) title = 'Chuyến bay của tôi - ENA Airlines';
        else if (path.includes('/admin')) title = 'ENA Command Center (Admin)';
        else if (path.includes('/explore')) title = 'Khám phá Việt Nam - ENA Airlines';

        document.title = title;
    }, [location]);

    return null;
};

export default DynamicTitle;