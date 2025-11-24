// src/pages/admin/FlightManagementPage.jsx

import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, Select, DatePicker, InputNumber, notification, Popconfirm, Space, Row, Col, Avatar, Tooltip, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, UsergroupAddOutlined } from '@ant-design/icons';
import axios from '../../api/axios';
import dayjs from 'dayjs';

const { Option } = Select;

const FlightManagementPage = () => {
    const [flights, setFlights] = useState([]);
    const [airports, setAirports] = useState([]);
    const [aircrafts, setAircrafts] = useState([]);
    
    // Thêm state cho danh sách nhân sự
    const [allCrew, setAllCrew] = useState([]); 

    const [isLoading, setIsLoading] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingFlight, setEditingFlight] = useState(null);
    const [form] = Form.useForm();

    const fetchData = async () => {
        setIsLoading(true);
        try {
            // Gọi thêm API lấy crew
            const [flightsRes, airportsRes, aircraftsRes, crewRes] = await Promise.all([
                axios.get('/flights'),
                axios.get('/airports'),
                axios.get('/aircrafts'),
                axios.get('/crew')
            ]);
            if (flightsRes.EC === 0) setFlights(flightsRes.DT);
            if (airportsRes.EC === 0) setAirports(airportsRes.DT);
            if (aircraftsRes.EC === 0) setAircrafts(aircraftsRes.DT);
            if (crewRes.EC === 0) setAllCrew(crewRes.DT);
        } catch (error) {
            notification.error({ message: 'Lỗi', description: 'Không thể tải dữ liệu hệ thống.' });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Lọc danh sách: Chỉ lấy Phi công
    const pilotList = allCrew.filter(c => c.role === 'pilot');
    // Lọc danh sách: Chỉ lấy Tiếp viên
    const attendantList = allCrew.filter(c => c.role === 'flight_attendant');

    const showModal = (flight = null) => {
        setEditingFlight(flight);
        if (flight) {
            // Set giá trị form khi sửa
            form.setFieldsValue({
                ...flight,
                departureTime: dayjs(flight.departureTime),
                arrivalTime: dayjs(flight.arrivalTime), // Đã có input để hứng giá trị này
                
                // Trích xuất ID nếu dữ liệu là object (do populate)
                aircraft: flight.aircraft?._id || flight.aircraft,
                departureAirport: flight.departureAirport?._id || flight.departureAirport,
                arrivalAirport: flight.arrivalAirport?._id || flight.arrivalAirport,

                pilots: flight.pilots?.map(p => p._id || p) || [],
                flightAttendants: flight.flightAttendants?.map(fa => fa._id || fa) || []
            });
        } else {
            form.resetFields();
        }
        setIsModalVisible(true);
    };

    const handleCancel = () => {
        setIsModalVisible(false);
        setEditingFlight(null);
        form.resetFields();
    };

    const handleFormSubmit = async (values) => {
        setIsLoading(true);
        try {
            // Chuẩn hóa dữ liệu trước khi gửi
            const payload = {
                ...values,
                // Đảm bảo basePrice là một object đúng chuẩn
                basePrice: {
                    economy: Number(values.basePrice?.economy || 0),
                    business: Number(values.basePrice?.business || 0)
                },
                // Đảm bảo các trường ngày tháng là chuẩn ISO
                departureTime: values.departureTime.toISOString(),
                arrivalTime: values.arrivalTime.toISOString() // Bây giờ dòng này sẽ hoạt động tốt
            };

            let response;
            if (editingFlight) {
                // Update
                const updateData = {
                    departureTime: payload.departureTime,
                    arrivalTime: payload.arrivalTime,
                    status: payload.status,
                    pilots: values.pilots, 
                    flightAttendants: values.flightAttendants
                };
                response = await axios.put(`/flights/${editingFlight._id}`, updateData);
            } else {
                // Create
                response = await axios.post('/flights', payload);
            }

            if (response.EC === 0) {
                notification.success({ message: 'Thành công!', description: response.EM });
                fetchData();
                handleCancel();
            } else {
                notification.error({ message: 'Thất bại!', description: response.EM });
            }
        } catch (error) {
            notification.error({ message: 'Thất bại!', description: 'Vui lòng kiểm tra lại thông tin.' });
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id) => {
        setIsLoading(true);
        try {
            const response = await axios.delete(`/flights/${id}`);
            if (response.EC === 0) {
                notification.success({ message: 'Thành công!', description: response.EM });
                fetchData();
            } else {
                notification.error({ message: 'Thất bại!', description: response.EM });
            }
        } catch (error) {
            notification.error({ message: 'Thất bại!', description: 'Đã có lỗi xảy ra.' });
        } finally {
            setIsLoading(false);
        }
    };

    const columns = [
        { 
            title: 'Số hiệu', 
            dataIndex: 'flightNumber', 
            key: 'flightNumber', 
            width: 100,
            render: text => <Tag color="blue">{text}</Tag>
        },
        { 
            title: 'Hành trình', 
            key: 'route',
            render: (_, record) => (
                <span>{record.departureAirport?.iataCode} ➝ {record.arrivalAirport?.iataCode}</span>
            )
        },
        {
            title: 'Thời gian',
            dataIndex: 'departureTime',
            key: 'departureTime',
            render: (text) => dayjs(text).format('DD/MM/YYYY HH:mm')
        },
        {
            title: 'Tổ bay',
            key: 'crew',
            render: (_, record) => (
                <Avatar.Group maxCount={4} size="small">
                    {/* Render Phi công (Viền xanh) */}
                    {record.pilots?.map(p => {
                        const member = allCrew.find(c => c._id === p);
                        return member ? (
                            <Tooltip key={p} title={`Phi công: ${member.name}`}>
                                <Avatar src={member.avatar} style={{border: '2px solid #1890ff'}}/>
                            </Tooltip>
                        ) : null;
                    })}
                    {/* Render Tiếp viên (Viền hồng) */}
                    {record.flightAttendants?.map(fa => {
                        const member = allCrew.find(c => c._id === fa);
                        return member ? (
                            <Tooltip key={fa} title={`Tiếp viên: ${member.name}`}>
                                <Avatar src={member.avatar} style={{border: '2px solid #eb2f96'}}/>
                            </Tooltip>
                        ) : null;
                    })}
                    {(!record.pilots?.length && !record.flightAttendants?.length) && <span style={{color:'#ccc', fontSize:'12px'}}>Chưa gán</span>}
                </Avatar.Group>
            )
        },
        { 
            title: 'Trạng thái', 
            dataIndex: 'status', 
            key: 'status',
            render: status => {
                let color = status === 'scheduled' ? 'blue' : status === 'delayed' ? 'red' : 'green';
                return <Tag color={color}>{status?.toUpperCase()}</Tag>
            }
        },
        {
            title: 'Hành động',
            key: 'action',
            width: 150,
            render: (_, record) => (
                <Space>
                    <Button type="text" icon={<EditOutlined />} onClick={() => showModal(record)} />
                    <Popconfirm title="Xóa chuyến bay?" onConfirm={() => handleDelete(record._id)}>
                        <Button type="text" danger icon={<DeleteOutlined />} />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div>
            <div style={{marginBottom: 16, display: 'flex', justifyContent: 'space-between'}}>
                <h2>Quản lý Điều phối Bay</h2>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => showModal()}>
                    Thêm chuyến bay
                </Button>
            </div>

            <Table columns={columns} dataSource={flights} loading={isLoading} rowKey="_id" bordered />

            <Modal
                title={editingFlight ? `Điều chỉnh: ${editingFlight.flightNumber}` : 'Thêm chuyến bay mới'}
                open={isModalVisible} // Antd bản mới dùng 'open' thay vì 'visible' (tuy nhiên visible vẫn chạy trên bản cũ)
                onCancel={handleCancel}
                footer={null}
                width={1000} // Tăng chiều rộng một chút cho thoải mái
            >
                <Form form={form} layout="vertical" onFinish={handleFormSubmit}>
                    {/* HÀNG 1: THÔNG TIN CƠ BẢN + THỜI GIAN */}
                    <Row gutter={16}>
                        <Col span={6}>
                            <Form.Item name="flightNumber" label="Số hiệu" rules={[{ required: true, message: 'Nhập số hiệu!' }]}>
                                <Input disabled={!!editingFlight} placeholder="VN..." />
                            </Form.Item>
                        </Col>
                        <Col span={6}>
                             <Form.Item name="status" label="Trạng thái" rules={[{ required: true }]}>
                                <Select>
                                    <Option value="scheduled">Scheduled</Option>
                                    <Option value="delayed">Delayed</Option>
                                    <Option value="on-time">On-Time</Option>
                                    <Option value="cancelled">Cancelled</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                        
                        <Col span={6}>
                            <Form.Item name="departureTime" label="Giờ đi" rules={[{ required: true, message: 'Chọn giờ đi!' }]}>
                                <DatePicker showTime format="YYYY-MM-DD HH:mm" style={{width: '100%'}} />
                            </Form.Item>
                        </Col>

                        {/* --- ĐÂY LÀ PHẦN ĐÃ ĐƯỢC THÊM MỚI --- */}
                        <Col span={6}>
                            <Form.Item 
                                name="arrivalTime" 
                                label="Giờ đến" 
                                dependencies={['departureTime']}
                                rules={[
                                    { required: true, message: 'Chọn giờ đến!' },
                                    ({ getFieldValue }) => ({
                                        validator(_, value) {
                                            if (!value || !getFieldValue('departureTime')) {
                                                return Promise.resolve();
                                            }
                                            if (value.isAfter(getFieldValue('departureTime'))) {
                                                return Promise.resolve();
                                            }
                                            return Promise.reject(new Error('Giờ đến phải sau giờ đi!'));
                                        },
                                    }),
                                ]}
                            >
                                <DatePicker showTime format="YYYY-MM-DD HH:mm" style={{width: '100%'}} />
                            </Form.Item>
                        </Col>
                        {/* ------------------------------------- */}
                    </Row>

                    {/* HÀNG 2: MÁY BAY VÀ SÂN BAY */}
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="aircraft" label="Máy bay" rules={[{ required: true, message: 'Chọn máy bay!' }]}>
                                <Select disabled={!!editingFlight} showSearch optionFilterProp="children" placeholder="Chọn máy bay...">
                                    {aircrafts.map(ac => <Option key={ac._id} value={ac._id}>{ac.model} - {ac.registrationNumber}</Option>)}
                                </Select>
                            </Form.Item>
                        </Col>
                         <Col span={6}>
                            <Form.Item name="departureAirport" label="Sân bay đi" rules={[{ required: true, message: 'Chọn sân bay!' }]}>
                                <Select disabled={!!editingFlight} showSearch optionFilterProp="children">
                                    {airports.map(ap => <Option key={ap._id} value={ap._id}>{ap.city} ({ap.iataCode})</Option>)}
                                </Select>
                            </Form.Item>
                        </Col>
                         <Col span={6}>
                            <Form.Item name="arrivalAirport" label="Sân bay đến" rules={[{ required: true, message: 'Chọn sân bay!' }]}>
                                <Select disabled={!!editingFlight} showSearch optionFilterProp="children">
                                    {airports.map(ap => <Option key={ap._id} value={ap._id}>{ap.city} ({ap.iataCode})</Option>)}
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>

                    {/* KHU VỰC ĐIỀU PHỐI NHÂN SỰ (HIỆN KHI CÓ EDIT) */}
                    {editingFlight && (
                        <div style={{ background: '#f0f5ff', padding: '15px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #adc6ff' }}>
                            <h4 style={{margin: '0 0 10px 0', display: 'flex', alignItems: 'center', gap: 5, color: '#1d39c4'}}>
                                <UsergroupAddOutlined /> Xếp Lịch Tổ Bay
                            </h4>
                            <Row gutter={16}>
                                <Col span={12}>
                                    <Form.Item name="pilots" label="Phi công (Cơ trưởng/Cơ phó)">
                                        <Select mode="multiple" placeholder="Chọn phi công..." allowClear maxTagCount="responsive">
                                            {pilotList.map(p => (
                                                <Option key={p._id} value={p._id}>
                                                    {p.name} ({p.rank})
                                                </Option>
                                            ))}
                                        </Select>
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item name="flightAttendants" label="Tiếp viên">
                                        <Select mode="multiple" placeholder="Chọn tiếp viên..." allowClear maxTagCount="responsive">
                                            {attendantList.map(fa => (
                                                <Option key={fa._id} value={fa._id}>
                                                    {fa.name} ({fa.rank})
                                                </Option>
                                            ))}
                                        </Select>
                                    </Form.Item>
                                </Col>
                            </Row>
                        </div>
                    )}

                     {/* GIÁ VÉ (CHỈ HIỆN KHI TẠO MỚI) */}
                    {!editingFlight && (
                        <div style={{ background: '#f6ffed', padding: '15px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #b7eb8f' }}>
                             <h4 style={{margin: '0 0 10px 0', color: '#389e0d'}}>Thiết lập Giá vé</h4>
                             <Row gutter={16}>
                                <Col span={12}>
                                    <Form.Item name={['basePrice', 'economy']} label="Giá vé Phổ thông" rules={[{ required: true, message: 'Nhập giá!' }]}>
                                        <InputNumber min={0} style={{ width: '100%' }} formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item name={['basePrice', 'business']} label="Giá vé Thương gia" rules={[{ required: true, message: 'Nhập giá!' }]}>
                                        <InputNumber min={0} style={{ width: '100%' }} formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} />
                                    </Form.Item>
                                </Col>
                             </Row>
                        </div>
                    )}

                    <div style={{textAlign: 'right'}}>
                        <Button onClick={handleCancel} style={{marginRight: 8}}>Hủy bỏ</Button>
                        <Button type="primary" htmlType="submit" loading={isLoading} size="large">
                            {editingFlight ? 'Lưu thay đổi' : 'Xác nhận tạo chuyến bay'}
                        </Button>
                    </div>
                </Form>
            </Modal>
        </div>
    );
};

export default FlightManagementPage;