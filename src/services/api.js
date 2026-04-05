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
    // 🛡️ SECURITY: Don't leak sensitive backend error data in production
    if (import.meta.env.DEV) {
      console.error('API Error:', error.response?.data || error.message);
    } else {
      console.error('API Error: An error occurred during the request.');

      // Defense-in-depth: only sanitize 5xx Server Errors (where stack traces might leak)
      // 4xx errors are client errors and often contain safe validation messages we need to display.
      if (error.response && error.response.status >= 500 && error.response.data) {
        error.response.data = { message: 'An internal server error occurred.' };
      }
    }

    return Promise.reject(error);
  }
);

export default api;
