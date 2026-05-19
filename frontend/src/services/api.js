import axios from 'axios';

const isProduction = import.meta.env.PROD;

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || (isProduction ? 'https://ai-based-smart-complaint-management-19sc.onrender.com/api' : 'http://localhost:5000/api'),
});

// Request interceptor to add the auth token to the headers
api.interceptors.request.use(
  (config) => {
    const userInfo = localStorage.getItem('userInfo');
    
    if (userInfo) {
      const { token } = JSON.parse(userInfo);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token expiry or unauthorized errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Optional: Handle auto-logout here if token is completely invalid
      // localStorage.removeItem('userInfo');
      // window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
