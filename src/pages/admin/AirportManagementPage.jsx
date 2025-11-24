// src/pages/admin/AirportManagementPage.jsx

import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, notification, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import axios from '../../api/axios';

const AirportManagementPage = () => {
    const [airports, setAirports] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingAirport, setEditingAirport] = useState(null); // Lưu sân bay đang được sửa
    const [form] = Form.useForm();

    // Hàm gọi API để lấy danh sách sân bay
    const fetchAirports = async () => {
        setIsLoading(true);
        try {
            const response = await axios.get('/airports');
            if (response.EC === 0) {
                setAirports(response.DT);
            }
        } catch (error) {
            notification.error({ message: 'Lỗi', description: 'Không thể tải danh sách sân bay.' });
        } finally {
            setIsLoading(false);
        }
    };

    // Gọi API khi component được render lần đầu
    useEffect(() => {
        fetchAirports();
    }, []);

    // Xử lý khi mở modal
    const showModal = (airport = null) => {
        setEditingAirport(airport);
        form.setFieldsValue(airport || { name: '', iataCode: '', city: '', country: '' });
        setIsModalVisible(true);
    };

    // Xử lý khi đóng modal
    const handleCancel = () => {
        setIsModalVisible(false);
        setEditingAirport(null);
        form.resetFields();
    };

    // Xử lý khi submit form (Thêm mới hoặc Cập nhật)
    const handleFormSubmit = async (values) => {
        setIsLoading(true);
        try {
            let response;
            if (editingAirport) {
                // Cập nhật
                response = await axios.put(`/airports/${editingAirport._id}`, values);
            } else {
                // Thêm mới
                response = await axios.post('/airports', values);
            }

            if (response.EC === 0) {
                notification.success({ message: 'Thành công', description: response.EM });
                fetchAirports(); // Tải lại danh sách
                handleCancel(); // Đóng modal
            } else {
                notification.error({ message: 'Lỗi', description: response.EM });
            }
        } catch (error) {
            notification.error({ message: 'Lỗi', description: 'Đã có lỗi xảy ra.' });
        } finally {
            setIsLoading(false);
        }
    };

    // Xử lý khi xóa sân bay
    const handleDelete = async (id) => {
        setIsLoading(true);
        try {
            const response = await axios.delete(`/airports/${id}`);
            if (response.EC === 0) {
                notification.success({ message: 'Thành công', description: response.EM });
                fetchAirports(); // Tải lại danh sách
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
        { title: 'Tên sân bay', dataIndex: 'name', key: 'name' },
        { title: 'Mã IATA', dataIndex: 'iataCode', key: 'iataCode' },
        { title: 'Thành phố', dataIndex: 'city', key: 'city' },
        { title: 'Quốc gia', dataIndex: 'country', key: 'country' },
        {
            title: 'Hành động',
            key: 'action',
            render: (_, record) => (
                <span>
                    <Button icon={<EditOutlined />} onClick={() => showModal(record)} style={{ marginRight: 8 }}>Sửa</Button>
                    <Popconfirm
                        title="Bạn có chắc muốn xóa sân bay này?"
                        onConfirm={() => handleDelete(record._id)}
                        okText="Xóa"
                        cancelText="Hủy"
                    >
                        <Button icon={<DeleteOutlined />} danger>Xóa</Button>
                    </Popconfirm>
                </span>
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
                Thêm sân bay
            </Button>
            <Table
                columns={columns}
                dataSource={airports}
                loading={isLoading}
                rowKey="_id"
                bordered
            />
            <Modal
                title={editingAirport ? 'Sửa thông tin sân bay' : 'Thêm sân bay mới'}
                visible={isModalVisible}
                onCancel={handleCancel}
                footer={null} // Tắt footer mặc định để dùng footer của Form
            >
                <Form form={form} layout="vertical" onFinish={handleFormSubmit}>
                    <Form.Item name="name" label="Tên sân bay" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="iataCode" label="Mã IATA" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="city" label="Thành phố" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="country" label="Quốc gia" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={isLoading} style={{ marginRight: 8 }}>
                            {editingAirport ? 'Lưu thay đổi' : 'Thêm mới'}
                        </Button>
                        <Button onClick={handleCancel}>Hủy</Button>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default AirportManagementPage;