// src/App.jsx

import React from 'react';
import { Outlet, useLocation } from 'react-router-dom'; 
import { Layout, ConfigProvider, theme } from 'antd';
import Header from './layouts/Header';
import Footer from './layouts/Footer';
import { useTheme } from './contexts/ThemeContext';
import ScrollToTop from './components/common/ScrollToTop';
import EnaChatbot from './components/common/Chatbot';
import DynamicTitle from './components/common/DynamicTitle';

const { Content } = Layout;

function App() {
  // useLocation này hoạt động được vì App nằm trong RouterProvider ở main.jsx
  const location = useLocation();
  const { isDarkMode } = useTheme();
  const isHomePage = location.pathname === '/';

  return (
    <ConfigProvider
      theme={{
        algorithm: isDarkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: '#006ce4',
          borderRadius: 12,
          controlHeight: 45,
          colorBgContainer: isDarkMode ? '#1f1f1f' : '#ffffff',
          colorBgElevated: isDarkMode ? '#1f1f1f' : '#ffffff',
        },
      }}
    >
      <DynamicTitle />
      <ScrollToTop />

      <Layout style={{ minHeight: '100vh', backgroundColor: isDarkMode ? '#141414' : '#f7f9fa' }}>
        <Header />
        <Content>
          {isHomePage ? (
            <Outlet />
          ) : (
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px' }}>
              <Outlet />
            </div>
          )}
        </Content>
        <Footer />
        <EnaChatbot />
      </Layout>
    </ConfigProvider>
  );
}

export default App;