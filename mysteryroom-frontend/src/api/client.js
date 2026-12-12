import axios from 'axios';
import { handleOfflineRequest } from './offlineEngine';

const isHostedStatic =
  !import.meta.env.VITE_API_URL &&
  typeof window !== 'undefined' &&
  !['localhost', '127.0.0.1'].includes(window.location.hostname);

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attach JWT token AND route directly to browser engine on static hosts (Netlify)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('mysteryroom_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (isHostedStatic && config.url?.startsWith('/api/')) {
      config.adapter = async (cfg) => {
        const data = await handleOfflineRequest(cfg);
        return {
          data,
          status: 200,
          statusText: 'OK',
          headers: { 'content-type': 'application/json' },
          config: cfg,
        };
      };
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: fallback to browser engine if local backend is stopped or static host returned HTML
api.interceptors.response.use(
  async (response) => {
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
    const isNetworkOrMissingBackend =
      !error.response || status === 404 || status === 405 || status === 502 || status === 503;

    if (isNetworkOrMissingBackend && error.config?.url?.startsWith('/api/')) {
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
