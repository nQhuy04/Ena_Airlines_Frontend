// src/pages/admin/CrewManagementPage.jsx

import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, Select, notification, Tag, Avatar, Popconfirm, Space } from 'antd';
import { PlusOutlined, DeleteOutlined, UserOutlined } from '@ant-design/icons';
import axios from '../../api/axios';

const { Option } = Select;

const CrewManagementPage = () => {
    const [crew, setCrew] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [form] = Form.useForm();

    const fetchCrew = async () => {
        setIsLoading(true);
        try {
            const response = await axios.get('/crew');
            if (response.EC === 0) {
                setCrew(response.DT);
            }
        } catch (error) {
            notification.error({ message: 'Lỗi', description: 'Không thể tải danh sách nhân sự' });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchCrew();
    }, []);

    const handleAdd = async (values) => {
        try {
            // Fake ảnh avatar ngẫu nhiên nếu không nhập
             const randomAvatar = `https://api.dicebear.com/7.x/notionists/svg?seed=${values.name}`;
            const payload = { ...values, avatar: randomAvatar };

            const response = await axios.post('/crew', payload);
            if (response.EC === 0) {
                notification.success({ message: 'Thành công', description: 'Thêm nhân sự mới thành công' });
                setIsModalVisible(false);
                form.resetFields();
                fetchCrew();
            } else {
                notification.error({ message: 'Lỗi', description: response.EM });
            }
        } catch (error) {
            notification.error({ message: 'Lỗi server' });
        }
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`/crew/${id}`);
            notification.success({ message: 'Đã xóa nhân sự' });
            fetchCrew();
        } catch (error) {
            notification.error({ message: 'Lỗi xóa' });
        }
    };

    const columns = [
        {
            title: 'Avatar',
            dataIndex: 'avatar',
            key: 'avatar',
            render: (src) => <Avatar src={src} icon={<UserOutlined />} size="large" />
        },
        { title: 'Mã NV', dataIndex: 'employeeId', key: 'employeeId', render: (t) => <strong>{t}</strong> },
        { title: 'Họ tên', dataIndex: 'name', key: 'name' },
        { 
            title: 'Vị trí', 
            dataIndex: 'role', 
            key: 'role',
            render: (role) => role === 'pilot' ? <Tag color="blue">PHI CÔNG</Tag> : <Tag color="magenta">TIẾP VIÊN</Tag>
        },
        { title: 'Cấp bậc', dataIndex: 'rank', key: 'rank' },
        { title: 'Trạng thái', dataIndex: 'status', key: 'status', render: (s) => <Tag color="green">{s.toUpperCase()}</Tag> },
        {
            title: 'Hành động',
            key: 'action',
            render: (_, record) => (
                <Popconfirm title="Xóa nhân viên này?" onConfirm={() => handleDelete(record._id)}>
                    <Button danger icon={<DeleteOutlined />} size="small">Xóa</Button>
                </Popconfirm>
            )
        }
    ];

    return (
        <div>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 16}}>
                <h2>Quản lý Nhân sự</h2>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalVisible(true)}>Thêm nhân viên</Button>
            </div>
            
            <Table columns={columns} dataSource={crew} rowKey="_id" loading={isLoading} />

            <Modal
                title="Thêm nhân viên mới"
                open={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                footer={null}
            >
                <Form form={form} layout="vertical" onFinish={handleAdd}>
                    <Form.Item name="name" label="Họ tên" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="employeeId" label="Mã nhân viên (VD: PIL005)" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <div style={{display: 'flex', gap: 16}}>
                        <Form.Item name="role" label="Vị trí" style={{flex: 1}} rules={[{ required: true }]}>
                            <Select>
                                <Option value="pilot">Phi công</Option>
                                <Option value="flight_attendant">Tiếp viên</Option>
                            </Select>
                        </Form.Item>
                        <Form.Item name="rank" label="Cấp bậc" style={{flex: 1}} rules={[{ required: true }]}>
                            <Input placeholder="VD: Cơ trưởng" />
                        </Form.Item>
                    </div>
                    <Button type="primary" htmlType="submit" block>Xác nhận tuyển dụng</Button>
                </Form>
            </Modal>
        </div>
    );
};

export default CrewManagementPage;