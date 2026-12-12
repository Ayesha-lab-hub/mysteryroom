import axios from 'axios';
import { handleOfflineRequest } from './offlineEngine';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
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

// Response interceptor: seamlessly fall back to browser game engine on static hosting (Netlify)
api.interceptors.response.use(
  async (response) => {
    // Netlify SPA redirect returns index.html (string HTML) for /api/* routes
    const contentType = response.headers?.['content-type'] || '';
    if (
      response.config?.url?.startsWith('/api/') &&
      (typeof response.data === 'string' || contentType.includes('text/html'))
    ) {
      const offlineData = await handleOfflineRequest(response.config);
      return { ...response, data: offlineData, status: 200 };
    }
    return response;
  },
  async (error) => {
    const status = error.response?.status;
    const contentType = error.response?.headers?.['content-type'] || '';
    const isJsonFromBackend = contentType.includes('application/json');
    const isNetworkOrStaticError =
      !error.response || (!isJsonFromBackend && (status === 404 || status === 405 || status === 502 || status === 503));

    if (isNetworkOrStaticError && error.config?.url?.startsWith('/api/')) {
      const offlineData = await handleOfflineRequest(error.config);
      return { data: offlineData, status: 200, config: error.config };
    }

    if (status === 401) {
      const isAuthRoute = error.config?.url?.includes('/api/auth/');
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
