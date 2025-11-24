// src/pages/admin/UserManagementPage.jsx

import React, { useState, useEffect } from 'react';
import { Table, Typography, Tag, notification, Input, Button, Space, Modal, Form, Select } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import axios from '../../api/axios';
import dayjs from 'dayjs';

const { Title } = Typography;
const { Search } = Input;
const { Option } = Select;

const getRoleColor = (role) => {
    switch (role) {
        case 'admin': return 'red';
        case 'staff': return 'blue';
        case 'customer': return 'green';
        default: return 'default';
    }
};

const UserManagementPage = () => {
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    // State cho Modal Sửa
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [form] = Form.useForm();

    const fetchUsers = async () => {
        setIsLoading(true);
        try {
            const response = await axios.get('/users');
            if (response.EC === 0) {
                setUsers(response.DT);
                setFilteredUsers(response.DT);
            }
        } catch (error) {
            notification.error({ message: 'Lỗi', description: 'Không thể tải danh sách người dùng.' });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);
    
    const handleSearch = (value) => {
        const lowercasedValue = value.toLowerCase();
        const filteredData = users.filter(item =>
            item.name.toLowerCase().includes(lowercasedValue) ||
            item.email.toLowerCase().includes(lowercasedValue)
        );
        setFilteredUsers(filteredData);
    };

    // --- LOGIC SỬA ---
    const handleEdit = (user) => {
        setEditingUser(user);
        form.setFieldsValue({
            name: user.name,
            role: user.role
        });
        setIsModalOpen(true);
    };

    const handleSave = async (values) => {
        try {
            const response = await axios.put(`/users/${editingUser._id}`, values);
            if (response.EC === 0) {
                notification.success({ message: 'Thành công', description: 'Cập nhật thông tin người dùng xong.' });
                setIsModalOpen(false);
                fetchUsers(); // Refresh lại bảng
            } else {
                notification.error({ message: 'Lỗi', description: response.EM });
            }
        } catch (error) {
            notification.error({ message: 'Lỗi server' });
        }
    };

    const columns = [
        { title: 'Họ và tên', dataIndex: 'name', key: 'name' },
        { title: 'Email', dataIndex: 'email', key: 'email' },
        {
            title: 'Vai trò',
            dataIndex: 'role',
            key: 'role',
            render: (role) => (
                <Tag color={getRoleColor(role)}>
                    {role.toUpperCase()}
                </Tag>
            ),
        },
        {
            title: 'Ngày tham gia',
            dataIndex: 'createdAt',
            key: 'createdAt',
            render: (text) => dayjs(text).format('DD/MM/YYYY'),
        },
        // THÊM CỘT HÀNH ĐỘNG
        {
            title: 'Hành động',
            key: 'action',
            render: (_, record) => (
                <Button 
                    type="text" 
                    icon={<EditOutlined />} 
                    onClick={() => handleEdit(record)}
                >
                    Sửa
                </Button>
            )
        }
    ];

    return (
        <div>
            <Title level={2} style={{ marginBottom: 16 }}>Quản lý Người dùng</Title>
             <Search
                placeholder="Tìm kiếm theo tên hoặc email..."
                onSearch={handleSearch}
                style={{ width: 400, marginBottom: 16 }}
                allowClear
            />
            <Table
                columns={columns}
                dataSource={filteredUsers}
                loading={isLoading}
                rowKey="_id"
                bordered
                pagination={{ pageSize: 8 }}
            />

            {/* MODAL CHỈNH SỬA PHÂN QUYỀN */}
            <Modal
                title="Cập nhật người dùng"
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                footer={null}
            >
                <Form form={form} layout="vertical" onFinish={handleSave}>
                    <Form.Item name="name" label="Tên hiển thị">
                        <Input />
                    </Form.Item>
                    <Form.Item name="role" label="Phân quyền (Role)" rules={[{ required: true }]}>
                        <Select>
                            <Option value="customer">Khách hàng (Customer)</Option>
                            <Option value="staff">Nhân viên (Staff)</Option>
                            <Option value="admin">Quản trị viên (Admin)</Option>
                        </Select>
                    </Form.Item>
                    <div style={{ textAlign: 'right' }}>
                        <Button onClick={() => setIsModalOpen(false)} style={{ marginRight: 8 }}>Hủy</Button>
                        <Button type="primary" htmlType="submit">Lưu thay đổi</Button>
                    </div>
                </Form>
            </Modal>
        </div>
    );
};

export default UserManagementPage;