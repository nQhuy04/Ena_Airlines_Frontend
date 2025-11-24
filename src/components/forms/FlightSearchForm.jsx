// src/components/forms/FlightSearchForm.jsx (GIẢI PHÁP CUỐI CÙNG - ĐƠN GIẢN NHẤT)

import React from 'react'; // Bỏ useEffect không cần thiết
import { Form, Select, DatePicker, Button } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAirports } from '../../contexts/AirportContext'; 
import './FlightSearchForm.css';

const FlightSearchForm = ({ initialValues }) => {
    const { airports, isLoading: isLoadingAirports } = useAirports(); 
    const navigate = useNavigate();
    const [form] = Form.useForm();

    const onFinish = (values) => {
        const params = {
            from: values.departureAirport,
            to: values.arrivalAirport,
        };

        if (values.departureDate) {
            params.date = values.departureDate.format('YYYY-MM-DD');
        }

        const queryParams = new URLSearchParams(params).toString();
        navigate(`/flights?${queryParams}`);
    };

    return (
        <div className="search-form-container">
            <Form 
                form={form} 
                onFinish={onFinish} 
                initialValues={initialValues} 
                key={JSON.stringify(initialValues)}
            >
                <div className="form-row">
                    <Form.Item name="departureAirport" rules={[{ required: true, message: 'Chọn điểm đi' }]}>
                        <Select
                            showSearch
                            placeholder="Điểm đi"
                            loading={isLoadingAirports}
                            // size="middle" để ăn theo chiều cao 42px của CSS
                            filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
                            options={airports.map(a => ({ value: a._id, label: `${a.city} (${a.iataCode})` }))}
                        />
                    </Form.Item>

                    <Form.Item name="arrivalAirport" rules={[{ required: true, message: 'Chọn điểm đến' }]}>
                        <Select
                            showSearch
                            placeholder="Điểm đến"
                            loading={isLoadingAirports}
                            filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
                            options={airports.map(a => ({ value: a._id, label: `${a.city} (${a.iataCode})` }))}
                        />
                    </Form.Item>

                    <Form.Item name="departureDate">
                        <DatePicker 
                            placeholder="Chọn ngày đi (tùy chọn)" 
                            size="middle" // Có thể đổi thành 'middle' nếu muốn nhỏ hơn
                            style={{ width: '100%' }} 
                            format="YYYY-MM-DD"
                            inputReadOnly={true}
                            
                            /* CHỈ GIỮ LẠI DÒNG NÀY */
                            placement="bottomLeft" 
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" icon={<SearchOutlined />}>
                            Tìm chuyến bay
                        </Button>
                    </Form.Item>
                </div>
            </Form>
        </div>
    );
};

export default FlightSearchForm;