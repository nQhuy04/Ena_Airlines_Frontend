// src/pages/admin/AircraftManagementPage.jsx

import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, notification, Popconfirm, Space } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import axios from '../../api/axios';

const AircraftManagementPage = () => {
    const [aircrafts, setAircrafts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingAircraft, setEditingAircraft] = useState(null);
    const [form] = Form.useForm();

    // Hàm gọi API để lấy danh sách máy bay
    const fetchAircrafts = async () => {
        setIsLoading(true);
        try {
            const response = await axios.get('/aircrafts');
            if (response.EC === 0) {
                setAircrafts(response.DT);
            }
        } catch (error) {
            notification.error({ message: 'Lỗi', description: 'Không thể tải danh sách máy bay.' });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchAircrafts();
    }, []);

    // Xử lý khi mở modal (Thêm mới hoặc Sửa)
    const showModal = (aircraft = null) => {
        setEditingAircraft(aircraft);
        // Ant Design Form có thể xử lý object lồng nhau một cách tự động
        form.setFieldsValue(aircraft || { model: '', registrationNumber: '', seatCapacity: { economy: 0, business: 0 } });
        setIsModalVisible(true);
    };

    const handleCancel = () => {
        setIsModalVisible(false);
        setEditingAircraft(null);
        form.resetFields();
    };

    // Xử lý khi submit form
    const handleFormSubmit = async (values) => {
        setIsLoading(true);
        try {
            let response;
            if (editingAircraft) {
                response = await axios.put(`/aircrafts/${editingAircraft._id}`, values);
            } else {
                response = await axios.post('/aircrafts', values);
            }

            if (response.EC === 0) {
                notification.success({ message: 'Thành công', description: response.EM });
                fetchAircrafts();
                handleCancel();
            } else {
                notification.error({ message: 'Lỗi', description: response.EM });
            }
        } catch (error) {
            notification.error({ message: 'Lỗi', description: 'Đã có lỗi xảy ra.' });
        } finally {
            setIsLoading(false);
        }
    };

    // Xử lý khi xóa
    const handleDelete = async (id) => {
        setIsLoading(true);
        try {
            const response = await axios.delete(`/aircrafts/${id}`);
            if (response.EC === 0) {
                notification.success({ message: 'Thành công', description: response.EM });
                fetchAircrafts();
            } else {
                notification.error({ message: 'Lỗi', description: response.EM });
            }
        } catch (error) {
            notification.error({ message: 'Lỗi', description: 'Đã có lỗi xảy ra.' });
        } finally {
            setIsLoading(false);
        }
    };

    // Cấu hình các cột cho bảng
    const columns = [
        { title: 'Loại máy bay', dataIndex: 'model', key: 'model' },
        { title: 'Số hiệu', dataIndex: 'registrationNumber', key: 'registrationNumber' },
        { 
            title: 'Sức chứa (Phổ thông)', 
            dataIndex: ['seatCapacity', 'economy'], // Truy cập nested object
            key: 'economy' 
        },
        { 
            title: 'Sức chứa (Thương gia)', 
            dataIndex: ['seatCapacity', 'business'], // Truy cập nested object
            key: 'business' 
        },
        {
            title: 'Hành động',
            key: 'action',
            render: (_, record) => (
                <Space>
                    <Button icon={<EditOutlined />} onClick={() => showModal(record)}>Sửa</Button>
                    <Popconfirm
                        title="Bạn có chắc muốn xóa máy bay này?"
                        onConfirm={() => handleDelete(record._id)}
                        okText="Xóa"
                        cancelText="Hủy"
                    >
                        <Button icon={<DeleteOutlined />} danger>Xóa</Button>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div>
            <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => showModal()}
                style={{ marginBottom: 16 }}
            >
                Thêm máy bay
            </Button>
            <Table
                columns={columns}
                dataSource={aircrafts}
                loading={isLoading}
                rowKey="_id"
                bordered
            />
            <Modal
                title={editingAircraft ? 'Sửa thông tin máy bay' : 'Thêm máy bay mới'}
                visible={isModalVisible}
                onCancel={handleCancel}
                footer={null}
            >
                <Form form={form} layout="vertical" onFinish={handleFormSubmit}>
                    <Form.Item name="model" label="Loại máy bay" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="registrationNumber" label="Số hiệu đăng ký" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    {/* **XỬ LÝ DỮ LIỆU LỒNG NHAU** */}
                    <Form.Item name={['seatCapacity', 'economy']} label="Sức chứa (Phổ thông)" rules={[{ required: true }]}>
                        <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name={['seatCapacity', 'business']} label="Sức chứa (Thương gia)" rules={[{ required: true }]}>
                        <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={isLoading} style={{ marginRight: 8 }}>
                            {editingAircraft ? 'Lưu thay đổi' : 'Thêm mới'}
                        </Button>
                        <Button onClick={handleCancel}>Hủy</Button>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default AircraftManagementPage;