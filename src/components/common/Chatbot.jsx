// src/components/common/Chatbot.jsx (PHIÊN BẢN AVATAR 3D XỊN XÒ)

import React, { useState, useRef, useEffect } from 'react';
import { Button, Input, Avatar, Typography } from 'antd';
import { SendOutlined, CloseOutlined } from '@ant-design/icons';
import { KNOWLEDGE_BASE } from './chatbotData'; 
import './Chatbot.css';

// --- CHỌN AVATAR Ở ĐÂY ---
// Link ảnh Robot 3D cute (Nền trong suốt)
const BOT_AVATAR_URL = "https://cdn-icons-png.flaticon.com/512/4712/4712139.png";

// Nếu bạn thích Cô tiếp viên ảo, đổi thành link này:
// const BOT_AVATAR_URL = "https://cdn-icons-png.flaticon.com/512/4403/4403555.png"; 

const removeAccents = (str) => {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
};

const EnaChatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isTyping, setIsTyping] = useState(false);
    const [messages, setMessages] = useState([
        { sender: 'bot', text: 'Xin chào! Tôi là Ena AI 🤖. Tôi có thể giúp gì cho chuyến đi của bạn?' },
        { sender: 'bot', type: 'options', options: ['Tìm vé rẻ nhất', 'Quy định trẻ em', 'Chính sách hủy vé', 'Hành lý ký gửi'] }
    ]);
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping, isOpen]);

    const getBotResponse = (userInput) => {
        const lowerInput = userInput.toLowerCase();
        const normalizedInput = removeAccents(lowerInput);
        
        let bestMatch = null;
        let highestScore = 0;

        KNOWLEDGE_BASE.forEach(topic => {
            let currentScore = 0;
            topic.keywords.forEach(keyword => {
                if (normalizedInput.includes(keyword)) {
                    currentScore++;
                }
            });
            if (currentScore > highestScore) {
                highestScore = currentScore;
                bestMatch = topic;
            }
        });

        if (bestMatch && highestScore > 0) {
            return bestMatch.answer;
        }
        return 'Câu này hơi khó với tôi 😅. Bạn thử dùng từ khóa đơn giản hơn như "Hủy vé", "Trẻ em", hoặc "Hành lý" xem sao?';
    };

    const handleSend = (text = inputValue) => {
        if (!text.trim()) return;

        const userMsg = { sender: 'user', text: text };
        setMessages(prev => [...prev, userMsg]);
        setInputValue('');
        setIsTyping(true);

        setTimeout(() => {
            const botResponseText = getBotResponse(text);
            const botReply = { sender: 'bot', text: botResponseText };
            setMessages(prev => [...prev, botReply]);
            setIsTyping(false);
        }, 1000);
    };

    return (
        <div className="chatbot-wrapper">
            {/* 1. NÚT MỞ CHAT (TRIGGER) - THAY ICON BẰNG ẢNH */}
            <div className={`chatbot-trigger ${isOpen ? 'hidden' : ''}`} onClick={() => setIsOpen(true)}>
                <div className="pulse-ring"></div>
                {/* Thay thế RobotFilled bằng thẻ img */}
                <img src={BOT_AVATAR_URL} alt="AI" style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
            </div>

            <div className={`chatbot-window ${isOpen ? 'open' : ''}`}>
                <div className="chatbot-header">
                    <div className="header-info">
                        {/* 2. AVATAR HEADER - THAY ICON BẰNG ẢNH */}
                        <div className="avatar-container">
                            <img src={BOT_AVATAR_URL} alt="AI" style={{ width: '28px', height: '28px' }} />
                            <div className="status-dot"></div>
                        </div>
                        <div>
                            <div className="bot-name">Ena Assistant</div>
                            <div className="bot-status">Luôn sẵn sàng</div>
                        </div>
                    </div>
                    <Button type="text" icon={<CloseOutlined />} className="close-btn" onClick={() => setIsOpen(false)} />
                </div>

                <div className="chatbot-body">
                    {messages.map((msg, index) => (
                        <div key={index} className={`message-row ${msg.sender} ${msg.type === 'options' ? 'options-row' : ''}`}>
                            {/* 3. AVATAR TIN NHẮN - THAY ICON BẰNG ẢNH */}
                            {msg.sender === 'bot' && msg.type !== 'options' && (
                                <Avatar 
                                    src={BOT_AVATAR_URL} 
                                    size={32} 
                                    style={{ marginRight: 8, backgroundColor: 'transparent' }} 
                                />
                            )}
                            
                            {msg.type === 'options' ? (
                                <div className="options-container">
                                    {msg.options.map(opt => (
                                        <button key={opt} className="option-chip" onClick={() => handleSend(opt)}>
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <div className="message-bubble" style={{whiteSpace: 'pre-line'}}>
                                    {msg.text}
                                </div>
                            )}
                        </div>
                    ))}
                    
                    {isTyping && (
                        <div className="message-row bot">
                            <Avatar src={BOT_AVATAR_URL} size={32} style={{ marginRight: 8, backgroundColor: 'transparent' }} />
                            <div className="message-bubble typing-bubble">
                                <div className="typing-dot"></div><div className="typing-dot"></div><div className="typing-dot"></div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="chatbot-footer">
                    <Input 
                        placeholder="Hỏi Ena về vé, hành lý..." 
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onPressEnter={() => handleSend(inputValue)}
                        suffix={<SendOutlined className="send-icon" onClick={() => handleSend(inputValue)} />}
                    />
                </div>
            </div>
        </div>
    );
};

export default EnaChatbot;