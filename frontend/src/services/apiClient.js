import axios from 'axios';
import API_BASE from './apiConfig';

const PUBLIC_PATHS = new Set([
  '/',
  '/login',
  '/inicio',
  '/bienvenida-visita',
  '/login-invitado',
  '/reset-password',
]);

export function getAuthToken() {
  return localStorage.getItem('token_admin') || localStorage.getItem('token') || '';
}

export function clearAuthSession() {
  localStorage.removeItem('token');
  localStorage.removeItem('token_admin');
  localStorage.removeItem('usuario');
  localStorage.removeItem('usuario_admin');
  localStorage.removeItem('sessionExpiresAt');
}

const apiClient = axios.create({
  baseURL: API_BASE,
});

apiClient.interceptors.request.use((config) => {
  if (config.skipAuth) return config;

  const token = getAuthToken();
  if (token) {
    config.headers = config.headers || {};
    if (!config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const skipAuth = Boolean(error?.config?.skipAuth);

    if (status === 401 && !skipAuth && typeof window !== 'undefined') {
      const currentPath = window.location.pathname;
      const hadToken = Boolean(getAuthToken());

      if (hadToken) {
        clearAuthSession();
      }

      if (!PUBLIC_PATHS.has(currentPath)) {
        window.location.assign('/login');
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;
