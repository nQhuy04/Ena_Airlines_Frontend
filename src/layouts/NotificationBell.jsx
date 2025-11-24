// src/layouts/NotificationBell.jsx

import React, { useState, useEffect } from 'react';
import { Badge, Dropdown, Button, List, Typography, Avatar, Empty } from 'antd';
import { BellOutlined, CheckCircleOutlined, InfoCircleOutlined, SyncOutlined, RocketOutlined } from '@ant-design/icons';
import axios from '../api/axios';
import { useNavigate } from 'react-router-dom';

const { Text } = Typography;

const NotificationBell = () => {
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    const fetchNotifications = async () => {
        setLoading(true);
        try {
            const response = await axios.get('/notifications');
            if (response.EC === 0) {
                setNotifications(response.DT.notifications);
                setUnreadCount(response.DT.unreadCount);
            }
        } catch (error) {
            console.error("Lỗi lấy thông báo:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotifications();
        const interval = setInterval(fetchNotifications, 30000); 
        return () => clearInterval(interval);
    }, []);

    const handleMarkRead = async () => {
        if (unreadCount === 0) return; // Không làm gì nếu đã đọc hết
        try {
            await axios.put('/notifications/read-all');
            setUnreadCount(0);
            const updatedNotifs = notifications.map(n => ({ ...n, isRead: true }));
            setNotifications(updatedNotifs);
        } catch (error) {
            console.error(error);
        }
    };

    const getIcon = (type) => {
        switch (type) {
            case 'success': return <CheckCircleOutlined style={{ color: '#52c41a' }} />;
            case 'warning': return <RocketOutlined style={{ color: '#faad14' }} />; // Đổi icon cho sinh động
            case 'error': return <InfoCircleOutlined style={{ color: '#ff4d4f' }} />;
            default: return <InfoCircleOutlined style={{ color: '#1890ff' }} />;
        }
    };

    const dropdownContent = (
        <div style={{ 
            // 2. TĂNG CHIỀU RỘNG TẠI ĐÂY
            width: 420, 
            background: 'var(--component-bg)', 
            boxShadow: '0 6px 30px rgba(0,0,0,0.15)', // Bóng đổ đậm hơn chút cho nổi
            borderRadius: '12px', // Bo góc nhiều hơn
            border: '1px solid var(--border-color)'
        }}>
            <div style={{ 
                padding: '16px 20px', 
                borderBottom: '1px solid var(--border-color)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center' 
            }}>
                <Text strong style={{ fontSize: '1.1rem' }}>Thông báo</Text>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    {unreadCount > 0 && (
                        <Button type="link" size="small" onClick={handleMarkRead} style={{padding: 0}}>
                            Đánh dấu đã đọc
                        </Button>
                    )}
                    <SyncOutlined spin={loading} onClick={fetchNotifications} style={{cursor: 'pointer', color: 'var(--light-text-color)'}}/>
                </div>
            </div>

            <div style={{ maxHeight: '450px', overflowY: 'auto' }}>
                <List
                    dataSource={notifications}
                    locale={{ 
                        emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Bạn chưa có thông báo nào" style={{ margin: '40px 0' }}/> 
                    }}
                    renderItem={item => (
                        <List.Item 
                            style={{ 
                                padding: '16px 20px', 
                                background: item.isRead ? 'transparent' : 'rgba(0, 108, 228, 0.03)', // Màu nền tin chưa đọc nhạt hơn, tinh tế hơn
                                borderBottom: '1px solid var(--border-color)',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}
                            className="notification-item"
                            onClick={() => {
                                if (!item.isRead) handleMarkRead(); 
                                if (item.type === 'success') navigate('/my-bookings');
                            }}
                        >
                            <List.Item.Meta
                                avatar={
                                    <Avatar 
                                        style={{ backgroundColor: item.isRead ? 'transparent' : '#fff', border: item.isRead ? '1px solid transparent' : '1px solid #eee' }} 
                                        icon={getIcon(item.type)} 
                                        size="large" // Icon to hơn
                                    />
                                }
                                title={
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <Text strong={!item.isRead} style={{ fontSize: '0.95rem', color: 'var(--text-color)' }}>{item.title}</Text>
                                        {!item.isRead && <Badge status="processing" />} {/* Chấm xanh nhỏ báo chưa đọc */}
                                    </div>
                                }
                                description={
                                    <div>
                                        <div style={{fontSize: '0.9rem', color: 'var(--light-text-color)', marginTop: '4px', lineHeight: '1.5'}}>{item.message}</div>
                                        <div style={{fontSize: '0.75rem', color: '#aaa', marginTop: '8px'}}>
                                            {new Date(item.createdAt).toLocaleString('vi-VN')}
                                        </div>
                                    </div>
                                }
                            />
                        </List.Item>
                    )}
                />
            </div>
            {/* Footer xem tất cả nếu muốn */}
            {notifications.length > 0 && (
                <div style={{ padding: '12px', textAlign: 'center', borderTop: '1px solid var(--border-color)' }}>
                    <Button type="text" size="small" style={{ color: 'var(--primary-color)' }}>Xem tất cả</Button>
                </div>
            )}
        </div>
    );

    return (
        <Dropdown 
            dropdownRender={() => dropdownContent} 
            trigger={['click']} 
            placement="bottomRight"
            onOpenChange={(visible) => setOpen(visible)}
            arrow={{ pointAtCenter: true }} // Mũi tên trỏ vào giữa icon
        >
            <div className={`bell-wrapper ${unreadCount > 0 ? 'bell-has-notif' : ''} ${open ? 'bell-active' : ''}`}>
                <Badge count={unreadCount} size="small" offset={[-2, 2]}>
                    {/* Sử dụng BellOutlined cho thanh mảnh */}
                    <BellOutlined className="bell-icon" />
                </Badge>
            </div>
        </Dropdown>
    );
};

export default NotificationBell;