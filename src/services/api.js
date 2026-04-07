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
    // Sanitize sensitive data from error response to prevent leakage
    if (error.response && error.response.data && typeof error.response.data === 'object') {
      const sensitiveKeys = ['stack', 'stackTrace', 'password', 'token', 'secret'];
      sensitiveKeys.forEach(key => {
        if (key in error.response.data) {
          delete error.response.data[key];
        }
      });
    }

    if (import.meta.env.DEV) {
      console.error('API Error:', error.response?.data || error.message);
    } else {
      console.error('API Error: An error occurred during the request.');
    }

    return Promise.reject(error);
  }
);

export default api;
