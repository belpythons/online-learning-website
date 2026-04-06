import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for error handling
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // 🛡️ Security: Prevent leaking sensitive backend details in production logs
    if (import.meta.env.DEV) {
      console.error('API Error Details:', error.response?.data || error.message);
    } else {
      console.error('API Error:', error.message || 'An error occurred during the request');
    }
    return Promise.reject(error);
  }
);

export default api;
