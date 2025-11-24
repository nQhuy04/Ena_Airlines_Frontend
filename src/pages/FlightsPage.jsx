// src/pages/FlightsPage.jsx (BẢN CÓ PHÂN TRANG & HEADER ĐẸP)

import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { notification, Typography, Empty, Select, Skeleton, Button, Pagination } from 'antd';
import { SortAscendingOutlined, RocketOutlined } from '@ant-design/icons';
import axios from '../api/axios';
import FlightCard from '../components/flights/FlightCard';
import FlightSearchForm from '../components/forms/FlightSearchForm';
import { useAirports } from '../contexts/AirportContext';
import './FlightsPage.css'; 

const { Title, Text } = Typography;
const { Option } = Select;

const FlightsPage = () => {
    const { airports, isLoading: isLoadingAirports } = useAirports();
    const [searchParams] = useSearchParams();
    const [flights, setFlights] = useState([]);
    const [isLoadingFlights, setIsLoadingFlights] = useState(false);
    const [searchInfo, setSearchInfo] = useState({ from: '', to: '', date: null });
    const [sortBy, setSortBy] = useState('price_asc'); 
    
    // STATE CHO PHÂN TRANG
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 5; // Hiển thị 5 chuyến mỗi trang

    const fromId = searchParams.get('from');
    const toId = searchParams.get('to');
    const date = searchParams.get('date');

    const initialFormValues = {
        departureAirport: fromId || undefined,
        arrivalAirport: toId || undefined,
        departureDate: null, 
    };

    useEffect(() => {
        if (fromId && toId && !isLoadingAirports) {
            const fromAirport = airports.find(ap => ap._id === fromId);
            const toAirport = airports.find(ap => ap._id === toId);
            setSearchInfo({
                from: fromAirport ? `${fromAirport.city} (${fromAirport.iataCode})` : '',
                to: toAirport ? `${toAirport.city} (${toAirport.iataCode})` : '',
                date: date
            });
            
            const fetchFlights = async () => {
                setIsLoadingFlights(true);
                // Reset về trang 1 mỗi khi tìm kiếm mới
                setCurrentPage(1);
                try {
                    let searchQuery = `/flights/search?from=${fromId}&to=${toId}`;
                    if (date) searchQuery += `&date=${date}`;
                    await new Promise(resolve => setTimeout(resolve, 600)); // Delay nhẹ cho đẹp
                    const response = await axios.get(searchQuery);
                    if (response.EC === 0 && Array.isArray(response.DT)) {
                        setFlights(response.DT);
                    } else {
                        setFlights([]);
                    }
                } catch (error) {
                    notification.error({ message: 'Lỗi khi tìm kiếm chuyến bay.' });
                    setFlights([]);
                } finally {
                    setIsLoadingFlights(false);
                }
            };
            fetchFlights();
        } else if (!fromId || !toId) {
            setFlights([]);
            setSearchInfo({ from: '', to: '', date: null });
        }
    }, [fromId, toId, date, airports, isLoadingAirports]);

    // 1. Sắp xếp toàn bộ danh sách trước
    const sortedFlights = useMemo(() => {
        const sorted = [...flights];
        if (sortBy === 'price_asc') sorted.sort((a, b) => a.basePrice.economy - b.basePrice.economy);
        else if (sortBy === 'time_asc') sorted.sort((a, b) => new Date(a.departureTime) - new Date(b.departureTime));
        else if (sortBy === 'time_desc') sorted.sort((a, b) => new Date(b.departureTime) - new Date(a.departureTime));
        return sorted;
    }, [flights, sortBy]);

    // 2. Cắt danh sách theo trang (Client-side Pagination)
    const currentFlights = useMemo(() => {
        const startIndex = (currentPage - 1) * pageSize;
        return sortedFlights.slice(startIndex, startIndex + pageSize);
    }, [sortedFlights, currentPage]);

    // Xử lý khi đổi trang
    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 400, behavior: 'smooth' }); // Cuộn nhẹ lên đầu danh sách
    };

    const LoadingSkeleton = () => (
        <div>
            {[1, 2, 3].map((i) => (
                <div key={i} className="flight-skeleton">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                        <Skeleton active paragraph={{ rows: 0 }} style={{ width: '30%' }} />
                        <Skeleton.Button active size="large" style={{ width: 100 }}/>
                    </div>
                    <Skeleton active paragraph={{ rows: 2 }} />
                </div>
            ))}
        </div>
    );

    return (
        <div>
            {/* HEADER VỚI NỀN MỚI */}
            <div className="flights-page-header">
                <div className="flights-container">
                     <Title level={2} style={{ color: 'white', marginBottom: '30px', textShadow: '0 4px 10px rgba(0,0,0,0.3)', textAlign: 'center' }}>
                        Khám phá chuyến bay của bạn
                    </Title>
                    
                    {isLoadingAirports ? (
                        <Skeleton.Input active size="large" style={{ width: '100%', height: 80, borderRadius: 16 }} />
                    ) : (
                        <FlightSearchForm initialValues={initialFormValues} />
                    )}
                </div>
            </div>

            <div className="flights-container">
                {(fromId && toId) && (
                    <div className="results-toolbar">
                        <div className="results-count">
                            <RocketOutlined style={{color: 'var(--primary-color)'}} />
                            {isLoadingFlights ? 'Đang tải dữ liệu...' : 
                             `Tìm thấy ${flights.length} chuyến bay phù hợp`}
                        </div>
                        
                        <div className="sort-wrapper">
                            <Text type="secondary" style={{marginRight: 10}}>Sắp xếp:</Text>
                            <Select 
                                defaultValue="price_asc" 
                                style={{ width: 200 }} 
                                onChange={setSortBy}
                                suffixIcon={<SortAscendingOutlined />}
                            >
                                <Option value="price_asc">Giá thấp nhất</Option>
                                <Option value="time_asc">Giờ đi: Sớm nhất</Option>
                                <Option value="time_desc">Giờ đi: Muộn nhất</Option>
                            </Select>
                        </div>
                    </div>
                )}

                {isLoadingFlights ? (
                    <LoadingSkeleton />
                ) : (
                    <>
                        {/* HIỂN THỊ DANH SÁCH ĐÃ CẮT */}
                        {currentFlights.length > 0 ? (
                            <>
                                {currentFlights.map(flight => <FlightCard key={flight._id} flight={flight} />)}
                                
                                {/* THANH PHÂN TRANG */}
                                {flights.length > pageSize && (
                                    <div className="pagination-container">
                                        <Pagination
                                            current={currentPage}
                                            total={flights.length}
                                            pageSize={pageSize}
                                            onChange={handlePageChange}
                                            showSizeChanger={false} // Ẩn nút chọn số lượng/trang cho gọn
                                        />
                                    </div>
                                )}
                            </>
                        ) : (
                            (fromId && toId) ? (
                                <Empty 
                                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                                    description={<div style={{ textAlign: 'center' }}><Title level={4}>Không có chuyến bay nào</Title></div>} 
                                />
                            ) : (
                                <div style={{ textAlign: 'center', padding: '60px', opacity: 0.6 }}>
                                    <RocketOutlined style={{ fontSize: 60, marginBottom: 20, color: '#ddd' }} />
                                    <Title level={4} style={{ marginTop: 0, color: '#aaa' }}>Vui lòng chọn điểm đi và đến</Title>
                                </div>
                            )
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default FlightsPage;