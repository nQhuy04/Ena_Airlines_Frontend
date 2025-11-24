// src/pages/admin/BookingManagementPage.jsx (HOÀN CHỈNH VỚI CHỨC NĂNG DUYỆT VÉ)

import React, { useState, useEffect } from 'react';
import { Table, Typography, Tag, notification, Input, Space, Button, Popconfirm } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined, DeleteOutlined } from '@ant-design/icons';
import axios from '../../api/axios';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { Search } = Input;

const BookingManagementPage = () => {
    const [bookings, setBookings] = useState([]);
    const [filteredBookings, setFilteredBookings] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    // Hàm fetch dữ liệu
    const fetchBookings = async () => {
        setIsLoading(true);
        try {
            const response = await axios.get('/bookings');
            if (response.EC === 0) {
                setBookings(response.DT);
                setFilteredBookings(response.DT);
            }
        } catch (error) {
            notification.error({ message: 'Lỗi', description: 'Không thể tải danh sách đặt vé.' });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);
    
    // Hàm xử lý cập nhật trạng thái (Duyệt/Hủy)
    const handleUpdateStatus = async (id, newStatus) => {
        setIsLoading(true);
        try {
            // Gọi API Patch mà chúng ta đã thiết lập ở backend
            const response = await axios.patch(`/bookings/${id}/status`, { status: newStatus });
            
            if (response.EC === 0) {
                notification.success({ 
                    message: 'Thành công', 
                    description: newStatus === 'confirmed' ? 'Đã duyệt đơn hàng và gửi vé.' : 'Đã hủy đơn hàng.' 
                });
                fetchBookings(); // Load lại dữ liệu mới nhất
            } else {
                notification.error({ message: 'Lỗi', description: response.EM });
            }
        } catch (error) {
            notification.error({ message: 'Lỗi', description: 'Không thể cập nhật trạng thái.' });
        } finally {
            setIsLoading(false);
        }
    };

    // Hàm xử lý tìm kiếm
    const handleSearch = (value) => {
        const lowercasedValue = value.toLowerCase();
        const filteredData = bookings.filter(item =>
            item.bookingCode.toLowerCase().includes(lowercasedValue) ||
            item.user.name.toLowerCase().includes(lowercasedValue) ||
            item.user.email.toLowerCase().includes(lowercasedValue)
        );
        setFilteredBookings(filteredData);
    };

    // Cấu hình các cột
    const columns = [
        {
            title: 'Mã đặt chỗ',
            dataIndex: 'bookingCode',
            key: 'bookingCode',
            render: (text) => <Text strong copyable>{text}</Text>,
        },
        {
            title: 'Khách hàng',
            key: 'user',
            render: (_, record) => (
                <div>
                    <div>{record.user.name}</div>
                    <div style={{ fontSize: '0.8rem', color: '#888' }}>{record.user.email}</div>
                </div>
            )
        },
        {
            title: 'Chuyến bay',
            key: 'flight',
            render: (_, record) => (
                <div>
                    <Tag color="blue">{record.flight.flightNumber}</Tag>
                    <div>{dayjs(record.flight.departureTime).format('DD/MM/YYYY HH:mm')}</div>
                </div>
            )
        },
        {
            title: 'Tổng tiền',
            dataIndex: 'totalAmount',
            key: 'totalAmount',
            render: (val) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val)
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                let color = 'default';
                if (status === 'confirmed') color = 'success';
                if (status === 'pending') color = 'gold';
                if (status === 'cancelled') color = 'error';
                return <Tag color={color}>{status.toUpperCase()}</Tag>
            },
        },
        {
            title: 'Hành động',
            key: 'action',
            render: (_, record) => (
                <Space>
                    {/* Chỉ hiện nút DUYỆT và TỪ CHỐI khi trạng thái là PENDING */}
                    {record.status === 'pending' && (
                        <>
                            <Popconfirm 
                                title="Xác nhận duyệt đơn hàng này?"
                                description="Hệ thống sẽ gửi email vé điện tử cho khách hàng."
                                onConfirm={() => handleUpdateStatus(record._id, 'confirmed')}
                                okText="Duyệt ngay"
                                cancelText="Đóng"
                            >
                                <Button type="primary" size="small" icon={<CheckCircleOutlined />} style={{ background: '#52c41a', borderColor: '#52c41a' }}>
                                    Duyệt
                                </Button>
                            </Popconfirm>

                            <Popconfirm 
                                title="Từ chối và Hủy đơn này?"
                                description="Ghế sẽ được nhả ra để khách khác đặt."
                                onConfirm={() => handleUpdateStatus(record._id, 'cancelled')}
                                okText="Hủy đơn"
                                cancelText="Đóng"
                            >
                                <Button size="small" danger icon={<CloseCircleOutlined />}>
                                    Từ chối
                                </Button>
                            </Popconfirm>
                        </>
                    )}

                    {/* Nếu vé đã Confirmed, cho phép Hủy khẩn cấp */}
                    {record.status === 'confirmed' && (
                        <Popconfirm 
                            title="Bạn có chắc muốn hủy vé đã xuất?"
                            onConfirm={() => handleUpdateStatus(record._id, 'cancelled')}
                        >
                            <Button size="small" type="text" danger icon={<DeleteOutlined />}>
                                Hủy vé
                            </Button>
                        </Popconfirm>
                    )}
                </Space>
            ),
        },
    ];

    return (
        <div>
            <Title level={2} style={{ marginBottom: 16 }}>Quản lý Đặt vé</Title>
             <Search
                placeholder="Tìm theo mã vé, tên khách, email..."
                onSearch={handleSearch}
                style={{ width: 400, marginBottom: 16 }}
                allowClear
            />
            <Table
                columns={columns}
                dataSource={filteredBookings}
                loading={isLoading}
                rowKey="_id"
                bordered
                pagination={{ pageSize: 8 }}
            />
        </div>
    );
};

export default BookingManagementPage;