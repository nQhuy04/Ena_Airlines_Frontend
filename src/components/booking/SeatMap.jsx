// src/components/booking/SeatMap.jsx (ĐÃ SỬA LỖI LỐI ĐI)

import React, { useMemo } from 'react';
import { Tooltip } from 'antd';
import Seat from './Seat';
import './SeatMap.css';

const SeatMap = ({ seats, selectedSeats, onSeatSelect }) => {
    const groupedSeats = useMemo(() => {
        const groups = { business: {}, economy: {} };
        seats.forEach(seat => {
            const rowNumber = seat.number.match(/\d+/)[0];
            const seatClass = seat.class;
            if (!groups[seatClass][rowNumber]) {
                groups[seatClass][rowNumber] = [];
            }
            groups[seatClass][rowNumber].push(seat);
        });
        return groups;
    }, [seats]);

    const isSeatSelected = (seat) => selectedSeats.some(selected => selected.number === seat.number);

    const getTooltipContent = (seat) => {
        if (seat.status === 'booked') return `Ghế ${seat.number} - Đã đặt`;
        return (
            <div style={{ textAlign: 'center' }}>
                <div>Ghế <strong>{seat.number}</strong></div>
                <div>Hạng {seat.class === 'business' ? 'Thương gia' : 'Phổ thông'}</div>
            </div>
        );
    };

    const renderSeatSection = (seatGroup, title) => (
        <div className="seat-section">
            <h3 className="section-title">{title}</h3>
            <div className="cabin-layout">
                {/* Header cột A B C - D E F */}
                <div className="seat-grid-header">
                    <div>A</div><div>B</div><div>C</div>
                    <div></div> {/* Ô trống cho lối đi */}
                    <div>D</div><div>E</div><div>F</div>
                </div>

                {Object.entries(seatGroup).map(([rowNumber, seatsInRow]) => (
                    <div key={rowNumber} className="seat-row">
                        <div className="row-number">{rowNumber}</div>
                        <div className="seat-grid">
                            {'ABCDEF'.split('').map(colLetter => {
                                const seat = seatsInRow.find(s => s.number === `${rowNumber}${colLetter}`);
                                
                                // Logic render ghế (hoặc ô trống nếu ghế không tồn tại trong DB)
                                const seatComponent = seat ? (
                                    <Tooltip title={getTooltipContent(seat)} mouseEnterDelay={0.2}>
                                        <div>
                                            <Seat
                                                seatData={seat}
                                                isSelected={isSeatSelected(seat)}
                                                onSelect={onSeatSelect}
                                            />
                                        </div>
                                    </Tooltip>
                                ) : (
                                    <div className="seat-placeholder" />
                                );

                                return (
                                    <React.Fragment key={`${rowNumber}${colLetter}`}>
                                        {/* QUAN TRỌNG: Chèn lối đi vào trước cột D */}
                                        {colLetter === 'D' && <div className="aisle" />}
                                        
                                        {seatComponent}
                                    </React.Fragment>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className="seatmap-container">
             <div className="seat-legend">
                <div><span className="legend-box legend-available"></span> Trống</div>
                <div><span className="legend-box legend-selected"></span> Đang chọn</div>
                <div><span className="legend-box legend-booked"></span> Đã đặt</div>
            </div>
            {renderSeatSection(groupedSeats.business, 'Hạng Thương gia')}
            {renderSeatSection(groupedSeats.economy, 'Hạng Phổ thông')}
        </div>
    );
};

export default SeatMap;