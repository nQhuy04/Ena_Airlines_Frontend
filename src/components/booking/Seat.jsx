// src/components/booking/Seat.jsx (ĐÃ SỬA LỖI)
import React from 'react';
import './Seat.css'; 

const Seat = ({ seatData, isSelected, onSelect }) => {
    const { number, status, class: seatClass } = seatData;

    const seatStatusClass = `seat-${status}`; // seat-available, seat-booked
    const seatSelectedClass = isSelected ? 'seat-selected' : '';
    const seatClassType = `seat-class-${seatClass}`; // seat-class-business, seat-class-economy

    const handleClick = () => {
        // Chỉ cho phép chọn ghế 'available'
        if (status === 'available') {
            onSelect(seatData);
        }
    };

    return (
        <div
            className={`seat ${seatStatusClass} ${seatSelectedClass} ${seatClassType}`}
            onClick={handleClick}
            title={`Ghế ${number} - Hạng ${seatClass}`}
        >
            {number}
        </div>
    );
};

export default Seat;