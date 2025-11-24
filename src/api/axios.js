import axios from 'axios';

const instance = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL,
});

// === INTERCEPTOR GỬI YÊU CẦU (REQUEST) ===
// Tự động thêm token vào mỗi request
instance.interceptors.request.use(
    function (config) {
        // Lấy token từ localStorage
        const accessToken = localStorage.getItem('accessToken');
        if (accessToken) {
            // Nếu có token, thêm vào header Authorization
            config.headers['Authorization'] = `Bearer ${accessToken}`;
        }
        return config;
    }, 
    function (error) {
        return Promise.reject(error);
    }
);


// === INTERCEPTOR NHẬN PHẢN HỒI (RESPONSE) ===
// Tự động "bóc" lớp data
instance.interceptors.response.use(
    function (response) {
        if (response && response.data) {
            return response.data;
        }
        return response;
    }, 
    function (error) {
        if (error && error.response && error.response.data) {
            return error.response.data;
        }
        return Promise.reject(error);
    }
);

export default instance;