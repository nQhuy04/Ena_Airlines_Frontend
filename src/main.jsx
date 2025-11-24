// src/main.jsx (ĐÃ SỬA LỖI)

import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import App from './App.jsx';
import HomePage from './pages/HomePage';
import FlightsPage from './pages/FlightsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import BookingPage from './pages/BookingPage'; 
import PassengerInfoPage from './pages/PassengerInfoPage';
import MyBookingsPage from './pages/MyBookingsPage'; 
import ProtectedRoute from './components/auth/ProtectedRoute';
import AdminLayout from './layouts/admin/AdminLayout'; 
import AdminRoute from './components/auth/AdminRoute';   
import DashboardPage from './pages/admin/DashboardPage'; 
import AirportManagementPage from './pages/admin/AirportManagementPage';
import AircraftManagementPage from './pages/admin/AircraftManagementPage';
import FlightManagementPage from './pages/admin/FlightManagementPage';
import BookingManagementPage from './pages/admin/BookingManagementPage';
import UserManagementPage from './pages/admin/UserManagementPage';
import ExplorePage from './pages/ExplorePage'; 
import SupportPage from './pages/SupportPage';
import AboutPage from './pages/AboutPage';
import { AirportProvider } from './contexts/AirportContext';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import PaymentPage from './pages/PaymentPage';
import CrewManagementPage from './pages/admin/CrewManagementPage';


import './styles/global.css';



const router = createBrowserRouter([
    // Layout Chính
    {
        path: "/",
        element: <App />,
        children: [
            { index: true, element: <HomePage /> },
            { path: "flights", element: <FlightsPage /> },
            // Di chuyển BookingPage vào đây để nó có Header và Footer chung
            { path: "booking/:id", element: <BookingPage /> },

            { path: "passenger-info", element: <PassengerInfoPage /> },
            
            { path: "payment", element: <PaymentPage /> },
    
            { 
                element: <ProtectedRoute />, // Bọc các route cần bảo vệ
                children: [
                    { path: "my-bookings", element: <MyBookingsPage /> },
                    // Có thể thêm các route cần đăng nhập khác ở đây sau này
                ]
            },

            { path: "login", element: <LoginPage /> }, 
            
            { path: "register", element: <RegisterPage /> },

            { path: "explore", element: <ExplorePage /> },
            { path: "support", element: <SupportPage /> }, 
            { path: "about", element: <AboutPage /> }, 
        ],
    },
    // Các trang không có layout chính
    

    {
        path: "/admin",
        element: <AdminRoute />, // "Người gác cổng" cấp cao nhất
        children: [
            {
                element: <AdminLayout />, // Layout với sidebar cho toàn bộ trang admin
                children: [
                    // Redirect /admin về /admin/dashboard
                    { index: true, element: <Navigate to="/admin/dashboard" replace /> },
                    { path: "dashboard", element: <DashboardPage /> },
                    { path: "airports", element: <AirportManagementPage /> },
                    { path: "aircrafts", element: <AircraftManagementPage /> },
                    { path: "flights", element: <FlightManagementPage /> }, 
                    { path: "bookings", element: <BookingManagementPage /> },
                    { path: "users", element: <UserManagementPage /> },
                    { path: "crew", element: <CrewManagementPage /> },
                ]
            }
        ]
    },

    // C. CÁC ROUTE ĐỘC LẬP (KHÔNG CÓ LAYOUT)
    {
        path: "/login",
        element: <LoginPage />,
    },
    {
        path: "/register",
        element: <RegisterPage />,
    },


]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider> 
      <AuthProvider>
        <AirportProvider>
                <RouterProvider router={router} />
        </AirportProvider>
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>,
);