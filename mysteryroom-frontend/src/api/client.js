import axios from 'axios';

const api = axios.create({
  baseURL: '', // Uses Vite proxy for /api
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to automatically attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('mysteryroom_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle 401 Unauthorized
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // If unauthorized and not attempting login/register, clear token
      const isAuthRoute = error.config.url.includes('/api/auth/');
      if (!isAuthRoute) {
        localStorage.removeItem('mysteryroom_token');
        localStorage.removeItem('mysteryroom_user');
        window.location.href = '/';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
