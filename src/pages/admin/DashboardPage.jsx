// src/pages/admin/DashboardPage.jsx (REAL-TIME DATA)

import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Typography, Table, Tag, Spin, notification } from 'antd';
import { DollarCircleFilled, UserOutlined, RocketFilled, ShoppingFilled } from '@ant-design/icons';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import axios from '../../api/axios';

const { Title } = Typography;

// Format tiền tệ
const formatCurrency = (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

const StatCard = ({ title, value, icon, color }) => (
    <Card bordered={false} style={{ height: '100%', borderRadius: '12px', boxShadow: 'var(--shadow-soft)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
                <div style={{ color: 'var(--light-text-color)', fontSize: '0.9rem', marginBottom: '5px' }}>{title}</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 'bold', color: 'var(--text-color)' }}>
                    {value}
                </div>
            </div>
            <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: `${color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: color, fontSize: '1.5rem' }}>
                {icon}
            </div>
        </div>
    </Card>
);

const DashboardPage = () => {
    const [stats, setStats] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await axios.get('/dashboard/stats');
                if (response.EC === 0) {
                    setStats(response.DT);
                }
            } catch (error) {
                notification.error({ message: 'Lỗi', description: 'Không thể tải dữ liệu thống kê' });
            } finally {
                setIsLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (isLoading) return <div style={{ textAlign: 'center', padding: '50px' }}><Spin size="large" /></div>;
    if (!stats) return null;

    // Destructuring dữ liệu từ API
    const { cards, pieData, areaData, recentBookings } = stats;

    return (
        <div>
            <div style={{ marginBottom: '24px' }}>
                <Title level={2} style={{ margin: 0 }}>Tổng quan hoạt động</Title>
                <div style={{ color: 'var(--light-text-color)' }}>Cập nhật số liệu kinh doanh thời gian thực.</div>
            </div>

            {/* 1. THỐNG KÊ CARD */}
            <Row gutter={[16, 16]}>
                <Col xs={24} sm={12} lg={6}>
                    <StatCard 
                        title="Doanh Thu" 
                        // Format tiền tỉ, triệu cho gọn
                        value={cards.totalRevenue > 1000000000 ? `${(cards.totalRevenue/1000000000).toFixed(1)} tỷ` : formatCurrency(cards.totalRevenue)} 
                        icon={<DollarCircleFilled />} 
                        color="#52c41a" 
                    />
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <StatCard title="Đơn đặt vé" value={cards.totalBookings} icon={<ShoppingFilled />} color="#1890ff" />
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <StatCard title="Chuyến bay" value={cards.totalFlights} icon={<RocketFilled />} color="#722ed1" />
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <StatCard title="Khách hàng" value={cards.totalUsers} icon={<UserOutlined />} color="#faad14" />
                </Col>
            </Row>

            <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
                {/* 2. BIỂU ĐỒ DOANH THU */}
                <Col xs={24} lg={16}>
                    <Card title={`Biểu đồ Doanh thu năm ${new Date().getFullYear()}`} bordered={false} style={{ borderRadius: '16px', boxShadow: 'var(--shadow-soft)' }}>
                        <div style={{ height: 350 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={areaData}>
                                    <defs>
                                        <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#006ce4" stopOpacity={0.3}/>
                                            <stop offset="95%" stopColor="#006ce4" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                    <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `${value/1000000}M`} />
                                    <RechartsTooltip formatter={(value) => formatCurrency(value)} />
                                    <Area type="monotone" dataKey="total" stroke="#006ce4" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </Col>

                {/* 3. BIỂU ĐỒ TRÒN & LIST */}
                <Col xs={24} lg={8}>
                    <Card title="Tỉ lệ Trạng thái vé" bordered={false} style={{ borderRadius: '16px', boxShadow: 'var(--shadow-soft)', marginBottom: '16px' }}>
                        <div style={{ height: 200 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                        {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                                    </Pie>
                                    <Legend verticalAlign="middle" layout="vertical" align="right" />
                                    <RechartsTooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>

                    <Card title="Đặt vé mới nhất" bordered={false} bodyStyle={{padding: '0'}} style={{ borderRadius: '16px', boxShadow: 'var(--shadow-soft)' }}>
                         <Table 
                            dataSource={recentBookings} 
                            pagination={false} 
                            size="small"
                            columns={[
                                { title: 'Khách', dataIndex: 'user', ellipsis: true },
                                { title: 'Giá', dataIndex: 'price', render: t => <span style={{color: '#52c41a', fontSize:'0.8rem'}}>{t}</span> },
                                { title: 'TT', dataIndex: 'status', render: s => <Tag color={s === 'confirmed' ? 'green' : 'gold'} style={{marginRight:0}}>{s === 'confirmed' ? 'OK' : '...'}</Tag> }
                            ]}
                         />
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default DashboardPage;