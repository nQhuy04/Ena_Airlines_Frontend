// src/contexts/LanguageContext.jsx

import React, { createContext, useState, useContext, useEffect } from 'react';
import { translations } from '../i18n/translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    // Lấy ngôn ngữ từ localStorage hoặc mặc định là 'vi'
    const [language, setLanguage] = useState(() => {
        return localStorage.getItem('language') || 'vi';
    });

    useEffect(() => {
        localStorage.setItem('language', language);
    }, [language]);

    // Hàm chuyển đổi ngôn ngữ
    const changeLanguage = (lang) => {
        setLanguage(lang);
    };

    // Hàm dịch: nhận vào key (ví dụ "nav.home") trả về text tương ứng
    const t = (key) => {
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, changeLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    return useContext(LanguageContext);
};